import SwiftUI

@main
@MainActor
struct LoomApp: App {
  @StateObject private var model = DocumentModel()

  var body: some Scene {
    WindowGroup {
      WorkbenchView()
        .environmentObject(model)
        .preferredColorScheme(.light)
        .statusBarHidden(true)
    }
  }
}
