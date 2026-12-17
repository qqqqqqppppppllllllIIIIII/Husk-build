import Foundation

enum CollabMode: String, CaseIterable, Identifiable, Codable {
    case pipeline
    case roundtable

    var id: String { rawValue }

    var title: String {
        switch self {
        case .pipeline: return "流水线"
        case .roundtable: return "圆桌"
        }
    }

    var detail: String {
        switch self {
        case .pipeline:
            return "主控拆成带编号的子任务 → 对应角色执行 → 另一角色审查，最多两轮"
        case .roundtable:
            return "每个参与 AI 各答一遍 → 主控汇总分歧点与选项 → 由你拍板"
        }
    }
}

enum AgentRole: String, CaseIterable, Codable, Identifiable {
    case planner
    case coder
    case reviewer
    case explainer

    var id: String { rawValue }

    var label: String {
        switch self {
        case .planner: return "主控 planner"
        case .coder: return "执行 coder"
        case .reviewer: return "审查 reviewer"
        case .explainer: return "讲解 explainer"
        }
    }

    var short: String { rawValue }

    var isController: Bool { self == .planner }

    static func parse(_ raw: String?) -> AgentRole {
        guard let raw else { return .coder }
        let value = raw.lowercased()
        if value.contains("plan") || value.contains("主控") { return .planner }
        if value.contains("review") || value.contains("审查") { return .reviewer }
        if value.contains("explain") || value.contains("讲解") { return .explainer }
        return .coder
    }
}

struct AgentConnection: Hashable {
    var baseURL: String
    var model: String
    var apiKey: String
}

/// 一个「参与 AI」：角色 + 连接配置（复用设置页预设或自定义）。
struct AgentConfig: Identifiable, Codable, Hashable {
    var id: UUID = UUID()
    var role: AgentRole
    var name: String
    var providerID: String
    var baseURL: String
    var model: String
    var apiKey: String
    var enabled: Bool = true

    var connection: AgentConnection {
        AgentConnection(baseURL: baseURL, model: model, apiKey: apiKey)
    }

    var displayName: String {
        name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? role.short : name
    }

    var tagText: String { "\(role.short) · \(model)" }

    static func seed(from defaults: UserDefaults) -> [AgentConfig] {
        let baseURL = defaults.string(forKey: AISettings.baseURLKey) ?? AISettings.defaultBaseURL
        let model = defaults.string(forKey: AISettings.modelKey) ?? AISettings.defaultModel
        let apiKey = defaults.string(forKey: AISettings.apiKeyKey) ?? ""
        let provider = defaults.string(forKey: AISettings.providerKey) ?? ProviderPresets.customID

        return [
            AgentConfig(role: .planner, name: "主控", providerID: provider,
                        baseURL: baseURL, model: model, apiKey: apiKey),
            AgentConfig(role: .coder, name: "执行", providerID: provider,
                        baseURL: baseURL, model: model, apiKey: apiKey),
            AgentConfig(role: .reviewer, name: "审查", providerID: provider,
                        baseURL: baseURL, model: model, apiKey: apiKey)
        ]
    }
}

struct PlanStep: Identifiable, Hashable, Codable {
    var id: Int
    var role: AgentRole
    var goal: String
    var input: String
    var output: String
    var result: String = ""
    var review: StepReview?
}

struct StepReview: Hashable, Codable {
    var verdict: String
    var issues: [String]
    var suggestions: [String]

    var passed: Bool { verdict.lowercased() == "pass" }
}

struct Plan: Hashable, Codable {
    var subtasks: [PlanStep]
}

struct Disagreement: Identifiable, Hashable, Codable {
    var id: UUID = UUID()
    var point: String
    var options: [String]
}

/// 圆桌主控汇总：分歧点 + 建议选项（主控不自行裁决）。
struct DecisionBundle: Hashable, Codable {
    var disagreements: [Disagreement]
    var recommendation: String
}

enum TranscriptKind: String, Codable {
    case task
    case question
    case note
    case answer
    case review
    case summary
    case decision
    case error
}

struct TranscriptEntry: Identifiable, Codable {
    let id = UUID()
    var kind: TranscriptKind
    var roleLabel: String
    var agentName: String
    var model: String
    var title: String
    var body: String
    var usage: CallUsage?
    var collapsedByDefault: Bool = true
}
