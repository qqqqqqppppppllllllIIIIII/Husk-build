#!/usr/bin/env bash
# 打「未签名 .ipa」：Payload/IOSDownloader.app → zip。
#
# 注意：未签名 ipa 不能直接装到非越狱设备上（iOS 要求有效的代码签名）。
# 这个产物的用途是「可交付的构建结果」：交给 AltStore/Sideloadly 之类的工具再签，
# 或者由有证书的人在 macOS 上用 `codesign` 后重打包。
set -euo pipefail

cd "$(dirname "$0")/.."
./scripts/build-app.sh

APP="build/DerivedData/Build/Products/Release-iphoneos/IOSDownloader.app"
OUT="build/IOSDownloader-unsigned.ipa"

rm -rf build/Payload build/*.ipa
mkdir -p build/Payload
cp -R "$APP" build/Payload/
# 打包前清掉调试残留，缩小体积（.app 里不该有这些，防御性写法）。
rm -rf "build/Payload/IOSDownloader.app/_CodeSignature"

(cd build && /usr/bin/zip -qry "IOSDownloader-unsigned.ipa" Payload)
ls -lh "$OUT"
shasum -a 256 "$OUT" || true
