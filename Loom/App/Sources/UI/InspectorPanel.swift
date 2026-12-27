import SwiftUI
import simd

/// 右侧检查器 336 pt：材料 / 环境 / 相机 三 Tab（07 §6）
@MainActor
struct InspectorPanel: View {
  @EnvironmentObject private var model: DocumentModel

  var body: some View {
    VStack(spacing: 0) {
      tabBar
        .padding(.top, 10)
        .padding(.bottom, 8)

      Divider().overlay(Theme.separator)

      ScrollView(.vertical, showsIndicators: false) {
        VStack(spacing: 0) {
          switch model.inspectorTab {
          case .materials: materialsTab
          case .environment: environmentTab
          case .camera: cameraTab
          }
        }
        .padding(12)
      }
    }
    .frame(width: 336)
    .panel(border: Theme.panelBorder)
  }

  private var tabBar: some View {
    HStack(spacing: 4) {
      ForEach(DocumentModel.InspectorTab.allCases) { tab in
        Button {
          model.inspectorTab = tab
        } label: {
          Text(tab.title)
            .font(.system(size: 12, weight: .medium))
            .foregroundStyle(model.inspectorTab == tab ? Theme.ink : Theme.inkDim)
            .frame(maxWidth: .infinity)
            .frame(height: 26)
            .background(
              RoundedRectangle(cornerRadius: 13, style: .continuous)
                .fill(model.inspectorTab == tab ? Color.white : .clear)
                .shadow(color: model.inspectorTab == tab ? .black.opacity(0.10) : .clear, radius: 4, y: 1)
            )
        }
        .buttonStyle(.plain)
      }
    }
    .padding(2)
    .frame(width: 190, height: 30)
    .background(RoundedRectangle(cornerRadius: 15).fill(Theme.field))
  }

  // MARK: - 材料

  private var materialsTab: some View {
    VStack(alignment: .leading, spacing: 10) {
      HStack(spacing: 6) {
        Image(systemName: "magnifyingglass")
          .font(.system(size: 12))
          .foregroundStyle(Theme.inkDim)
        TextField("搜索材料", text: $model.materialSearch)
          .textFieldStyle(.plain)
          .font(.system(size: 12))
      }
      .padding(.horizontal, 12)
      .frame(height: 32)
      .background(RoundedRectangle(cornerRadius: 16).fill(Theme.field))

      HStack {
        Text("自定义").font(.system(size: 11.5)).foregroundStyle(Theme.ink)
        Spacer()
        Text("导入…").font(.system(size: 11.5)).foregroundStyle(Theme.accent)
      }

      ForEach(MaterialLibrary.grouped()) { group in
        let items = group.items.filter { matches($0) }
        if !items.isEmpty {
          HStack {
            Text(group.category.title)
              .font(.system(size: 11.5, weight: .medium))
              .foregroundStyle(Theme.ink)
            Spacer()
            Image(systemName: "chevron.down")
              .font(.system(size: 9, weight: .semibold))
              .foregroundStyle(Theme.inkDim)
          }
          .padding(.top, 4)

          LazyVGrid(columns: [GridItem(.fixed(152), spacing: 8), GridItem(.fixed(152), spacing: 8)],
                    spacing: 8) {
            ForEach(items) { preset in
              MaterialCard(preset: preset,
                           selected: isSelected(preset),
                           action: { model.applyMaterial(preset) })
            }
          }
        }
      }
    }
  }

  private func matches(_ preset: MaterialPreset) -> Bool {
    let query = model.materialSearch.trimmingCharacters(in: .whitespaces)
    guard !query.isEmpty else { return true }
    return preset.name.localizedCaseInsensitiveContains(query)
      || preset.englishName.localizedCaseInsensitiveContains(query)
  }

  private func isSelected(_ preset: MaterialPreset) -> Bool {
    if let selection = model.selection,
       let current = model.materialByBody[selection.bodyId] {
      return current.id == preset.id
    }
    return false
  }

  // MARK: - 环境

  private var environmentTab: some View {
    VStack(alignment: .leading, spacing: 10) {
      Text("工作室")
        .font(.system(size: 11))
        .foregroundStyle(Theme.inkDim)

      ForEach(EnvironmentPreset.all) { preset in
        Button {
          model.environment.presetID = preset.id
          model.statusMessage = "环境：\(preset.name)（视图状态，不进撤销栈）"
        } label: {
          HStack(spacing: 10) {
            Circle()
              .fill(LinearGradient(colors: [Color.white,
                                            Color(red: Double(preset.background.x),
                                                  green: Double(preset.background.y),
                                                  blue: Double(preset.background.z))],
                                   startPoint: .topLeading, endPoint: .bottomTrailing))
              .frame(width: 80, height: 80)
              .overlay(Circle().strokeBorder(Theme.separator))
            VStack(alignment: .leading, spacing: 3) {
              Text(preset.name).font(.system(size: 11.5, weight: .medium)).foregroundStyle(Theme.ink)
              Text(preset.detail).font(.system(size: 9.5)).foregroundStyle(Theme.inkDim)
              Spacer(minLength: 0)
            }
            .frame(height: 80)
            Spacer(minLength: 0)
          }
          .padding(10)
          .frame(width: 312, height: 100)
          .background(RoundedRectangle(cornerRadius: 10).fill(.white))
          .overlay(
            RoundedRectangle(cornerRadius: 10)
              .strokeBorder(model.environment.presetID == preset.id ? Theme.accentDeep : Theme.separator,
                            lineWidth: model.environment.presetID == preset.id ? 2 : 1)
          )
        }
        .buttonStyle(.plain)
      }

      Text("背景").font(.system(size: 11)).foregroundStyle(Theme.inkDim)
      Picker("背景", selection: $model.environment.background) {
        ForEach(BackgroundMode.allCases, id: \.self) { mode in
          Text(mode.rawValue).tag(mode)
        }
      }
      .pickerStyle(.segmented)

      sliderRow("旋转", value: $model.environment.rotation, range: 0...360, suffix: "°")
      sliderRow("强度", value: $model.environment.intensity, range: 0...2, suffix: "")
      sliderRow("背景模糊", value: $model.environment.backgroundBlur, range: 0...1, suffix: "")

      Text("阴影").font(.system(size: 11)).foregroundStyle(Theme.inkDim)
      toggleRow("主光阴影", isOn: $model.environment.shadow)
      toggleRow("接触阴影", isOn: $model.environment.contactShadow)
      toggleRow("环境遮蔽", isOn: $model.environment.ambientOcclusion)

      Text("影棚灯").font(.system(size: 11)).foregroundStyle(Theme.inkDim)
      sliderRow("Key", value: $model.environment.studioKey, range: 0...2, suffix: "")
      sliderRow("Fill", value: $model.environment.studioFill, range: 0...2, suffix: "")
      sliderRow("Rim", value: $model.environment.studioRim, range: 0...2, suffix: "")
    }
  }

  private func toggleRow(_ title: String, isOn: Binding<Bool>) -> some View {
    Toggle(isOn: isOn) {
      Text(title).font(.system(size: 11.5)).foregroundStyle(Theme.ink)
    }
    .toggleStyle(.switch)
    .tint(Theme.accentDeep)
  }

  // MARK: - 相机

  private var cameraTab: some View {
    VStack(alignment: .leading, spacing: 0) {
      Picker("投影", selection: $model.camera.projection) {
        Text("透视").tag(Projection.perspective)
        Text("正交").tag(Projection.orthographic)
      }
      .pickerStyle(.segmented)
      .padding(.bottom, 8)

      cameraRow("视野", value: $model.camera.fovDeg, range: 15...74,
                display: String(format: "%.1f°", model.camera.fovDeg))
      cameraRow("焦距", value: Binding(
        get: { model.camera.focalLengthMM },
        set: { model.camera.fovDeg = CameraState.fovDeg(forFocalLength: min(max($0, 24), 135)) }
      ), range: 24...135, display: String(format: "%.0fmm", model.camera.focalLengthMM))

      if model.camera.projection == .orthographic {
        cameraRow("正交高度", value: $model.camera.orthoHeight, range: 20...3000,
                  display: String(format: "%.0f", model.camera.orthoHeight))
      }

      cameraRow("光圈", value: $model.camera.aperture, range: 1.4...22,
                display: String(format: "f%.1f", model.camera.aperture))
      cameraRow("曝光", value: $model.camera.exposureEV, range: -3...3,
                display: String(format: "%.1f EV", model.camera.exposureEV))
      cameraRow("白平衡", value: $model.camera.whiteBalanceK, range: 2500...10000,
                display: String(format: "%.0fK", model.camera.whiteBalanceK))

      HStack {
        Text("景深").font(.system(size: 11.5)).foregroundStyle(Theme.ink)
        Spacer()
        Toggle("", isOn: $model.camera.dofEnabled)
          .labelsHidden()
          .toggleStyle(.switch)
          .tint(Theme.accentDeep)
      }
      .frame(height: 52)

      Text("用手指点击模型上的任何位置来移动源点。")
        .font(.system(size: 10))
        .foregroundStyle(Theme.inkDim)
        .padding(.top, 4)

      Divider().overlay(Theme.separator).padding(.vertical, 8)

      HStack(spacing: 8) {
        Button("保存当前视图") { model.statusMessage = "视图保存在 M4 接入" }
          .font(.system(size: 11.5))
        Spacer()
        Button("适应视图") { model.fitView() }
          .font(.system(size: 11.5))
      }
      .buttonStyle(.borderless)
    }
  }

  private func cameraRow(_ title: String, value: Binding<Double>,
                         range: ClosedRange<Double>, display: String) -> some View {
    HStack(spacing: 10) {
      Text(title)
        .font(.system(size: 11.5))
        .foregroundStyle(Theme.ink)
        .frame(width: 58, alignment: .leading)
      TokenSlider(value: value, range: range)
      ValueBox(text: display)
    }
    .frame(height: 52)
  }

  private func sliderRow(_ title: String, value: Binding<Double>,
                         range: ClosedRange<Double>, suffix: String) -> some View {
    HStack(spacing: 10) {
      Text(title)
        .font(.system(size: 11.5))
        .foregroundStyle(Theme.ink)
        .frame(width: 58, alignment: .leading)
      TokenSlider(value: value, range: range)
      ValueBox(text: String(format: "%.1f\(suffix)", value.wrappedValue))
    }
    .frame(height: 44)
  }
}

// MARK: - 材料卡（152×170，预览球 110）

struct MaterialCard: View {
  let preset: MaterialPreset
  let selected: Bool
  let action: () -> Void

  var body: some View {
    Button(action: action) {
      VStack(spacing: 6) {
        Circle()
          .fill(RadialGradient(colors: [
            Color(red: Double(preset.baseColor.x), green: Double(preset.baseColor.y),
                  blue: Double(preset.baseColor.z)).opacity(0.95),
            Color(red: Double(preset.baseColor.x) * 0.55,
                  green: Double(preset.baseColor.y) * 0.55,
                  blue: Double(preset.baseColor.z) * 0.55),
          ], center: .init(x: 0.34, y: 0.28), startRadius: 2, endRadius: 56))
          .frame(width: 110, height: 110)
          .overlay(Circle().strokeBorder(Theme.separator, lineWidth: 1))
          .padding(.top, 6)

        Text(preset.finish)
          .font(.system(size: 10))
          .foregroundStyle(Theme.inkDim)
        Text(preset.name)
          .font(.system(size: 11, weight: .semibold))
          .foregroundStyle(Theme.ink)
          .lineLimit(1)
      }
      .frame(width: 152, height: 170)
      .background(RoundedRectangle(cornerRadius: 10).fill(.white))
      .overlay(
        RoundedRectangle(cornerRadius: 10)
          .strokeBorder(selected ? Theme.selectBorder : Theme.separator, lineWidth: selected ? 2 : 1)
      )
    }
    .buttonStyle(.plain)
    .accessibilityLabel("\(preset.name)，\(preset.category.title)，\(selected ? "已应用" : "未应用")")
  }
}
