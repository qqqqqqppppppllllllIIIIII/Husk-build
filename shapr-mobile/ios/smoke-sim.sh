#!/usr/bin/env bash
# 模拟器冒烟：真跑一遍壳，断言 WKWebView 从 bundle 加载 index.html 且 web 应用起来了。
# 用法: ./smoke-sim.sh [输出目录]
set -euo pipefail
cd "$(dirname "$0")"

OUT_DIR="${1:-$PWD/build-sim}"
BUNDLE_ID="com.husk.shapr"
mkdir -p "$OUT_DIR"

echo "== 编模拟器版本 =="
IOS_SDK=iphonesimulator IOS_TARGET_SUFFIX=-simulator "$PWD/build.sh" "$OUT_DIR"
APP="$OUT_DIR/ShaprClone.app"

echo "== 选模拟器 =="
INFO=$(python3 - <<'PY'
import json, subprocess
data = json.loads(subprocess.check_output(["xcrun", "simctl", "list", "-j"]))
runtimes = [r for r in data["runtimes"] if r.get("isAvailable") and r["identifier"].startswith("com.apple.CoreSimulator.SimRuntime.iOS")]
runtimes.sort(key=lambda r: [int(p) for p in r["version"].split(".") if p.isdigit()])
if not runtimes:
    raise SystemExit("没有可用的 iOS 模拟器运行时")
runtime = runtimes[-1]["identifier"]
phones = [d for d in data["devices"].get(runtime, []) if d.get("isAvailable") and "iPhone" in d["name"]]
if phones:
    print("existing|" + phones[0]["udid"] + "|" + runtime)
else:
    types = [t["identifier"] for t in data["devicetypes"] if "iPhone" in t["name"]]
    print("create|" + types[-1] + "|" + runtime)
PY
)
MODE="${INFO%%|*}"; REST="${INFO#*|}"; ARG1="${REST%%|*}"; RUNTIME="${REST#*|}"
if [ "$MODE" = "existing" ]; then
  UDID="$ARG1"; CREATED=0
else
  UDID=$(xcrun simctl create "shapr-smoke-$$" "$ARG1" "$RUNTIME"); CREATED=1
fi
echo "runtime=$RUNTIME udid=$UDID created=$CREATED"

cleanup() {
  xcrun simctl terminate "$UDID" "$BUNDLE_ID" >/dev/null 2>&1 || true
  if [ "$CREATED" = "1" ]; then
    xcrun simctl shutdown "$UDID" >/dev/null 2>&1 || true
    xcrun simctl delete "$UDID" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT

echo "== 启动模拟器并安装 =="
xcrun simctl boot "$UDID" >/dev/null 2>&1 || true
xcrun simctl bootstatus "$UDID" -b
xcrun simctl install "$UDID" "$APP"
xcrun simctl launch "$UDID" "$BUNDLE_ID"

echo "== 等 12s 让 wasm 初始化 =="
sleep 12
xcrun simctl io "$UDID" screenshot "$OUT_DIR/smoke.png" >/dev/null 2>&1 || true
ls -l "$OUT_DIR/smoke.png" 2>/dev/null || echo "截图失败"

# 探针文件比模拟器统一日志可靠：日志在慢实例上会收不到。
CONTAINER=$(xcrun simctl get_app_container "$UDID" "$BUNDLE_ID" data 2>/dev/null || true)
if [ -n "$CONTAINER" ] && [ -f "$CONTAINER/tmp/probe.json" ]; then
  cp "$CONTAINER/tmp/probe.json" "$OUT_DIR/probe.json"
fi
echo "== 壳探针 =="
cat "$OUT_DIR/probe.json" 2>/dev/null || echo "(没有 probe.json)"

fail=0
test -f "$OUT_DIR/probe.json" || { echo "app 没有写出 probe.json（页面没加载）"; fail=1; }
grep -q '"ok":true' "$OUT_DIR/probe.json" 2>/dev/null ||
  { echo "web 应用未完全就绪（canvas / 保存桥 / 打开桥 / huskNative）"; fail=1; }
grep -q '"offlineRules":true' "$OUT_DIR/probe.json" 2>/dev/null ||
  { echo "http(s) 阻断规则未生效"; fail=1; }

if [ "$fail" != "0" ]; then
  echo "冒烟测试失败" >&2
  exit 1
fi
echo "冒烟测试通过"
