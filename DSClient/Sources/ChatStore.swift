import Foundation
import Combine

/// 多会话聊天：本地持久化 + 非流式补全（reasoning_content 与 content 分开处理）。
@MainActor
final class ChatStore: ObservableObject {
    @Published var threads: [ChatThread] = []
    @Published var activeThreadID: UUID?
    @Published var isSending = false
    /// 正在压缩上下文的会话 id（用于 UI 提示）。
    @Published var compressingThreadID: UUID?
    /// 全局长期记忆：跨会话保留，注入到每次请求的 system 提示。
    @Published var memories: [MemoryItem] = []
    /// 正在从对话中提取记忆（用于 UI 提示）。
    @Published var isExtractingMemory = false

    private let storeURL: URL
    private let memoryURL: URL

    init() {
        storeURL = Self.defaultStoreURL()
        memoryURL = Self.defaultMemoryURL()
        load()
        loadMemories()
        if threads.isEmpty {
            let thread = ChatThread()
            threads.append(thread)
            activeThreadID = thread.id
        } else {
            activeThreadID = threads.first?.id
        }
    }

    var activeThread: ChatThread? {
        guard let activeThreadID else { return nil }
        return threads.first { $0.id == activeThreadID }
    }

    // MARK: - 会话管理

    func newThread() {
        let thread = ChatThread()
        threads.insert(thread, at: 0)
        activeThreadID = thread.id
        save()
    }

    func select(_ id: UUID) {
        activeThreadID = id
    }

    func delete(_ id: UUID) {
        threads.removeAll { $0.id == id }
        if activeThreadID == id { activeThreadID = threads.first?.id }
        save()
    }

    func rename(_ id: UUID, to title: String) {
        guard let idx = threads.firstIndex(where: { $0.id == id }) else { return }
        threads[idx].title = title
        save()
    }

    // MARK: - 发送

    func send(_ text: String) async {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty, !isSending else { return }
        ensureActiveThread()
        guard let idx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }

        threads[idx].messages.append(ChatMessage(role: .user, content: trimmed))
        threads[idx].updatedAt = Date()
        if threads[idx].title.isEmpty || threads[idx].title == "新会话" {
            threads[idx].title = String(trimmed.prefix(24))
        }
        save()

        isSending = true
        defer { isSending = false }

        // 发送前按阈值压缩过早的上下文（原文仍保留在本地，只压缩发送版本）。
        if DSSettings.contextCompressionEnabled {
            await compressIfNeeded(for: idx)
            // 压缩可能改变会话顺序，重新定位索引。
            guard let freshIdx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }
            let wire = wireMessages(for: freshIdx)
            await completeSend(wire: wire)
        } else {
            let wire = wireMessages(for: idx)
            await completeSend(wire: wire)
        }
    }

    /// 发起一次非流式补全并写入结果。
    private func completeSend(wire: [WireMessage]) async {
        // 非流式：一次请求返回完整 reasoning_content 与 content。
        do {
            let reply = try await DeepSeekClient.complete(
                connection: DSSettings.connection,
                messages: wire
            )
            let content = reply.content.trimmingCharacters(in: .whitespacesAndNewlines)
            append(ChatMessage(
                role: .assistant,
                content: content.isEmpty && !reply.reasoning.isEmpty ? "（无正文回复）" : content,
                reasoning: reply.reasoning
            ))
            // 回复成功后异步提取长期记忆，不阻塞聊天。
            if DSSettings.memoryEnabled {
                Task { await extractMemory() }
            }
        } catch {
            append(ChatMessage(role: .assistant, content: "（请求失败）\(error.localizedDescription)"))
        }
    }

    /// 供 AI 命令执行回写：把“命令 + 终端输出”作为一条 assistant 消息追加。
    func append(_ message: ChatMessage) {
        guard let idx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }
        threads[idx].messages.append(message)
        threads[idx].updatedAt = Date()
        save()
    }

    // MARK: - 内部

    private func ensureActiveThread() {
        if threads.isEmpty {
            let thread = ChatThread()
            threads.append(thread)
            activeThreadID = thread.id
        } else if activeThreadID == nil || !threads.contains(where: { $0.id == activeThreadID }) {
            activeThreadID = threads[0].id
        }
    }

    /// 构造发送用消息：system 提示 + 历史摘要（若有）+ 未压缩的原文。
    /// 本地 messages 始终完整保留，压缩只作用于这里生成的发送版本。
    private func wireMessages(for idx: Int) -> [WireMessage] {
        let thread = threads[idx]
        let sorted = thread.sortedMessages
        var wire: [WireMessage] = [WireMessage("system", Self.systemPrompt + memoryPromptBlock)]

        if !thread.contextSummary.isEmpty {
            wire.append(WireMessage(
                "system",
                "以下是本会话较早对话的压缩摘要，请据此延续上下文（原始消息仍完整保留，仅此处为节省 token 而摘要）：\n"
                + thread.contextSummary
            ))
        }

        let start = min(max(thread.compressedCount, 0), sorted.count)
        for message in sorted[start...] {
            // DeepSeek 建议不要把 reasoning_content 回传，只回传 role + content。
            wire.append(WireMessage(message.role.rawValue, message.content))
        }
        return wire
    }

    // MARK: - 长期记忆

    /// 把记忆拼进 system 提示：每条一行，要求模型在相关时自然利用、不要生硬复述。
    private var memoryPromptBlock: String {
        guard DSSettings.memoryEnabled, !memories.isEmpty else { return "" }
        let lines = memories.map { "- \($0.content)" }.joined(separator: "\n")
        return """

        【关于用户的长期记忆】以下是此前对话中记住的、关于用户的事实与偏好。在相关时自然地加以利用（例如称呼、已知偏好、技术栈、身份信息），但不要在无关话题里生硬复述，也不要声称“我记得你说过”，除非用户主动问起。若与用户当前说法冲突，以用户当前说法为准：
        \(lines)
        """
    }

    /// 从当前会话最近对话里提取值得长期记住的事实，去重后合并进记忆。
    /// 用 flash 模型 + 关闭思考，静默失败不阻断聊天。
    private func extractMemory() async {
        guard DSSettings.memoryEnabled else { return }
        guard let idx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }
        let recent = Array(threads[idx].sortedMessages.suffix(6))
        guard !recent.isEmpty else { return }

        // 已有记忆一并给模型，便于判断“新增/更新/删除”。
        let existing = memories.map { "- \($0.content)" }.joined(separator: "\n")
        let transcript = recent.map { "[\($0.role.rawValue)] \($0.content)" }
            .joined(separator: "\n")
        let prompt = Self.memoryExtractPrompt
            + "\n\n【已有记忆】\n" + (existing.isEmpty ? "（空）" : existing)
            + "\n\n【最近对话】\n" + transcript

        var connection = DSSettings.connection
        connection.model = DSModels.flash
        connection.thinkingEnabled = false

        isExtractingMemory = true
        defer { isExtractingMemory = false }

        do {
            let reply = try await DeepSeekClient.complete(
                connection: connection,
                messages: [WireMessage("system", prompt)]
            )
            var text = reply.content.trimmingCharacters(in: .whitespacesAndNewlines)
            // 去掉可能的代码围栏。
            if text.hasPrefix("```") {
                text = text.replacingOccurrences(of: "```json", with: "")
                    .replacingOccurrences(of: "```", with: "")
                    .trimmingCharacters(in: .whitespacesAndNewlines)
            }
            // 优先按 JSON 数组解析，失败则按每行一条。
            var facts: [String] = []
            if let data = text.data(using: .utf8),
               let arr = (try? JSONSerialization.jsonObject(with: data)) as? [Any] {
                facts = arr.compactMap { $0 as? String }
            }
            if facts.isEmpty {
                facts = text.components(separatedBy: .newlines)
                    .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                    .filter { !$0.isEmpty && $0 != "无" && $0 != "[]" }
            }
            await applyMemoryFacts(facts)
        } catch {
            // 静默失败。
        }
    }

    /// 把模型给出的事实合并进记忆：支持 "+" 新增、"-" 删除、"=" 更新，纯文本视作新增。
    @MainActor
    private func applyMemoryFacts(_ facts: [String]) async {
        guard !facts.isEmpty else { return }
        var updated = memories
        for raw in facts {
            let fact = raw.trimmingCharacters(in: .whitespacesAndNewlines)
            if fact.isEmpty || fact == "无" { continue }
            if fact.hasPrefix("-") {
                let target = String(fact.dropFirst()).trimmingCharacters(in: .whitespacesAndNewlines)
                updated.removeAll { $0.content == target || $0.content.contains(target) }
            } else if fact.hasPrefix("+") {
                let content = String(fact.dropFirst()).trimmingCharacters(in: .whitespacesAndNewlines)
                addFact(content, to: &updated)
            } else if fact.hasPrefix("=") {
                let content = String(fact.dropFirst()).trimmingCharacters(in: .whitespacesAndNewlines)
                updated.removeAll { $0.content.contains(content) || content.contains($0.content) }
                addFact(content, to: &updated)
            } else {
                addFact(fact, to: &updated)
            }
        }
        memories = updated
        saveMemories()
    }

    private func addFact(_ content: String, to list: inout [MemoryItem]) {
        guard !content.isEmpty, content.count <= 200 else { return }
        // 去重：完全相同或互为子串。
        if list.contains(where: { $0.content == content || $0.content.contains(content) || content.contains($0.content) }) {
            return
        }
        list.append(MemoryItem(content: content))
    }

    /// 手动添加一条记忆。
    func addMemory(_ content: String) {
        let trimmed = content.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        var updated = memories
        addFact(trimmed, to: &updated)
        memories = updated
        saveMemories()
    }

    func removeMemory(_ id: UUID) {
        memories.removeAll { $0.id == id }
        saveMemories()
    }

    func clearMemories() {
        memories.removeAll()
        saveMemories()
    }

    /// 手动从当前会话触发一次记忆提取。
    func extractMemoryManually() async {
        await extractMemory()
    }

    // MARK: - 上下文压缩

    /// 按阈值把较早消息摘要；压缩失败不影响正常发送。
    private func compressIfNeeded(for idx: Int) async {
        let thread = threads[idx]
        let sorted = thread.sortedMessages
        let uncompressed = sorted.count - thread.compressedCount
        guard uncompressed > DSSettings.compressionTriggerCount else { return }

        // 保留最近 keepRecent 条原文，把「已压缩数 ..< 截止点」这一批纳入摘要。
        let endIndex = sorted.count - DSSettings.compressionKeepRecent
        guard endIndex > thread.compressedCount else { return }
        let batch = Array(sorted[thread.compressedCount..<endIndex])

        compressingThreadID = thread.id
        defer {
            if compressingThreadID == thread.id { compressingThreadID = nil }
        }

        let transcript = batch.map { message in
            "[\(message.role.rawValue)] \(message.content)"
        }.joined(separator: "\n")

        let existing = thread.contextSummary
        let prompt = existing.isEmpty
            ? Self.compressionPrompt + "\n\n待摘要的对话：\n\(transcript)"
            : Self.compressionPrompt + "\n\n此前已有的摘要：\n\(existing)\n\n新增待摘要的对话：\n\(transcript)"

        // 压缩用 flash 模型 + 关闭思考，专门省 token；失败则本次不压缩，下次再试。
        var compressionConnection = DSSettings.connection
        compressionConnection.model = DSModels.flash
        compressionConnection.thinkingEnabled = false

        do {
            let reply = try await DeepSeekClient.complete(
                connection: compressionConnection,
                messages: [WireMessage("system", prompt)]
            )
            let summary = reply.content.trimmingCharacters(in: .whitespacesAndNewlines)
            guard !summary.isEmpty else { return }

            guard let current = threads.firstIndex(where: { $0.id == thread.id }) else { return }
            threads[current].contextSummary = String(summary.prefix(4000))
            threads[current].compressedCount = endIndex
            save()
        } catch {
            // 静默失败：压缩是优化项，不应阻断聊天。
        }
    }

    /// 会话切换/手动触发时可对指定会话压缩（供 UI 调用）。
    func compressActiveThread() async {
        ensureActiveThread()
        guard let idx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }
        await compressIfNeeded(for: idx)
    }

    private static let compressionPrompt = """
    你是对话摘要器。把给定的多轮对话压缩成一段简洁的中文摘要，供模型在后续对话中延续上下文使用。
    要求：保留用户目标、关键结论、做出的决定、涉及的代码/命令要点和重要数据；省略寒暄与重复内容。
    只输出摘要正文，不要解释，不要加“摘要：”之类前缀。控制在 800 字以内。
    """

    private static let memoryExtractPrompt = """
    你是长期记忆管理器。根据“最近对话”，判断有哪些关于用户的值得长期记住的事实（身份、职业、偏好、习惯、常用技术栈、正在进行的项目、明确表达的需求或约束等）。
    只提取用户主动透露或明确成立的信息，不要臆测，不要记录助手自己说的话，不要记录一次性的临时问题。
    输出一个 JSON 字符串数组，每个元素是一条独立、简短、陈述性的事实（中文，20 字以内为佳），例如 ["用户偏好深色主题","用户是一名 iOS 开发者"]。
    结合“已有记忆”做增量维护：
    - 新增事实：直接写事实文本；
    - 更新/覆盖旧事实：用 "=" 开头，后接新事实；
    - 删除已过时/被否定的旧事实：用 "-" 开头，后接要删除的事实文本。
    若没有任何值得记住或变更的内容，只输出 []。不要输出 JSON 以外的任何文字。
    """

    // MARK: - 持久化

    private static func defaultStoreURL() -> URL {
        let manager = FileManager.default
        let base = (try? manager.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                     appropriateFor: nil, create: true))
            ?? manager.temporaryDirectory
        let folder = base.appendingPathComponent("DSClient", isDirectory: true)
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appendingPathComponent("threads.json")
    }

    private static func defaultMemoryURL() -> URL {
        let manager = FileManager.default
        let base = (try? manager.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                     appropriateFor: nil, create: true))
            ?? manager.temporaryDirectory
        let folder = base.appendingPathComponent("DSClient", isDirectory: true)
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appendingPathComponent("memories.json")
    }

    func save() {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        guard let data = try? encoder.encode(threads) else { return }
        try? data.write(to: storeURL, options: .atomic)
    }

    private func load() {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        guard let data = try? Data(contentsOf: storeURL),
              let decoded = try? decoder.decode([ChatThread].self, from: data) else { return }
        threads = decoded
    }

    private func saveMemories() {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        guard let data = try? encoder.encode(memories) else { return }
        try? data.write(to: memoryURL, options: .atomic)
    }

    private func loadMemories() {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        guard let data = try? Data(contentsOf: memoryURL),
              let decoded = try? decoder.decode([MemoryItem].self, from: data) else { return }
        memories = decoded
    }

    private static let systemPrompt = """
    你是 DS Chat，一个运行在 iPad 上的 DeepSeek 助手。回答使用中文，简洁、准确、可执行。
    涉及代码时用 markdown 围栏代码块并标注语言。
    你会逐步记住关于用户的稳定事实与偏好（见随附的长期记忆），并在相关时自然运用。
    """
}
