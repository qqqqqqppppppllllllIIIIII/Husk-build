#!/usr/bin/env bash
# xcodebuild 出未签名的 .app（真机架构，generic/platform=iOS）。
# 依赖：scripts/build-engine.sh 已经产出 engine-ffi/target/aarch64-apple-ios/release/libmdm_ios.a
#
#   IOS_DEPLOYMENT_TARGET=16.0 ./scripts/build-app.sh    # 默认 16.0
set -euo pipefail

cd "$(dirname "$0")/.."
DEPLOYMENT_TARGET="${IOS_DEPLOYMENT_TARGET:-16.0}"

command -v xcodegen >/dev/null || { echo "需要 XcodeGen：brew install xcodegen" >&2; exit 1; }
[[ -f engine-ffi/target/aarch64-apple-ios/release/libmdm_ios.a ]] \
  || { echo "先跑 ./scripts/build-engine.sh" >&2; exit 1; }

xcodegen generate

echo "== iOS deployment target: $DEPLOYMENT_TARGET =="
xcodebuild \
  -project IOSDownloader.xcodeproj \
  -scheme IOSDownloader \
  -configuration Release \
  -sdk iphoneos \
  -destination 'generic/platform=iOS' \
  -derivedDataPath build/DerivedData \
  IPHONEOS_DEPLOYMENT_TARGET="$DEPLOYMENT_TARGET" \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" \
  build

BUILT="build/DerivedData/Build/Products/Release-iphoneos/IOSDownloader.app"
[[ -d "$BUILT" ]] || { echo "没找到 $BUILT" >&2; exit 1; }
echo "== app: $BUILT =="
plutil -p "$BUILT/Info.plist" | grep -E 'MinimumOSVersion|CFBundleIdentifier' || true
