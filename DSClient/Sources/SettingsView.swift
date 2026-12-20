import SwiftUI
import UIKit

struct SettingsView: View {
    @EnvironmentObject private var chat: ChatStore
    @AppStorage(DSSettings.baseURLKey) private var baseURL: String = DSSettings.defaultBaseURL
    @AppStorage(DSSettings.modelKey) private var model: String = DSSettings.defaultModel
    @AppStorage(DSSettings.apiKeyKey) private var apiKey: String = ""
    @AppStorage(DSSettings.temperatureKey) private var temperature: Double = DSSettings.defaultTemperature
    @AppStorage(DSSettings.thinkingKey) private var thinkingEnabled: Bool = DSSettings.defaultThinkingEnabled
    @AppStorage(DSSettings.reasoningEffortKey) private var reasoningEffort: String = DSSettings.defaultReasoningEffort
    @AppStorage(DSSettings.contextCompressionKey) private var contextCompression: Bool = DSSettings.defaultContextCompression
    @AppStorage(DSSettings.memoryKey) private var memoryEnabled: Bool = DSSettings.defaultMemoryEnabled
    @AppStorage(DSSettings.appearanceKey) private var appearance: String = DSSettings.defaultAppearance

    /// 手动添加记忆的输入。
    @State private var newMemory = ""
    @AppStorage(DSSettings.providerKey) private var providerID: String = DSSettings.defaultProviderID

    /// 从模型本体（GET /models）拉取的思考强度档位。
    @State private var effortLevels: [String] = []
    @State private var effortSource: String = ""
    @State private var isFetchingEfforts = false

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                ScrollView {
                    VStack(spacing: 16) {
                        section(title: "服务商") {
                            providerPicker
                        }

                        section(title: "接口") {
                            field(title: "Base URL", hint: "https://api.deepseek.com", text: $baseURL, keyboard: .URL)
                            Divider().overlay(Color.gray.opacity(0.2))
                            modelField
                            Divider().overlay(Color.gray.opacity(0.2))
                            thinkingField
                            Divider().overlay(Color.gray.opacity(0.2))
                            temperatureField
                        }

                        section(title: "上下文压缩") {
                            compressionField
                        }

                        section(title: "长期记忆") {
                            memoryField
                        }

                        section(title: "鉴权") {
                            VStack(alignment: .leading, spacing: 6) {
                                Text("API Key")
                                    .font(.system(size: 12, weight: .medium, design: .rounded))
                                    .foregroundStyle(.secondary)
                                SecureField("sk-…（DeepSeek 开放平台）", text: $apiKey)
                                    .textInputAutocapitalization(.never)
                                    .autocorrectionDisabled()
                                    .font(.system(size: 15, weight: .regular, design: .rounded))
                                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
                            }
                        }

                        section(title: "外观") {
                            Picker("配色方案", selection: $appearance) {
                                Text("跟随系统").tag("system")
                                Text("浅色").tag("light")
                                Text("深色").tag("dark")
                            }
                            .pickerStyle(.segmented)
                        }

                        section(title: "内置浏览器") {
                            Text("内置 WKWebView 浏览器，可联网访问网站；聊天里的链接也会在浏览器打开。")
                                .font(.system(size: 12, weight: .regular, design: .rounded))
                                .foregroundStyle(.secondary)
                                .fixedSize(horizontal: false, vertical: true)
                        }

                        Text("请求以 Authorization: Bearer <API Key> 非流式发送到 <Base URL>/chat/completions。思考强度选项直接取自模型本体（GET /models 的 effort.supported_levels），随请求以 reasoning_effort 发送；思考过程（reasoning_content）与答案分开显示。注意：思考模式下 temperature 不生效（官方文档）。")
                            .font(.system(size: 12, weight: .regular, design: .rounded))
                            .foregroundStyle(.secondary)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.horizontal, 6)

                        Button {
                            baseURL = DSSettings.defaultBaseURL
                            model = DSSettings.defaultModel
                            apiKey = ""
                            temperature = DSSettings.defaultTemperature
                            thinkingEnabled = DSSettings.defaultThinkingEnabled
                            reasoningEffort = DSSettings.defaultReasoningEffort
                            contextCompression = DSSettings.defaultContextCompression
                            memoryEnabled = DSSettings.defaultMemoryEnabled
                            appearance = DSSettings.defaultAppearance
                            providerID = DSSettings.defaultProviderID
                        } label: {
                            Text("恢复默认")
                                .font(.system(size: 15, weight: .medium, design: .rounded))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 13)
                        }
                        .glassSurface(cornerRadius: 18)
                    }
                    .padding(16)
                }
            }
            .navigationTitle("设置")
            .navigationBarTitleDisplayMode(.inline)
        }
    }

    @ViewBuilder
    private var providerPicker: some View {
        Menu {
            ForEach(ProviderPresets.all) { preset in
                Button {
                    apply(preset)
                } label: {
                    Label(preset.name, systemImage: "bolt.horizontal")
                }
            }
            Divider()
            Button("自定义") {
                providerID = ProviderPresets.customID
            }
        } label: {
            HStack {
                Text(DSSettings.currentProvider?.name ?? "自定义")
                    .font(.system(size: 15, weight: .medium, design: .rounded))
                Spacer()
                Image(systemName: "chevron.up.chevron.down")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(.secondary)
            }
        }

        if let preset = DSSettings.currentProvider {
            Text(preset.note)
                .font(.system(size: 12, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        } else {
            Text("自定义：手动填写 Base URL 与模型名，支持任意 OpenAI 兼容的 /chat/completions 端点。")
                .font(.system(size: 12, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private func apply(_ preset: ProviderPreset) {
        providerID = preset.id
        baseURL = preset.baseURL
        model = preset.model
    }

    private var modelField: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text("模型")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Menu {
                    ForEach(DSModels.all, id: \.self) { item in
                        Button {
                            model = item
                            baseURL = DSSettings.defaultBaseURL
                        } label: {
                            if item == model {
                                Label(item == DSModels.pro ? "\(item) · 深度思考" : "\(item) · 快速",
                                      systemImage: "checkmark")
                            } else {
                                Text(item == DSModels.pro ? "\(item) · 深度思考" : "\(item) · 快速")
                            }
                        }
                    }
                } label: {
                    HStack(spacing: 4) {
                        Text("官方模型")
                        Image(systemName: "chevron.up.chevron.down")
                    }
                    .font(.system(size: 11.5, weight: .medium, design: .rounded))
                    .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                }
            }

            TextField("例如 deepseek-v4-pro", text: $model)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .font(.system(size: 15, weight: .regular, design: .rounded))
                .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
        }
    }

    /// 长期记忆：开关 + 提取状态 + 记忆列表（可删）+ 手动添加 + 清空 + 手动提取。
    private var memoryField: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("记住用户")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Toggle("", isOn: $memoryEnabled)
                    .labelsHidden()
                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
            }

            if memoryEnabled {
                HStack(spacing: 6) {
                    Text(chat.memories.isEmpty
                         ? "尚无记忆，聊天时会自动记住你的偏好和事实"
                         : "已记住 \(chat.memories.count) 条")
                        .font(.system(size: 11.5, weight: .regular, design: .rounded))
                        .foregroundStyle(.secondary)
                    Spacer(minLength: 0)
                    Button {
                        Task { await chat.extractMemoryManually() }
                    } label: {
                        Image(systemName: chat.isExtractingMemory ? "hourglass" : "arrow.triangle.2.circlepath")
                            .font(.system(size: 12, weight: .medium))
                            .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                    }
                    .disabled(chat.isExtractingMemory)
                }

                if !chat.memories.isEmpty {
                    VStack(alignment: .leading, spacing: 8) {
                        ForEach(chat.memories) { item in
                            HStack(alignment: .top, spacing: 8) {
                                Image(systemName: "brain")
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                                    .padding(.top, 2)
                                Text(item.content)
                                    .font(.system(size: 12.5, weight: .regular, design: .rounded))
                                    .foregroundStyle(.primary)
                                    .fixedSize(horizontal: false, vertical: true)
                                Spacer(minLength: 0)
                                Button {
                                    chat.removeMemory(item.id)
                                } label: {
                                    Image(systemName: "xmark.circle.fill")
                                        .font(.system(size: 13))
                                        .foregroundStyle(.secondary)
                                }
                            }
                        }
                    }
                    .padding(10)
                    .background(
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .fill(Color.white.opacity(0.05))
                    )

                    Button(role: .destructive) {
                        chat.clearMemories()
                    } label: {
                        Text("清空全部记忆")
                            .font(.system(size: 11.5, weight: .medium, design: .rounded))
                    }
                }

                HStack(spacing: 8) {
                    TextField("手动添加一条记忆，如：我是一名 iOS 开发者", text: $newMemory)
                        .textFieldStyle(.plain)
                        .font(.system(size: 12.5, weight: .regular, design: .rounded))
                        .disableAutocorrection(true)
                    Button {
                        chat.addMemory(newMemory)
                        newMemory = ""
                    } label: {
                        Image(systemName: "plus.circle.fill")
                            .font(.system(size: 16))
                            .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                    }
                    .disabled(newMemory.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                }
                .padding(10)
                .glassSurface(cornerRadius: 12)

                Text("聊天时自动从对话里提取稳定事实并长期保存，新建会话也生效；每次对话会带上记忆，AI 在相关时自然运用。记忆只存在本机。")
                    .font(.system(size: 10.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    /// 上下文压缩：开关 + 当前会话压缩状态 + 手动压缩。
    private var compressionField: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("自动压缩历史")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Toggle("", isOn: $contextCompression)
                    .labelsHidden()
                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
            }

            let thread = chat.activeThread
            let compressed = thread?.compressedCount ?? 0
            let total = thread?.sortedMessages.count ?? 0
            HStack(spacing: 6) {
                Text(compressed > 0
                     ? "当前会话已压缩 \(compressed) 条历史（共 \(total) 条）"
                     : "当前会话尚未压缩（共 \(total) 条消息）")
                    .font(.system(size: 11.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.secondary)

                Spacer(minLength: 0)

                Button {
                    Task { await chat.compressActiveThread() }
                } label: {
                    Text("立即压缩")
                        .font(.system(size: 11.5, weight: .semibold, design: .rounded))
                        .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                }
                .disabled(chat.compressingThreadID != nil)
            }

            Text("超过 \(DSSettings.compressionTriggerCount) 条未压缩消息时，自动用 flash 模型把较早对话摘要成一段，发送时带上摘要与最近 \(DSSettings.compressionKeepRecent) 条原文。原文始终完整保存在本机，不会丢失。")
                .font(.system(size: 10.5, weight: .regular, design: .rounded))
                .foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    /// 思考强度：开关 + 档位选择（档位直接来自模型本体 /models）。
    private var thinkingField: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("深度思考")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Toggle("", isOn: $thinkingEnabled)
                    .labelsHidden()
                    .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
            }

            if thinkingEnabled {
                HStack(spacing: 8) {
                    Text("思考强度")
                        .font(.system(size: 12, weight: .medium, design: .rounded))
                        .foregroundStyle(.secondary)

                    Spacer(minLength: 0)

                    Menu {
                        ForEach(effortLevels, id: \.self) { level in
                            Button {
                                reasoningEffort = level
                            } label: {
                                if level == reasoningEffort {
                                    Label(effortLabel(level), systemImage: "checkmark")
                                } else {
                                    Text(effortLabel(level))
                                }
                            }
                        }
                    } label: {
                        HStack(spacing: 4) {
                            Text(effortLabel(reasoningEffort))
                            Image(systemName: "chevron.up.chevron.down")
                        }
                        .font(.system(size: 12, weight: .semibold, design: .rounded))
                        .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
                    }

                    Button {
                        Task { await fetchEffortLevels() }
                    } label: {
                        Image(systemName: "arrow.triangle.2.circlepath")
                            .font(.system(size: 12, weight: .medium))
                            .foregroundStyle(.secondary)
                    }
                    .disabled(isFetchingEfforts)
                    .opacity(isFetchingEfforts ? 0.5 : 1)
                }

                Text(effortSource.isEmpty ? "正在读取模型支持的思考强度…" : effortSource)
                    .font(.system(size: 10.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .onAppear { Task { await fetchEffortLevels() } }
        .onChange(of: model) { _, _ in Task { await fetchEffortLevels() } }
        .onChange(of: baseURL) { _, _ in Task { await fetchEffortLevels() } }
        .onChange(of: apiKey) { _, _ in Task { await fetchEffortLevels() } }
    }

    /// 档位显示名：保留模型本体返回值，附官方映射说明。
    private func effortLabel(_ level: String) -> String {
        let mapped: String
        switch level {
        case "minimal", "low": mapped = "low"
        case "medium", "high", "xhigh": mapped = "high"
        case "max", "ultra": mapped = "max"
        default: mapped = level
        }
        return mapped == level ? level.capitalized : "\(level) → \(mapped)"
    }

    /// 从模型本体拉取该模型支持的全部思考强度档位。
    private func fetchEffortLevels() async {
        isFetchingEfforts = true
        defer { isFetchingEfforts = false }

        let models = try? await DeepSeekClient.fetchModels(connection: DSSettings.connection)
        let matched = models?.first { $0.id == model }

        if let levels = matched?.effort?.supported_levels, !levels.isEmpty {
            effortLevels = levels
            let defaultLevel = matched?.effort?.default_level
            effortSource = "来自模型 \(model) 本体：\(levels.joined(separator: " / "))"
            + (defaultLevel.map { " · 默认 \($0)" } ?? "")
            // 若当前选择不在模型支持的档位里，纠正为默认档位或第一个。
            if !levels.contains(reasoningEffort) {
                if let d = defaultLevel, levels.contains(d) {
                    reasoningEffort = d
                } else {
                    reasoningEffort = levels[0]
                }
            }
        } else {
            // 拉取失败兜底：使用官方文档 effort 映射表的全集。
            effortLevels = DSSettings.allEffortLevels
            effortSource = "未能从 /models 读取（检查网络/API Key），显示官方档位全集；请求仍按所选值发送。"
        }
    }

    private var temperatureField: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text("温度")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Text(String(format: "%.2f", temperature))
                    .font(.system(size: 12, weight: .semibold, design: .monospaced))
                    .foregroundStyle(Color(red: 0.55, green: 0.45, blue: 1.0))
            }
            Slider(value: $temperature, in: 0...2, step: 0.05)
                .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
        }
    }

    @ViewBuilder
    private func section<Content: View>(title: String, @ViewBuilder content: () -> Content) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title)
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(.secondary)
                .padding(.horizontal, 4)

            VStack(alignment: .leading, spacing: 12) {
                content()
            }
            .padding(16)
            .frame(maxWidth: .infinity, alignment: .leading)
            .glassSurface(cornerRadius: 22)
        }
    }

    @ViewBuilder
    private func field(title: String, hint: String, text: Binding<String>, keyboard: UIKeyboardType) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title)
                .font(.system(size: 12, weight: .medium, design: .rounded))
                .foregroundStyle(.secondary)

            TextField(hint, text: text)
                .keyboardType(keyboard)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .font(.system(size: 15, weight: .regular, design: .rounded))
                .tint(Color(red: 0.55, green: 0.45, blue: 1.0))
        }
    }
}
