import Foundation

struct WireMessage: Codable, Hashable {
    let role: String
    let content: String

    init(_ role: String, _ content: String) {
        self.role = role
        self.content = content
    }
}

/// 单次调用（或整场会话）的 token 与花费。
struct CallUsage: Equatable, Codable {
    var promptTokens: Int = 0
    var completionTokens: Int = 0
    /// nil 表示该模型未收录价目，只记 token
    var costUSD: Double?

    var totalTokens: Int { promptTokens + completionTokens }

    func adding(_ other: CallUsage) -> CallUsage {
        let cost: Double?
        if costUSD == nil && other.costUSD == nil {
            cost = nil
        } else {
            cost = (costUSD ?? 0) + (other.costUSD ?? 0)
        }
        return CallUsage(
            promptTokens: promptTokens + other.promptTokens,
            completionTokens: completionTokens + other.completionTokens,
            costUSD: cost
        )
    }

    var shortText: String {
        var parts = ["\(totalTokens) tok"]
        if let costUSD {
            parts.append(String(format: "≈$%.4f", costUSD))
        }
        return parts.joined(separator: " · ")
    }
}

enum ModelPricing {
    /// 公开牌价的近似值（美元 / 百万 token），只用于「预估花费」，不保证准确。
    static func rates(_ model: String) -> (input: Double, output: Double)? {
        let name = model.lowercased()
        if name.contains("claude") { return (3.0, 15.0) }
        if name.contains("gpt-4.1") { return (2.0, 8.0) }
        if name.contains("gpt-4o") { return (2.5, 10.0) }
        if name.contains("deepseek") { return (0.27, 1.10) }
        if name.contains("glm-4") { return (0.60, 0.60) }
        if name.contains("moonshot") || name.contains("kimi") { return (1.68, 1.68) }
        if name.contains("hunyuan") { return (0.60, 0.60) }
        return nil
    }

    static func cost(model: String, promptTokens: Int, completionTokens: Int) -> Double? {
        guard let rates = rates(model) else { return nil }
        return Double(promptTokens) / 1_000_000 * rates.input
            + Double(completionTokens) / 1_000_000 * rates.output
    }
}

enum ChatError: LocalizedError {
    case badBaseURL(String)
    case emptyReply
    case http(status: Int, body: String)
    case decode(String)

    var errorDescription: String? {
        switch self {
        case .badBaseURL(let raw):
            return "Base URL 无效：\(raw.isEmpty ? "(空)" : raw)"
        case .emptyReply:
            return "服务端返回了空内容"
        case .http(let status, let body):
            let snippet = body.trimmingCharacters(in: .whitespacesAndNewlines)
            let clipped = snippet.count > 400 ? String(snippet.prefix(400)) + "…" : snippet
            return "HTTP \(status)：\(clipped.isEmpty ? "无响应体" : clipped)"
        case .decode(let detail):
            return "响应解析失败：\(detail)"
        }
    }
}

struct CompletionResult {
    var text: String
    var usage: CallUsage
}

enum LLMClient {
    private struct RequestBody: Encodable {
        let model: String
        let messages: [WireMessage]
        let stream: Bool
        let temperature: Double
    }

    private struct Reply: Decodable {
        struct Choice: Decodable {
            struct Message: Decodable {
                let content: String?
            }
            let message: Message?
        }
        struct Usage: Decodable {
            let prompt_tokens: Int?
            let completion_tokens: Int?
        }
        let choices: [Choice]?
        let usage: Usage?
    }

    private struct ErrorEnvelope: Decodable {
        struct Payload: Decodable {
            let message: String?
        }
        let error: Payload?
    }

    /// OpenAI 兼容 /chat/completions，非流式。
    static func complete(
        connection: AgentConnection,
        messages: [WireMessage],
        temperature: Double = 0.3
    ) async throws -> CompletionResult {
        let url = try endpoint(connection.baseURL)

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = 120
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        let key = connection.apiKey.trimmingCharacters(in: .whitespacesAndNewlines)
        if !key.isEmpty {
            request.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }
        request.httpBody = try JSONEncoder().encode(
            RequestBody(
                model: connection.model,
                messages: messages,
                stream: false,
                temperature: temperature
            )
        )

        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0

        guard (200..<300).contains(status) else {
            let envelope = try? JSONDecoder().decode(ErrorEnvelope.self, from: data)
            let text = envelope?.error?.message ?? String(data: data, encoding: .utf8) ?? ""
            throw ChatError.http(status: status, body: text)
        }

        let decoded: Reply
        do {
            decoded = try JSONDecoder().decode(Reply.self, from: data)
        } catch {
            let bodyText = String(data: data, encoding: .utf8) ?? "未知"
            throw ChatError.decode(String(bodyText.prefix(200)))
        }

        let content = decoded.choices?.first?.message?.content?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        guard !content.isEmpty else { throw ChatError.emptyReply }

        let prompt = decoded.usage?.prompt_tokens ?? 0
        let completion = decoded.usage?.completion_tokens ?? 0
        let usage = CallUsage(
            promptTokens: prompt,
            completionTokens: completion,
            costUSD: ModelPricing.cost(model: connection.model, promptTokens: prompt, completionTokens: completion)
        )
        return CompletionResult(text: content, usage: usage)
    }

    static func endpoint(_ rawBaseURL: String) throws -> URL {
        let raw = rawBaseURL.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !raw.isEmpty else { throw ChatError.badBaseURL(raw) }
        var base = raw
        while base.hasSuffix("/") { base.removeLast() }
        guard let url = URL(string: base + "/chat/completions") else {
            throw ChatError.badBaseURL(raw)
        }
        return url
    }
}
