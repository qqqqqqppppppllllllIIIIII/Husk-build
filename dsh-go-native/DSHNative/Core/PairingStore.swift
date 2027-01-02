// Pairing credentials for driving this phone through its own developer service.
// The file is an Apple RemotePairing record (the idevice RpPairingFile format),
// not a token, URL or QR payload: a 32-byte private key, its 32-byte public key
// and an ASCII identifier. It is validated here, then kept in the Keychain with
// the same protection class the Flutter build used.
import Foundation
import Security
import CryptoKit
import Combine

enum PairingError: LocalizedError {
  case invalid, tooLarge, missing, locked, storage

  var code: String {
    switch self {
    case .invalid: return "ERR_PHONE_PAIRING_INVALID"
    case .tooLarge: return "ERR_PHONE_PAIRING_TOO_LARGE"
    case .missing: return "ERR_PHONE_PAIRING_REQUIRED"
    case .locked: return "ERR_PHONE_PAIRING_LOCKED"
    case .storage: return "ERR_PHONE_PAIRING_STORAGE"
    }
  }

  var errorDescription: String? {
    switch self {
    case .invalid: return "凭据文件无效：需要 32 字节公私钥和 ASCII 标识"
    case .tooLarge: return "凭据文件超过 64 KB，不是配对记录"
    case .missing: return "还没有导入配对凭据"
    case .locked: return "需要设置锁屏密码，并在解锁状态读取凭据"
    case .storage: return "写入钥匙串失败"
    }
  }
}

enum PairingRecord {
  static let maximumBytes = 65_536

  struct Summary {
    let identifier: String
    let hasAltIRK: Bool
  }

  static func normalized(_ data: Data) throws -> (Data, Summary) {
    guard !data.isEmpty, data.count <= maximumBytes else { throw PairingError.tooLarge }
    guard let value = try? PropertyListSerialization.propertyList(from: data, options: [], format: nil),
          let dictionary = value as? [String: Any],
          let privateKey = dictionary["private_key"] as? Data, privateKey.count == 32,
          let publicKey = dictionary["public_key"] as? Data, publicKey.count == 32,
          let identifier = dictionary["identifier"] as? String,
          !identifier.isEmpty, identifier.utf8.count <= 128,
          identifier.utf8.allSatisfy({ (0x20 ... 0x7e).contains($0) }),
          let signingKey = try? Curve25519.Signing.PrivateKey(rawRepresentation: privateKey),
          signingKey.publicKey.rawRepresentation == publicKey else { throw PairingError.invalid }
    var canonical: [String: Any] = [
      "private_key": privateKey, "public_key": publicKey, "identifier": identifier,
    ]
    var hasAlt = false
    if let raw = dictionary["alt_irk"] {
      guard let irk = raw as? Data, irk.count == 16 else { throw PairingError.invalid }
      canonical["alt_irk"] = irk
      hasAlt = true
    }
    let encoded = try PropertyListSerialization.data(fromPropertyList: canonical, format: .binary, options: 0)
    return (encoded, Summary(identifier: identifier, hasAltIRK: hasAlt))
  }

  /// Only used to display that a record exists; never the key material.
  static func summary(_ data: Data) -> Summary? {
    try? normalized(data).1
  }
}

final class PairingStore: ObservableObject {
  static let shared = PairingStore()

  enum Storage: String {
    case device, session

    var label: String {
      self == .device ? "已记住在这台手机上" : "只用这一次，退出 App 后清除"
    }
  }

  struct Status {
    var present = false
    var storage: Storage?
    var error: String?

    var subtitle: String {
      if let error { return error }
      if let storage { return storage.label }
      return "保存的凭据读不出来，重新导入一次"
    }
  }

  @Published private(set) var status = Status()

  private let service = "io.github.ccch1mneyyy.dshgo.remote-pairing.v1"
  private let account = "current-device"
  private var sessionRecord: Data?

  init() { refresh() }

  private var query: [String: Any] {
    [kSecClass as String: kSecClassGenericPassword,
     kSecAttrService as String: service,
     kSecAttrAccount as String: account,
     kSecAttrSynchronizable as String: false]
  }

  func refresh() {
    if sessionRecord != nil {
      status = Status(present: true, storage: .session, error: nil)
      return
    }
    var request = query
    request[kSecMatchLimit as String] = kSecMatchLimitOne
    request[kSecReturnAttributes as String] = true
    request[kSecUseAuthenticationUI as String] = kSecUseAuthenticationUIFail
    let result = SecItemCopyMatching(request as CFDictionary, nil)
    switch result {
    case errSecSuccess:
      status = Status(present: true, storage: .device, error: nil)
    case errSecItemNotFound:
      status = Status(present: false, storage: nil, error: nil)
    case errSecInteractionNotAllowed, errSecNotAvailable:
      status = Status(present: false, storage: nil, error: "手机解锁后才能读取保存的凭据")
    default:
      status = Status(present: false, storage: nil, error: "钥匙串读取失败（\(result)）")
    }
  }

  func read() throws -> Data {
    if let sessionRecord { return try PairingRecord.normalized(sessionRecord).0 }
    var request = query
    request[kSecMatchLimit as String] = kSecMatchLimitOne
    request[kSecReturnData as String] = true
    request[kSecUseAuthenticationUI as String] = kSecUseAuthenticationUIFail
    var item: CFTypeRef?
    let code = SecItemCopyMatching(request as CFDictionary, &item)
    if code == errSecItemNotFound { throw PairingError.missing }
    if code == errSecInteractionNotAllowed || code == errSecNotAvailable { throw PairingError.locked }
    guard code == errSecSuccess, let data = item as? Data else { throw PairingError.storage }
    return try PairingRecord.normalized(data).0
  }

  @discardableResult
  func importFile(at url: URL, storage: Storage) throws -> PairingRecord.Summary {
    let scoped = url.startAccessingSecurityScopedResource()
    defer { if scoped { url.stopAccessingSecurityScopedResource() } }
    let data = try Data(contentsOf: url)
    let (record, summary) = try PairingRecord.normalized(data)
    try store(record, storage: storage)
    refresh()
    return summary
  }

  func store(_ record: Data, storage: Storage) throws {
    try erase(quiet: true)
    switch storage {
    case .device:
      let attributes: [String: Any] = [
        kSecValueData as String: record,
        kSecAttrAccessible as String: kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly,
        kSecAttrSynchronizable as String: false,
      ]
      var request = query
      for (key, value) in attributes { request[key] = value }
      let code = SecItemAdd(request as CFDictionary, nil)
      if code == errSecAuthFailed || code == errSecInteractionNotAllowed { throw PairingError.locked }
      guard code == errSecSuccess else { throw PairingError.storage }
    case .session:
      sessionRecord = record
    }
  }

  func revoke() {
    try? erase(quiet: false)
    sessionRecord = nil
    refresh()
  }

  private func erase(quiet: Bool) throws {
    let code = SecItemDelete(query as CFDictionary)
    if code != errSecSuccess && code != errSecItemNotFound && !quiet { throw PairingError.storage }
  }

  /// The old builds copied the file into the App's Documents folder under this
  /// name; it is only used after the user asks to migrate it.
  var legacyFile: URL? {
    let documents = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    let file = documents.appendingPathComponent("pairingFile.plist")
    guard FileManager.default.fileExists(atPath: file.path) else { return nil }
    return file
  }

  @discardableResult
  func migrateLegacy() throws -> PairingRecord.Summary {
    guard let file = legacyFile else { throw PairingError.missing }
    let summary = try importFile(at: file, storage: .device)
    try? FileManager.default.removeItem(at: file)
    return summary
  }
}
