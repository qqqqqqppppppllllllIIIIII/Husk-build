import Foundation
import simd

/// 相机控制器：04 §5 的手势数学 + 平滑（只追不越，无过冲）
final class CameraController {
  /// 目标状态（手势/面板直接写这里）
  var state = CameraState()

  /// 渲染用的当前状态：每帧向目标收敛
  private(set) var current = CameraState()
  private var initialized = false

  var eye: SIMD3<Double> {
    let cp = cos(current.pitch)
    let sp = sin(current.pitch)
    let direction = SIMD3<Double>(cp * cos(current.yaw), cp * sin(current.yaw), sp)
    return current.target + direction * current.distance
  }

  func reset(to newState: CameraState) {
    state = newState
    current = newState
    initialized = true
  }

  /// 环绕：yaw/pitch += 2π × 像素位移 / 视口高（04 §5.1）
  func orbit(dx: Double, dy: Double, viewportHeight: Double) {
    guard viewportHeight > 1 else { return }
    let k = 2.0 * Double.pi / viewportHeight
    let clampedDx = min(max(dx, -160), 160)
    let clampedDy = min(max(dy, -160), 160)
    state.yaw += clampedDx * k
    let limit = 89.0 * Double.pi / 180.0
    state.pitch = min(max(state.pitch + clampedDy * k, -limit), limit)
  }

  /// 平移：作用在 target 上，不改变朝向（04 §5.2）
  func pan(dx: Double, dy: Double, viewportHeight: Double) {
    guard viewportHeight > 1 else { return }
    let worldPerPoint: Double
    if current.projection == .perspective {
      let fovRad = current.fovDeg * Double.pi / 180.0
      worldPerPoint = 2.0 * current.distance * tan(fovRad / 2.0) / viewportHeight
    } else {
      worldPerPoint = current.orthoHeight / viewportHeight
    }
    let forward = simd_normalize(current.target - eye)
    let right = simd_normalize(simd_cross(forward, SIMD3<Double>(0, 0, 1)))
    let up = simd_cross(right, forward)
    state.target -= right * (dx * worldPerPoint) + up * (dy * worldPerPoint)
  }

  /// 捏合缩放：死区 1%，单帧上限 4×（04 §5.3）
  func zoom(ratio: Double) {
    guard ratio.isFinite, ratio > 0 else { return }
    guard abs(ratio - 1.0) >= 0.01 else { return }
    let scale = min(max(ratio, 0.25), 4.0)
    if current.projection == .perspective {
      state.distance = max(state.distance / scale, 1.0)
    } else {
      state.orthoHeight = max(state.orthoHeight / scale, 1.0)
    }
  }

  func apply(_ preset: ViewPreset) {
    let (yaw, pitch) = preset.yawPitch
    state.yaw = yaw
    state.pitch = pitch
  }

  func fit(_ bounds: Bounds3) {
    guard bounds.isValid else { return }
    state.target = bounds.center
    let diagonal = max(bounds.diagonal, 10.0)
    let fovRad = state.fovDeg * Double.pi / 180.0
    state.distance = diagonal / (2.0 * tan(fovRad / 2.0)) * 1.7
    state.orthoHeight = diagonal * 1.3
  }

  /// 每帧收敛：current += (target - current) · (1 - exp(-dt/60ms))
  func advance(dt: Double) {
    if !initialized {
      current = state
      initialized = true
      return
    }
    let alpha = 1.0 - exp(-max(dt, 0) / 0.06)
    current.yaw += (state.yaw - current.yaw) * alpha
    current.pitch += (state.pitch - current.pitch) * alpha
    current.distance += (state.distance - current.distance) * alpha
    current.orthoHeight += (state.orthoHeight - current.orthoHeight) * alpha
    current.target += (state.target - current.target) * alpha
    current.fovDeg += (state.fovDeg - current.fovDeg) * alpha
    current.exposureEV += (state.exposureEV - current.exposureEV) * alpha
    current.projection = state.projection
    current.aperture = state.aperture
    current.whiteBalanceK = state.whiteBalanceK
    current.focusDistance = state.focusDistance
    current.dofEnabled = state.dofEnabled
  }

  // MARK: - 矩阵

  func viewProjection(aspect: Double) -> (view: simd_float4x4, projection: simd_float4x4) {
    let eyeD = eye
    let view = CameraController.lookAt(eye: eyeD,
                                       center: current.target,
                                       up: SIMD3<Double>(0, 0, 1))
    let near = max(0.01, current.distance * 1e-3)
    let far = current.distance + max(current.distance, 100) * 4.0

    let projection: simd_float4x4
    if current.projection == .perspective {
      let vfov = 2.0 * atan(tan(current.fovDeg * Double.pi / 360.0) / max(aspect, 0.0001))
      projection = CameraController.perspectiveReverseZ(fovyRadians: vfov,
                                                        aspect: aspect,
                                                        near: near,
                                                        far: far)
    } else {
      projection = CameraController.orthographicReverseZ(width: current.orthoHeight * aspect,
                                                         height: current.orthoHeight,
                                                         near: near,
                                                         far: far)
    }
    return (view, projection)
  }

  static func lookAt(eye: SIMD3<Double>, center: SIMD3<Double>, up: SIMD3<Double>) -> simd_float4x4 {
    let f = simd_normalize(center - eye)
    var s = simd_cross(f, up)
    if simd_length(s) < 1e-6 {
      s = simd_cross(f, SIMD3<Double>(0, 1, 0))
    }
    s = simd_normalize(s)
    let u = simd_cross(s, f)

    let c0 = SIMD4<Float>(Float(s.x), Float(u.x), Float(-f.x), 0)
    let c1 = SIMD4<Float>(Float(s.y), Float(u.y), Float(-f.y), 0)
    let c2 = SIMD4<Float>(Float(s.z), Float(u.z), Float(-f.z), 0)
    let c3 = SIMD4<Float>(Float(-simd_dot(s, eye)),
                          Float(-simd_dot(u, eye)),
                          Float(simd_dot(f, eye)),
                          1)
    return simd_float4x4(columns: (c0, c1, c2, c3))
  }

  /// reverse-Z 透视：近平面 1，远平面 0
  static func perspectiveReverseZ(fovyRadians: Double,
                                  aspect: Double,
                                  near: Double,
                                  far: Double) -> simd_float4x4 {
    let f = 1.0 / tan(fovyRadians / 2.0)
    let m22 = near / (far - near)
    let m23 = near * far / (far - near)
    let c0 = SIMD4<Float>(Float(f / aspect), 0, 0, 0)
    let c1 = SIMD4<Float>(0, Float(f), 0, 0)
    let c2 = SIMD4<Float>(0, 0, Float(m22), -1)
    let c3 = SIMD4<Float>(0, 0, Float(m23), 0)
    return simd_float4x4(columns: (c0, c1, c2, c3))
  }

  static func orthographicReverseZ(width: Double,
                                   height: Double,
                                   near: Double,
                                   far: Double) -> simd_float4x4 {
    let w = max(width, 1e-3)
    let h = max(height, 1e-3)
    let m22 = 1.0 / (far - near)
    let m23 = far / (far - near)
    let c0 = SIMD4<Float>(Float(2.0 / w), 0, 0, 0)
    let c1 = SIMD4<Float>(0, Float(2.0 / h), 0, 0)
    let c2 = SIMD4<Float>(0, 0, Float(m22), 0)
    let c3 = SIMD4<Float>(0, 0, Float(m23), 1)
    return simd_float4x4(columns: (c0, c1, c2, c3))
  }
}
