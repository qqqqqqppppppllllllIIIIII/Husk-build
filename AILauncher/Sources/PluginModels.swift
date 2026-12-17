import Foundation

enum PluginKind: String, Codable, Hashable {
    case json
    case javascript

    var label: String { self == .json ? "JSON" : "JavaScript" }
}

struct PluginCommand: Codable, Hashable, Identifiable {
    var name: String
    var template: String

    var id: String { name }
}

/// 插件自描述：JSON 插件的整个文件、JS 插件的 `// @plugin {...}` 首行声明。
struct PluginManifest: Codable, Hashable {
    var id: String
    var name: String
    var version: String?
    var kind: PluginKind
    var summary: String
    /// 允许访问的域名白名单；空表示不限制（仍只允许 http/https）
    var hosts: [String]?
    var prompt: String?
    var commands: [PluginCommand]
}

struct PluginRecord: Identifiable, Hashable {
    var manifest: PluginManifest
    var source: String
    var enabled: Bool
    var importedAt: Date

    var id: String { manifest.id }
    var fileName: String { manifest.kind == .javascript ? "plugin.js" : "plugin.json" }
}

struct PluginRunResult {
    var pluginID: String
    var pluginName: String
    var text: String
    var commands: [String]
    var logs: [String]
    var error: String?
    var storage: [String: String]
}

/// 主控在拆解时给出的插件调用请求。
struct PluginCall: Codable, Hashable {
    var plugin: String
    var input: String
}

enum PluginError: LocalizedError {
    case tooLarge
    case badJSON(String)
    case missingManifest
    case invalid(String)

    var errorDescription: String? {
        switch self {
        case .tooLarge:
            return "插件源码超过 200 KB 上限"
        case .badJSON(let detail):
            return "JSON 解析失败：\(detail)"
        case .missingManifest:
            return "没有找到插件声明（JS 插件首行需为 // @plugin {...}）"
        case .invalid(let detail):
            return "插件校验失败：\(detail)"
        }
    }
}

enum PluginValidation {
    static let maxBytes = 200_000
    static let idPattern = "^[a-z0-9][a-z0-9._-]{1,39}$"

    static func record(from text: String) throws -> PluginRecord {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { throw PluginError.missingManifest }
        guard trimmed.utf8.count <= maxBytes else { throw PluginError.tooLarge }

        if trimmed.hasPrefix("{") {
            let manifest = try decodeManifest(trimmed)
            var manifest = manifest
            manifest.kind = .json
            try validate(manifest, source: trimmed)
            return PluginRecord(manifest: manifest, source: text, enabled: true, importedAt: Date())
        }

        guard let line = trimmed.components(separatedBy: "\n")
            .first(where: { $0.trimmingCharacters(in: .whitespaces).hasPrefix("// @plugin") }) else {
            throw PluginError.missingManifest
        }
        let json = line.replacingOccurrences(of: "// @plugin", with: "")
            .trimmingCharacters(in: .whitespaces)
        var manifest = try decodeManifest(json)
        manifest.kind = .javascript
        try validate(manifest, source: trimmed)
        guard trimmed.contains("function run") else {
            throw PluginError.invalid("JS 插件必须导出 function run(input)")
        }
        return PluginRecord(manifest: manifest, source: text, enabled: true, importedAt: Date())
    }

    static func decodeManifest(_ json: String) throws -> PluginManifest {
        guard let data = json.data(using: .utf8) else { throw PluginError.badJSON("编码失败") }
        do {
            return try JSONDecoder().decode(PluginManifest.self, from: data)
        } catch {
            throw PluginError.badJSON(error.localizedDescription)
        }
    }

    static func validate(_ manifest: PluginManifest, source: String) throws {
        guard manifest.id.range(of: idPattern, options: .regularExpression) != nil else {
            throw PluginError.invalid("id 只能是小写字母/数字/._-，2-40 位")
        }
        let name = manifest.name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty, name.count <= 60 else {
            throw PluginError.invalid("name 需要 1-60 个字符")
        }
        guard !manifest.summary.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            throw PluginError.invalid("summary 不能为空")
        }
        for command in manifest.commands {
            guard !command.name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty,
                  !command.template.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
                throw PluginError.invalid("命令的 name / template 不能为空")
            }
        }
        if manifest.kind == .json && manifest.commands.isEmpty && manifest.prompt == nil {
            throw PluginError.invalid("JSON 插件至少要有 commands 或 prompt")
        }
        guard source.utf8.count <= maxBytes else { throw PluginError.tooLarge }
    }
}
