import SwiftUI

@main
struct DSClientApp: App {
    @StateObject private var chat = ChatStore()
    @StateObject private var terminal = TerminalController()

    init() {
        UserDefaults.standard.register(defaults: [
            DSSettings.baseURLKey: DSSettings.defaultBaseURL,
            DSSettings.modelKey: DSSettings.defaultModel,
            DSSettings.appearanceKey: DSSettings.defaultAppearance
        ])
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(chat)
                .environmentObject(terminal)
        }
    }
}

struct RootView: View {
    @Environment(\.scenePhase) private var scenePhase
    @EnvironmentObject private var terminal: TerminalController
    @AppStorage(DSSettings.appearanceKey) private var appearance: String = DSSettings.defaultAppearance

    var body: some View {
        ZStack {
            AuroraBackground()
            MainTabs()
        }
        .environment(\.renderTier, RenderTier(isForeground: scenePhase == .active))
        .preferredColorScheme(preferredScheme)
        .onChange(of: scenePhase) { _, phase in
            // 前台强渲染、后台弱渲染：直接驱动 v86 的 run/stop。
            terminal.setForeground(phase == .active)
        }
    }

    private var preferredScheme: ColorScheme? {
        switch appearance {
        case "light": return .light
        case "dark": return .dark
        default: return nil
        }
    }
}

struct MainTabs: View {
    var body: some View {
        TabView {
            ChatView()
                .tabItem { Label("聊天", systemImage: "bubble.left.and.bubble.right") }

            TerminalView()
                .tabItem { Label("终端", systemImage: "terminal") }

            SettingsView()
                .tabItem { Label("设置", systemImage: "gearshape") }
        }
        .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
    }
}
