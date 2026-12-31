import SwiftUI
import UniformTypeIdentifiers
import WebKit

/// 真站浏览面：全屏 WKWebView，站内导航留在 App，站外交给 Safari，支持下拉刷新与站点自带的上传。
struct WebSurface: UIViewRepresentable {
    @ObservedObject var session: SiteSession

    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        // 持久化 cookie / localStorage：重开保持站点登录态
        configuration.websiteDataStore = .default()

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.contentInsetAdjustmentBehavior = .automatic
        webView.isOpaque = false
        webView.backgroundColor = .systemBackground
        webView.underPageBackgroundColor = .systemBackground
        webView.customUserAgent = "Wylon/1.0 (iOS; WKWebView)"

        let refreshControl = UIRefreshControl()
        refreshControl.tintColor = .secondaryLabel
        refreshControl.addTarget(context.coordinator, action: #selector(Coordinator.refresh(_:)), for: .valueChanged)
        webView.scrollView.refreshControl = refreshControl

        context.coordinator.attach(webView)
        session.webView = webView
        webView.load(URLRequest(url: SiteSession.home))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    static func dismantleUIView(_ uiView: WKWebView, coordinator: Coordinator) {
        coordinator.detach()
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, UIDocumentPickerDelegate {
        private weak var webView: WKWebView?
        private var observations: [NSKeyValueObservation] = []
        private var pendingOpenPanel: (([URL]?) -> Void)?

        func attach(_ webView: WKWebView) {
            self.webView = webView
            observations.append(webView.observe(\.isLoading, options: [.new]) { webView, _ in
                if !webView.isLoading {
                    DispatchQueue.main.async {
                        webView.scrollView.refreshControl?.endRefreshing()
                    }
                }
            })
        }

        func detach() {
            observations.forEach { $0.invalidate() }
            observations.removeAll()
            webView = nil
        }

        @objc func refresh(_ control: UIRefreshControl) {
            guard let webView else {
                control.endRefreshing()
                return
            }
            if webView.url == nil {
                webView.load(URLRequest(url: SiteSession.home))
            } else {
                webView.reload()
            }
            // 兜底：页面没有产生加载态变化时也收起指示器
            DispatchQueue.main.asyncAfter(deadline: .now() + 15) {
                control.endRefreshing()
            }
        }

        // MARK: - 站点边界

        private func opensOutside(_ url: URL, isMainFrame: Bool) -> Bool {
            guard isMainFrame else { return false }
            switch (url.scheme ?? "").lowercased() {
            case "http", "https":
                if SiteSession.isInternal(url) { return false }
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

        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for navigationAction: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = navigationAction.request.url {
                if SiteSession.isInternal(url) {
                    webView.load(URLRequest(url: url))
                } else {
                    _ = opensOutside(url, isMainFrame: true)
                }
            }
            return nil
        }

        // MARK: - 站点自带的上传流程（<input type="file">）

        @available(iOS 18.4, *)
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
            pendingOpenPanel?(urls.isEmpty ? nil : urls)
            pendingOpenPanel = nil
        }

        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
            pendingOpenPanel?(nil)
            pendingOpenPanel = nil
        }

        // MARK: - 加载失败恢复

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.reload()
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
    }
}

/// 站点页 + 悬浮入口（进入原生聊天）。
struct SiteView: View {
    @ObservedObject var session: SiteSession
    let onOpenChat: () -> Void

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            WebSurface(session: session)
                .ignoresSafeArea()

            Button(action: onOpenChat) {
                ZStack {
                    Circle()
                        .fill(.regularMaterial)
                    Circle()
                        .strokeBorder(Theme.brandGradient, lineWidth: 1.6)
                    Glyph(kind: .chat, size: 21)
                }
                .frame(width: 52, height: 52)
                .shadow(color: .black.opacity(0.20), radius: 12, y: 5)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("打开 Wylon 对话")
            .padding(.trailing, 18)
            .padding(.bottom, 20)
        }
    }
}
