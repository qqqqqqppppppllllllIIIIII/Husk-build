import Foundation

enum StreamEvent {
    case delta(String)
    case reasoning(String)
}

enum APIError: LocalizedError {
    case badURL
    case server(Int, String)

    var errorDescription: String? {
        switch self {
        case .badURL:
            return "接口地址无效"
        case .server(let code, let body):
            let trimmed = body.trimmingCharacters(in: .whitespacesAndNewlines)
            return trimmed.isEmpty ? "服务返回 \(code)" : "服务返回 \(code)：\(trimmed.prefix(240))"
        }
    }
}

/// OpenAI 兼容的 /chat/completions 调用（流式）。
struct APIClient {
    let config: AppConfig
    let apiKey: String

    init(config: AppConfig = .current, apiKey: String? = nil) {
        self.config = config
        self.apiKey = apiKey ?? config.apiKey
    }

    private var completionsURL: URL? {
        let base = config.baseURL.hasSuffix("/") ? String(config.baseURL.dropLast()) : config.baseURL
        return URL(string: base + "/chat/completions")
    }

    func stream(messages: [ChatMessage]) -> AsyncThrowingStream<StreamEvent, Error> {
        AsyncThrowingStream { continuation in
            let task = Task {
                do {
                    guard let url = completionsURL else { throw APIError.badURL }
                    var request = URLRequest(url: url)
                    request.httpMethod = "POST"
                    request.timeoutInterval = 120
                    request.setValue("application/json", forHTTPHeaderField: "Content-Type")
                    request.setValue("text/event-stream", forHTTPHeaderField: "Accept")
                    request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
                    request.httpBody = try JSONEncoder().encode(
                        ChatRequestBody(model: config.model, stream: true, messages: messages)
                    )

                    let (bytes, response) = try await URLSession.shared.bytes(for: request)
                    guard let http = response as? HTTPURLResponse else { throw APIError.badURL }
                    guard http.statusCode == 200 else {
                        var body = ""
                        for try await line in bytes.lines { body += line }
                        throw APIError.server(http.statusCode, body)
                    }

                    for try await line in bytes.lines {
                        guard line.hasPrefix("data:") else { continue }
                        let payload = line.dropFirst(5).trimmingCharacters(in: .whitespaces)
                        if payload == "[DONE]" { break }
                        guard let data = payload.data(using: .utf8),
                              let chunk = try? JSONDecoder().decode(StreamChunk.self, from: data),
                              let delta = chunk.choices.first?.delta
                        else { continue }
                        if let reasoning = delta.reasoning, !reasoning.isEmpty {
                            continuation.yield(.reasoning(reasoning))
                        }
                        if let content = delta.content, !content.isEmpty {
                            continuation.yield(.delta(content))
                        }
                    }
                    continuation.finish()
                } catch {
                    continuation.finish(throwing: error)
                }
            }
            continuation.onTermination = { _ in task.cancel() }
        }
    }
}

struct ChatMessage: Encodable {
    let role: String
    let content: Content

    enum Content: Encodable {
        case text(String)
        case parts([Part])

        func encode(to encoder: Encoder) throws {
            var container = encoder.singleValueContainer()
            switch self {
            case .text(let value):
                try container.encode(value)
            case .parts(let parts):
                try container.encode(parts)
            }
        }
    }

    struct Part: Encodable {
        let type: String
        var text: String? = nil
        var imageURL: ImageURL? = nil

        enum CodingKeys: String, CodingKey {
            case type
            case text
            case imageURL = "image_url"
        }

        struct ImageURL: Encodable {
            let url: String
        }
    }
}

private struct ChatRequestBody: Encodable {
    let model: String
    let stream: Bool
    let messages: [ChatMessage]
}

private struct StreamChunk: Decodable {
    struct Choice: Decodable {
        struct Delta: Decodable {
            let content: String?
            let reasoning: String?
        }

        let delta: Delta?
    }

    let choices: [Choice]
}
