#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 dylib 注入 ipa（纯 Python，不依赖 apt / frida / 第三方包）

做的事：
  1. 解包 ipa，定位 Payload/*.app 与 CFBundleExecutable
  2. 把 dylib 放进 Payload/*.app/Frameworks/
  3. 给主程序 Mach-O 增加 LC_LOAD_DYLIB（写入 load commands 后面的空闲填充区）
  4. 结构校验：load commands 自洽、不越界、__TEXT 首段未被覆盖、签名 blob 边界、
     dylib 的 LC_ID_DYLIB / CPU 类型
  5. 重新打包（Payload/ 结构不变）
  6. 若本机有 ldid 或 codesign，自动重签；否则明确提示必须用签名工具重签

用法：
  python3 inject.py --ipa 原.ipa --dylib libstardewcheat.dylib -o 注入后.ipa
  python3 inject.py --check-only 注入后.ipa
"""
import argparse
import os
import plistlib
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import zipfile

MH_MAGIC_64 = 0xFEEDFACF
MH_DYLIB = 0x6
FAT_MAGIC = 0xCAFEBABE
FAT_MAGIC_64 = 0xCAFEBABF
LC_SEGMENT_64 = 0x19
LC_LOAD_DYLIB = 0xC
LC_ID_DYLIB = 0xD
LC_CODE_SIGNATURE = 0x1D
LC_BUILD_VERSION = 0x32
LC_VERSION_MIN_IPHONEOS = 0x25
CPU_TYPE_ARM64 = 0x0100000C
CPU_TYPE_ARM64_32 = 0x0200000C

DEFAULT_INSTALL_NAME = "@executable_path/Frameworks/libstardewcheat.dylib"


def align(v, a):
    return (v + a - 1) // a * a


class Slice(object):
    """一个 Mach-O 切片（thin 文件就是整个文件）"""

    def __init__(self, data, offset=0, size=None):
        self.data = data
        self.off = offset
        self.size = size if size is not None else len(data) - offset
        magic = struct.unpack_from("<I", data, offset)[0]
        if magic != MH_MAGIC_64:
            raise ValueError("不是 64 位 Mach-O（magic=0x%08x）" % magic)
        (self.cputype, self.cpusubtype, self.filetype, self.ncmds,
         self.sizeofcmds, self.flags, _) = struct.unpack_from("<IiiIIII", data, offset + 4)
        self.header_size = 32

    def commands(self):
        out = []
        o = self.off + self.header_size
        for _ in range(self.ncmds):
            cmd, cmdsize = struct.unpack_from("<II", self.data, o)
            if cmdsize < 8 or o + cmdsize > self.off + self.size:
                raise ValueError("load command 越界/尺寸非法 @0x%x" % o)
            out.append((o, cmd, cmdsize))
            o += cmdsize
        return out

    def commands_end(self):
        return self.off + self.header_size + self.sizeofcmds

    def segments(self):
        segs = []
        for o, cmd, cmdsize in self.commands():
            if cmd != LC_SEGMENT_64:
                continue
            name = self.data[o + 8:o + 24].rstrip(b"\0").decode("utf-8", "replace")
            vmaddr, vmsize, fileoff, filesize = struct.unpack_from("<QQQQ", self.data, o + 24)
            nsects = struct.unpack_from("<I", self.data, o + 64)[0]
            sects = []
            for i in range(nsects):
                so = o + 72 + i * 80
                sname = self.data[so:so + 16].rstrip(b"\0").decode("utf-8", "replace")
                addr, size = struct.unpack_from("<QQ", self.data, so + 32)
                soff = struct.unpack_from("<I", self.data, so + 48)[0]
                sects.append({"name": sname, "addr": addr, "size": size, "offset": soff})
            segs.append({"name": name, "vmaddr": vmaddr, "vmsize": vmsize,
                         "fileoff": fileoff, "filesize": filesize, "sects": sects})
        return segs

    def first_payload_offset(self):
        """load commands 之后第一个有文件内容的位置，用来判断还能不能塞新命令"""
        cands = [len(self.data)]
        for seg in self.segments():
            if seg["fileoff"] > 0:
                cands.append(seg["fileoff"])
            for s in seg["sects"]:
                if s["offset"] > 0:
                    cands.append(s["offset"])
        return min(cands)

    def dylib_paths(self):
        out = []
        for o, cmd, cmdsize in self.commands():
            if cmd in (LC_LOAD_DYLIB, LC_ID_DYLIB):
                name_off = struct.unpack_from("<I", self.data, o + 8)[0]
                raw = self.data[o + name_off:o + cmdsize].split(b"\0")[0]
                out.append((cmd, raw.decode("utf-8", "replace")))
        return out

    def code_signature(self):
        for o, cmd, cmdsize in self.commands():
            if cmd == LC_CODE_SIGNATURE:
                dataoff, datasize = struct.unpack_from("<II", self.data, o + 8)
                return dataoff, datasize
        return None

    def min_os(self):
        for o, cmd, cmdsize in self.commands():
            if cmd == LC_BUILD_VERSION:
                platform, minos = struct.unpack_from("<II", self.data, o + 8)
                return "%d.%d" % (minos >> 16, (minos >> 8) & 0xFF)
            if cmd == LC_VERSION_MIN_IPHONEOS:
                v = struct.unpack_from("<I", self.data, o + 8)[0]
                return "%d.%d" % (v >> 16, (v >> 8) & 0xFF)
        return None


def slices_of(data):
    """返回 [(cputype, offset, size)]；thin 返回单元素"""
    if len(data) < 8:
        raise ValueError("文件过小")
    magic = struct.unpack_from(">I", data, 0)[0]
    if magic in (FAT_MAGIC, FAT_MAGIC_64):
        n = struct.unpack_from(">I", data, 4)[0]
        out = []
        for i in range(n):
            if magic == FAT_MAGIC:
                cputype, cpusub, off, size, _ = struct.unpack_from(">iiIII", data, 8 + i * 20)
            else:
                cputype, cpusub, off, size, _, _ = struct.unpack_from(">iiQQII", data, 8 + i * 32)
            out.append((cputype & 0xFFFFFFFF, off, size))
        return out
    return [(struct.unpack_from("<i", data, 4)[0] & 0xFFFFFFFF, 0, len(data))]


def patch_add_dylib(data, path):
    """给 data（bytearray）里的所有 arm64 切片加 LC_LOAD_DYLIB，返回信息列表"""
    infos = []
    for cputype, off, size in slices_of(bytes(data)):
        if cputype != CPU_TYPE_ARM64:
            continue
        sl = Slice(data, off, size)
        existing = [p for c, p in sl.dylib_paths() if c == LC_LOAD_DYLIB]
        if path in existing:
            infos.append({"dylib": path, "already": True})
            continue

        name = path.encode() + b"\0"
        cmdsize = align(24 + len(name), 8)
        cmd = struct.pack("<IIIIII", LC_LOAD_DYLIB, cmdsize, 24, 2, 0x10000, 0x10000)
        cmd = (cmd + name).ljust(cmdsize, b"\0")

        end = sl.commands_end()
        limit = sl.first_payload_offset()
        if end + cmdsize > limit:
            raise RuntimeError(
                "load commands 后面只剩 %d 字节，放不下 %d 字节的 LC_LOAD_DYLIB"
                % (limit - end, cmdsize))

        data[end:end + cmdsize] = cmd
        struct.pack_into("<I", data, off + 16, sl.ncmds + 1)
        struct.pack_into("<I", data, off + 20, sl.sizeofcmds + cmdsize)
        infos.append({"dylib": path, "already": False, "used": cmdsize,
                      "free_after": limit - end - cmdsize})
    if not infos:
        raise RuntimeError("没有找到 arm64 切片")
    return infos


def verify_macho(data, expect_load=None, expect_dylib=False, label=""):
    ok = True
    msgs = []
    try:
        for cputype, off, size in slices_of(data):
            if cputype not in (CPU_TYPE_ARM64, CPU_TYPE_ARM64_32):
                continue
            sl = Slice(data, off, size)
            cmds = sl.commands()
            end = 32 + sl.sizeofcmds
            limit = sl.first_payload_offset()
            msgs.append("  %s: cputype=0x%x filetype=%d ncmds=%d sizeofcmds=%d"
                        % (label, cputype, sl.filetype, sl.ncmds, sl.sizeofcmds))
            if end > limit:
                msgs.append("  ✗ load commands(0x%x) 越过了首个段数据(0x%x)" % (end, limit))
                ok = False
            else:
                msgs.append("  ✓ load commands 结束=0x%x，首个段数据=0x%x，剩余 %d 字节"
                            % (end, limit, limit - end))
            if len(cmds) != sl.ncmds:
                msgs.append("  ✗ 实际可解析命令数(%d) != ncmds(%d)" % (len(cmds), sl.ncmds))
                ok = False
            cs = sl.code_signature()
            if cs:
                dataoff, datasize = cs
                if dataoff + datasize > off + size:
                    msgs.append("  ✗ 代码签名 blob 越界 (0x%x+0x%x)" % (dataoff, datasize))
                    ok = False
                else:
                    msgs.append("  ✓ 代码签名 blob 在界内 (off=0x%x size=0x%x)，但内容已失效"
                                % (dataoff, datasize))
            else:
                msgs.append("  ! 无 LC_CODE_SIGNATURE（需要签名工具补）")

            paths = [p for c, p in sl.dylib_paths() if c == LC_LOAD_DYLIB]
            if expect_load:
                cnt = paths.count(expect_load)
                if cnt == 1:
                    msgs.append("  ✓ LC_LOAD_DYLIB 已存在且唯一: %s" % expect_load)
                else:
                    msgs.append("  ✗ LC_LOAD_DYLIB 数量异常(%d): %s" % (cnt, expect_load))
                    ok = False
            if expect_dylib:
                if sl.filetype != MH_DYLIB:
                    msgs.append("  ✗ 不是 MH_DYLIB (filetype=%d)" % sl.filetype)
                    ok = False
                ids = [p for c, p in sl.dylib_paths() if c == LC_ID_DYLIB]
                msgs.append("  · LC_ID_DYLIB = %s" % (ids[0] if ids else "<缺失>"))
    except Exception as exc:  # noqa: BLE001
        msgs.append("  ✗ 解析异常: %s" % exc)
        ok = False
    return ok, msgs


def find_app_dir(root):
    payload = os.path.join(root, "Payload")
    if not os.path.isdir(payload):
        raise RuntimeError("ipa 里没有 Payload/")
    apps = [d for d in os.listdir(payload) if d.endswith(".app")]
    if not apps:
        raise RuntimeError("Payload/ 里没有 .app")
    return os.path.join(payload, sorted(apps)[0])


def read_info(app_dir):
    with open(os.path.join(app_dir, "Info.plist"), "rb") as fh:
        return plistlib.load(fh)


def maybe_resign(paths):
    ldid = shutil.which("ldid")
    codesign = shutil.which("codesign")
    if ldid:
        for p in paths:
            subprocess.run([ldid, "-S", p], check=False)
        return "ldid -S 重签完成"
    if codesign:
        for p in paths:
            subprocess.run([codesign, "-f", "-s", "-", p], check=False)
        return "codesign -f -s - 重签完成"
    return None


def repack(app_dir, out_path):
    payload_dir = os.path.dirname(app_dir.rstrip("/"))   # .../Payload
    root = os.path.dirname(payload_dir)                  # ipa 根
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for base, dirs, files in os.walk(root):
            dirs.sort()
            for name in sorted(files):
                full = os.path.join(base, name)
                arc = os.path.relpath(full, root)
                info = zipfile.ZipInfo(arc, date_time=(2024, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                mode = os.stat(full).st_mode & 0o777
                info.external_attr = (0o100000 | mode) << 16
                with open(full, "rb") as fh:
                    zf.writestr(info, fh.read())


def do_check(ipa_path, expect_load=DEFAULT_INSTALL_NAME):
    """只校验一个 ipa 的结构"""
    ok = True
    print("== 校验 %s" % ipa_path)
    with zipfile.ZipFile(ipa_path) as zf:
        names = zf.namelist()
        apps = sorted({n.split("/")[1] for n in names
                       if n.startswith("Payload/") and "/" in n[len("Payload/"):]})
        if not apps:
            print("✗ 没有 Payload/*.app")
            return False
        app = apps[0]
        info = plistlib.loads(zf.read("Payload/%s/Info.plist" % app))
        exe = info.get("CFBundleExecutable")
        print("  app=%s exe=%s minOS=%s" % (app, exe, info.get("MinimumOSVersion")))
        binary = zf.read("Payload/%s/%s" % (app, exe))
        good, msgs = verify_macho(binary, expect_load=expect_load, label="main")
        print("\n".join("  " + m for m in msgs))
        ok = ok and good

        dylib_rel = "Payload/%s/Frameworks/%s" % (app, os.path.basename(expect_load))
        if dylib_rel in names:
            good2, msgs2 = verify_macho(zf.read(dylib_rel), expect_dylib=True, label="dylib")
            print("\n".join("  " + m for m in msgs2))
            ok = ok and good2
        else:
            print("  ✗ 缺少 %s" % dylib_rel)
            ok = False
    print("== 结构校验: %s" % ("通过" if ok else "失败"))
    return ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ipa", help="输入 ipa")
    ap.add_argument("--dylib", help="要注入的 dylib")
    ap.add_argument("-o", "--out", help="输出 ipa")
    ap.add_argument("--install-name", default=DEFAULT_INSTALL_NAME)
    ap.add_argument("--no-repack-check", action="store_true")
    ap.add_argument("--check-only", metavar="IPA", help="只校验已有 ipa")
    args = ap.parse_args()

    if args.check_only:
        sys.exit(0 if do_check(args.check_only, args.install_name) else 1)

    if not (args.ipa and args.dylib and args.out):
        ap.error("需要 --ipa / --dylib / -o")

    with open(args.dylib, "rb") as fh:
        dylib_bytes = fh.read()
    good, msgs = verify_macho(dylib_bytes, expect_dylib=True, label="dylib")
    print("\n".join(msgs))
    if not good:
        sys.exit("dylib 结构不对，停止")

    tmp = tempfile.mkdtemp(prefix="sc-inject-")
    try:
        print("== 解包到 %s" % tmp)
        with zipfile.ZipFile(args.ipa) as zf:
            zf.extractall(tmp)

        app_dir = find_app_dir(tmp)
        info = read_info(app_dir)
        exe_name = info["CFBundleExecutable"]
        exe_path = os.path.join(app_dir, exe_name)
        print("== 主程序: %s (minOS=%s)" % (exe_path, info.get("MinimumOSVersion")))

        # 1) dylib 落到 Frameworks/
        fw_dir = os.path.join(app_dir, "Frameworks")
        os.makedirs(fw_dir, exist_ok=True)
        dst_dylib = os.path.join(fw_dir, os.path.basename(args.install_name))
        with open(dst_dylib, "wb") as fh:
            fh.write(dylib_bytes)
        print("== dylib -> %s" % os.path.relpath(dst_dylib, tmp))

        # 2) 主程序加 LC_LOAD_DYLIB
        with open(exe_path, "rb") as fh:
            binary = bytearray(fh.read())
        infos = patch_add_dylib(binary, args.install_name)
        for info_ in infos:
            if info_.get("already"):
                print("== LC_LOAD_DYLIB 已存在，跳过")
            else:
                print("== 已写入 LC_LOAD_DYLIB (%d 字节，剩余空闲 %d 字节)"
                      % (info_["used"], info_["free_after"]))
        with open(exe_path, "wb") as fh:
            fh.write(binary)

        # 3) 重签（有工具就签，没有就提示）
        signed = maybe_resign([exe_path, dst_dylib])
        if signed:
            print("== %s" % signed)
        else:
            print("== 未发现 ldid/codesign：主程序签名已失效，"
                  "必须用签名工具（Sideloadly / Azule / Esign / TrollStore-ldid）重签后再装")

        # 4) 打包 + 校验
        repack(app_dir, args.out)
        print("== 已生成 %s (%.1f MB)" % (args.out, os.path.getsize(args.out) / 1024 / 1024))
        if not args.no_repack_check:
            do_check(args.out, args.install_name)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
