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

  /// LOOM_SMOKE 用于在 CI 里分层探测渲染栈：1 纯文字 / 2 仅画布 / 空 完整界面
  @ViewBuilder private var root: some View {
    switch ProcessInfo.processInfo.environment["LOOM_SMOKE"] {
    case "1":
      Text("Loom").font(.system(size: 14))
    case "2":
      CanvasHost(meshes: [:], materials: [:], selection: nil,
                 camera: CameraState(), environment: EnvironmentState(),
                 onSelect: { _ in }, onCameraChange: { _ in })
        .ignoresSafeArea()
    default:
      WorkbenchView()
    }
  }
}
