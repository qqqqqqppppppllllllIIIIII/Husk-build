import Foundation
import simd

/// Swift 侧唯一建模入口：actor 保证模型单写者（01 §5.3）
public actor ModelingService {
  private let session: ModelingSession

  public init() throws {
    do {
      try CADKernel.shared.start()
    } catch {
      throw CADError.kernel(error.localizedDescription)
    }
    do {
      session = try ModelingSession()
    } catch {
      throw CADError.kernel(error.localizedDescription)
    }
  }

  public var engineVersion: String { CADKernel.shared.engineVersion }

  // MARK: - 基本体

  public func addBox(size: SIMD3<Double>, origin: SIMD3<Double>) throws -> BodyRef {
    do {
      let info = try session.addBox(withSizeX: size.x, sizeY: size.y, sizeZ: size.z,
                                    originX: origin.x, originY: origin.y, originZ: origin.z)
      return bodyRef(from: info)
    } catch {
      throw transl(error)
    }
  }

  public func addCylinder(radius: Double, height: Double, origin: SIMD3<Double>) throws -> BodyRef {
    do {
      let info = try session.addCylinder(withRadius: radius, height: height,
                                              originX: origin.x, originY: origin.y, originZ: origin.z)
      return bodyRef(from: info)
    } catch {
      throw transl(error)
    }
  }

  // MARK: - 布尔

  public func boolean(_ kind: BooleanKind, target: BodyID, tool: BodyID) throws -> BodyRef {
    let bridged = LCBooleanKind(rawValue: Int(kind.rawValue)) ?? LCBooleanKind(rawValue: 0)!
    do {
      let info = try session.boolean(with: bridged, target: target, tool: tool, keepTool: false)
      return bodyRef(from: info)
    } catch {
      throw transl(error)
    }
  }

  // MARK: - 撤销 / 重做

  public func undo() throws {
    do { try session.undo() } catch { throw transl(error) }
  }

  public func redo() throws {
    do { try session.redo() } catch { throw transl(error) }
  }

  public var canUndo: Bool { session.canUndo() }
  public var canRedo: Bool { session.canRedo() }
  public var undoDepth: Int { Int(session.undoDepth()) }
  public var redoDepth: Int { Int(session.redoDepth()) }
  public var undoLabel: String { session.undoLabel() }

  // MARK: - 读取

  public func bodies() -> [BodySnapshot] {
    session.bodies().map(bodySnapshot(from:))
  }

  public func mesh(_ id: BodyID, quality: MeshQuality) throws -> MeshSnapshot {
    do {
      let payload = try session.meshBody(id,
                                         linearDeflection: quality.linearDeflection,
                                         angularDeflection: quality.angularDeflection)
      return MeshSnapshot(positions: floats(payload.positions),
                          normals: floats(payload.normals),
                          indices: uint32s(payload.indices),
                          faceIndices: uint32s(payload.faceIndices),
                          edgeSegments: floats(payload.edgeSegments),
                          edgeFlags: bytes(payload.edgeFlags),
                          revision: payload.revision)
    } catch {
      throw transl(error)
    }
  }

  // MARK: - 转换

  private func bodyRef(from info: BodyInfo) -> BodyRef {
    BodyRef(id: info.bodyId, faceCount: Int(info.faceCount), volume: info.volume)
  }

  private func bodySnapshot(from info: BodyInfo) -> BodySnapshot {
    let b = info.bounds
    let bounds = Bounds3(min: SIMD3(b.minX, b.minY, b.minZ),
                         max: SIMD3(b.maxX, b.maxY, b.maxZ),
                         isValid: b.valid)
    return BodySnapshot(id: info.bodyId,
                        name: info.name,
                        faceCount: Int(info.faceCount),
                        edgeCount: Int(info.edgeCount),
                        volume: info.volume,
                        bounds: bounds,
                        isValid: info.valid)
  }

  private func transl(_ error: Error) -> CADError {
    if let cad = error as? CADError { return cad }
    let nsError = error as NSError
    let detail = nsError.userInfo[LCErrorDetailKey] as? String ?? ""
    return .geometry(nsError.localizedDescription, detail: detail)
  }

  private func floats(_ data: Data) -> [Float] {
    let count = data.count / MemoryLayout<Float>.size
    guard count > 0 else { return [] }
    var out = [Float](repeating: 0, count: count)
    out.withUnsafeMutableBytes { raw in
      guard let base = raw.baseAddress else { return }
      data.copyBytes(to: UnsafeMutableRawBufferPointer(start: base, count: count * MemoryLayout<Float>.size))
    }
    return out
  }

  private func uint32s(_ data: Data) -> [UInt32] {
    let count = data.count / MemoryLayout<UInt32>.size
    guard count > 0 else { return [] }
    var out = [UInt32](repeating: 0, count: count)
    out.withUnsafeMutableBytes { raw in
      guard let base = raw.baseAddress else { return }
      data.copyBytes(to: UnsafeMutableRawBufferPointer(start: base, count: count * MemoryLayout<UInt32>.size))
    }
    return out
  }

  private func bytes(_ data: Data) -> [UInt8] {
    let count = data.count
    guard count > 0 else { return [] }
    var out = [UInt8](repeating: 0, count: count)
    out.withUnsafeMutableBytes { raw in
      guard let base = raw.baseAddress else { return }
      data.copyBytes(to: UnsafeMutableRawBufferPointer(start: base, count: count))
    }
    return out
  }
    var out = [UInt8](repeating: 0, count: count)
    out.withUnsafeMutableBytes { raw in
      guard let base = raw.baseAddress else { return }
      data.getBytes(base, length: count)
    }
    return out
  }
}
