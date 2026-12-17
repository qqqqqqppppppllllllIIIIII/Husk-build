import SwiftUI

struct ChatView: View {
    @EnvironmentObject private var store: ChatStore
    @State private var showSettings = false
    @State private var toastVisible = false

    var body: some View {
        VStack(spacing: 12) {
            header
            transcript
            if let errorText = store.errorText {
                ErrorBanner(text: errorText) { store.errorText = nil }
            }
            composer
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
        .overlay(alignment: .bottom) {
            if toastVisible {
                Text("已复制")
                    .font(.system(size: 13, weight: .medium, design: .rounded))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 8)
                    .background(Capsule().fill(Color.black.opacity(0.65)))
                    .overlay(Capsule().strokeBorder(Color.white.opacity(0.14), lineWidth: 1))
                    .padding(.bottom, 96)
                    .transition(.opacity.combined(with: .move(edge: .bottom)))
            }
        }
        .sheet(isPresented: $showSettings) {
            SettingsView()
        }
    }

    private func showCopyToast() {
        withAnimation(.easeOut(duration: 0.18)) { toastVisible = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.6) {
            withAnimation(.easeIn(duration: 0.2)) { toastVisible = false }
        }
    }

    private var header: some View {
        HStack(spacing: 10) {
            VStack(alignment: .leading, spacing: 2) {
                Text("AILauncher")
                    .font(.system(size: 22, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white)
                Text(AISettings.model)
                    .font(.system(size: 12, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.6))
                    .lineLimit(1)
            }

            Spacer(minLength: 0)

            if !store.messages.isEmpty {
                Button {
                    store.clear()
                } label: {
                    Image(systemName: "trash")
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(.white.opacity(0.85))
                        .frame(width: 40, height: 40)
                }
                .glassSurface(cornerRadius: 14)
            }

            Button {
                showSettings = true
            } label: {
                Image(systemName: "gearshape")
                    .font(.system(size: 16, weight: .medium))
                    .foregroundStyle(.white.opacity(0.9))
                    .frame(width: 40, height: 40)
            }
            .glassSurface(cornerRadius: 14)
        }
        .padding(.top, 6)
    }

    private var transcript: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(spacing: 10) {
                    if store.messages.isEmpty {
                        EmptyState()
                            .padding(.top, 60)
                    }

                    ForEach(store.messages) { message in
                        Group {
                            switch message.role {
                            case .user:
                                UserBubble(text: message.content)
                            case .assistant:
                                AssistantContent(content: message.content) {
                                    showCopyToast()
                                }
                            }
                        }
                        .id(message.id)
                    }

                    if store.isSending {
                        TypingBubble()
                            .id("typing")
                    }

                    Color.clear
                        .frame(height: 1)
                        .id("bottom")
                }
                .padding(.vertical, 8)
            }
            .scrollDismissesKeyboard(.interactively)
            .onChange(of: store.messages.count) { _, _ in
                withAnimation(.easeOut(duration: 0.25)) {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
            }
            .onChange(of: store.isSending) { _, _ in
                withAnimation(.easeOut(duration: 0.25)) {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
            }
        }
    }

    private var composer: some View {
        HStack(alignment: .bottom, spacing: 8) {
            TextField("说点什么…", text: $store.input, axis: .vertical)
                .textFieldStyle(.plain)
                .lineLimit(1...5)
                .font(.system(size: 16, weight: .regular, design: .rounded))
                .foregroundStyle(.white)
                .tint(.white)
                .padding(.horizontal, 14)
                .padding(.vertical, 12)
                .submitLabel(.send)

            Button {
                Task { await store.send() }
            } label: {
                Image(systemName: store.isSending ? "hourglass" : "arrow.up")
                    .font(.system(size: 17, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 44, height: 44)
                    .background(
                        Circle().fill(
                            store.canSend
                            ? AnyShapeStyle(LinearGradient(
                                colors: [Color(red: 0.42, green: 0.32, blue: 1.0), Color(red: 0.20, green: 0.52, blue: 1.0)],
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing))
                            : AnyShapeStyle(Color.white.opacity(0.12))
                        )
                    )
            }
            .disabled(!store.canSend)
            .animation(.easeOut(duration: 0.15), value: store.canSend)
        }
        .padding(6)
        .glassSurface(cornerRadius: 24)
    }
}

private struct UserBubble: View {
    let text: String

    var body: some View {
        HStack {
            Spacer(minLength: 40)

            Text(text)
                .font(.system(size: 16, weight: .regular, design: .rounded))
                .foregroundStyle(.white)
                .textSelection(.enabled)
                .multilineTextAlignment(.leading)
                .padding(.horizontal, 14)
                .padding(.vertical, 11)
                .background {
                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                        .fill(LinearGradient(
                            colors: [Color(red: 0.40, green: 0.30, blue: 0.98), Color(red: 0.18, green: 0.46, blue: 0.98)],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing))
                }
                .glassSurface(cornerRadius: 18)
        }
    }
}

private struct TypingBubble: View {
    @State private var phase = 0
    private let timer = Timer.publish(every: 0.45, on: .main, in: .common).autoconnect()

    var body: some View {
        HStack {
            HStack(spacing: 5) {
                ForEach(0..<3) { index in
                    Circle()
                        .fill(Color.white.opacity(phase == index ? 0.95 : 0.35))
                        .frame(width: 7, height: 7)
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
            .glassSurface(cornerRadius: 18)

            Spacer(minLength: 40)
        }
        .onReceive(timer) { _ in
            phase = (phase + 1) % 3
        }
    }
}

private struct EmptyState: View {
    var body: some View {
        VStack(spacing: 14) {
            Image(systemName: "sparkles")
                .font(.system(size: 34, weight: .light))
                .foregroundStyle(.white.opacity(0.85))

            Text("连接你的本地 LLM")
                .font(.system(size: 18, weight: .semibold, design: .rounded))
                .foregroundStyle(.white)

            Text("让它把你要做的事转译成命令，\nshell 会以终端卡片展示（仅展示，不执行）。")
                .font(.system(size: 13, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.6))
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 26)
        .padding(.horizontal, 18)
        .glassSurface(cornerRadius: 26)
    }
}

private struct ErrorBanner: View {
    let text: String
    let dismiss: () -> Void

    var body: some View {
        HStack(alignment: .top, spacing: 10) {
            Image(systemName: "exclamationmark.triangle.fill")
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(Color(red: 1.0, green: 0.72, blue: 0.35))
                .padding(.top, 2)

            Text(text)
                .font(.system(size: 13, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.92))
                .multilineTextAlignment(.leading)
                .fixedSize(horizontal: false, vertical: true)

            Spacer(minLength: 0)

            Button(action: dismiss) {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundStyle(.white.opacity(0.7))
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
        .background(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(Color(red: 0.55, green: 0.16, blue: 0.16).opacity(0.55))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .strokeBorder(Color.white.opacity(0.14), lineWidth: 1)
        )
    }
}
