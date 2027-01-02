import SwiftUI

struct AgentSettingsView: View {
  @EnvironmentObject private var settings: AppSettings
  @EnvironmentObject private var installer: AgentInstaller
  @State private var showAll = true

  var body: some View {
    ZStack {
      PageBackground()
      ContentWidth {
        CardGroup {
          row(icon: "antenna.radiowaves.left.and.right", title: "模型渠道",
              subtitle: "读不到模型渠道") {
            Image(systemName: "chevron.right")
              .font(.system(size: 12, weight: .semibold))
              .foregroundStyle(Palette.faint)
          }
          RowDivider()
          row(icon: "arrow.triangle.2.circlepath", title: "默认启动项",
              subtitle: "打开应用时直接进入的引擎") {
            HStack(spacing: 8) {
              Text(defaultLabel)
                .font(.system(size: 12))
                .foregroundStyle(Palette.body)
              Image(systemName: "chevron.right")
                .font(.system(size: 12, weight: .semibold))
                .foregroundStyle(Palette.faint)
            }
          }
          .contentShape(Rectangle())
          .onTapGesture {
            settings.defaultAgent = nextDefault(settings.defaultAgent)
          }
        }

        CardGroup {
          HStack(spacing: 14) {
            AgentIcon(symbol: AgentCatalog.dsh.symbol, tint: AgentCatalog.dsh.tint)
            VStack(alignment: .leading, spacing: 3) {
              HStack(spacing: 6) {
                Text("DSH")
                  .font(.system(size: 15, weight: .medium))
                  .foregroundStyle(Palette.title)
                Text("使用中")
                  .font(.system(size: 10))
                  .padding(.horizontal, 6)
                  .padding(.vertical, 2)
                  .background(Color.white.opacity(0.12), in: RoundedRectangle(cornerRadius: 4))
                  .foregroundStyle(Palette.body)
              }
              Text("DSH Go 自带")
                .font(.system(size: 12))
                .foregroundStyle(Palette.faint)
            }
            Spacer()
            Image(systemName: "chevron.right")
              .font(.system(size: 12, weight: .semibold))
              .foregroundStyle(Palette.faint)
          }
          .padding(.horizontal, 16)
          .padding(.vertical, 14)
        }

        SectionLabel(text: "更多 Agent")

        CardGroup {
          Button {
            withAnimation { showAll.toggle() }
          } label: {
            HStack(spacing: 14) {
              Image(systemName: "arrow.down.circle")
                .font(.system(size: 16))
                .foregroundStyle(Palette.body)
                .frame(width: 26)
              Text("未安装")
                .font(.system(size: 15, weight: .medium))
                .foregroundStyle(Palette.title)
              Spacer()
              Text("\(installedCount) / \(AgentCatalog.agents.count)")
                .font(.system(size: 12))
                .foregroundStyle(Palette.faint)
              Image(systemName: showAll ? "chevron.up" : "chevron.down")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Palette.faint)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 13)
          }
          .buttonStyle(.plain)

          if showAll {
            ForEach(AgentCatalog.agents) { agent in
              RowDivider()
              AgentRow(agent: agent)
            }
          }
        }

        Text("下载的文件保存在本机的 Application Support/agents 下，和桌面端 npm 全局安装拿到的是同一份发布包。可执行文件的运行需要主机上的 Node 运行时，iOS 不提供。")
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
          .padding(.horizontal, 4)
      }
    }
    .navigationTitle("Agent")
    .navigationBarTitleDisplayMode(.inline)
    .overlay(alignment: .bottom) {
      if let toast = installer.toast {
        ToastBar(text: toast) { installer.dismissToast() }
          .padding(.bottom, 24)
      }
    }
  }

  private var installedCount: Int { installer.installed.count }

  private var defaultLabel: String {
    settings.defaultAgent == "follow"
      ? "跟随上次"
      : AgentCatalog.entry(id: settings.defaultAgent)?.name ?? "跟随上次"
  }

  private func nextDefault(_ current: String) -> String {
    let ids = ["follow", "dsh"] + AgentCatalog.agents.map(\.id)
    let index = ids.firstIndex(of: current) ?? 0
    return ids[(index + 1) % ids.count]
  }

  private func row<Trailing: View>(
    icon: String, title: String, subtitle: String,
    @ViewBuilder trailing: () -> Trailing
  ) -> some View {
    HStack(spacing: 14) {
      Image(systemName: icon)
        .font(.system(size: 15))
        .foregroundStyle(Palette.body)
        .frame(width: 26)
      VStack(alignment: .leading, spacing: 2) {
        Text(title)
          .font(.system(size: 15, weight: .medium))
          .foregroundStyle(Palette.title)
        Text(subtitle)
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
      }
      Spacer()
      trailing()
    }
    .padding(.horizontal, 16)
    .padding(.vertical, 14)
  }
}

struct AgentIcon: View {
  let symbol: String
  let tint: Color

  var body: some View {
    ZStack {
      RoundedRectangle(cornerRadius: 9, style: .continuous)
        .fill(Color.white.opacity(0.07))
      Image(systemName: symbol)
        .font(.system(size: 15))
        .foregroundStyle(tint)
    }
    .frame(width: 30, height: 30)
  }
}

struct AgentRow: View {
  @EnvironmentObject private var installer: AgentInstaller
  let agent: AgentEntry

  var body: some View {
    HStack(spacing: 14) {
      AgentIcon(symbol: agent.symbol, tint: agent.tint)
      VStack(alignment: .leading, spacing: 2) {
        Text(agent.name)
          .font(.system(size: 15, weight: .medium))
          .foregroundStyle(Palette.title)
        Text(subtitle)
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
          .lineLimit(2)
      }
      Spacer(minLength: 8)
      trailing
    }
    .padding(.horizontal, 16)
    .padding(.vertical, 12)
  }

  private var subtitle: String {
    switch installer.phase(agent.id) {
    case .idle: return agent.detail
    case .resolving: return "正在读取 npm 版本…"
    case .downloading(let text): return text
    case .extracting: return "正在解压到本机…"
    case .installed(let version): return "已安装 \(version)"
    case .failed(let text): return "安装失败：\(text)"
    case .unsupported(let text): return text
    }
  }

  @ViewBuilder private var trailing: some View {
    if let installed = installer.installed[agent.id] {
      Menu {
        Button("删除本机文件", role: .destructive) { installer.remove(agent) }
      } label: {
        Text("已安装")
          .font(.system(size: 12, weight: .medium))
          .padding(.horizontal, 10)
          .padding(.vertical, 6)
          .background(Color.white.opacity(0.1), in: Capsule())
          .foregroundStyle(Palette.body)
      }
      .accessibilityLabel("已安装 \(installed.version)")
    } else if installer.phase(agent.id).isBusy {
      ProgressView()
        .controlSize(.small)
    } else if agent.fetchesAnything {
      Button {
        installer.install(agent)
      } label: {
        Text("安装")
          .font(.system(size: 12, weight: .semibold))
          .padding(.horizontal, 12)
          .padding(.vertical, 6)
          .background(Color.white.opacity(0.1), in: Capsule())
          .foregroundStyle(Palette.accent)
      }
      .buttonStyle(.plain)
    } else {
      HStack(spacing: 10) {
        Circle().fill(Palette.faint.opacity(0.5)).frame(width: 5, height: 5)
        Image(systemName: "chevron.right")
          .font(.system(size: 12, weight: .semibold))
          .foregroundStyle(Palette.faint)
      }
    }
  }
}
