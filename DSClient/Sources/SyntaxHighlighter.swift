import Foundation
import SwiftUI

/// 轻量语法高亮：正则逐行分词，够用即可（非完整 parser）。
/// 代码块统一用深色底，故配色按深色主题固定。
enum SyntaxHighlighter {
    private struct TokenColors {
        static let plain = Color(red: 0.90, green: 0.91, blue: 0.94)
        static let keyword = Color(red: 1.00, green: 0.48, blue: 0.45)
        static let string = Color(red: 0.65, green: 0.84, blue: 1.00)
        static let comment = Color(red: 0.55, green: 0.58, blue: 0.65)
        static let number = Color(red: 0.47, green: 0.75, blue: 1.00)
        static let function = Color(red: 0.82, green: 0.66, blue: 1.00)
    }

    private static let keywordsByLang: [String: Set<String>] = [
        "swift": ["import", "let", "var", "func", "struct", "class", "enum", "extension",
                  "protocol", "if", "else", "guard", "for", "while", "return", "in", "switch",
                  "case", "default", "break", "continue", "true", "false", "nil", "try", "catch",
                  "throw", "async", "await", "private", "public", "static", "self", "some"],
        "bash": ["if", "then", "else", "elif", "fi", "for", "while", "do", "done", "case",
                 "esac", "function", "return", "exit", "echo", "export", "local", "read", "in"],
        "sh": ["if", "then", "else", "elif", "fi", "for", "while", "do", "done", "case",
               "esac", "function", "return", "exit", "echo", "export", "local", "read"],
        "shell": ["if", "then", "else", "elif", "fi", "for", "while", "do", "done", "case",
                  "esac", "return", "exit", "echo", "export"],
        "python": ["def", "class", "import", "from", "as", "if", "elif", "else", "for", "while",
                   "return", "yield", "try", "except", "finally", "with", "lambda", "in", "is",
                   "not", "and", "or", "None", "True", "False", "pass", "break", "continue"],
        "javascript": ["const", "let", "var", "function", "return", "if", "else", "for", "while",
                       "switch", "case", "break", "continue", "new", "class", "import", "export",
                       "from", "default", "try", "catch", "throw", "true", "false", "null",
                       "undefined", "async", "await", "of", "in", "this", "typeof"],
        "js": ["const", "let", "var", "function", "return", "if", "else", "for", "while",
               "new", "class", "import", "export", "true", "false", "null", "async", "await"],
        "typescript": ["const", "let", "var", "function", "return", "if", "else", "for", "while",
                       "interface", "type", "class", "import", "export", "true", "false", "null",
                       "async", "await", "enum", "readonly", "private", "public"],
        "ts": ["const", "let", "var", "function", "return", "if", "else", "for", "interface",
               "type", "class", "import", "export", "true", "false", "null", "async", "await"],
        "json": ["true", "false", "null"],
        "yaml": ["true", "false", "null"],
        "yml": ["true", "false", "null"],
        "rust": ["fn", "let", "mut", "struct", "enum", "impl", "match", "if", "else", "for",
                 "while", "return", "use", "mod", "pub", "async", "await", "self", "true", "false"],
        "go": ["package", "import", "func", "var", "const", "type", "struct", "interface",
               "if", "else", "for", "range", "return", "go", "defer", "chan", "map", "true", "false"],
        "cpp": ["int", "float", "double", "char", "void", "bool", "return", "if", "else", "for",
                "while", "class", "struct", "namespace", "using", "const", "new", "delete", "true", "false"],
        "c": ["int", "float", "double", "char", "void", "return", "if", "else", "for", "while",
              "struct", "typedef", "const", "static", "true", "false"],
        "java": ["public", "private", "protected", "class", "interface", "void", "int", "String",
                 "return", "if", "else", "for", "while", "new", "static", "final", "import", "true", "false"],
        "kotlin": ["fun", "val", "var", "class", "interface", "object", "if", "else", "for", "while",
                   "return", "when", "import", "package", "true", "false", "null", "in"],
        "ruby": ["def", "class", "module", "if", "elsif", "else", "unless", "while", "until", "for",
                 "return", "require", "end", "true", "false", "nil", "do", "yield"],
        "sql": ["select", "from", "where", "insert", "update", "delete", "create", "table", "and",
                "or", "not", "null", "join", "on", "group", "by", "order", "limit", "values"]
    ]

    private static func keywords(for language: String?) -> Set<String> {
        guard let language else { return [] }
        return keywordsByLang[language.lowercased()] ?? []
    }

    private static func commentPrefixes(for language: String?) -> [String] {
        switch (language ?? "").lowercased() {
        case "python", "ruby", "sh", "bash", "shell", "yaml", "yml", "toml", "perl", "makefile", "r":
            return ["#"]
        case "sql", "lua", "haskell":
            return ["--"]
        default:
            return ["//", "#"]
        }
    }

    static func highlight(_ code: String, language: String?) -> AttributedString {
        let keywords = keywords(for: language)
        let prefixes = commentPrefixes(for: language)
        var result = AttributedString()

        let lines = code.components(separatedBy: "\n")
        for (index, line) in lines.enumerated() {
            if index > 0 { result += AttributedString("\n") }
            result += highlightLine(line, keywords: keywords, commentPrefixes: prefixes)
        }
        return result
    }

    private static func highlightLine(_ line: String, keywords: Set<String>,
                                      commentPrefixes: [String]) -> AttributedString {
        // 先找行内注释起点（简单规则：不在字符串内的注释前缀）。
        var commentStart: String.Index? = nil
        for prefix in commentPrefixes {
            if let range = line.range(of: prefix) {
                // 粗略判断：前缀前面不是字母数字（避免 http:// 之类误判）。
                if range.lowerBound == line.startIndex || !line[line.index(before: range.lowerBound)].isLetter {
                    commentStart = commentStart.map { Swift.min($0, range.lowerBound) } ?? range.lowerBound
                }
            }
        }

        let codePart = commentStart.map { line[..<$0] } ?? line[line.startIndex...]
        var result = AttributedString()
        result += tokenize(String(codePart), keywords: keywords)

        if let commentStart {
            let commentText = String(line[commentStart...])
            var comment = AttributedString(commentText)
            comment.foregroundColor = TokenColors.comment
            result += comment
        }
        return result
    }

    private static func tokenize(_ text: String, keywords: Set<String>) -> AttributedString {
        guard !text.isEmpty else { return AttributedString() }

        let pattern = #"""
        ("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)
        """#

        guard let regex = try? NSRegularExpression(pattern: pattern, options: []) else {
            return AttributedString(text)
        }

        let ns = text as NSString
        let range = NSRange(location: 0, length: ns.length)
        let matches = regex.matches(in: text, options: [], range: range)

        var result = AttributedString()
        var cursor = 0

        for match in matches {
            let loc = match.range.location
            if loc > cursor {
                let gap = ns.substring(with: NSRange(location: cursor, length: loc - cursor))
                var plain = AttributedString(gap)
                plain.foregroundColor = TokenColors.plain
                result += plain
            }

            let token = ns.substring(with: match.range)
            var colored = AttributedString(token)
            if match.range(at: 1).location != NSNotFound {
                colored.foregroundColor = TokenColors.string
            } else if match.range(at: 2).location != NSNotFound {
                colored.foregroundColor = TokenColors.number
            } else {
                colored.foregroundColor = keywords.contains(token) ? TokenColors.keyword : TokenColors.plain
            }
            result += colored
            cursor = loc + match.range.length
        }

        if cursor < ns.length {
            let tail = ns.substring(from: cursor)
            var plain = AttributedString(tail)
            plain.foregroundColor = TokenColors.plain
            result += plain
        }
        return result
    }
}
