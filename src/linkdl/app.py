"""Toga 界面（iOS 最小壳）：粘贴分享文本 → 解析 → 选清晰度 → 下载。"""
import asyncio
import os
import sys
import traceback

import toga
from toga.constants import CENTER
from toga.style import Pack
from toga.style.pack import COLUMN, ROW

from . import core


def _documents():
    """iOS 沙盒里的 Documents（可用「文件」App 打开）；其它平台用当前目录下的 downloads。"""
    try:
        return str(toga.App.app.paths.documents)
    except Exception:                                          # noqa: BLE001 - 非 iOS 平台没有 documents
        return os.path.join(os.getcwd(), 'downloads')


def log(msg):
    """启动诊断日志：写到 Documents/launch.log（真机上看不到 stdout，闪退后只能靠它定位）。"""
    text = msg if isinstance(msg, str) else repr(msg)
    try:
        with open(os.path.join(_documents(), 'launch.log'), 'a', encoding='utf-8') as f:
            f.write(text + '\n')
    except Exception:                                          # noqa: BLE001 - 日志本身不能影响启动
        pass


class LinkDownloader(toga.App):
    def startup(self):
        log(f'startup 开始 py={sys.version.split()[0]} toga={toga.__version__}')
        try:
            self._build_ui()
            log('startup 完成')
        except Exception:                                      # noqa: BLE001 - 记录后继续抛给 toga 的崩溃对话框
            log('startup 失败:\n' + traceback.format_exc())
            raise

    def _build_ui(self):
        self.main_window = toga.Window(title='链接解析下载器')


        self.url_input = toga.MultilineTextInput(
            placeholder='粘贴分享链接或整段分享文字（可多条）',
            style=Pack(flex=1),
        )
        self.parse_btn = toga.Button('解析', on_press=self.do_parse, style=Pack(width=80, margin_left=8))

        self.info_label = toga.Label('还没解析', style=Pack(margin=(8, 8)))
        self.quality_select = toga.Selection(items=[], style=Pack(margin=(0, 8)))
        self.download_btn = toga.Button('下载所选清晰度', on_press=self.do_download, enabled=False,
                                        style=Pack(margin=8))
        self.progress = toga.ProgressBar(max=100, value=0, style=Pack(margin=(0, 8), width=100))
        self.status = toga.Label('', style=Pack(margin=8, text_align=CENTER))

        self.main_window.content = toga.Box(
            style=Pack(direction=COLUMN, margin=8),
            children=[
                toga.Box(style=Pack(direction=ROW, height=120), children=[self.url_input, self.parse_btn]),
                self.info_label,
                toga.Label('清晰度：', style=Pack(margin_left=8)),
                self.quality_select,
                self.download_btn,
                self.progress,
                self.status,
            ],
        )
        self.main_window.show()
        self._urls = []
        self._info = None

    # ------------------------------------------------------------ 解析
    async def do_parse(self, widget):
        urls = core.extract_urls(self.url_input.value or '')
        if not urls:
            self.status.text = '没找到链接'
            return
        self._urls = urls
        self.parse_btn.enabled = False
        self.status.text = f'解析中（{len(urls)} 条）…'
        loop = asyncio.get_running_loop()
        try:
            info = await loop.run_in_executor(None, core.parse, urls[0])
        except Exception as e:                                   # noqa: BLE001 - 直接显示给用户
            traceback.print_exc()
            self.status.text = f'解析失败：{e}'
            return
        finally:
            self.parse_btn.enabled = True
        self._info = info
        qs = info['qualities']
        self.quality_select.items = [q['label'] for q in qs] or ['（没有可选清晰度，用默认最好的）']
        self.quality_select.enabled = bool(qs)
        self.info_label.text = f'{info["title"]}\n{info["uploader"]}  共 {len(qs)} 个清晰度'
        self.download_btn.enabled = True
        self.status.text = '解析完成，选清晰度后点下载'

    # ------------------------------------------------------------ 下载
    async def do_download(self, widget):
        if not self._info:
            return
        if not self._urls:
            self.status.text = '先解析'
            return
        idx = self.quality_select.value
        labels = [q['label'] for q in self._info['qualities']]
        fmt = self._info['qualities'][labels.index(idx)]['format_id'] if idx in labels else None
        outdir = _documents()
        loop = asyncio.get_running_loop()

        def hook(d):
            if d.get('status') != 'downloading':
                return
            total = d.get('total_bytes') or d.get('total_bytes_estimate') or 0
            got = d.get('downloaded_bytes') or 0
            if not total:
                return
            pct = got * 100 / total
            loop.call_soon_threadsafe(self._show_progress, pct)

        self.download_btn.enabled = False
        self.status.text = '下载中…'
        try:
            path = await loop.run_in_executor(None, core.download, self._urls[0], outdir, fmt, hook)
        except Exception as e:                                   # noqa: BLE001
            traceback.print_exc()
            self.status.text = f'下载失败：{e}'
            return
        finally:
            self.download_btn.enabled = True
        self.progress.value = 100
        self.status.text = f'已保存：{os.path.basename(path)}（在「文件」App 的 链接解析下载器 里）'

    def _show_progress(self, pct):
        self.progress.value = pct
        self.status.text = f'下载中… {pct:.0f}%'


def main():
    """Briefcase 入口（`python -m linkdl` 走 __main__.py → 这里）。"""
    app = LinkDownloader()

    def hook(exc_type, exc, tb):
        log('未捕获异常:\n' + ''.join(traceback.format_exception(exc_type, exc, tb)))

    sys.excepthook = hook
    log('main() 返回 App 实例')
    return app
