import Foundation

enum AISettings {
    static let baseURLKey = "ai.baseURL"
    static let modelKey = "ai.model"
    static let apiKeyKey = "ai.apiKey"
    static let providerKey = "ai.provider"

    static let defaultBaseURL = "http://127.0.0.1:1234/v1"
    static let defaultModel = "local-model"

    static var baseURL: String {
        let raw = UserDefaults.standard.string(forKey: baseURLKey) ?? ""
        return raw.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    static var model: String {
        let raw = UserDefaults.standard.string(forKey: modelKey) ?? ""
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? defaultModel : trimmed
    }

    static var apiKey: String {
        (UserDefaults.standard.string(forKey: apiKeyKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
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

enum ChatError: LocalizedError {
    case badBaseURL(String)
    case emptyReply
    case http(status: Int, body: String)

    var errorDescription: String? {
        switch self {
        case .badBaseURL(let raw):
            return "Base URL 无效：\(raw)"
        case .emptyReply:
            return "服务端返回了空内容"
        case .http(let status, let body):
            let snippet = body.trimmingCharacters(in: .whitespacesAndNewlines)
            let clipped = snippet.count > 400 ? String(snippet.prefix(400)) + "…" : snippet
            return "HTTP \(status)：\(clipped.isEmpty ? "无响应体" : clipped)"
        }
    }
}

@MainActor
final class ChatStore: ObservableObject {
    @Published var messages: [ChatMessage] = []
    @Published var input: String = ""
    @Published var isSending: Bool = false
    @Published var errorText: String?

    private struct WireMessage: Encodable {
        let role: String
        let content: String
    }

    private struct RequestBody: Encodable {
        let model: String
        let messages: [WireMessage]
        let stream: Bool
    }

    private struct ReplyMessage: Decodable {
        struct Choice: Decodable {
            struct Message: Decodable {
                let content: String?
            }
            let message: Message?
        }
        let choices: [Choice]?
    }

    private struct ErrorEnvelope: Decodable {
        struct Payload: Decodable {
            let message: String?
        }
        let error: Payload?
    }

    var canSend: Bool {
        !input.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty && !isSending
    }

    func send() async {
        let text = input.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty, !isSending else { return }

        errorText = nil
        input = ""
        messages.append(ChatMessage(role: .user, content: text))
        isSending = true
        defer { isSending = false }

        do {
            let reply = try await completion(messages.map { WireMessage(role: $0.role.rawValue, content: $0.content) })
            messages.append(ChatMessage(role: .assistant, content: reply))
        } catch {
            errorText = error.localizedDescription
        }
    }

    func clear() {
        messages.removeAll()
        errorText = nil
    }

    private func endpoint() throws -> URL {
        let raw = AISettings.baseURL
        guard !raw.isEmpty else { throw ChatError.badBaseURL("(空)") }
        var base = raw
        while base.hasSuffix("/") { base.removeLast() }
        guard let url = URL(string: base + "/chat/completions") else {
            throw ChatError.badBaseURL(raw)
        }
        return url
    }

    /// 临时渲染：用同一套配置再问一次模型，拿它生成的命令；只返回文本，不写入历史。
    func renderCommand(for context: [ChatMessage]) async throws -> String {
        var wire: [WireMessage] = [WireMessage(role: "system", content: Self.commandSystemPrompt)]
        wire += context.map { WireMessage(role: $0.role.rawValue, content: $0.content) }
        let raw = try await completion(wire)
        if let block = MarkdownLite.firstTerminalBlock(in: raw), !block.isEmpty {
            return block
        }
        return raw.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private static let commandSystemPrompt = """
    你是 iPhone 上的运维助手。根据对话上下文，给出用户接下来应当执行的那一条 shell 命令。
    只输出一个 ```bash 围栏代码块，里面是可直接复制执行的命令；不要解释、不要编号、不要多条并列。
    """

    private func completion(_ wire: [WireMessage]) async throws -> String {
        var request = URLRequest(url: try endpoint())
        request.httpMethod = "POST"
        request.timeoutInterval = 120
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        let key = AISettings.apiKey
        if !key.isEmpty {
            request.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }

        let body = RequestBody(model: AISettings.model, messages: wire, stream: false)
        request.httpBody = try JSONEncoder().encode(body)

        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0

        guard (200..<300).contains(status) else {
            let envelope = try? JSONDecoder().decode(ErrorEnvelope.self, from: data)
            let text = envelope?.error?.message ?? String(data: data, encoding: .utf8) ?? ""
            throw ChatError.http(status: status, body: text)
        }

        let decoded = try JSONDecoder().decode(ReplyMessage.self, from: data)
        let content = decoded.choices?.first?.message?.content?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        guard !content.isEmpty else { throw ChatError.emptyReply }
        return content
    }
}
