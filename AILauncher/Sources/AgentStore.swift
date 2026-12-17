import Foundation
import Combine

/// 参与 AI 列表的持久化（UserDefaults JSON），与设置页的预设/自定义配置共用字段。
@MainActor
final class AgentStore: ObservableObject {
    @Published var agents: [AgentConfig] = []
    @Published var maxAgents: Int = 3
    @Published var maxRounds: Int = 2

    private let agentsKey = "ai.agents"
    private let maxAgentsKey = "ai.maxAgents"
    private let maxRoundsKey = "ai.maxRounds"

    init() {
        load()
    }

    var enabledAgents: [AgentConfig] {
        agents.filter { $0.enabled }
    }

    var controller: AgentConfig? {
        agents.first { $0.enabled && $0.role.isController } ?? enabledAgents.first
    }

    func load() {
        let defaults = UserDefaults.standard
        if let data = defaults.data(forKey: agentsKey),
           let decoded = try? JSONDecoder().decode([AgentConfig].self, from: data),
           !decoded.isEmpty {
            agents = decoded
        } else {
            agents = AgentConfig.seed(from: defaults)
        }
        let storedMax = defaults.integer(forKey: maxAgentsKey)
        maxAgents = storedMax == 0 ? 3 : min(max(storedMax, 1), 8)
        let storedRounds = defaults.integer(forKey: maxRoundsKey)
        maxRounds = storedRounds == 0 ? 2 : min(max(storedRounds, 1), 5)
    }

    func save() {
        let defaults = UserDefaults.standard
        if let data = try? JSONEncoder().encode(agents) {
            defaults.set(data, forKey: agentsKey)
        }
        defaults.set(maxAgents, forKey: maxAgentsKey)
        defaults.set(maxRounds, forKey: maxRoundsKey)
    }

    func addAgent() {
        guard agents.count < 8 else { return }
        let seed = agents.last ?? AgentConfig(
            role: .explainer,
            name: "讲解",
            providerID: ProviderPresets.customID,
            baseURL: AISettings.defaultBaseURL,
            model: AISettings.defaultModel,
            apiKey: ""
        )
        var agent = seed
        agent.id = UUID()
        agent.name = "AI \(agents.count + 1)"
        agents.append(agent)
        save()
    }

    func remove(_ agent: AgentConfig) {
        agents.removeAll { $0.id == agent.id }
        if agents.isEmpty {
            agents = AgentConfig.seed(from: .standard)
        }
        save()
    }

    /// 设置页改了预设/自定义配置后，把新配置套到指定角色。
    func applyPreset(_ preset: ProviderPreset, to agentID: UUID) {
        guard let index = agents.firstIndex(where: { $0.id == agentID }) else { return }
        agents[index].providerID = preset.id
        agents[index].baseURL = preset.baseURL
        agents[index].model = preset.model
        save()
    }
}
