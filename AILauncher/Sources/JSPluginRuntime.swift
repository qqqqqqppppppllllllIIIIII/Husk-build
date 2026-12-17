import Foundation
import JavaScriptCore

/// 插件执行：只有两种形态——JSON 声明式、JavaScript（JavaScriptCore 解释执行）。
/// 能力边界：HTTP 请求、提示词拼装、插件自己的键值存储、命令模板注册；没有文件系统与进程能力。
enum PluginRuntime {
    static func run(_ record: PluginRecord, input: String, storage: [String: String]) -> PluginRunResult {
        switch record.manifest.kind {
        case .json:
            return runDeclarative(record, input: input)
        case .javascript:
            return runJavaScript(record, input: input, storage: storage)
        }
    }

    // MARK: - 声明式

    private static func runDeclarative(_ record: PluginRecord, input: String) -> PluginRunResult {
        let commands = record.manifest.commands.map { fill($0.template, input: input) }
        var text = record.manifest.prompt.map { fill($0, input: input) } ?? ""
        if text.isEmpty {
            text = commands.map { "```bash\n\($0)\n```" }.joined(separator: "\n\n")
        }
        return PluginRunResult(
            pluginID: record.id,
            pluginName: record.manifest.name,
            text: text,
            commands: commands,
            logs: [],
            error: nil,
            storage: [:]
        )
    }

    static func fill(_ template: String, input: String) -> String {
        template
            .replacingOccurrences(of: "{{input}}", with: input)
            .replacingOccurrences(of: "{{task}}", with: input)
    }

    // MARK: - JavaScript

    private static func runJavaScript(_ record: PluginRecord, input: String, storage: [String: String]) -> PluginRunResult {
        var logs: [String] = []
        var commands: [String] = []
        var mutableStorage = storage
        var jsError: String?

        let hosts = record.manifest.hosts ?? []

        guard let context = JSContext() else {
            return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                                   text: "", commands: [], logs: [],
                                   error: "无法创建 JavaScriptCore 上下文", storage: [:])
        }

        context.exceptionHandler = { _, exception in
            jsError = exception?.toString() ?? "未知 JS 异常"
        }

        let logBlock: @convention(block) (String) -> Void = { message in
            logs.append(message)
        }
        context.setObject(logBlock, forKeyedSubscript: "nativeLog" as NSString)

        let httpBlock: @convention(block) (String, String, String, String) -> String = { method, url, headers, body in
            PluginHTTP.perform(method: method, url: url, headersJSON: headers, body: body, hosts: hosts)
        }
        context.setObject(httpBlock, forKeyedSubscript: "nativeHTTP" as NSString)

        let storageBlock: @convention(block) (String, String) -> Void = { key, value in
            mutableStorage[key] = value
        }
        context.setObject(storageBlock, forKeyedSubscript: "nativeSetStorage" as NSString)

        let commandBlock: @convention(block) (String, String) -> Void = { name, template in
            commands.append(template)
            logs.append("注册命令：\(name)")
        }
        context.setObject(commandBlock, forKeyedSubscript: "nativeRegisterCommand" as NSString)

        context.setObject(storage, forKeyedSubscript: "storageData" as NSString)

        context.evaluateScript(prelude)
        context.evaluateScript(record.source)

        if let jsError {
            return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                                   text: "", commands: commands, logs: logs,
                                   error: "脚本执行异常：\(jsError)", storage: mutableStorage)
        }

        guard let runFunction = context.objectForKeyedSubscript("run"), !runFunction.isUndefined else {
            return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                                   text: "", commands: commands, logs: logs,
                                   error: "脚本没有导出 function run(input)", storage: mutableStorage)
        }

        let started = Date()
        let value = runFunction.call(withArguments: [input])
        let elapsed = Date().timeIntervalSince(started)

        if let jsError {
            return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                                   text: "", commands: commands, logs: logs,
                                   error: "run() 抛出异常：\(jsError)", storage: mutableStorage)
        }

        if elapsed > 5 {
            logs.append("警告：运行耗时 \(String(format: "%.1f", elapsed))s（JavaScriptCore 无法强制中断死循环）")
        }

        var text = ""
        if let value, value.isString {
            text = value.toString() ?? ""
        } else if let value, value.isObject {
            text = value.objectForKeyedSubscript("text")?.toString() ?? ""
            if let single = value.objectForKeyedSubscript("command")?.toString(), !single.isEmpty {
                commands.append(single)
            }
            if let list = value.objectForKeyedSubscript("commands")?.toArray() as? [String] {
                commands.append(contentsOf: list)
            }
        }

        if text.isEmpty && commands.isEmpty {
            return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                                   text: "", commands: [], logs: logs,
                                   error: "插件没有返回内容（run 需返回字符串或 {text, command(s)}）",
                                   storage: mutableStorage)
        }
        if text.isEmpty {
            text = commands.map { "```bash\n\($0)\n```" }.joined(separator: "\n\n")
        }
        if elapsed > 0.05 {
            logs.append("耗时 \(String(format: "%.2f", elapsed))s")
        }

        return PluginRunResult(pluginID: record.id, pluginName: record.manifest.name,
                               text: text, commands: commands, logs: logs,
                               error: nil, storage: mutableStorage)
    }

    private static let prelude = """
    var console = { log: function (message) { nativeLog(String(message)); } };

    var http = {
      request: function (options) {
        var opt = options || {};
        var method = opt.method || 'GET';
        var url = opt.url || '';
        var headers = JSON.stringify(opt.headers || {});
        var body = opt.body || '';
        var raw = nativeHTTP(method, url, headers, body);
        try { return JSON.parse(raw); } catch (e) { return { status: 0, body: '', error: String(e) }; }
      }
    };

    var prompt = {
      fill: function (template, vars) {
        var out = String(template);
        if (vars) {
          for (var key in vars) {
            out = out.split('{{' + key + '}}').join(String(vars[key]));
          }
        }
        return out;
      }
    };

    var storage = {
      get: function (key) {
        var value = storageData[String(key)];
        return (value === undefined || value === null) ? null : String(value);
      },
      set: function (key, value) {
        nativeSetStorage(String(key), String(value));
        storageData[String(key)] = String(value);
      },
      keys: function () { return Object.keys(storageData); }
    };

    function registerCommand(name, template) {
      nativeRegisterCommand(String(name), String(template));
    }
    """
}

/// 同步 HTTP 桥：只在后台线程调用，8 秒超时，只允许 http/https，可加域名白名单。
enum PluginHTTP {
    static func perform(method: String, url: String, headersJSON: String, body: String, hosts: [String]) -> String {
        guard let target = URL(string: url), let scheme = target.scheme?.lowercased(),
              scheme == "http" || scheme == "https" else {
            return payload(status: 0, body: "", error: "只允许 http/https 请求")
        }
        if !hosts.isEmpty {
            let host = target.host ?? ""
            let allowed = hosts.contains { host == $0 || host.hasSuffix("." + $0) }
            guard allowed else {
                return payload(status: 0, body: "", error: "域名 \(host) 不在插件白名单内")
            }
        }

        var request = URLRequest(url: target)
        request.httpMethod = method.uppercased()
        request.timeoutInterval = 8
        if let data = headersJSON.data(using: .utf8),
           let headers = try? JSONSerialization.jsonObject(with: data) as? [String: String] {
            for (key, value) in headers {
                request.setValue(value, forHTTPHeaderField: key)
            }
        }
        if !body.isEmpty, request.httpMethod != "GET" {
            request.httpBody = body.data(using: .utf8)
        }

        let semaphore = DispatchSemaphore(value: 0)
        var status = 0
        var text = ""
        var failure: String?
        var responseHeaders: [String: String] = [:]

        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error {
                failure = error.localizedDescription
            } else {
                status = (response as? HTTPURLResponse)?.statusCode ?? 0
                text = data.flatMap { String(data: $0, encoding: .utf8) } ?? ""
                if let httpResponse = response as? HTTPURLResponse {
                    for (key, value) in httpResponse.allHeaderFields {
                        responseHeaders[String(describing: key)] = String(describing: value)
                    }
                }
            }
            semaphore.signal()
        }.resume()

        if semaphore.wait(timeout: .now() + 9) == .timedOut {
            return payload(status: 0, body: "", error: "请求超时")
        }
        return payload(status: status, body: text, error: failure, extra: responseHeaders)
    }

    private static func payload(status: Int, body: String, error: String?, extra: [String: String] = [:]) -> String {
        var object: [String: Any] = ["status": status, "body": body]
        if let error { object["error"] = error }
        if !extra.isEmpty { object["headers"] = extra }
        guard let data = try? JSONSerialization.data(withJSONObject: object),
              let text = String(data: data, encoding: .utf8) else {
            return "{\"status\":0,\"body\":\"\",\"error\":\"encoding failed\"}"
        }
        return text
    }
}
