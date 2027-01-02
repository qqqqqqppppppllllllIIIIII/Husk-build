// Gzip + tar decoding without third-party code: Compression handles the
// deflate stream, the tar reader is the same 512-byte ustar format npm
// publishes its packages in.
import Foundation
import Compression

enum ArchiveError: LocalizedError {
  case badGzip, inflateFailed, badTar, unsupported(String)

  var errorDescription: String? {
    switch self {
    case .badGzip: return "压缩包不是有效的 gzip 文件"
    case .inflateFailed: return "解压失败（数据损坏）"
    case .badTar: return "安装包不是有效的 tar 结构"
    case .unsupported(let name): return "包含无法写入的文件：\(name)"
    }
  }
}

enum Gzip {
  static func isGzip(_ data: Data) -> Bool {
    data.count > 18 && data[data.startIndex] == 0x1f && data[data.startIndex + 1] == 0x8b
  }

  static func decompress(_ data: Data) throws -> Data {
    let bytes = [UInt8](data)
    guard bytes.count > 18, bytes[0] == 0x1f, bytes[1] == 0x8b, bytes[2] == 8 else {
      throw ArchiveError.badGzip
    }
    let flags = bytes[3]
    var pos = 10
    if flags & 0x04 != 0 {
      guard pos + 2 <= bytes.count else { throw ArchiveError.badGzip }
      let extra = Int(bytes[pos]) | (Int(bytes[pos + 1]) << 8)
      pos += 2 + extra
    }
    if flags & 0x08 != 0 {
      while pos < bytes.count, bytes[pos] != 0 { pos += 1 }
      pos += 1
    }
    if flags & 0x10 != 0 {
      while pos < bytes.count, bytes[pos] != 0 { pos += 1 }
      pos += 1
    }
    if flags & 0x02 != 0 { pos += 2 }
    let n = bytes.count
    guard pos < n - 8 else { throw ArchiveError.badGzip }
    let isize = Int(bytes[n - 4]) | (Int(bytes[n - 3]) << 8) | (Int(bytes[n - 2]) << 16) | (Int(bytes[n - 1]) << 24)
    guard isize > 0 else { return Data() }
    var out = [UInt8](repeating: 0, count: isize)
    let srcLength = n - 8 - pos
    let written = out.withUnsafeMutableBufferPointer { dst -> Int in
      data.withUnsafeBytes { raw -> Int in
        guard let base = raw.baseAddress else { return 0 }
        let src = base.advanced(by: pos).assumingMemoryBound(to: UInt8.self)
        return compression_decode_buffer(dst.baseAddress!, isize, src, srcLength, nil, COMPRESSION_ZLIB)
      }
    }
    guard written > 0 else { throw ArchiveError.inflateFailed }
    return Data(out.prefix(written))
  }
}

enum Tar {
  struct Entry {
    let name: String
    let isDirectory: Bool
    let data: Data
  }

  private static func field(_ bytes: [UInt8], _ start: Int, _ length: Int) -> String {
    var slice = Array(bytes[start ..< min(start + length, bytes.count)])
    while let last = slice.last, last == 0 || last == 0x20 { slice.removeLast() }
    return String(decoding: slice, as: UTF8.self)
  }

  private static func octal(_ bytes: [UInt8], _ start: Int, _ length: Int) -> Int {
    let text = field(bytes, start, length)
    return Int(text, radix: 8) ?? 0
  }

  static func entries(_ data: Data) throws -> [Entry] {
    let bytes = [UInt8](data)
    var offset = 0
    var result: [Entry] = []
    while offset + 512 <= bytes.count {
      let header = Array(bytes[offset ..< offset + 512])
      if header.allSatisfy({ $0 == 0 }) { break }
      var name = field(header, 0, 100)
      let prefix = field(header, 345, 155)
      if !prefix.isEmpty { name = prefix + "/" + name }
      let size = octal(header, 124, 12)
      let type = header[156]
      let bodyStart = offset + 512
      guard bodyStart + size <= bytes.count else { throw ArchiveError.badTar }
      let isDirectory = type == 0x35 || name.hasSuffix("/")
      if type == 0x30 || type == 0x00 || isDirectory {
        let body = isDirectory ? Data() : Data(bytes[bodyStart ..< bodyStart + size])
        result.append(Entry(name: name, isDirectory: isDirectory, data: body))
      }
      offset = bodyStart + ((size + 511) / 512) * 512
    }
    guard !result.isEmpty else { throw ArchiveError.badTar }
    return result
  }

  /// Writes every entry under `root` after normalising the published `package/`
  /// prefix npm uses. Nothing outside root is reachable.
  @discardableResult
  static func extract(_ data: Data, to root: URL, stripFirstComponent: Bool = true) throws -> Int {
    let entries = try entries(data)
    let fm = FileManager.default
    var count = 0
    for entry in entries {
      var parts = entry.name.split(separator: "/").map(String.init)
      if stripFirstComponent, parts.count > 1 { parts.removeFirst() }
      guard !parts.isEmpty else { continue }
      guard !parts.contains(".."), !entry.name.hasPrefix("/") else { throw ArchiveError.badTar }
      let target = parts.reduce(root) { $0.appendingPathComponent($1) }
      if entry.isDirectory {
        try fm.createDirectory(at: target, withIntermediateDirectories: true)
        continue
      }
      try fm.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
      try entry.data.write(to: target, options: .atomic)
      count += 1
    }
    return count
  }
}
