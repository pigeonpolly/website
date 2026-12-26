"""Заготовки к стилям «живой скетчбук» (np29.js): настоящие пятна краски из работ Алины. python3 tools/pins/np29.py <папка с a_*.jpg> <куда>"""
import sys, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2]); I = Path(__file__).resolve().parents[2] / 'site/images'
op = lambda p: Image.open(I / p).convert('RGB')
def noise(w, h, cell, rng):
    return np.asarray(Image.fromarray(rng.random((max(2, h // cell + 2), max(2, w // cell + 2))).astype('f4')).resize((w, h), Image.BICUBIC))
def blob(tex, w, h, seed, dark=.72):
    """кусок настоящей акварели в форме пятна: неровный край и тёмная кромка, как у высохшей лужицы"""
    r = np.random.default_rng(seed); k = max(w / tex.width, h / tex.height); t = tex.resize((int(tex.width * k) + 1, int(tex.height * k) + 1), Image.LANCZOS).crop((0, 0, w, h))
    y, x = np.mgrid[0:h, 0:w]; d = np.maximum(((x / w - .5) / .46) ** 2, 0) ** 1.5 + (((y / h - .5) / .46) ** 2) ** 1.5
    d = d + (noise(w, h, max(w, h) // 5, r) - .5) * .62 + (noise(w, h, max(w, h) // 16, r) - .5) * .2
    a = np.clip((1 - d) * 26, 0, 1); e = np.clip(1 - np.abs(1 - d - .05) / .07, 0, 1) * (1 - dark)
    c = np.asarray(t, 'f4') * (1 - e[..., None]); return Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype('u1'))
def patch(im, col, s):
    """самое ровное место картины рядом с нужным цветом"""
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(3)), 'f4'); b = None
    for y in range(0, im.height - s, s // 5):
        for x in range(0, im.width - s, s // 5):
            q = a[y:y + s, x:x + s]; v = np.abs(q - col).mean()
            if b is None or v < b[0]: b = (v, x, y)
    return im.crop((b[1], b[2], b[1] + s, b[2] + s))
def paper(im, q=88):
    """бумага → белая: рисунок остаётся, фон можно умножать"""
    a = np.asarray(im, 'f4'); w = np.asarray(Image.fromarray(np.percentile(a.reshape(-1, 3), q, 0).reshape(1, 1, 3).astype('u1')).resize(im.size), 'f4'); return Image.fromarray((a / w * 255).clip(0, 255).astype('u1'))
# 23 — картина и её краски
im = op('sb2026b/sb2026b-7717.jpg').crop((228, 335, 1392, 1185)); im.save(OUT / 'tree.jpg', quality=93)
q = im.quantize(9, kmeans=2).convert('RGB').getcolors(9); q = sorted((c for _, c in q), key=sum); pick = [q[1], (96, 58, 40), q[3], q[4], (120, 170, 195), q[8]]
for i, c in enumerate(pick): blob(patch(im, np.array(c, 'f4'), 64), 190, 340, 40 + i).save(OUT / f'b{i}.png')
# 24 — половинки клякс: два цвета, которые встретились на бумаге
for i, n in enumerate((7943, 7944, 7947)): paper(op(f'sb2024/sb2024-{n}.jpg').crop((335, 95, 880, 1000)), 85).rotate(90, expand=True).save(OUT / f'mix{i}.jpg', quality=94)
for i in range(3): blob(Image.open(OUT / f'mix{i}.jpg'), 1000, 440, 7 + i, 1).save(OUT / f'mix{i}.png')
# 27 — рисунки тушью поверх пятен
tex = [('7943', (420, 720, 600, 860)), ('7943', (370, 480, 520, 640)), ('7947', (420, 600, 580, 720)), ('7949', (600, 500, 720, 700)), ('7946', (640, 500, 780, 700)), ('7952', (650, 540, 780, 760))]
ink = dict(sbclock=(.05, .08, .95, .93), sbphone=(.12, .3, .62, .84), sbpickle=(.2, .1, .6, .97), sbpartycats=(.08, .08, .5, .9), sbbirdcup=(.08, .02, .6, .75), sbdoor=(.6, .05, 1, .55), sbhorse=(.35, .05, .85, .75), sbfrog=(.66, .1, .97, .9), sbflowerboot=(.55, .08, .97, .85), sbcrow=(.6, .2, 1, .95), sbpodcast=(.1, .05, .95, .95), sbfence=(.6, .2, 1, .95))
for i, (n, b) in enumerate(ink.items()):
    f, c = tex[[0, 1, 2, 4, 5, 0, 3, 2, 1, 4, 5, 3][i]]; w = blob(op(f'sb2024/sb2024-{f}.jpg').crop(c), 300, 300, 90 + i, .8); r, g, bl, al = w.split()
    lift = .42 if f in ('7949', '7943') and c[0] != 420 else .2; Image.merge('RGBA', [q.point(lambda v: int(v + (255 - v) * lift)) for q in (r, g, bl)] + [al]).save(OUT / f'w{i}.png')
    a = Image.open(SRC / f'a_{n}.jpg').convert('L'); g = np.asarray(a, 'f4'); bg = np.asarray(a.filter(ImageFilter.GaussianBlur(45)), 'f4'); z = np.clip((g / bg - .45) / .43, 0, 1) * 255
    Image.fromarray(z.astype('u1')).crop([int(v * k) for v, k in zip(b, a.size * 2)]).save(OUT / f'i{i}.jpg', quality=93)
# 25 — маленькие картинки
import glob
for f, n in [('sb2025a/sb2025a-7828.jpg', 'card')]: op(f).crop((850, 25, 1405, 925)).save(OUT / f'{n}.jpg', quality=94)
