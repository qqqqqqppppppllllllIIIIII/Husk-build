import SwiftUI
import simd

// MARK: - 顶部

struct ProjectCapsule: View {
  var title: String
  var onMore: () -> Void

  var body: some View {
    HStack(spacing: 8) {
      Image(systemName: "house")
        .font(.system(size: 13, weight: .medium))
        .foregroundStyle(Theme.ink)
      Text(title)
        .font(.system(size: 13, weight: .medium))
        .foregroundStyle(Theme.ink)
        .lineLimit(1)
      Spacer(minLength: 0)
      Button(action: onMore) {
        Image(systemName: "ellipsis")
          .font(.system(size: 13, weight: .semibold))
          .foregroundStyle(Theme.ink)
          .frame(width: 26, height: 26)
      }
      .buttonStyle(.plain)
    }
    .padding(.horizontal, 12)
    .frame(width: 244, height: 38)
    .panel(radius: 19)
  }
}

struct HintBar: View {
  var text: String

  var body: some View {
    HStack(spacing: 6) {
      Image(systemName: "play.fill")
        .font(.system(size: 9))
        .foregroundStyle(Theme.inkDim)
      Text(text)
        .font(.system(size: 12.5))
        .foregroundStyle(Theme.ink)
        .lineLimit(1)
      Spacer(minLength: 0)
      Image(systemName: "chevron.up")
        .font(.system(size: 10, weight: .semibold))
        .foregroundStyle(Theme.inkDim)
    }
    .padding(.horizontal, 12)
    .frame(maxWidth: 336)
    .frame(height: 46)
    .panel(radius: 12)
  }
}

// MARK: - 左侧工具

@MainActor
struct ToolColumn: View {
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    VStack(spacing: 2) {
      ForEach(DocumentModel.Tool.allCases) { tool in
        Button {
          model.activeTool = tool
          model.expandedTool = (model.expandedTool == tool) ? nil : tool
          model.statusMessage = tool.title
        } label: {
          ToolGlyph(symbol: tool.symbol, active: model.activeTool == tool)
            .frame(width: 44, height: 44)
            .background(
              RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(model.activeTool == tool ? Theme.field : .clear)
            )
        }
        .buttonStyle(.plain)
        .accessibilityLabel(tool.title)
      }
    }
    .padding(.vertical, 4)
    .frame(width: 44)
    .panel(radius: 12)
  }
}

@MainActor
struct FlyoutPanel: View {
  @EnvironmentObject private var model: DocumentModel
  let tool: DocumentModel.Tool

  private var actions: [(String, String, () -> Void)] {
    switch tool {
    case .primitive:
      return [
        ("长方体", "cube", { Task { await model.addBox() } }),
        ("圆柱", "cylinder", { Task { await model.addCylinder() } }),
      ]
    case .boolean:
      return [
        ("并集", "plus.circle", { Task { await model.boolean(.fuse) } }),
        ("差集", "minus.circle", { Task { await model.boolean(.cut) } }),
        ("交集", "circle.circle", { Task { await model.boolean(.common) } }),
      ]
    case .select:
      return [("适应视图", "viewfinder", { model.fitView() })]
    default:
      return [("M1 接入", "hourglass", { model.statusMessage = "\(tool.title)在 M1/M2 里程碑实现" })]
    }
  }

  var body: some View {
    VStack(alignment: .leading, spacing: 2) {
      ForEach(actions.indices, id: \.self) { index in
        let action = actions[index]
        Button(action: action.2) {
          HStack(spacing: 8) {
            Image(systemName: action.1)
              .font(.system(size: 13))
              .frame(width: 18)
            Text(action.0)
              .font(.system(size: 12))
            Spacer(minLength: 0)
          }
          .foregroundStyle(Theme.ink)
          .padding(.horizontal, 10)
          .frame(height: 36)
        }
        .buttonStyle(.plain)
      }
    }
    .padding(.vertical, 6)
    .frame(width: 132)
    .panel(radius: 12)
  }
}

// MARK: - 撤销 / 重做

@MainActor
struct UndoRedoCluster: View {
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    HStack(spacing: 8) {
      circleButton(symbol: "arrow.uturn.backward", enabled: model.canUndo) {
        Task { await model.undo() }
      }
      circleButton(symbol: "arrow.uturn.forward", enabled: model.canRedo) {
        Task { await model.redo() }
      }
    }
  }

  private func circleButton(symbol: String, enabled: Bool, action: @escaping () -> Void) -> some View {
    Button(action: action) {
      Image(systemName: symbol)
        .font(.system(size: 15, weight: .medium))
        .foregroundStyle(enabled ? Theme.ink : Theme.inkDim.opacity(0.5))
        .frame(width: 40, height: 40)
        .background(Circle().fill(Theme.panel))
        .overlay(Circle().strokeBorder(Theme.separator, lineWidth: 1))
        .shadow(color: Theme.shadow, radius: 8, y: 4)
    }
    .buttonStyle(.plain)
    .disabled(!enabled)
  }
}

// MARK: - 轴向标尺

struct AxisGizmo: View {
  var yaw: Double
  var pitch: Double

  var body: some View {
    let basis = AxisGizmo.basis(yaw: yaw, pitch: pitch)
    Canvas { context, size in
      let center = CGPoint(x: size.width / 2, y: size.height / 2)
      let radius = min(size.width, size.height) / 2 - 8
      let axes: [(SIMD3<Double>, Color, String)] = [
        (SIMD3(1, 0, 0), Color(hex: 0xD0453B), "X"),
        (SIMD3(0, 1, 0), Color(hex: 0x4A9C4A), "Y"),
        (SIMD3(0, 0, 1), Color(hex: 0x2F5BFF), "Z"),
      ]
      for (axis, color, label) in axes {
        let sx = simd_dot(axis, basis.right)
        let sy = -simd_dot(axis, basis.up)
        let end = CGPoint(x: center.x + CGFloat(sx * radius),
                          y: center.y + CGFloat(sy * radius))
        var path = Path()
        path.move(to: center)
        path.addLine(to: end)
        context.stroke(path, with: .color(color), lineWidth: 1.6)
        let text = Text(label).font(.system(size: 9, weight: .semibold)).foregroundStyle(color)
        context.draw(text, at: CGPoint(x: end.x + CGFloat(sx) * 7,
                                       y: end.y + CGFloat(sy) * 7))
      }
    }
    .frame(width: 54, height: 54)
  }

  static func basis(yaw: Double, pitch: Double) -> (right: SIMD3<Double>, up: SIMD3<Double>) {
    let cp = cos(pitch), sp = sin(pitch)
    let forward = -SIMD3<Double>(cp * cos(yaw), cp * sin(yaw), sp)
    var right = simd_cross(forward, SIMD3<Double>(0, 0, 1))
    if simd_length(right) < 1e-6 { right = SIMD3<Double>(0, 1, 0) }
    right = simd_normalize(right)
    let up = simd_cross(right, forward)
    return (right, up)
  }
}

// MARK: - 视图方块（07 §5.5）

@MainActor
struct ViewCube: View {
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    ZStack {
      RoundedRectangle(cornerRadius: 10, style: .continuous)
        .fill(Theme.panel)
        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(Theme.separator, lineWidth: 1))

      VStack(spacing: 0) {
        cubeFace("上", .top)
        HStack(spacing: 0) {
          cubeFace("前", .front)
          cubeFace("右", .right)
        }
      }
      .padding(4)
    }
    .frame(width: 56, height: 56)
    .gesture(
      DragGesture(minimumDistance: 2)
        .onChanged { value in
          model.camera.yaw += Double(value.translation.width) * 0.01
          model.camera.pitch = min(max(model.camera.pitch + Double(value.translation.height) * 0.01,
                                       -1.5533), 1.5533)
        }
    )
    .accessibilityLabel("视图方块")
  }

  private func cubeFace(_ title: String, _ preset: ViewPreset) -> some View {
    Button {
      model.applyView(preset)
      model.statusMessage = "视图：\(preset.title)"
    } label: {
      Text(title)
        .font(.system(size: 9, weight: .medium))
        .foregroundStyle(Theme.ink)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Theme.field.opacity(0.85))
    }
    .buttonStyle(.plain)
  }
}

// MARK: - 右侧栏

@MainActor
struct RightRail: View {
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    VStack(spacing: 0) {
      railButton("1 毫米", systemImage: nil) { model.statusMessage = "单位：毫米（内部 mm，double）" }
      railButton(nil, systemImage: "ruler") { model.statusMessage = "标尺在 M1 接入" }
      railButton(nil, systemImage: "circle.grid.2x2") {
        model.inspectorTab = .materials
        model.inspectorOpen = true
      }
      railButton(nil, systemImage: "camera") {
        model.inspectorTab = .camera
        model.inspectorOpen = true
      }
      railButton(nil, systemImage: "ellipsis") { model.statusMessage = "更多（M1）" }
    }
    .padding(.vertical, 4)
    .frame(width: 44)
    .panel(radius: 12)
  }

  private func railButton(_ text: String?, systemImage: String?,
                          action: @escaping () -> Void) -> some View {
    Button(action: action) {
      Group {
        if let systemImage {
          Image(systemName: systemImage).font(.system(size: 15))
        } else {
          Text(text ?? "").font(.system(size: 8.5, weight: .medium))
        }
      }
      .foregroundStyle(Theme.ink)
      .frame(width: 44, height: 40)
    }
    .buttonStyle(.plain)
  }
}

// MARK: - 忙碌指示（不用 ProgressView：模拟器上其样式元数据会崩）

@MainActor
struct BusyDot: View {
  @State private var on = false

  var body: some View {
    Circle()
      .fill(Theme.accent)
      .frame(width: 6, height: 6)
      .opacity(on ? 1 : 0.2)
      .animation(.easeInOut(duration: 0.6).repeatForever(autoreverses: true), value: on)
      .onAppear { on = true }
  }
}
