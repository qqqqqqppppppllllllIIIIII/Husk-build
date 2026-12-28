import SwiftUI

@MainActor
struct WorkbenchView: View {
  /// false 时跳过 bootstrap（CI 分层探测用）
  var bootstraps: Bool = true
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    ZStack {
      Theme.canvasTop.ignoresSafeArea()

      CanvasHost(meshes: model.meshes,
                 materials: model.materialByBody,
                 selection: model.selection,
                 camera: model.camera,
                 environment: model.environment,
                 onSelect: { model.select($0) },
                 onCameraChange: { model.camera = $0 })
        .ignoresSafeArea()

      overlays
    }
    .task { if bootstraps { await model.bootstrap() } }
    .animation(.easeOut(duration: 0.2), value: model.inspectorOpen)
    .animation(.easeOut(duration: 0.15), value: model.expandedTool)
  }

  private var overlays: some View {
    ZStack {
      // 顶部：项目胶囊 + 提示条
      VStack(spacing: 6) {
        ProjectCapsule(title: "未命名项目") {
          model.statusMessage = "项目菜单在 M4 接入"
        }
        HintBar(text: model.selectionSummary)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
      .padding(.top, 10)

      // 左上：视图菜单 / 图层 / 工具列 + 飞出列
      VStack(alignment: .leading, spacing: 8) {
        iconButton("circle.hexagongrid") {
          model.statusMessage = "视图菜单：投影 / 显示模式（M3）"
        }
        iconButton("square.stack.3d.up") {
          model.statusMessage = "项目 / 图层抽屉（M4）"
        }
        HStack(alignment: .top, spacing: 6) {
          ToolColumn()
          if let expanded = model.expandedTool {
            FlyoutPanel(tool: expanded)
          }
        }
        .padding(.top, 12)
        Spacer(minLength: 0)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
      .padding(.leading, 12)
      .padding(.top, 10)

      // 右上：轴向标尺 + 视图方块 + 右侧栏（检查器打开时左移 344）
      HStack(alignment: .top, spacing: 10) {
        AxisGizmo(yaw: model.camera.yaw, pitch: model.camera.pitch)
        ViewCube()
        RightRail()
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topTrailing)
      .padding(.top, 10)
      .padding(.trailing, model.inspectorOpen ? 336 + 18 : 12)

      if model.inspectorOpen {
        InspectorPanel()
          .padding(.top, 10)
          .padding(.trailing, 8)
          .padding(.bottom, 10)
          .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topTrailing)
          .transition(.move(edge: .trailing))
      }

      // 底部：撤销/重做 + 计数
      HStack {
        UndoRedoCluster()
        Spacer(minLength: 8)
        VStack(spacing: 2) {
          Text(model.selectionSummary)
            .font(.system(size: 11))
            .foregroundStyle(Theme.inkDim)
          if model.isBusy {
            ProgressView().controlSize(.mini)
          }
        }
        Spacer(minLength: 8)
        Color.clear.frame(width: 88, height: 40)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottom)
      .padding(.horizontal, 12)
      .padding(.bottom, 8)

      // 底部状态条
      VStack {
        Spacer()
        HStack(spacing: 10) {
          Text(model.statusMessage)
            .font(.system(size: 10.5))
            .foregroundStyle(Theme.inkDim)
            .lineLimit(1)
          Spacer(minLength: 0)
          Text("\(model.triangleCount) 三角面 · OCCT \(model.engineVersion)")
            .font(.system(size: 10.5, design: .monospaced))
            .foregroundStyle(Theme.inkDim)
        }
        .padding(.horizontal, 14)
        .frame(height: 26)
        .background(Theme.panel.opacity(0.9))
      }
      .allowsHitTesting(false)
    }
  }

  private func iconButton(_ symbol: String, action: @escaping () -> Void) -> some View {
    Button(action: action) {
      Image(systemName: symbol)
        .font(.system(size: 14))
        .foregroundStyle(Theme.ink)
        .frame(width: 32, height: 32)
        .panel(radius: 8)
    }
    .buttonStyle(.plain)
  }
}
