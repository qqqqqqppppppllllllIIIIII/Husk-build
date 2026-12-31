import Foundation
import PDFKit
import UIKit

@MainActor
final class ChatStore: ObservableObject {
    @Published private(set) var conversations: [Conversation] = []
    @Published var selectedID: UUID?
    @Published private(set) var streamingConversationID: UUID?
    @Published var errorMessage: String?
    @Published var draftAttachments: [Attachment] = []
    /// 当前生效的凭据来源，界面用于提示「站点登录态 / 内置 key」。
    @Published private(set) var credentialSource = "内置 key"

    private let config: AppConfig
    private unowned let credential: CredentialProviding
    private let directory: URL
    private let attachmentsDirectory: URL
    private var streamTask: Task<Void, Never>?

    private static let defaultTitle = "新对话"

    init(credential: CredentialProviding, config: AppConfig = .current) {
        self.credential = credential
        self.config = config
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("Wylon", isDirectory: true)
        directory = base
        attachmentsDirectory = base.appendingPathComponent("Attachments", isDirectory: true)
        try? FileManager.default.createDirectory(at: attachmentsDirectory, withIntermediateDirectories: true)
        load()
        selectedID = conversations.first?.id
    }

    // MARK: - 会话

    func conversation(_ id: UUID) -> Conversation? {
        conversations.first { $0.id == id }
    }

    var isStreaming: Bool {
        streamingConversationID != nil
    }

    @discardableResult
    func newConversation() -> UUID {
        let conversation = Conversation(title: Self.defaultTitle)
        conversations.insert(conversation, at: 0)
        selectedID = conversation.id
        errorMessage = nil
        draftAttachments = []
        persist()
        return conversation.id
    }

    func deleteConversations(at offsets: IndexSet) {
        let removedIDs = offsets.map { conversations[$0].id }
        for index in offsets.sorted(by: >) {
            conversations.remove(at: index)
        }
        if let selectedID, removedIDs.contains(selectedID) {
            self.selectedID = conversations.first?.id
        }
        persist()
    }

    // MARK: - 发送

    func send(_ rawText: String) {
        guard streamingConversationID == nil else { return }

        let text = rawText.trimmingCharacters(in: .whitespacesAndNewlines)
        let attachments = draftAttachments
        guard !text.isEmpty || !attachments.isEmpty else { return }

        let id: UUID
        if let selectedID, conversations.contains(where: { $0.id == selectedID }) {
            id = selectedID
        } else {
            id = newConversation()
        }
        guard let index = conversations.firstIndex(where: { $0.id == id }) else { return }

        draftAttachments = []
        errorMessage = nil

        var userMessage = Message(role: .user, text: text)
        userMessage.attachments = attachments
        conversations[index].messages.append(userMessage)
        if conversations[index].title == Self.defaultTitle {
            conversations[index].title = Self.makeTitle(text: text, attachments: attachments)
        }

        let history = conversations[index].messages
        conversations[index].messages.append(Message(role: .assistant, text: ""))
        conversations[index].updatedAt = Date()
        let payload = Self.makePayload(history, attachmentsDirectory: attachmentsDirectory)

        conversations.sort { $0.updatedAt > $1.updatedAt }
        persist()
        streamingConversationID = id

        streamTask = Task { [weak self] in
            guard let self else { return }
            // 优先复用站点登录态里的凭证，取不到才退回包内置 key
            let resolved = await self.credential.resolveAPIKey()
            self.credentialSource = resolved?.source ?? "内置 key"
            let client = APIClient(config: self.config, apiKey: resolved?.key ?? self.config.apiKey)
            do {
                for try await event in client.stream(messages: payload) {
                    switch event {
                    case .delta(let piece):
                        self.appendDelta(piece, to: id)
                    case .reasoning:
                        break
                    }
                }
                self.finishStream(id, error: nil)
            } catch {
                self.finishStream(id, error: error)
            }
        }
    }

    func stop() {
        streamTask?.cancel()
    }

    private func appendDelta(_ piece: String, to id: UUID) {
        guard let conversationIndex = conversations.firstIndex(where: { $0.id == id }),
              let lastIndex = conversations[conversationIndex].messages.indices.last,
              conversations[conversationIndex].messages[lastIndex].role == .assistant
        else { return }
        conversations[conversationIndex].messages[lastIndex].text += piece
    }

    private func finishStream(_ id: UUID, error: Error?) {
        if let error, !Self.isCancellation(error) {
            errorMessage = error.localizedDescription
        }
        if let conversationIndex = conversations.firstIndex(where: { $0.id == id }) {
            if let lastIndex = conversations[conversationIndex].messages.indices.last,
               conversations[conversationIndex].messages[lastIndex].role == .assistant,
               conversations[conversationIndex].messages[lastIndex].text.isEmpty {
                conversations[conversationIndex].messages.remove(at: lastIndex)
            }
            conversations[conversationIndex].updatedAt = Date()
        }
        streamingConversationID = nil
        streamTask = nil
        persist()
    }

    private static func isCancellation(_ error: Error) -> Bool {
        if error is CancellationError { return true }
        let nsError = error as NSError
        return nsError.domain == NSURLErrorDomain && nsError.code == NSURLErrorCancelled
    }

    // MARK: - 附件

    func addImage(data: Data, name: String) {
        let jpeg = UIImage(data: data)?.jpegData(compressionQuality: 0.85) ?? data
        let storedName = UUID().uuidString + ".jpg"
        let target = attachmentsDirectory.appendingPathComponent(storedName)
        guard (try? jpeg.write(to: target)) != nil else {
            errorMessage = "图片无法读取"
            return
        }
        draftAttachments.append(Attachment(kind: .image, name: name, storedName: storedName, text: nil))
    }

    func addDocument(at url: URL) {
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }

        guard let data = try? Data(contentsOf: url) else {
            errorMessage = "无法读取文件：\(url.lastPathComponent)"
            return
        }
        let ext = url.pathExtension.isEmpty ? "txt" : url.pathExtension.lowercased()
        let storedName = UUID().uuidString + "." + ext
        try? data.write(to: attachmentsDirectory.appendingPathComponent(storedName))
        draftAttachments.append(Attachment(kind: .document,
                                           name: url.lastPathComponent,
                                           storedName: storedName,
                                           text: Self.extractText(from: url, data: data)))
    }

    func removeDraftAttachment(_ id: UUID) {
        draftAttachments.removeAll { $0.id == id }
    }

    private static func extractText(from url: URL, data: Data) -> String {
        var text: String?
        if url.pathExtension.lowercased() == "pdf" {
            text = PDFDocument(url: url)?.string
        }
        if text == nil { text = String(data: data, encoding: .utf8) }
        if text == nil { text = String(decoding: data, as: UTF8.self) }
        let cleaned = (text ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        if cleaned.isEmpty {
            return "（该文件无法解析为文本）"
        }
        return String(cleaned.prefix(60_000))
    }

    // MARK: - 请求体

    private static func makePayload(_ messages: [Message], attachmentsDirectory: URL) -> [ChatMessage] {
        messages.compactMap { message in
            var text = message.text
            var parts: [ChatMessage.Part] = []

            for attachment in message.attachments {
                switch attachment.kind {
                case .document:
                    if let content = attachment.text, !content.isEmpty {
                        text += "\n\n【附件：\(attachment.name)】\n\(content)"
                    }
                case .image:
                    if let dataURL = dataURL(for: attachment, in: attachmentsDirectory) {
                        parts.append(ChatMessage.Part(type: "image_url", imageURL: .init(url: dataURL)))
                    }
                }
            }

            let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
            if parts.isEmpty {
                return trimmed.isEmpty ? nil : ChatMessage(role: message.role.rawValue, content: .text(trimmed))
            }
            if !trimmed.isEmpty {
                parts.insert(ChatMessage.Part(type: "text", text: trimmed), at: 0)
            }
            return ChatMessage(role: message.role.rawValue, content: .parts(parts))
        }
    }

    private static func dataURL(for attachment: Attachment, in directory: URL) -> String? {
        let url = directory.appendingPathComponent(attachment.storedName)
        guard let data = try? Data(contentsOf: url) else { return nil }
        let mime: String
        switch url.pathExtension.lowercased() {
        case "png": mime = "image/png"
        case "heic": mime = "image/heic"
        default: mime = "image/jpeg"
        }
        return "data:\(mime);base64,\(data.base64EncodedString())"
    }

    private static func makeTitle(text: String, attachments: [Attachment]) -> String {
        let base = text.isEmpty ? (attachments.first?.name ?? defaultTitle) : text
        let line = base.split(separator: "\n").first.map(String.init) ?? base
        return String(line.prefix(24))
    }

    // MARK: - 本地持久化

    private var storeURL: URL {
        directory.appendingPathComponent("conversations.json")
    }

    private func load() {
        guard let data = try? Data(contentsOf: storeURL),
              let decoded = try? JSONDecoder().decode([Conversation].self, from: data)
        else { return }
        conversations = decoded.sorted { $0.updatedAt > $1.updatedAt }
    }

    private func persist() {
        guard let data = try? JSONEncoder().encode(conversations) else { return }
        try? data.write(to: storeURL, options: .atomic)
    }
}
