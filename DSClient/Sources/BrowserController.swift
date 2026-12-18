import Foundation
import WebKit
import Combine

/// 内置浏览器控制器：独立的原生 WKWebView，可被其它界面调用打开 URL。
@MainActor
final class BrowserController: NSObject, ObservableObject {
    @Published var url: URL?
    @Published var title: String = ""
    @Published var isLoading = false
    @Published var canGoBack = false
    @Published var canGoForward = false

    static let homeURL = URL(string: "https://www.bing.com")!

    private var webView: WKWebView?

    func makeWebView() -> WKWebView {
        if let webView { return webView }

        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.allowsBackForwardNavigationGestures = true
        self.webView = webView

        load(url ?? Self.homeURL)
        return webView
    }

    func load(_ url: URL) {
        self.url = url
        webView?.load(URLRequest(url: url))
    }

    /// 从地址栏输入导航：带协议补全，无协议时按 Bing 搜索处理。
    func navigate(to raw: String) {
        let input = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !input.isEmpty else { return }

        var candidate = input
        if !input.contains("://") {
            if input.contains(".") && !input.contains(" ") {
                candidate = "https://" + input
            } else if let query = input.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) {
                candidate = "https://www.bing.com/search?q=" + query
            }
        }
        if let url = URL(string: candidate) {
            load(url)
        }
    }

    func goBack() { webView?.goBack() }
    func goForward() { webView?.goForward() }
    func reload() { webView?.reload() }
    func goHome() { load(Self.homeURL) }
}

extension BrowserController: WKNavigationDelegate {
    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        isLoading = true
    }

    func webView(_ webView: WKWebView, didCommit navigation: WKNavigation!) {
        url = webView.url
        title = webView.title ?? webView.url?.absoluteString ?? ""
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        url = webView.url
        title = webView.title ?? webView.url?.absoluteString ?? ""
        canGoBack = webView.canGoBack
        canGoForward = webView.canGoForward
        isLoading = false
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        isLoading = false
    }
}
