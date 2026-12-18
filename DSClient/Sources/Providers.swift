import Foundation

/// 服务商预设：选中即填充 Base URL 与默认模型名，之后仍可手改。
/// models 为该服务商常用模型，仅用于下拉建议；模型名始终可手动编辑。
struct ProviderPreset: Identifiable, Hashable {
    let id: String
    let name: String
    let baseURL: String
    let model: String
    let note: String
    let models: [String]
}

enum ProviderPresets {
    static let customID = "custom"

    static let all: [ProviderPreset] = [
        ProviderPreset(
            id: "deepseek",
            name: "DeepSeek",
            baseURL: "https://api.deepseek.com",
            model: "deepseek-v4-pro",
            note: "DeepSeek 官方，OpenAI 兼容，支持 reasoning_content 深度思考。",
            models: ["deepseek-v4-pro", "deepseek-v4-flash"]
        ),
        ProviderPreset(
            id: "openai",
            name: "OpenAI",
            baseURL: "https://api.openai.com/v1",
            model: "gpt-6.3-astra",
            note: "OpenAI 官方 API（platform.openai.com 模型目录）。",
            models: ["gpt-6.3-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna", "gpt-6-cyber", "gpt-5.6-cyber"]
        ),
        ProviderPreset(
            id: "gemini",
            name: "Gemini（Google）",
            baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
            model: "gemini-4-argon",
            note: "Google Gemini 的 OpenAI 兼容端点，Base URL 必须带结尾斜杠。",
            models: ["gemini-4-argon", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-2.5-pro", "gemini-2.5-flash"]
        ),
        ProviderPreset(
            id: "glm",
            name: "GLM（智谱）",
            baseURL: "https://open.bigmodel.cn/api/paas/v4",
            model: "glm-5.4",
            note: "智谱开放平台，OpenAI 兼容。",
            models: ["glm-5.4", "glm-5.3", "glm-5.3-flash", "glm-4.7", "glm-4.7-flash", "glm-4.6"]
        ),
        ProviderPreset(
            id: "kimi",
            name: "Kimi（月之暗面）",
            baseURL: "https://api.moonshot.cn/v1",
            model: "kimi-k3.1-pro",
            note: "Moonshot / Kimi 开放平台，OpenAI 兼容。",
            models: ["kimi-k3.1-pro", "kimi-k3", "kimi-k2.7-code", "kimi-k2.6"]
        ),
        ProviderPreset(
            id: "qwen",
            name: "通义千问（DashScope）",
            baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
            model: "qwen4-max",
            note: "阿里云百炼 OpenAI 兼容模式。",
            models: ["qwen4-max", "qwen3.7-plus", "qwen3.8-flash", "qwen3.5-omni-plus"]
        ),
        ProviderPreset(
            id: "doubao",
            name: "豆包（火山方舟）",
            baseURL: "https://ark.cn-beijing.volces.com/api/v3",
            model: "doubao-seed-2-2-turbo-261215",
            note: "火山方舟，OpenAI 兼容；模型 ID 带日期版本。",
            models: [
                "doubao-seed-2-2-turbo-261215",
                "doubao-seed-2-1-pro-260915",
                "doubao-seed-2-1-lite-260915",
                "doubao-seed-2-0-mini-260428"
            ]
        ),
        ProviderPreset(
            id: "groq",
            name: "Groq",
            baseURL: "https://api.groq.com/openai/v1",
            model: "openai/gpt-oss-120b",
            note: "GroqCloud，OpenAI 兼容，主打低延迟。",
            models: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant"]
        ),
        ProviderPreset(
            id: "openrouter",
            name: "OpenRouter",
            baseURL: "https://openrouter.ai/api/v1",
            model: "openai/gpt-6.3-astra",
            note: "聚合站，几百个模型；其它模型直接手填 ID。",
            models: [
                "openai/gpt-6.3-astra",
                "anthropic/claude-sonnet-5.5",
                "google/gemini-4-argon",
                "deepseek/deepseek-v4-pro",
                "qwen/qwen4-max",
                "meta-llama/llama-4-maverick"
            ]
        ),
        ProviderPreset(
            id: "siliconflow",
            name: "SiliconFlow（硅基流动）",
            baseURL: "https://api.siliconflow.cn/v1",
            model: "deepseek-ai/DeepSeek-V4-Pro",
            note: "聚合站，OpenAI 兼容，模型 ID 带前缀。",
            models: [
                "deepseek-ai/DeepSeek-V4-Pro",
                "deepseek-ai/DeepSeek-V4.1-Flash",
                "zai-org/GLM-5.1",
                "moonshotai/Kimi-K2.6",
                "Qwen/Qwen3-8B"
            ]
        ),
        ProviderPreset(
            id: "minimax",
            name: "MiniMax",
            baseURL: "https://api.minimax.cn/v1",
            model: "MiniMax-M4",
            note: "MiniMax 开放平台，OpenAI 兼容。",
            models: ["MiniMax-M4", "MiniMax-M3.1-Flash", "MiniMax-M3"]
        ),
        ProviderPreset(
            id: "claude",
            name: "Claude（Anthropic）",
            baseURL: "https://api.anthropic.com/v1",
            model: "claude-sonnet-5",
            note: "⚠️ 原生是 Messages 协议，不是 OpenAI 兼容；需经 one-api / LiteLLM 等中转后把中转地址填到 Base URL。",
            models: ["claude-sonnet-5", "claude-opus-5", "claude-haiku-4-5"]
        )
    ]

    static func preset(id: String?) -> ProviderPreset? {
        guard let id, id != customID else { return nil }
        return all.first { $0.id == id }
    }

    /// 所有品牌的模型合集（去重），供模型下拉直接选择。
    static var allModels: [String] {
        var seen = Set<String>()
        var result: [String] = []
        for preset in all {
            for model in preset.models where seen.insert(model).inserted {
                result.append(model)
            }
        }
        return result
    }

    /// 根据模型名反查所属服务商的 Base URL，选择模型时自动带上正确端点。
    static func baseURL(forModel model: String) -> String? {
        for preset in all where preset.models.contains(model) {
            return preset.baseURL
        }
        return nil
    }
}
