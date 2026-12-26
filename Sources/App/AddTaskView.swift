import SwiftUI
import UniformTypeIdentifiers

struct AddTaskView: View {
    enum Mode: String, CaseIterable {
        case link = "链接"
        case magnet = "磁力"
        case torrent = "种子文件"
    }

    @EnvironmentObject private var engine: Engine
    @Environment(\.dismiss) private var dismiss

    @State private var mode: Mode = .link
    @State private var link = ""
    @State private var connections = 8
    @State private var isAdding = false
    @State private var picking = false

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Picker("类型", selection: $mode) {
                        ForEach(Mode.allCases, id: \.self) { Text($0.rawValue).tag($0) }
                    }
                    .pickerStyle(.segmented)
                }

                switch mode {
                case .link, .magnet:
                    Section(mode == .link ? "链接" : "磁力链接") {
                        TextField(
                            mode == .link ? "https://example.com/file.zip" : "magnet:?xt=urn:btih:…",
                            text: $link
                        )
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .keyboardType(.URL)
                    }
                case .torrent:
                    Section("种子文件") {
                        Button("选择 .torrent 文件…") { picking = true }
                        Text("文件会先复制进 App 容器再交给引擎（系统给的临时访问权限活不到解析完成）。")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }

                if mode == .link {
                    Section("连接数") {
                        Stepper("\(connections) 条", value: $connections, in: 1...32)
                        Text("只影响一个任务内部的分段并发；任务之间的并发在设置里。")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }

                Section("保存到") {
                    Text(Engine.downloadsDirectory.lastPathComponent + "/")
                        .foregroundStyle(.secondary)
                    Text("HTTP：断点状态（.mdm.json）与分片（.mdm.part）保存在成品旁边。"
                         + "BT：分片图与 DHT 数据在 .torrent/ 里。卸载 App 会一起丢。")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
            }
            .navigationTitle("新建下载")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("取消") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("开始") { add() }
                        .disabled(!canAdd || isAdding)
                }
            }
            .onAppear { connections = engine.defaultConnections }
            .fileImporter(
                isPresented: $picking,
                allowedContentTypes: [UTType(filenameExtension: "torrent") ?? .data],
                allowsMultipleSelection: false
            ) { result in
                switch result {
                case .success(let urls):
                    guard let url = urls.first else { return }
                    submit { await engine.addTorrent(fileURL: url) }
                case .failure(let error):
                    engine.lastError = error.localizedDescription
                }
            }
        }
    }

    private var canAdd: Bool {
        switch mode {
        case .link, .magnet: return !link.isEmpty
        case .torrent: return true
        }
    }

    private func add() {
        switch mode {
        case .link:
            engine.defaultConnections = connections
            submit { await engine.add(urlString: link) }
        case .magnet:
            submit { await engine.addTorrent(magnet: link) }
        case .torrent:
            picking = true
        }
    }

    private func submit(_ work: @escaping () async -> String?) {
        isAdding = true
        Task {
            let error = await work()
            isAdding = false
            if let error {
                engine.lastError = error
            } else {
                dismiss()
            }
        }
    }
}
