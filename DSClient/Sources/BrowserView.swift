import SwiftUI
import WebKit

struct BrowserView: View {
    @EnvironmentObject private var browser: BrowserController
    @ObservedObject private var runner = AIBrowserRunner.shared
    @State private var addressDraft = ""

    var body: some View {
        ZStack(alignment: .top) {
            VStack(spacing: 0) {
                toolbar
                BrowserWebView(controller: browser)
            }

            if runner.isRunning {
                aiIndicator
                    .padding(.horizontal, 16)
                    .padding(.top, 8)
                    .transition(.move(edge: .top).combined(with: .opacity))
            }
        }
        .animation(.easeOut(duration: 0.2), value: runner.isRunning)
        .onChange(of: browser.url) { _, newValue in
            if let newValue { addressDraft = newValue.absoluteString }
        }
    }

    /// AI 操作时的实时状态浮层：显示当前步骤与最近动作。
    private var aiIndicator: some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack(spacing: 6) {
                ProgressView()
                    .scaleEffect(0.8)
                Text("AI 正在操作浏览器")
                    .font(.system(size: 12, weight: .semibold, design: .rounded))
            }
            .foregroundStyle(.white)

            if !runner.currentStep.isEmpty {
                Text(runner.currentStep)
                    .font(.system(size: 12, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.9))
                    .lineLimit(2)
            }
            if let last = runner.stepLog.last {
                Text(last)
                    .font(.system(size: 10.5, weight: .regular, design: .monospaced))
                    .foregroundStyle(.white.opacity(0.6))
                    .lineLimit(2)
            }
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassSurface(cornerRadius: 14)
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(Color(red: 0.45, green: 0.75, blue: 0.95).opacity(0.5), lineWidth: 1)
        )
    }

    private var toolbar: some View {
        HStack(spacing: 8) {
            Button { browser.goBack() } label: {
                Image(systemName: "chevron.left")
            }
            .disabled(!browser.canGoBack)

            Button { browser.goForward() } label: {
                Image(systemName: "chevron.right")
            }
            .disabled(!browser.canGoForward)

            Button { browser.reload() } label: {
                Image(systemName: browser.isLoading ? "xmark" : "arrow.clockwise")
            }

            HStack(spacing: 6) {
                Image(systemName: "lock")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundStyle(.secondary)

                TextField("搜索或输入网址", text: $addressDraft)
                    .textFieldStyle(.plain)
                    .font(.system(size: 14, weight: .regular, design: .rounded))
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .keyboardType(.URL)
                    .onSubmit { browser.navigate(to: addressDraft) }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 7)
            .glassSurface(cornerRadius: 14)

            Button { browser.goHome() } label: {
                Image(systemName: "house")
            }
        }
        .font(.system(size: 15, weight: .medium))
        .buttonStyle(.plain)
        .padding(.horizontal, 12)
        .padding(.vertical, 8)
    }
}

private struct BrowserWebView: UIViewRepresentable {
    let controller: BrowserController

    func makeUIView(context: Context) -> WKWebView {
        controller.makeWebView()
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
