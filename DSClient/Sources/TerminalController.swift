import Foundation
import WebKit
import Combine

/// v86 终端控制器：持有 WKWebView，加载打包好的 index.html，
/// 通过 JS 桥注入命令 / 读取屏幕输出，并处理前台强渲染、后台弱渲染。
@MainActor
final class TerminalController: NSObject, ObservableObject {
    @Published var statusText: String = "未启动"
    @Published var booted = false
    @Published var running = false
    @Published var output: String = ""
    @Published var errorMessage: String?

    private var webView: WKWebView?
    private var isForeground = true

    // MARK: - WebView 构建

    func makeWebView() -> WKWebView {
        if let webView { return webView }

        let config = WKWebViewConfiguration()
        let userContent = WKUserContentController()
        userContent.add(self, name: "term")
        config.userContentController = userContent
        config.allowsInlineMediaPlayback = true

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.bounces = false
        self.webView = webView

        load()
        return webView
    }

    private func load() {
        guard let webView else { return }
        guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "v86") else {
            errorMessage = "找不到打包的 v86/index.html"
            statusText = "资源缺失"
            return
        }
        webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
    }

    func reload() {
        statusText = "重启中…"
        booted = false
        output = ""
        load()
    }

    // MARK: - 桥接

    /// 前台强渲染 / 后台弱渲染（驱动 v86 run/stop）。
    func setForeground(_ foreground: Bool) {
        isForeground = foreground
        evaluate("window.dsTerm && dsTerm.setForeground(\(foreground ? "true" : "false"));")
    }

    /// 注入按键文本（命令或登录凭证）。
    func inject(_ text: String) {
        evaluate("window.dsTerm && dsTerm.inject(\(jsString(text)));")
    }

    /// 注入命令并回车。
    func runCommand(_ command: String) {
        evaluate("window.dsTerm && dsTerm.runCommand(\(jsString(command)));")
    }

    /// 读取当前终端屏幕文本。
    func readScreen() async -> String {
        guard let webView else { return "" }
        return await withCheckedContinuation { continuation in
            webView.evaluateJavaScript("window.dsTerm ? dsTerm.readScreen() : ''") { result, _ in
                continuation.resume(returning: result as? String ?? "")
            }
        }
    }

    // MARK: - 内部

    private func evaluate(_ js: String) {
        guard let webView else { return }
        webView.evaluateJavaScript(js, completionHandler: nil)
    }

    /// 把 Swift 字符串编码成可直接拼进 JS 的字符串字面量。
    private func jsString(_ s: String) -> String {
        if let data = try? JSONSerialization.data(withJSONObject: [s]),
           let encoded = String(data: data, encoding: .utf8) {
            // encoded 形如 ["..."]，去掉外层方括号得到 "..."。
            let inner = encoded.dropFirst().dropLast()
            return String(inner)
        }
        return "''"
    }
}

// MARK: - WKNavigationDelegate / WKScriptMessageHandler

extension TerminalController: WKNavigationDelegate, WKScriptMessageHandler {
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        statusText = booted ? "已启动" : "加载中…"
        // 恢复前台/后台渲染状态。
        evaluate("window.dsTerm && dsTerm.setForeground(\(isForeground ? "true" : "false"));")
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        statusText = "加载失败"
        errorMessage = error.localizedDescription
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard message.name == "term", let body = message.body as? [String: Any] else { return }
        let type = body["type"] as? String ?? ""

        switch type {
        case "status":
            booted = body["booted"] as? Bool ?? false
            running = body["running"] as? Bool ?? false
            statusText = booted ? "已启动" : "启动中…"
        case "output":
            if let text = body["text"] as? String {
                output = text
            }
        case "error":
            errorMessage = body["message"] as? String
            statusText = "错误"
        default:
            break
        }
    }
}
