import Foundation

/// 预设服务商：选中即填充 Base URL 与模型名，之后仍可手改。
/// models 为该服务商官方文档当前列出的模型，仅用于下拉建议；模型名始终可手动编辑。
struct ProviderPreset: Identifiable, Hashable {
    let id: String
    let name: String
    let baseURL: String
    let model: String
    /// false 表示原生协议不是 OpenAI 兼容，不能直连 /chat/completions
    let openAICompatible: Bool
    let note: String
    let models: [String]
}

enum ProviderPresets {
    static let customID = "custom"

    static let all: [ProviderPreset] = [
        ProviderPreset(
            id: "openai",
            name: "OpenAI",
            baseURL: "https://api.openai.com/v1",
            model: "gpt-6.3-astra",
            openAICompatible: true,
            note: "OpenAI 官方 API（platform.openai.com 模型目录，2026-12）",
            models: [
                "gpt-6.3-astra",
                "gpt-6.2-sol",
                "gpt-6.1-terra",
                "gpt-6-luna",
                "gpt-6-cyber",
                "gpt-5.6-cyber"
            ]
        ),
        ProviderPreset(
            id: "chatgpt",
            name: "ChatGPT",
            baseURL: "https://api.openai.com/v1",
            model: "gpt-6.3-astra",
            openAICompatible: true,
            note: "ChatGPT 走同一套 OpenAI API，需 API Key（网页订阅账号不能直连）；模型与 OpenAI 一致",
            models: [
                "gpt-6.3-astra",
                "gpt-6.2-sol",
                "gpt-6.1-terra",
                "gpt-6-luna",
                "gpt-6-cyber",
                "gpt-5.6-cyber"
            ]
        ),
        ProviderPreset(
            id: "glm",
            name: "GLM（智谱）",
            baseURL: "https://open.bigmodel.cn/api/paas/v4",
            model: "glm-5.4",
            openAICompatible: true,
            note: "智谱开放平台，OpenAI 兼容（docs.bigmodel.cn 模型概览 + 定价页，2026-12）",
            models: [
                "glm-5.4",
                "glm-5.3",
                "glm-5.3-flash",
                "glm-5.3-flashx",
                "glm-5.3-flashx-legal",
                "glm-5.2",
                "glm-5.1",
                "glm-5",
                "glm-5-turbo",
                "glm-5v-turbo",
                "glm-4.7",
                "glm-4.7-flash",
                "glm-4.7-flashx",
                "glm-4.6",
                "glm-4.6v",
                "glm-4.6v-flash",
                "glm-4.5v",
                "glm-4.5-air",
                "glm-4-long",
                "glm-4-flash-250414",
                "glm-4-flashx-250414"
            ]
        ),
        ProviderPreset(
            id: "kimi",
            name: "Kimi（月之暗面）",
            baseURL: "https://api.moonshot.cn/v1",
            model: "kimi-k3.1-pro",
            openAICompatible: true,
            note: "Moonshot / Kimi 开放平台，OpenAI 兼容（platform.kimi.com 模型列表，2026-12）；k2.6 及更早模型已对新用户停开",
            models: [
                "kimi-k3.1-pro",
                "kimi-k3.1-pro-highspeed",
                "kimi-k3",
                "kimi-k2.7-code",
                "kimi-k2.7-code-highspeed",
                "kimi-k2.6"
            ]
        ),
        ProviderPreset(
            id: "hunyuan",
            name: "混元（腾讯）",
            baseURL: "https://api.hunyuan.cloud.tencent.com/v1",
            model: "hy4",
            openAICompatible: true,
            note: "腾讯云混元，OpenAI 兼容；新模型已迁至 TokenHub，模型名按 TokenHub 模型列表（2026-12）",
            models: [
                "hy4",
                "hy4-flash",
                "hy4-preview",
                "hy3",
                "hy-mt3-pro",
                "hy-mt3-plus",
                "hy-mt3-lite"
            ]
        ),
        ProviderPreset(
            id: "deepseek",
            name: "DeepSeek",
            baseURL: "https://api.deepseek.com/v1",
            model: "deepseek-v4-pro",
            openAICompatible: true,
            note: "DeepSeek 开放平台，OpenAI 兼容（api-docs.deepseek.com 模型与价格页，2026-12）",
            models: [
                "deepseek-v4-pro",
                "deepseek-flash"
            ]
        ),
        ProviderPreset(
            id: "claude",
            name: "Claude（Anthropic）",
            baseURL: "https://api.anthropic.com/v1",
            model: "claude-sonnet-5",
            openAICompatible: false,
            note: "Claude 原生是 Messages 协议，不是 OpenAI 兼容，无法直连 /chat/completions，需中转 OpenAI 兼容端点（one-api / LiteLLM 等）后把中转地址填到 Base URL",
            models: [
                "claude-sonnet-5",
                "claude-opus-5",
                "claude-fable-5",
                "claude-haiku-4-5"
            ]
        ),
        ProviderPreset(
            id: "dashscope",
            name: "通义千问（DashScope 兼容）",
            baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
            model: "qwen4-max",
            openAICompatible: true,
            note: "阿里云百炼 OpenAI 兼容模式；新域名 https://{WorkspaceId}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1，旧域名仍可用",
            models: [
                "qwen4-max",
                "qwen3.7-plus",
                "qwen3.8-flash",
                "qwen3.5-omni-plus",
                "qwen3.8-omni-flash"
            ]
        ),
        ProviderPreset(
            id: "ark",
            name: "豆包（火山方舟）",
            baseURL: "https://ark.cn-beijing.volces.com/api/v3",
            model: "doubao-seed-2-2-turbo-261215",
            openAICompatible: true,
            note: "火山方舟，OpenAI 兼容；模型 ID 带日期版本，按 docs.volcengine.com 模型列表（2026-12）",
            models: [
                "doubao-seed-2-2-turbo-261215",
                "doubao-seed-2-1-pro-260915",
                "doubao-seed-2-1-pro-260628",
                "doubao-seed-2-1-lite-260915",
                "doubao-seed-2-0-mini-260428",
                "doubao-seed-2-0-pro-260215",
                "doubao-seed-evolving",
                "doubao-seed-character-260628",
                "doubao-seed-translation-250915"
            ]
        ),
        ProviderPreset(
            id: "minimax",
            name: "MiniMax",
            baseURL: "https://api.minimax.cn/v1",
            model: "MiniMax-M4",
            openAICompatible: true,
            note: "MiniMax 开放平台，OpenAI 兼容 base_url 为 https://api.minimax.cn/v1（另有 Anthropic 兼容 /anthropic）",
            models: [
                "MiniMax-M4",
                "MiniMax-M3.1-Flash",
                "MiniMax-M3"
            ]
        ),
        ProviderPreset(
            id: "baichuan",
            name: "百川（Baichuan）",
            baseURL: "https://api.baichuan-ai.com/v1",
            model: "Baichuan4-Turbo",
            openAICompatible: true,
            note: "百川开放平台，OpenAI 兼容（platform.baichuan-ai.com 参数文档模型枚举）",
            models: [
                "Baichuan4-Turbo",
                "Baichuan4",
                "Baichuan4-Air",
                "Baichuan3-Turbo",
                "Baichuan3-Turbo-128k",
                "Baichuan2-Turbo"
            ]
        ),
        ProviderPreset(
            id: "yi",
            name: "零一万物（Yi）",
            baseURL: "https://api.lingyiwanwu.com/v1",
            model: "yi-lightning",
            openAICompatible: true,
            note: "注意：零一万物开放平台已于 2026-09-03 停止 API 服务，此预设仅作留档；模型名沿用停服前公开名称，无法再核实",
            models: [
                "yi-lightning",
                "yi-large",
                "yi-spark"
            ]
        ),
        ProviderPreset(
            id: "stepfun",
            name: "阶跃（StepFun）",
            baseURL: "https://api.stepfun.com/v1",
            model: "step-5",
            openAICompatible: true,
            note: "阶跃星辰开放平台，OpenAI 兼容（platform.stepfun.com 模型列表与定价，2026-12）",
            models: [
                "step-5",
                "step-5-preview",
                "step-3.7-flash"
            ]
        ),
        ProviderPreset(
            id: "gemini",
            name: "Gemini（OpenAI 兼容层）",
            baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
            model: "gemini-4-argon",
            openAICompatible: true,
            note: "Google Gemini API 的 OpenAI 兼容端点，Base URL 必须带结尾斜杠（ai.google.dev 模型页，2026-12）",
            models: [
                "gemini-4-argon",
                "gemini-3.8-flash",
                "gemini-3.6-flash",
                "gemini-3.5-flash-lite",
                "gemini-3.1-pro-preview",
                "gemini-3.1-flash-lite",
                "gemini-2.5-pro",
                "gemini-2.5-flash"
            ]
        ),
        ProviderPreset(
            id: "groq",
            name: "Groq",
            baseURL: "https://api.groq.com/openai/v1",
            model: "openai/gpt-oss-120b",
            openAICompatible: true,
            note: "GroqCloud，OpenAI 兼容（console.groq.com/docs/models，2026-12）",
            models: [
                "openai/gpt-oss-120b",
                "openai/gpt-oss-20b",
                "llama-3.3-70b-versatile",
                "llama-3.1-8b-instant",
                "qwen/qwen3.8-27b",
                "minimaxai/minimax-m2.7",
                "meta-models/muse-spark-open"
            ]
        ),
        ProviderPreset(
            id: "openrouter",
            name: "OpenRouter",
            baseURL: "https://openrouter.ai/api/v1",
            model: "openai/gpt-6.3-astra",
            openAICompatible: true,
            note: "聚合站，几百个模型，这里只收常用系列；完整列表见 openrouter.ai/models，其它模型直接手填 ID",
            models: [
                "openai/gpt-6.3-astra",
                "anthropic/claude-opus-5.5",
                "anthropic/claude-sonnet-5.5",
                "google/gemini-4-argon",
                "google/gemini-3.8-flash",
                "deepseek/deepseek-v4-pro",
                "deepseek/deepseek-v4.1-flash-1214",
                "x-ai/grok-4.7",
                "qwen/qwen4-max",
                "z-ai/glm-5.4",
                "moonshotai/kimi-k3.1-pro",
                "minimax/minimax-m4",
                "meta-llama/llama-4-maverick",
                "mistralai/mistral-5-flash"
            ]
        ),
        ProviderPreset(
            id: "siliconflow",
            name: "SiliconFlow（硅基流动）",
            baseURL: "https://api.siliconflow.cn/v1",
            model: "deepseek-ai/DeepSeek-V4-Pro",
            openAICompatible: true,
            note: "聚合站，只收常用系列；完整列表用 GET /v1/models 或 cloud.siliconflow.cn/models 查，其它模型直接手填 ID",
            models: [
                "deepseek-ai/DeepSeek-V4-Pro",
                "deepseek-ai/DeepSeek-V4.1-Flash",
                "deepseek-ai/DeepSeek-V4-Flash",
                "zai-org/GLM-5.1",
                "moonshotai/Kimi-K2.6",
                "Qwen/Qwen3-8B"
            ]
        )
    ]

    static func preset(id: String?) -> ProviderPreset? {
        guard let id, id != customID else { return nil }
        return all.first { $0.id == id }
    }
}
