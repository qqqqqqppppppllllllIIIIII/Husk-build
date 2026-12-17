import Foundation

/// AI 回复是纯 markdown 文本，这里只做「围栏代码块 + 行内格式」的轻量解析。
struct MarkdownBlock: Identifiable {
    enum Kind {
        case text(String)
        case code(language: String?, body: String)
    }

    let id = UUID()
    let kind: Kind
}

enum MarkdownLite {
    /// 会被渲染成终端卡片的语言标记
    static let terminalLanguages: Set<String> = ["bash", "sh", "shell", "cmd", "terminal"]

    static func isTerminal(_ language: String?) -> Bool {
        guard let language else { return false }
        return terminalLanguages.contains(language.lowercased())
    }

    /// 取回复里第一条 shell 围栏块的内容（临时渲染时用来兜底模型直接给了围栏的情况）。
    static func firstTerminalBlock(in raw: String) -> String? {
        for block in parse(raw) {
            if case .code(let language, let body) = block.kind, isTerminal(language) {
                return body.trimmingCharacters(in: .whitespacesAndNewlines)
            }
        }
        return nil
    }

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

extension String {
    /// 行内 markdown（`code`、**bold**、链接等）解析失败时退回纯文本。
    var markdownAttributed: AttributedString {
        (try? AttributedString(markdown: self, options: .init(
            allowsExtendedAttributes: true,
            interpretedSyntax: .inlineOnlyPreservingWhitespace
        ))) ?? AttributedString(self)
    }
}
