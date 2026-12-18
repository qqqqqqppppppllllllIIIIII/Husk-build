import SwiftUI
import WebKit

struct TerminalView: View {
    @EnvironmentObject private var terminal: TerminalController
    @State private var command = ""

    var body: some View {
        VStack(spacing: 12) {
            header
            terminalSurface
            commandBar
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
    }

    private var header: some View {
        HStack(spacing: 10) {
            Circle()
                .fill(terminal.booted
                      ? Color(red: 0.35, green: 0.85, blue: 0.55)
                      : Color(red: 1.0, green: 0.72, blue: 0.35))
                .frame(width: 9, height: 9)

            Text(terminal.statusText)
                .font(.system(size: 14, weight: .semibold, design: .rounded))

            Text("TinyCore · v86 · relay")
                .font(.system(size: 10.5, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)

            Spacer(minLength: 0)

            Button {
                terminal.reload()
            } label: {
                Image(systemName: "arrow.clockwise")
                    .font(.system(size: 14, weight: .medium))
                    .frame(width: 36, height: 36)
            }
            .glassSurface(cornerRadius: 12)
        }
        .padding(.top, 6)
    }

    private var terminalSurface: some View {
        TerminalWebView(controller: terminal)
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .strokeBorder(
                        LinearGradient(
                            colors: [Color.white.opacity(0.35), Color.white.opacity(0.08)],
                            startPoint: .topLeading, endPoint: .bottomTrailing
                        ),
                        lineWidth: 1
                    )
            )
            .shadow(color: .black.opacity(0.35), radius: 18, y: 10)
    }

    private var commandBar: some View {
        HStack(spacing: 8) {
            TextField("手动输入命令（回车执行）…", text: $command)
                .textFieldStyle(.plain)
                .font(.system(size: 14, weight: .regular, design: .monospaced))
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .submitLabel(.go)
                .onSubmit(sendCommand)
                .padding(.horizontal, 12)
                .padding(.vertical, 10)

            Button(action: sendCommand) {
                Image(systemName: "return")
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 40, height: 40)
                    .background(
                        Circle().fill(
                            command.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
                            ? AnyShapeStyle(Color.gray.opacity(0.25))
                            : AnyShapeStyle(LinearGradient(
                                colors: [Color(red: 0.42, green: 0.32, blue: 1.0),
                                         Color(red: 0.20, green: 0.52, blue: 1.0)],
                                startPoint: .topLeading, endPoint: .bottomTrailing))
                        )
                    )
            }
            .disabled(command.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
        }
        .padding(5)
        .glassSurface(cornerRadius: 20)
    }

    private func sendCommand() {
        let cmd = command.trimmingCharacters(in: .whitespacesAndNewlines)
        command = ""
        guard !cmd.isEmpty else { return }
        terminal.runCommand(cmd)
    }
}

private struct TerminalWebView: UIViewRepresentable {
    let controller: TerminalController

    func makeUIView(context: Context) -> WKWebView {
        let webView = controller.makeWebView()
        webView.backgroundColor = UIColor(red: 0.016, green: 0.020, blue: 0.04, alpha: 1)
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
