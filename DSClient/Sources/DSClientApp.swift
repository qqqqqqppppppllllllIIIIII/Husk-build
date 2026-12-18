import SwiftUI

@main
struct DSClientApp: App {
    @StateObject private var chat = ChatStore()
    @StateObject private var terminal = TerminalController()
    @StateObject private var browser = BrowserController()
    @StateObject private var fileStore = FileStore()
    @StateObject private var appState = AppState()

    init() {
        UserDefaults.standard.register(defaults: [
            DSSettings.baseURLKey: DSSettings.defaultBaseURL,
            DSSettings.modelKey: DSSettings.defaultModel,
            DSSettings.temperatureKey: DSSettings.defaultTemperature,
            DSSettings.appearanceKey: DSSettings.defaultAppearance,
            DSSettings.providerKey: DSSettings.defaultProviderID
        ])
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(chat)
                .environmentObject(terminal)
                .environmentObject(browser)
                .environmentObject(fileStore)
                .environmentObject(appState)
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
    @EnvironmentObject private var appState: AppState

    var body: some View {
        TabView(selection: $appState.selectedTab) {
            ChatView()
                .tabItem { Label("聊天", systemImage: "bubble.left.and.bubble.right") }
                .tag(AppTab.chat)

            TerminalView()
                .tabItem { Label("终端", systemImage: "terminal") }
                .tag(AppTab.terminal)

            FilesView()
                .tabItem { Label("文件", systemImage: "folder") }
                .tag(AppTab.files)

            BrowserView()
                .tabItem { Label("浏览器", systemImage: "safari") }
                .tag(AppTab.browser)

            SettingsView()
                .tabItem { Label("设置", systemImage: "gearshape") }
                .tag(AppTab.settings)
        }
        .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
    }
}
