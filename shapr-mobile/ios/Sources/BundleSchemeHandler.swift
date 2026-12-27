import Foundation
import WebKit

/// 把 bundle 内的 web/ 目录映射到 shapr://local/*，等价安卓壳的 shouldInterceptRequest。
/// 所有请求只读本地文件；非法路径或缺失资源返回 404，绝不发起网络请求。
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "shapr"
    static let host = "local"

    private let root: URL

    override init() {
        let base = Bundle.main.resourceURL ?? Bundle.main.bundleURL
        root = base.appendingPathComponent("web", isDirectory: true)
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            fail(urlSchemeTask, url: nil, status: 400, message: "bad request")
            return
        }
        guard url.scheme == Self.scheme, url.host == Self.host else {
            fail(urlSchemeTask, url: url, status: 403, message: "blocked external request")
            return
        }

        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let relative = String(path.dropFirst())
        guard !relative.isEmpty, !relative.contains("..") else {
            fail(urlSchemeTask, url: url, status: 400, message: "bad path")
            return
        }

        let fileURL = root.appendingPathComponent(relative).standardizedFileURL
        guard fileURL.path.hasPrefix(root.standardizedFileURL.path) else {
            fail(urlSchemeTask, url: url, status: 400, message: "bad path")
            return
        }
        guard let data = try? Data(contentsOf: fileURL) else {
            fail(urlSchemeTask, url: url, status: 404, message: "not found: \(path)")
            return
        }

        let headers = [
            "Content-Type": Self.mimeType(for: relative),
            "Content-Length": String(data.count),
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
        ]
        guard let response = HTTPURLResponse(
            url: url,
            statusCode: 200,
            httpVersion: "HTTP/1.1",
            headerFields: headers
        ) else {
            fail(urlSchemeTask, url: url, status: 500, message: "bad response")
            return
        }

        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        // 同步应答，没有需要取消的在途工作。
    }

    private func fail(_ task: WKURLSchemeTask, url: URL?, status: Int, message: String) {
        let payload = Data(message.utf8)
        let response: HTTPURLResponse? = url.flatMap {
            HTTPURLResponse(
                url: $0,
                statusCode: status,
                httpVersion: "HTTP/1.1",
                headerFields: [
                    "Content-Type": "text/plain; charset=utf-8",
                    "Content-Length": String(payload.count),
                    "Cache-Control": "no-store",
                ]
            )
        }
        if let response {
            task.didReceive(response)
            task.didReceive(payload)
            task.didFinish()
        } else {
            task.didFailWithError(NSError(
                domain: "ShaprShell",
                code: status,
                userInfo: [NSLocalizedDescriptionKey: message]
            ))
        }
    }

    private static func mimeType(for name: String) -> String {
        switch (name as NSString).pathExtension.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "wasm": return "application/wasm"
        case "json": return "application/json; charset=utf-8"
        case "stl": return "model/stl"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "svg": return "image/svg+xml"
        case "ico": return "image/x-icon"
        case "woff2": return "font/woff2"
        case "map": return "application/json; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}
