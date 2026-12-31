import SwiftUI

enum Theme {
    static let accent = Color(red: 0.07, green: 0.68, blue: 0.64)
}

/// 与 App 图标同造型的极简标记。
struct LogoMark: View {
    var size: CGFloat = 48

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: size * 0.26, style: .continuous)
                .fill(LinearGradient(colors: [Color(red: 0.07, green: 0.11, blue: 0.24),
                                              Color(red: 0.02, green: 0.03, blue: 0.07)],
                                     startPoint: .top, endPoint: .bottom))
            Text("W")
                .font(.system(size: size * 0.54, weight: .bold, design: .rounded))
                .foregroundStyle(Color(red: 0.92, green: 0.96, blue: 1.0))
            Capsule()
                .fill(Theme.accent)
                .frame(width: size * 0.30, height: size * 0.045)
                .offset(y: size * 0.27)
        }
        .frame(width: size, height: size)
    }
}
