import Foundation
import simd

public typealias BodyID = UInt64

public struct BodyRef: Sendable, Hashable {
  public let id: BodyID
  public let faceCount: Int
  public let volume: Double
}

public struct Bounds3: Sendable, Equatable {
  public var min: SIMD3<Double> = .zero
  public var max: SIMD3<Double> = .zero
  public var isValid: Bool = false

  public init(min: SIMD3<Double> = .zero, max: SIMD3<Double> = .zero, isValid: Bool = false) {
    self.min = min
    self.max = max
    self.isValid = isValid
  }

  public var center: SIMD3<Double> { (min + max) * 0.5 }
  public var diagonal: Double { isValid ? simd_length(max - min) : 0 }
}

public struct BodySnapshot: Identifiable, Sendable, Equatable {
  public let id: BodyID
  public let name: String
  public let faceCount: Int
  public let edgeCount: Int
  public let volume: Double
  public let bounds: Bounds3
  public let isValid: Bool
}

public struct Selection: Equatable, Sendable {
  public var bodyId: BodyID
  public var faceIndex: UInt32

  public init(bodyId: BodyID, faceIndex: UInt32) {
    self.bodyId = bodyId
    self.faceIndex = faceIndex
  }

  /// 全局面 ID：bodyId * 65536 + face（与着色器一致）
  public var globalFaceId: UInt32 {
    UInt32(truncatingIfNeeded: bodyId) &* 65536 &+ faceIndex
  }
}

public enum BooleanKind: Int, Sendable {
  case fuse = 0
  case cut = 1
  case common = 2
}

public enum CADError: Error, LocalizedError, Sendable {
  case kernel(String)
  case geometry(String, detail: String)
  case cancelled
  case notFound

  public var errorDescription: String? {
    switch self {
    case .kernel(let message):
      return "内核错误：\(message)"
    case .geometry(let message, let detail):
      return detail.isEmpty ? message : "\(message)（\(detail)）"
    case .cancelled:
      return "操作已取消"
    case .notFound:
      return "找不到对象"
    }
  }
}

public struct MeshSnapshot: Sendable {
  public let positions: [Float]
  public let normals: [Float]
  public let indices: [UInt32]
  public let faceIndices: [UInt32]
  public let edgeSegments: [Float]
  public let edgeFlags: [UInt8]
  public let revision: UInt64

  public var vertexCount: Int { positions.count / 3 }
  public var triangleCount: Int { indices.count / 3 }
  public var segmentCount: Int { edgeSegments.count / 6 }
  public var isEmpty: Bool { indices.isEmpty }
}

public struct MeshQuality: Sendable {
  public var linearDeflection: Double
  public var angularDeflection: Double

  public init(linearDeflection: Double, angularDeflection: Double) {
    self.linearDeflection = linearDeflection
    self.angularDeflection = angularDeflection
  }

  public static let preview = MeshQuality(linearDeflection: 0.08, angularDeflection: 0.35)
  public static let final = MeshQuality(linearDeflection: 0.02, angularDeflection: 0.35)
}
