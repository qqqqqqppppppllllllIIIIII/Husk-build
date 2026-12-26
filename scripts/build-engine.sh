#!/usr/bin/env bash
# 编 iOS 静态库 libmdm_ios.a（mis 的 mdm-engine + 我们的 C ABI）。
# 必须在 macOS 上跑：要 Xcode 的 iOS SDK、clang、cmake（aws-lc-sys 用）。
#
#   ./scripts/build-engine.sh                 # 真机 arm64
#   ./scripts/build-engine.sh aarch64-apple-ios-sim   # 模拟器（Apple Silicon 主机）
set -euo pipefail

cd "$(dirname "$0")/.."
TARGET="${1:-aarch64-apple-ios}"

echo "== target: $TARGET =="
rustup target add "$TARGET"

# 引擎（上游 mis）声明 rust-version = 1.98 / edition 2024；工具链太旧会在依赖解析阶段直接失败。
RUSTC_VER="$(rustc --version | awk '{print $2}')"
echo "== rustc: $RUSTC_VER =="

# 关掉 browser-connection（wreq/BoringSSL）是在 Cargo.toml 里做的：
# 这一步不该看到 BoringSSL 的构建产物，看到说明特性没关掉。
cargo build --manifest-path engine-ffi/Cargo.toml --release --target "$TARGET"

LIB="engine-ffi/target/$TARGET/release/libmdm_ios.a"
if [[ ! -f "$LIB" ]]; then
  echo "!! 没有产出 $LIB" >&2
  exit 1
fi
ls -lh "$LIB"

# 顺手确认 ABI 符号在（防着手滑把 crate-type 改回 lib）。
if ! nm -gU "$LIB" 2>/dev/null | grep -q "_mdm_engine_new"; then
  echo "::warning::nm 没找到 _mdm_engine_new，检查 crate-type 是不是 staticlib"
fi
