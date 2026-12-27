#!/usr/bin/env python3
"""生成 Shapr Clone 的 App 图标：等轴多面体（24+ 面）剖面 + 鼠标指针，明暗两套配色。

做法：用半空间求交算出多面体的每个面（凸多边形），按画家算法排序、按法线打光，
再把切掉的那个角画成"剖面"（强调色 + 内嵌轮廓 + 剖面线）—— 所以每一面都是真空几何，
不是手画的假多边形。只依赖 Pillow，4x 超采样后 LANCZOS 缩小。

    python3 gen_icons.py --platform ios
    python3 gen_icons.py --platform android
    python3 gen_icons.py --platform all --preview /tmp/icon-preview.png
"""
from __future__ import annotations

import argparse
import json
import math
import os

from PIL import Image, ImageDraw

SS = 4  # 超采样倍数

PALETTES = {
    "light": {
        "bg_top": (247, 249, 252),
        "bg_bottom": (221, 227, 237),
        "ink": (28, 31, 37),
        "facet": (206, 214, 226),
        "accent": (47, 107, 224),
        "accent_deep": (30, 74, 160),
        "cursor_outline": (255, 255, 255),
    },
    "dark": {
        "bg_top": (22, 25, 32),
        "bg_bottom": (7, 8, 11),
        "ink": (236, 239, 244),
        "facet": (44, 50, 60),
        "accent": (110, 155, 255),
        "accent_deep": (44, 82, 170),
        "cursor_outline": (16, 18, 23),
    },
}

FACE_N = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
SECTION_N = (1 / math.sqrt(3),) * 3


def unit(v):
    ln = math.hypot(*v) or 1.0
    return tuple(c / ln for c in v)


def planes():
    """立方体 + 12 条棱倒角 + 8 个角倒角；其中一个角切得更深 = 剖面"""
    out = [(n, 1.0, False) for n in FACE_N]
    for i in range(3):
        for si in (1, -1):
            for j in range(i + 1, 3):
                for sj in (1, -1):
                    n = [0.0, 0.0, 0.0]
                    n[i], n[j] = si, sj
                    out.append((unit(n), 1.32, False))
    for sx in (1, -1):
        for sy in (1, -1):
            for sz in (1, -1):
                n = unit((sx, sy, sz))
                deep = (sx, sy, sz) == (1, 1, 1)
                out.append((n, 1.18 if deep else 1.52, deep))
    return out


def clip(poly, n, c):
    out = []
    for i, p in enumerate(poly):
        q = poly[(i + 1) % len(poly)]
        dp = sum(a * b for a, b in zip(p, n)) - c
        dq = sum(a * b for a, b in zip(q, n)) - c
        if dp <= 1e-9:
            out.append(p)
        if (dp < 0 < dq) or (dq < 0 < dp):
            t = dp / (dp - dq)
            out.append(tuple(p[k] + (q[k] - p[k]) * t for k in range(3)))
    return out


def face_polygon(n, c, all_planes):
    a = (0.0, 0.0, 1.0) if abs(n[2]) < 0.9 else (1.0, 0.0, 0.0)
    u = unit((n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]))
    v = (n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0])
    center = tuple(n[i] * c for i in range(3))
    r = 3.2
    poly = [
        tuple(center[k] + (u[k] + v[k]) * r for k in range(3)),
        tuple(center[k] + (-u[k] + v[k]) * r for k in range(3)),
        tuple(center[k] + (-u[k] - v[k]) * r for k in range(3)),
        tuple(center[k] + (u[k] - v[k]) * r for k in range(3)),
    ]
    for m, d, _ in all_planes:
        if abs(sum(a1 * b1 for a1, b1 in zip(m, n)) - 1) < 1e-9 and abs(d - c) < 1e-9:
            continue
        poly = clip(poly, m, d)
        if len(poly) < 3:
            return []
    return poly


def normal_of(pts):
    u = [pts[1][k] - pts[0][k] for k in range(3)]
    v = [pts[2][k] - pts[0][k] for k in range(3)]
    return unit((u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]))


def rotate(p, ax, ay):
    x, y, z = p
    ca, sa = math.cos(ay), math.sin(ay)
    x, z = x * ca + z * sa, -x * sa + z * ca
    ca, sa = math.cos(ax), math.sin(ax)
    y, z = y * ca - z * sa, y * sa + z * ca
    return (x, y, z)


def build_faces():
    ps = planes()
    faces = []
    for n, c, is_section in ps:
        poly = face_polygon(n, c, ps)
        if len(poly) < 3:
            continue
        faces.append((poly, is_section))
    return faces


def shade(base, n, lam):
    k = 0.66 + 0.34 * max(0.0, lam)
    return tuple(min(255, max(0, int(ch * k))) for ch in base)


def bg_gradient(S: int, top, bottom) -> Image.Image:
    img = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(img)
    for y in range(S):
        t = y / max(1, S - 1)
        d.line([(0, y), (S, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,))
    return img


def render(size: int, mode: str, padded: bool) -> Image.Image:
    pal = PALETTES[mode]
    S = size * SS
    if padded:
        img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    else:
        img = bg_gradient(S, pal["bg_top"], pal["bg_bottom"])
    d = ImageDraw.Draw(img)

    ax, ay = math.radians(35.264), math.radians(-45)  # 真正的等轴测：正对剖面
    faces = build_faces()
    proj = []
    for poly, is_section in faces:
        rp = [rotate(p, ax, ay) for p in poly]
        n = normal_of(rp)
        if n[2] <= 0.02:
            continue  # 背面
        proj.append((sum(p[2] for p in rp) / len(rp), rp, n, is_section))
    proj.sort(key=lambda t: t[0])

    span = max(abs(rotate(v, ax, ay)[0]) for v in
               [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)])
    fit = 0.70 if not padded else 0.62
    scale = (S * fit) / (2 * span)
    cx, cy = S / 2, S / 2
    lift = S * 0.02

    def to2d(p):
        return (cx + p[0] * scale, cy - p[1] * scale - lift)

    light = unit((-0.42, 0.72, 0.55))
    width = max(2, int(round(S * 0.0046)))
    for depth, rp, n, is_section in proj:
        pts = [to2d(p) for p in rp]
        lam = sum(n[i] * light[i] for i in range(3))
        if is_section:
            fill = pal["accent"] if lam > 0.35 else pal["accent_deep"]
            d.polygon(pts, fill=fill + (255,), outline=pal["ink"] + (150,), width=width)
            # 剖面内部：套一层收缩的轮廓 + 剖面线，读起来像 CAD 剖视图
            c3 = (sum(p[0] for p in rp) / len(rp), sum(p[1] for p in rp) / len(rp), sum(p[2] for p in rp) / len(rp))
            inner = [to2d(tuple(c3[k] + (p[k] - c3[k]) * 0.58 for k in range(3))) for p in rp]
            d.polygon(inner, fill=pal["accent_deep"] + (255,), outline=pal["ink"] + (120,), width=max(1, width // 2))
            layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
            ImageDraw.Draw(layer).polygon(pts, fill=(255, 255, 255, 60))
            mask = layer.split()[3]
            hatch = Image.new("RGBA", (S, S), (0, 0, 0, 0))
            hd = ImageDraw.Draw(hatch)
            step = max(3, int(S * 0.018))
            for k in range(-S, S * 2, step):
                hd.line([(k, 0), (k + S, S)], fill=pal["ink"] + (46,), width=max(1, width // 2))
            img.paste(hatch, (0, 0), mask)
        else:
            fill = shade(pal["facet"], n, lam)
            d.polygon(pts, fill=fill + (255,), outline=pal["ink"] + (104,), width=width)

    draw_cursor(d, S, pal, width)
    out = img.resize((size, size), Image.LANCZOS)
    # App Store 不接受带 alpha 通道的图标：不透明的整块一律拍平成 RGB
    return out if padded else out.convert("RGB")


def draw_cursor(d: ImageDraw.ImageDraw, S: int, pal, width: int):
    """右下角鼠标指针：实心箭头 + 反色描边，压在实体边缘上"""
    ox, oy = S * 0.655, S * 0.585
    h = S * 0.265
    pts = [(0, 0), (0, 0.78), (0.21, 0.60), (0.35, 0.94), (0.52, 0.86), (0.38, 0.53), (0.62, 0.50)]
    poly = [(ox + x * h, oy + y * h) for x, y in pts]
    d.line(poly + [poly[0]], fill=pal["cursor_outline"] + (255,), width=int(width * 3.2), joint="curve")
    d.polygon(poly, fill=pal["accent"] + (255,), outline=pal["cursor_outline"] + (255,))
    d.line(poly + [poly[0]], fill=pal["accent_deep"] + (255,), width=max(2, width))


def save(img: Image.Image, path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, "PNG", optimize=True)


IOS_SIZES = [
    ("AppIcon20x20@2x", 40), ("AppIcon20x20@3x", 60),
    ("AppIcon29x29", 29), ("AppIcon29x29@2x", 58), ("AppIcon29x29@3x", 87),
    ("AppIcon40x40@2x", 80), ("AppIcon40x40@3x", 120),
    ("AppIcon60x60@2x", 120), ("AppIcon60x60@3x", 180),
    ("AppIcon76x76", 76), ("AppIcon76x76@2x", 152),
    ("AppIcon83.5x83.5@2x", 167), ("AppIcon1024", 1024),
]

ANDROID_DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}


def gen_ios(root: str) -> int:
    icons = os.path.join(root, "shapr-mobile", "ios", "Resources", "Icons")
    for name, size in IOS_SIZES:
        save(render(size, "light", False), os.path.join(icons, f"{name}.png"))
        save(render(size, "dark", False), os.path.join(icons, f"{name}~dark.png"))
    set_dir = os.path.join(root, "shapr-mobile", "ios", "Resources", "AppIcon.appiconset")
    images = []
    for name, size in IOS_SIZES:
        for appearance, suffix in (("light", ""), ("dark", "~dark")):
            save(render(size, appearance, False), os.path.join(set_dir, f"{name}{suffix}.png"))
            item = {"filename": f"{name}{suffix}.png", "idiom": "universal", "platform": "ios", "size": f"{size}x{size}"}
            if suffix:
                item["appearances"] = [{"appearance": "luminosity", "value": "dark"}]
            images.append(item)
    with open(os.path.join(set_dir, "Contents.json"), "w") as f:
        json.dump({"images": images, "info": {"author": "xcode", "version": 1}}, f, indent=2)
    return len(IOS_SIZES) * 4


def gen_android(root: str) -> int:
    res = os.path.join(root, "shapr-mobile", "android", "app", "src", "main", "res")
    count = 0
    for density, k in ANDROID_DENSITIES.items():
        legacy = int(round(48 * k))
        for name in ("ic_launcher", "ic_launcher_round"):
            save(render(legacy, "light", False), os.path.join(res, f"mipmap-{density}", f"{name}.png"))
            save(render(legacy, "dark", False), os.path.join(res, f"mipmap-night-{density}", f"{name}.png"))
            count += 2
        save(render(int(round(108 * k)), "light", True), os.path.join(res, f"mipmap-{density}", "ic_launcher_foreground.png"))
        save(render(int(round(108 * k)), "dark", True), os.path.join(res, f"mipmap-{density}", "ic_launcher_foreground_night.png"))
        count += 2
    adaptive = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
        '    <background android:drawable="@color/ic_launcher_background" />\n'
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground{night}" />\n'
        '</adaptive-icon>\n'
    )
    # 日间：浅底 + 深色前景；夜间（values-night 换底色）：深底 + 亮色前景
    for folder, night in (("mipmap-anydpi-v26", ""), ("mipmap-night-anydpi-v26", "_night")):
        target = os.path.join(res, folder)
        os.makedirs(target, exist_ok=True)
        for name in ("ic_launcher", "ic_launcher_round"):
            with open(os.path.join(target, f"{name}.xml"), "w") as f:
                f.write(adaptive.format(night=night))
            count += 1
    for folder, color in (("values", "#EEF0F3"), ("values-night", "#0E1014")):
        target = os.path.join(res, folder)
        os.makedirs(target, exist_ok=True)
        with open(os.path.join(target, "ic_launcher_background.xml"), "w") as f:
            f.write(
                '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
                f'    <color name="ic_launcher_background">{color}</color>\n</resources>\n'
            )
        count += 1
    return count


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--platform", default="all", choices=["ios", "android", "all"])
    ap.add_argument("--root", default=os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
    ap.add_argument("--preview", default="")
    args = ap.parse_args()
    total = 0
    if args.platform in ("ios", "all"):
        total += gen_ios(args.root)
    if args.platform in ("android", "all"):
        total += gen_android(args.root)
    if args.preview:
        sheet = Image.new("RGBA", (1024, 620), (255, 255, 255, 255))
        sheet.paste(render(512, "light", False), (0, 0))
        sheet.paste(render(512, "dark", False), (512, 0))
        sheet.paste(render(200, "light", True), (60, 410), None)
        sheet.paste(render(200, "dark", True), (320, 410), None)
        save(render(120, "light", False), "/tmp/_i120.png")
        sheet.paste(Image.open("/tmp/_i120.png"), (560, 450), None)
        save(render(60, "dark", False), "/tmp/_i60.png")
        sheet.paste(Image.open("/tmp/_i60.png"), (720, 480), None)
        sheet.save(args.preview)
    print(f"icons: {total} files")


if __name__ == "__main__":
    main()
