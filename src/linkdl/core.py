"""解析内核（iOS 最小壳）。

上游 app/core.py 有 2600 行，依赖 PySide6、登录、网盘、弹幕、B 站 API 等十几个模块，iOS 沙盒里跑不了。
这里只保留主链路：分享文本 → 链接 → yt-dlp 解析 → 清晰度列表 → 下载。
抖音/快手/小红书/视频号的提取器直接复用上游 app/extractors.py（逐字复制、未改动）。
"""
from __future__ import annotations

import os
import re

from yt_dlp.utils import DownloadError

from . import extractors

# ---------------------------------------------------------------- 链接提取
# 与上游 app/core.py 的 _LINK_RE / extract_urls 同一套规则：正文里挑链接，单独的 B站 BV 号补成视频链接
_URL_RE = re.compile(r"https?://[A-Za-z0-9\-._~:/?#\[\]@!$&'()*+,;=%]+", re.I)
_LINK_RE = re.compile(_URL_RE.pattern + r'|(?<![A-Za-z0-9])(?-i:(BV1[0-9A-Za-z]{9}))(?![A-Za-z0-9])', re.I)


def extract_urls(text):
    """从分享文本中提取所有链接（去重、保持顺序）。"""
    urls, seen = [], set()
    for m in _LINK_RE.finditer(text or ''):
        if m.group(1):
            bv = m.group(1)
            if any(bv in x for x in urls):
                continue
            u = f'https://www.bilibili.com/video/{bv}'
            if u not in seen:
                seen.add(u)
                urls.append(u)
            continue
        u = m.group(0)
        while u and u[-1] in '.,;:!?\'")]}':
            close = u[-1]
            pair = {')': '(', ']': '[', '}': '{'}.get(close)
            if pair and u.count(pair) >= u.count(close):
                break
            u = u[:-1]
        if len(u) > 10 and u not in seen:
            seen.add(u)
            urls.append(u)
    return urls


# ---------------------------------------------------------------- yt-dlp
BASE_OPTS = {
    'quiet': True,
    'no_warnings': True,
    'noprogress': True,
    'socket_timeout': 20,
    'retries': 3,
    'fragment_retries': 3,
    'nocheckcertificate': False,
    'cachedir': False,
    'noplaylist': False,
}


def _register(ydl):
    """复刻上游 extractors.register()，只是不装 fastfd / fragfix 两个多连接下载补丁（iOS 上先走 yt-dlp 原本的单连接）。"""
    for patch in (extractors._patch_bilibili, extractors._patch_twitter,
                  extractors._patch_instagram, extractors._patch_tiktok):
        patch()
    for ie in (*extractors.CUSTOM_EXTRACTORS, extractors._tiktok_photo_ie()):
        ydl.add_info_extractor(ie())
    ydl.add_default_info_extractors()


def new_ydl(opts=None):
    import yt_dlp
    extractors.page_fetch = None      # 没有内置浏览器，视频号那条路不可用
    ydl = yt_dlp.YoutubeDL({**BASE_OPTS, **(opts or {})}, auto_init=False)
    _register(ydl)
    return ydl


def _fmt_size(n):
    if not n:
        return ''
    return f'{n / 1048576:.1f} MB' if n >= 1048576 else f'{n / 1024:.0f} KB'


def _quality(info):
    """视频格式 → 清晰度选项（短边分辨率 + 编码 + 预估大小）。"""
    out = []
    for f in info.get('formats') or []:
        if f.get('vcodec') == 'none' or not f.get('url'):
            continue
        h = min(f.get('height') or 0, f.get('width') or 0) or f.get('height') or 0
        if not h:
            continue
        label = f'{h}p' + (f' {f["fps"]:.0f}fps' if f.get('fps') else '')
        label += f' · {f.get("ext", "")} · {_fmt_size(f.get("filesize") or f.get("filesize_approx"))}'.rstrip(' ·')
        out.append({
            'format_id': str(f['format_id']),
            'label': label,
            'height': h,
            'ext': f.get('ext') or '',
            'vcodec': f.get('vcodec') or '',
            'acodec': f.get('acodec') or '',
            'filesize': f.get('filesize') or f.get('filesize_approx') or 0,
        })
    out.sort(key=lambda x: (-x['height'], -x['filesize']))
    if not out:
        # 直链视频、部分小网站：没有分辨率信息，给一个「按最好」的兜底选项
        f = next((f for f in info.get('formats') or [] if f.get('url')), None) or info
        if f.get('url'):
            out.append({'format_id': str(f.get('format_id') or 'best'), 'label': '原画/最佳（未标注分辨率）',
                        'height': f.get('height') or 0, 'ext': f.get('ext') or '',
                        'vcodec': f.get('vcodec') or '', 'acodec': f.get('acodec') or '',
                        'filesize': f.get('filesize') or 0})
    return out


def parse(url):
    """解析一个链接，返回 {'title', 'uploader', 'duration', 'thumbnail', 'webpage_url', 'qualities'}。"""
    with new_ydl() as ydl:
        info = ydl.extract_info(url, download=False)
        if info.get('_type') == 'playlist' and info.get('entries'):
            first = next((e for e in info['entries'] if e), None)
            if first is None:
                raise DownloadError('这个链接里没有可下载的内容')
            info = first
        info = ydl.sanitize_info(info)
    return {
        'title': info.get('title') or '(无标题)',
        'uploader': info.get('uploader') or info.get('channel') or '',
        'duration': info.get('duration') or 0,
        'thumbnail': info.get('thumbnail') or '',
        'webpage_url': info.get('webpage_url') or url,
        'qualities': _quality(info),
    }


def download(url, outdir, format_id=None, on_progress=None):
    """下载到 outdir，返回最终文件路径。format_id 为空时选最好的 mp4。"""
    os.makedirs(outdir, exist_ok=True)
    if format_id:
        spec = f'{format_id}+bestaudio/{format_id}/best'
    else:
        spec = 'bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b'
    opts = {
        'format': spec,
        'outtmpl': os.path.join(outdir, '%(title).80B [%(id)s].%(ext)s'),
        'merge_output_format': 'mp4',
        'progress_hooks': [on_progress] if on_progress else [],
    }
    with new_ydl(opts) as ydl:
        info = ydl.extract_info(url, download=True)
        return ydl.prepare_filename(info)
