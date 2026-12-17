"""Заметка Substack (content/substack/*.md) → страница-превью site/files/substack/<имя>.html.
Алина открывает страницу, Ctrl+A, Ctrl+C и вставляет в редактор Substack — текст вместе с картинками.
python3 tools/substack_html.py content/substack/2026-12-i-cried-over-a-persimmon.md
"""
import html, re, sys, pathlib

src = pathlib.Path(sys.argv[1])
text = src.read_text(encoding='utf-8')
title = re.search(r'^\*\*Title:\*\* (.+)$', text, re.M).group(1)
subtitle = re.search(r'^\*\*Subtitle:\*\* (.+)$', text, re.M).group(1)
body = text.split(re.search(r'^\*\*Subtitle:\*\*.*$', text, re.M).group(0), 1)[1]
body = body.split('## Допущения', 1)[0].strip().strip('-').strip()


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'\*(.+?)\*', r'<em>\1</em>', s)
    return s


out = []
for block in re.split(r'\n\s*\n', body):
    b = block.strip()
    if not b:
        continue
    if b == '---':
        out.append('<hr>')
    elif b.startswith('## '):
        out.append(f'<h2>{inline(b[3:])}</h2>')
    elif b.startswith('!['):
        lines = b.split('\n')
        alt, url = re.match(r'!\[([^\]]*)\]\(([^)]+)\)', lines[0]).groups()
        cap = inline(lines[1].strip('*')) if len(lines) > 1 else ''
        out.append(f'<figure><img src="{html.escape(url)}" alt="{html.escape(alt)}">'
                   + (f'<figcaption>{cap}</figcaption>' if cap else '') + '</figure>')
    else:
        out.append(f'<p>{inline(b)}</p>')

page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{html.escape(title)} — Substack draft</title>
<style>body{{max-width:720px;margin:40px auto;padding:0 20px;font:18px/1.6 Georgia,serif;color:#222}}
img{{max-width:100%;display:block}}figure{{margin:28px 0}}figcaption{{font-size:15px;color:#777;text-align:center;margin-top:6px}}
.tip{{font:15px/1.4 system-ui,sans-serif;background:#fff4d6;padding:12px 16px;border-radius:8px;margin-bottom:30px}}</style></head><body>
<div class="tip">Скопируй всё ниже жёлтой плашки (выдели от заголовка до конца, Ctrl+C) и вставь в новый пост Substack. Заголовок и подзаголовок лучше вставить в их поля отдельно.</div>
<h1>{html.escape(title)}</h1>
<h3>{html.escape(subtitle)}</h3>
{chr(10).join(out)}
</body></html>
'''
dst = pathlib.Path('site/files/substack') / (src.stem + '.html')
dst.parent.mkdir(parents=True, exist_ok=True)
dst.write_text(page, encoding='utf-8')
print(dst)
