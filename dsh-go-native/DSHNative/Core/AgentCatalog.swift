// The agent rows the App shows, mirroring the bridge's installation table
// (runtime/bridge/dsh-go-bridge/lib/agents/agent-install.js). Each row names the
// npm packages the desktop bridge would install, so this App can fetch the very
// same tarballs from registry.npmjs.org.
import SwiftUI

struct AgentEntry: Identifiable, Hashable {
  let id: String
  let name: String
  let detail: String
  let symbol: String
  let tint: Color
  let packages: [Package]
  /// A row iOS cannot finish even after a successful download, and why.
  let limitation: String?

  struct Package: Hashable {
    let name: String
    /// nil asks the registry for the current `latest` tag.
    let version: String?
  }

  var fetchesAnything: Bool { !packages.isEmpty }
}

enum AgentCatalog {
  static let dsh = AgentEntry(
    id: "dsh", name: "DSH", detail: "DSH Go 自带", symbol: "sparkles",
    tint: Color(red: 0.36, green: 0.45, blue: 0.98), packages: [], limitation: nil)

  static let agents: [AgentEntry] = [
    AgentEntry(
      id: "claude", name: "Claude Agent", detail: "Claude Agent SDK",
      symbol: "sun.max.fill", tint: Color(red: 0.96, green: 0.55, blue: 0.35),
      packages: [.init(name: "@anthropic-ai/claude-agent-sdk", version: nil)],
      limitation: "SDK 已下载到本机；它需要 Node 运行时，iOS 上只能作为资源保留"),
    AgentEntry(
      id: "codex", name: "Codex", detail: "@openai/codex",
      symbol: "circle.hexagongrid.fill", tint: Color(red: 0.35, green: 0.55, blue: 0.98),
      packages: [.init(name: "@openai/codex", version: "0.177.4")],
      limitation: "Codex 是原生二进制，iOS 不能执行任意可执行文件"),
    AgentEntry(
      id: "acp:agy", name: "Antigravity", detail: "agy 发布清单",
      symbol: "triangle.fill", tint: Color(red: 0.45, green: 0.62, blue: 0.95),
      packages: [], limitation: "agy 只发布 Linux amd64/arm64 构建，iOS 没有对应产物"),
    AgentEntry(
      id: "acp:opencode", name: "OpenCode", detail: "opencode-ai",
      symbol: "square.split.2x1.fill", tint: Color.white.opacity(0.85),
      packages: [.init(name: "opencode-ai", version: nil)],
      limitation: "包已下载；执行需要 Node 运行时"),
    AgentEntry(
      id: "acp:gemini", name: "Gemini CLI", detail: "@google/gemini-cli",
      symbol: "sparkle", tint: Color(red: 0.35, green: 0.6, blue: 0.98),
      packages: [.init(name: "@google/gemini-cli", version: nil)],
      limitation: "包已下载；执行需要 Node 运行时"),
    AgentEntry(
      id: "acp:qwen", name: "Qwen Code", detail: "@qwen-code/qwen-code",
      symbol: "moon.stars.fill", tint: Color(red: 0.35, green: 0.42, blue: 0.95),
      packages: [.init(name: "@qwen-code/qwen-code", version: nil)],
      limitation: "包已下载；执行需要 Node 运行时"),
    AgentEntry(
      id: "acp:pi", name: "Pi", detail: "pi-acp",
      symbol: "circle.grid.cross.fill", tint: Color(red: 0.55, green: 0.75, blue: 0.55),
      packages: [
        .init(name: "@earendil-works/pi-coding-agent", version: "1.10.0"),
        .init(name: "pi-acp", version: "0.0.36"),
      ],
      limitation: "包已下载；执行需要 Node 运行时"),
    AgentEntry(
      id: "acp:minimax", name: "MiniMax", detail: "@minimax-ai/code",
      symbol: "waveform.circle.fill", tint: Color(red: 0.98, green: 0.45, blue: 0.55),
      packages: [.init(name: "@minimax-ai/code", version: "0.9.4")],
      limitation: "包已下载；执行需要 Node 运行时"),
  ]

  static func entry(id: String) -> AgentEntry? {
    id == dsh.id ? dsh : agents.first { $0.id == id }
  }
}
