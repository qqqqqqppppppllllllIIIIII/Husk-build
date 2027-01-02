import SwiftUI
import UniformTypeIdentifiers
import Network

struct PhoneLinkView: View {
  @EnvironmentObject private var settings: AppSettings
  @EnvironmentObject private var pairing: PairingStore
  @State private var showPicker = false
  @State private var pending: URL?
  @State private var showHint = false
  @State private var checking = false
  @State private var checkResult: String?
  @State private var message: String?
  @State private var petOverlay = true
  @State private var keepAfterTask = true
  @State private var returnAfterTask = true

  var body: some View {
    ZStack {
      PageBackground()
      ContentWidth {
        CardGroup {
          HStack(spacing: 14) {
            AgentIcon(symbol: "iphone.gen3", tint: Palette.accent)
            VStack(alignment: .leading, spacing: 3) {
              Text("手机操控")
                .font(.system(size: 15, weight: .medium))
                .foregroundStyle(Palette.title)
              Text(settings.phoneControl
                   ? "运行时未就绪，请检查本机引擎和开发者环境配置。"
                   : "关着。打开后才能让主机在这台手机上读屏点按。")
                .font(.system(size: 12))
                .foregroundStyle(Palette.faint)
            }
            Spacer()
            Toggle("", isOn: $settings.phoneControl)
              .labelsHidden()
              .tint(Palette.accent)
              .disabled(!pairing.status.present)
          }
          .padding(.horizontal, 16)
          .padding(.vertical, 13)
        }

        SectionLabel(text: "本机连接")

        CardGroup {
          step(number: 1, title: "导入配对凭据", subtitle: pairing.status.subtitle) {
            Button("导入") { showPicker = true }
              .font(.system(size: 13, weight: .medium))
              .padding(.horizontal, 14)
              .padding(.vertical, 6)
              .background(Color.white.opacity(0.1), in: Capsule())
              .foregroundStyle(Palette.title)
              .buttonStyle(.plain)
          }

          RowDivider()
          Button {
            withAnimation { showHint.toggle() }
          } label: {
            HStack {
              Text("无法选择配对文件？")
                .font(.system(size: 13))
                .foregroundStyle(Palette.body)
              Spacer()
              Image(systemName: showHint ? "chevron.up" : "chevron.down")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Palette.faint)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
          }
          .buttonStyle(.plain)

          if showHint {
            VStack(alignment: .leading, spacing: 8) {
              hint("• 用 Mac 或 Windows 电脑生成远程配对文件（.plist），扩展名必须保留。")
              hint("• 也可以在「文件」App 里把文件放进「我的 iPhone › DSH Go」，改名 pairingFile.plist，回来点「迁移」。")
              hint("• 电脑上要装 Apple 的开发者组件；文件只在导入时读取一次。")
              if pairing.legacyFile != nil {
                HStack(spacing: 10) {
                  Text("发现旧版本留下的配对文件")
                    .font(.system(size: 12))
                    .foregroundStyle(Palette.body)
                  Spacer()
                  Button("迁移") {
                    do {
                      let summary = try pairing.migrateLegacy()
                      message = "已迁移：\(summary.identifier)"
                    } catch {
                      message = (error as? LocalizedError)?.errorDescription ?? "迁移失败"
                    }
                  }
                  .font(.system(size: 12, weight: .semibold))
                  .foregroundStyle(Palette.accent)
                  .buttonStyle(.plain)
                }
                .padding(.top, 2)
              }
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 14)
          }

          RowDivider()
          step(number: 2, title: "打开开发者连接",
               subtitle: pairing.status.present ? "关掉会立刻停下手机任务。" : "先导入配对凭据。") {
            Toggle("", isOn: $settings.phoneControl)
              .labelsHidden()
              .tint(Palette.accent)
              .disabled(!pairing.status.present)
          }

          RowDivider()
          step(number: 3, title: "检查连接", subtitle: "确认 VPN、配对和开发者服务都通") {
            Button(checking ? "检查中…" : "检查") { runCheck() }
              .font(.system(size: 13, weight: .medium))
              .padding(.horizontal, 14)
              .padding(.vertical, 6)
              .background(Color.white.opacity(0.1), in: Capsule())
              .foregroundStyle(pairing.status.present ? Palette.title : Palette.faint)
              .buttonStyle(.plain)
              .disabled(checking || !pairing.status.present)
          }
        }

        Text("用这台手机自己的开发者服务读屏和点按，不用连电脑。先开启开发者模式，并接通本机回环 VPN。每个任务授权一次，最长 30 分钟。")
          .font(.system(size: 11))
          .foregroundStyle(Palette.faint)
          .padding(.horizontal, 4)

        if let checkResult {
          Text(checkResult)
            .font(.system(size: 12))
            .foregroundStyle(Palette.body)
            .padding(.horizontal, 4)
        }

        CardGroup {
          HStack(spacing: 14) {
            AgentIcon(symbol: "picture.in.picture", tint: Palette.body)
            VStack(alignment: .leading, spacing: 2) {
              Text("宠物画中画")
                .font(.system(size: 15))
                .foregroundStyle(Palette.title)
              Text("已就绪，手机任务开始时出现")
                .font(.system(size: 12))
                .foregroundStyle(Palette.faint)
            }
            Spacer()
            Toggle("", isOn: $petOverlay)
              .labelsHidden()
              .tint(Palette.accent)
          }
          .padding(.horizontal, 16)
          .padding(.vertical, 13)

          RowDivider()
          HStack(spacing: 14) {
            AgentIcon(symbol: "pin", tint: Palette.body)
            Text("任务结束后也留着")
              .font(.system(size: 15))
              .foregroundStyle(Palette.title)
            Spacer()
            Toggle("", isOn: $keepAfterTask)
              .labelsHidden()
              .tint(Palette.accent)
          }
          .padding(.horizontal, 16)
          .padding(.vertical, 13)
        }

        Text("开着宠物小窗，App 在后台更不容易被关闭。手机操控不需要它。")
          .font(.system(size: 11))
          .foregroundStyle(Palette.faint)
          .padding(.horizontal, 4)

        CardGroup {
          HStack(spacing: 14) {
            AgentIcon(symbol: "arrow.uturn.left", tint: Palette.body)
            Text("完成后返回 DSH Go")
              .font(.system(size: 15))
              .foregroundStyle(Palette.title)
            Spacer()
            Toggle("", isOn: $returnAfterTask)
              .labelsHidden()
              .tint(Palette.accent)
          }
          .padding(.horizontal, 16)
          .padding(.vertical, 13)
        }
      }
    }
    .navigationTitle("手机操控")
    .navigationBarTitleDisplayMode(.inline)
    .sheet(isPresented: $showPicker) {
      PairingFilePicker { url in
        showPicker = false
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { pending = url }
      }
    }
    .confirmationDialog("把这份凭据放在哪？", isPresented: Binding(
      get: { pending != nil },
      set: { if !$0 { pending = nil } }
    ), titleVisibility: .visible) {
      Button("记住在这台手机上") { store(.device) }
      Button("只用这一次") { store(.session) }
      Button("取消", role: .cancel) { pending = nil }
    } message: {
      Text("「记住」需要先设置锁屏密码，凭据存在钥匙串里；「只用一次」在退出 App 后清除。")
    }
    .overlay(alignment: .bottom) {
      if let message {
        ToastBar(text: message) { self.message = nil }
          .padding(.bottom, 24)
      }
    }
  }

  private func store(_ storage: PairingStore.Storage) {
    guard let url = pending else { return }
    pending = nil
    do {
      let summary = try pairing.importFile(at: url, storage: storage)
      message = "已导入配对凭据 \(summary.identifier)（\(storage.label)）"
    } catch {
      message = (error as? LocalizedError)?.errorDescription ?? "导入失败"
    }
  }

  private func runCheck() {
    checking = true
    checkResult = nil
    PairingProbe.check { reachable in
      checking = false
      if !pairing.status.present {
        checkResult = "还没有配对凭据。"
      } else if reachable {
        checkResult = "配对凭据已保存，10.7.0.1 回环可达。"
      } else {
        checkResult = "凭据在，但 10.7.0.1 连不上：先接通本机回环 VPN，再打开开发者模式。"
      }
    }
  }

  private func step<Trailing: View>(
    number: Int, title: String, subtitle: String,
    @ViewBuilder trailing: () -> Trailing
  ) -> some View {
    HStack(spacing: 12) {
      Text("\(number)")
        .font(.system(size: 12, weight: .medium))
        .foregroundStyle(Palette.body)
        .frame(width: 20, height: 20)
        .overlay(Circle().stroke(Palette.stroke, lineWidth: 1))
      VStack(alignment: .leading, spacing: 2) {
        Text(title)
          .font(.system(size: 14, weight: .medium))
          .foregroundStyle(Palette.title)
        Text(subtitle)
          .font(.system(size: 12))
          .foregroundStyle(Palette.faint)
          .fixedSize(horizontal: false, vertical: true)
      }
      Spacer(minLength: 8)
      trailing()
    }
    .padding(.horizontal, 16)
    .padding(.vertical, 13)
  }

  private func hint(_ text: String) -> some View {
    Text(text)
      .font(.system(size: 12))
      .foregroundStyle(Palette.body)
      .fixedSize(horizontal: false, vertical: true)
  }
}

enum PairingProbe {
  /// The developer service listens on the loopback VPN address; a TCP handshake
  /// proves the VPN is up. It says nothing about the pairing record itself.
  static func check(timeout: TimeInterval = 3, completion: @escaping (Bool) -> Void) {
    let connection = NWConnection(host: "10.7.0.1", port: 62078, using: .tcp)
    let queue = DispatchQueue(label: "pairing.probe")
    var finished = false
    let finish: (Bool) -> Void = { result in
      queue.async {
        guard !finished else { return }
        finished = true
        connection.cancel()
        DispatchQueue.main.async { completion(result) }
      }
    }
    connection.stateUpdateHandler = { state in
      switch state {
      case .ready: finish(true)
      case .failed, .cancelled: finish(false)
      default: break
      }
    }
    connection.start(queue: queue)
    queue.asyncAfter(deadline: .now() + timeout) { finish(false) }
  }
}

struct PairingFilePicker: UIViewControllerRepresentable {
  var onPick: (URL) -> Void

  func makeCoordinator() -> Coordinator { Coordinator(self) }

  func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
    let types: [UTType] = [UTType(filenameExtension: "plist") ?? .data, .data]
    let controller = UIDocumentPickerViewController(forOpeningContentTypes: types, asCopy: true)
    controller.allowsMultipleSelection = false
    controller.delegate = context.coordinator
    return controller
  }

  func updateUIViewController(_ uiViewController: UIDocumentPickerViewController, context: Context) {}

  final class Coordinator: NSObject, UIDocumentPickerDelegate {
    private let parent: PairingFilePicker

    init(_ parent: PairingFilePicker) { self.parent = parent }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
      if let url = urls.first { parent.onPick(url) }
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {}
  }
}
