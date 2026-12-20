import Foundation

/// DeepSeek 连接配置（OpenAI 兼容 /chat/completions）。
struct DSConnection: Hashable {
    var baseURL: String
    var model: String
    var apiKey: String
    var temperature: Double
    var thinkingEnabled: Bool
    var reasoningEffort: String
}

/// 模型预设：官方模型可切换。
enum DSModels {
    static let pro = "deepseek-v4-pro"
    static let flash = "deepseek-v4-flash"

    static let all: [String] = [pro, flash]
}

enum DSSettings {
    static let baseURLKey = "ds.baseURL"
    static let modelKey = "ds.model"
    static let apiKeyKey = "ds.apiKey"
    static let temperatureKey = "ds.temperature"
    static let thinkingKey = "ds.thinkingEnabled"
    static let reasoningEffortKey = "ds.reasoningEffort"
    static let appearanceKey = "ds.appearance"
    static let providerKey = "ds.provider"

    static let defaultBaseURL = "https://api.deepseek.com"
    static let defaultModel = DSModels.pro
    static let defaultTemperature: Double = 0.3
    static let defaultThinkingEnabled = true
    /// 思考强度默认档位；实际可选项由 /models 的 effort.supported_levels 决定。
    static let defaultReasoningEffort = "high"
    static let defaultAppearance = "system"
    static let defaultProviderID = "deepseek"

    /// 官方 effort 映射表的完整档位全集（/models 拉取失败时兜底展示）。
    static let allEffortLevels = ["minimal", "low", "medium", "high", "xhigh", "max", "ultra"]

    static var providerID: String {
        UserDefaults.standard.string(forKey: providerKey) ?? defaultProviderID
    }

    static var currentProvider: ProviderPreset? {
        ProviderPresets.preset(id: providerID)
    }

    static var baseURL: String {
        (UserDefaults.standard.string(forKey: baseURLKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    }

    static var model: String {
        let raw = (UserDefaults.standard.string(forKey: modelKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        return raw.isEmpty ? defaultModel : raw
    }

    static var apiKey: String {
        (UserDefaults.standard.string(forKey: apiKeyKey) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    }

    static var temperature: Double {
        let raw = UserDefaults.standard.object(forKey: temperatureKey) as? NSNumber
        return raw?.doubleValue ?? defaultTemperature
    }

    static var thinkingEnabled: Bool {
        let defaults = UserDefaults.standard
        guard defaults.object(forKey: thinkingKey) != nil else { return defaultThinkingEnabled }
        return defaults.bool(forKey: thinkingKey)
    }

    static var reasoningEffort: String {
        guard let raw = UserDefaults.standard.string(forKey: reasoningEffortKey)?
                .trimmingCharacters(in: .whitespacesAndNewlines),
              !raw.isEmpty else { return defaultReasoningEffort }
        return raw
    }

    static var connection: DSConnection {
        DSConnection(
            baseURL: baseURL,
            model: model,
            apiKey: apiKey,
            temperature: temperature,
            thinkingEnabled: thinkingEnabled,
            reasoningEffort: reasoningEffort
        )
    }
}
