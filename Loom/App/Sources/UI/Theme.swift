import SwiftUI

// MARK: - 视觉 token（04 §9.3）

enum Theme {
  static let canvasTop = Color(hex: 0xF1F1F1)
  static let canvasBottom = Color(hex: 0xE7E7E7)
  static let panel = Color(hex: 0xF8F8F8, alpha: 0.97)
  static let panelBorder = Color(hex: 0x617EFE)
  static let field = Color(hex: 0xF1F1F1)
  static let separator = Color(hex: 0xE5E5E5)
  static let ink = Color(hex: 0x131313)
  static let inkDim = Color(hex: 0x8A8A8A)
  static let accent = Color(hex: 0x2F5BFF)
  static let accentDeep = Color(hex: 0x1944FF)
  static let selectBorder = Color(hex: 0x8F9CE8)
  static let body = Color(hex: 0x43464C)
  static let selectedFace = Color(hex: 0x3C435D)
  static let hover = Color(hex: 0x6E8DFF)
  static let danger = Color(hex: 0xB4342A)
  static let track = Color(hex: 0xD7D7D7)

  static let panelRadius: CGFloat = 12
  static let buttonRadius: CGFloat = 8
  static let fieldRadius: CGFloat = 6

  static let shadow = Color.black.opacity(0.12)
}

extension Color {
  init(hex: UInt32, alpha: Double = 1.0) {
    let r = Double((hex >> 16) & 0xFF) / 255.0
    let g = Double((hex >> 8) & 0xFF) / 255.0
    let b = Double(hex & 0xFF) / 255.0
    self.init(.sRGB, red: r, green: g, blue: b, opacity: alpha)
  }
}

// MARK: - 通用容器

struct PanelBackground: ViewModifier {
  var radius: CGFloat = Theme.panelRadius
  var border: Color?

  func body(content: Content) -> some View {
    content
      .background(
        RoundedRectangle(cornerRadius: radius, style: .continuous)
          .fill(Theme.panel)
          .shadow(color: Theme.shadow, radius: 12, x: 0, y: 8)
      )
      .overlay(
        RoundedRectangle(cornerRadius: radius, style: .continuous)
          .strokeBorder(border ?? .clear, lineWidth: border == nil ? 0 : 1.5)
      )
  }
}

extension View {
  func panel(radius: CGFloat = Theme.panelRadius, border: Color? = nil) -> some View {
    modifier(PanelBackground(radius: radius, border: border))
  }
}

/// 24 pt 网格、1.7 pt 描边的自绘图标（M0 用 SF Symbols 占位，M1 替换）
struct ToolGlyph: View {
  let symbol: String
  var size: CGFloat = 18
  var active: Bool = false

  var body: some View {
    Image(systemName: symbol)
      .font(.system(size: size, weight: .regular))
      .foregroundStyle(active ? Theme.accentDeep : Theme.ink)
      .frame(width: 30, height: 30)
  }
}

/// 深浅轨道 + 蓝色进度的滑杆（07 §6.4）
struct TokenSlider: View {
  @Binding var value: Double
  var range: ClosedRange<Double>
  var step: Double = 0
  var onEditingChanged: (Bool) -> Void = { _ in }

  @State private var dragging = false

  var body: some View {
    GeometryReader { geo in
      let width = max(geo.size.width, 1)
      let t = (value - range.lowerBound) / max(range.upperBound - range.lowerBound, 1e-9)
      let x = width * CGFloat(min(max(t, 0), 1))
      ZStack(alignment: .leading) {
        Capsule().fill(Theme.track).frame(height: 3)
        Capsule().fill(Theme.accentDeep).frame(width: x, height: 3)
        Circle()
          .fill(.white)
          .frame(width: dragging ? 18 : 15, height: dragging ? 18 : 15)
          .shadow(color: .black.opacity(0.18), radius: 2, y: 1)
          .offset(x: x - (dragging ? 9 : 7.5))
      }
      .frame(height: 22)
      .contentShape(Rectangle())
      .gesture(
        DragGesture(minimumDistance: 0)
          .onChanged { gesture in
            dragging = true
            let ratio = min(max(Double(gesture.location.x / width), 0), 1)
            var newValue = range.lowerBound + ratio * (range.upperBound - range.lowerBound)
            if step > 0 { newValue = (newValue / step).rounded() * step }
            value = min(max(newValue, range.lowerBound), range.upperBound)
            onEditingChanged(true)
          }
          .onEnded { _ in
            dragging = false
            onEditingChanged(false)
          }
      )
    }
    .frame(height: 22)
  }
}

/// 右侧数值框 56×30（07 §6.4）
struct ValueBox: View {
  let text: String
  var body: some View {
    Text(text)
      .font(.system(size: 12, weight: .medium, design: .monospaced))
      .foregroundStyle(Theme.ink)
      .frame(width: 56, height: 30)
      .background(RoundedRectangle(cornerRadius: Theme.fieldRadius).fill(Theme.field))
  }
}
