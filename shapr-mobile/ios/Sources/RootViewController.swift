import UIKit
import UniformTypeIdentifiers
import WebKit

/// 原生壳主界面：WKWebView 全屏加载 bundle 内的 shapr://local/index.html。
/// 与安卓壳一一对应：离线拦截、保存桥、打开工程 JSON。
final class RootViewController: UIViewController, WKUIDelegate, WKNavigationDelegate, UIDocumentPickerDelegate {
    private var webView: WKWebView!
    private var bridge: ScriptBridge!
    private var offlineRulesInstalled = false

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = Palette.background

        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(BundleSchemeHandler(), forURLScheme: BundleSchemeHandler.scheme)
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        configuration.websiteDataStore = .nonPersistent()

        bridge = ScriptBridge()
        bridge.owner = self
        configuration.userContentController.add(bridge, name: ScriptBridge.handlerName)
        configuration.userContentController.add(bridge, name: ScriptBridge.openHandlerName)
        configuration.userContentController.addUserScript(WKUserScript(
            source: Self.shellStyleScript,
            injectionTime: .atDocumentEnd,
            forMainFrameOnly: true
        ))

        // 再上一道锁：http(s) 一律 block，页面里就算有外链也出不去网。
        // 规则要在 WKWebView 初始化前挂上（configuration 在 init 时被拷贝）。
        WKContentRuleListStore.default().compileContentRuleList(
            forIdentifier: "husk-offline",
            encodedContentRuleList: Self.blockRemoteRules
        ) { [configuration] list, error in
            if let list {
                configuration.userContentController.add(list)
                NSLog("[shapr] offline rules installed")
            } else {
                NSLog("[shapr] offline rules failed: %@", error?.localizedDescription ?? "-")
            }
            DispatchQueue.main.async {
                self.offlineRulesInstalled = list != nil
                self.setupWebView(configuration)
            }
        }
    }

    private func setupWebView(_ configuration: WKWebViewConfiguration) {
        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.isOpaque = false
        webView.backgroundColor = Palette.background
        webView.scrollView.backgroundColor = Palette.background
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.bounces = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.pinchGestureRecognizer?.isEnabled = false
        webView.allowsBackForwardNavigationGestures = false
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])
        self.webView = webView

        var components = URLComponents()
        components.scheme = BundleSchemeHandler.scheme
        components.host = BundleSchemeHandler.host
        components.path = "/index.html"
        if let url = components.url {
            webView.load(URLRequest(url: url))
        }
    }

    override var prefersStatusBarHidden: Bool { false }
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    // MARK: - 导航：只允许本地 scheme

    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        let url = navigationAction.request.url
        let local = url?.scheme == BundleSchemeHandler.scheme && url?.host == BundleSchemeHandler.host
        decisionHandler(local ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        NSLog("[shapr] provisional navigation failed: %@", error.localizedDescription)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        NSLog("[shapr] loaded %@", webView.url?.absoluteString ?? "-")
        probe(webView, attempt: 1)
    }

    /// didFinish 早于脚本跑完，所以轮询到 web 应用真正起来为止（最多 12 秒）。
    private func probe(_ webView: WKWebView, attempt: Int) {
        let js = "(function(){var s={title:document.title,"
            + "canvases:document.querySelectorAll('canvas').length,"
            + "bridge:typeof window.__huskSaveResult,"
            + "open:typeof window.__huskOpenFile,"
            + "handler:!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.huskNative)};"
            + "s.ok=s.canvases>0&&s.bridge==='function'&&s.open==='function'&&s.handler===true;"
            + "return JSON.stringify(s);})()"
        webView.evaluateJavaScript(js) { [weak self] result, error in
            let json = (result as? String) ?? ""
            if json.contains("\"ok\":true") || attempt >= 12 {
                let text = json.isEmpty ? (error?.localizedDescription ?? "nil") : json
                NSLog("[shapr] probe %@", text)
                self?.writeProbe(json, ok: json.contains("\"ok\":true"))
                return
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
                self?.probe(webView, attempt: attempt + 1)
            }
        }
    }

    /// 落一份状态文件，CI 直接读，不依赖模拟器统一日志（慢且偶尔收不到）。
    private func writeProbe(_ json: String, ok: Bool) {
        let body = "{\"ok\":\(ok),\"offlineRules\":\(offlineRulesInstalled),"
            + "\"js\":\(json.isEmpty ? "null" : json)}"
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("probe.json")
        try? Data(body.utf8).write(to: url, options: .atomic)
        NSLog("[shapr] probe.json %@", body)
    }

    // MARK: - 打开工程 JSON（等价安卓 onShowFileChooser）
    //
    // WKWebView 的 runOpenPanelWithParameters 要 iOS 18.4+，所以在注入脚本里把「打开」按钮
    // 截住改走 huskOpen 消息，选完文件再把 File 塞回页面的 <input type=file>，老的 iOS 也能用。

    fileprivate func handleOpenPanel() {
        let picker = UIDocumentPickerViewController(
            forOpeningContentTypes: [UTType.json, UTType.data],
            asCopy: true
        )
        picker.delegate = self
        picker.allowsMultipleSelection = false
        present(picker, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let url = urls.first else { return }
        DispatchQueue.global(qos: .userInitiated).async { [self] in
            do {
                let data = try Data(contentsOf: url)
                let base64 = data.base64EncodedString()
                let js = "window.__huskOpenFile && window.__huskOpenFile("
                    + "\(Self.jsString(url.lastPathComponent)),\(Self.jsString(base64)));"
                DispatchQueue.main.async {
                    self.webView.evaluateJavaScript(js, completionHandler: nil)
                }
            } catch {
                NSLog("[shapr] open project failed: %@", error.localizedDescription)
            }
        }
    }

    // MARK: - 保存桥

    fileprivate func handleSave(id: String, name: String, base64: String) {
        DispatchQueue.global(qos: .userInitiated).async { [self] in
            do {
                guard let data = Data(base64Encoded: base64, options: .ignoreUnknownCharacters) else {
                    throw SaveError.invalidBase64
                }
                let url = try Self.writeToDocuments(name: Self.safeName(name), data: data)
                DispatchQueue.main.async {
                    self.reply(id: id, path: "文件 App/ShaprClone/\(url.lastPathComponent)", error: nil)
                    self.presentShare(url: url)
                }
            } catch {
                let message = (error as? LocalizedError)?.errorDescription ?? String(describing: error)
                DispatchQueue.main.async {
                    self.reply(id: id, path: nil, error: message)
                }
            }
        }
    }

    /// 写入 Documents/ShaprClone（Info.plist 开了文件共享，所以「文件」App 里可见）。
    private static func writeToDocuments(name: String, data: Data) throws -> URL {
        let base = try FileManager.default.url(
            for: .documentDirectory,
            in: .userDomainMask,
            appropriateFor: nil,
            create: true
        )
        let directory = base.appendingPathComponent("ShaprClone", isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        let url = uniqueURL(in: directory, name: name)
        try data.write(to: url, options: .atomic)
        return url
    }

    private static func uniqueURL(in directory: URL, name: String) -> URL {
        let candidate = directory.appendingPathComponent(name)
        guard FileManager.default.fileExists(atPath: candidate.path) else { return candidate }

        let ns = name as NSString
        let stem = ns.deletingPathExtension
        let ext = ns.pathExtension
        var index = 1
        while index < 1000 {
            let next = ext.isEmpty ? "\(stem)-\(index)" : "\(stem)-\(index).\(ext)"
            let url = directory.appendingPathComponent(next)
            if !FileManager.default.fileExists(atPath: url.path) { return url }
            index += 1
        }
        return directory.appendingPathComponent(UUID().uuidString + (ext.isEmpty ? "" : ".\(ext)"))
    }

    private static func safeName(_ name: String) -> String {
        let forbidden = CharacterSet(charactersIn: "\\/:*?\"<>|\r\n")
        var cleaned = name.components(separatedBy: forbidden).joined(separator: "_")
        cleaned = cleaned.trimmingCharacters(in: .whitespacesAndNewlines)
        if cleaned.isEmpty { cleaned = "shapr-clone.bin" }
        if cleaned.count > 120 { cleaned = String(cleaned.suffix(120)) }
        return cleaned
    }

    private func reply(id: String, path: String?, error: String?) {
        let js = "window.__huskSaveResult && window.__huskSaveResult("
            + "\(Self.jsString(id)),\(Self.jsString(path ?? "")),\(Self.jsString(error ?? "")));"
        webView.evaluateJavaScript(js, completionHandler: nil)
    }

    private static func jsString(_ value: String) -> String {
        guard
            let data = try? JSONSerialization.data(withJSONObject: [value]),
            let array = String(data: data, encoding: .utf8)
        else {
            return "\"\""
        }
        return String(array.dropFirst().dropLast())
    }

    /// 分享面板：可直接「存储到文件」，也可以发到其它 App。
    private func presentShare(url: URL) {
        guard presentedViewController == nil else { return }
        let activity = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        if let popover = activity.popoverPresentationController {
            popover.sourceView = view
            popover.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 0, height: 0)
            popover.permittedArrowDirections = []
        }
        present(activity, animated: true)
    }

    private static let blockRemoteRules = """
    [{"trigger":{"url-filter":"^https?://"},"action":{"type":"block"}}]
    """

    /// 原生 App 手感：禁掉长按放大镜/文本选择与双击缩放；
    /// 并把「打开」按钮接到原生文件选择器（runOpenPanelWithParameters 要 iOS 18.4+）。
    private static let shellStyleScript = """
    (function () {
      var style = document.createElement('style');
      style.textContent = 'html,body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;}' +
        'input{-webkit-user-select:text;user-select:text;}';
      document.head.appendChild(style);
      document.title = '3D load';
      document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });

      window.__huskOpenFile = function (name, base64) {
        var bin = atob(base64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var input = document.getElementById('file-input');
        if (!input) return;
        var transfer = new DataTransfer();
        transfer.items.add(new File([bytes], name, { type: 'application/json' }));
        input.files = transfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };

      document.addEventListener('click', function (e) {
        var node = e.target;
        while (node && node !== document) {
          if (node.id === 'btn-open') {
            e.preventDefault();
            e.stopPropagation();
            try { window.webkit.messageHandlers.huskOpen.postMessage({}); } catch (err) {}
            return;
          }
          node = node.parentNode;
        }
      }, true);
    })();
    """
}

private enum SaveError: LocalizedError {
    case invalidBase64

    var errorDescription: String? {
        switch self {
        case .invalidBase64: return "base64 解码失败"
        }
    }
}

/// WKScriptMessageHandler 会强引用 handler，用弱引用的中转避免和控制器成环。
final class ScriptBridge: NSObject, WKScriptMessageHandler {
    static let handlerName = "huskNative"
    static let openHandlerName = "huskOpen"

    weak var owner: RootViewController?

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        if message.name == Self.openHandlerName {
            owner?.handleOpenPanel()
            return
        }
        guard message.name == Self.handlerName else { return }
        guard
            let body = message.body as? [String: Any],
            let id = body["id"] as? String,
            let name = body["name"] as? String,
            let base64 = body["base64"] as? String
        else {
            NSLog("[shapr] bad save payload")
            return
        }
        owner?.handleSave(id: id, name: name, base64: base64)
    }
}
