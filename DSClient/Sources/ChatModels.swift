import Foundation

/// 单条消息：assistant 可带 DeepSeek 的 reasoning_content（深度思考）。
struct ChatMessage: Identifiable, Codable, Equatable {
    enum Role: String, Codable {
        case user
        case assistant
        case system
    }

    var id: UUID
    var role: Role
    var content: String
    var reasoning: String
    var createdAt: Date

    init(
        id: UUID = UUID(),
        role: Role,
        content: String,
        reasoning: String = "",
        createdAt: Date = Date()
    ) {
        self.id = id
        self.role = role
        self.content = content
        self.reasoning = reasoning
        self.createdAt = createdAt
    }
}

/// 一条长期记忆：跨会话保留，注入到每次请求的 system 提示中。
struct MemoryItem: Identifiable, Codable, Equatable {
    var id: UUID
    var content: String
    var createdAt: Date

    init(id: UUID = UUID(), content: String, createdAt: Date = Date()) {
        self.id = id
        self.content = content
        self.createdAt = createdAt
    }
}

/// 一个会话线程，本地持久化。
struct ChatThread: Identifiable, Codable, Equatable {
    var id: UUID
    var title: String
    var messages: [ChatMessage]
    var createdAt: Date
    var updatedAt: Date

    /// 上下文压缩：旧消息的摘要；原文仍完整保留在 messages 里，仅发送时用摘要替代。
    var contextSummary: String
    /// 已纳入摘要的消息数量（按 sortedMessages 顺序的前 N 条）。
    var compressedCount: Int

    init(id: UUID = UUID(), title: String = "新会话", messages: [ChatMessage] = [],
         createdAt: Date = Date(), updatedAt: Date = Date(),
         contextSummary: String = "", compressedCount: Int = 0) {
        self.id = id
        self.title = title
        self.messages = messages
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.contextSummary = contextSummary
        self.compressedCount = compressedCount
    }

    // 旧数据没有这两个字段，用 decodeIfPresent 兜底，避免加载失败。
    private enum CodingKeys: String, CodingKey {
        case id, title, messages, createdAt, updatedAt, contextSummary, compressedCount
    }

    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(UUID.self, forKey: .id)
        title = try c.decode(String.self, forKey: .title)
        messages = try c.decode([ChatMessage].self, forKey: .messages)
        createdAt = try c.decode(Date.self, forKey: .createdAt)
        updatedAt = try c.decode(Date.self, forKey: .updatedAt)
        contextSummary = try c.decodeIfPresent(String.self, forKey: .contextSummary) ?? ""
        compressedCount = try c.decodeIfPresent(Int.self, forKey: .compressedCount) ?? 0
    }

    var sortedMessages: [ChatMessage] {
        messages.sorted { $0.createdAt < $1.createdAt }
    }
}
