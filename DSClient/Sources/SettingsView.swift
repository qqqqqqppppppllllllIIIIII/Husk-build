import SwiftUI
import UIKit

struct SettingsView: View {
    @AppStorage(DSSettings.baseURLKey) private var baseURL: String = DSSettings.defaultBaseURL
    @AppStorage(DSSettings.modelKey) private var model: String = DSSettings.defaultModel
    @AppStorage(DSSettings.apiKeyKey) private var apiKey: String = ""
    @AppStorage(DSSettings.appearanceKey) private var appearance: String = DSSettings.defaultAppearance

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                ScrollView {
                    VStack(spacing: 16) {
                        section(title: "DeepSeek 接口") {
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

                        section(title: "本地终端") {
                            Text("内置 v86（copy/v86，MIT）+ TinyCore Linux 镜像，完全离线可跑。联网走 wss://relay.widgetry.org/ 中继。")
                                .font(.system(size: 12, weight: .regular, design: .rounded))
                                .foregroundStyle(.secondary)
                                .fixedSize(horizontal: false, vertical: true)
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

    private var modelField: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text("模型")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.secondary)
                Spacer(minLength: 0)
                Menu {
                    ForEach(DSModels.all, id: \.self) { item in
                        Button { model = item } label: {
                            if item == model { Label(item, systemImage: "checkmark") } else { Text(item) }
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
