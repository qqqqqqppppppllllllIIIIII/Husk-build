import Foundation

/// DeepSeek 连接配置（OpenAI 兼容 /chat/completions）。
struct DSConnection: Hashable {
    var baseURL: String
    var model: String
    var apiKey: String
    var temperature: Double

    /// 深度思考开关：pro 模型开启 thinking，flash 为快速模式默认关闭。
    var thinkingEnabled: Bool { model == DSModels.pro }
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
    static let appearanceKey = "ds.appearance"
    static let providerKey = "ds.provider"

    static let defaultBaseURL = "https://api.deepseek.com"
    static let defaultModel = DSModels.pro
    static let defaultTemperature: Double = 0.3
    static let defaultAppearance = "system"
    static let defaultProviderID = "deepseek"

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

    static var connection: DSConnection {
        DSConnection(baseURL: baseURL, model: model, apiKey: apiKey, temperature: temperature)
    }
}
