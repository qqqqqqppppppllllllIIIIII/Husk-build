#!/usr/bin/env bash
# 在 macOS 上把 shapr-mobile/web 打进原生壳，产出无证书（ad-hoc 签名）IPA。
# 用法: ./build.sh [输出目录]
#   IOS_SDK=iphonesimulator IOS_TARGET_SUFFIX=-simulator ./build.sh /tmp/sim-app   仅真机/模拟器切换
set -euo pipefail
cd "$(dirname "$0")"

APP_NAME="${APP_NAME:-ShaprClone}"
OUT_DIR="${1:-$PWD/build}"
SDK_NAME="${IOS_SDK:-iphoneos}"
DEPLOYMENT_TARGET="${IOS_DEPLOYMENT_TARGET:-15.0}"
TARGET="arm64-apple-ios${DEPLOYMENT_TARGET}${IOS_TARGET_SUFFIX:-}"
WEB_SRC="$PWD/../web"
APP="$OUT_DIR/$APP_NAME.app"
IPA="$OUT_DIR/shapr-clone-ios-unsigned.ipa"

if [ ! -f "$WEB_SRC/index.html" ] || [ ! -d "$WEB_SRC/assets" ]; then
  echo "缺少 web 构建产物：${WEB_SRC}（需要先跑 vite build 并把 dist 拷到 shapr-mobile/web）" >&2
  exit 1
fi

echo "== 清理 =="
rm -rf "$APP" "$OUT_DIR/Payload" "$IPA"
mkdir -p "$APP"

echo "== swiftc 编译（${SDK_NAME} / ${TARGET}）=="
xcrun --sdk "$SDK_NAME" swiftc \
  -parse-as-library \
  -sdk "$(xcrun --sdk "$SDK_NAME" --show-sdk-path)" \
  -target "$TARGET" \
  -O -whole-module-optimization \
  -module-name "$APP_NAME" \
  -framework UIKit -framework WebKit \
  -Xlinker -rpath -Xlinker /usr/lib/swift \
  -o "$APP/$APP_NAME" \
  Sources/*.swift

echo "== 组装 bundle =="
cp Resources/Info.plist "$APP/Info.plist"
printf 'APPL????' > "$APP/PkgInfo"
cp Resources/Icons/*.png "$APP/"
ditto "$WEB_SRC" "$APP/web"
rm -rf "$APP/web/.DS_Store"

# 资源必须与源码目录逐字节一致，防止打包漏文件。
if ! diff -r "$WEB_SRC" "$APP/web" >/dev/null; then
  echo "bundle 内 web 资源与 ${WEB_SRC} 不一致" >&2
  diff -r "$WEB_SRC" "$APP/web" >&2 || true
  exit 1
fi

echo "== ad-hoc 签名（不需要开发者证书）=="
codesign --force --sign - --timestamp=none "$APP"
codesign --verify --strict --verbose=2 "$APP"

if [ "$SDK_NAME" = "iphoneos" ]; then
  echo "== 打 IPA =="
  mkdir -p "$OUT_DIR/Payload"
  cp -R "$APP" "$OUT_DIR/Payload/"
  ( cd "$OUT_DIR" && zip -qry -x '*.DS_Store' "$(basename "$IPA")" Payload )
  echo "== 产物 =="
  ls -lh "$IPA"
  shasum -a 256 "$IPA"
fi

echo "== bundle 内容 =="
find "$APP" -maxdepth 2 -type f | sort
echo "ok: $APP"
