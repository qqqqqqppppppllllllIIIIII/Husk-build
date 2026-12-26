#!/usr/bin/env bash
# xcodebuild 出未签名的 .app（真机架构，generic/platform=iOS）。
# 依赖：scripts/build-engine.sh 已经产出 engine-ffi/target/aarch64-apple-ios/release/libmdm_ios.a
set -euo pipefail

cd "$(dirname "$0")/.."

command -v xcodegen >/dev/null || { echo "需要 XcodeGen：brew install xcodegen" >&2; exit 1; }
[[ -f engine-ffi/target/aarch64-apple-ios/release/libmdm_ios.a ]] \
  || { echo "先跑 ./scripts/build-engine.sh" >&2; exit 1; }

xcodegen generate

xcodebuild \
  -project IOSDownloader.xcodeproj \
  -scheme IOSDownloader \
  -configuration Release \
  -sdk iphoneos \
  -destination 'generic/platform=iOS' \
  -derivedDataPath build/DerivedData \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" \
  build

BUILT="build/DerivedData/Build/Products/Release-iphoneos/IOSDownloader.app"
[[ -d "$BUILT" ]] || { echo "没找到 $BUILT" >&2; exit 1; }
echo "== app: $BUILT =="
