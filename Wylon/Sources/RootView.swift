import SwiftUI

struct RootView: View {
    @StateObject private var store = ChatStore()

    var body: some View {
        NavigationSplitView {
            ConversationList(store: store)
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

    var body: some View {
        List(selection: $store.selectedID) {
            ForEach(store.conversations) { conversation in
                VStack(alignment: .leading, spacing: 3) {
                    Text(conversation.title)
                        .font(.subheadline.weight(.medium))
                        .lineLimit(1)
                    Text(Self.subtitle(conversation))
                        .font(.caption2)
                        .foregroundStyle(.secondary)
                }
                .padding(.vertical, 3)
                .tag(conversation.id)
            }
            .onDelete { store.deleteConversations(at: $0) }
        }
        .listStyle(.sidebar)
        .navigationTitle("Wylon")
        .toolbar {
            ToolbarItem(placement: .primaryAction) {
                Button {
                    store.newConversation()
                } label: {
                    Image(systemName: "square.and.pencil")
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
            LogoMark(size: 68)
            Text("Wylon")
                .font(.title2.weight(.semibold))
            Text("直接与模型对话：流式回复、多会话、可带图片与文档。")
                .font(.callout)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
            Button("开始新对话", action: onNewChat)
                .buttonStyle(.borderedProminent)
                .padding(.top, 4)
        }
        .padding(32)
        .frame(maxWidth: 420)
    }
}
