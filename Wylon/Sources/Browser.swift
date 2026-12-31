import SwiftUI
import UniformTypeIdentifiers
import WebKit

/// 应用内可停留的域名范围。
enum AppLink {
    static let home = URL(string: "https://dashboard.wylon.cn/models")!
    private static let rootDomain = "wylon.cn"

    static func isInternal(_ url: URL) -> Bool {
        guard let host = url.host?.lowercased() else { return false }
        return host == rootDomain || host.hasSuffix(".\(rootDomain)")
    }
}

/// 页面加载状态，供界面显示首屏 spinner 与错误重试。
final class WebModel: ObservableObject {
    @Published var isLoading = true
    @Published var hasLoadedOnce = false
    @Published var errorMessage: String?

    let home: URL
    weak var webView: WKWebView?

    init(home: URL) {
        self.home = home
    }

    func load() {
        errorMessage = nil
        webView?.load(URLRequest(url: home))
    }

    func reload() {
        errorMessage = nil
        if let webView, webView.url != nil {
            webView.reload()
        } else {
            load()
        }
    }
}

struct BrowserScreen: View {
    @StateObject private var model = WebModel(home: AppLink.home)

    var body: some View {
        ZStack {
            WebView(model: model)
                .ignoresSafeArea()

            if !model.hasLoadedOnce, model.errorMessage == nil {
                ProgressView()
                    .controlSize(.large)
            }

            if let message = model.errorMessage {
                VStack(spacing: 18) {
                    Image(systemName: "wifi.exclamationmark")
                        .font(.system(size: 42, weight: .light))
                        .foregroundStyle(.secondary)
                    Text(message)
                        .font(.callout)
                        .multilineTextAlignment(.center)
                        .foregroundStyle(.secondary)
                    Button("重试") { model.reload() }
                        .buttonStyle(.borderedProminent)
                }
                .padding(28)
            }
        }
        .background(Color(.systemBackground))
    }
}

/// 全屏 WKWebView：无地址栏，站内导航留在应用内，站外链接交给系统浏览器，支持下拉刷新。
struct WebView: UIViewRepresentable {
    @ObservedObject var model: WebModel

    func makeCoordinator() -> Coordinator {
        Coordinator(model: model)
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        // 持久化 cookie / localStorage：重开应用保持登录态
        configuration.websiteDataStore = .default()

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.contentInsetAdjustmentBehavior = .automatic
        webView.isOpaque = false
        webView.backgroundColor = .systemBackground
        webView.underPageBackgroundColor = .systemBackground

        let refreshControl = UIRefreshControl()
        refreshControl.tintColor = .secondaryLabel
        refreshControl.addTarget(context.coordinator, action: #selector(Coordinator.refresh(_:)), for: .valueChanged)
        webView.scrollView.refreshControl = refreshControl

        context.coordinator.attach(webView)
        model.webView = webView
        model.load()
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    static func dismantleUIView(_ uiView: WKWebView, coordinator: Coordinator) {
        coordinator.detach()
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, UIDocumentPickerDelegate {
        private let model: WebModel
        private var observations: [NSKeyValueObservation] = []
        private var pendingOpenPanel: (([URL]?) -> Void)?

        init(model: WebModel) {
            self.model = model
        }

        func attach(_ webView: WKWebView) {
            observations.append(webView.observe(\.isLoading, options: [.new]) { [weak self] webView, _ in
                let loading = webView.isLoading
                DispatchQueue.main.async {
                    self?.model.isLoading = loading
                    if !loading {
                        webView.scrollView.refreshControl?.endRefreshing()
                    }
                }
            })
        }

        func detach() {
            observations.forEach { $0.invalidate() }
            observations.removeAll()
        }

        @objc func refresh(_ control: UIRefreshControl) {
            model.reload()
            // 兜底：页面未产生加载状态变化时也要收起指示器。
            DispatchQueue.main.asyncAfter(deadline: .now() + 15) {
                control.endRefreshing()
            }
        }

        // MARK: - 站点边界

        /// 返回 true 表示已交给系统打开（Safari / 其它 App），本次导航应取消。
        private func opensOutside(_ url: URL, isMainFrame: Bool) -> Bool {
            guard isMainFrame else { return false }

            switch (url.scheme ?? "").lowercased() {
            case "http", "https":
                if AppLink.isInternal(url) { return false }
            case "about", "data", "blob", "file", "javascript":
                return false
            default:
                break
            }

            UIApplication.shared.open(url, options: [:], completionHandler: nil)
            return true
        }

        func webView(_ webView: WKWebView,
                     decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.allow)
                return
            }
            if opensOutside(url, isMainFrame: navigationAction.targetFrame?.isMainFrame ?? true) {
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
        }

        /// target="_blank" / window.open：站内就地打开，站外交给系统。
        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for navigationAction: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = navigationAction.request.url {
                if AppLink.isInternal(url) {
                    webView.load(URLRequest(url: url))
                } else {
                    _ = opensOutside(url, isMainFrame: true)
                }
            }
            return nil
        }

        // MARK: - 文件选择（<input type="file">）

        /// 站点 prepare → PUT → confirm 的上传流程需要真实本地文件：
        /// 用系统文件选择器并以拷贝方式交付，避免安全作用域 URL 在异步上传中失效。
        func webView(_ webView: WKWebView,
                     runOpenPanelWith parameters: WKOpenPanelParameters,
                     initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping ([URL]?) -> Void) {
            guard let presenter = Self.topViewController() else {
                completionHandler(nil)
                return
            }
            pendingOpenPanel = completionHandler
            let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.item], asCopy: true)
            picker.allowsMultipleSelection = parameters.allowsMultipleSelection
            picker.delegate = self
            presenter.present(picker, animated: true)
        }

        func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
            finishOpenPanel(urls)
        }

        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
            finishOpenPanel(nil)
        }

        private func finishOpenPanel(_ urls: [URL]?) {
            guard let completion = pendingOpenPanel else { return }
            pendingOpenPanel = nil
            completion(urls?.isEmpty == true ? nil : urls)
        }

        private static func topViewController() -> UIViewController? {
            let windows = UIApplication.shared.connectedScenes
                .compactMap { $0 as? UIWindowScene }
                .flatMap { $0.windows }
            let keyWindow = windows.first(where: { $0.isKeyWindow }) ?? windows.first
            var top = keyWindow?.rootViewController
            while let presented = top?.presentedViewController {
                top = presented
            }
            return top
        }

        // MARK: - 加载结果

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            DispatchQueue.main.async {
                self.model.hasLoadedOnce = true
                self.model.errorMessage = nil
                webView.scrollView.refreshControl?.endRefreshing()
            }
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            fail(error)
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            fail(error)
        }

        /// Web 内容进程被系统回收时自动恢复，避免白屏。
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.reload()
        }

        private func fail(_ error: Error) {
            let nsError = error as NSError
            // -999 是主动取消（外链跳转等），不是真的失败。
            if nsError.domain == NSURLErrorDomain, nsError.code == NSURLErrorCancelled { return }

            DispatchQueue.main.async {
                self.model.hasLoadedOnce = true
                self.model.errorMessage = "无法打开页面\n\(nsError.localizedDescription)"
                self.model.webView?.scrollView.refreshControl?.endRefreshing()
            }
        }
    }
}
