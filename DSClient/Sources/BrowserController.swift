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

    // MARK: - AI 桥接（供 AIBrowserRunner 调用）

    /// 确保 webView 已创建（TabView 懒加载，AI 主动调用时可能还没建）。
    @discardableResult
    func ensureWebView() -> WKWebView {
        makeWebView()
    }

    /// 在当前页面执行任意 JS，返回字符串结果（AI 读 DOM / 点击 / 填表都走这里）。
    func evaluateJS(_ script: String) async -> String {
        guard let webView else { return "" }
        return await withCheckedContinuation { continuation in
            webView.evaluateJavaScript(script) { result, error in
                if let error = error {
                    continuation.resume(returning: "JS 错误: \(error.localizedDescription)")
                } else if let text = result as? String {
                    continuation.resume(returning: text)
                } else if let result {
                    continuation.resume(returning: String(describing: result))
                } else {
                    continuation.resume(returning: "")
                }
            }
        }
    }

    /// 读取当前页面可见文本（供 AI 理解页面内容）。
    func readPageText(maxChars: Int = 12000) async -> String {
        let script = """
        (function(){
          var t = document.body ? document.body.innerText : '';
          return t || '';
        })()
        """
        var text = await evaluateJS(script)
        if text.count > maxChars {
            text = String(text.prefix(maxChars)) + "\n…（内容已截断）"
        }
        return text
    }

    /// 等待页面加载完成（带超时）。
    func waitForLoad(timeout: TimeInterval = 10) async {
        let deadline = Date().addingTimeInterval(timeout)
        while isLoading, Date() < deadline {
            try? await Task.sleep(nanoseconds: 200_000_000)
        }
    }

    /// AI 导航到 URL（带协议补全）。
    func aiNavigate(_ raw: String) {
        navigate(to: raw)
    }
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
