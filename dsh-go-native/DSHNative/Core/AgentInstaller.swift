// Real npm installs, phone edition. The bridge shelling out to `npm install
// --global` cannot work in a sandboxed App, but the artifacts npm would place on
// disk are reachable over HTTPS: resolve the version from the registry, download
// the published tarball, check its shasum, unpack it under Application Support.
// What the App cannot do is execute the result — iOS has no Node runtime.
import Foundation
import Combine
import CryptoKit

struct InstalledAgent: Codable {
  var id: String
  var version: String
  var packages: [InstalledPackage]
  var installedAt: Date
  var files: Int
  var bytes: Int

  struct InstalledPackage: Codable {
    var name: String
    var version: String
    var files: Int
    var bytes: Int
  }
}

enum InstallPhase: Equatable {
  case idle
  case resolving
  case downloading(String)
  case extracting
  case installed(String)
  case failed(String)
  case unsupported(String)

  var isBusy: Bool {
    switch self {
    case .resolving, .downloading, .extracting: return true
    default: return false
    }
  }
}

struct RegistryDocument: Decodable {
  let name: String
  let version: String
  let dist: Dist

  struct Dist: Decodable {
    let tarball: String
    let shasum: String?
    let integrity: String?
  }
}

final class AgentInstaller: ObservableObject {
  static let shared = AgentInstaller()

  @Published private(set) var phases: [String: InstallPhase] = [:]
  @Published private(set) var installed: [String: InstalledAgent] = [:]
  @Published private(set) var toast: String?

  private let root: URL
  private var tasks: [String: Task<Void, Never>] = [:]

  init() {
    let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
    root = base.appendingPathComponent("agents", isDirectory: true)
    try? FileManager.default.createDirectory(at: root, withIntermediateDirectories: true)
    load()
  }

  func phase(_ id: String) -> InstallPhase { phases[id] ?? .idle }

  func directory(_ id: String) -> URL {
    root.appendingPathComponent(id.replacingOccurrences(of: ":", with: "-"), isDirectory: true)
  }

  private func load() {
    for entry in AgentCatalog.agents where entry.fetchesAnything {
      let file = directory(entry.id).appendingPathComponent("install.json")
      guard let data = try? Data(contentsOf: file),
            let record = try? JSONDecoder().decode(InstalledAgent.self, from: data) else { continue }
      installed[entry.id] = record
      phases[entry.id] = .installed(record.version)
    }
  }

  func install(_ entry: AgentEntry) {
    guard entry.fetchesAnything else { return }
    guard tasks[entry.id] == nil else { return }
    phases[entry.id] = .resolving
    tasks[entry.id] = Task { @MainActor [weak self] in
      guard let self else { return }
      do {
        try await self.run(entry)
      } catch is CancellationError {
        self.phases[entry.id] = .idle
      } catch {
        let text = (error as? LocalizedError)?.errorDescription ?? error.localizedDescription
        self.phases[entry.id] = .failed(text)
        self.toast = "安装失败：\(text)"
      }
      self.tasks[entry.id] = nil
    }
  }

  func remove(_ entry: AgentEntry) {
    tasks[entry.id]?.cancel()
    tasks[entry.id] = nil
    let dir = directory(entry.id)
    try? FileManager.default.removeItem(at: dir)
    installed[entry.id] = nil
    phases[entry.id] = .idle
    toast = "已删除 \(entry.name) 的本机文件"
  }

  func dismissToast() { toast = nil }

  @MainActor
  private func run(_ entry: AgentEntry) async throws {
    try FileManager.default.createDirectory(at: directory(entry.id), withIntermediateDirectories: true)
    var records: [InstalledAgent.InstalledPackage] = []
    var totalFiles = 0
    var totalBytes = 0
    for package in entry.packages {
      if let version = package.version {
        phases[entry.id] = .downloading("正在获取 \(package.name)@\(version)")
      } else {
        phases[entry.id] = .resolving
      }
      let resolved = try await Self.resolve(package)
      try Task.checkCancellation()
      phases[entry.id] = .downloading("正在下载 \(resolved.name)@\(resolved.version)")
      let payload = try await Self.fetch(URL(string: resolved.dist.tarball)!)
      try Task.checkCancellation()
      try Self.verify(payload, dist: resolved.dist)
      phases[entry.id] = .extracting
      let folder = directory(entry.id)
        .appendingPathComponent("node_modules", isDirectory: true)
        .appendingPathComponent(resolved.name.replacingOccurrences(of: "/", with: "+"), isDirectory: true)
      let archive = payload
      let files = try await Task.detached(priority: .userInitiated) { () -> Int in
        let gzip: Data
        if Gzip.isGzip(archive) {
          gzip = try Gzip.decompress(archive)
        } else {
          gzip = archive
        }
        try? FileManager.default.removeItem(at: folder)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return try Tar.extract(gzip, to: folder)
      }.value
      if let limitation = entry.limitation,
         let file = try? Self.writeLimitation(limitation, in: folder) {
        _ = file
      }
      records.append(.init(name: resolved.name, version: resolved.version, files: files, bytes: payload.count))
      totalFiles += files
      totalBytes += payload.count
    }
    let version = records.map(\.version).joined(separator: " / ")
    let record = InstalledAgent(
      id: entry.id, version: version, packages: records,
      installedAt: Date(), files: totalFiles, bytes: totalBytes)
    let data = try JSONEncoder().encode(record)
    try data.write(to: directory(entry.id).appendingPathComponent("install.json"), options: .atomic)
    installed[entry.id] = record
    phases[entry.id] = .installed(version)
    toast = "\(entry.name) \(version) 已下载到本机"
  }

  private static func writeLimitation(_ text: String, in folder: URL) throws -> URL {
    let file = folder.appendingPathComponent("IOS-LIMITATION.txt")
    try Data(text.utf8).write(to: file, options: .atomic)
    return file
  }

  private static func resolve(_ package: AgentEntry.Package) async throws -> RegistryDocument {
    let path = package.name.replacingOccurrences(of: "/", with: "%2F")
    let suffix = package.version.map { "/\($0)" } ?? "/latest"
    guard let url = URL(string: "https://registry.npmjs.org/\(path)\(suffix)") else {
      throw AgentInstallError.badURL
    }
    var request = URLRequest(url: url)
    request.timeoutInterval = 30
    request.setValue("application/json", forHTTPHeaderField: "Accept")
    let (data, response) = try await URLSession.shared.data(for: request)
    guard let http = response as? HTTPURLResponse else { throw AgentInstallError.offline }
    if http.statusCode == 404 { throw AgentInstallError.notFound(package.name) }
    guard http.statusCode == 200 else { throw AgentInstallError.http(http.statusCode, "registry.npmjs.org") }
    return try JSONDecoder().decode(RegistryDocument.self, from: data)
  }

  private static func fetch(_ url: URL) async throws -> Data {
    var request = URLRequest(url: url)
    request.timeoutInterval = 300
    let (data, response) = try await URLSession.shared.data(for: request)
    guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
      throw AgentInstallError.http((response as? HTTPURLResponse)?.statusCode ?? 0, url.host ?? "tarball")
    }
    return data
  }

  private static func verify(_ payload: Data, dist: RegistryDocument.Dist) throws {
    if let integrity = dist.integrity, integrity.hasPrefix("sha512-"),
       let expected = Data(base64Encoded: String(integrity.dropFirst("sha512-".count))) {
      let digest = Data(SHA512.hash(data: payload))
      guard digest == expected else { throw AgentInstallError.checksum }
      return
    }
    if let shasum = dist.shasum {
      let digest = Insecure.SHA1.hash(data: payload).map { String(format: "%02x", $0) }.joined()
      guard digest == shasum.lowercased() else { throw AgentInstallError.checksum }
    }
  }
}

enum AgentInstallError: LocalizedError {
  case badURL
  case offline
  case http(Int, String)
  case notFound(String)
  case checksum

  var errorDescription: String? {
    switch self {
    case .badURL: return "下载地址无效"
    case .offline: return "没有网络，连不上 registry.npmjs.org"
    case .http(let code, let host): return "\(host) 返回 HTTP \(code)"
    case .notFound(let name): return "npm 上没有 \(name)"
    case .checksum: return "下载内容与发布校验值不一致"
    }
  }
}
