import SwiftUI
import UIKit

struct SettingsView: View {
    @AppStorage(DSSettings.baseURLKey) private var baseURL: String = DSSettings.defaultBaseURL
    @AppStorage(DSSettings.modelKey) private var model: String = DSSettings.defaultModel
    @AppStorage(DSSettings.apiKeyKey) private var apiKey: String = ""
    @AppStorage(DSSettings.appearanceKey) private var appearance: String = DSSettings.defaultAppearance
    @AppStorage(DSSettings.providerKey) private var providerID: String = DSSettings.defaultProviderID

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

                        Text("请求以 Authorization: Bearer <API Key> 发送到 <Base URL>/chat/completions，支持流式与深度思考（reasoning_content）。")
                            .font(.system(size: 12, weight: .regular, design: .rounded))
                            .foregroundStyle(.secondary)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.horizontal, 6)

                        Button {
                            baseURL = DSSettings.defaultBaseURL
                            model = DSSettings.defaultModel
                            apiKey = ""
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
                    ForEach(ProviderPresets.allModels, id: \.self) { item in
                        Button {
                            model = item
                            if let base = ProviderPresets.baseURL(forModel: item) {
                                baseURL = base
                            }
                        } label: {
                            if item == model { Label(item, systemImage: "checkmark") } else { Text(item) }
                        }
                    }
                } label: {
                    HStack(spacing: 4) {
                        Text("全部模型")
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
