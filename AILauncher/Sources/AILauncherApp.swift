import SwiftUI

@main
struct AILauncherApp: App {
    @StateObject private var store = ChatStore()

    init() {
        UserDefaults.standard.register(defaults: [
            AISettings.baseURLKey: AISettings.defaultBaseURL,
            AISettings.modelKey: AISettings.defaultModel
        ])
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(store)
                .preferredColorScheme(.dark)
        }
    }
}

struct RootView: View {
    var body: some View {
        ZStack {
            AuroraBackground()
            ChatView()
        }
    }
}
