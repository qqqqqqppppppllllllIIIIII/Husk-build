import UIKit
import UniformTypeIdentifiers
import WebKit

/// 原生壳主界面：WKWebView 全屏加载 bundle 内的 shapr://local/index.html。
/// 与安卓壳一一对应：离线拦截、保存桥、打开工程 JSON。
final class RootViewController: UIViewController, WKUIDelegate, WKNavigationDelegate, UIDocumentPickerDelegate {
    private var webView: WKWebView!
    private var bridge: ScriptBridge!
    private var openPanelHandler: (([URL]?) -> Void)?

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
        configuration.userContentController.addUserScript(WKUserScript(
            source: Self.shellStyleScript,
            injectionTime: .atDocumentEnd,
            forMainFrameOnly: true
        ))

        webView = WKWebView(frame: .zero, configuration: configuration)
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
        // 供 CI 冒烟测试断言：页面标题 / canvas 数 / 保存桥是否就位。
        webView.evaluateJavaScript(
            "JSON.stringify({title:document.title,"
            + "canvases:document.querySelectorAll('canvas').length,"
            + "bridge:typeof window.__huskSaveResult,"
            + "handler:!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.huskNative)})"
        ) { result, error in
            if let error {
                NSLog("[shapr] probe failed: %@", error.localizedDescription)
            } else if let json = result as? String {
                NSLog("[shapr] probe %@", json)
            } else {
                NSLog("[shapr] probe nil")
            }
        }
    }

    // MARK: - 打开工程 JSON（等价安卓 onShowFileChooser）

    func webView(
        _ webView: WKWebView,
        runOpenPanelWith parameters: WKOpenPanelParameters,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping ([URL]?) -> Void
    ) {
        openPanelHandler?(nil)
        openPanelHandler = completionHandler

        let picker = UIDocumentPickerViewController(
            forOpeningContentTypes: [UTType.json, UTType.data],
            asCopy: true
        )
        picker.delegate = self
        picker.allowsMultipleSelection = false
        present(picker, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        let handler = openPanelHandler
        openPanelHandler = nil
        handler?(urls.isEmpty ? nil : urls)
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        let handler = openPanelHandler
        openPanelHandler = nil
        handler?(nil)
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

    /// 原生 App 手感：禁掉长按放大镜/文本选择与双击缩放。
    private static let shellStyleScript = """
    (function () {
      var style = document.createElement('style');
      style.textContent = 'html,body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;}' +
        'input{-webkit-user-select:text;user-select:text;}';
      document.head.appendChild(style);
      document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });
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

    weak var owner: RootViewController?

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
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
