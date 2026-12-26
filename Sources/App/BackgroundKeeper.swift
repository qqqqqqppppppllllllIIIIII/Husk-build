import Foundation
import UIKit

/// iOS 的后台限制不是配置能绕过的：进程一进后台就被挂起，
/// 只有「系统自己驱动」的 URLSession 后台会话能继续传。
/// mis 的引擎用的是自己的 TCP/TLS（reqwest/hyper），因此后台只能：
///   1. 申请一个 beginBackgroundTask 的宽限期（现实里 ~30s，系统说了算），
///      用这段时间把已收到的分片写完、把 .mdm.json 落盘；
///   2. 宽限期到点前，主动把所有下载暂停。
/// 这不是"能后台下载"的实现，是"不把断点弄坏"的实现。
@MainActor
final class BackgroundKeeper {
    static let shared = BackgroundKeeper()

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
            Task { @MainActor in self?.pauseAll() }
        }
        // 提前一点收手：留给引擎写断点状态的时间。
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 25 * 1_000_000_000)
            self.pauseAll()
        }
    }

    func resume() {
        endTask()
    }

    private func pauseAll() {
        for item in Engine.shared.items where item.status.isActive {
            Engine.shared.pause(item.id)
        }
        endTask()
    }

    private func endTask() {
        guard token != .invalid else { return }
        UIApplication.shared.endBackgroundTask(token)
        token = .invalid
    }
}
