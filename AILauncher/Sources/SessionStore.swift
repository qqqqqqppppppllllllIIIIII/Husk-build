import Foundation
import Combine

@MainActor
final class SessionStore: ObservableObject {
    enum Stage: Int, Comparable {
        case mode = 0
        case agents = 1
        case task = 2
        case planReview = 3
        case running = 4
        case decision = 5
        case done = 6

        static func < (lhs: Stage, rhs: Stage) -> Bool { lhs.rawValue < rhs.rawValue }
    }

    @Published var stage: Stage = .mode { didSet { persist() } }
    @Published var mode: CollabMode?
    @Published var selectedIDs: Set<UUID> = []
    @Published var task: String = ""
    @Published var plan: Plan?
    @Published var entries: [TranscriptEntry] = []
    @Published var expanded: Set<UUID> = []
    @Published var isRunning = false
    @Published var statusText = ""
    @Published var decision: DecisionBundle?
    @Published var totalUsage = CallUsage()
    @Published var concurrencyCount: Int?
    @Published var question: String?

    private(set) var agents: [AgentConfig] = []
    private(set) var maxRounds = 2
    private(set) var maxAgents = 3
    private var clarifications: [String] = []
    private var pluginStore: PluginStore?
    private var pluginCalls: [PluginCall] = []

    // MARK: - 绑定与选择

    func bind(agentStore: AgentStore, pluginStore: PluginStore? = nil) {
        if let pluginStore { self.pluginStore = pluginStore }
        agents = agentStore.enabledAgents
        maxRounds = agentStore.maxRounds
        maxAgents = agentStore.maxAgents
        let validIDs = Set(agents.map { $0.id })
        selectedIDs = selectedIDs.intersection(validIDs)
        if selectedIDs.isEmpty {
            selectedIDs = Set(agents.prefix(maxAgents).map { $0.id })
        }
        restoreIfNeeded()
    }

    var participants: [AgentConfig] {
        agents.filter { selectedIDs.contains($0.id) }
    }

    var controller: AgentConfig? {
        participants.first { $0.role.isController } ?? participants.first
    }

    func choose(_ mode: CollabMode) {
        self.mode = mode
        if stage == .mode { stage = .agents }
    }

    func toggle(_ agent: AgentConfig) {
        if selectedIDs.contains(agent.id) {
            selectedIDs.remove(agent.id)
        } else if selectedIDs.count < maxAgents {
            selectedIDs.insert(agent.id)
        }
        persist()
    }

    func confirmAgents() {
        guard !participants.isEmpty else { return }
        stage = .task
    }

    func reset() {
        stage = .mode
        mode = nil
        plan = nil
        entries = []
        expanded = []
        task = ""
        statusText = ""
        decision = nil
        totalUsage = CallUsage()
        clarifications = []
        question = nil
        isRunning = false
        concurrencyCount = nil
        pluginCalls = []
    }

    // MARK: - 引导：提交任务

    func submitTask(_ text: String) async {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty, let mode else { return }
        task = trimmed
        append(kind: .task, roleLabel: "你", agentName: "", model: "", title: "任务", body: trimmed, usage: nil)
        stage = .running

        switch mode {
        case .pipeline:
            await planTask()
        case .roundtable:
            statusText = "准备并发 \(participants.count) 个请求"
            concurrencyCount = participants.count
            stage = .task
        }
    }

    /// 补充说明后重新拆解（对话里追问，不用去设置页）。
    func addClarification(_ text: String) async {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        clarifications.append(trimmed)
        append(kind: .note, roleLabel: "你", agentName: "", model: "", title: "补充信息", body: trimmed, usage: nil)
        await planTask()
    }

    func replan() async {
        await planTask()
    }

    // MARK: - 流水线

    func planTask() async {
        guard let controller else {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "缺少主控", body: "请先勾选一个参与 AI（主控 planner）。", usage: nil)
            stage = .task
            return
        }
        isRunning = true
        question = nil
        statusText = "主控正在拆解任务…"
        append(kind: .note, roleLabel: controller.role.short, agentName: controller.displayName,
               model: controller.model, title: "拆解任务", body: "把任务拆成带编号的子任务…", usage: nil)

        let catalog = pluginStore?.catalogText ?? "（当前没有启用的插件）"
        var messages: [WireMessage] = [
            WireMessage("system", Self.decomposePrompt + "\n可用插件：\n" + catalog)
        ]
        messages.append(WireMessage("user", "任务：\(task)"))
        for note in clarifications {
            messages.append(WireMessage("user", "补充信息：\(note)"))
        }

        do {
            let result = try await LLMClient.complete(connection: controller.connection, messages: messages)
            record(usage: result.usage)
            if let plan = Self.parsePlan(result.text) {
                self.plan = plan
                pluginCalls = Self.parsePluginCalls(result.text)
                if !pluginCalls.isEmpty {
                    append(kind: .note, roleLabel: "plugin", agentName: "", model: "",
                           title: "主控计划调用插件（\(pluginCalls.count) 个）",
                           body: pluginCalls.map { "\($0.plugin)：\($0.input)" }.joined(separator: "\n"),
                           usage: nil)
                }
                append(kind: .summary, roleLabel: controller.role.short, agentName: controller.displayName,
                       model: controller.model, title: "子任务清单（\(plan.subtasks.count) 步）",
                       body: Self.planText(plan), usage: result.usage)
                stage = .planReview
            } else {
                question = "主控没有按固定结构返回子任务清单，补充一句信息我再拆一次。"
                append(kind: .question, roleLabel: controller.role.short, agentName: controller.displayName,
                       model: controller.model, title: "需要你补充",
                       body: question ?? "", usage: result.usage)
                stage = .task
            }
        } catch {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "主控调用失败",
                   body: error.localizedDescription, usage: nil)
            stage = .task
        }
        isRunning = false
    }

    func confirmPlanAndRun() async {
        guard var plan else { return }
        isRunning = true
        stage = .running

        await runPluginCalls()

        for index in plan.subtasks.indices {
            var step = plan.subtasks[index]
            guard let executor = agent(for: step.role) else {
                append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "没有可用执行者",
                       body: "子任务 \(step.id) 需要 \(step.role.short) 角色，但未勾选对应 AI。", usage: nil)
                continue
            }

            var attempts = 0
            var feedback: [String] = []

            while attempts < maxRounds {
                attempts += 1
                statusText = "\(executor.displayName)（\(executor.role.short)）执行子任务 \(step.id)，第 \(attempts) 轮…"

                do {
                    let result = try await LLMClient.complete(
                        connection: executor.connection,
                        messages: Self.executionMessages(step: step, feedback: feedback, task: task)
                    )
                    record(usage: result.usage)
                    step.result = result.text
                    append(kind: .answer, roleLabel: executor.role.short, agentName: executor.displayName,
                           model: executor.model, title: "子任务 \(step.id)：\(step.goal)",
                           body: result.text, usage: result.usage)
                } catch {
                    append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "子任务 \(step.id) 调用失败",
                           body: error.localizedDescription, usage: nil)
                    break
                }

                guard attempts < maxRounds, let reviewer = reviewer(excluding: executor) else { break }

                statusText = "\(reviewer.displayName) 审查子任务 \(step.id)…"
                do {
                    let result = try await LLMClient.complete(
                        connection: reviewer.connection,
                        messages: Self.reviewMessages(step: step, task: task)
                    )
                    record(usage: result.usage)
                    let review = Self.parseReview(result.text)
                    step.review = review
                    append(kind: .review, roleLabel: reviewer.role.short, agentName: reviewer.displayName,
                           model: reviewer.model,
                           title: "审查子任务 \(step.id)：\(review.passed ? "通过" : "需修改")",
                           body: Self.reviewText(review), usage: result.usage)

                    if review.passed { break }
                    feedback = review.issues + review.suggestions
                } catch {
                    append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "审查失败",
                           body: error.localizedDescription, usage: nil)
                    break
                }
            }

            plan.subtasks[index] = step
            self.plan = plan
        }

        await writePipelineSummary(plan: plan)
        isRunning = false
        stage = .done
    }

    private func writePipelineSummary(plan: Plan) async {
        guard let controller else { return }
        statusText = "主控正在汇总…"
        let digest = plan.subtasks.map { step -> String in
            let review = step.review.map { "审查：\($0.verdict)" } ?? "未审查"
            return "子任务 \(step.id)（\(step.role.short)）目标：\(step.goal)\n产出：\n\(step.result)\n\(review)"
        }.joined(separator: "\n\n")

        do {
            let result = try await LLMClient.complete(
                connection: controller.connection,
                messages: [
                    WireMessage("system", Self.summaryPrompt),
                    WireMessage("user", "任务：\(task)\n\n各子任务产出：\n\(digest)")
                ]
            )
            record(usage: result.usage)
            append(kind: .summary, roleLabel: controller.role.short, agentName: controller.displayName,
                   model: controller.model, title: "主控汇总", body: result.text, usage: result.usage)
        } catch {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "汇总失败",
                   body: error.localizedDescription, usage: nil)
        }
    }

    // MARK: - 圆桌

    func startRoundtable() async {
        guard !participants.isEmpty else { return }
        isRunning = true
        stage = .running
        let group = participants
        let question = task
        statusText = "并发发起 \(group.count) 个请求…"
        append(kind: .note, roleLabel: "系统", agentName: "", model: "", title: "圆桌开始",
               body: "已并发 \(group.count) 个请求：\(group.map { "\($0.role.short)/\($0.model)" }.joined(separator: "、"))",
               usage: nil)

        var outputs: [(Int, AgentConfig, String)] = []
        var usageTotal = CallUsage()
        var failures: [(Int, Error)] = []

        await withTaskGroup(of: (Int, Result<CompletionResult, Error>).self) { taskGroup in
            for (index, agent) in group.enumerated() {
                taskGroup.addTask {
                    do {
                        let result = try await LLMClient.complete(
                            connection: agent.connection,
                            messages: [
                                WireMessage("system", Self.roundtableAnswerPrompt),
                                WireMessage("user", "问题：\(question)")
                            ]
                        )
                        return (index, .success(result))
                    } catch {
                        return (index, .failure(error))
                    }
                }
            }

            for await (index, result) in taskGroup {
                switch result {
                case .success(let completion):
                    outputs.append((index, group[index], completion.text))
                    usageTotal = usageTotal.adding(completion.usage)
                case .failure(let error):
                    failures.append((index, error))
                }
            }
        }

        for (index, error) in failures {
            append(kind: .error, roleLabel: "系统", agentName: group[index].displayName,
                   model: group[index].model, title: "调用失败",
                   body: error.localizedDescription, usage: nil)
        }

        if usageTotal.totalTokens > 0 { record(usage: usageTotal) }

        for (_, agent, text) in outputs.sorted(by: { $0.0 < $1.0 }) {
            append(kind: .answer, roleLabel: agent.role.short, agentName: agent.displayName,
                   model: agent.model, title: "\(agent.displayName) 的回答", body: text, usage: nil)
        }

        guard let controller else {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "缺少主控",
                   body: "请先勾选一个主控 AI 来汇总分歧。", usage: nil)
            isRunning = false
            stage = .done
            return
        }

        statusText = "主控正在汇总分歧点…"
        let digest = outputs.sorted(by: { $0.0 < $1.0 })
            .map { "【\($0.1.role.short) · \($0.1.model)】\n\($0.2)" }
            .joined(separator: "\n\n")

        do {
            let result = try await LLMClient.complete(
                connection: controller.connection,
                messages: [
                    WireMessage("system", Self.aggregatePrompt),
                    WireMessage("user", "任务：\(task)\n\n各 AI 回答：\n\(digest)")
                ]
            )
            record(usage: result.usage)
            let bundle = Self.parseDecision(result.text)
            decision = bundle
            append(kind: .summary, roleLabel: controller.role.short, agentName: controller.displayName,
                   model: controller.model, title: "主控汇总：分歧点与选项",
                   body: Self.decisionText(bundle), usage: result.usage)
            stage = .decision
        } catch {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "汇总失败",
                   body: error.localizedDescription, usage: nil)
            stage = .done
        }
        isRunning = false
    }

    func pick(_ option: String) async {
        guard let controller else { return }
        isRunning = true
        statusText = "主控按你的选择收尾…"
        append(kind: .decision, roleLabel: "你", agentName: "", model: "", title: "拍板", body: option, usage: nil)

        do {
            let result = try await LLMClient.complete(
                connection: controller.connection,
                messages: [
                    WireMessage("system", Self.finalPrompt),
                    WireMessage("user", "任务：\(task)\n用户拍板选择：\(option)")
                ]
            )
            record(usage: result.usage)
            append(kind: .summary, roleLabel: controller.role.short, agentName: controller.displayName,
                   model: controller.model, title: "最终结论（按你的选择）",
                   body: result.text, usage: result.usage)
        } catch {
            append(kind: .error, roleLabel: "系统", agentName: "", model: "", title: "收尾失败",
                   body: error.localizedDescription, usage: nil)
        }
        isRunning = false
        stage = .done
    }

    // MARK: - 插件调用

    private func runPluginCalls() async {
        guard !pluginCalls.isEmpty, let pluginStore else { return }
        for call in pluginCalls {
            statusText = "调用插件 \(call.plugin)…"
            guard let result = await pluginStore.run(pluginID: call.plugin, input: call.input) else {
                append(kind: .error, roleLabel: "plugin", agentName: call.plugin, model: "plugin",
                       title: "插件调用失败：找不到 \(call.plugin)",
                       body: "请到插件页确认这个插件的 id 与启用状态。", usage: nil)
                continue
            }
            if let error = result.error {
                var body = error
                if !result.logs.isEmpty { body += "\n\n日志：\n" + result.logs.joined(separator: "\n") }
                append(kind: .error, roleLabel: "plugin", agentName: result.pluginName, model: "plugin",
                       title: "插件调用失败：\(call.plugin)", body: body, usage: nil)
                continue
            }
            var body = result.text
            if !result.commands.isEmpty {
                let fenced = result.commands.map { "```bash\n\($0)\n```" }.joined(separator: "\n\n")
                if !body.contains("```bash") { body += "\n\n" + fenced }
            }
            if !result.logs.isEmpty {
                body += "\n\n日志：\n" + result.logs.joined(separator: "\n")
            }
            append(kind: .answer, roleLabel: "plugin", agentName: result.pluginName, model: "plugin",
                   title: "插件输出：\(call.plugin)", body: body, usage: nil)
        }
    }

    static func parsePluginCalls(_ raw: String) -> [PluginCall] {
        guard let object = jsonObject(in: raw),
              let items = object["plugin_calls"] as? [[String: Any]] else { return [] }
        return items.compactMap { item in
            let id = (item["plugin"] as? String) ?? (item["id"] as? String) ?? ""
            let input = (item["input"] as? String) ?? (item["task"] as? String) ?? ""
            guard !id.isEmpty else { return nil }
            return PluginCall(plugin: id, input: input)
        }
    }

    // MARK: - 角色路由

    private func agent(for role: AgentRole) -> AgentConfig? {
        participants.first { $0.role == role } ?? participants.first { !$0.role.isController } ?? participants.first
    }

    private func reviewer(excluding executor: AgentConfig) -> AgentConfig? {
        participants.first { $0.role == .reviewer && $0.id != executor.id }
            ?? participants.first { $0.id != executor.id }
    }

    // MARK: - 落盘与恢复

    private var didRestore = false
    private var suppressPersist = false

    func persist() {
        guard !suppressPersist else { return }
        let snapshot = SessionSnapshot(
            stage: stage.rawValue,
            mode: mode?.rawValue,
            selectedIDs: Array(selectedIDs),
            task: task,
            plan: plan,
            entries: entries,
            totalUsage: totalUsage,
            decision: decision,
            clarifications: clarifications,
            question: question,
            savedAt: Date()
        )
        SessionFile.writeAsync(snapshot)
    }

    /// 新会话：清空界面状态并删除本地快照文件。
    func startNewSession() {
        suppressPersist = true
        reset()
        SessionFile.clear()
        suppressPersist = false
    }

    private func restoreIfNeeded() {
        guard !didRestore else { return }
        didRestore = true
        guard let snapshot = SessionFile.read() else { return }

        stage = Stage(rawValue: snapshot.stage) ?? .mode
        mode = snapshot.mode.flatMap(CollabMode.init(rawValue:))
        let validIDs = Set(agents.map { $0.id })
        let restoredIDs = Set(snapshot.selectedIDs).intersection(validIDs)
        if !restoredIDs.isEmpty { selectedIDs = restoredIDs }
        task = snapshot.task
        plan = snapshot.plan
        entries = snapshot.entries
        totalUsage = snapshot.totalUsage
        decision = snapshot.decision
        clarifications = snapshot.clarifications
        question = snapshot.question
        statusText = ""
        isRunning = false

        // 上次是在执行中被打断：退回可确认的步骤，不自动重跑付费请求
        if stage == .running {
            stage = plan == nil ? .task : .planReview
        }
    }

    // MARK: - 记录

    private func record(usage: CallUsage) {
        totalUsage = totalUsage.adding(usage)
    }

    private func append(kind: TranscriptKind, roleLabel: String, agentName: String, model: String,
                        title: String, body: String, usage: CallUsage?) {
        entries.append(TranscriptEntry(
            kind: kind, roleLabel: roleLabel, agentName: agentName, model: model,
            title: title, body: body, usage: usage
        ))
        persist()
    }

    func toggleExpanded(_ entry: TranscriptEntry) {
        if expanded.contains(entry.id) {
            expanded.remove(entry.id)
        } else {
            expanded.insert(entry.id)
        }
    }

    // MARK: - 提示词（硬性输出格式）

    static let decomposePrompt = """
    你是多 AI 协作的主控（planner）。把用户任务拆成 2-3 个有编号的子任务，分派给 coder / reviewer / explainer。
    严格只输出一个 JSON 对象，不要 markdown 围栏、不要解释：
    {"subtasks":[{"id":1,"role":"coder","goal":"要做什么","input":"上游需要提供什么","output":"产出格式"}]}
    role 只能是 planner/coder/reviewer/explainer。信息不足时不要猜，output 里写清楚需要用户补充什么。
    如果任务适合交给下面已启用的插件，在同一 JSON 里加字段：
    "plugin_calls":[{"plugin":"插件id","input":"给插件的自然语言输入"}]
    没有合适的插件就不要这个字段。
    """

    static let executionMessagesPrefix = """
    你只完成下面这一个子任务，不要扩展范围，不要讨论其它子任务。
    """

    static let summaryPrompt = """
    你是主控（planner）。根据各子任务产出写一份汇总，严格按下面的结构输出 markdown：
    ## 结论
    （两三句话）
    ## 关键产出
    - （逐条）
    ## 待确认
    - （没有就写「无」）
    """

    static let roundtableAnswerPrompt = """
    你是一个独立作答者。直接回答问题，给出可执行的建议；不要复述别人的观点，不要假设其它 AI 的存在。
    输出 markdown，先一句结论，再列要点。
    """

    static let aggregatePrompt = """
    你是主控（planner）。下面是多个 AI 对同一问题的回答，请汇总差异，不要替用户做决定。
    严格只输出一个 JSON 对象，不要 markdown 围栏、不要解释：
    {"disagreements":[{"point":"分歧点","options":["选项A","选项B"]}],"recommendation":"你的倾向（仅供参考）"}
    没有实质分歧时 disagreements 为空数组。
    """

    static let finalPrompt = """
    用户已经拍板。严格按下面的结构输出 markdown：
    ## 结论
    （按用户选择展开）
    ## 执行要点
    - （逐条）
    ## 风险
    - （没有就写「无」）
    """

    static func executionMessages(step: PlanStep, feedback: [String], task: String) -> [WireMessage] {
        var messages: [WireMessage] = [WireMessage("system", executionMessagesPrefix)]
        var user = """
        整体任务：\(task)
        子任务 \(step.id)（角色 \(step.role.short)）
        目标：\(step.goal)
        输入：\(step.input)
        期望输出：\(step.output)
        严格要求：先输出「## 结果」，再输出「## 说明」。
        """
        if !feedback.isEmpty {
            user += "\n上一轮审查意见（必须逐条处理）：\n" + feedback.joined(separator: "\n")
        }
        messages.append(WireMessage("user", user))
        return messages
    }

    static func reviewMessages(step: PlanStep, task: String) -> [WireMessage] {
        [
            WireMessage("system", """
            你是审查者（reviewer）。检查产出是否满足目标与输出格式。
            严格只输出一个 JSON 对象，不要 markdown 围栏、不要解释：
            {"verdict":"pass","issues":["问题"],"suggestions":["建议"]}
            verdict 只能是 pass 或 revise；没问题时两个数组为空。
            """),
            WireMessage("user", """
            整体任务：\(task)
            子任务目标：\(step.goal)
            期望输出：\(step.output)
            实际产出：
            \(step.result)
            """)
        ]
    }

    static func planText(_ plan: Plan) -> String {
        plan.subtasks.map { step in
            """
            \(step.id). [\(step.role.short)] \(step.goal)
            输入：\(step.input)
            输出：\(step.output)
            """
        }.joined(separator: "\n\n")
    }

    static func reviewText(_ review: StepReview) -> String {
        var lines = ["结论：\(review.passed ? "通过" : "需修改")"]
        if !review.issues.isEmpty { lines.append("问题：\n" + review.issues.map { "- \($0)" }.joined(separator: "\n")) }
        if !review.suggestions.isEmpty { lines.append("建议：\n" + review.suggestions.map { "- \($0)" }.joined(separator: "\n")) }
        return lines.joined(separator: "\n")
    }

    static func decisionText(_ bundle: DecisionBundle) -> String {
        var lines: [String] = []
        if bundle.disagreements.isEmpty {
            lines.append("没有实质分歧。")
        } else {
            for (index, item) in bundle.disagreements.enumerated() {
                lines.append("\(index + 1). \(item.point)")
                lines.append("   选项：" + item.options.joined(separator: " / "))
            }
        }
        if !bundle.recommendation.isEmpty {
            lines.append("主控倾向（不裁决）：\(bundle.recommendation)")
        }
        lines.append("等你拍板后才继续。")
        return lines.joined(separator: "\n")
    }

    // MARK: - 解析（容错）

    static func jsonObject(in raw: String) -> [String: Any]? {
        guard let start = raw.firstIndex(of: "{"), let end = raw.lastIndex(of: "}") else { return nil }
        let slice = String(raw[start...end])
        guard let data = slice.data(using: .utf8) else { return nil }
        guard let parsed = try? JSONSerialization.jsonObject(with: data),
              let object = parsed as? [String: Any] else { return nil }
        return object
    }

    static func parsePlan(_ raw: String) -> Plan? {
        guard let object = jsonObject(in: raw) else { return nil }
        guard let items = (object["subtasks"] as? [[String: Any]]) ?? (object["steps"] as? [[String: Any]]),
              !items.isEmpty else { return nil }

        var steps: [PlanStep] = []
        for item in items {
            let goal = ((item["goal"] as? String) ?? (item["task"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !goal.isEmpty else { continue }
            steps.append(PlanStep(
                id: steps.count + 1,
                role: AgentRole.parse(item["role"] as? String),
                goal: goal,
                input: ((item["input"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines),
                output: ((item["output"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            ))
        }
        return steps.isEmpty ? nil : Plan(subtasks: steps)
    }

    static func parseReview(_ raw: String) -> StepReview {
        guard let object = jsonObject(in: raw) else {
            return StepReview(verdict: "revise", issues: ["审查输出不是合法 JSON"], suggestions: [])
        }
        let verdict = (object["verdict"] as? String) ?? "revise"
        let issues = (object["issues"] as? [String]) ?? []
        let suggestions = (object["suggestions"] as? [String]) ?? []
        return StepReview(verdict: verdict, issues: issues, suggestions: suggestions)
    }

    static func parseDecision(_ raw: String) -> DecisionBundle {
        guard let object = jsonObject(in: raw), let items = object["disagreements"] as? [[String: Any]] else {
            return DecisionBundle(
                disagreements: [],
                recommendation: raw.trimmingCharacters(in: .whitespacesAndNewlines)
            )
        }
        let disagreements = items.compactMap { item -> Disagreement? in
            let point = (item["point"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
            guard !point.isEmpty else { return nil }
            let options = (item["options"] as? [String]) ?? []
            return Disagreement(point: point, options: options)
        }
        let recommendation = (object["recommendation"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        return DecisionBundle(disagreements: disagreements, recommendation: recommendation)
    }
}
