import SwiftUI

struct StepCard<Content: View>: View {
    let index: Int
    let title: String
    var done: Bool = false
    let content: Content

    init(index: Int, title: String, done: Bool = false, @ViewBuilder content: () -> Content) {
        self.index = index
        self.title = title
        self.done = done
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                Text("\(index)")
                    .font(.system(size: 11, weight: .bold, design: .rounded))
                    .foregroundStyle(done ? Color.black.opacity(0.7) : .white.opacity(0.75))
                    .frame(width: 20, height: 20)
                    .background(
                        Circle().fill(done
                                      ? Color(red: 0.45, green: 0.92, blue: 0.62)
                                      : Color.white.opacity(0.14))
                    )

                Text(title)
                    .font(.system(size: 14, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white.opacity(0.9))

                Spacer(minLength: 0)

                if done {
                    Image(systemName: "checkmark")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(Color(red: 0.45, green: 0.92, blue: 0.62))
                }
            }

            content
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassSurface(cornerRadius: 20)
    }
}

struct ModeStepCard: View {
    @EnvironmentObject private var session: SessionStore

    var body: some View {
        StepCard(index: 1, title: "选模式", done: session.mode != nil) {
            HStack(spacing: 8) {
                ForEach(CollabMode.allCases) { mode in
                    modeButton(mode)
                }
            }

            Text("同一会话可切换；开始执行后会重新走引导流程。")
                .font(.system(size: 11, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.42))
        }
    }

    private func modeButton(_ mode: CollabMode) -> some View {
        let selected = session.mode == mode
        let locked = session.isRunning || session.stage > .task

        return Button {
            guard !locked else { return }
            session.choose(mode)
        } label: {
            VStack(alignment: .leading, spacing: 5) {
                HStack(spacing: 6) {
                    Image(systemName: mode == .pipeline ? "arrow.triangle.branch" : "person.3.fill")
                        .font(.system(size: 12, weight: .semibold))
                    Text(mode.title)
                        .font(.system(size: 13, weight: .semibold, design: .rounded))
                }
                .foregroundStyle(.white)

                Text(mode.detail)
                    .font(.system(size: 10.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.58))
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(10)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(selected ? Color(red: 0.32, green: 0.30, blue: 0.85).opacity(0.55) : Color.white.opacity(0.06))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .strokeBorder(selected ? Color.white.opacity(0.5) : Color.white.opacity(0.10), lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
        .opacity(locked ? 0.65 : 1)
    }
}

struct AgentPickerCard: View {
    @EnvironmentObject private var session: SessionStore
    @EnvironmentObject private var agentStore: AgentStore

    var body: some View {
        StepCard(index: 2, title: "选参与 AI", done: session.stage > .agents) {
            VStack(spacing: 8) {
                ForEach(agentStore.agents) { agent in
                    row(agent)
                }
            }

            HStack(spacing: 12) {
                Stepper(value: $agentStore.maxAgents, in: 1...8) {
                    Text("参与上限 \(agentStore.maxAgents)")
                        .font(.system(size: 11.5, weight: .regular, design: .rounded))
                        .foregroundStyle(.white.opacity(0.7))
                }
                Stepper(value: $agentStore.maxRounds, in: 1...5) {
                    Text("轮次上限 \(agentStore.maxRounds)")
                        .font(.system(size: 11.5, weight: .regular, design: .rounded))
                        .foregroundStyle(.white.opacity(0.7))
                }
            }
            .tint(.white)
            .onChange(of: agentStore.maxAgents) { _, _ in
                agentStore.save()
                session.bind(agentStore: agentStore)
            }
            .onChange(of: agentStore.maxRounds) { _, _ in
                agentStore.save()
                session.bind(agentStore: agentStore)
            }
        }
    }

    private func row(_ agent: AgentConfig) -> some View {
        let selected = session.selectedIDs.contains(agent.id)

        return Button {
            session.toggle(agent)
        } label: {
            HStack(spacing: 8) {
                Image(systemName: selected ? "checkmark.circle.fill" : "circle")
                    .font(.system(size: 15, weight: .medium))
                    .foregroundStyle(selected ? Color(red: 0.45, green: 0.92, blue: 0.62) : .white.opacity(0.35))

                VStack(alignment: .leading, spacing: 2) {
                    Text(agent.displayName)
                        .font(.system(size: 13, weight: .medium, design: .rounded))
                        .foregroundStyle(.white.opacity(agent.enabled ? 0.92 : 0.35))
                    Text("\(agent.role.short) · \(agent.model)")
                        .font(.system(size: 10.5, weight: .regular, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.45))
                        .lineLimit(1)
                }

                Spacer(minLength: 0)

                if agent.role.isController {
                    Text("主控")
                        .font(.system(size: 9.5, weight: .semibold, design: .rounded))
                        .foregroundStyle(.white.opacity(0.75))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 3)
                        .background(Capsule().fill(Color.white.opacity(0.12)))
                }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 8)
            .background(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(selected ? Color.white.opacity(0.10) : Color.white.opacity(0.04))
            )
        }
        .buttonStyle(.plain)
    }
}

struct PlanReviewCard: View {
    @EnvironmentObject private var session: SessionStore

    var body: some View {
        StepCard(index: 3, title: "确认子任务清单", done: session.stage > .planReview) {
            if let plan = session.plan {
                VStack(spacing: 8) {
                    ForEach(plan.subtasks.indices, id: \.self) { index in
                        stepEditor(index)
                    }
                }

                Text("可直接改目标 / 输入 / 输出；不满意就说一句补充信息重新拆解。")
                    .font(.system(size: 11, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.42))
            }
        }
    }

    private func stepEditor(_ index: Int) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 6) {
                Text("\(index + 1)")
                    .font(.system(size: 10, weight: .bold, design: .rounded))
                    .foregroundStyle(.white.opacity(0.8))
                    .frame(width: 16, height: 16)
                    .background(Circle().fill(Color.white.opacity(0.14)))

                Picker("", selection: roleBinding(index)) {
                    ForEach(AgentRole.allCases) { role in
                        Text(role.short).tag(role)
                    }
                }
                .pickerStyle(.menu)
                .tint(.white)
                .labelsHidden()
            }

            textField("目标", text: goalBinding(index))
            textField("输入", text: inputBinding(index))
            textField("输出", text: outputBinding(index))
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .fill(Color.white.opacity(0.05))
        )
    }

    private func textField(_ hint: String, text: Binding<String>) -> some View {
        TextField(hint, text: text, axis: .vertical)
            .textFieldStyle(.plain)
            .font(.system(size: 12.5, weight: .regular, design: .rounded))
            .foregroundStyle(.white.opacity(0.9))
            .tint(.white)
            .lineLimit(1...4)
    }

    private func roleBinding(_ index: Int) -> Binding<AgentRole> {
        Binding(
            get: {
                guard let steps = session.plan?.subtasks, steps.indices.contains(index) else { return .coder }
                return steps[index].role
            },
            set: { newValue in
                guard session.plan?.subtasks.indices.contains(index) == true else { return }
                session.plan?.subtasks[index].role = newValue
            }
        )
    }

    private func goalBinding(_ index: Int) -> Binding<String> {
        Binding(
            get: {
                guard let steps = session.plan?.subtasks, steps.indices.contains(index) else { return "" }
                return steps[index].goal
            },
            set: { newValue in
                guard session.plan?.subtasks.indices.contains(index) == true else { return }
                session.plan?.subtasks[index].goal = newValue
            }
        )
    }

    private func inputBinding(_ index: Int) -> Binding<String> {
        Binding(
            get: {
                guard let steps = session.plan?.subtasks, steps.indices.contains(index) else { return "" }
                return steps[index].input
            },
            set: { newValue in
                guard session.plan?.subtasks.indices.contains(index) == true else { return }
                session.plan?.subtasks[index].input = newValue
            }
        )
    }

    private func outputBinding(_ index: Int) -> Binding<String> {
        Binding(
            get: {
                guard let steps = session.plan?.subtasks, steps.indices.contains(index) else { return "" }
                return steps[index].output
            },
            set: { newValue in
                guard session.plan?.subtasks.indices.contains(index) == true else { return }
                session.plan?.subtasks[index].output = newValue
            }
        )
    }
}

struct EntryRow: View {
    @EnvironmentObject private var session: SessionStore
    @Environment(\.renderTier) private var tier
    let entry: TranscriptEntry
    let onOpenCommand: (String) -> Void

    @State private var visibleLength = 0
    private let chunkSize = 600

    private var isExpanded: Bool { session.expanded.contains(entry.id) }

    private var isRichText: Bool { entry.kind == .answer || entry.kind == .summary }

    /// 长回复分段渐进渲染，避免一次性铺完整段 markdown。
    private var needsProgressive: Bool {
        isRichText && entry.body.count > 1200
    }

    private var currentLength: Int {
        let target = visibleLength == 0 ? chunkSize : visibleLength
        return min(max(target, chunkSize), entry.body.count)
    }

    private var isSummary: Bool { entry.kind == .summary }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            header
            if isExpanded {
                entryBody
            } else {
                Text(preview)
                    .font(.system(size: 12, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.45))
                    .lineLimit(1)
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(background)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .strokeBorder(borderColor, lineWidth: 1)
        )
        .task(id: isExpanded) {
            guard isExpanded, tier.richLayers, needsProgressive else {
                visibleLength = 0
                return
            }
            visibleLength = chunkSize
            while visibleLength < entry.body.count {
                try? await Task.sleep(nanoseconds: 60_000_000)
                if Task.isCancelled { return }
                visibleLength = min(entry.body.count, visibleLength + chunkSize)
            }
        }
    }

    private var background: Color {
        switch entry.kind {
        case .summary: return Color(red: 0.22, green: 0.20, blue: 0.55).opacity(0.35)
        case .error: return Color(red: 0.42, green: 0.12, blue: 0.14).opacity(0.45)
        case .decision: return Color(red: 0.10, green: 0.30, blue: 0.22).opacity(0.45)
        case .question: return Color(red: 0.34, green: 0.26, blue: 0.08).opacity(0.45)
        default: return Color.white.opacity(0.05)
        }
    }

    private var borderColor: Color {
        switch entry.kind {
        case .summary: return Color(red: 0.62, green: 0.55, blue: 1.0).opacity(0.5)
        case .error: return Color(red: 1.0, green: 0.45, blue: 0.45).opacity(0.35)
        case .decision: return Color(red: 0.45, green: 0.92, blue: 0.62).opacity(0.35)
        case .question: return Color(red: 1.0, green: 0.72, blue: 0.35).opacity(0.35)
        default: return Color.white.opacity(0.08)
        }
    }

    private var preview: String {
        let firstLine = entry.body.components(separatedBy: "\n").first ?? ""
        return firstLine.isEmpty ? entry.body : firstLine
    }

    private var header: some View {
        Button {
            session.toggleExpanded(entry)
        } label: {
            HStack(spacing: 6) {
                if isSummary {
                    Image(systemName: "square.stack.3d.up.fill")
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundStyle(Color(red: 0.72, green: 0.66, blue: 1.0))
                }

                Text(entry.title)
                    .font(.system(size: 12.5, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white.opacity(0.9))
                    .lineLimit(1)

                if !entry.roleLabel.isEmpty {
                    Text(entry.roleLabel)
                        .font(.system(size: 9.5, weight: .medium, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.62))
                        .padding(.horizontal, 5)
                        .padding(.vertical, 2)
                        .background(Capsule().fill(Color.white.opacity(0.10)))
                }

                if !entry.model.isEmpty {
                    Text(entry.model)
                        .font(.system(size: 9.5, weight: .regular, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.4))
                        .lineLimit(1)
                }

                Spacer(minLength: 0)

                if let usage = entry.usage {
                    Text(usage.shortText)
                        .font(.system(size: 9.5, weight: .regular, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.4))
                }

                Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                    .font(.system(size: 9, weight: .semibold))
                    .foregroundStyle(.white.opacity(0.35))
            }
        }
        .buttonStyle(.plain)
    }

    @ViewBuilder
    private var entryBody: some View {
        if isRichText {
            if !tier.richLayers {
                // 后台：纯文本排版，不建玻璃层、不跑动画
                Text(entry.body)
                    .font(.system(size: 13, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.85))
                    .fixedSize(horizontal: false, vertical: true)
            } else if needsProgressive {
                AssistantContent(content: String(entry.body.prefix(currentLength))) { _ in
                    onOpenCommand(entry.body)
                }
            } else {
                AssistantContent(content: entry.body) { _ in
                    onOpenCommand(entry.body)
                }
            }
        } else {
            Text(entry.body)
                .font(.system(size: 12.5, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.82))
                .textSelection(.enabled)
                .fixedSize(horizontal: false, vertical: true)
        }
    }
}

struct RunningCard: View {
    @EnvironmentObject private var session: SessionStore
    @Environment(\.renderTier) private var tier

    var body: some View {
        HStack(spacing: 10) {
            if tier.animations {
                ProgressView().tint(.white)
            } else {
                Image(systemName: "hourglass")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundStyle(.white.opacity(0.7))
            }
            Text(session.statusText.isEmpty ? "执行中…" : session.statusText)
                .font(.system(size: 12, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.8))
            Spacer(minLength: 0)
        }
        .padding(12)
        .glassSurface(cornerRadius: 16)
    }
}

struct DecisionCard: View {
    @EnvironmentObject private var session: SessionStore

    var body: some View {
        StepCard(index: 4, title: "等你拍板", done: session.stage > .decision) {
            if let decision = session.decision {
                if decision.disagreements.isEmpty {
                    Text("主控认为没有实质分歧，可以直接采纳上面的回答。")
                        .font(.system(size: 12.5, weight: .regular, design: .rounded))
                        .foregroundStyle(.white.opacity(0.75))
                }

                VStack(alignment: .leading, spacing: 10) {
                    ForEach(decision.disagreements) { item in
                        VStack(alignment: .leading, spacing: 6) {
                            Text(item.point)
                                .font(.system(size: 12.5, weight: .semibold, design: .rounded))
                                .foregroundStyle(.white.opacity(0.9))

                            ForEach(item.options, id: \.self) { option in
                                Button {
                                    Task { await session.pick(option) }
                                } label: {
                                    HStack(spacing: 6) {
                                        Image(systemName: "hand.tap")
                                            .font(.system(size: 10, weight: .semibold))
                                        Text(option)
                                            .font(.system(size: 12, weight: .regular, design: .rounded))
                                            .multilineTextAlignment(.leading)
                                        Spacer(minLength: 0)
                                    }
                                    .foregroundStyle(.white.opacity(0.9))
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 8)
                                    .background(
                                        RoundedRectangle(cornerRadius: 10, style: .continuous)
                                            .fill(Color.white.opacity(0.08))
                                    )
                                }
                                .buttonStyle(.plain)
                                .disabled(session.isRunning)
                            }
                        }
                    }
                }

                if !decision.recommendation.isEmpty {
                    Text("主控倾向（不替你裁决）：\(decision.recommendation)")
                        .font(.system(size: 11, weight: .regular, design: .rounded))
                        .foregroundStyle(.white.opacity(0.5))
                }
            }
        }
    }
}
