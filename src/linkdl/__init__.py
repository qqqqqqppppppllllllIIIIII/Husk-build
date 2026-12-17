"""链接解析下载器 —— iOS 最小可用壳。"""


def main():
    """也支持以 `linkdl:main` 方式启动（Briefcase 默认走 `-m linkdl`）。"""
    from .app import main as _main

    return _main()
