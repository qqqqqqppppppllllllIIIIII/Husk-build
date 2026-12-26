import SwiftUI

struct ContentView: View {
    @EnvironmentObject private var engine: Engine
    @State private var showingAdd = false
    @State private var showingSettings = false

    var body: some View {
        NavigationStack {
            Group {
                if engine.items.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "arrow.down.circle")
                            .font(.system(size: 44, weight: .light))
                            .foregroundStyle(.secondary)
                        Text("还没有下载").font(.headline)
                        Text("点右上角 + 粘贴一个 http/https 链接")
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else {
                    List {
                        ForEach(engine.items) { item in
                            TaskRow(item: item)
                                .swipeActions(edge: .trailing, allowsFullSwipe: false) {
                                    Button(role: .destructive) {
                                        engine.remove(item, deleteFiles: true)
                                    } label: {
                                        Label("删除", systemImage: "trash")
                                    }
                                    if item.status == .running {
                                        Button {
                                            engine.pause(item.id)
                                        } label: {
                                            Label("暂停", systemImage: "pause.fill")
                                        }
                                        .tint(.orange)
                                    }
                                }
                                .swipeActions(edge: .leading) {
                                    if item.status == .paused || item.status == .failed || item.status == .cancelled {
                                        Button {
                                            engine.resume(item.id)
                                        } label: {
                                            Label("继续", systemImage: "play.fill")
                                        }
                                        .tint(.green)
                                    }
                                }
                        }
                    }
                    .listStyle(.plain)
                }
            }
            .navigationTitle("下载")
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button {
                        showingSettings = true
                    } label: {
                        Image(systemName: "gearshape")
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button {
                        showingAdd = true
                    } label: {
                        Image(systemName: "plus")
                    }
                }
            }
            .sheet(isPresented: $showingAdd) {
                AddTaskView()
                    .environmentObject(engine)
            }
            .sheet(isPresented: $showingSettings) {
                SettingsView()
                    .environmentObject(engine)
            }
            .alert("出错了", isPresented: Binding(
                get: { engine.lastError != nil },
                set: { if !$0 { engine.lastError = nil } }
            )) {
                Button("好", role: .cancel) { engine.lastError = nil }
            } message: {
                Text(engine.lastError ?? "")
            }
        }
    }
}

struct TaskRow: View {
    let item: DownloadItem

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(item.name)
                .font(.subheadline.weight(.medium))
                .lineLimit(1)

            if item.status == .done {
                HStack(spacing: 6) {
                    Image(systemName: "checkmark.circle.fill").foregroundStyle(.green)
                    Text(byteText(item.size ?? item.downloaded))
                    Spacer()
                    Text("已完成").foregroundStyle(.secondary)
                }
                .font(.caption)
            } else {
                ProgressView(value: item.size == nil ? 0 : item.progress)
                    .progressViewStyle(.linear)
                HStack(spacing: 8) {
                    Text(statusText)
                    if item.speed > 0 {
                        Text("· \(byteText(item.speed))/s")
                    }
                    if item.isTorrent {
                        if item.open > 0 {
                            Text("· \(item.open) peer")
                        } else if item.peers > 0 {
                            Text("· 见过 \(item.peers)")
                        }
                    } else if item.open > 0 {
                        Text("· \(item.open) 连接")
                    }
                    Spacer()
                    if let size = item.size {
                        Text("\(byteText(item.downloaded)) / \(byteText(size))")
                    } else {
                        Text(byteText(item.downloaded))
                    }
                }
                .font(.caption2)
                .foregroundStyle(.secondary)
                .lineLimit(1)
            }

            if let error = item.error, item.status == .failed {
                Text(error)
                    .font(.caption2)
                    .foregroundStyle(.red)
                    .lineLimit(2)
            }
        }
        .padding(.vertical, 4)
    }

    private var statusText: String {
        switch item.status {
        case .queued: return "排队中"
        case .running: return item.isTorrent ? "下载中（BT）" : "下载中"
        case .fetching: return "解析元数据"
        case .paused: return "已暂停"
        case .done: return "已完成"
        case .failed: return "失败"
        case .cancelled: return "已取消"
        }
    }

    private func byteText(_ bytes: Int64) -> String {
        ByteCountFormatter.string(fromByteCount: bytes, countStyle: .file)
    }
}
