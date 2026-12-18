import SwiftUI
import UniformTypeIdentifiers

struct FilesView: View {
    @EnvironmentObject private var fileStore: FileStore
    @EnvironmentObject private var chat: ChatStore
    @EnvironmentObject private var appState: AppState

    @State private var showImporter = false
    @State private var toast: String?

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                if fileStore.files.isEmpty {
                    emptyState
                } else {
                    fileList
                }
            }
            .navigationTitle("文件")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        showImporter = true
                    } label: {
                        Label("导入", systemImage: "plus")
                    }
                }
            }
        }
        .fileImporter(
            isPresented: $showImporter,
            allowedContentTypes: [.item],
            allowsMultipleSelection: true
        ) { result in
            switch result {
            case .success(let urls):
                fileStore.importFiles(urls)
            case .failure(let error):
                toast = "导入失败：\(error.localizedDescription)"
            }
        }
        .overlay(alignment: .bottom) {
            if let toast {
                Text(toast)
                    .font(.system(size: 13, weight: .medium, design: .rounded))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 8)
                    .background(Capsule().fill(Color.black.opacity(0.7)))
                    .padding(.bottom, 24)
            }
        }
    }

    private var emptyState: some View {
        VStack(spacing: 14) {
            Image(systemName: "folder.badge.plus")
                .font(.system(size: 46, weight: .regular))
                .foregroundStyle(.secondary)
            Text("还没有文件")
                .font(.system(size: 16, weight: .semibold, design: .rounded))
            Text("点右上角「导入」添加文件，可发送给 AI 或复制进本地终端。")
                .font(.system(size: 13, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
                .padding(.horizontal, 40)
        }
    }

    private var fileList: some View {
        List {
            ForEach(fileStore.files) { file in
                VStack(alignment: .leading, spacing: 4) {
                    HStack {
                        Image(systemName: "doc")
                            .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                        Text(file.name)
                            .font(.system(size: 15, weight: .medium, design: .rounded))
                            .lineLimit(1)
                        Spacer()
                        Text(file.sizeText)
                            .font(.system(size: 11, weight: .regular, design: .rounded))
                            .foregroundStyle(.secondary)
                    }

                    HStack(spacing: 10) {
                        actionButton("发给 AI", icon: "paperplane") {
                            sendToAI(file)
                        }
                        actionButton("删除", icon: "trash", destructive: true) {
                            fileStore.delete(file)
                        }
                    }
                    .padding(.top, 4)
                }
                .padding(.vertical, 4)
            }
        }
        .listStyle(.insetGrouped)
        .scrollContentBackground(.hidden)
    }

    private func actionButton(_ title: String, icon: String,
                              destructive: Bool = false,
                              action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Label(title, systemImage: icon)
                .font(.system(size: 12, weight: .medium, design: .rounded))
                .foregroundStyle(destructive ? Color.red : Color(red: 0.55, green: 0.45, blue: 1.0))
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(Capsule().fill(Color.white.opacity(0.08)))
        }
        .buttonStyle(.plain)
    }

    private func sendToAI(_ file: FileStore.ImportedFile) {
        if let text = fileStore.readText(for: file) {
            let message = "【文件：\(file.name)】\n\n\(text)"
            Task { await chat.send(message) }
        } else {
            let message = "【文件：\(file.name)】（\(file.sizeText)，二进制或过大，无法作为文本读取）"
            Task { await chat.send(message) }
        }
        appState.selectedTab = .chat
        showToast("已发送给 AI")
    }

    private func showToast(_ text: String) {
        withAnimation(.easeOut(duration: 0.15)) { toast = text }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
            withAnimation(.easeIn(duration: 0.2)) { toast = nil }
        }
    }
}
