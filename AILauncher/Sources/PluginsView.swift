import SwiftUI

struct PluginsView: View {
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var pluginStore: PluginStore

    @State private var pasteText = ""
    @State private var importURLText = ""
    @State private var editing: PluginRecord?
    @State private var importingURL = false

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                ScrollView {
                    VStack(spacing: 16) {
                        installedSection
                        importSection
                        if let errorText = pluginStore.errorText {
                            Text(errorText)
                                .font(.system(size: 11.5, weight: .regular, design: .rounded))
                                .foregroundStyle(Color(red: 1.0, green: 0.55, blue: 0.55))
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding(10)
                                .background(
                                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                                        .fill(Color(red: 0.42, green: 0.12, blue: 0.14).opacity(0.45))
                                )
                        }
                    }
                    .padding(16)
                }
            }
            .navigationTitle("插件")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("完成") { dismiss() }
                        .foregroundStyle(.white)
                }
            }
        }
        .preferredColorScheme(.dark)
        .sheet(item: $editing) { record in
            PluginSourceEditor(record: record)
        }
    }

    private var installedSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("已安装（\(pluginStore.plugins.count)）")
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(.white.opacity(0.55))

            if pluginStore.plugins.isEmpty {
                Text("还没有插件。粘贴一个 JSON 或 JS 插件源码，或从 URL 导入。")
                    .font(.system(size: 12, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.55))
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassSurface(cornerRadius: 16)
            }

            ForEach(pluginStore.plugins) { record in
                row(record)
            }
        }
    }

    private func row(_ record: PluginRecord) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                Text(record.manifest.name)
                    .font(.system(size: 13.5, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white.opacity(0.92))

                Text(record.manifest.kind.label)
                    .font(.system(size: 9, weight: .semibold, design: .monospaced))
                    .foregroundStyle(.white.opacity(0.72))
                    .padding(.horizontal, 5)
                    .padding(.vertical, 2)
                    .background(Capsule().fill(Color.white.opacity(0.12)))

                Spacer(minLength: 0)

                Toggle("", isOn: Binding(
                    get: { record.enabled },
                    set: { pluginStore.setEnabled(record, enabled: $0) }
                ))
                .labelsHidden()
                .tint(Color(red: 0.45, green: 0.92, blue: 0.62))
            }

            Text(record.manifest.summary)
                .font(.system(size: 11.5, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.6))
                .fixedSize(horizontal: false, vertical: true)

            HStack(spacing: 10) {
                Text("id \(record.id)")
                    .font(.system(size: 9.5, weight: .regular, design: .monospaced))
                    .foregroundStyle(.white.opacity(0.38))

                if !record.manifest.commands.isEmpty {
                    Text("命令 \(record.manifest.commands.count)")
                        .font(.system(size: 9.5, weight: .regular, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.38))
                }

                Spacer(minLength: 0)

                Button("查看/编辑") { editing = record }
                    .font(.system(size: 11, weight: .medium, design: .rounded))
                    .foregroundStyle(.white.opacity(0.8))

                Button(role: .destructive) {
                    pluginStore.delete(record)
                } label: {
                    Image(systemName: "trash")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(Color(red: 1.0, green: 0.5, blue: 0.5).opacity(0.85))
                }
                .buttonStyle(.plain)
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassSurface(cornerRadius: 16)
    }

    private var importSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("粘贴导入")
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(.white.opacity(0.55))

            TextEditor(text: $pasteText)
                .font(.system(size: 11.5, design: .monospaced))
                .foregroundStyle(.white.opacity(0.9))
                .scrollContentBackground(.hidden)
                .frame(height: 150)
                .padding(8)
                .background(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .fill(Color.black.opacity(0.28))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .strokeBorder(Color.white.opacity(0.10), lineWidth: 1)
                )

            Button {
                if pluginStore.importText(pasteText) != nil {
                    pasteText = ""
                }
            } label: {
                Text("校验并导入")
                    .font(.system(size: 13, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 11)
                    .background(
                        RoundedRectangle(cornerRadius: 14, style: .continuous)
                            .fill(Color(red: 0.32, green: 0.30, blue: 0.85).opacity(0.7))
                    )
            }
            .buttonStyle(.plain)
            .disabled(pasteText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)

            Text("从 URL 导入")
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(.white.opacity(0.55))
                .padding(.top, 4)

            HStack(spacing: 8) {
                TextField("https://…/plugin.js", text: $importURLText)
                    .textFieldStyle(.plain)
                    .keyboardType(.URL)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .font(.system(size: 12, weight: .regular, design: .monospaced))
                    .foregroundStyle(.white)
                    .tint(.white)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 9)
                    .background(
                        RoundedRectangle(cornerRadius: 10, style: .continuous)
                            .fill(Color.black.opacity(0.25))
                    )

                Button {
                    importingURL = true
                    Task {
                        let url = importURLText
                        if await pluginStore.importURL(url) != nil {
                            importURLText = ""
                        }
                        importingURL = false
                    }
                } label: {
                    if importingURL {
                        ProgressView().tint(.white).frame(width: 44, height: 36)
                    } else {
                        Text("导入")
                            .font(.system(size: 12.5, weight: .medium, design: .rounded))
                            .foregroundStyle(.white.opacity(0.9))
                            .frame(width: 52, height: 36)
                    }
                }
                .buttonStyle(.plain)
                .glassSurface(cornerRadius: 10)
                .disabled(importingURL || importURLText.trimmingCharacters(in: .whitespaces).isEmpty)
            }

            Text("插件只是源码文件：JSON 声明式或 JavaScript（JavaScriptCore 解释执行）。可用能力：http.request / prompt.fill / storage.get·set / registerCommand，无文件系统与进程权限。")
                .font(.system(size: 10.5, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.42))
                .fixedSize(horizontal: false, vertical: true)
        }
    }
}

struct PluginSourceEditor: View {
    let record: PluginRecord

    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var pluginStore: PluginStore
    @State private var text = ""
    @State private var error: String?

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                VStack(spacing: 10) {
                    TextEditor(text: $text)
                        .font(.system(size: 11.5, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.9))
                        .scrollContentBackground(.hidden)
                        .padding(8)
                        .background(
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(Color.black.opacity(0.30))
                        )

                    if let error {
                        Text(error)
                            .font(.system(size: 11.5, weight: .regular, design: .rounded))
                            .foregroundStyle(Color(red: 1.0, green: 0.55, blue: 0.55))
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                }
                .padding(16)
            }
            .navigationTitle(record.manifest.name)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("取消") { dismiss() }
                        .foregroundStyle(.white.opacity(0.8))
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("保存") {
                        if pluginStore.updateSource(record, source: text) {
                            dismiss()
                        } else {
                            error = pluginStore.errorText
                        }
                    }
                    .foregroundStyle(.white)
                }
            }
        }
        .preferredColorScheme(.dark)
        .onAppear { text = record.source }
    }
}
