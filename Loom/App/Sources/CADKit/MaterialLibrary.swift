import Foundation
import simd

public enum MaterialCategory: String, CaseIterable, Sendable {
  case plastic
  case metal
  case wood
  case other

  public var title: String {
    switch self {
    case .plastic: return "塑料"
    case .metal: return "金属"
    case .wood: return "木材"
    case .other: return "其他"
    }
  }
}

public struct MaterialPreset: Identifiable, Hashable, Sendable {
  public let id: String
  public let name: String
  public let englishName: String
  public let category: MaterialCategory
  /// sRGB 0–1
  public let baseColor: SIMD3<Float>
  public let metallic: Float
  public let roughness: Float
  public let clearcoat: Float
  public let transmission: Float
  public let finish: String

  public init(id: String, name: String, englishName: String, category: MaterialCategory,
              baseColor: SIMD3<Float>, metallic: Float, roughness: Float,
              clearcoat: Float = 0, transmission: Float = 0, finish: String) {
    self.id = id
    self.name = name
    self.englishName = englishName
    self.category = category
    self.baseColor = baseColor
    self.metallic = metallic
    self.roughness = roughness
    self.clearcoat = clearcoat
    self.transmission = transmission
    self.finish = finish
  }
}

/// 20 个内置 PBR 预设（07 §3.2）
public enum MaterialLibrary {
  public static let all: [MaterialPreset] = [
    MaterialPreset(id: "mat_abs_gray", name: "ABS 灰", englishName: "ABS Gray", category: .plastic,
                   baseColor: [0.82, 0.84, 0.86], metallic: 0, roughness: 0.42, finish: "标准"),
    MaterialPreset(id: "mat_abs_white", name: "ABS 白", englishName: "ABS White", category: .plastic,
                   baseColor: [0.93, 0.93, 0.92], metallic: 0, roughness: 0.38, finish: "标准"),
    MaterialPreset(id: "mat_pvc_cream", name: "PVC 米白", englishName: "PVC Cream", category: .plastic,
                   baseColor: [0.90, 0.89, 0.84], metallic: 0, roughness: 0.35, finish: "雾面"),
    MaterialPreset(id: "mat_piano_black", name: "钢琴黑", englishName: "Piano Black", category: .plastic,
                   baseColor: [0.02, 0.02, 0.025], metallic: 0, roughness: 0.08, clearcoat: 1.0, finish: "光面"),
    MaterialPreset(id: "mat_silicone", name: "硅胶", englishName: "Silicone", category: .plastic,
                   baseColor: [0.35, 0.37, 0.38], metallic: 0, roughness: 0.65, finish: "雾面"),
    MaterialPreset(id: "mat_rubber", name: "橡胶", englishName: "Rubber", category: .plastic,
                   baseColor: [0.05, 0.05, 0.055], metallic: 0, roughness: 0.85, finish: "哑光"),

    MaterialPreset(id: "mat_anodized_aluminum", name: "阳极氧化铝", englishName: "Anodized Aluminum",
                   category: .metal, baseColor: [0.91, 0.92, 0.93], metallic: 1, roughness: 0.35, finish: "喷砂"),
    MaterialPreset(id: "mat_stainless", name: "不锈钢", englishName: "Stainless Steel", category: .metal,
                   baseColor: [0.78, 0.78, 0.79], metallic: 1, roughness: 0.22, finish: "光面"),
    MaterialPreset(id: "mat_brass", name: "黄铜", englishName: "Brass", category: .metal,
                   baseColor: [0.95, 0.78, 0.42], metallic: 1, roughness: 0.28, finish: "光面"),
    MaterialPreset(id: "mat_cast_aluminum", name: "铸铝", englishName: "Cast Aluminum", category: .metal,
                   baseColor: [0.72, 0.73, 0.74], metallic: 1, roughness: 0.55, finish: "砂面"),
    MaterialPreset(id: "mat_titanium", name: "钛", englishName: "Titanium", category: .metal,
                   baseColor: [0.62, 0.60, 0.58], metallic: 1, roughness: 0.30, finish: "标准"),

    MaterialPreset(id: "mat_oak", name: "橡木", englishName: "Oak", category: .wood,
                   baseColor: [0.55, 0.38, 0.22], metallic: 0, roughness: 0.55, finish: "木纹"),
    MaterialPreset(id: "mat_ash", name: "白蜡木", englishName: "Ash", category: .wood,
                   baseColor: [0.72, 0.60, 0.42], metallic: 0, roughness: 0.52, finish: "木纹"),
    MaterialPreset(id: "mat_walnut", name: "胡桃木", englishName: "Walnut", category: .wood,
                   baseColor: [0.36, 0.22, 0.14], metallic: 0, roughness: 0.48, finish: "木纹"),
    MaterialPreset(id: "mat_birch", name: "桦木", englishName: "Birch", category: .wood,
                   baseColor: [0.78, 0.68, 0.52], metallic: 0, roughness: 0.50, finish: "木纹"),

    MaterialPreset(id: "mat_glass", name: "玻璃", englishName: "Glass", category: .other,
                   baseColor: [0.95, 0.97, 0.98], metallic: 0, roughness: 0.03, transmission: 0.95, finish: "透明"),
    MaterialPreset(id: "mat_ceramic_white", name: "陶瓷白", englishName: "Ceramic White", category: .other,
                   baseColor: [0.92, 0.92, 0.90], metallic: 0, roughness: 0.15, clearcoat: 0.6, finish: "光面"),
    MaterialPreset(id: "mat_carbon", name: "碳纤维", englishName: "Carbon Fiber", category: .other,
                   baseColor: [0.03, 0.03, 0.035], metallic: 0, roughness: 0.30, clearcoat: 0.8, finish: "编织"),
    MaterialPreset(id: "mat_concrete", name: "混凝土", englishName: "Concrete", category: .other,
                   baseColor: [0.55, 0.54, 0.52], metallic: 0, roughness: 0.80, finish: "颗粒"),
    MaterialPreset(id: "mat_matte_paint", name: "哑光漆", englishName: "Matte Paint", category: .other,
                   baseColor: [0.20, 0.32, 0.55], metallic: 0, roughness: 0.60, finish: "哑光"),
  ]

  public static func material(id: String) -> MaterialPreset? {
    all.first { $0.id == id }
  }

  public static let `default` = all[0]

  public static func grouped() -> [MaterialGroup] {
    MaterialCategory.allCases.map { category in
      MaterialGroup(category: category, items: all.filter { $0.category == category })
    }
  }
}

public struct MaterialGroup: Identifiable, Sendable {
  public let category: MaterialCategory
  public let items: [MaterialPreset]
  public var id: String { category.rawValue }
}

// MARK: - 环境（07 §4.5）

public struct EnvironmentPreset: Identifiable, Hashable, Sendable {
  public let id: String
  public let name: String
  public let detail: String
  public let background: SIMD3<Float>

  public static let all: [EnvironmentPreset] = [
    .init(id: "studio_soft", name: "柔光影棚", detail: "HDRI + 三点光", background: [0.92, 0.92, 0.93]),
    .init(id: "studio_hard", name: "硬光影棚", detail: "强对比 HDRI", background: [0.85, 0.85, 0.86]),
    .init(id: "studio_dark", name: "暗色影棚", detail: "低 key", background: [0.16, 0.16, 0.18]),
    .init(id: "sky_gradient", name: "渐变天光", detail: "解析渐变 + 弱 HDRI", background: [0.78, 0.84, 0.92]),
    .init(id: "overcast", name: "户外阴天", detail: "HDRI", background: [0.86, 0.88, 0.90]),
    .init(id: "product_white", name: "产品白底", detail: "白背景 + 柔光箱", background: [0.98, 0.98, 0.98]),
  ]
}

public enum BackgroundMode: String, CaseIterable, Sendable {
  case hdri = "HDRI"
  case solid = "纯色"
  case gradient = "渐变"
  case transparent = "透明"
}

public struct EnvironmentState: Sendable, Equatable {
  public var presetID: String = "studio_soft"
  public var rotation: Double = 0.35
  public var intensity: Double = 1.0
  public var backgroundBlur: Double = 0.2
  public var background: BackgroundMode = .gradient
  public var shadow: Bool = true
  public var contactShadow: Bool = true
  public var ambientOcclusion: Bool = false
  public var studioKey: Double = 1.0
  public var studioFill: Double = 0.4
  public var studioRim: Double = 0.6

  public init() {}
}
