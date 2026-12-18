import Foundation
import Combine

enum AppTab: Hashable {
    case chat
    case terminal
    case files
    case browser
    case settings
}

/// 全局导航状态：记录当前选中的 Tab，供跨界面调用（例如“在浏览器中打开”跳转）。
@MainActor
final class AppState: ObservableObject {
    @Published var selectedTab: AppTab = .chat
}
