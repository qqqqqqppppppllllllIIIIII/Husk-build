import SwiftUI
import UIKit

struct MarkdownBlock: Identifiable {
    enum Kind {
        case text(String)
        case code(language: String?, body: String)
    }

    let id = UUID()
    let kind: Kind
}

/// 轻量 markdown 解析：只区分「正文段落」与「围栏代码块」。
enum MarkdownParser {
    static func parse(_ raw: String) -> [MarkdownBlock] {
        var blocks: [MarkdownBlock] = []
        var textLines: [String] = []
        var codeLines: [String] = []
        var language: String?
        var insideCode = false

        func flushText() {
            let text = textLines.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
            if !text.isEmpty {
                blocks.append(MarkdownBlock(kind: .text(text)))
            }
            textLines.removeAll()
        }

        for line in raw.replacingOccurrences(of: "\r\n", with: "\n").components(separatedBy: "\n") {
            let trimmed = line.trimmingCharacters(in: .whitespaces)
            if trimmed.hasPrefix("```") {
                if insideCode {
                    blocks.append(MarkdownBlock(kind: .code(
                        language: language,
                        body: codeLines.joined(separator: "\n").trimmingCharacters(in: .newlines)
                    )))
                    insideCode = false
                    language = nil
                    codeLines.removeAll()
                } else {
                    flushText()
                    insideCode = true
                    let tag = String(trimmed.dropFirst(3)).trimmingCharacters(in: .whitespaces)
                    language = tag.isEmpty ? nil : tag.lowercased()
                }
                continue
            }

            if insideCode {
                codeLines.append(line)
            } else {
                textLines.append(line)
            }
        }

        if insideCode {
            blocks.append(MarkdownBlock(kind: .code(
                language: language,
                body: codeLines.joined(separator: "\n").trimmingCharacters(in: .newlines)
            )))
        }
        flushText()
        return blocks
    }
}

/// 渲染 markdown 正文 + 代码块（高亮 + 复制）。
struct MarkdownBody: View {
    let content: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ForEach(MarkdownParser.parse(content)) { block in
                switch block.kind {
                case .text(let text):
                    Text(attributed(text))
                        .font(.system(size: 15.5, weight: .regular, design: .rounded))
                        .textSelection(.enabled)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.horizontal, 12)
                        .padding(.vertical, 4)

                case .code(let language, let body):
                    CodeBlockView(language: language, code: body)
                }
            }
        }
    }

    private func attributed(_ text: String) -> AttributedString {
        (try? AttributedString(markdown: text, options: .init(
            allowsExtendedAttributes: true,
            interpretedSyntax: .inlineOnlyPreservingWhitespace
        ))) ?? AttributedString(text)
    }
}

/// 代码块：语言标签 + 语法高亮 + 复制按钮。
struct CodeBlockView: View {
    let language: String?
    let code: String

    @State private var copied = false

    private var languageLabel: String {
        (language?.isEmpty == false ? language! : "text").lowercased()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 6) {
                Text(languageLabel)
                    .font(.system(size: 11, weight: .semibold, design: .monospaced))
                    .foregroundStyle(.white.opacity(0.55))

                Spacer(minLength: 0)

                Button {
                    UIPasteboard.general.string = code
                    UIImpactFeedbackGenerator(style: .light).impactOccurred()
                    withAnimation(.easeOut(duration: 0.15)) { copied = true }
                    DispatchQueue.main.asyncAfter(deadline: .now() + 1.4) {
                        withAnimation(.easeIn(duration: 0.2)) { copied = false }
                    }
                } label: {
                    HStack(spacing: 4) {
                        Image(systemName: copied ? "checkmark" : "doc.on.doc")
                            .font(.system(size: 10, weight: .medium))
                        Text(copied ? "已复制" : "复制")
                            .font(.system(size: 10, weight: .medium, design: .rounded))
                    }
                    .foregroundStyle(.white.opacity(0.75))
                    .padding(.horizontal, 9)
                    .padding(.vertical, 5)
                    .background(Capsule().fill(Color.white.opacity(0.10)))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 12)
            .padding(.top, 10)
            .padding(.bottom, 8)

            ScrollView([.horizontal, .vertical], showsIndicators: true) {
                Text(SyntaxHighlighter.highlight(code, language: language))
                    .font(.system(size: 12.5, weight: .regular, design: .monospaced))
                    .textSelection(.enabled)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.horizontal, 12)
                    .padding(.bottom, 12)
            }
            .frame(maxHeight: 360)
        }
        .background(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(Color(red: 0.06, green: 0.07, blue: 0.11))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(Color.white.opacity(0.10), lineWidth: 1)
        )
    }
}

extension String {
    /// 行内 markdown（`code`、**bold** 等）解析失败时退回纯文本。
    var markdownAttributed: AttributedString {
        (try? AttributedString(markdown: self, options: .init(
            allowsExtendedAttributes: true,
            interpretedSyntax: .inlineOnlyPreservingWhitespace
        ))) ?? AttributedString(self)
    }
}
