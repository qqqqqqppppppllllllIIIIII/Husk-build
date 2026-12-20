import Foundation

struct WireMessage: Codable, Hashable {
    let role: String
    let content: String

    init(_ role: String, _ content: String) {
        self.role = role
        self.content = content
    }
}

enum DeepSeekError: LocalizedError {
    case badBaseURL(String)
    case emptyReply
    case http(status: Int, body: String)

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
        }
    }
}

/// 流式事件：reasoning（深度思考）与 content（正式回复）分开推送。
enum StreamEvent {
    case reasoning(String)
    case content(String)
    case finished
}

struct DeepSeekReply {
    var content: String
    var reasoning: String
}

/// 模型本体声明的推理能力元数据（来自 GET /models）。
struct DeepSeekModelInfo: Decodable, Identifiable {
    struct Effort: Decodable {
        /// 该模型支持的全部思考强度档位，即 reasoning_effort 可接受的取值（按官方建议顺序）。
        let supported_levels: [String]
        /// 开启思考但未指定强度时的默认档位。
        let default_level: String?
    }
    let id: String
    let name: String?
    let effort: Effort?
}

enum DeepSeekClient {
    /// DeepSeek V4 深度思考开关，随请求发送：`"thinking": {"type": "enabled"}`。
    private struct Thinking: Encodable {
        let type: String
    }

    private struct RequestBody: Encodable {
        let model: String
        let messages: [WireMessage]
        let stream: Bool
        /// 思考模式下官方忽略 temperature，故不发送；非思考模式才带上。
        let temperature: Double?
        let thinking: Thinking
        let reasoning_effort: String?
    }

    private struct Chunk: Decodable {
        struct Choice: Decodable {
            struct Delta: Decodable {
                let content: String?
                let reasoning_content: String?
            }
            let delta: Delta?
        }
        let choices: [Choice]?
    }

    private struct Reply: Decodable {
        struct Choice: Decodable {
            struct Message: Decodable {
                let content: String?
                let reasoning_content: String?
            }
            let message: Message?
        }
        let choices: [Choice]?
    }

    private struct ErrorEnvelope: Decodable {
        struct Payload: Decodable { let message: String? }
        let error: Payload?
    }

    static func endpoint(_ rawBaseURL: String) throws -> URL {
        let raw = rawBaseURL.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !raw.isEmpty else { throw DeepSeekError.badBaseURL(raw) }
        var base = raw
        while base.hasSuffix("/") { base.removeLast() }
        guard let url = URL(string: base + "/chat/completions") else {
            throw DeepSeekError.badBaseURL(raw)
        }
        return url
    }

    private static func request(connection: DSConnection, messages: [WireMessage],
                                stream: Bool, temperature: Double) throws -> URLRequest {
        let url = try endpoint(connection.baseURL)
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = 300
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        let key = connection.apiKey.trimmingCharacters(in: .whitespacesAndNewlines)
        if !key.isEmpty {
            request.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.withoutEscapingSlashes]
        // 思考开启时省略 temperature、关闭时省略 reasoning_effort，避免发送 null。
        let body = RequestBody(
            model: connection.model,
            messages: messages,
            stream: stream,
            temperature: connection.thinkingEnabled ? nil : temperature,
            thinking: Thinking(type: connection.thinkingEnabled ? "enabled" : "disabled"),
            reasoning_effort: connection.thinkingEnabled ? connection.reasoningEffort : nil
        )
        // 手动剔除 nil 字段：Codable 默认会把可选 nil 编码为 null。
        var object = try encoder.encode(body)
        if let parsed = try? JSONSerialization.jsonObject(with: object),
           var dict = parsed as? [String: Any] {
            dict = dict.filter { !($0.value is NSNull) }
            object = try JSONSerialization.data(withJSONObject: dict)
        }
        request.httpBody = object
        return request
    }

    /// 拉取模型本体声明的思考强度档位（GET /models → effort.supported_levels）。
    static func fetchModels(connection: DSConnection) async throws -> [DeepSeekModelInfo] {
        let raw = connection.baseURL.trimmingCharacters(in: .whitespacesAndNewlines)
        var base = raw
        while base.hasSuffix("/") { base.removeLast() }
        guard let url = URL(string: base + "/models") else { throw DeepSeekError.badBaseURL(raw) }

        var request = URLRequest(url: url)
        request.httpMethod = "GET"
        request.timeoutInterval = 30
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        let key = connection.apiKey.trimmingCharacters(in: .whitespacesAndNewlines)
        if !key.isEmpty {
            request.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }

        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard (200..<300).contains(status) else {
            let text = String(data: data, encoding: .utf8) ?? ""
            throw DeepSeekError.http(status: status, body: text)
        }

        struct Envelope: Decodable { let data: [DeepSeekModelInfo] }
        return try JSONDecoder().decode(Envelope.self, from: data).data
    }

    /// 流式补全：逐 token 返回 reasoning_content 与 content。
    static func stream(
        connection: DSConnection,
        messages: [WireMessage],
        temperature: Double = 0.3
    ) -> AsyncThrowingStream<StreamEvent, Error> {
        AsyncThrowingStream { continuation in
            let task = Task {
                do {
                    let request = try request(connection: connection, messages: messages,
                                              stream: true, temperature: temperature)
                    let (bytes, response) = try await URLSession.shared.bytes(for: request)
                    let status = (response as? HTTPURLResponse)?.statusCode ?? 0
                    guard (200..<300).contains(status) else {
                        var body = ""
                        for try await line in bytes.lines { body += line + "\n" }
                        let envelope = try? JSONDecoder().decode(ErrorEnvelope.self, from: body.data(using: .utf8) ?? Data())
                        throw DeepSeekError.http(status: status,
                                                 body: envelope?.error?.message ?? String(body.prefix(400)))
                    }

                    for try await line in bytes.lines {
                        let trimmed = line.trimmingCharacters(in: .whitespaces)
                        guard trimmed.hasPrefix("data:") else { continue }
                        let payload = trimmed.dropFirst(5).trimmingCharacters(in: .whitespaces)
                        if payload == "[DONE]" { break }
                        guard let data = payload.data(using: .utf8),
                              let chunk = try? JSONDecoder().decode(Chunk.self, from: data),
                              let delta = chunk.choices?.first?.delta else { continue }
                        if let rc = delta.reasoning_content, !rc.isEmpty {
                            continuation.yield(.reasoning(rc))
                        }
                        if let c = delta.content, !c.isEmpty {
                            continuation.yield(.content(c))
                        }
                    }
                    continuation.yield(.finished)
                    continuation.finish()
                } catch {
                    continuation.finish(throwing: error)
                }
            }
            continuation.onTermination = { _ in task.cancel() }
        }
    }

    /// 非流式补全：返回 content 与 reasoning_content（聊天与命令生成统一走这里）。
    static func complete(
        connection: DSConnection,
        messages: [WireMessage]
    ) async throws -> DeepSeekReply {
        let request = try request(connection: connection, messages: messages,
                                  stream: false, temperature: connection.temperature)
        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard (200..<300).contains(status) else {
            let envelope = try? JSONDecoder().decode(ErrorEnvelope.self, from: data)
            let text = envelope?.error?.message ?? String(data: data, encoding: .utf8) ?? ""
            throw DeepSeekError.http(status: status, body: text)
        }

        let decoded: Reply
        do {
            decoded = try JSONDecoder().decode(Reply.self, from: data)
        } catch {
            throw DeepSeekError.http(status: status, body: "响应解析失败")
        }

        let message = decoded.choices?.first?.message
        let content = message?.content?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let reasoning = message?.reasoning_content ?? ""
        guard !content.isEmpty || !reasoning.isEmpty else { throw DeepSeekError.emptyReply }
        return DeepSeekReply(content: content, reasoning: reasoning)
    }
}
