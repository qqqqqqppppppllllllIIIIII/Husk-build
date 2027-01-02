import SwiftUI

@MainActor
final class AppSettings: ObservableObject {
  @Published var onboarded: Bool {
    didSet { UserDefaults.standard.set(onboarded, forKey: "onboarded") }
  }
  @Published var analytics: Bool {
    didSet { UserDefaults.standard.set(analytics, forKey: "analytics") }
  }
  @Published var phoneControl: Bool {
    didSet { UserDefaults.standard.set(phoneControl, forKey: "phoneControl") }
  }
  @Published var defaultAgent: String {
    didSet { UserDefaults.standard.set(defaultAgent, forKey: "defaultAgent") }
  }

  init() {
    let defaults = UserDefaults.standard
    onboarded = defaults.bool(forKey: "onboarded")
    analytics = defaults.object(forKey: "analytics") as? Bool ?? true
    phoneControl = defaults.bool(forKey: "phoneControl")
    defaultAgent = defaults.string(forKey: "defaultAgent") ?? "follow"
  }
}

@main
struct DSHNativeApp: App {
  @StateObject private var settings = AppSettings()
  @StateObject private var installer = AgentInstaller.shared
  @StateObject private var pairing = PairingStore.shared

  var body: some Scene {
    WindowGroup {
      RootView()
        .environmentObject(settings)
        .environmentObject(installer)
        .environmentObject(pairing)
        .tint(Palette.accent)
    }
  }
}

struct RootView: View {
  @EnvironmentObject private var settings: AppSettings

  var body: some View {
    Group {
      if settings.onboarded {
        HomeView()
      } else {
        OnboardingView()
      }
    }
  }
}
