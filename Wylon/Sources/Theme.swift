import SwiftUI

enum Theme {
    static let accent = Color(red: 0.07, green: 0.78, blue: 0.72)
    static let accentDeep = Color(red: 0.03, green: 0.45, blue: 0.62)
    static let brandGradient = LinearGradient(colors: [accent, accentDeep],
                                              startPoint: .topLeading,
                                              endPoint: .bottomTrailing)
}

/// 与新 App 图标同源的品牌标记：深色底 + 斜向细纹 + 青色球。
struct BrandMark: View {
    var size: CGFloat = 44

    private var corner: CGFloat { size * 0.28 }

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: corner, style: .continuous)
                .fill(LinearGradient(colors: [Color(red: 0.08, green: 0.12, blue: 0.26),
                                              Color(red: 0.02, green: 0.03, blue: 0.07)],
                                     startPoint: .topLeading,
                                     endPoint: .bottomTrailing))

            Canvas { context, canvasSize in
                var path = Path()
                var x = -canvasSize.height
                let step = max(3, size * 0.085)
                while x < canvasSize.width + canvasSize.height {
                    path.move(to: CGPoint(x: x, y: 0))
                    path.addLine(to: CGPoint(x: x + canvasSize.height, y: canvasSize.height))
                    x += step
                }
                context.stroke(path, with: .color(.white.opacity(0.11)), lineWidth: max(0.6, size * 0.012))
            }
            .clipShape(RoundedRectangle(cornerRadius: corner, style: .continuous))

            Circle()
                .fill(RadialGradient(colors: [Theme.accent, Theme.accentDeep],
                                     center: .init(x: 0.35, y: 0.3),
                                     startRadius: 0,
                                     endRadius: size * 0.26))
                .frame(width: size * 0.36, height: size * 0.36)
                .offset(x: size * 0.17, y: size * 0.17)
                .shadow(color: Theme.accent.opacity(0.55), radius: size * 0.08)
        }
        .frame(width: size, height: size)
        .overlay(
            RoundedRectangle(cornerRadius: corner, style: .continuous)
                .strokeBorder(.white.opacity(0.08), lineWidth: 1)
        )
    }
}

enum GlyphKind {
    case send
    case stop
    case compose
    case chat
    case globe
    case photo
    case doc
    case close
    case chevron
    case spark
}

/// 线性图标，统一采用品牌青色渐变描边（替换原有 SF Symbols）。
struct Glyph: View {
    let kind: GlyphKind
    var size: CGFloat = 18
    var color: Color? = nil

    var body: some View {
        let style = StrokeStyle(lineWidth: max(1.3, size * 0.085), lineCap: .round, lineJoin: .round)
        GlyphShape(kind: kind)
            .stroke(color.map { AnyShapeStyle($0) } ?? AnyShapeStyle(Theme.brandGradient), style: style)
            .frame(width: size, height: size)
    }
}

struct GlyphShape: Shape {
    let kind: GlyphKind

    func path(in rect: CGRect) -> Path {
        let scale = min(rect.width, rect.height) / 24
        let originX = rect.midX - 12 * scale
        let originY = rect.midY - 12 * scale
        func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint {
            CGPoint(x: originX + x * scale, y: originY + y * scale)
        }
        func box(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> CGRect {
            CGRect(x: originX + x * scale, y: originY + y * scale,
                   width: w * scale, height: h * scale)
        }

        var path = Path()

        switch kind {
        case .send:
            path.move(to: p(12, 19))
            path.addLine(to: p(12, 6))
            path.move(to: p(6.6, 11.4))
            path.addLine(to: p(12, 6))
            path.addLine(to: p(17.4, 11.4))

        case .stop:
            path.addRoundedRect(in: box(7.2, 7.2, 9.6, 9.6),
                                cornerSize: CGSize(width: 2.4 * scale, height: 2.4 * scale))

        case .compose:
            path.addRoundedRect(in: box(4.2, 6.6, 11.2, 13),
                                cornerSize: CGSize(width: 3 * scale, height: 3 * scale))
            path.move(to: p(12.6, 17.4))
            path.addLine(to: p(19.6, 10.4))
            path.move(to: p(16.8, 8.6))
            path.addLine(to: p(19.4, 11.2))

        case .chat:
            path.addRoundedRect(in: box(4, 5.4, 16, 11.2),
                                cornerSize: CGSize(width: 4 * scale, height: 4 * scale))
            path.move(to: p(8.8, 16.2))
            path.addLine(to: p(8.8, 19.8))
            path.addLine(to: p(12.6, 16.4))

        case .globe:
            path.addEllipse(in: box(4, 4, 16, 16))
            path.addEllipse(in: box(8, 4, 8, 16))
            path.move(to: p(4, 12))
            path.addLine(to: p(20, 12))

        case .photo:
            path.addRoundedRect(in: box(4, 5.4, 16, 13.2),
                                cornerSize: CGSize(width: 3 * scale, height: 3 * scale))
            path.addEllipse(in: box(7.6, 8.4, 3.2, 3.2))
            path.move(to: p(5.4, 17.4))
            path.addLine(to: p(10.4, 12.6))
            path.addLine(to: p(13.4, 15.4))
            path.addLine(to: p(16.2, 12.6))
            path.addLine(to: p(19.4, 15.8))

        case .doc:
            path.move(to: p(6.4, 3.8))
            path.addLine(to: p(14, 3.8))
            path.addLine(to: p(18, 7.8))
            path.addLine(to: p(18, 20.2))
            path.addLine(to: p(6.4, 20.2))
            path.closeSubpath()
            path.move(to: p(14, 3.8))
            path.addLine(to: p(14, 7.8))
            path.addLine(to: p(18, 7.8))
            path.move(to: p(9, 12.6))
            path.addLine(to: p(15.4, 12.6))
            path.move(to: p(9, 16.2))
            path.addLine(to: p(15.4, 16.2))

        case .close:
            path.move(to: p(7, 7))
            path.addLine(to: p(17, 17))
            path.move(to: p(17, 7))
            path.addLine(to: p(7, 17))

        case .chevron:
            path.move(to: p(9.6, 6))
            path.addLine(to: p(15.6, 12))
            path.addLine(to: p(9.6, 18))

        case .spark:
            path.move(to: p(12, 3.6))
            path.addLine(to: p(13.9, 10.1))
            path.addLine(to: p(20.4, 12))
            path.addLine(to: p(13.9, 13.9))
            path.addLine(to: p(12, 20.4))
            path.addLine(to: p(10.1, 13.9))
            path.addLine(to: p(3.6, 12))
            path.addLine(to: p(10.1, 10.1))
            path.closeSubpath()
        }

        return path
    }
}
