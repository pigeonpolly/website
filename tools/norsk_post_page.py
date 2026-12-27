#!/usr/bin/env python3
"""Почта Полли (norsk-post/) → worker/norsk-post-page.js, страница /norsk/post/. После любой правки norsk-post/: python3 tools/norsk_post_page.py
Код и голосовые вшиты в страницу, картинки жителей — site/images/norsk-post/."""
import json, pathlib, shutil
R = pathlib.Path(__file__).resolve().parent.parent; D = R / 'norsk-post'; I = R / 'site/images/norsk-post'; I.mkdir(parents=True, exist_ok=True)
for f in (D / 'art').glob('*.png'): shutil.copy(f, I / f.name)
html = (D / 'index.html').read_text(encoding='utf-8').replace('</title>', '</title>\n<meta name="robots" content="noindex">', 1)
fix = lambda s: s.replace('src="art/', 'src="/images/norsk-post/').replace('url(art/', 'url(/images/norsk-post/').replace("new Audio(t.f ? 'audio/'", "new Audio(t.f ? '/images/norsk-post/audio/'")
def put(tag, body):
    global html
    if html.count(tag) != 1: raise SystemExit('не нашлось: ' + tag)
    html = html.replace(tag, body)
put('<link rel="stylesheet" href="style.css">', '<style>' + fix((D / 'style.css').read_text(encoding='utf-8')) + '</style>')
# уроки по уровням и голосовые — отдельными файлами: страница легче, телефон держит их в кэше
import hashlib
for f in ('lessons', 'lessons-a2', 'lessons-b1'):
    les = (D / f'{f}.js').read_text(encoding='utf-8'); (I / f'{f}.js').write_text(les, encoding='utf-8')
    put(f'<script src="{f}.js"></script>', f'<script src="/images/norsk-post/{f}.js?v=' + hashlib.sha1(les.encode()).hexdigest()[:8] + '"></script>')
A = I / 'audio'; A.mkdir(exist_ok=True); keep = {f.name for f in (D / 'audio').glob('*.mp3')}
for f in A.glob('*.mp3'):
    if f.name not in keep: f.unlink()
for f in (D / 'audio').glob('*.mp3'): shutil.copy(f, A / f.name)
for n in ('data', 'audio', 'cake', 'game'):
    js = fix((D / f'{n}.js').read_text(encoding='utf-8'))
    if '</script' in js.lower(): raise SystemExit(n + ': внутри есть </script')
    put(f'<script src="{n}.js"></script>', ("<script>window.PP_UID = '/*UID*/';</script>" if n == 'data' else '') + '<script>' + js + '</script>')
(R / 'worker/norsk-post-page.js').write_text('// Собрано tools/norsk_post_page.py из norsk-post/ — руками не править.\nexport const POST_HTML = ' + json.dumps(html, ensure_ascii=False) + ';\n', encoding='utf-8')
print('norsk-post-page.js', len(html))
