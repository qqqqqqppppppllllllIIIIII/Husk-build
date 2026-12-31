import Foundation

/// 接口配置随包分发（Resources/config.json → App 包内的 config.json）。
struct AppConfig: Decodable {
    let baseURL: String
    let apiKey: String
    let model: String

    static let current: AppConfig = load()

    private static func load() -> AppConfig {
        guard let url = Bundle.main.url(forResource: "config", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let config = try? JSONDecoder().decode(AppConfig.self, from: data)
        else {
            return AppConfig(baseURL: "https://api.wylon.cn/v1",
                             apiKey: "",
                             model: "ZhipuAI/GLM-5.4")
        }
        return config
    }
}
