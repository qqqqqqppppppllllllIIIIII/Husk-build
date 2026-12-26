#!/usr/bin/env bash
# 校验 C ABI：头文件里的函数声明 与 lib.rs 的 #[no_mangle] 导出必须一一对应。
# 在 macOS/Linux 都能跑（纯文本比对），CI 与本地共用。
set -euo pipefail

cd "$(dirname "$0")/.."
HDR="engine-ffi/include/mdm_ios.h"
LIB="engine-ffi/src/lib.rs"

[[ -f "$HDR" && -f "$LIB" ]] || { echo "找不到 $HDR 或 $LIB" >&2; exit 1; }

hdr=$(grep -oE 'mdm_engine_[a-z_]+' "$HDR" | sort -u)
rust=$(grep -oE 'fn mdm_engine_[a-z_]+' "$LIB" | sed 's/fn //' | sort -u)

hdr_n=$(printf '%s\n' "$hdr" | wc -l | tr -d ' ')
rust_n=$(printf '%s\n' "$rust" | wc -l | tr -d ' ')
echo "头文件: $hdr_n 个符号 / lib.rs: $rust_n 个导出"

if ! diff <(printf '%s\n' "$hdr") <(printf '%s\n' "$rust") > /tmp/mdm-abi.diff; then
  echo "!! 头文件与 Rust 导出不一致：" >&2
  cat /tmp/mdm-abi.diff >&2
  exit 1
fi

printf '%s\n' "$hdr" | sed 's/^/  /'
echo "ABI 对齐 OK（$hdr_n 个）"
