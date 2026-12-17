import SwiftUI

struct AgentEditorRow: View {
    @Binding var agent: AgentConfig
    let onDelete: () -> Void

    private var presetName: String {
        ProviderPresets.preset(id: agent.providerID)?.name ?? "自定义"
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                Picker("", selection: $agent.role) {
                    ForEach(AgentRole.allCases) { role in
                        Text(role.short).tag(role)
                    }
                }
                .pickerStyle(.menu)
                .tint(.white)
                .labelsHidden()

                TextField("名称", text: $agent.name)
                    .textFieldStyle(.plain)
                    .font(.system(size: 13, weight: .medium, design: .rounded))
                    .foregroundStyle(.white)
                    .tint(.white)

                Toggle("", isOn: $agent.enabled)
                    .labelsHidden()
                    .tint(Color(red: 0.45, green: 0.92, blue: 0.62))

                Button(role: .destructive) {
                    onDelete()
                } label: {
                    Image(systemName: "trash")
                        .font(.system(size: 12, weight: .medium))
                        .foregroundStyle(Color(red: 1.0, green: 0.5, blue: 0.5).opacity(0.85))
                }
                .buttonStyle(.plain)
            }

            Menu {
                ForEach(ProviderPresets.all) { preset in
                    Button(preset.name) {
                        agent.providerID = preset.id
                        agent.baseURL = preset.baseURL
                        agent.model = preset.model
                    }
                }
                Divider()
                Button("自定义") {
                    agent.providerID = ProviderPresets.customID
                }
            } label: {
                HStack(spacing: 6) {
                    Text(presetName)
                        .font(.system(size: 12, weight: .medium, design: .rounded))
                        .foregroundStyle(.white.opacity(0.85))
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.up.chevron.down")
                        .font(.system(size: 9, weight: .semibold))
                        .foregroundStyle(.white.opacity(0.4))
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 9, style: .continuous)
                        .fill(Color.white.opacity(0.06))
                )
            }

            field("Base URL", text: $agent.baseURL, secure: false)
            field("模型", text: $agent.model, secure: false)
            field("API Key", text: $agent.apiKey, secure: true)

            if let preset = ProviderPresets.preset(id: agent.providerID), !preset.openAICompatible {
                Text("该预设原生不兼容 OpenAI 协议，需填中转后的 Base URL。")
                    .font(.system(size: 10.5, weight: .regular, design: .rounded))
                    .foregroundStyle(Color(red: 1.0, green: 0.72, blue: 0.35).opacity(0.9))
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(Color.white.opacity(0.05))
        )
    }

    @ViewBuilder
    private func field(_ hint: String, text: Binding<String>, secure: Bool) -> some View {
        Group {
            if secure {
                SecureField(hint, text: text)
            } else {
                TextField(hint, text: text)
            }
        }
        .textFieldStyle(.plain)
        .textInputAutocapitalization(.never)
        .autocorrectionDisabled()
        .font(.system(size: 12.5, weight: .regular, design: .monospaced))
        .foregroundStyle(.white.opacity(0.88))
        .tint(.white)
        .padding(.horizontal, 8)
        .padding(.vertical, 6)
        .background(
            RoundedRectangle(cornerRadius: 9, style: .continuous)
                .fill(Color.black.opacity(0.22))
        )
    }
}
