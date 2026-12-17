import Foundation
import Combine

/// 插件目录：Application Support/AILauncher/plugins
/// 每个插件一个 <id>.plugin.json（声明 + 源码），存储为 <id>.storage.json。
@MainActor
final class PluginStore: ObservableObject {
    @Published var plugins: [PluginRecord] = []
    @Published var errorText: String?

    private struct Persisted: Codable {
        var manifest: PluginManifest
        var source: String
        var enabled: Bool
        var importedAt: Date
    }

    private let folderName = "plugins"

    private var directory: URL? {
        let manager = FileManager.default
        guard let base = try? manager.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                          appropriateFor: nil, create: true) else { return nil }
        let folder = base.appendingPathComponent("AILauncher", isDirectory: true)
            .appendingPathComponent(folderName, isDirectory: true)
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }

    init() {
        load()
        seedIfEmpty()
    }

    var enabledPlugins: [PluginRecord] {
        plugins.filter { $0.enabled }
    }

    func load() {
        guard let directory else { return }
        let urls = (try? FileManager.default.contentsOfDirectory(at: directory, includingPropertiesForKeys: nil)) ?? []
        var loaded: [PluginRecord] = []
        for url in urls where url.pathExtension == "json" && url.lastPathComponent.hasSuffix(".plugin.json") {
            guard let data = try? Data(contentsOf: url),
                  let persisted = try? JSONDecoder().decode(Persisted.self, from: data) else { continue }
            loaded.append(PluginRecord(
                manifest: persisted.manifest,
                source: persisted.source,
                enabled: persisted.enabled,
                importedAt: persisted.importedAt
            ))
        }
        plugins = loaded.sorted { $0.manifest.name < $1.manifest.name }
    }

    func seedIfEmpty() {
        guard plugins.isEmpty else { return }

        let source = """
        {
          "id": "ffmpeg-cmd",
          "name": "FFmpeg 命令生成器",
          "version": "1.0.0",
          "kind": "json",
          "summary": "把自然语言转成一条 ffmpeg 命令（转码 / 裁切 / 抽音轨）",
          "prompt": "任务：{{input}}。请给出一条可直接执行的 ffmpeg 命令，并简要注释关键参数。",
          "commands": [
            {
              "name": "transcode",
              "template": "ffmpeg -i '{{input}}' -c:v libx264 -crf 23 -preset medium -c:a aac out.mp4"
            }
          ]
        }
        """

        if let record = try? PluginValidation.record(from: source) {
            save(record)
        }
    }

    // MARK: - 导入

    @discardableResult
    func importText(_ text: String) -> PluginRecord? {
        do {
            let record = try PluginValidation.record(from: text)
            if plugins.contains(where: { $0.id == record.id }) {
                throw PluginError.invalid("插件 id \(record.id) 已存在，请先删除旧插件或换一个 id")
            }
            save(record)
            errorText = nil
            return record
        } catch {
            errorText = error.localizedDescription
            return nil
        }
    }

    @discardableResult
    func importURL(_ raw: String) async -> PluginRecord? {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let url = URL(string: trimmed), let scheme = url.scheme?.lowercased(),
              scheme == "http" || scheme == "https" else {
            errorText = "导入地址必须是 http/https"
            return nil
        }
        do {
            var request = URLRequest(url: url)
            request.timeoutInterval = 20
            let (data, response) = try await URLSession.shared.data(for: request)
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            guard (200..<300).contains(status) else {
                errorText = "下载失败：HTTP \(status)"
                return nil
            }
            guard let text = String(data: data, encoding: .utf8) else {
                errorText = "下载内容不是 UTF-8 文本"
                return nil
            }
            return importText(text)
        } catch {
            errorText = "下载失败：\(error.localizedDescription)"
            return nil
        }
    }

    func save(_ record: PluginRecord) {
        guard let directory else { return }
        let persisted = Persisted(manifest: record.manifest, source: record.source,
                                  enabled: record.enabled, importedAt: record.importedAt)
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        guard let data = try? encoder.encode(persisted) else { return }
        try? data.write(to: directory.appendingPathComponent("\(record.id).plugin.json"), options: .atomic)

        if let index = plugins.firstIndex(where: { $0.id == record.id }) {
            plugins[index] = record
        } else {
            plugins.append(record)
        }
        plugins.sort { $0.manifest.name < $1.manifest.name }
    }

    /// 编辑源码：重新校验后保存，失败时保留旧版本并显示错误。
    @discardableResult
    func updateSource(_ record: PluginRecord, source: String) -> Bool {
        do {
            var parsed = try PluginValidation.record(from: source)
            parsed.enabled = record.enabled
            parsed.importedAt = record.importedAt
            save(parsed)
            errorText = nil
            return true
        } catch {
            errorText = error.localizedDescription
            return false
        }
    }

    func setEnabled(_ record: PluginRecord, enabled: Bool) {
        var updated = record
        updated.enabled = enabled
        save(updated)
    }

    func delete(_ record: PluginRecord) {
        plugins.removeAll { $0.id == record.id }
        guard let directory else { return }
        try? FileManager.default.removeItem(at: directory.appendingPathComponent("\(record.id).plugin.json"))
        try? FileManager.default.removeItem(at: directory.appendingPathComponent("\(record.id).storage.json"))
    }

    // MARK: - 执行

    func run(pluginID: String, input: String) async -> PluginRunResult? {
        guard let record = plugins.first(where: { $0.id == pluginID }) else { return nil }
        guard record.enabled else {
            return PluginRunResult(pluginID: pluginID, pluginName: record.manifest.name,
                                   text: "", commands: [], logs: [], error: "插件已停用", storage: [:])
        }
        let storage = loadStorage(pluginID)
        let result = await Task.detached(priority: .userInitiated) {
            PluginRuntime.run(record, input: input, storage: storage)
        }.value
        saveStorage(result.storage, pluginID: pluginID)
        return result
    }

    private func loadStorage(_ pluginID: String) -> [String: String] {
        guard let directory else { return [:] }
        let url = directory.appendingPathComponent("\(pluginID).storage.json")
        guard let data = try? Data(contentsOf: url),
              let dict = try? JSONDecoder().decode([String: String].self, from: data) else { return [:] }
        return dict
    }

    private func saveStorage(_ storage: [String: String], pluginID: String) {
        guard let directory, !storage.isEmpty else { return }
        let url = directory.appendingPathComponent("\(pluginID).storage.json")
        guard let data = try? JSONEncoder().encode(storage) else { return }
        try? data.write(to: url, options: .atomic)
    }

    // MARK: - 给主控的插件目录

    var catalogText: String {
        let enabled = enabledPlugins
        guard !enabled.isEmpty else { return "（当前没有启用的插件）" }
        return enabled.map { record in
            let commands = record.manifest.commands.map { $0.name }.joined(separator: "/")
            return "- id=\(record.id)（\(record.manifest.kind.label)）：\(record.manifest.summary)；命令：\(commands.isEmpty ? "无" : commands)"
        }.joined(separator: "\n")
    }
}
