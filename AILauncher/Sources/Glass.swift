import SwiftUI

/// 渲染分档：不在前台时只做轻量处理（纯色底、无玻璃层、无动画），回到前台再补齐。
struct RenderTier: Equatable {
    var isForeground: Bool = true

    var richLayers: Bool { isForeground }
    var animations: Bool { isForeground }
}

private struct RenderTierKey: EnvironmentKey {
    static let defaultValue = RenderTier()
}

extension EnvironmentValues {
    var renderTier: RenderTier {
        get { self[RenderTierKey.self] }
        set { self[RenderTierKey.self] = newValue }
    }
}

/// 深色蓝紫渐变背景：iOS 26 上液态玻璃需要一层有色底衬才看得出折射。
struct AuroraBackground: View {
    @Environment(\.renderTier) private var tier

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [
                    Color(red: 0.05, green: 0.06, blue: 0.16),
                    Color(red: 0.10, green: 0.07, blue: 0.28),
                    Color(red: 0.04, green: 0.09, blue: 0.24)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )

            if tier.richLayers {
                Circle()
                    .fill(Color(red: 0.35, green: 0.24, blue: 0.95).opacity(0.55))
                    .frame(width: 420, height: 420)
                    .blur(radius: 120)
                    .offset(x: -130, y: -280)

                Circle()
                    .fill(Color(red: 0.12, green: 0.42, blue: 0.95).opacity(0.45))
                    .frame(width: 460, height: 460)
                    .blur(radius: 140)
                    .offset(x: 150, y: 300)
            }
        }
        .ignoresSafeArea()
    }
}

/// 低版本 / 后台回退用的毛玻璃底板。
private struct LegacyGlass: ViewModifier {
    var cornerRadius: CGFloat

    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        content
            .background(.ultraThinMaterial, in: shape)
            .overlay(
                shape.strokeBorder(
                    LinearGradient(
                        colors: [Color.white.opacity(0.35), Color.white.opacity(0.08)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    ),
                    lineWidth: 1
                )
            )
            .clipShape(shape)
    }
}

/// 后台轻量档：纯色填充 + 描边，不建材质层。
private struct FlatSurface: ViewModifier {
    var cornerRadius: CGFloat

    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        content
            .background(shape.fill(Color(red: 0.10, green: 0.10, blue: 0.20).opacity(0.92)))
            .overlay(shape.strokeBorder(Color.white.opacity(0.10), lineWidth: 1))
            .clipShape(shape)
    }
}

struct GlassSurfaceModifier: ViewModifier {
    var cornerRadius: CGFloat
    @Environment(\.renderTier) private var tier

    @ViewBuilder
    func body(content: Content) -> some View {
        if tier.richLayers {
            #if swift(>=6.2)
            if #available(iOS 26.0, *) {
                content.glassEffect(.regular, in: .rect(cornerRadius: cornerRadius))
            } else {
                content.modifier(LegacyGlass(cornerRadius: cornerRadius))
            }
            #else
            content.modifier(LegacyGlass(cornerRadius: cornerRadius))
            #endif
        } else {
            content.modifier(FlatSurface(cornerRadius: cornerRadius))
        }
    }
}

extension View {
    func glassSurface(cornerRadius: CGFloat = 22) -> some View {
        modifier(GlassSurfaceModifier(cornerRadius: cornerRadius))
    }
}
