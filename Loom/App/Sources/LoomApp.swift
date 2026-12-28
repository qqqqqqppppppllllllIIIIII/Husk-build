import SwiftUI

@main
@MainActor
struct LoomApp: App {
  @StateObject private var model = DocumentModel()

  var body: some Scene {
    WindowGroup {
      root
        .environmentObject(model)
        .preferredColorScheme(.light)
        .statusBarHidden(true)
    }
  }

  /// LOOM_SMOKE 分层探测（CI 用）：
  /// 1 纯文字 / 2 仅画布 / 3 界面无建模 / 4 仅建模 / 空 完整界面
  @ViewBuilder private var root: some View {
    switch ProcessInfo.processInfo.environment["LOOM_SMOKE"] {
    case "1":
      Text("Loom").font(.system(size: 14))
    case "2":
      CanvasHost(meshes: [:], materials: [:], selection: nil,
                 camera: CameraState(), environment: EnvironmentState(),
                 onSelect: { _ in }, onCameraChange: { _ in })
        .ignoresSafeArea()
    case "3":
      WorkbenchView(bootstraps: false)
    case "5":
      Text("Loom").font(.system(size: 14))
        .task { await model.bootstrap() }
    case "4":
      CanvasHost(meshes: model.meshes, materials: model.materialByBody, selection: nil,
                 camera: model.camera, environment: model.environment,
                 onSelect: { _ in }, onCameraChange: { _ in })
        .ignoresSafeArea()
        .task { await model.bootstrap() }
    default:
      WorkbenchView()
    }
  }
}
