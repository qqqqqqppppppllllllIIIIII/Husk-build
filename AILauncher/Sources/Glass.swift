import SwiftUI

/// 深色蓝紫渐变背景：iOS 26 上液态玻璃需要一层有色底衬才看得出折射。
struct AuroraBackground: View {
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
        .ignoresSafeArea()
    }
}

/// 低版本回退用的毛玻璃底板。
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

extension View {
    /// iOS 26 用原生液态玻璃，其它版本用 ultraThinMaterial 回退。
    @ViewBuilder
    func glassSurface(cornerRadius: CGFloat = 22) -> some View {
        #if swift(>=6.2)
        if #available(iOS 26.0, *) {
            self.glassEffect(.regular, in: .rect(cornerRadius: cornerRadius))
        } else {
            self.modifier(LegacyGlass(cornerRadius: cornerRadius))
        }
        #else
        self.modifier(LegacyGlass(cornerRadius: cornerRadius))
        #endif
    }
}
