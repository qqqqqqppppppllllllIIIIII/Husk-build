#!/usr/bin/env bash
# 直接用 iPhoneOS SDK 编出 arm64 dynamiclib，不需要 Xcode 工程
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ARCH="arm64"
MIN_IOS="${MIN_IOS:-13.0}"
SDK="${SDKROOT:-$(xcrun --sdk iphoneos --show-sdk-path)}"
OUT="${ROOT}/build"
DYLIB="libstardewcheat.dylib"
INSTALL_NAME="@executable_path/Frameworks/${DYLIB}"

echo "==> iPhoneOS SDK: ${SDK}"
echo "==> Xcode: $(xcodebuild -version | tr '\n' ' ')"
mkdir -p "${OUT}/obj" "${OUT}/out" "${OUT}/dobby"

# 1) Dobby：静态库，纯源码编译，不联网不依赖 CocoaPods
DOBBY_A="${OUT}/dobby/libdobby.a"
if [ ! -f "${DOBBY_A}" ]; then
  echo "==> 编译 Dobby"
  cmake -S "${ROOT}/third_party/dobby" -B "${OUT}/dobby-build" \
    -DCMAKE_SYSTEM_NAME=iOS \
    -DCMAKE_SYSTEM_PROCESSOR="${ARCH}" \
    -DCMAKE_OSX_ARCHITECTURES="${ARCH}" \
    -DCMAKE_OSX_SYSROOT="${SDK}" \
    -DCMAKE_OSX_DEPLOYMENT_TARGET="${MIN_IOS}" \
    -DCMAKE_BUILD_TYPE=Release \
    -DDOBBY_LIBRARY_TYPE=SHARED \
    -DPlugin.SymbolResolver=ON \
    -DDOBBY_BUILD_EXAMPLE=OFF \
    -DDOBBY_BUILD_TEST=OFF
  cmake --build "${OUT}/dobby-build" --target dobby_static -j"$(sysctl -n hw.ncpu)"
  BUILT="$(find "${OUT}/dobby-build" -name 'libdobby.a' | head -n1)"
  [ -n "${BUILT}" ] || { echo "Dobby 静态库没生成"; exit 1; }
  cp "${BUILT}" "${DOBBY_A}"
fi

# 2) 自己的源码
CFLAGS=(
  -arch "${ARCH}" -isysroot "${SDK}" -miphoneos-version-min="${MIN_IOS}"
  -fobjc-arc -O2 -Wall -fvisibility=hidden
  -I"${ROOT}/src" -I"${ROOT}/third_party/dobby/include"
)
OBJS=()
for f in "${ROOT}"/src/*.m; do
  o="${OUT}/obj/$(basename "${f%.m}").o"
  echo "==> clang $(basename "$f")"
  clang "${CFLAGS[@]}" -c "$f" -o "$o"
  OBJS+=("$o")
done

# 3) 链接
echo "==> link ${DYLIB}"
clang++ -arch "${ARCH}" -isysroot "${SDK}" -miphoneos-version-min="${MIN_IOS}" \
  -dynamiclib -Wl,-install_name,"${INSTALL_NAME}" -Wl,-dead_strip \
  -o "${OUT}/out/${DYLIB}" "${OBJS[@]}" "${DOBBY_A}" \
  -framework UIKit -framework Foundation -framework CoreGraphics -framework QuartzCore -lobjc -lc++

echo "==> 产物信息"
lipo -info "${OUT}/out/${DYLIB}"
otool -D "${OUT}/out/${DYLIB}" || true
otool -L "${OUT}/out/${DYLIB}"
nm -gU "${OUT}/out/${DYLIB}" | grep -E 'DobbyHook|SCEntryPoint' || true
file "${OUT}/out/${DYLIB}"
echo "==> done: ${OUT}/out/${DYLIB}"
