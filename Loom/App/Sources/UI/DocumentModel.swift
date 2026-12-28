import Foundation
import SwiftUI
import simd

@MainActor
final class DocumentModel: ObservableObject {
  enum Tool: String, CaseIterable, Identifiable {
    case select, sketch, primitive, extrude, revolve, sweep, modify, boolean, measure, io

    var id: String { rawValue }

    var title: String {
      switch self {
      case .select: return "选择"
      case .sketch: return "草图"
      case .primitive: return "基本体"
      case .extrude: return "拉伸"
      case .revolve: return "旋转"
      case .sweep: return "扫掠/放样"
      case .modify: return "修饰"
      case .boolean: return "布尔"
      case .measure: return "测量"
      case .io: return "导入导出"
      }
    }

    var symbol: String {
      switch self {
      case .select: return "cursorarrow"
      case .sketch: return "pencil.tip"
      case .primitive: return "cube"
      case .extrude: return "square.and.arrow.up"
      case .revolve: return "arrow.triangle.2.circlepath"
      case .sweep: return "scribble"
      case .modify: return "cone"
      case .boolean: return "circle.grid.cross"
      case .measure: return "ruler"
      case .io: return "tray.and.arrow.down"
      }
    }
  }

  enum InspectorTab: String, CaseIterable, Identifiable {
    case materials, environment, camera
    var id: String { rawValue }
    var title: String {
      switch self {
      case .materials: return "材料"
      case .environment: return "环境"
      case .camera: return "相机"
      }
    }
  }

  // MARK: - 状态

  @Published private(set) var bodies: [BodySnapshot] = []
  @Published private(set) var meshes: [BodyID: MeshSnapshot] = [:]
  @Published var selection: Selection?
  @Published private(set) var materialByBody: [BodyID: MaterialPreset] = [:]
  @Published var camera = CameraState()
  @Published var environment = EnvironmentState()
  @Published private(set) var canUndo = false
  @Published private(set) var canRedo = false
  @Published private(set) var undoDepth = 0
  @Published private(set) var redoDepth = 0
  @Published var inspectorOpen = false
  @Published var inspectorTab: InspectorTab = .materials
  @Published var activeTool: Tool = .select
  @Published var expandedTool: Tool?
  @Published var materialSearch = ""
  @Published var statusMessage: String = "M0 · OCCT 7.9 内核 + Metal 渲染骨架"
  @Published var errorMessage: String?
  @Published private(set) var isBusy = false
  @Published private(set) var engineVersion: String = "—"
  @Published private(set) var triangleCount: Int = 0

  private let service: ModelingService?
  private var bootstrapped = false

  init() {
    if let service = try? ModelingService() {
      self.service = service
    } else {
      self.service = nil
      self.errorMessage = "OCCT 内核初始化失败"
    }
  }

  // MARK: - 生命周期

  func bootstrap() async {
    guard !bootstrapped else { return }
    bootstrapped = true
    guard let service else { return }
    engineVersion = await service.engineVersion
    await buildDemo()
  }

  /// M0 演示：60×40×30 长方体 ∪ Ø10 圆柱（对应 01 §6 的 M0 出口判据）
  func buildDemo() async {
    guard let service else { return }
    isBusy = true
    defer { isBusy = false }
    do {
      NSLog("[Loom] step 1: addBox")
      _ = try await service.addBox(size: SIMD3<Double>(60, 40, 30), origin: .zero)
      NSLog("[Loom] step 2: addCylinder")
      _ = try await service.addCylinder(radius: 5, height: 40, origin: SIMD3<Double>(30, 20, -5))
      NSLog("[Loom] step 3: bodies")
      let created = await service.bodies()
      if created.count >= 2, let target = created.first, let tool = created.last {
        NSLog("[Loom] step 4: fuse")
        _ = try await service.boolean(.fuse, target: target.id, tool: tool.id)
      }
      NSLog("[Loom] step 5: refresh")
      await refresh()
      NSLog("[Loom] step 6: done")
      fitView()
      statusMessage = "示例零件：长方体 ∪ 圆柱"
    } catch {
      errorMessage = error.localizedDescription
    }
  }

  // MARK: - 动作

  func addBox() async {
    guard let service else { return }
    await perform("长方体") {
      _ = try await service.addBox(size: SIMD3<Double>(40, 40, 25), origin: .zero)
    }
  }

  func addCylinder() async {
    guard let service else { return }
    await perform("圆柱") {
      _ = try await service.addCylinder(radius: 12, height: 40, origin: SIMD3<Double>(0, 0, 0))
    }
  }

  func boolean(_ kind: BooleanKind) async {
    guard let service else { return }
    let ids = bodies.map(\.id)
    guard ids.count >= 2 else {
      statusMessage = "布尔需要至少 2 个实体"
      return
    }
    await perform(kind == .cut ? "差集" : kind == .fuse ? "并集" : "交集") {
      _ = try await service.boolean(kind, target: ids[0], tool: ids[1])
    }
    selection = nil
  }

  func undo() async {
    guard let service else { return }
    do {
      try await service.undo()
      selection = nil
      await refresh()
      statusMessage = "已撤销"
    } catch {
      errorMessage = error.localizedDescription
    }
  }

  func redo() async {
    guard let service else { return }
    do {
      try await service.redo()
      selection = nil
      await refresh()
      statusMessage = "已重做"
    } catch {
      errorMessage = error.localizedDescription
    }
  }

  private func perform(_ label: String, _ work: @escaping () async throws -> Void) async {
    isBusy = true
    defer { isBusy = false }
    do {
      try await work()
      await refresh()
      if let bounds = sceneBounds {
        if camera.target == .zero { camera.target = bounds.center }
      }
      statusMessage = "\(label)已创建"
    } catch {
      errorMessage = error.localizedDescription
    }
  }

  // MARK: - 刷新

  func refresh() async {
    guard let service else { return }
    let infos = await service.bodies()
    bodies = infos

    var newMeshes: [BodyID: MeshSnapshot] = [:]
    for body in infos {
      if let mesh = try? await service.mesh(body.id, quality: .preview) {
        newMeshes[body.id] = mesh
      }
    }
    meshes = newMeshes
    triangleCount = newMeshes.values.reduce(0) { $0 + $1.triangleCount }

    for body in infos where materialByBody[body.id] == nil {
      materialByBody[body.id] = MaterialLibrary.default
    }

    canUndo = await service.canUndo
    canRedo = await service.canRedo
    undoDepth = await service.undoDepth
    redoDepth = await service.redoDepth
  }

  var sceneBounds: Bounds3? {
    var result = Bounds3()
    for body in bodies where body.bounds.isValid {
      if !result.isValid {
        result = body.bounds
      } else {
        result = Bounds3(min: simd_min(result.min, body.bounds.min),
                         max: simd_max(result.max, body.bounds.max),
                         isValid: true)
      }
    }
    return result.isValid ? result : nil
  }

  func fitView() {
    guard let bounds = sceneBounds else { return }
    let diagonal = max(bounds.diagonal, 10)
    camera.target = bounds.center
    camera.distance = diagonal / (2 * tan(camera.fovDeg * .pi / 360)) * 1.7
    camera.orthoHeight = diagonal * 1.3
  }

  func applyView(_ preset: ViewPreset) {
    let (yaw, pitch) = preset.yawPitch
    camera.yaw = yaw
    camera.pitch = pitch
  }

  // MARK: - 选择与材质

  func select(_ selection: Selection?) {
    self.selection = selection
    if let selection, let body = bodies.first(where: { $0.id == selection.bodyId }) {
      statusMessage = "面 #\(selection.faceIndex) · \(body.name)"
    } else {
      statusMessage = "未选择"
    }
  }

  func applyMaterial(_ preset: MaterialPreset) {
    if let selection {
      materialByBody[selection.bodyId] = preset
      statusMessage = "\(preset.name) 已应用到面 #\(selection.faceIndex) 所属实体"
    } else if let first = bodies.first {
      materialByBody[first.id] = preset
      statusMessage = "\(preset.name) 已应用到 \(first.name)"
    } else {
      statusMessage = "先创建一个实体"
    }
  }

  var selectionSummary: String {
    guard let selection, let body = bodies.first(where: { $0.id == selection.bodyId }) else {
      return bodies.isEmpty ? "空文档" : "\(bodies.count) 实体"
    }
    return "面 #\(selection.faceIndex) · \(body.faceCount) 面 · \(Int(body.volume)) mm³"
  }
}
