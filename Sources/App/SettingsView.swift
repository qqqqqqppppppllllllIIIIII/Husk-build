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

                Section("后台") {
                    Text("iOS 不允许第三方 App 长时间后台下载。App 一进后台，系统在几秒到几十秒内挂起进程，"
                         + "这里的下载会被自动暂停；回到前台后从 .mdm.json 断点续传。")
                        .font(.footnote)
                    Text("要实现真正的后台传输，只能改用系统的 URLSession 后台会话（由系统守护进程代传），"
                         + "路线见仓库里的可行性报告。")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }

                Section("引擎") {
                    LabeledContent("版本", value: Self.version)
                    LabeledContent("上游", value: "mis / mdm-engine @43d8fe2")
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
