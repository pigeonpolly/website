#!/usr/bin/env python3
"""Колода генератора тем: content/prompt-gen.txt → site/assets/prompt-gen-data.js (темы, размеры, три палитры с каждой картины).
  python3 tools/prompt_gen.py       — собрать
  python3 tools/prompt_gen.py new   — каких работ ещё нет в колоде: галереи, проекты с главной и /prints/, добавленное через сайт
"""
import json, math, pathlib, re, sys, urllib.request
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = ROOT / 'site/images'


def lab(c):
    r, g, b = [(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (x / 255 for x in c)]
    xyz = ((.4124 * r + .3576 * g + .1805 * b) / .95047, .2126 * r + .7152 * g + .0722 * b, (.0193 * r + .1192 * g + .9505 * b) / 1.08883)
    f = [v ** (1 / 3) if v > .008856 else 7.787 * v + 16 / 116 for v in xyz]
    return 116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])


def palettes(im):
    """три палитры по 5 цветов: главные цвета работы, самые яркие, самые тихие"""
    cols = {}
    for method in (Image.Quantize.MEDIANCUT, Image.Quantize.MAXCOVERAGE):
        q = im.resize((180, 180), Image.LANCZOS).quantize(48, method=method)
        p = q.getpalette()
        for n, i in q.getcolors():
            if n > 40:
                c = tuple(p[i * 3:i * 3 + 3]); cols[c] = max(cols.get(c, 0), n)
    C = [(c, n, lab(c)) for c, n in cols.items()]
    ch = lambda l: math.hypot(l[1], l[2])
    paper = lambda l: .08 if l[0] > 93 and ch(l) < 9 else .45 if l[0] < 10 else 1
    rules = (lambda n, l: n ** .5 * (12 + ch(l)) * paper(l), lambda n, l: n ** .22 * ch(l) ** 1.7 * (1 if l[0] > 22 else .3),
             lambda n, l: n ** .35 * paper(l) / (1 + (abs(ch(l) - 13) / 9) ** 2) * (1 if 25 < l[0] < 93 else .4))
    out, used = [], []
    for rule in rules:
        pick = []
        while len(pick) < 5:
            def score(x):
                d = min([math.dist(x[2], y[2]) for y in pick] or [99]); u = min([math.dist(x[2], y[2]) for y in used] or [99])
                return rule(x[1], x[2]) * min(1, d / 34) ** 3 * min(1, (u + 4) / 18)
            pick.append(max((x for x in C if x not in pick), key=score))
        used += pick
        out.append(['#%02X%02X%02X' % x[0] for x in sorted(pick, key=lambda x: x[2][0])])
    return out


def main():
    own = json.loads((ROOT / 'content/prompt-gen-main.json').read_text(encoding='utf-8'))  # главная палитра = та, что на пине (np27, `pal`)
    arts = []
    for n, line in enumerate((ROOT / 'content/prompt-gen.txt').read_text(encoding='utf-8').splitlines(), 1):
        line = line.strip()
        if not line or line[0] == '#':
            continue
        f = [x.strip() for x in line.lstrip('@').split('|')]
        if line[0] == '-':
            continue
        if line[0] == '@':
            im = Image.open(IMG / f[1]).convert('RGB'); w, h = im.size
            if len(f) > 6:
                a = [float(x) for x in f[6].split(',')]; im = im.crop((int(a[0] * w), int(a[1] * h), int(a[2] * w), int(a[3] * h)))
            if not (ROOT / 'site' / f[2].strip('/') / 'index.html').exists():
                sys.exit(f'строка {n}: нет страницы {f[2]}')
            arts.append({'id': f[0], 'src': '/images/' + f[1], 'w': w, 'h': h, 'url': f[2], 'n': f[3:6], 't': [], 'p': [own[f[0]], *palettes(im)[1:]] if f[0] in own else palettes(im)})
        elif len(f) == 3 and all(f):
            arts[-1]['t'].append(f)
        else:
            sys.exit(f'строка {n}: нужно три языка')
    assert len({a['id'] for a in arts}) == len(arts), 'ключи повторяются'
    assert all(len(a['t']) == 3 for a in arts), [a['id'] for a in arts if len(a['t']) != 3]
    out = ROOT / 'site/assets/prompt-gen-data.js'
    out.write_text('// собрано tools/prompt_gen.py из content/prompt-gen.txt, руками не править\nwindow.PROMPT_GEN = [\n'
                   + ',\n'.join(json.dumps(a, ensure_ascii=False, separators=(',', ':')) for a in arts) + '\n];\n', encoding='utf-8')
    print(len(arts), 'работ,', sum(len(a['t']) for a in arts), 'тем,', out.stat().st_size // 1024, 'КБ')


SKIP_G = {'ai-art', 'anxiety', 'exhibitions', 'publications', 'challenge'}  # не рисунки Алины, чужой контекст или страницы с текстом


def missing(live=True):
    known = {x.strip().lstrip('@- ').split('|')[1 if x.strip()[0] == '@' else 0].strip()
             for x in (ROOT / 'content/prompt-gen.txt').read_text(encoding='utf-8').splitlines() if x.strip()[:1] in ('@', '-')}
    out = []
    for f in sorted((ROOT / 'content/galleries').glob('*.json')):
        if f.stem not in SKIP_G:
            out += [(f'галерея {f.stem}', x['thumb'].replace('images/', '', 1)) for x in json.loads(f.read_text(encoding='utf-8'))]
    for page, cls in (('preview.html', 'pj-im'), ('prints.html', 'pr-ph')):
        t = (ROOT / 'src/pages' / page).read_text(encoding='utf-8')
        out += [('проект', x) for x in re.findall(r'class="%s"[^>]*>(?:<span[^>]*>[^<]*</span>)?<img src="/images/([^"?]+)' % cls, t)]
    if live:
        try:
            r = urllib.request.Request('https://www.pigeonpolly.com/api/palettes', headers={'User-Agent': 'Mozilla/5.0'})
            d = json.loads(urllib.request.urlopen(r, timeout=20).read())
            out += [(f"с сайта, {x['gallery']}: {x['title']['en']}", x['key']) for x in d.get('added', []) if x['gallery'] not in SKIP_G]
        except Exception as e:
            print('! сайт не ответил, добавленное через сайт не проверено:', e)
    return sorted({x for x in out if x[1] not in known})


if __name__ == '__main__':
    if sys.argv[1:] == ['new']:
        m = missing()
        print('\n'.join(f'{a} — {b}' for a, b in m) or 'всё проверено: новых работ нет')
    else:
        main()
