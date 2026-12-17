import Foundation

/// 预设服务商：选中即填充 Base URL 与模型名，之后仍可手改。
struct ProviderPreset: Identifiable, Hashable {
    let id: String
    let name: String
    let baseURL: String
    let model: String
    /// false 表示原生协议不是 OpenAI 兼容，不能直连 /chat/completions
    let openAICompatible: Bool
    let note: String
}

enum ProviderPresets {
    static let customID = "custom"

    static let all: [ProviderPreset] = [
        ProviderPreset(
            id: "openai",
            name: "Codex / OpenAI",
            baseURL: "https://api.openai.com/v1",
            model: "gpt-4.1",
            openAICompatible: true,
            note: "OpenAI 官方 OpenAI 兼容端点"
        ),
        ProviderPreset(
            id: "chatgpt",
            name: "ChatGPT",
            baseURL: "https://api.openai.com/v1",
            model: "gpt-4o",
            openAICompatible: true,
            note: "ChatGPT 走同一套 OpenAI API，需 API Key（网页订阅账号不能直连）"
        ),
        ProviderPreset(
            id: "glm",
            name: "GLM（智谱）",
            baseURL: "https://open.bigmodel.cn/api/paas/v4",
            model: "glm-4-plus",
            openAICompatible: true,
            note: "智谱开放平台，OpenAI 兼容"
        ),
        ProviderPreset(
            id: "kimi",
            name: "Kimi（月之暗面）",
            baseURL: "https://api.moonshot.cn/v1",
            model: "moonshot-v1-8k",
            openAICompatible: true,
            note: "Moonshot 开放平台，OpenAI 兼容"
        ),
        ProviderPreset(
            id: "hunyuan",
            name: "混元（腾讯）",
            baseURL: "https://api.hunyuan.cloud.tencent.com/v1",
            model: "hunyuan-turbos-latest",
            openAICompatible: true,
            note: "腾讯云混元，OpenAI 兼容"
        ),
        ProviderPreset(
            id: "deepseek",
            name: "DeepSeek",
            baseURL: "https://api.deepseek.com/v1",
            model: "deepseek-chat",
            openAICompatible: true,
            note: "DeepSeek 开放平台，OpenAI 兼容"
        ),
        ProviderPreset(
            id: "claude",
            name: "Claude（Anthropic）",
            baseURL: "https://api.anthropic.com/v1",
            model: "claude-sonnet-4-5",
            openAICompatible: false,
            note: "Claude 原生是 Messages 协议，不是 OpenAI 兼容，无法直连 /chat/completions，需中转 OpenAI 兼容端点（one-api / LiteLLM 等）后把中转地址填到 Base URL"
        )
    ]

    static func preset(id: String?) -> ProviderPreset? {
        guard let id, id != customID else { return nil }
        return all.first { $0.id == id }
    }
}
