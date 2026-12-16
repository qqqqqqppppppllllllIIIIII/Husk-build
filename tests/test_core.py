"""解析内核自检（可在 Linux 上跑，不需要 macOS / Xcode）。

python tests/test_core.py            # 离线：链接提取 + 提取器注册
python tests/test_core.py --net      # 额外用真实 B站 链接跑一遍解析
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src'))

from linkdl import core  # noqa: E402


def test_extract_urls():
    text = ('3.97 复制打开抖音，看看【某某】的作品 https://v.douyin.com/iAbCdEf/ 复制此链接\n'
            'B站 BV1xx411c7mD 也不错\n'
            '还有 https://www.bilibili.com/video/BV1GJ411x7h7?p=1，重复 https://www.bilibili.com/video/BV1GJ411x7h7?p=1')
    urls = core.extract_urls(text)
    assert urls == [
        'https://v.douyin.com/iAbCdEf/',
        'https://www.bilibili.com/video/BV1xx411c7mD',
        'https://www.bilibili.com/video/BV1GJ411x7h7?p=1',
    ], urls
    print('链接提取 OK:', urls)


def test_registration():
    ydl = core.new_ydl()
    names = {ie.ie_key() for ie in ydl._ies.values()} if hasattr(ydl, '_ies') else set()
    for key in ('DouyinShare', 'KuaishouShare', 'XiaoHongShuNote'):
        assert any(key in n for n in names), (key, sorted(names)[:20])
    print(f'提取器注册 OK：共 {len(names)} 个，含抖音/快手/小红书补丁')
    ydl.close()


def test_parse(url):
    info = core.parse(url)
    assert info['title'], info
    print(f'解析 OK: {info["title"]!r} / {info["uploader"]} / {len(info["qualities"])} 个清晰度')
    for q in info['qualities'][:3]:
        print('   ', q['label'], q['format_id'])
    return info


if __name__ == '__main__':
    test_extract_urls()
    test_registration()
    if '--net' in sys.argv:
        test_parse('https://www.bilibili.com/video/BV1GJ411x7h7')
    print('全部通过')
