import Foundation
import simd

public enum Projection: String, Codable, Sendable {
  case perspective
  case orthographic
}

/// 相机状态（07 §5.6 的 M0 子集）：视图状态，不进撤销栈
public struct CameraState: Codable, Sendable, Equatable {
  public var projection: Projection = .perspective
  public var target: SIMD3<Double> = SIMD3<Double>(0, 0, 0)
  public var distance: Double = 320
  public var yaw: Double = 0.78
  public var pitch: Double = 0.52
  /// 水平视场角（默认 50 mm 等效 = 39.6°）
  public var fovDeg: Double = 39.6
  public var orthoHeight: Double = 300
  public var exposureEV: Double = 0
  public var whiteBalanceK: Double = 6500
  public var aperture: Double = 4
  public var focusDistance: Double = 500
  public var dofEnabled: Bool = false

  public init() {}

  /// 全画幅 36 mm 基准（07 §5.2）
  public var focalLengthMM: Double { 36.0 / (2.0 * tan(fovDeg * .pi / 360.0)) }

  public static func fovDeg(forFocalLength focal: Double) -> Double {
    2.0 * atan(36.0 / (2.0 * focal)) * 180.0 / .pi
  }

  public var exposureMultiplier: Double { pow(2.0, exposureEV) }
}

public enum ViewPreset: String, CaseIterable, Sendable {
  case front, back, left, right, top, bottom, iso

  public var title: String {
    switch self {
    case .front: return "前"
    case .back: return "后"
    case .left: return "左"
    case .right: return "右"
    case .top: return "上"
    case .bottom: return "下"
    case .iso: return "等轴测"
    }
  }

  /// Z 向上的球面角（yaw, pitch）
  public var yawPitch: (Double, Double) {
    switch self {
    case .right: return (0, 0)
    case .left: return (.pi, 0)
    case .back: return (.pi / 2, 0)
    case .front: return (-.pi / 2, 0)
    case .top: return (0, 1.5533)
    case .bottom: return (0, -1.5533)
    case .iso: return (0.7854, 0.6155)
    }
  }
}
