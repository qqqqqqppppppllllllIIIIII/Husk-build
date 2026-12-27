#!/usr/bin/env bash
# 交叉编译 OpenCascade 为 iOS 静态库，并合并成单个 libocct.a
# 用法: build-occt-ios.sh <iphoneos|iphonesimulator> <输出目录>
# 环境变量: OCCT_VERSION（默认 7.9.1）、MIN_IOS（默认 17.0）、OCCT_ARCH（默认 arm64）
set -euo pipefail

SDK="${1:-iphoneos}"
OUT="${2:-out/device}"
VERSION="${OCCT_VERSION:-7.9.1}"
MIN_IOS="${MIN_IOS:-17.0}"
ARCH="${OCCT_ARCH:-arm64}"

if [[ "$SDK" != "iphoneos" && "$SDK" != "iphonesimulator" ]]; then
  echo "未知 SDK: $SDK" >&2
  exit 2
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
WORK="${ROOT}/ThirdParty/.build"
mkdir -p "$WORK" "$OUT"

TAG="V${VERSION//./_}"
SRC="${WORK}/occt-${VERSION}"
ARCHIVE="${WORK}/occt-${VERSION}.tar.gz"

if [[ ! -d "$SRC" ]]; then
  echo "==> 下载 OCCT ${VERSION}"
  curl -fL --retry 3 -o "$ARCHIVE" \
    "https://codeload.github.com/Open-Cascade-SAS/OCCT/tar.gz/refs/tags/${TAG}"
  rm -rf "$WORK/extract"
  mkdir -p "$WORK/extract"
  tar xzf "$ARCHIVE" -C "$WORK/extract"
  EXTRACTED="$(find "$WORK/extract" -mindepth 1 -maxdepth 1 -type d | head -n 1)"
  if [[ -z "$EXTRACTED" ]]; then
    echo "解压目录为空: $WORK/extract" >&2
    exit 3
  fi
  mv "$EXTRACTED" "$SRC"
fi

BUILD="${WORK}/build-${SDK}-${ARCH}"
PREFIX="${WORK}/prefix-${SDK}-${ARCH}"
JOBS="$(getconf _NPROCESSORS_ONLN 2>/dev/null || sysctl -n hw.ncpu 2>/dev/null || echo 3)"

echo "==> 配置 OCCT (${SDK}/${ARCH}, iOS ${MIN_IOS})"
cmake -S "$SRC" -B "$BUILD" -G Ninja \
  -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_SYSTEM_NAME=iOS \
  -DCMAKE_OSX_SYSROOT="$SDK" \
  -DCMAKE_OSX_ARCHITECTURES="$ARCH" \
  -DCMAKE_OSX_DEPLOYMENT_TARGET="$MIN_IOS" \
  -DCMAKE_INSTALL_PREFIX="$PREFIX" \
  -DCMAKE_POSITION_INDEPENDENT_CODE=ON \
  -DBUILD_LIBRARY_TYPE=Static \
  -DBUILD_MODULE_FoundationClasses=ON \
  -DBUILD_MODULE_ModelingData=ON \
  -DBUILD_MODULE_ModelingAlgorithms=ON \
  -DBUILD_MODULE_Visualization=OFF \
  -DBUILD_MODULE_ApplicationFramework=ON \
  -DBUILD_MODULE_DataExchange=ON \
  -DBUILD_MODULE_Draw=OFF \
  -DBUILD_DOC_Overview=OFF \
  -DBUILD_Inspector=OFF \
  -DUSE_TK=OFF -DUSE_TCL=OFF \
  -DUSE_FREETYPE=OFF -DUSE_OPENGL=OFF -DUSE_GLES2=OFF -DUSE_XLIB=OFF \
  -DUSE_VTK=OFF -DUSE_RAPIDJSON=OFF -DUSE_DRACO=OFF -DUSE_TBB=OFF \
  -DUSE_FFMPEG=OFF -DUSE_OPENVR=OFF -DUSE_FREEIMAGE=OFF

echo "==> 编译 OCCT（-j ${JOBS}）"
cmake --build "$BUILD" --parallel "$JOBS"
cmake --install "$BUILD"

echo "==> 合并静态库"
mkdir -p "$OUT/lib" "$OUT/include"
LIBS=$(find "$PREFIX/lib" -name '*.a' | sort)
# shellcheck disable=SC2086
libtool -static -o "$OUT/lib/libocct.a" $LIBS

rm -rf "$OUT/include/opencascade"
cp -R "$PREFIX/include/opencascade" "$OUT/include/opencascade"

echo "==> 完成: $OUT/lib/libocct.a"
ls -la "$OUT/lib/libocct.a"
