import Foundation

enum ChatRole: String, Codable {
    case user
    case assistant
}

struct Attachment: Codable, Identifiable, Hashable {
    enum Kind: String, Codable {
        case image
        case document
    }

    var id = UUID()
    var kind: Kind
    var name: String
    /// 实际落盘的文件名（位于 App 容器的 Attachments 目录）。
    var storedName: String
    /// 文档抽取出的纯文本。
    var text: String?
}

struct Message: Codable, Identifiable, Hashable {
    var id = UUID()
    var role: ChatRole
    var text: String
    var attachments: [Attachment] = []
    var createdAt = Date()
}

struct Conversation: Codable, Identifiable, Hashable {
    var id = UUID()
    var title: String
    var messages: [Message] = []
    var updatedAt = Date()
}
