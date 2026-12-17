// 用 AppKit 画 1024x1024 的渐变图标，CI 里 `swift scripts/makeicon.swift` 即可生成，无需素材文件。
import AppKit
import CoreGraphics

let side = 1024
let output = CommandLine.arguments.count > 1
    ? CommandLine.arguments[1]
    : "Resources/Assets.xcassets/AppIcon.appiconset/Icon-1024.png"

guard let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: side,
    pixelsHigh: side,
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: 0,
    bitsPerPixel: 0
) else {
    fatalError("cannot allocate bitmap")
}

guard let context = NSGraphicsContext(bitmapImageRep: rep) else {
    fatalError("cannot create graphics context")
}
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = context
let cg = context.cgContext
let space = CGColorSpaceCreateDeviceRGB()
let s = CGFloat(side)

func color(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat, _ a: CGFloat = 1) -> CGColor {
    CGColor(colorSpace: space, components: [r, g, b, a]) ?? CGColor(gray: 0, alpha: 1)
}

// 深色蓝紫渐变底
let background = CGGradient(
    colorsSpace: space,
    colors: [color(0.05, 0.06, 0.18), color(0.13, 0.09, 0.36), color(0.04, 0.11, 0.30)] as CFArray,
    locations: [0, 0.55, 1]
)!
cg.drawLinearGradient(background, start: CGPoint(x: 0, y: s), end: CGPoint(x: s, y: 0), options: [])

// 两团辉光
func glow(center: CGPoint, radius: CGFloat, tint: CGColor, alpha: CGFloat) {
    let gradient = CGGradient(
        colorsSpace: space,
        colors: [tint.copy(alpha: alpha)!, tint.copy(alpha: 0)!] as CFArray,
        locations: [0, 1]
    )!
    cg.drawRadialGradient(
        gradient,
        startCenter: center,
        startRadius: 0,
        endCenter: center,
        endRadius: radius,
        options: []
    )
}
glow(center: CGPoint(x: s * 0.22, y: s * 0.80), radius: s * 0.52, tint: color(0.42, 0.28, 1.0), alpha: 0.75)
glow(center: CGPoint(x: s * 0.85, y: s * 0.20), radius: s * 0.55, tint: color(0.12, 0.48, 1.0), alpha: 0.65)

// 玻璃质感的圆角底板
let cardRect = CGRect(x: s * 0.16, y: s * 0.20, width: s * 0.68, height: s * 0.60)
let card = CGPath(roundedRect: cardRect, cornerWidth: s * 0.14, cornerHeight: s * 0.14, transform: nil)
cg.saveGState()
cg.addPath(card)
cg.clip()
let cardGradient = CGGradient(
    colorsSpace: space,
    colors: [color(1, 1, 1, 0.34), color(1, 1, 1, 0.10)] as CFArray,
    locations: [0, 1]
)!
cg.drawLinearGradient(
    cardGradient,
    start: CGPoint(x: cardRect.minX, y: cardRect.maxY),
    end: CGPoint(x: cardRect.maxX, y: cardRect.minY),
    options: []
)
cg.restoreGState()

cg.addPath(card)
cg.setStrokeColor(color(1, 1, 1, 0.42))
cg.setLineWidth(s * 0.008)
cg.strokePath()

// 气泡尾巴
let tail = CGMutablePath()
tail.move(to: CGPoint(x: s * 0.34, y: s * 0.24))
tail.addLine(to: CGPoint(x: s * 0.30, y: s * 0.13))
tail.addLine(to: CGPoint(x: s * 0.48, y: s * 0.24))
tail.closeSubpath()
cg.addPath(tail)
cg.setFillColor(color(1, 1, 1, 0.92))
cg.fillPath()

// 三个点
let dotFill = color(0.11, 0.10, 0.30, 0.95)
let dotRadius = s * 0.038
for index in 0..<3 {
    let x = s * 0.36 + CGFloat(index) * s * 0.14
    let dot = CGRect(x: x, y: s * 0.50 - dotRadius, width: dotRadius * 2, height: dotRadius * 2)
    cg.setFillColor(dotFill)
    cg.fillEllipse(in: dot)
}

// 四角星
func sparkle(center: CGPoint, radius: CGFloat, fill: CGColor) {
    let path = CGMutablePath()
    let waist = radius * 0.24
    path.move(to: CGPoint(x: center.x, y: center.y + radius))
    path.addQuadCurve(to: CGPoint(x: center.x + radius, y: center.y), control: CGPoint(x: center.x + waist, y: center.y + waist))
    path.addQuadCurve(to: CGPoint(x: center.x, y: center.y - radius), control: CGPoint(x: center.x + waist, y: center.y - waist))
    path.addQuadCurve(to: CGPoint(x: center.x - radius, y: center.y), control: CGPoint(x: center.x - waist, y: center.y - waist))
    path.addQuadCurve(to: CGPoint(x: center.x, y: center.y + radius), control: CGPoint(x: center.x - waist, y: center.y + waist))
    path.closeSubpath()
    cg.addPath(path)
    cg.setFillColor(fill)
    cg.fillPath()
}
sparkle(center: CGPoint(x: s * 0.76, y: s * 0.74), radius: s * 0.11, fill: color(1, 1, 1, 0.95))
sparkle(center: CGPoint(x: s * 0.63, y: s * 0.83), radius: s * 0.055, fill: color(1, 1, 1, 0.75))

NSGraphicsContext.restoreGraphicsState()
context.flushGraphics()

guard let png = rep.representation(using: .png, properties: [:]) else {
    fatalError("cannot encode png")
}
let url = URL(fileURLWithPath: output)
try FileManager.default.createDirectory(
    at: url.deletingLastPathComponent(),
    withIntermediateDirectories: true
)
try png.write(to: url)
print("icon written: \(url.path) (\(png.count) bytes)")
