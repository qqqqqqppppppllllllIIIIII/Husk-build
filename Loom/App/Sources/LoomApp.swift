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
    case "7":
      Text("Loom").font(.system(size: 14))
        .task {
          NSLog("[T] gcd start")
          DispatchQueue.global().async {
            do {
              try CADKernel.shared.start()
              let session = try ModelingSession()
              let info = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                            originX: 0, originY: 0, originZ: 0)
              NSLog("[T] gcd box id=%llu vol=%f", info.bodyId, info.volume)
            } catch {
              NSLog("[T] gcd error %@", String(describing: error))
            }
          }
        }
    case "6":
      Text("Loom").font(.system(size: 14))
        .task {
          NSLog("[T] direct start")
          do {
            try CADKernel.shared.start()
            let session = try ModelingSession()
            let info = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                          originX: 0, originY: 0, originZ: 0)
            NSLog("[T] direct box id=%llu vol=%f faces=%d", info.bodyId, info.volume, Int(info.faceCount))
          } catch {
            NSLog("[T] direct error %@", String(describing: error))
          }
        }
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
