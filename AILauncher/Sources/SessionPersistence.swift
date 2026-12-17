import Foundation

/// 落盘快照：整个会话（模式 / 参与 AI / 子任务进度 / 消息列表）写本地文件，不只塞 UserDefaults。
struct SessionSnapshot: Codable {
    var stage: Int
    var mode: String?
    var selectedIDs: [UUID]
    var task: String
    var plan: Plan?
    var entries: [TranscriptEntry]
    var totalUsage: CallUsage
    var decision: DecisionBundle?
    var clarifications: [String]
    var question: String?
    var savedAt: Date
}

enum SessionFile {
    static var url: URL? {
        let manager = FileManager.default
        guard let base = try? manager.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                          appropriateFor: nil, create: true) else { return nil }
        let folder = base.appendingPathComponent("AILauncher", isDirectory: true)
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appendingPathComponent("session.json")
    }

    static func write(_ snapshot: SessionSnapshot) {
        guard let url else { return }
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        guard let data = try? encoder.encode(snapshot) else { return }
        try? data.write(to: url, options: .atomic)
    }

    static func writeAsync(_ snapshot: SessionSnapshot) {
        DispatchQueue.global(qos: .utility).async {
            write(snapshot)
        }
    }

    static func read() -> SessionSnapshot? {
        guard let url, let data = try? Data(contentsOf: url) else { return nil }
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return try? decoder.decode(SessionSnapshot.self, from: data)
    }

    static func clear() {
        guard let url else { return }
        try? FileManager.default.removeItem(at: url)
    }

    static func exists() -> Bool {
        guard let url else { return false }
        return FileManager.default.fileExists(atPath: url.path)
    }
}
