import Foundation
import Combine

/// 多会话聊天：本地持久化 + 流式补全（reasoning_content 与 content 分开累积）。
@MainActor
final class ChatStore: ObservableObject {
    @Published var threads: [ChatThread] = []
    @Published var activeThreadID: UUID?
    @Published var isStreaming = false
    @Published var streamingReasoning = ""
    @Published var streamingContent = ""
    @Published var streamError: String?

    private let storeURL: URL

    init() {
        storeURL = Self.defaultStoreURL()
        load()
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
        guard !trimmed.isEmpty, !isStreaming else { return }
        ensureActiveThread()
        guard let idx = threads.firstIndex(where: { $0.id == activeThreadID }) else { return }

        threads[idx].messages.append(ChatMessage(role: .user, content: trimmed))
        threads[idx].updatedAt = Date()
        if threads[idx].title.isEmpty || threads[idx].title == "新会话" {
            threads[idx].title = String(trimmed.prefix(24))
        }
        save()

        isStreaming = true
        streamingReasoning = ""
        streamingContent = ""
        streamError = nil

        var reasoningAccum = ""
        var contentAccum = ""
        var failure: String?

        do {
            let stream = DeepSeekClient.stream(
                connection: DSSettings.connection,
                messages: wireMessages(for: idx)
            )
            for try await event in stream {
                switch event {
                case .reasoning(let r): reasoningAccum += r
                case .content(let c): contentAccum += c
                case .finished: break
                }
            }
        } catch {
            failure = error.localizedDescription
        }

        isStreaming = false
        streamingReasoning = ""
        streamingContent = ""

        let finalContent = contentAccum.trimmingCharacters(in: .whitespacesAndNewlines)
        if !finalContent.isEmpty || !reasoningAccum.isEmpty {
            append(ChatMessage(role: .assistant, content: finalContent, reasoning: reasoningAccum))
        } else {
            streamError = failure
            append(ChatMessage(role: .assistant, content: "（请求失败）\(failure ?? "未知错误")"))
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

    private func wireMessages(for idx: Int) -> [WireMessage] {
        var wire: [WireMessage] = [WireMessage("system", Self.systemPrompt)]
        for message in threads[idx].sortedMessages {
            // DeepSeek 建议不要把 reasoning_content 回传，只回传 role + content。
            wire.append(WireMessage(message.role.rawValue, message.content))
        }
        return wire
    }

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

    private static let systemPrompt = """
    你是 DS Chat，一个运行在 iPad 上的 DeepSeek 助手。回答使用中文，简洁、准确、可执行。
    涉及代码时用 markdown 围栏代码块并标注语言。当用户希望「在终端里执行」某件事时，
    你可以给出具体 shell 命令（TinyCore Linux / BusyBox 环境），并说明预期输出。
    """
}
