import SwiftUI

struct ChatView: View {
    @EnvironmentObject private var chat: ChatStore
    @EnvironmentObject private var terminal: TerminalController
    @EnvironmentObject private var browser: BrowserController
    @EnvironmentObject private var appState: AppState

    var body: some View {
        NavigationSplitView {
            ThreadListView()
                .navigationTitle("会话")
                .toolbar { toolbarNew }
        } detail: {
            ChatDetailView()
        }
        .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
        .environment(\.openURL, OpenURLAction { url in
            // 聊天里的链接跳转到内置浏览器。
            Task { @MainActor in
                browser.load(url)
                appState.selectedTab = .browser
            }
            return .handled
        })
    }

    private var toolbarNew: some ToolbarContent {
        ToolbarItem(placement: .topBarTrailing) {
            Button {
                chat.newThread()
            } label: {
                Image(systemName: "square.and.pencil")
            }
        }
    }
}

// MARK: - 会话列表

private struct ThreadListView: View {
    @EnvironmentObject private var chat: ChatStore
    @State private var searchText = ""
    @State private var renamingThread: ChatThread?
    @State private var renameText = ""

    private var filteredThreads: [ChatThread] {
        let query = searchText.trimmingCharacters(in: .whitespaces)
        guard !query.isEmpty else { return chat.threads }
        return chat.threads.filter { thread in
            thread.title.localizedCaseInsensitiveContains(query) ||
            thread.messages.contains { $0.content.localizedCaseInsensitiveContains(query) }
        }
    }

    var body: some View {
        List(selection: Binding(
            get: { chat.activeThreadID },
            set: { id in if let id { chat.select(id) } }
        )) {
            ForEach(filteredThreads) { thread in
                VStack(alignment: .leading, spacing: 3) {
                    Text(thread.title.isEmpty ? "新会话" : thread.title)
                        .font(.system(size: 15, weight: .medium, design: .rounded))
                        .lineLimit(1)
                    Text(thread.updatedAt.formatted(date: .abbreviated, time: .shortened))
                        .font(.system(size: 11, weight: .regular, design: .rounded))
                        .foregroundStyle(.secondary)
                }
                .tag(thread.id)
                .contextMenu {
                    Button {
                        renameText = thread.title
                        renamingThread = thread
                    } label: {
                        Label("重命名", systemImage: "pencil")
                    }
                }
                .swipeActions(edge: .trailing) {
                    Button(role: .destructive) {
                        chat.delete(thread.id)
                    } label: {
                        Label("删除", systemImage: "trash")
                    }
                }
                .swipeActions(edge: .leading) {
                    Button {
                        renameText = thread.title
                        renamingThread = thread
                    } label: {
                        Label("重命名", systemImage: "pencil")
                    }
                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
                }
            }
        }
        .listStyle(.sidebar)
        .searchable(text: $searchText, placement: .sidebar, prompt: "搜索会话")
        .alert("重命名会话", isPresented: Binding(
            get: { renamingThread != nil },
            set: { if !$0 { renamingThread = nil } }
        )) {
            TextField("会话名称", text: $renameText)
            Button("取消", role: .cancel) { renamingThread = nil }
            Button("保存") {
                if let thread = renamingThread {
                    let name = renameText.trimmingCharacters(in: .whitespacesAndNewlines)
                    chat.rename(thread.id, to: name.isEmpty ? "新会话" : name)
                }
                renamingThread = nil
            }
        }
    }
}

// MARK: - 聊天详情

private struct ChatDetailView: View {
    @EnvironmentObject private var chat: ChatStore
    @EnvironmentObject private var terminal: TerminalController
    @EnvironmentObject private var appState: AppState
    @Environment(\.renderTier) private var tier

    @State private var draft = ""
    @State private var terminalMode = false

    var body: some View {
        VStack(spacing: 10) {
            header
            messages
            inputBar
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
        .navigationBarTitleDisplayMode(.inline)
    }

    private var header: some View {
        HStack(spacing: 8) {
            VStack(alignment: .leading, spacing: 3) {
                Text(chat.activeThread?.title ?? "DS Chat")
                    .font(.system(size: 20, weight: .semibold, design: .rounded))
                    .lineLimit(1)
                ModelPicker()
            }
            Spacer(minLength: 0)
        }
        .padding(.top, 6)
    }

    private var messages: some View {
        ScrollViewReader { proxy in
            ScrollView {
                VStack(spacing: 12) {
                    if let thread = chat.activeThread {
                        ForEach(thread.sortedMessages) { message in
                            MessageRow(message: message)
                                .id(message.id)
                        }
                    }

                    if chat.isSending {
                        PendingBubble()
                            .id("pending")
                    }

                    Color.clear.frame(height: 1).id("bottom")
                }
                .padding(.vertical, 8)
            }
            .scrollDismissesKeyboard(.interactively)
            .onChange(of: chat.isSending) { _, _ in scroll(proxy) }
            .onChange(of: chat.activeThread?.messages.count) { _, _ in scroll(proxy) }
            .onChange(of: chat.activeThreadID) { _, _ in scroll(proxy) }
            .onAppear { scroll(proxy) }
        }
    }

    private var inputBar: some View {
        VStack(alignment: .leading, spacing: 6) {
            if terminalMode {
                Text("终端模式：AI 会把你的需求转成命令，自动注入 v86 执行并回传输出")
                    .font(.system(size: 11, weight: .regular, design: .rounded))
                    .foregroundStyle(Color(red: 0.45, green: 0.75, blue: 0.45))
                    .padding(.horizontal, 6)
            }

            HStack(alignment: .bottom, spacing: 8) {
                TextField("和 DeepSeek 对话…", text: $draft, axis: .vertical)
                    .textFieldStyle(.plain)
                    .lineLimit(1...5)
                    .font(.system(size: 15, weight: .regular, design: .rounded))
                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
                    .padding(.horizontal, 12)
                    .padding(.vertical, 10)
                    .submitLabel(.send)
                    .onSubmit(send)

                Button {
                    withAnimation(.easeOut(duration: 0.15)) { terminalMode.toggle() }
                } label: {
                    Image(systemName: terminalMode ? "terminal.fill" : "terminal")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundStyle(terminalMode
                                         ? Color(red: 0.45, green: 0.75, blue: 0.45)
                                         : .secondary)
                        .frame(width: 40, height: 40)
                }
                .glassSurface(cornerRadius: 14)

                Button(action: send) {
                    Image(systemName: "arrow.up")
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(.white)
                        .frame(width: 42, height: 42)
                        .background(
                            Circle().fill(canSend
                                          ? AnyShapeStyle(LinearGradient(
                                              colors: [Color(red: 0.42, green: 0.32, blue: 1.0),
                                                       Color(red: 0.20, green: 0.52, blue: 1.0)],
                                              startPoint: .topLeading, endPoint: .bottomTrailing))
                                          : AnyShapeStyle(Color.gray.opacity(0.25)))
                        )
                }
                .disabled(!canSend)
            }
            .padding(5)
            .glassSurface(cornerRadius: 22)
        }
    }

    private var canSend: Bool {
        !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty && !chat.isSending
    }

    private func send() {
        let text = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        draft = ""
        guard !text.isEmpty, !chat.isSending else { return }

        if terminalMode {
            // 终端模式：AI 生成命令 → 注入 v86 → 输出回传渲染。
            chat.append(ChatMessage(role: .user, content: text))
            Task { await AICommandRunner.execute(request: text, chat: chat, terminal: terminal) }
            // 顺便切到终端 Tab，让用户实时看到命令执行。
            appState.selectedTab = .terminal
        } else {
            Task { await chat.send(text) }
        }
    }

    private func scroll(_ proxy: ScrollViewProxy) {
        if tier.animations {
            withAnimation(.easeOut(duration: 0.2)) {
                proxy.scrollTo("bottom", anchor: .bottom)
            }
        } else {
            proxy.scrollTo("bottom", anchor: .bottom)
        }
    }
}

// MARK: - 模型选择

private struct ModelPicker: View {
    @AppStorage(DSSettings.modelKey) private var model: String = DSSettings.defaultModel

    private func label(for item: String) -> String {
        switch item {
        case DSModels.pro: return "\(item) · 深度思考"
        case DSModels.flash: return "\(item) · 快速"
        default: return item
        }
    }

    var body: some View {
        Menu {
            ForEach(DSModels.all, id: \.self) { item in
                Button {
                    model = item
                } label: {
                    if item == model {
                        Label(label(for: item), systemImage: "checkmark")
                    } else {
                        Text(label(for: item))
                    }
                }
            }
        } label: {
            HStack(spacing: 4) {
                Text(model)
                    .font(.system(size: 11.5, weight: .medium, design: .monospaced))
                Image(systemName: "chevron.up.chevron.down")
                    .font(.system(size: 9, weight: .semibold))
            }
            .foregroundStyle(.secondary)
        }
    }
}

// MARK: - 消息行

private struct MessageRow: View {
    let message: ChatMessage

    var body: some View {
        switch message.role {
        case .user:
            HStack {
                Spacer(minLength: 60)
                UserBubble(content: message.content)
            }
        case .assistant, .system:
            HStack(alignment: .top) {
                AssistantBubble(message: message)
                Spacer(minLength: 24)
            }
        }
    }
}

private struct UserBubble: View {
    let content: String

    var body: some View {
        Text(content.markdownAttributed)
            .font(.system(size: 15.5, weight: .regular, design: .rounded))
            .textSelection(.enabled)
            .padding(.horizontal, 14)
            .padding(.vertical, 11)
            .glassSurface(cornerRadius: 18)
    }
}

private struct AssistantBubble: View {
    let message: ChatMessage

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            if !message.reasoning.isEmpty {
                ReasoningDisclosure(reasoning: message.reasoning)
            }

            if !message.content.isEmpty {
                MarkdownBody(content: message.content)
            }

            if let output = message.commandOutput, !output.isEmpty {
                TerminalOutputBlock(output: output)
            }
        }
        .padding(8)
        .glassSurface(cornerRadius: 20)
    }
}

/// 深度思考（reasoning_content）折叠显示。
private struct ReasoningDisclosure: View {
    let reasoning: String

    var body: some View {
        DisclosureGroup {
            Text(reasoning)
                .font(.system(size: 13, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)
                .textSelection(.enabled)
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.top, 6)
        } label: {
            Label("深度思考", systemImage: "brain.head.profile")
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(Color(red: 0.65, green: 0.55, blue: 1.0))
        }
        .tint(Color(red: 0.65, green: 0.55, blue: 1.0))
    }
}

/// 终端输出块：深色等宽字体渲染 AI 执行命令回传的 stdout/stderr。
private struct TerminalOutputBlock: View {
    let output: String

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("终端输出")
                .font(.system(size: 11, weight: .semibold, design: .monospaced))
                .foregroundStyle(.white.opacity(0.5))
                .padding(.horizontal, 12)
                .padding(.top, 9)
                .padding(.bottom, 7)

            ScrollView([.horizontal, .vertical], showsIndicators: true) {
                Text(output)
                    .font(.system(size: 12, weight: .regular, design: .monospaced))
                    .foregroundStyle(.white.opacity(0.9))
                    .textSelection(.enabled)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.horizontal, 12)
                    .padding(.bottom, 10)
            }
            .frame(maxHeight: 260)
        }
        .background(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .fill(Color(red: 0.04, green: 0.05, blue: 0.08))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .strokeBorder(Color.white.opacity(0.08), lineWidth: 1)
        )
    }
}

/// 非流式请求等待中的气泡。
private struct PendingBubble: View {
    var body: some View {
        HStack(alignment: .top) {
            HStack(spacing: 8) {
                ProgressView()
                Text("思考中…")
                    .font(.system(size: 13, weight: .regular, design: .rounded))
                    .foregroundStyle(.secondary)
            }
            .padding(12)
            .glassSurface(cornerRadius: 20)
            Spacer(minLength: 24)
        }
    }
}
