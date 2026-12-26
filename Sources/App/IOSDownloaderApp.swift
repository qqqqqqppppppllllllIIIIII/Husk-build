import SwiftUI

@main
struct IOSDownloaderApp: App {
    @StateObject private var engine = Engine.shared
    @Environment(\.scenePhase) private var scenePhase

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(engine)
                .onAppear { BackgroundKeeper.shared.observe() }
        }
        .onChange(of: scenePhase) { phase in
            switch phase {
            case .active:
                // 后台期间进程被挂起，快照是旧的：回前台立刻拉一次。
                engine.refresh()
                BackgroundKeeper.shared.resume()
            case .background:
                // iOS 不会让我们在后台一直传；这里只能借一小段时间（~30s）把
                // 正在写的分片落盘，然后按暂停处理。
                BackgroundKeeper.shared.backgrounded()
            default:
                break
            }
        }
    }
}
