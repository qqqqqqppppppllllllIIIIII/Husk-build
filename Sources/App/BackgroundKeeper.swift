import Foundation
import UIKit

/// iOS 的后台限制不是配置能绕过的：进程一进后台就被挂起，
/// 只有「系统自己驱动」的 URLSession 后台会话能继续传。
/// mis 的引擎用的是自己的 TCP/TLS/UDP（reqwest/hyper + librqbit），因此后台只能：
///   1. 申请一个 beginBackgroundTask 的宽限期（现实里 ~30s，系统说了算），
///      用这段时间把已收到的分片写完、把 .mdm.json 与种子 resume 数据落盘；
///   2. 宽限期到点前，主动把所有下载暂停。
///
/// 分工：**时间预算与生命周期在 Swift**（UIApplication/scenePhase 只有这里有），
/// **「停手并把状态写完」的语义在 Rust**（只有 driver 能 cancel Download、pause 会话，
/// 也只有它知道什么时候写完）。所以这里只做一件事：把宽限期的时间预算交给
/// `mdm_engine_prepare_background`，它自己 cancel + pause + 等到落盘或超时。
@MainActor
final class BackgroundKeeper {
    static let shared = BackgroundKeeper()

    /// 留给引擎写完状态的预算：宽限期实际 ~30s，这里保守取 20s。
    private let flushBudget: Int32 = 20_000

    private var token: UIBackgroundTaskIdentifier = .invalid
    private var notification: NSObjectProtocol?

    func observe() {
        guard notification == nil else { return }
        notification = NotificationCenter.default.addObserver(
            forName: UIApplication.didEnterBackgroundNotification,
            object: nil,
            queue: .main
        ) { _ in
            Task { @MainActor in BackgroundKeeper.shared.backgrounded() }
        }
    }

    func backgrounded() {
        guard token == .invalid else { return }
        token = UIApplication.shared.beginBackgroundTask(withName: "mdm.flush") { [weak self] in
            // 系统说时间到了：还没写完也只能收手（断点文件是原子替换的，不会写坏）。
            Task { @MainActor in self?.endTask() }
        }
        Task { @MainActor in
            let pending = await Engine.shared.prepareBackground(timeoutMs: self.flushBudget)
            if pending > 0 {
                NSLog("mdm: 进后台时还有 %d 个任务没停稳", pending)
            }
            self.endTask()
        }
    }

    /// 回前台：不需要恢复动作——任务在快照里还是 paused，
    /// 用户点「继续」时引擎按 .mdm.json / 分片图续传。
    func resume() {
        endTask()
    }

    private func endTask() {
        guard token != .invalid else { return }
        UIApplication.shared.endBackgroundTask(token)
        token = .invalid
    }
}
