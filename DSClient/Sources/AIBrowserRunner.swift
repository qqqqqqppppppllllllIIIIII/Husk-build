import Foundation
import SwiftUI

/// AI 浏览器执行器：让 AI 自己导航、搜索、点击、填表、读页面，把结果带回聊天。
/// 全自动无人值守；执行期间停留在浏览器 Tab，用户可实时看到页面变化。
@MainActor
final class AIBrowserRunner: ObservableObject {
    static let shared = AIBrowserRunner()

    @Published var isRunning = false
    @Published var currentStep = ""
    @Published var stepLog: [String] = []

    private static let maxSteps = 8

    private init() {}

    /// AI 每步输出的单个操作（宽松解析：缺失字段用默认值）。
    private struct BrowserAction: Decodable {
        var thought: String?
        var action: String
        var url: String?
        var query: String?
        var selector: String?
        var text: String?
        var key: String?
        var seconds: Double?
        var y: Double?
        var answer: String?
        var done: Bool?
    }

    // MARK: - 主流程

    func execute(request: String, chat: ChatStore, browser: BrowserController, appState: AppState) async {
        let trimmed = request.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        isRunning = true
        stepLog = []
        currentStep = "准备浏览器…"
        defer { isRunning = false; currentStep = "" }

        // 切到浏览器 Tab 并确保 webView 已建立，让用户实时看到 AI 操作。
        appState.selectedTab = .browser
        browser.ensureWebView()
        try? await Task.sleep(nanoseconds: 400_000_000)

        var messages: [WireMessage] = [
            WireMessage("system", Self.systemPrompt),
            WireMessage("user", trimmed)
        ]
        var finalAnswer = ""
        var lastObservation = ""

        for _ in 0..<Self.maxSteps {
            let reply: DeepSeekReply
            do {
                reply = try await DeepSeekClient.complete(connection: Self.connection, messages: messages)
            } catch {
                finalAnswer = "（AI 规划失败）\(error.localizedDescription)"
                break
            }

            let raw = reply.content
            guard let json = Self.extractJSONObject(raw),
                  let data = json.data(using: .utf8),
                  let act = try? JSONDecoder().decode(BrowserAction.self, from: data) else {
                finalAnswer = raw.isEmpty ? "（AI 没有返回可解析的操作）" : raw
                break
            }

            if let thought = act.thought, !thought.isEmpty {
                log("思考：\(thought)")
            }

            let action = act.action.lowercased()
            if action == "done" || act.done == true {
                finalAnswer = act.answer ?? raw
                break
            }

            currentStep = Self.describe(act)
            log("执行：\(currentStep)")
            await Self.perform(act, browser: browser)

            let observation = await browser.readPageText(maxChars: 6000)
            lastObservation = observation

            messages.append(WireMessage("assistant", json))
            messages.append(WireMessage(
                "user",
                "已执行上面的操作。当前 URL：\(browser.url?.absoluteString ?? "未知")。\n"
                + "页面可见内容：\n\(observation.isEmpty ? "（空）" : observation)\n\n"
                + "请输出下一步 JSON 操作；若任务已完成，输出 {\"action\":\"done\",\"answer\":\"中文最终答案\"}。"
            ))
        }

        if finalAnswer.isEmpty {
            // 达到步数上限：用最后一次页面观察让 AI 总结成答案。
            let summarize: [WireMessage] = [
                WireMessage("system", "你是助手。基于给定的页面内容回答用户问题，用中文，简洁准确，不要编造。"),
                WireMessage("user", "用户问题：\(trimmed)\n\n页面内容：\n\(lastObservation.isEmpty ? "（无内容）" : lastObservation)")
            ]
            if let reply = try? await DeepSeekClient.complete(connection: Self.connection, messages: summarize) {
                finalAnswer = reply.content
            } else {
                finalAnswer = lastObservation.isEmpty ? "（未能获取页面内容）" : lastObservation
            }
        }

        // 结果回传聊天，并切回聊天 Tab 展示答案。
        chat.append(ChatMessage(role: .assistant, content: finalAnswer))
        appState.selectedTab = .chat
    }

    // MARK: - 执行单个操作

    private static func perform(_ act: BrowserAction, browser: BrowserController) async {
        switch act.action.lowercased() {
        case "navigate":
            if let u = act.url { browser.aiNavigate(u) }
            await pause()
            await browser.waitForLoad(timeout: 12)
        case "search":
            let q = act.query ?? act.text ?? act.url ?? ""
            if let encoded = q.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) {
                browser.aiNavigate("https://www.bing.com/search?q=" + encoded)
            }
            await pause()
            await browser.waitForLoad(timeout: 12)
        case "click":
            if let sel = act.selector { _ = await browser.evaluateJS(clickJS(sel)) }
            await browser.waitForLoad(timeout: 6)
        case "fill":
            if let sel = act.selector, let t = act.text { _ = await browser.evaluateJS(fillJS(sel, t)) }
            await pause()
        case "press":
            if let sel = act.selector { _ = await browser.evaluateJS(pressJS(sel, act.key ?? "Enter")) }
            await browser.waitForLoad(timeout: 8)
        case "read":
            await pause()
        case "wait":
            let s = max(0.3, min(act.seconds ?? 1.5, 10))
            try? await Task.sleep(nanoseconds: UInt64(s * 1_000_000_000))
        case "scroll":
            if let y = act.y { _ = await browser.evaluateJS("window.scrollBy(0, \(y)); 'SCROLLED'") }
            await pause()
        case "back":
            browser.goBack()
            await browser.waitForLoad(timeout: 8)
        default:
            await pause()
        }
    }

    /// 每步之间留一点时间，让页面变化对用户可见。
    private static func pause() async {
        try? await Task.sleep(nanoseconds: 650_000_000)
    }

    // MARK: - JS 注入

    private static func jsString(_ s: String) -> String {
        if let data = try? JSONEncoder().encode(s), let str = String(data: data, encoding: .utf8) {
            return str
        }
        return "\"\""
    }

    private static func clickJS(_ selector: String) -> String {
        let s = jsString(selector)
        return """
        (function(){
          var el = document.querySelector(\(s));
          if(!el) return 'NOT_FOUND';
          el.scrollIntoView({block:'center'});
          el.click();
          return 'CLICKED';
        })()
        """
    }

    private static func fillJS(_ selector: String, _ text: String) -> String {
        let s = jsString(selector)
        let t = jsString(text)
        return """
        (function(){
          var el = document.querySelector(\(s));
          if(!el) return 'NOT_FOUND';
          el.scrollIntoView({block:'center'});
          var proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
          var setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
          setter.call(el, \(t));
          el.dispatchEvent(new Event('input', {bubbles:true}));
          el.dispatchEvent(new Event('change', {bubbles:true}));
          return 'FILLED';
        })()
        """
    }

    private static func pressJS(_ selector: String, _ key: String) -> String {
        let s = jsString(selector)
        let k = jsString(key)
        return """
        (function(){
          var el = document.querySelector(\(s));
          if(!el) return 'NOT_FOUND';
          el.focus();
          ['keydown','keypress','keyup'].forEach(function(t){
            try{ el.dispatchEvent(new KeyboardEvent(t,{key:\(k),bubbles:true})); }catch(e){}
          });
          try{ var f = el.closest('form'); if(f && f.requestSubmit){ f.requestSubmit(); } }catch(e){}
          return 'PRESSED';
        })()
        """
    }

    // MARK: - 辅助

    private func log(_ line: String) {
        stepLog.append(line)
        currentStep = line
    }

    private static func describe(_ act: BrowserAction) -> String {
        switch act.action.lowercased() {
        case "navigate": return "打开 \(act.url ?? "")"
        case "search":   return "搜索 \(act.query ?? act.text ?? "")"
        case "click":    return "点击 \(act.selector ?? "")"
        case "fill":     return "填写 \(act.selector ?? "")"
        case "press":    return "按 \(act.key ?? "Enter") 键"
        case "read":     return "读取页面内容"
        case "wait":     return "等待 \(Int(act.seconds ?? 1)) 秒"
        case "scroll":   return "滚动页面"
        case "back":     return "返回上一页"
        default:         return act.action
        }
    }

    /// 从 AI 输出中抠出第一个 JSON 对象（自动去掉 ```json 代码块标记）。
    private static func extractJSONObject(_ raw: String) -> String? {
        var s = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if let fence = s.range(of: "```") {
            s = String(s[fence.upperBound...])
            if let end = s.range(of: "```") {
                s = String(s[..<end.lowerBound])
            }
        }
        s = s.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let first = s.firstIndex(of: "{"), let last = s.lastIndex(of: "}") else { return nil }
        return String(s[first...last])
    }

    private static var connection: DSConnection {
        var c = DSSettings.connection
        c.temperature = 0.2
        return c
    }

    private static let systemPrompt = """
    你是一个运行在 iPad App 内的浏览器操作 AI。你通过一个 JS 驱动的浏览器完成用户的网页任务：打开网站、搜索、点击、填写表单、读取页面、登录等。

    【工作方式】
    每次只输出一个 JSON 对象（不要输出多余文字、不要 markdown 代码块标记），描述下一步要执行的单个操作。系统执行后会返回当前页面的可见文本，你据此决定下一步，直到任务完成。

    【JSON 字段】
    - "thought": 这一步的简短思考（中文，可选）
    - "action": 操作类型，取值之一：
      - "navigate": 打开网址，用 "url"
      - "search": 用必应搜索关键词，用 "query"
      - "click": 点击元素，用 "selector"（CSS 选择器）
      - "fill": 给输入框填文字，用 "selector" 和 "text"
      - "press": 在某元素上按键，用 "selector" 和 "key"（如 "Enter"）
      - "read": 读取当前页面文本
      - "wait": 等待加载，用 "seconds"
      - "scroll": 滚动，用 "y"（正数向下）
      - "back": 返回上一页
      - "done": 任务完成，用 "answer" 给出中文最终答案
    - 登录/表单需要的账号、密码、凭证等，由你直接在 fill 的 "text" 中给出并自动填写，不要询问用户，不要弹确认。

    【规则】
    - 全自动完成，不要向用户提问或请求确认。
    - 优先用 "search" 或 "navigate" 打开目标页面，然后 "read" 观察，再决定点击/填写。
    - 点击、填写优先用页面上的 CSS 选择器（如 input[name="q"]、button#submit）。
    - 拿到足够信息后立刻用 "done" 给出简洁准确的中文答案，答案要基于真实读到的页面内容，不要编造。
    """
}
