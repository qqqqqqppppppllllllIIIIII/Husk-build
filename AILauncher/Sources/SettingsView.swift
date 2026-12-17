import SwiftUI
import UIKit

struct SettingsView: View {
    @Environment(\.dismiss) private var dismiss

    @AppStorage(AISettings.baseURLKey) private var baseURL: String = AISettings.defaultBaseURL
    @AppStorage(AISettings.modelKey) private var model: String = AISettings.defaultModel
    @AppStorage(AISettings.apiKeyKey) private var apiKey: String = ""

    var body: some View {
        NavigationStack {
            ZStack {
                AuroraBackground()

                ScrollView {
                    VStack(spacing: 16) {
                        section(title: "接口") {
                            field(title: "Base URL", hint: "例如 http://192.168.1.8:1234/v1", text: $baseURL, keyboard: .URL)
                            Divider().overlay(Color.white.opacity(0.12))
                            field(title: "模型名", hint: "例如 qwen2.5-7b-instruct", text: $model, keyboard: .default)
                        }

                        section(title: "鉴权") {
                            VStack(alignment: .leading, spacing: 6) {
                                Text("API Key")
                                    .font(.system(size: 12, weight: .medium, design: .rounded))
                                    .foregroundStyle(.white.opacity(0.6))
                                SecureField("可留空（本地服务通常不需要）", text: $apiKey)
                                    .textInputAutocapitalization(.never)
                                    .autocorrectionDisabled()
                                    .font(.system(size: 15, weight: .regular, design: .rounded))
                                    .foregroundStyle(.white)
                                    .tint(.white)
                            }
                        }

                        Text("请求以 Authorization: Bearer <API Key> 发送到 <Base URL>/chat/completions，非流式，带完整多轮上下文。")
                            .font(.system(size: 12, weight: .regular, design: .rounded))
                            .foregroundStyle(.white.opacity(0.5))
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.horizontal, 6)

                        Button {
                            baseURL = AISettings.defaultBaseURL
                            model = AISettings.defaultModel
                            apiKey = ""
                        } label: {
                            Text("恢复默认")
                                .font(.system(size: 15, weight: .medium, design: .rounded))
                                .foregroundStyle(.white.opacity(0.9))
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
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("完成") { dismiss() }
                        .foregroundStyle(.white)
                }
            }
        }
        .preferredColorScheme(.dark)
    }

    @ViewBuilder
    private func section<Content: View>(title: String, @ViewBuilder content: () -> Content) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title)
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(.white.opacity(0.55))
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
                .foregroundStyle(.white.opacity(0.6))

            TextField(hint, text: text)
                .keyboardType(keyboard)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .font(.system(size: 15, weight: .regular, design: .rounded))
                .foregroundStyle(.white)
                .tint(.white)
        }
    }
}
