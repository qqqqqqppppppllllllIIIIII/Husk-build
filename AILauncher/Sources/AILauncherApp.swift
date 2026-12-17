import SwiftUI

@main
struct AILauncherApp: App {
    @StateObject private var chat = ChatStore()
    @StateObject private var agentStore = AgentStore()
    @StateObject private var session = SessionStore()
    @StateObject private var pluginStore = PluginStore()

    init() {
        UserDefaults.standard.register(defaults: [
            AISettings.baseURLKey: AISettings.defaultBaseURL,
            AISettings.modelKey: AISettings.defaultModel
        ])
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(chat)
                .environmentObject(agentStore)
                .environmentObject(session)
                .environmentObject(pluginStore)
                .preferredColorScheme(.dark)
        }
    }
}

struct RootView: View {
    @Environment(\.scenePhase) private var scenePhase

    var body: some View {
        ZStack {
            AuroraBackground()
            ChatView()
        }
        .environment(\.renderTier, RenderTier(isForeground: scenePhase == .active))
    }
}
