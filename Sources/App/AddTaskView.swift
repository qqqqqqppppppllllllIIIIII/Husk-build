import SwiftUI

struct AddTaskView: View {
    @EnvironmentObject private var engine: Engine
    @Environment(\.dismiss) private var dismiss

    @State private var link = ""
    @State private var connections = 8
    @State private var isAdding = false

    var body: some View {
        NavigationStack {
            Form {
                Section("链接") {
                    TextField("https://example.com/file.zip", text: $link)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .keyboardType(.URL)
                }

                Section("连接数") {
                    Stepper("\(connections) 条", value: $connections, in: 1...32)
                    Text("只影响一个任务内部的分段并发；任务之间的并发在设置里。")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }

                Section("保存到") {
                    Text(Engine.downloadsDirectory.lastPathComponent + "/")
                        .foregroundStyle(.secondary)
                    Text("断点状态（.mdm.json）与分片（.mdm.part）保存在成品旁边，卸载 App 会一起丢。")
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
                        .disabled(link.isEmpty || isAdding)
                }
            }
            .onAppear { connections = engine.defaultConnections }
        }
    }

    private func add() {
        isAdding = true
        let text = link
        engine.defaultConnections = connections
        Task {
            let error = await engine.add(urlString: text)
            isAdding = false
            if let error {
                engine.lastError = error
            } else {
                dismiss()
            }
        }
    }
}
