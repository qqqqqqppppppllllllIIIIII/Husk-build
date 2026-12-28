import SwiftUI
import UIKit
import MetalKit
import QuartzCore

protocol CanvasGestureDelegate: AnyObject {
  func canvasDidPick(_ selection: Selection?)
  func canvasCameraDidChange(_ state: CameraState)
}

/// 画布宿主：拿原始 UITouch，区分笔/指（04 §2）
final class CanvasMTKView: MTKView {
  var renderer: Renderer?
  weak var gestureDelegate: CanvasGestureDelegate?

  private var pencilActive = false
  private var pencilDownPoint: CGPoint?
  private var lastPencilPoint: CGPoint?
  private var lastFingerCount = 0
  private var lastMidpoint: CGPoint?
  private var lastSpan: CGFloat = 0
  private var lastCameraNotify: CFTimeInterval = 0

  override init(frame: CGRect, device: MTLDevice?) {
    super.init(frame: frame, device: device)
    commonInit()
  }

  required init(coder: NSCoder) {
    super.init(coder: coder)
    commonInit()
  }

  private func commonInit() {
    colorPixelFormat = .bgra8Unorm_srgb
    sampleCount = 1                       // MSAA 由 Renderer 自管
    isPaused = false
    enableSetNeedsDisplay = false
    preferredFramesPerSecond = 60
    framebufferOnly = true
    isMultipleTouchEnabled = true
    isOpaque = true
    clearColor = MTLClearColor(red: 0.945, green: 0.945, blue: 0.945, alpha: 1)
  }

  override var canBecomeFirstResponder: Bool { true }

  // MARK: - 触摸

  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent?) {
    if let pencil = touches.first(where: { $0.type == .pencil }) {
      // 笔按下：相机手势立即停止，直到笔抬起（04 §4.3 规则 1）
      pencilActive = true
      pencilDownPoint = pencil.location(in: self)
      lastPencilPoint = pencilDownPoint
      return
    }
    guard !pencilActive else { return }
    handleFingers(event, phase: .began)
  }

  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent?) {
    if let pencil = touches.first(where: { $0.type == .pencil }) {
      lastPencilPoint = pencil.location(in: self)
      return
    }
    guard !pencilActive else { return }
    handleFingers(event, phase: .moved)
  }

  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent?) {
    if let pencil = touches.first(where: { $0.type == .pencil }) {
      pencilActive = false
      defer {
        pencilDownPoint = nil
        lastPencilPoint = nil
      }
      // 笔单击 = 选择面（顶点 > 边 > 面 的顶点/边优先级在 M3 接入）
      if let down = pencilDownPoint {
        let up = pencil.location(in: self)
        let ddx = up.x - down.x
        let ddy = up.y - down.y
        let movedSquared = ddx * ddx + ddy * ddy
        if movedSquared < 36 {
          let hit = renderer?.pick(at: up, viewSize: bounds.size)
          gestureDelegate?.canvasDidPick(hit)
        }
      }
      return
    }
    guard !pencilActive else { return }
    handleFingers(event, phase: .ended)
  }

  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent?) {
    pencilActive = false
    pencilDownPoint = nil
    lastPencilPoint = nil
    resetAnchors()
  }

  // MARK: - 相机手势

  private enum FingerPhase { case began, moved, ended }

  private func directTouches(_ event: UIEvent?) -> [UITouch] {
    guard let all = event?.allTouches else { return [] }
    return all.filter { $0.type == .direct && $0.phase != .ended && $0.phase != .cancelled }
  }

  private func resetAnchors() {
    lastFingerCount = 0
    lastMidpoint = nil
    lastSpan = 0
  }

  private func handleFingers(_ event: UIEvent?, phase: FingerPhase) {
    guard let renderer else { return }
    let touches = directTouches(event)

    if phase == .ended {
      resetAnchors()
      notifyCamera(force: true)
      return
    }

    guard !touches.isEmpty else {
      resetAnchors()
      return
    }

    let points = touches.map { $0.location(in: self) }
    let count = points.count
    var mid = CGPoint.zero
    for p in points { mid.x += p.x; mid.y += p.y }
    mid.x /= CGFloat(count)
    mid.y /= CGFloat(count)

    var span: CGFloat = 0
    if count >= 2 {
      var maxDistance: CGFloat = 0
      for i in 0..<count {
        for j in (i + 1)..<count {
          let ddx = points[i].x - points[j].x
          let ddy = points[i].y - points[j].y
          maxDistance = max(maxDistance, ddx * ddx + ddy * ddy)
        }
      }
      span = maxDistance.squareRoot()
    }

    // 手指数量变化必须重锚（04 §4.3 规则 4）
    if count != lastFingerCount || lastMidpoint == nil {
      lastFingerCount = count
      lastMidpoint = mid
      lastSpan = span
      return
    }

    guard let previous = lastMidpoint else { return }
    let dx = mid.x - previous.x
    let dy = mid.y - previous.y
    let viewportHeight = Double(max(bounds.height, 1))

    renderer.mutateCamera { camera in
      if count == 1 {
        camera.orbit(dx: Double(dx), dy: Double(dy), viewportHeight: viewportHeight)
      } else {
        camera.pan(dx: Double(dx), dy: Double(dy), viewportHeight: viewportHeight)
        if lastSpan > 1, span > 1 {
          camera.zoom(ratio: Double(span / lastSpan))
        }
      }
    }

    lastMidpoint = mid
    lastSpan = span
    notifyCamera(force: false)
  }

  private func notifyCamera(force: Bool) {
    guard let renderer else { return }
    let now = CACurrentMediaTime()
    guard force || now - lastCameraNotify > 0.1 else { return }
    lastCameraNotify = now
    gestureDelegate?.canvasCameraDidChange(renderer.readCamera())
  }
}

// MARK: - SwiftUI 宿主

struct CanvasHost: UIViewRepresentable {
  var meshes: [BodyID: MeshSnapshot]
  var materials: [BodyID: MaterialPreset]
  var selection: Selection?
  var camera: CameraState
  var environment: EnvironmentState
  var onSelect: (Selection?) -> Void
  var onCameraChange: (CameraState) -> Void

  final class Coordinator: NSObject, CanvasGestureDelegate {
    var parent: CanvasHost
    let renderer = Renderer()

    init(parent: CanvasHost) {
      self.parent = parent
      super.init()
    }

    func canvasDidPick(_ selection: Selection?) {
      parent.onSelect(selection)
    }

    func canvasCameraDidChange(_ state: CameraState) {
      parent.onCameraChange(state)
    }
  }

  func makeCoordinator() -> Coordinator {
    Coordinator(parent: self)
  }

  func makeUIView(context: Context) -> CanvasMTKView {
    let view = CanvasMTKView(frame: .zero, device: context.coordinator.renderer.device)
    view.renderer = context.coordinator.renderer
    view.delegate = context.coordinator.renderer
    view.gestureDelegate = context.coordinator
    view.renderer?.applyCamera(camera)
    return view
  }

  func updateUIView(_ view: CanvasMTKView, context: Context) {
    context.coordinator.parent = self
    let renderer = context.coordinator.renderer
    renderer.setEnvironment(environment)
    renderer.update(meshes: meshes, materials: materials, selection: selection)
    // 面板/视图方块改的相机：只在用户没有正在拖动时同步
    let current = renderer.readCamera()
    if current.yaw != camera.yaw || current.pitch != camera.pitch
        || current.target != camera.target || current.distance != camera.distance {
      renderer.applyCamera(camera)
    } else if current.projection != camera.projection || current.fovDeg != camera.fovDeg
        || current.orthoHeight != camera.orthoHeight || current.exposureEV != camera.exposureEV {
      renderer.mutateCamera { cam in
        cam.state.projection = camera.projection
        cam.state.fovDeg = camera.fovDeg
        cam.state.orthoHeight = camera.orthoHeight
        cam.state.exposureEV = camera.exposureEV
      }
    }
  }
}
