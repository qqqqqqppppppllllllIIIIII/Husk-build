import Foundation
import Combine

/// 一条下载任务。`Codable`：整条落盘，重启后原样读回来。
struct DownloadItem: Identifiable, Codable, Equatable {
    enum Status: String, Codable {
        case queued, running, paused, done, failed, cancelled

        var isActive: Bool { self == .running || self == .queued }
        var isFinished: Bool { self == .done }
    }

    var id: String
    var url: String
    /// 最终文件的绝对路径。断点状态是 `dest + ".mdm.json"`，由引擎按这个路径推出来。
    var dest: String
    var name: String
    var connections: Int

    // 运行期字段（也一起落盘，读回时会被状态机重置）
    var status: Status = .queued
    var downloaded: Int64 = 0
    var size: Int64?
    var speed: Int64 = 0
    var open: Int = 0
    var error: String?

    var progress: Double {
        guard let size, size > 0 else { return 0 }
        return min(1, Double(downloaded) / Double(size))
    }
}

/// 引擎门面：一个 C 句柄 + 0.5s 轮询。
/// 所有调度决定（排队、并发上限、续传）都在 Rust 里，这里只做搬运。
@MainActor
final class Engine: ObservableObject {
    static let shared = Engine()

    @Published private(set) var items: [DownloadItem] = []
    @Published var maxConcurrent: Int = 3 {
        didSet { pushMaxConcurrent() }
    }
    @Published var defaultConnections: Int = 8 {
        didSet { persist() }
    }
    @Published var lastError: String?

    private var handle: OpaquePointer?
    private var timer: Timer?
    private let storeURL: URL
    private var isSaving = false

    private init() {
        let support = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: support, withIntermediateDirectories: true)
        storeURL = support.appendingPathComponent("tasks.json")
        load()
        open()
    }

    // MARK: - 引擎生命周期

    /// App 沙盒里的下载目录：Documents/Downloads，开了 UIFileSharingEnabled 就能在「文件」里看到。
    static var downloadsDirectory: URL {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let dir = docs.appendingPathComponent("Downloads", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir
    }

    private func open() {
        guard handle == nil else { return }
        let config: [String: Any] = [
            "downloads_dir": Self.downloadsDirectory.path,
            "max_concurrent": maxConcurrent,
            "connections": defaultConnections,
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: config),
              let json = String(data: data, encoding: .utf8) else { return }

        handle = json.withCString { mdm_engine_new($0) }
        if handle == nil {
            lastError = "引擎初始化失败（配置或运行时起不来）"
            return
        }

        // 把上次没做完的任务重新交给引擎：引擎侧是 resume_or_start，
        // 有 .mdm.json 就续传，没有就从头发起。
        for item in items where !item.status.isFinished {
            var restored = item
            restored.status = .queued
            restored.speed = 0
            restored.open = 0
            restored.error = nil
            enqueue(restored)
        }
        startPolling()
    }

    func shutdown() {
        timer?.invalidate()
        timer = nil
        if let handle {
            mdm_engine_free(handle)
            self.handle = nil
        }
        persist()
    }

    // MARK: - 轮询

    private func startPolling() {
        timer?.invalidate()
        let t = Timer(timeInterval: 0.5, repeats: true) { [weak self] _ in
            Task { @MainActor in self?.refresh() }
        }
        RunLoop.main.add(t, forMode: .common)
        timer = t
    }

    /// 拉一次快照。也用在 App 回到前台时（后台期间进程可能被挂起，快照会停）。
    func refresh() {
        guard let handle, let raw = mdm_engine_list(handle) else { return }
        defer { mdm_engine_string_free(raw) }
        guard let data = String(cString: raw).data(using: .utf8) else { return }
        struct Answer: Decodable { let tasks: [Remote] }
        struct Remote: Decodable {
            let id: String
            let dest: String
            let status: String
            let downloaded: Int64
            let size: Int64?
            let speed: Int64
            let connections: Int
            let error: String?
        }
        guard let answer = try? JSONDecoder().decode(Answer.self, from: data) else { return }

        var merged: [DownloadItem] = []
        for item in items {
            guard let r = answer.tasks.first(where: { $0.id == item.id }) else {
                merged.append(item)
                continue
            }
            var updated = item
            updated.dest = r.dest
            updated.status = DownloadItem.Status(rawValue: r.status) ?? item.status
            updated.downloaded = r.downloaded
            updated.size = r.size
            updated.speed = r.speed
            updated.open = r.connections
            updated.error = r.error
            merged.append(updated)
        }
        items = merged
        persist()
    }

    // MARK: - 命令

    /// 探测 + 起任务。返回 nil 表示成功，否则是错误文案。
    func add(urlString: String) async -> String? {
        let trimmed = urlString.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let url = URL(string: trimmed), let scheme = url.scheme?.lowercased(),
              scheme == "http" || scheme == "https" else {
            return "只支持 http/https 链接"
        }
        guard let handle else { return "引擎未就绪" }

        // probe 是阻塞的（真实发一次 GET），放到后台线程。
        let probed: (name: String, size: Int64?)? = await Task.detached {
            guard let raw = trimmed.withCString({ mdm_engine_probe(handle, $0, nil) }) else { return nil }
            defer { mdm_engine_string_free(raw) }
            guard let data = String(cString: raw).data(using: .utf8),
                  let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                  obj["ok"] as? Bool == true else { return nil }
            let name = (obj["file_name"] as? String) ?? ""
            let size = (obj["size"] as? NSNumber)?.int64Value
            return (name, size)
        }.value

        let suggested = probed?.name.isEmpty == false
            ? probed!.name
            : (url.lastPathComponent.isEmpty ? "download" : url.lastPathComponent)
        let dest = uniqueDestination(suggestedName: suggested)

        var item = DownloadItem(
            id: UUID().uuidString,
            url: trimmed,
            dest: dest.path,
            name: dest.lastPathComponent,
            connections: defaultConnections
        )
        item.size = probed?.size
        items.append(item)
        persist()
        enqueue(item)
        return nil
    }

    func pause(_ id: String) {
        guard let handle else { return }
        let answer = id.withCString { mdm_engine_pause(handle, $0) }
        report(answer)
        if let ptr = answer { mdm_engine_string_free(ptr) }
    }

    func resume(_ id: String) {
        guard let handle else { return }
        let answer = id.withCString { mdm_engine_start(handle, $0) }
        report(answer)
        if let ptr = answer { mdm_engine_string_free(ptr) }
    }

    func remove(_ item: DownloadItem, deleteFiles: Bool) {
        guard let handle else { return }
        let answer = item.id.withCString {
            mdm_engine_remove(handle, $0, deleteFiles ? 1 : 0)
        }
        report(answer)
        if let ptr = answer { mdm_engine_string_free(ptr) }
        items.removeAll { $0.id == item.id }
        persist()
    }

    func retry(_ item: DownloadItem) {
        guard let handle else { return }
        let answer = item.id.withCString { mdm_engine_start(handle, $0) }
        report(answer)
        if let ptr = answer { mdm_engine_string_free(ptr) }
    }

    private func report(_ answer: UnsafeMutablePointer<CChar>?) {
        guard let answer, let data = String(cString: answer).data(using: .utf8),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return }
        if obj["ok"] as? Bool == false {
            lastError = obj["error"] as? String ?? "未知错误"
        }
    }

    private func enqueue(_ item: DownloadItem) {
        guard let handle else { return }
        let spec: [String: Any] = [
            "id": item.id,
            "url": item.url,
            "dest": item.dest,
            "connections": item.connections,
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: spec),
              let json = String(data: data, encoding: .utf8) else { return }
        let answer = json.withCString { mdm_engine_add(handle, $0) }
        report(answer)
        if let ptr = answer { mdm_engine_string_free(ptr) }
    }

    private func pushMaxConcurrent() {
        guard let handle else { return }
        let answer = mdm_engine_set_max_concurrent(handle, UInt32(maxConcurrent))
        if let ptr = answer { mdm_engine_string_free(ptr) }
        persist()
    }

    // MARK: - 文件名

    /// 引擎不替我们命名（续传要求 dest 事先确定），所以这里自己保证唯一。
    private func uniqueDestination(suggestedName: String) -> URL {
        let dir = Self.downloadsDirectory
        let safe = suggestedName
            .replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: ":", with: "_")
        let base = safe.isEmpty ? "download" : safe
        let ext = (base as NSString).pathExtension
        let stem = ext.isEmpty ? base : (base as NSString).deletingPathExtension

        var candidate = dir.appendingPathComponent(base)
        var n = 1
        let fm = FileManager.default
        while fm.fileExists(atPath: candidate.path)
                || fm.fileExists(atPath: candidate.path + ".mdm.json")
                || fm.fileExists(atPath: candidate.path + ".mdm.part") {
            let name = ext.isEmpty ? "\(stem) (\(n))" : "\(stem) (\(n)).\(ext)"
            candidate = dir.appendingPathComponent(name)
            n += 1
        }
        return candidate
    }

    // MARK: - 持久化

    private func load() {
        guard let data = try? Data(contentsOf: storeURL),
              let stored = try? JSONDecoder().decode([DownloadItem].self, from: data) else { return }
        items = stored
    }

    private func persist() {
        guard !isSaving else { return }
        isSaving = true
        defer { isSaving = false }
        guard let data = try? JSONEncoder().encode(items) else { return }
        try? data.write(to: storeURL, options: .atomic)
    }
}
