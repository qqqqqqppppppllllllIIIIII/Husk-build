import SwiftUI

struct RootView: View {
    @StateObject private var session: SiteSession
    @StateObject private var chat: ChatStore
    @State private var showChat = false

    init() {
        let session = SiteSession()
        _session = StateObject(wrappedValue: session)
        _chat = StateObject(wrappedValue: ChatStore(credential: session))
    }

    var body: some View {
        SiteView(session: session) {
            showChat = true
        }
        .fullScreenCover(isPresented: $showChat) {
            ChatShellView(store: chat)
        }
        .tint(Theme.accent)
    }
}

struct ChatShellView: View {
    @ObservedObject var store: ChatStore
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationSplitView {
            ConversationList(store: store) { dismiss() }
                .navigationSplitViewColumnWidth(min: 240, ideal: 290, max: 340)
        } detail: {
            if let id = store.selectedID, store.conversation(id) != nil {
                ChatDetailView(store: store, conversationID: id)
            } else {
                StartView { store.newConversation() }
            }
        }
        .navigationSplitViewStyle(.balanced)
        .tint(Theme.accent)
    }
}

struct ConversationList: View {
    @ObservedObject var store: ChatStore
    let onClose: () -> Void

    var body: some View {
        List(selection: $store.selectedID) {
            ForEach(store.conversations) { conversation in
                HStack(spacing: 10) {
                    BrandMark(size: 26)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(conversation.title)
                            .font(.subheadline.weight(.medium))
                            .lineLimit(1)
                        Text(Self.subtitle(conversation))
                            .font(.caption2)
                            .foregroundStyle(.secondary)
                    }
                }
                .padding(.vertical, 3)
                .tag(conversation.id)
            }
            .onDelete { store.deleteConversations(at: $0) }
        }
        .listStyle(.sidebar)
        .navigationTitle("Wylon")
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button(action: onClose) {
                    HStack(spacing: 5) {
                        Glyph(kind: .globe, size: 15)
                        Text("站点")
                            .font(.subheadline)
                    }
                }
            }
            ToolbarItem(placement: .primaryAction) {
                Button {
                    store.newConversation()
                } label: {
                    Glyph(kind: .compose, size: 18)
                }
                .accessibilityLabel("新对话")
            }
        }
    }

    private static func subtitle(_ conversation: Conversation) -> String {
        let formatter = RelativeDateTimeFormatter()
        formatter.locale = Locale(identifier: "zh_CN")
        formatter.unitsStyle = .short
        return formatter.localizedString(for: conversation.updatedAt, relativeTo: Date())
    }
}

struct StartView: View {
    let onNewChat: () -> Void

    var body: some View {
        VStack(spacing: 16) {
            BrandMark(size: 72)
            Text("Wylon")
                .font(.title2.weight(.semibold))
            Text("与模型直接对话：流式回复、多会话、可带图片与文档。")
                .font(.callout)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
            Button(action: onNewChat) {
                HStack(spacing: 6) {
                    Glyph(kind: .compose, size: 16, color: .white)
                    Text("开始新对话")
                }
                .padding(.horizontal, 18)
                .padding(.vertical, 10)
                .background(Capsule().fill(Theme.brandGradient))
                .foregroundStyle(.white)
            }
            .buttonStyle(.plain)
            .padding(.top, 4)
        }
        .padding(32)
        .frame(maxWidth: 420)
    }
}
