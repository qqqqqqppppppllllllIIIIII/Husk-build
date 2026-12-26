import Foundation
import Combine

/// 一条下载任务（HTTP 或 BT）。`Codable`：整条落盘，重启后原样读回来。
struct DownloadItem: Identifiable, Codable, Equatable {
    enum Kind: String, Codable {
        case http
        case torrent
    }

    enum Status: String, Codable {
        case queued, running, paused, done, failed, cancelled
        /// BT 专有：磁力解析 / 读种子元数据中。
        case fetching

        var isActive: Bool { self == .running || self == .queued || self == .fetching }
        var isFinished: Bool { self == .done }
    }

    var id: String
    var kind: Kind = .http
    /// http：链接；torrent：磁力链接原文或 .torrent 路径。
    var url: String
    /// http：最终文件的绝对路径；torrent：保存目录。
    var dest: String
    var name: String
    var connections: Int

    // BT 专有
    /// 信息哈希（40 位十六进制），元数据到手后才有。
    var hash: String?
    var peers: Int = 0

    // 运行期字段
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

    var isTorrent: Bool { kind == .torrent }
}

/// 引擎门面：一个 C 句柄 + 0.5s 轮询。
/// 所有调度决定（排队、并发上限、续传、BT 会话）都在 Rust 里，这里只做搬运。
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
        // v2：BT 任务多了 kind/hash/peers 三个字段，旧文件不再读（骨架阶段不做迁移）。
        storeURL = support.appendingPathComponent("tasks-v2.json")
        load()
        open()
    }

    // MARK: - 路径

    /// App 沙盒里的下载目录：Documents/Downloads，开了 UIFileSharingEnabled 就能在「文件」里看到。
    static var downloadsDirectory: URL {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let dir = docs.appendingPathComponent("Downloads", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir
    }

    /// 用户挑的 .torrent 先拷进容器：fileImporter 给的是 security-scoped URL，
    /// 而 Rust 侧是异步按路径读文件，不能依赖访问权限还活着。
    private static var torrentInbox: URL {
        let support = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        let dir = support.appendingPathComponent("Torrents", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir
    }

    // MARK: - 引擎生命周期

    private func open() {
        guard handle == nil else { return }
        let config: [String: Any] = [
            "downloads_dir": Self.downloadsDirectory.path,
            "max_concurrent": maxConcurrent,
            "connections": defaultConnections,
            "torrent_state_dir": Self.downloadsDirectory.appendingPathComponent(".torrent").path,
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: config),
              let json = String(data: data, encoding: .utf8) else { return }

        handle = json.withCString { mdm_engine_new($0) }
        if handle == nil {
            lastError = "引擎初始化失败（配置或运行时起不来）"
            return
        }

        // 把上次没做完的任务重新交给引擎：HTTP 侧是 resume_or_start（有 .mdm.json 就续），
        // BT 侧会重新加到同一个会话里（分片图在 torrent_state_dir）。
        for item in items where !item.status.isFinished {
            var restored = item
            restored.status = .queued
            restored.speed = 0
            restored.open = 0
            restored.peers = 0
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

    /// 拉一次快照。也用在 App 回到前台时（后台期间进程被挂起，快照会停）。
    func refresh() {
        guard let handle, let raw = mdm_engine_list(handle) else { return }
        defer { mdm_engine_string_free(raw) }
        guard let data = String(cString: raw).data(using: .utf8) else { return }

        struct Answer: Decodable { let tasks: [RemoteHTTP]; let torrents: [RemoteTorrent] }
        struct RemoteHTTP: Decodable {
            let id: String
            let dest: String
            let status: String
            let downloaded: Int64
            let size: Int64?
            let speed: Int64
            let connections: Int
            let error: String?
        }
        struct RemoteTorrent: Decodable {
            let id: String
            let name: String
            let hash: String?
            let phase: String
            let done: Int64
            let total: Int64
            let downSpeed: Double
            let peersLive: Int
            let peersSeen: Int
            let error: String?
        }

        let decoder = JSONDecoder()
        decoder.keyDecodingStrategy = .convertFromSnakeCase
        guard let answer = try? decoder.decode(Answer.self, from: data) else { return }

        var merged: [DownloadItem] = []
        for item in items {
            var updated = item
            if item.kind == .http, let r = answer.tasks.first(where: { $0.id == item.id }) {
                updated.dest = r.dest
                updated.status = DownloadItem.Status(rawValue: r.status) ?? item.status
                updated.downloaded = r.downloaded
                updated.size = r.size
                updated.speed = r.speed
                updated.open = r.connections
                updated.error = r.error
            } else if item.kind == .torrent, let r = answer.torrents.first(where: { $0.id == item.id }) {
                updated.name = r.name
                updated.hash = r.hash
                updated.status = Self.status(ofPhase: r.phase)
                updated.downloaded = r.done
                updated.size = r.total > 0 ? r.total : nil
                updated.speed = Int64(r.downSpeed)
                updated.open = r.peersLive
                updated.peers = r.peersSeen
                updated.error = r.error
            }
            merged.append(updated)
        }
        items = merged
        persist()
    }

    private static func status(ofPhase phase: String) -> DownloadItem.Status {
        switch phase {
        case "fetching": return .fetching
        case "checking", "downloading": return .running
        case "paused": return .paused
        case "finished": return .done
        case "error": return .failed
        default: return .running
        }
    }

    // MARK: - HTTP 任务

    /// 探测 + 起任务。返回 nil 表示成功，否则是错误文案。
    func add(urlString: String) async -> String? {
        let trimmed = urlString.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let url = URL(string: trimmed), let scheme = url.scheme?.lowercased(),
              scheme == "http" || scheme == "https" else {
            return "只支持 http/https 链接（磁力请用 BT 标签页）"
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
            kind: .http,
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

    // MARK: - BT 任务

    func addTorrent(magnet: String) async -> String? {
        let trimmed = magnet.trimmingCharacters(in: .whitespacesAndNewlines)
        guard trimmed.lowercased().hasPrefix("magnet:?") else { return "不是磁力链接" }
        let name = Self.magnetName(trimmed) ?? "磁力任务"
        return addTorrentItem(source: "magnet", value: trimmed, name: name)
    }

    func addTorrent(fileURL: URL) async -> String? {
        // security-scoped：拷进容器再交给引擎。
        let scoped = fileURL.startAccessingSecurityScopedResource()
        defer { if scoped { fileURL.stopAccessingSecurityScopedResource() } }
        let inbox = Self.torrentInbox.appendingPathComponent("\(UUID().uuidString).torrent")
        do {
            try FileManager.default.copyItem(at: fileURL, to: inbox)
        } catch {
            return "读不到这个 .torrent：\(error.localizedDescription)"
        }
        return addTorrentItem(source: "file", value: inbox.path, name: fileURL.lastPathComponent)
    }

    private func addTorrentItem(source: String, value: String, name: String) -> String? {
        guard let handle else { return "引擎未就绪" }
        let dir = Self.downloadsDirectory
        let item = DownloadItem(
            id: UUID().uuidString,
            kind: .torrent,
            url: value,
            dest: dir.path,
            name: name,
            connections: 0
        )
        let spec: [String: Any] = [
            "id": item.id,
            "source": source,
            "value": value,
            "dir": dir.path,
            "name": name,
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: spec),
              let json = String(data: data, encoding: .utf8) else { return "内部错误：spec 编码失败" }
        let answer = json.withCString { mdm_engine_torrent_add(handle, $0) }
        defer { if let ptr = answer { mdm_engine_string_free(ptr) } }
        if let error = errorText(answer) { return error }
        items.append(item)
        persist()
        return nil
    }

    private static func magnetName(_ magnet: String) -> String? {
        guard let items = URLComponents(string: magnet)?.queryItems else { return nil }
        return items.first(where: { $0.name == "dn" })?.value
    }

    // MARK: - 命令

    func pause(_ id: String) {
        guard let handle else { return }
        if kind(of: id) == .torrent {
            finish(id.withCString { mdm_engine_torrent_pause(handle, $0) })
        } else {
            finish(id.withCString { mdm_engine_pause(handle, $0) })
        }
    }

    func resume(_ id: String) {
        guard let handle else { return }
        if kind(of: id) == .torrent {
            finish(id.withCString { mdm_engine_torrent_start(handle, $0) })
        } else {
            finish(id.withCString { mdm_engine_start(handle, $0) })
        }
    }

    func remove(_ item: DownloadItem, deleteFiles: Bool) {
        guard let handle else { return }
        if item.kind == .torrent {
            finish(item.id.withCString {
                mdm_engine_torrent_remove(handle, $0, deleteFiles ? 1 : 0)
            })
        } else {
            finish(item.id.withCString {
                mdm_engine_remove(handle, $0, deleteFiles ? 1 : 0)
            })
        }
        items.removeAll { $0.id == item.id }
        persist()
    }

    /// 进后台前：让引擎停手并把状态写完。阻塞，调用方要在后台线程上等。
    /// 返回还有几个没停稳（0 = 全部落盘）。
    func prepareBackground(timeoutMs: Int32 = 20_000) async -> Int {
        guard let handle else { return 0 }
        return await Task.detached {
            guard let raw = mdm_engine_prepare_background(handle, timeoutMs) else { return -1 }
            defer { mdm_engine_string_free(raw) }
            guard let data = String(cString: raw).data(using: .utf8),
                  let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
                return -1
            }
            return (obj["pending"] as? NSNumber)?.intValue ?? -1
        }.value
    }

    private func kind(of id: String) -> DownloadItem.Kind {
        items.first(where: { $0.id == id })?.kind ?? .http
    }

    // MARK: - C 返回值处理

    private func finish(_ answer: UnsafeMutablePointer<CChar>?) {
        if let error = errorText(answer) {
            lastError = error
        }
        if let answer { mdm_engine_string_free(answer) }
    }

    private func errorText(_ answer: UnsafeMutablePointer<CChar>?) -> String? {
        guard let answer, let data = String(cString: answer).data(using: .utf8),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
            return nil
        }
        if obj["ok"] as? Bool == false {
            return obj["error"] as? String ?? "未知错误"
        }
        return nil
    }

    private func enqueue(_ item: DownloadItem) {
        guard let handle else { return }
        if item.kind == .torrent {
            let spec: [String: Any] = [
                "id": item.id,
                "source": item.url.lowercased().hasPrefix("magnet:?") ? "magnet" : "file",
                "value": item.url,
                "dir": item.dest,
                "name": item.name,
            ]
            guard let data = try? JSONSerialization.data(withJSONObject: spec),
                  let json = String(data: data, encoding: .utf8) else { return }
            finish(json.withCString { mdm_engine_torrent_add(handle, $0) })
            return
        }
        let spec: [String: Any] = [
            "id": item.id,
            "url": item.url,
            "dest": item.dest,
            "connections": item.connections,
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: spec),
              let json = String(data: data, encoding: .utf8) else { return }
        finish(json.withCString { mdm_engine_add(handle, $0) })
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
