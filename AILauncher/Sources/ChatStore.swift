import Foundation
import Combine

enum AISettings {
    static let baseURLKey = "ai.baseURL"
    static let modelKey = "ai.model"
    static let apiKeyKey = "ai.apiKey"
    static let providerKey = "ai.provider"

    static let defaultBaseURL = "http://127.0.0.1:1234/v1"
    static let defaultModel = "local-model"

    static var baseURL: String {
        (UserDefaults.standard.string(forKey: baseURLKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    }

    static var model: String {
        let raw = (UserDefaults.standard.string(forKey: modelKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        return raw.isEmpty ? defaultModel : raw
    }

    static var apiKey: String {
        (UserDefaults.standard.string(forKey: apiKeyKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    }

    /// 命令 chip 临时渲染用的连接（与设置页的预设/自定义一致）。
    static var connection: AgentConnection {
        AgentConnection(baseURL: baseURL, model: model, apiKey: apiKey)
    }
}

struct ChatMessage: Identifiable, Equatable {
    enum Role: String {
        case user
        case assistant
    }

    let id = UUID()
    let role: Role
    let content: String
}

/// 只负责「命令 chip → sheet」这一次性调用；多 AI 协作走 SessionStore。
@MainActor
final class ChatStore: ObservableObject {
    static let commandSystemPrompt = """
    你是 iPhone 上的运维助手。根据对话上下文，给出用户接下来应当执行的那一条 shell 命令。
    只输出一个 ```bash 围栏代码块，里面是可直接复制执行的命令；不要解释、不要编号、不要多条并列。
    """

    func renderCommand(for context: [ChatMessage]) async throws -> String {
        var wire: [WireMessage] = [WireMessage("system", Self.commandSystemPrompt)]
        wire += context.map { WireMessage($0.role.rawValue, $0.content) }
        let result = try await LLMClient.complete(connection: AISettings.connection, messages: wire)
        if let block = MarkdownLite.firstTerminalBlock(in: result.text), !block.isEmpty {
            return block
        }
        return result.text.trimmingCharacters(in: .whitespacesAndNewlines)
    }
}
