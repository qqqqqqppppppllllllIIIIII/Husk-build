import SwiftUI
import UIKit

private enum TerminalPalette {
    /// #0D1117
    static let terminalBackground = Color(red: 13 / 255, green: 17 / 255, blue: 23 / 255)
    /// #16181F
    static let codeBackground = Color(red: 22 / 255, green: 24 / 255, blue: 31 / 255)
    static let promptGreen = Color(red: 63 / 255, green: 185 / 255, blue: 80 / 255)
    static let hairline = Color.white.opacity(0.10)
}

private enum TerminalFont {
    static func mono(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        .custom("Menlo", size: size).weight(weight)
    }
}

/// 终端卡片：AI 转译出来的 shell 命令。只展示、可复制，绝不执行。
struct TerminalCard: View {
    let language: String?
    let command: String
    let onCopy: () -> Void

    private var lines: [String] {
        let split = command.components(separatedBy: "\n")
        return split.isEmpty ? [""] : split
    }

    private var languageLabel: String {
        (language?.isEmpty == false ? language! : "shell").lowercased()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 6) {
                Text(languageLabel)
                    .font(TerminalFont.mono(11, weight: .semibold))
                    .foregroundStyle(.white.opacity(0.55))

                Spacer(minLength: 0)

                Image(systemName: "doc.on.doc")
                    .font(.system(size: 10, weight: .medium))
                    .foregroundStyle(.white.opacity(0.45))

                Text("仅展示，不执行")
                    .font(.system(size: 10, weight: .medium, design: .rounded))
                    .foregroundStyle(.white.opacity(0.75))
                    .padding(.horizontal, 7)
                    .padding(.vertical, 3)
                    .background(Capsule().fill(Color.white.opacity(0.10)))
            }
            .padding(.horizontal, 12)
            .padding(.top, 10)
            .padding(.bottom, 8)

            ScrollView(.horizontal, showsIndicators: false) {
                VStack(alignment: .leading, spacing: 3) {
                    ForEach(Array(lines.enumerated()), id: \.offset) { index, line in
                        HStack(alignment: .top, spacing: 6) {
                            Text(index == 0 ? "$" : " ")
                                .font(TerminalFont.mono(12.5, weight: .bold))
                                .foregroundStyle(TerminalPalette.promptGreen)
                                .frame(width: 9, alignment: .leading)

                            Text(line.isEmpty ? " " : line)
                                .font(TerminalFont.mono(12.5))
                                .foregroundStyle(.white)
                                .textSelection(.enabled)
                        }
                    }
                }
                .padding(.horizontal, 12)
                .padding(.bottom, 12)
            }
        }
        .background(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(TerminalPalette.terminalBackground)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(TerminalPalette.hairline, lineWidth: 1)
        )
        .contentShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
        .onTapGesture {
            UIPasteboard.general.string = command
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
            onCopy()
        }
        .accessibilityElement(children: .combine)
        .accessibilityHint("点击复制命令")
    }
}

/// 非 shell 语言的普通代码卡片（不执行、不复制）。
struct CodeCard: View {
    let language: String?
    let code: String

    private var languageLabel: String {
        guard let language, !language.isEmpty else { return "code" }
        return language.uppercased()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(languageLabel)
                .font(TerminalFont.mono(11, weight: .semibold))
                .foregroundStyle(.white.opacity(0.5))
                .padding(.horizontal, 12)
                .padding(.top, 10)
                .padding(.bottom, 8)

            ScrollView(.horizontal, showsIndicators: false) {
                Text(code)
                    .font(TerminalFont.mono(12.5))
                    .foregroundStyle(.white.opacity(0.92))
                    .textSelection(.enabled)
                    .padding(.horizontal, 12)
                    .padding(.bottom, 12)
            }
        }
        .background(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(TerminalPalette.codeBackground)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(TerminalPalette.hairline, lineWidth: 1)
        )
    }
}

/// 命令入口小条：消息里只留这一行，完整命令点开后在 sheet 里临时渲染。
struct CommandChip: View {
    let language: String?
    let action: () -> Void

    private var label: String {
        (language?.isEmpty == false ? language! : "shell").lowercased()
    }

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                Image(systemName: "terminal")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(TerminalPalette.promptGreen)

                Text("\(label) 命令 · 点开查看")
                    .font(TerminalFont.mono(12))
                    .foregroundStyle(.white.opacity(0.92))

                Image(systemName: "chevron.right")
                    .font(.system(size: 9, weight: .semibold))
                    .foregroundStyle(.white.opacity(0.4))
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 9)
            .background(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(TerminalPalette.terminalBackground)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .strokeBorder(TerminalPalette.hairline, lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }
}

/// AI 回复正文：文本段落走玻璃气泡，代码块按语言分流成命令入口或普通代码卡片。
struct AssistantContent: View {
    let content: String
    let onOpenCommand: (String?) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ForEach(MarkdownLite.parse(content)) { block in
                blockView(block)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    @ViewBuilder
    private func blockView(_ block: MarkdownBlock) -> some View {
        switch block.kind {
        case .text(let text):
            HStack {
                Text(text.markdownAttributed)
                    .font(.system(size: 16, weight: .regular, design: .rounded))
                    .foregroundStyle(.white)
                    .textSelection(.enabled)
                    .multilineTextAlignment(.leading)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 11)
                    .glassSurface(cornerRadius: 18)
                Spacer(minLength: 24)
            }
        case .code(let language, let body):
            if MarkdownLite.isTerminal(language) {
                CommandChip(language: language) {
                    onOpenCommand(language)
                }
            } else {
                CodeCard(language: language, code: body)
            }
        }
    }
}
