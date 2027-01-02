import SwiftUI

struct SettingsView: View {
  @Environment(\.dismiss) private var dismiss

  var body: some View {
    ZStack {
      PageBackground()
      ContentWidth {
        NavigationLink { AgentSettingsView() } label: {
          SettingsRow(icon: "cpu", title: "Agent", subtitle: "智能体安装、默认启动项", badge: nil)
        }
        .buttonStyle(.plain)

        NavigationLink { PhoneLinkView() } label: {
          SettingsRow(icon: "iphone.gen3", title: "手机操控", subtitle: "本机连接、配对凭据", badge: nil)
        }
        .buttonStyle(.plain)

        NavigationLink { AppearanceView() } label: {
          SettingsRow(icon: "circle.lefthalf.filled", title: "外观", subtitle: "跟随系统", badge: nil)
        }
        .buttonStyle(.plain)

        NavigationLink { AboutView() } label: {
          SettingsRow(icon: "info.circle", title: "关于", subtitle: "版本 2.6.0（纯 Swift 重构）", badge: nil)
        }
        .buttonStyle(.plain)
      }
    }
    .navigationTitle("设置")
    .navigationBarTitleDisplayMode(.inline)
    .toolbar(.hidden, for: .tabBar)
  }
}

struct SettingsRow: View {
  let icon: String
  let title: String
  let subtitle: String
  let badge: String?

  var body: some View {
    HStack(spacing: 14) {
      Image(systemName: icon)
        .font(.system(size: 16))
        .foregroundStyle(Palette.body)
        .frame(width: 26)
      VStack(alignment: .leading, spacing: 2) {
        Text(title)
          .font(.system(size: 16, weight: .medium))
          .foregroundStyle(Palette.title)
        Text(subtitle)
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
      }
      Spacer()
      if let badge {
        Text(badge)
          .font(.system(size: 11))
          .padding(.horizontal, 7)
          .padding(.vertical, 3)
          .background(Color.white.opacity(0.1), in: RoundedRectangle(cornerRadius: 5))
          .foregroundStyle(Palette.body)
      }
      Image(systemName: "chevron.right")
        .font(.system(size: 12, weight: .semibold))
        .foregroundStyle(Palette.faint)
    }
    .padding(.horizontal, 16)
    .padding(.vertical, 15)
    .background(Palette.card, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
    .overlay(RoundedRectangle(cornerRadius: 16, style: .continuous).stroke(Palette.stroke, lineWidth: 1))
  }
}

struct AppearanceView: View {
  var body: some View {
    ZStack {
      PageBackground()
      ContentWidth {
        CardGroup {
          HStack {
            Text("主题")
              .font(.system(size: 15))
              .foregroundStyle(Palette.title)
            Spacer()
            Text("暗色（与主机一致）")
              .font(.system(size: 13))
              .foregroundStyle(Palette.body)
          }
          .padding(16)
        }
        Text("这一版按 dsh-Go 的暗色设置界面固定，跟随系统配色的开关留给下一版。")
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
          .padding(.horizontal, 4)
      }
    }
    .navigationTitle("外观")
    .navigationBarTitleDisplayMode(.inline)
  }
}

struct AboutView: View {
  var body: some View {
    ZStack {
      PageBackground()
      ContentWidth {
        VStack(spacing: 10) {
          BrandMark(size: 72)
          Text("DSH Go")
            .font(.system(size: 20, weight: .semibold))
            .foregroundStyle(Palette.title)
          Text("2.6.0 · SwiftUI 重构版")
            .font(.system(size: 12))
            .foregroundStyle(Palette.faint)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 24)
        .background(Palette.card, in: RoundedRectangle(cornerRadius: 18, style: .continuous))

        CardGroup {
          infoRow("界面", "纯 SwiftUI，一套手机布局同时铺满 iPhone 与 iPad")
          RowDivider()
          infoRow("智能体商店", "直连 registry.npmjs.org 下载并发校验安装包")
          RowDivider()
          infoRow("对话", "等待接入主机 Agent 引擎")
        }
      }
    }
    .navigationTitle("关于")
    .navigationBarTitleDisplayMode(.inline)
  }

  private func infoRow(_ title: String, _ detail: String) -> some View {
    VStack(alignment: .leading, spacing: 4) {
      Text(title)
        .font(.system(size: 14, weight: .medium))
        .foregroundStyle(Palette.title)
      Text(detail)
        .font(.system(size: 12))
        .foregroundStyle(Palette.body)
    }
    .frame(maxWidth: .infinity, alignment: .leading)
    .padding(16)
  }
}
