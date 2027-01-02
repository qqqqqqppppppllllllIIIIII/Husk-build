import SwiftUI

enum Palette {
  static let pageTop = Color(red: 0.09, green: 0.13, blue: 0.20)
  static let pageBottom = Color(red: 0.05, green: 0.07, blue: 0.11)
  static let card = Color.white.opacity(0.055)
  static let cardStrong = Color(red: 0.14, green: 0.18, blue: 0.26)
  static let stroke = Color.white.opacity(0.07)
  static let title = Color.white.opacity(0.92)
  static let body = Color.white.opacity(0.62)
  static let faint = Color.white.opacity(0.38)
  static let accent = Color(red: 0.44, green: 0.54, blue: 0.97)

  static let lightTop = Color(red: 0.93, green: 0.94, blue: 0.99)
  static let lightBottom = Color(red: 0.86, green: 0.89, blue: 0.97)
  static let lightText = Color(red: 0.16, green: 0.19, blue: 0.28)
}

struct PageBackground: View {
  var light = false

  var body: some View {
    LinearGradient(
      colors: light ? [Palette.lightTop, Palette.lightBottom] : [Palette.pageTop, Palette.pageBottom],
      startPoint: .top, endPoint: .bottom
    )
    .ignoresSafeArea()
    .overlay(alignment: .topLeading) {
      if !light {
        Circle()
          .fill(Palette.accent.opacity(0.18))
          .frame(width: 420, height: 420)
          .blur(radius: 120)
          .offset(x: -140, y: -200)
      }
    }
  }
}

struct CardGroup<Content: View>: View {
  @ViewBuilder var content: Content

  var body: some View {
    VStack(spacing: 0) { content }
      .background(Palette.card)
      .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
      .overlay(
        RoundedRectangle(cornerRadius: 18, style: .continuous)
          .stroke(Palette.stroke, lineWidth: 1)
      )
  }
}

struct RowDivider: View {
  var body: some View {
    Rectangle()
      .fill(Palette.stroke)
      .frame(height: 1)
      .padding(.leading, 58)
  }
}

struct SectionLabel: View {
  let text: String

  var body: some View {
    Text(text)
      .font(.system(size: 13, weight: .medium))
      .foregroundStyle(Palette.faint)
      .frame(maxWidth: .infinity, alignment: .leading)
      .padding(.leading, 4)
  }
}

/// One phone layout for both device families: the same stack, full width, with
/// horizontal padding that grows on wide screens instead of switching layouts.
struct ContentWidth<Content: View>: View {
  @ViewBuilder var content: Content

  var body: some View {
    GeometryReader { proxy in
      let padding = max(16, min(72, (proxy.size.width - 620) / 2))
      ScrollView {
        VStack(spacing: 18) { content }
          .padding(.horizontal, padding)
          .padding(.top, 8)
          .padding(.bottom, 40)
          .frame(maxWidth: .infinity)
      }
      .scrollIndicators(.hidden)
    }
  }
}

struct BrandMark: View {
  var size: CGFloat = 96

  var body: some View {
    ZStack {
      Capsule()
        .fill(
          LinearGradient(colors: [Color(red: 0.36, green: 0.42, blue: 0.99),
                                  Color(red: 0.58, green: 0.48, blue: 0.98)],
                         startPoint: .topLeading, endPoint: .bottomTrailing)
        )
        .frame(width: size, height: size * 0.62)
        .rotationEffect(.degrees(-18))
        .offset(y: size * 0.08)
      Circle()
        .fill(Color(red: 0.55, green: 0.52, blue: 0.96))
        .frame(width: size * 0.26, height: size * 0.26)
        .offset(x: size * 0.26, y: -size * 0.16)
      Circle()
        .fill(Color.white.opacity(0.9))
        .frame(width: size * 0.06, height: size * 0.06)
        .offset(x: size * 0.2, y: -size * 0.2)
    }
    .frame(width: size, height: size * 0.8)
  }
}

struct BackChevron: View {
  @Environment(\.dismiss) private var dismiss

  var body: some View {
    Button {
      dismiss()
    } label: {
      Image(systemName: "arrow.left")
        .font(.system(size: 17, weight: .semibold))
        .foregroundStyle(Palette.title)
        .frame(width: 38, height: 38)
        .background(Circle().fill(Color.white.opacity(0.08)))
    }
    .buttonStyle(.plain)
  }
}

extension View {
  func sectionCardPadding() -> some View { padding(.horizontal, 16).padding(.vertical, 12) }
}
