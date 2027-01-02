import SwiftUI

struct ChatMessage: Identifiable, Equatable {
  let id = UUID()
  var text: String
  var mine: Bool
  var time = Date()
}

struct ChatSession: Identifiable, Equatable {
  let id = UUID()
  var title: String
  var messages: [ChatMessage]
  var updated = Date()
}

final class ChatStore: ObservableObject {
  @Published var sessions: [ChatSession] = [
    ChatSession(title: "新对话", messages: [])
  ]
  @Published var activeID: UUID?
  @Published var draft = ""

  init() { activeID = sessions.first?.id }

  var active: ChatSession {
    get { sessions.first { $0.id == activeID } ?? sessions[0] }
    set {
      if let index = sessions.firstIndex(where: { $0.id == newValue.id }) {
        sessions[index] = newValue
      }
    }
  }

  func newSession() {
    let session = ChatSession(title: "新对话", messages: [])
    sessions.insert(session, at: 0)
    activeID = session.id
  }

  func send() {
    let text = draft.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !text.isEmpty else { return }
    draft = ""
    var session = active
    session.messages.append(ChatMessage(text: text, mine: true))
    if session.title == "新对话" {
      session.title = String(text.prefix(18))
    }
    session.updated = Date()
    active = session
    let reply = "本机这一版只把界面和智能体安装做完了。对话要由主机上的 Agent 引擎跑，接上主机后这里就会用你选的智能体回复。"
    Task { @MainActor [weak self] in
      try? await Task.sleep(nanoseconds: 450_000_000)
      guard let self else { return }
      var updated = self.active
      updated.messages.append(ChatMessage(text: reply, mine: false))
      self.active = updated
    }
  }
}

struct HomeView: View {
  @EnvironmentObject private var settings: AppSettings
  @EnvironmentObject private var installer: AgentInstaller
  @StateObject private var chat = ChatStore()
  @State private var drawer = false
  @State private var settingsSheet = false

  var body: some View {
    ZStack {
      PageBackground(light: true)
      VStack(spacing: 0) {
        header
        conversation
        composer
      }
    }
    .sheet(isPresented: $drawer) {
      SessionDrawer(chat: chat,
                    openSettings: {
                      drawer = false
                      settingsSheet = true
                    })
    }
    .sheet(isPresented: $settingsSheet) {
      NavigationStack { SettingsView() }
    }
    .overlay(alignment: .bottom) {
      if let toast = installer.toast {
        ToastBar(text: toast) { installer.dismissToast() }
          .padding(.bottom, 96)
          .transition(.move(edge: .bottom).combined(with: .opacity))
      }
    }
    .animation(.easeInOut(duration: 0.2), value: installer.toast)
  }

  private var header: some View {
    HStack(spacing: 12) {
      Button {
        drawer = true
      } label: {
        Image(systemName: "line.3.horizontal")
          .font(.system(size: 17, weight: .semibold))
          .foregroundStyle(Palette.lightText)
          .frame(width: 38, height: 38)
          .background(Circle().fill(Color.white.opacity(0.55)))
      }
      .buttonStyle(.plain)

      Spacer()

      VStack(spacing: 2) {
        Text(chat.active.title == "新对话" ? "DSH Go" : chat.active.title)
          .font(.system(size: 16, weight: .semibold))
          .foregroundStyle(Palette.lightText)
        Text(agentLabel)
          .font(.system(size: 11))
          .foregroundStyle(Palette.lightText.opacity(0.5))
      }

      Spacer()

      Button {
        chat.newSession()
      } label: {
        Image(systemName: "square.and.pencil")
          .font(.system(size: 16, weight: .semibold))
          .foregroundStyle(Palette.lightText)
          .frame(width: 38, height: 38)
          .background(Circle().fill(Color.white.opacity(0.55)))
      }
      .buttonStyle(.plain)
    }
    .padding(.horizontal, 16)
    .padding(.vertical, 10)
  }

  private var agentLabel: String {
    if settings.defaultAgent == "follow" { return "DSH · 跟随上次" }
    return AgentCatalog.entry(id: settings.defaultAgent)?.name ?? "DSH"
  }

  private var conversation: some View {
    ScrollViewReader { proxy in
      ScrollView {
        VStack(spacing: 14) {
          if chat.active.messages.isEmpty {
            emptyState
          }
          ForEach(chat.active.messages) { message in
            MessageBubble(message: message)
              .id(message.id)
          }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 20)
        .frame(maxWidth: 720)
        .frame(maxWidth: .infinity)
      }
      .scrollIndicators(.hidden)
      .onChange(of: chat.active.messages.count) { _, _ in
        if let last = chat.active.messages.last {
          withAnimation { proxy.scrollTo(last.id, anchor: .bottom) }
        }
      }
    }
  }

  private var emptyState: some View {
    VStack(spacing: 14) {
      Spacer(minLength: 60)
      BrandMark(size: 84)
      Text("有什么想做的？")
        .font(.system(size: 22, weight: .light, design: .rounded))
        .foregroundStyle(Palette.lightText)
      Text("截图、报错、一段想法，丢进来就行")
        .font(.system(size: 13))
        .foregroundStyle(Palette.lightText.opacity(0.5))
      HStack(spacing: 8) {
        ForEach(["帮我看看这个报错", "整理一下今天的记录", "写个脚本"], id: \.self) { text in
          Button {
            chat.draft = text
          } label: {
            Text(text)
              .font(.system(size: 12))
              .padding(.horizontal, 12)
              .padding(.vertical, 8)
              .background(Color.white.opacity(0.6), in: Capsule())
              .foregroundStyle(Palette.lightText.opacity(0.75))
          }
          .buttonStyle(.plain)
        }
      }
      .padding(.top, 4)
      Spacer(minLength: 40)
    }
  }

  private var composer: some View {
    VStack(spacing: 0) {
      HStack(alignment: .bottom, spacing: 10) {
        Button {
          settingsSheet = true
        } label: {
          Image(systemName: "plus")
            .font(.system(size: 16, weight: .semibold))
            .foregroundStyle(Palette.lightText.opacity(0.6))
            .frame(width: 34, height: 34)
            .background(Circle().fill(Color.white.opacity(0.7)))
        }
        .buttonStyle(.plain)

        TextField("给 \(agentLabel) 发消息…", text: $chat.draft, axis: .vertical)
          .lineLimit(1 ... 5)
          .font(.system(size: 15))
          .foregroundStyle(Palette.lightText)
          .padding(.vertical, 8)
          .submitLabel(.send)

        Button {
          chat.send()
        } label: {
          Image(systemName: "arrow.up")
            .font(.system(size: 15, weight: .bold))
            .foregroundStyle(.white)
            .frame(width: 34, height: 34)
            .background(
              Circle().fill(chat.draft.trimmingCharacters(in: .whitespaces).isEmpty
                            ? Palette.accent.opacity(0.35) : Palette.accent)
            )
        }
        .buttonStyle(.plain)
        .disabled(chat.draft.trimmingCharacters(in: .whitespaces).isEmpty)
      }
      .padding(.horizontal, 10)
      .padding(.vertical, 8)
      .background(Color.white.opacity(0.75), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
      .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous)
        .stroke(Color.white.opacity(0.9), lineWidth: 1))
      .padding(.horizontal, 12)
      .padding(.bottom, 8)
      .frame(maxWidth: 720)
    }
  }
}

struct MessageBubble: View {
  let message: ChatMessage

  var body: some View {
    HStack {
      if message.mine { Spacer(minLength: 40) }
      Text(message.text)
        .font(.system(size: 15))
        .foregroundStyle(message.mine ? .white : Palette.lightText)
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
        .background(
          message.mine
            ? AnyShapeStyle(Palette.accent)
            : AnyShapeStyle(Color.white.opacity(0.82)),
          in: RoundedRectangle(cornerRadius: 16, style: .continuous)
        )
      if !message.mine { Spacer(minLength: 40) }
    }
  }
}

struct ToastBar: View {
  let text: String
  var dismiss: () -> Void

  var body: some View {
    Button(action: dismiss) {
      Text(text)
        .font(.system(size: 13))
        .foregroundStyle(.white)
        .padding(.horizontal, 14)
        .padding(.vertical, 9)
        .background(Color(red: 0.16, green: 0.18, blue: 0.24).opacity(0.95),
                    in: RoundedRectangle(cornerRadius: 10, style: .continuous))
        .multilineTextAlignment(.center)
    }
    .buttonStyle(.plain)
    .padding(.horizontal, 24)
  }
}

struct SessionDrawer: View {
  @ObservedObject var chat: ChatStore
  var openSettings: () -> Void
  @Environment(\.dismiss) private var dismiss

  var body: some View {
    NavigationStack {
      ZStack {
        PageBackground()
        ScrollView {
          VStack(spacing: 16) {
            Button {
              chat.newSession()
              dismiss()
            } label: {
              HStack(spacing: 10) {
                Image(systemName: "plus.circle.fill")
                  .font(.system(size: 18))
                Text("新对话")
                  .font(.system(size: 15, weight: .medium))
                Spacer()
              }
              .foregroundStyle(Palette.title)
              .padding(14)
              .background(Palette.card, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
            }
            .buttonStyle(.plain)

            CardGroup {
              ForEach(Array(chat.sessions.enumerated()), id: \.element.id) { index, session in
                if index > 0 { RowDivider() }
                Button {
                  chat.activeID = session.id
                  dismiss()
                } label: {
                  HStack(spacing: 12) {
                    Image(systemName: "bubble.left")
                      .font(.system(size: 14))
                      .foregroundStyle(Palette.body)
                    Text(session.title)
                      .font(.system(size: 15))
                      .foregroundStyle(Palette.title)
                      .lineLimit(1)
                    Spacer()
                    if session.id == chat.activeID {
                      Image(systemName: "checkmark")
                        .font(.system(size: 12, weight: .bold))
                        .foregroundStyle(Palette.accent)
                    }
                  }
                  .padding(.horizontal, 14)
                  .padding(.vertical, 13)
                }
                .buttonStyle(.plain)
              }
            }

            Button(action: openSettings) {
              HStack(spacing: 12) {
                Image(systemName: "gearshape")
                  .font(.system(size: 15))
                  .foregroundStyle(Palette.body)
                Text("设置")
                  .font(.system(size: 15))
                  .foregroundStyle(Palette.title)
                Spacer()
                Image(systemName: "chevron.right")
                  .font(.system(size: 12, weight: .semibold))
                  .foregroundStyle(Palette.faint)
              }
              .padding(.horizontal, 14)
              .padding(.vertical, 13)
              .background(Palette.card, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
            }
            .buttonStyle(.plain)
          }
          .padding(16)
        }
      }
      .navigationTitle("会话")
      .navigationBarTitleDisplayMode(.inline)
      .toolbar {
        ToolbarItem(placement: .topBarTrailing) {
          Button("关闭") { dismiss() }
        }
      }
    }
  }
}
