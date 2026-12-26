import SwiftUI

struct SettingsView: View {
    @EnvironmentObject private var engine: Engine
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section("并发") {
                    Stepper("同时下载 \(engine.maxConcurrent) 个任务",
                            value: $engine.maxConcurrent, in: 1...8)
                    Stepper("单任务默认 \(engine.defaultConnections) 条连接",
                            value: $engine.defaultConnections, in: 1...32)
                }

                Section("存储") {
                    LabeledContent("目录", value: "Documents/Downloads")
                    Text("在「文件」App 里可以看到（Info.plist 开了 UIFileSharingEnabled）。")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }

                Section("BitTorrent") {
                    LabeledContent("状态", value: "首次加种子时启动会话")
                    LabeledContent("监听", value: "开启（入站 peer）")
                    LabeledContent("DHT", value: "开启")
                    LabeledContent("UPnP / LSD", value: "关闭（需要组播权限）")
                    Text("监听端口由系统随机分配；首次连接局域网 peer 时 iOS 会问「本地网络」权限。"
                         + "UPnP 与本地发现都是 SSDP 组播，要 Apple 单独批的 multicast entitlement，这里直接关掉。")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }

                Section("后台") {
                    Text("iOS 不允许第三方 App 长时间后台下载。App 一进后台，系统在几秒到几十秒内挂起进程；"
                         + "宽限期内引擎会把 HTTP 断点（.mdm.json）与种子 resume 数据写完，然后把一切暂停。"
                         + "回到前台后点「继续」即续传。")
                        .font(.footnote)
                    Text("要实现真正的后台传输，只能改用系统的 URLSession 后台会话（由系统守护进程代传），"
                         + "BT 没有对应机制。路线见仓库里的可行性报告。")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }

                Section("引擎") {
                    LabeledContent("版本", value: Self.version)
                    LabeledContent("上游", value: "mis @43d8fe2（mdm-engine + mdm-torrent）")
                }
            }
            .navigationTitle("设置")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("完成") { dismiss() }
                }
            }
        }
    }

    private static var version: String {
        guard let c = mdm_engine_version() else { return "?" }
        return String(cString: c)
    }
}
