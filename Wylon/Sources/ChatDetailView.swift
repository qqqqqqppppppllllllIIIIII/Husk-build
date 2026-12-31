import PhotosUI
import SwiftUI
import UniformTypeIdentifiers

struct ChatDetailView: View {
    @ObservedObject var store: ChatStore
    let conversationID: UUID

    @State private var draft = ""
    @State private var photoItem: PhotosPickerItem?
    @State private var showDocuments = false
    @FocusState private var inputFocused: Bool

    private var messages: [Message] {
        store.conversation(conversationID)?.messages ?? []
    }

    private var isStreaming: Bool {
        store.streamingConversationID == conversationID
    }

    var body: some View {
        VStack(spacing: 0) {
            transcript
            if let error = store.errorMessage {
                errorBanner(error)
            }
            composer
        }
        .background(Color(.systemBackground))
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .principal) {
                VStack(spacing: 1) {
                    Text(store.conversation(conversationID)?.title ?? "Wylon")
                        .font(.headline)
                        .lineLimit(1)
                    Text("凭据：\(store.credentialSource)")
                        .font(.caption2)
                        .foregroundStyle(.secondary)
                }
            }
        }
        .onChange(of: photoItem) { item in
            guard let item else { return }
            Task {
                if let data = try? await item.loadTransferable(type: Data.self) {
                    store.addImage(data: data, name: "图片.jpg")
                } else {
                    store.errorMessage = "照片读取失败"
                }
                photoItem = nil
            }
        }
        .fileImporter(isPresented: $showDocuments,
                      allowedContentTypes: [.pdf, .plainText, .rtf, .json, .commaSeparatedText, .text, .data],
                      allowsMultipleSelection: false) { result in
            switch result {
            case .success(let urls):
                if let url = urls.first { store.addDocument(at: url) }
            case .failure(let error):
                store.errorMessage = error.localizedDescription
            }
        }
    }

    // MARK: - 消息列表

    private var transcript: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 14) {
                    if messages.isEmpty {
                        WelcomeView { suggestion in
                            draft = suggestion
                            inputFocused = true
                        }
                    }
                    ForEach(messages) { message in
                        MessageRow(message: message,
                                   isLatest: message.id == messages.last?.id,
                                   isStreaming: isStreaming)
                            .id(message.id)
                    }
                    Color.clear.frame(height: 1).id("bottom")
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 16)
            }
            .scrollDismissesKeyboard(.interactively)
            .onChange(of: messages.count) { _ in scrollDown(proxy) }
            .onChange(of: messages.last?.text.count ?? 0) { _ in scrollDown(proxy) }
        }
    }

    private func scrollDown(_ proxy: ScrollViewProxy) {
        withAnimation(.easeOut(duration: 0.15)) {
            proxy.scrollTo("bottom", anchor: .bottom)
        }
    }

    private func errorBanner(_ message: String) -> some View {
        HStack(alignment: .top, spacing: 8) {
            Glyph(kind: .spark, size: 13, color: .orange)
            Text(message)
                .font(.caption)
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, alignment: .leading)
            Button {
                store.errorMessage = nil
            } label: {
                Glyph(kind: .close, size: 12, color: .secondary)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
        .background(Color.orange.opacity(0.10))
    }

    // MARK: - 输入区

    private var canSend: Bool {
        !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || !store.draftAttachments.isEmpty
    }

    private var composer: some View {
        VStack(spacing: 0) {
            if !store.draftAttachments.isEmpty {
                attachmentBar
            }
            HStack(alignment: .bottom, spacing: 6) {
                PhotosPicker(selection: $photoItem, matching: .images) {
                    Glyph(kind: .photo, size: 19)
                        .frame(width: 32, height: 34)
                }

                Button {
                    showDocuments = true
                } label: {
                    Glyph(kind: .doc, size: 19)
                        .frame(width: 32, height: 34)
                }
                .buttonStyle(.plain)

                TextField("发消息给 Wylon", text: $draft, axis: .vertical)
                    .lineLimit(1...6)
                    .focused($inputFocused)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 9)
                    .background(
                        RoundedRectangle(cornerRadius: 18, style: .continuous)
                            .fill(Color(.secondarySystemBackground))
                    )

                Button {
                    if isStreaming {
                        store.stop()
                    } else {
                        let text = draft
                        draft = ""
                        store.send(text)
                    }
                } label: {
                    Glyph(kind: isStreaming ? .stop : .send, size: 17, color: .white)
                        .frame(width: 34, height: 34)
                        .background(
                            Circle().fill(canSend || isStreaming ? AnyShapeStyle(Theme.brandGradient)
                                                                : AnyShapeStyle(Color(.systemGray3)))
                        )
                }
                .buttonStyle(.plain)
                .disabled(!canSend && !isStreaming)
                .accessibilityLabel(isStreaming ? "停止" : "发送")
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 9)
        }
        .background(.bar)
    }

    private var attachmentBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(store.draftAttachments) { attachment in
                    HStack(spacing: 6) {
                        Glyph(kind: attachment.kind == .image ? .photo : .doc, size: 11, color: .secondary)
                        Text(attachment.name)
                            .font(.caption2)
                            .lineLimit(1)
                        Button {
                            store.removeDraftAttachment(attachment.id)
                        } label: {
                            Glyph(kind: .close, size: 10, color: .secondary)
                        }
                        .buttonStyle(.plain)
                    }
                    .foregroundStyle(.secondary)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(Capsule().fill(Color(.secondarySystemBackground)))
                }
            }
            .padding(.horizontal, 12)
            .padding(.top, 9)
        }
    }
}

struct MessageRow: View {
    let message: Message
    let isLatest: Bool
    let isStreaming: Bool

    private var isUser: Bool { message.role == .user }

    var body: some View {
        HStack(alignment: .bottom, spacing: 8) {
            if isUser { Spacer(minLength: 44) }

            VStack(alignment: .leading, spacing: 8) {
                if !message.attachments.isEmpty {
                    HStack(spacing: 6) {
                        ForEach(message.attachments) { attachment in
                            HStack(spacing: 5) {
                                Glyph(kind: attachment.kind == .image ? .photo : .doc,
                                      size: 10,
                                      color: isUser ? .white : Theme.accent)
                                Text(attachment.name)
                                    .font(.caption2)
                                    .lineLimit(1)
                            }
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(Capsule().fill(Color.white.opacity(isUser ? 0.18 : 0.10)))
                        }
                    }
                }

                if message.text.isEmpty {
                    if isStreaming && isLatest {
                        HStack(spacing: 8) {
                            ProgressView().controlSize(.small)
                            Text("思考中…")
                                .font(.callout)
                                .foregroundStyle(.secondary)
                        }
                    }
                } else {
                    Text(message.text)
                        .font(.body)
                        .textSelection(.enabled)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .fill(isUser ? AnyShapeStyle(Theme.brandGradient)
                                 : AnyShapeStyle(Color(.secondarySystemBackground)))
            )
            .foregroundStyle(isUser ? Color.white : Color.primary)

            if !isUser { Spacer(minLength: 44) }
        }
    }
}

struct WelcomeView: View {
    let onSuggestion: (String) -> Void

    private let suggestions = [
        "帮我总结这份文档的要点",
        "写一个 SwiftUI 列表示例",
        "把这段文字翻译成英文",
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            BrandMark(size: 56)
                .padding(.bottom, 4)
            HStack(spacing: 7) {
                Glyph(kind: .spark, size: 15)
                Text("有什么可以帮你？")
                    .font(.title3.weight(.semibold))
            }
            ForEach(suggestions, id: \.self) { suggestion in
                Button {
                    onSuggestion(suggestion)
                } label: {
                    HStack {
                        Text(suggestion).font(.callout)
                        Spacer(minLength: 12)
                        Glyph(kind: .chevron, size: 12, color: .secondary)
                    }
                    .padding(.horizontal, 14)
                    .padding(.vertical, 11)
                    .background(
                        RoundedRectangle(cornerRadius: 14, style: .continuous)
                            .fill(Color(.secondarySystemBackground))
                    )
                }
                .buttonStyle(.plain)
            }
        }
        .frame(maxWidth: 520, alignment: .leading)
        .padding(.top, 24)
    }
}
