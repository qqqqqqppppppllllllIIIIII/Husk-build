import SwiftUI

struct ChatView: View {
    @EnvironmentObject private var session: SessionStore
    @EnvironmentObject private var agentStore: AgentStore
    @EnvironmentObject private var pluginStore: PluginStore
    @Environment(\.renderTier) private var tier

    @State private var showSettings = false
    @State private var draft = ""
    @State private var commandContext: CommandContext?
    @State private var showPlugins = false

    var body: some View {
        VStack(spacing: 10) {
            header
            transcript
            bottomBar
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
        .onAppear { session.bind(agentStore: agentStore, pluginStore: pluginStore) }
        .sheet(isPresented: $showSettings) {
            SettingsView()
        }
        .sheet(isPresented: $showPlugins) {
            PluginsView()
        }
        .sheet(item: $commandContext) { context in
            CommandSheet(language: context.language, context: context.messages)
        }
        .alert("并发提示", isPresented: concurrencyBinding) {
            Button("取消", role: .cancel) { session.concurrencyCount = nil }
            Button("继续并发") {
                session.concurrencyCount = nil
                Task { await session.startRoundtable() }
            }
        } message: {
            Text("这次会并发 \(session.concurrencyCount ?? 0) 个请求。")
        }
    }

    private var concurrencyBinding: Binding<Bool> {
        Binding(
            get: { session.concurrencyCount != nil },
            set: { newValue in
                if !newValue { session.concurrencyCount = nil }
            }
        )
    }

    // MARK: - 头部

    private var header: some View {
        HStack(spacing: 8) {
            VStack(alignment: .leading, spacing: 3) {
                Text("AILauncher")
                    .font(.system(size: 21, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white)

                HStack(spacing: 6) {
                    if let mode = session.mode {
                        Text(mode.title)
                            .font(.system(size: 10, weight: .semibold, design: .rounded))
                            .foregroundStyle(.white.opacity(0.8))
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Capsule().fill(Color.white.opacity(0.12)))
                    }
                    Text(session.totalUsage.shortText)
                        .font(.system(size: 10, weight: .regular, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.45))
                }
            }

            Spacer(minLength: 0)

            if session.stage != .mode {
                Button {
                    session.startNewSession()
                } label: {
                    Image(systemName: "plus.bubble")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundStyle(.white.opacity(0.85))
                        .frame(width: 38, height: 38)
                }
                .accessibilityLabel("新会话")
                .glassSurface(cornerRadius: 13)
            }

            Button {
                showPlugins = true
            } label: {
                Image(systemName: "puzzlepiece.extension")
                    .font(.system(size: 15, weight: .medium))
                    .foregroundStyle(.white.opacity(0.9))
                    .frame(width: 38, height: 38)
            }
            .accessibilityLabel("插件")
            .glassSurface(cornerRadius: 13)

            Button {
                showSettings = true
            } label: {
                Image(systemName: "gearshape")
                    .font(.system(size: 15, weight: .medium))
                    .foregroundStyle(.white.opacity(0.9))
                    .frame(width: 38, height: 38)
            }
            .glassSurface(cornerRadius: 13)
        }
        .padding(.top, 6)
    }

    // MARK: - 引导流程

    private var transcript: some View {
        ScrollViewReader { proxy in
            ScrollView {
                VStack(spacing: 10) {
                    ModeStepCard()

                    if session.stage >= .agents {
                        AgentPickerCard()
                    }

                    if session.plan != nil && session.stage >= .planReview {
                        PlanReviewCard()
                    }

                    ForEach(session.entries) { entry in
                        EntryRow(entry: entry) { body in
                            commandContext = CommandContext(
                                language: nil,
                                messages: [ChatMessage(role: .assistant, content: body)]
                            )
                        }
                        .id(entry.id)
                    }

                    if session.decision != nil {
                        DecisionCard()
                    }

                    if session.isRunning {
                        RunningCard()
                    }

                    Color.clear
                        .frame(height: 1)
                        .id("bottom")
                }
                .padding(.vertical, 6)
            }
            .scrollDismissesKeyboard(.interactively)
            .onChange(of: session.entries.count) { _, _ in
                if tier.animations {
                    withAnimation(.easeOut(duration: 0.25)) {
                        proxy.scrollTo("bottom", anchor: .bottom)
                    }
                } else {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
            }
        }
    }

    // MARK: - 底部操作区（按步骤推进，不复用聊天输入框）

    @ViewBuilder
    private var bottomBar: some View {
        switch session.stage {
        case .mode:
            hint("先选一个协作模式")
        case .agents:
            primaryButton("继续，去说任务", enabled: !session.participants.isEmpty) {
                session.confirmAgents()
            }
        case .task:
            inputBar
        case .planReview:
            HStack(spacing: 8) {
                secondaryButton("重新拆解") {
                    Task { await session.replan() }
                }
                primaryButton("确认并开始", enabled: true) {
                    Task { await session.confirmPlanAndRun() }
                }
            }
        case .running:
            hint(session.statusText.isEmpty ? "执行中…" : session.statusText)
        case .decision:
            hint("请在上面的汇总卡里拍板")
        case .done:
            primaryButton("新会话", enabled: true) {
                session.startNewSession()
            }
        }
    }

    private var inputBar: some View {
        VStack(alignment: .leading, spacing: 6) {
            if let question = session.question {
                Text(question)
                    .font(.system(size: 11.5, weight: .regular, design: .rounded))
                    .foregroundStyle(Color(red: 1.0, green: 0.78, blue: 0.45).opacity(0.9))
                    .padding(.horizontal, 6)
            }

            HStack(alignment: .bottom, spacing: 8) {
                TextField(session.question == nil ? "用一句话说你想做什么…" : "补充缺的信息…",
                          text: $draft, axis: .vertical)
                    .textFieldStyle(.plain)
                    .lineLimit(1...4)
                    .font(.system(size: 15, weight: .regular, design: .rounded))
                    .foregroundStyle(.white)
                    .tint(.white)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 10)
                    .submitLabel(.send)

                Button {
                    let text = draft
                    draft = ""
                    Task {
                        if session.question != nil {
                            await session.addClarification(text)
                        } else {
                            await session.submitTask(text)
                        }
                    }
                } label: {
                    Image(systemName: "arrow.up")
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(.white)
                        .frame(width: 42, height: 42)
                        .background(
                            Circle().fill(
                                draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || session.isRunning
                                ? AnyShapeStyle(Color.white.opacity(0.12))
                                : AnyShapeStyle(LinearGradient(
                                    colors: [Color(red: 0.42, green: 0.32, blue: 1.0), Color(red: 0.20, green: 0.52, blue: 1.0)],
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing))
                            )
                        )
                }
                .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || session.isRunning)
            }
            .padding(5)
            .glassSurface(cornerRadius: 22)
        }
    }

    private func hint(_ text: String) -> some View {
        HStack {
            Text(text)
                .font(.system(size: 12, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.6))
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
        .glassSurface(cornerRadius: 16)
    }

    private func primaryButton(_ title: String, enabled: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 14, weight: .semibold, design: .rounded))
                .foregroundStyle(.white)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 12)
                .background(
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .fill(enabled
                              ? AnyShapeStyle(LinearGradient(
                                  colors: [Color(red: 0.42, green: 0.32, blue: 1.0), Color(red: 0.20, green: 0.52, blue: 1.0)],
                                  startPoint: .topLeading,
                                  endPoint: .bottomTrailing))
                              : AnyShapeStyle(Color.white.opacity(0.10)))
                )
        }
        .buttonStyle(.plain)
        .disabled(!enabled)
    }

    private func secondaryButton(_ title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 14, weight: .medium, design: .rounded))
                .foregroundStyle(.white.opacity(0.85))
                .frame(maxWidth: .infinity)
                .padding(.vertical, 12)
        }
        .buttonStyle(.plain)
        .glassSurface(cornerRadius: 16)
    }
}

struct CommandContext: Identifiable {
    let id = UUID()
    let language: String?
    let messages: [ChatMessage]
}
