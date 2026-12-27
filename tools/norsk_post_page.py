#!/usr/bin/env python3
"""Почта Полли (norsk-post/) → worker/norsk-post-page.js, страница /norsk/post/. После любой правки norsk-post/: python3 tools/norsk_post_page.py
Код и голосовые вшиты в страницу, картинки жителей — site/images/norsk-post/."""
import json, pathlib, shutil
R = pathlib.Path(__file__).resolve().parent.parent; D = R / 'norsk-post'; I = R / 'site/images/norsk-post'; I.mkdir(parents=True, exist_ok=True)
for f in (D / 'art').glob('*.png'): shutil.copy(f, I / f.name)
html = (D / 'index.html').read_text(encoding='utf-8').replace('</title>', '</title>\n<meta name="robots" content="noindex">', 1)
fix = lambda s: s.replace('src="art/', 'src="/images/norsk-post/').replace('url(art/', 'url(/images/norsk-post/')
def put(tag, body):
    global html
    if html.count(tag) != 1: raise SystemExit('не нашлось: ' + tag)
    html = html.replace(tag, body)
put('<link rel="stylesheet" href="style.css">', '<style>' + fix((D / 'style.css').read_text(encoding='utf-8')) + '</style>')
for n in ('data', 'audio', 'cake', 'game'):
    js = fix((D / f'{n}.js').read_text(encoding='utf-8'))
    if '</script' in js.lower(): raise SystemExit(n + ': внутри есть </script')
    put(f'<script src="{n}.js"></script>', ("<script>window.PP_UID = '/*UID*/';</script>" if n == 'data' else '') + '<script>' + js + '</script>')
(R / 'worker/norsk-post-page.js').write_text('// Собрано tools/norsk_post_page.py из norsk-post/ — руками не править.\nexport const POST_HTML = ' + json.dumps(html, ensure_ascii=False) + ';\n', encoding='utf-8')
print('norsk-post-page.js', len(html))
