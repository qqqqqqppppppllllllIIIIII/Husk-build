import Foundation
import Combine

/// 本地文件管理：把导入的文件统一收在 Documents/DSClient/Imported，支持列表/读取/删除。
@MainActor
final class FileStore: ObservableObject {
    struct ImportedFile: Identifiable, Equatable {
        let id: UUID
        let name: String
        let url: URL
        let size: Int

        var sizeText: String {
            ByteCountFormatter.string(fromByteCount: Int64(size), countStyle: .file)
        }
    }

    @Published var files: [ImportedFile] = []

    private let directory: URL

    init() {
        directory = Self.defaultDirectory()
        reload()
    }

    // MARK: - 导入

    func importFiles(_ urls: [URL]) {
        for url in urls {
            let accessed = url.startAccessingSecurityScopedResource()
            defer { if accessed { url.stopAccessingSecurityScopedResource() } }

            let name = url.lastPathComponent
            let destination = uniqueDestination(for: name)
            try? FileManager.default.copyItem(at: url, to: destination)
        }
        reload()
    }

    // MARK: - 删除

    func delete(_ file: ImportedFile) {
        try? FileManager.default.removeItem(at: file.url)
        reload()
    }

    // MARK: - 读取

    func data(for file: ImportedFile) -> Data? {
        try? Data(contentsOf: file.url)
    }

    /// 文本文件读取（用于“发给 AI”）；过大或非 UTF-8 返回 nil。
    func readText(for file: ImportedFile, maxBytes: Int = 1_000_000) -> String? {
        guard file.size <= maxBytes,
              let data = try? Data(contentsOf: file.url),
              let text = String(data: data, encoding: .utf8) else { return nil }
        return text
    }

    // MARK: - 内部

    private func reload() {
        let keys: [URLResourceKey] = [.nameKey, .fileSizeKey, .isDirectoryKey]
        guard let items = try? FileManager.default.contentsOfDirectory(
            at: directory, includingPropertiesForKeys: keys, options: .skipsHiddenFiles
        ) else {
            files = []
            return
        }
        files = items.compactMap { url in
            let values = try? url.resourceValues(forKeys: Set(keys))
            guard values?.isDirectory == false else { return nil }
            return ImportedFile(
                id: UUID(),
                name: url.lastPathComponent,
                url: url,
                size: values?.fileSize ?? 0
            )
        }
        .sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
    }

    private func uniqueDestination(for name: String) -> URL {
        var candidate = directory.appendingPathComponent(name)
        if !FileManager.default.fileExists(atPath: candidate.path) {
            return candidate
        }
        let base = (name as NSString).deletingPathExtension
        let ext = (name as NSString).pathExtension
        var index = 2
        repeat {
            let suffix = ext.isEmpty ? " \(index)" : " \(index).\(ext)"
            candidate = directory.appendingPathComponent(base + suffix)
            index += 1
        } while FileManager.default.fileExists(atPath: candidate.path)
        return candidate
    }

    private static func defaultDirectory() -> URL {
        let manager = FileManager.default
        let base = (try? manager.url(for: .documentDirectory, in: .userDomainMask,
                                     appropriateFor: nil, create: true))
            ?? manager.temporaryDirectory
        let folder = base.appendingPathComponent("DSClient/Imported", isDirectory: true)
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }
}
