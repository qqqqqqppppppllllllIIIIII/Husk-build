import Foundation
import WebKit

struct Credential {
    let key: String
    let source: String
}

@MainActor
protocol CredentialProviding: AnyObject {
    /// 优先取站点登录态里的凭证；取不到返回 nil。
    func resolveAPIKey() async -> Credential?
}

/// 承载真站 WKWebView 的会话对象：同时负责向上层提供站点登录凭证。
@MainActor
final class SiteSession: ObservableObject, CredentialProviding {
    weak var webView: WKWebView?

    static let home = URL(string: "https://dashboard.wylon.cn/models")!
    private static let rootDomain = "wylon.cn"

    static func isInternal(_ url: URL) -> Bool {
        guard let host = url.host?.lowercased() else { return false }
        return host == rootDomain || host.hasSuffix(".\(rootDomain)")
    }

    /// 把 localStorage 与 document.cookie 一起 dump 出来交给 Swift 侧解析。
    private static let dumpScript = """
    (function () {
      var out = [];
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var key = localStorage.key(i) || '';
          var value = localStorage.getItem(key) || '';
          if (value.length > 0) out.push(key + '=' + value);
        }
      } catch (e) {}
      try { out.push('document.cookie=' + document.cookie); } catch (e) {}
      return out.join('\\n');
    })();
    """

    func resolveAPIKey() async -> Credential? {
        guard let webView else { return nil }

        let cookies = await webView.configuration.websiteDataStore.httpCookieStore.allCookies()
        let cookieDump = cookies.map { "\($0.name)=\($0.value)" }.joined(separator: "\n")
        if let credential = Self.credential(from: cookieDump) {
            return credential
        }

        if let dump = (try? await webView.evaluateJavaScript(Self.dumpScript)) as? String,
           let credential = Self.credential(from: dump) {
            return credential
        }
        return nil
    }

    private static func credential(from dump: String) -> Credential? {
        if let key = firstMatch(in: dump, pattern: #"sk-[A-Za-z0-9_\-]{16,}"#) {
            return Credential(key: key, source: "站点登录态")
        }
        if let token = firstMatch(in: dump, pattern: #"eyJ[A-Za-z0-9_\-]{8,}\.[A-Za-z0-9_\-]{8,}\.[A-Za-z0-9_\-]{6,}"#) {
            return Credential(key: token, source: "站点登录态")
        }
        if let token = firstMatch(in: dump,
                                  pattern: #"(?i)(?:access_token|api[_-]?key|token)["'=:\s]{1,3}([A-Za-z0-9_\-\.]{20,})"#) {
            return Credential(key: token, source: "站点登录态")
        }
        return nil
    }

    private static func firstMatch(in text: String, pattern: String) -> String? {
        guard let regex = try? NSRegularExpression(pattern: pattern),
              let match = regex.firstMatch(in: text,
                                           range: NSRange(text.startIndex..<text.endIndex, in: text))
        else { return nil }

        if match.numberOfRanges > 1, let range = Range(match.range(at: 1), in: text) {
            let value = String(text[range])
            if !value.isEmpty { return value }
        }
        if let range = Range(match.range, in: text) {
            return String(text[range])
        }
        return nil
    }
}
