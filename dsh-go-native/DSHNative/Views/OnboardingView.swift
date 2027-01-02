import SwiftUI

struct OnboardingView: View {
  @EnvironmentObject private var settings: AppSettings

  var body: some View {
    ZStack {
      PageBackground(light: true)
      GeometryReader { proxy in
        let wide = proxy.size.width > 700
        VStack(spacing: 0) {
          Spacer(minLength: 40)
          BrandMark(size: wide ? 132 : 96)
          Text("D S H")
            .font(.system(size: 13, weight: .semibold))
            .tracking(6)
            .foregroundStyle(Palette.lightText.opacity(0.7))
            .padding(.top, 22)
          Text("The DeepSeek agent,\nin your pocket")
            .font(.system(size: wide ? 40 : 30, weight: .light, design: .rounded))
            .multilineTextAlignment(.center)
            .foregroundStyle(Palette.lightText)
            .padding(.top, 10)
          Spacer()
          HStack(alignment: .top) {
            VStack(alignment: .leading, spacing: 4) {
              Text("Send anonymous usage stats")
                .font(.system(size: 16))
                .foregroundStyle(Palette.lightText)
              Text("No chats or personal info.\nTurn off anytime.")
                .font(.system(size: 13))
                .foregroundStyle(Palette.lightText.opacity(0.55))
            }
            Spacer()
            Toggle("", isOn: $settings.analytics)
              .labelsHidden()
              .tint(Palette.accent)
          }
          .frame(maxWidth: 560)
          .padding(.bottom, 22)

          Button {
            settings.onboarded = true
          } label: {
            Text("Start")
              .font(.system(size: 17, weight: .semibold))
              .frame(maxWidth: .infinity)
              .frame(height: 52)
              .background(Palette.accent, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
              .foregroundStyle(.white)
          }
          .frame(maxWidth: 560)

          Text("Anytime, anywhere. Just Go!")
            .font(.system(size: 12))
            .foregroundStyle(Palette.lightText.opacity(0.42))
            .padding(.top, 16)
            .padding(.bottom, 12)
        }
        .padding(.horizontal, max(24, (proxy.size.width - 560) / 2))
        .frame(maxWidth: .infinity)
      }
    }
  }
}
