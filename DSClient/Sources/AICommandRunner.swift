import Foundation

/// AI 执行命令：聊天说需求 → AI 生成命令 → 注入 v86 执行 → 输出回传渲染。
/// 支持登录凭证自动填写（终端停在登录提示符时）。
@MainActor
enum AICommandRunner {
    struct CommandPlan {
        var explanation: String
        var commands: [String]
        var login: Login?
    }

    struct Login {
        var username: String
        var password: String
    }

    static func execute(request: String, chat: ChatStore, terminal: TerminalController) async {
        let screen = await terminal.readScreen()
        let context = screen.isEmpty ? "（终端尚未启动或屏幕为空）" : screen

        let messages: [WireMessage] = [
            WireMessage("system", commandSystemPrompt),
            WireMessage("user", "用户需求：\(request)\n\n当前终端屏幕：\n\(context)")
        ]

        do {
            let reply = try await DeepSeekClient.complete(connection: DSSettings.connection, messages: messages)
            let plan = parse(reply.content)
            let commands = plan.commands
            guard !commands.isEmpty else {
                chat.append(ChatMessage(
                    role: .assistant,
                    content: "（未能从模型回复中解析出可执行命令）\n\n\(reply.content)"
                ))
                return
            }

            var steps: [String] = []
            if let login = plan.login, !login.username.isEmpty {
                terminal.inject(login.username + "\n")
                try? await Task.sleep(nanoseconds: 1_000_000_000)
                terminal.inject(login.password + "\n")
                try? await Task.sleep(nanoseconds: 1_000_000_000)
                steps.append("自动登录：\(login.username)")
            }

            for cmd in commands {
                terminal.runCommand(cmd)
                _ = await waitForStableScreen(terminal)
                steps.append("$ \(cmd)")
            }

            let finalScreen = await terminal.readScreen()
            let commandText = commands.map { "```bash\n\($0)\n```" }.joined(separator: "\n")
            let content = (plan.explanation.isEmpty ? "" : plan.explanation + "\n\n") + commandText
            let outputText = steps.joined(separator: "\n") + "\n\n" + finalScreen

            chat.append(ChatMessage(role: .assistant, content: content, commandOutput: outputText))
        } catch {
            chat.append(ChatMessage(role: .assistant,
                                    content: "（终端执行失败）\(error.localizedDescription)"))
        }
    }

    /// 轮询屏幕直到连续两次无变化（约 600ms 稳定），最多等 maxWait 秒。
    private static func waitForStableScreen(_ terminal: TerminalController, maxWait: TimeInterval = 6.0) async -> String {
        var last = await terminal.readScreen()
        var stableRounds = 0
        let start = Date()
        while Date().timeIntervalSince(start) < maxWait {
            try? await Task.sleep(nanoseconds: 300_000_000)
            let current = await terminal.readScreen()
            if current == last {
                stableRounds += 1
                if stableRounds >= 2 { break }
            } else {
                stableRounds = 0
                last = current
            }
        }
        return last
    }

    // MARK: - 解析

    static func parse(_ raw: String) -> CommandPlan {
        if let object = jsonObject(in: raw) {
            var commands: [String] = []
            if let list = object["commands"] as? [String] {
                commands = list
            } else if let single = object["commands"] as? String, !single.isEmpty {
                commands = [single]
            }
            commands = commands.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                .filter { !$0.isEmpty }

            var login: Login?
            if let loginObject = object["login"] as? [String: Any] {
                let username = (loginObject["username"] as? String) ?? ""
                let password = (loginObject["password"] as? String) ?? ""
                if !username.isEmpty {
                    login = Login(username: username, password: password)
                }
            }

            let explanation = (object["explanation"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
            return CommandPlan(explanation: explanation, commands: commands, login: login)
        }

        // 兜底：从 ```bash / ```sh 围栏里提取命令。
        var commands: [String] = []
        var insideCode = false
        var codeLines: [String] = []
        for line in raw.replacingOccurrences(of: "\r\n", with: "\n").components(separatedBy: "\n") {
            let trimmed = line.trimmingCharacters(in: .whitespaces)
            if trimmed.hasPrefix("```") {
                if insideCode {
                    let body = codeLines.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
                    if !body.isEmpty { commands.append(body) }
                    codeLines.removeAll()
                    insideCode = false
                } else {
                    insideCode = true
                }
                continue
            }
            if insideCode { codeLines.append(line) }
        }
        return CommandPlan(explanation: raw.trimmingCharacters(in: .whitespacesAndNewlines),
                           commands: commands, login: nil)
    }

    private static func jsonObject(in raw: String) -> [String: Any]? {
        guard let start = raw.firstIndex(of: "{"), let end = raw.lastIndex(of: "}") else { return nil }
        let slice = String(raw[start...end])
        guard let data = slice.data(using: .utf8),
              let parsed = try? JSONSerialization.jsonObject(with: data),
              let object = parsed as? [String: Any] else { return nil }
        return object
    }

    private static let commandSystemPrompt = """
    你是 iPad 上内置的 TinyCore Linux（BusyBox）终端执行器。根据用户需求，生成要在该终端里执行的 shell 命令。
    严格只输出一个 JSON 对象，不要 markdown 围栏、不要多余解释：
    {"explanation":"一句话说明你要做什么","commands":["命令1","命令2"],"login":{"username":"","password":""}}

    规则：
    - commands：按顺序执行的 shell 命令，必须是 BusyBox/TinyCore 自带命令（避免需要联网安装包的复杂命令）。
    - 如果「当前终端屏幕」显示停在登录提示符（login: / Password:），需要先登录：填 login 的 username/password，我会先自动填写凭证再执行命令；否则 login 用 null。
    - 命令尽量简洁，一次只做一件事。
    - 只输出 JSON，不要其它任何文字。
    """
}
