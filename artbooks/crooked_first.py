"""Book 1 — CROOKED FIRST. Watercolour & liner sketchbook, behind the scenes.
KDP paperback 8.5 x 8.5 in, premium colour, bleed.  python3 artbooks/crooked_first.py
Layout v3: the drawings lead. Every page takes its colours from its own artwork (deep or light tone of
the painting's main hue, accents from its second hue). Text comes in blocks: studio notes, paper cards,
handwritten margin notes with arrows, numbered steps. Elements: tape, tags, paint blots, ink doodles
from the ink course, her own watercolour washes, gear photo cut-outs. Sketchbook pages stay whole.
"""
import colorsys, json, os, sys
from PIL import Image, ImageStat
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Book, palette, esc, ROOT, BLEED

W = H = 8.5
INK, CREAM = '#231f20', '#f6efe4'
RUST = '#bf5a2e'
IMGDIR = os.path.join(ROOT, 'crooked-first', 'img')

EXTRA = """
.page{background:#f6efe4 url(img/paper.jpg) center/cover;--fg:#2d2826;--acc:#bf5a2e;--hand:#bf5a2e;--line:rgba(35,31,32,.22);--card:#fbf6ec}
.page .folio{font:400 13pt Caveat,cursive;letter-spacing:0;color:var(--fg);opacity:.6}
.fill{background:#fff1a8;color:#231f20;padding:0 .03in;border-radius:2px}
.abs{position:absolute}
.art{position:absolute;background:#fffdf8;padding:.09in;box-shadow:0 .04in .18in rgba(10,8,6,.35),0 0 0 .5px rgba(0,0,0,.08)}
.art.bare{padding:0;background:none}
.art img{display:block;width:100%;height:100%;object-fit:cover}
.tape{position:absolute;width:1.05in;height:.3in;background:rgba(236,224,196,.85);box-shadow:0 .01in .03in rgba(0,0,0,.14);z-index:2}
.tape.t{top:-.13in;left:50%;margin-left:-.52in;transform:rotate(-3deg)}
.tape.tl{top:-.05in;left:-.33in;transform:rotate(-38deg)} .tape.tr{top:-.05in;right:-.33in;transform:rotate(36deg)}
.tape.bl{bottom:-.05in;left:-.33in;transform:rotate(36deg)} .tape.br{bottom:-.05in;right:-.33in;transform:rotate(-38deg)}
.tag{position:absolute;background:#fbf6ec;color:#2d2826;font:400 14pt/1 Caveat,cursive;padding:.05in .13in .07in;box-shadow:0 .02in .07in rgba(0,0,0,.25);z-index:3;white-space:nowrap}
.tag b{font-weight:700;color:#bf5a2e;margin-right:.05in}
.hand{font:400 16pt/1.04 Caveat,cursive;color:var(--hand)}
.hand.big{font-size:22pt}
.k{font:700 7.2pt Karla;letter-spacing:.24em;text-transform:uppercase;color:var(--acc)}
.t1{font:600 30pt/1.02 Fraunces,serif;letter-spacing:-.01em;margin:.06in 0 .14in;color:var(--fg)}
.t2{font:600 19pt/1.08 Fraunces,serif;margin:.05in 0 .1in;color:var(--fg)}
.body{font:400 9.5pt/1.52 Karla;color:var(--fg)}
.body p{margin:0 0 .08in}
.lede{font:italic 400 13pt/1.36 Fraunces,serif;color:var(--fg)}
.pull{font:italic 500 19pt/1.18 Fraunces,serif;color:var(--acc)}
.tip{border-left:3px solid var(--acc);padding:.02in 0 .02in .14in;margin-top:.1in}
.tip .body{font-size:8.8pt}
.card{position:absolute;background:#fbf6ec;padding:.22in .26in;box-shadow:0 .03in .15in rgba(0,0,0,.28);--fg:#2d2826;--acc:#bf5a2e;--hand:#bf5a2e;z-index:4}
.blocks{display:grid;gap:.16in .22in}
.blk{background:rgba(251,246,236,.92);padding:.14in .17in;box-shadow:0 .015in .06in rgba(0,0,0,.14);--fg:#2d2826;--acc:#bf5a2e}
.blk.line{background:none;box-shadow:none;border-top:2px solid var(--acc);padding:.08in 0 0;--fg:inherit;--acc:inherit}
.bh{font:600 11.5pt/1.15 Fraunces,serif;color:var(--fg);margin-bottom:.04in}
.blk .body{font-size:8.9pt;line-height:1.48}
.blots{display:flex;gap:.12in;align-items:flex-start;flex-wrap:wrap}
.blot{width:.5in;text-align:center;font:400 10pt/1 Caveat,cursive;color:var(--fg);opacity:.9}
.blot b{display:block;width:.5in;height:.46in;margin-bottom:.04in;border-radius:52% 48% 57% 43% / 46% 58% 42% 54%;box-shadow:inset -.03in -.04in 0 rgba(0,0,0,.12),0 0 0 1px rgba(255,255,255,.12)}
.blot:nth-child(2n) b{border-radius:44% 56% 41% 59% / 59% 43% 57% 41%;transform:rotate(14deg)}
.blot:nth-child(3n) b{border-radius:61% 39% 52% 48% / 40% 55% 45% 60%;transform:rotate(-9deg)}
.bignum{font:700 150pt/0.8 Fraunces,serif;color:transparent;-webkit-text-stroke:1.6px rgba(246,239,228,.9)}
.num{display:inline-block;width:.24in;height:.24in;border-radius:50%;background:var(--acc);color:#fff;font:700 8pt/.24in Karla;text-align:center;margin-right:.06in;vertical-align:1px}
.inkel{position:absolute;mix-blend-mode:multiply}
.wash{position:absolute;opacity:.9}
.grid-blank{display:grid;gap:.12in}
.grid-blank div{border:1.2px solid rgba(35,31,32,.25);border-radius:.06in;position:relative}
.toc{list-style:none;margin:0;padding:0}
.toc li{display:flex;align-items:baseline;gap:.15in;padding:.06in 0;border-bottom:1px solid var(--line)}
.toc .n{font:600 20pt/1 Fraunces,serif;color:var(--acc);width:.55in}
.toc .t{font:500 12pt Fraunces,serif;flex:1;color:var(--fg)} .toc .p{font:400 13pt Caveat;color:var(--fg)}
.mix{display:flex;align-items:center;gap:.1in;margin:.06in 0}
.mix b{width:.5in;height:.46in;display:inline-block;border-radius:52% 48% 57% 43% / 46% 58% 42% 54%}
.mix span{font:400 14pt Caveat,cursive;color:var(--fg)}
.mix em{font:700 13pt Karla;color:var(--fg);opacity:.5;font-style:normal}
.receipt{position:absolute;background:#fffefb;padding:.25in .28in .35in;box-shadow:0 .03in .14in rgba(0,0,0,.25);font:400 9pt/1.45 Karla;color:#2d2826;
  -webkit-mask:radial-gradient(circle .07in at .07in 100%,transparent 98%,#000) -.07in 0/.14in 100% repeat-x}
.receipt h4{font:700 9pt Karla;letter-spacing:.3em;text-align:center;margin:0 0 .12in}
.receipt .row{display:flex;gap:.08in;border-bottom:1px dashed #b9aca4;padding:.06in 0}
.receipt .row b{flex:1} .receipt .row span{font:400 13pt/1 Caveat;color:#bf5a2e;white-space:nowrap}
.receipt .tot{font:700 9pt Karla;letter-spacing:.12em;margin-top:.12in;display:flex;justify-content:space-between}
"""

b = Book('crooked-first', 'Crooked First', W, H, dict(inside=0.8, outside=0.6, top=0.6, bottom=0.7), RUST, CREAM, EXTRA, runhead='')

PK = {
    'polly2019': '2019-pigeon-polly-writing-diploma', 'polly-7years': '2026-pigeon-polly-seven-years-later',
    'polly-hiding': '2026-pigeon-polly-is-hiding-something',
    'polly-fired': '2026-pigeon-polly-fired-changing-remote-work-to-office-job-after-6-years',
    'polly-water': '2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water', 'polly-busy': '2026-pigeon-polly-keeps-busy-living',
    'polly-ny2026': '2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year',
    'polly-trains': '2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes', 'polly-fancy': '2026-pigeon-polly-fancy-life',
    'polly-tuna': '2026-pigeon-polly-and-rat-tuna-are-scared-of-last-news-about-drones-and-hantavirus',
    'chew-psl': '2025-mr-chew-opened-pumpkin-spice-latte-season', 'chew-travel': '2025-mr-chew-travel-edition-can-you-find-polly',
    'chew-retired': '2025-sometimes-mr-chew-wants-to-be-retired', 'chew-dnd': '2024-mr-chew-dnd-edition',
    'chew-steam': '2024-mr-chew-steamphunk-edition', 'chew-garden': '2024-mr-chew-gardening-edition',
    'chew-coffee': '2023-mr-chew-coffee-passion', 'chew-hw': '2024-halloween-edition',
    'pump-cup': 'halloween-cup', 'pump-blue': 'halloween-in-blue', 'pump-lady': 'halloween-lady', 'pump-moustache': 'halloween-poirot',
}


def pal(k):
    if k.startswith('sk') and k[2:].isdigit():
        return palette('sketchbook-%d' % int(k[2:]))
    return palette(PK.get(k, k)) or palette('studio-' + k)


def I(k):
    return 'img/%s.jpg' % k


_asp = {}


def aspect(k):
    if k not in _asp:
        w, h = Image.open(os.path.join(IMGDIR, k + '.jpg')).size
        _asp[k] = w / h
    return _asp[k]


# ---------------- colour: every page dressed in its own painting ----------------
def hx(h, l, s):
    r, g, bb = colorsys.hls_to_rgb(h % 1, max(0, min(1, l)), max(0, min(1, s)))
    return '#%02x%02x%02x' % (round(r * 255), round(g * 255), round(bb * 255))


_cc = {}


def artinfo(k):
    """Main and second hue of a picture (paper white, blacks and greys ignored) + its brightness."""
    if k in _cc:
        return _cc[k]
    im = Image.open(os.path.join(IMGDIR, k + '.jpg')).convert('RGB')
    im.thumbnail((160, 160))
    mean = ImageStat.Stat(im.convert('L')).mean[0] / 255
    q = im.quantize(16, method=Image.Quantize.MEDIANCUT)
    pl, cols = q.getpalette(), q.getcolors()
    tot = sum(n for n, _ in cols)
    bins = {}
    for n, i in cols:
        r, g, bb = (x / 255 for x in pl[3 * i:3 * i + 3])
        h, l, s = colorsys.rgb_to_hls(r, g, bb)
        if l > 0.9 or l < 0.1 or s < 0.08:
            continue
        hb = int(h * 12) % 12
        cool = 0.36 < h < 0.86
        e = bins.setdefault(hb, [0, 0, 0, 0])
        e[0] += n / tot * (0.15 + s) * (3.0 if cool else 1.0) * (0.5 if (not cool and l < 0.45 and s < 0.5) else 1)
        e[1] += n * h; e[2] += n * s; e[3] += n
    cand = sorted(((v[0], v[1] / v[3], 0.5, v[2] / v[3]) for v in bins.values()), reverse=True)
    main = cand[0][1:] if cand else (0.05, 0.45, 0.5)
    sec = next((c[1:] for c in cand[1:] if min(abs(c[1] - main[0]), 1 - abs(c[1] - main[0])) > 0.12), ((main[0] + 0.5) % 1, 0.5, 0.5))
    _cc[k] = dict(h=main[0], s=main[2], h2=sec[0], s2=sec[2], mean=mean)
    return _cc[k]


def theme(k, mode=None):
    a = artinfo(k)
    if mode is None:
        mode = 'deep' if a['mean'] > 0.56 else 'light'
    h, s, h2 = a['h'], a['s'], a['h2']
    if mode in ('deep', 'rich') and 0.035 < h < 0.115:
        h = 0.015 if h < 0.075 else 0.125  # no mud: brown becomes oxblood or ochre
    if mode == 'deep':
        t = dict(bg=hx(h, 0.25 if not (0.1 < h < 0.2) else 0.22, min(0.62, max(0.45, s))), fg='#f6efe4', acc=hx(h2, 0.74, 0.7), hand=hx(h2, 0.8, 0.75),
                 line='rgba(246,239,228,.25)')
    elif mode == 'rich':
        t = dict(bg=hx(h, 0.36, min(0.55, max(0.32, s))), fg='#fbf6ec', acc=hx(h2, 0.82, 0.75), hand=hx(h2, 0.86, 0.8),
                 line='rgba(246,239,228,.3)')
    else:  # light
        t = dict(bg=hx(h, 0.86, min(0.7, max(0.45, s))), fg='#2d2826', acc=hx(h2, 0.4, 0.62), hand=hx(h2, 0.38, 0.62),
                 line='rgba(35,31,32,.2)')
    t['mode'] = mode
    t['style'] = f"--fg:{t['fg']};--acc:{t['acc']};--hand:{t['hand']};--line:{t['line']}"
    return t


def bgdiv(c):
    return f'<div style="position:absolute;inset:0;background:{c}"></div>' if c else ''


def page(free, th=None, folio=True):
    if th:
        b.add('', free=free, bleed=bgdiv(th['bg']), style=th['style'], folio=folio)
    else:
        b.add('', free=free, folio=folio)


# ---------------- elements ----------------
def blots(k, n=6, nowrap=False):
    p = pal(k)[:n]
    if not p:
        return ''
    st = ' style="flex-wrap:nowrap"' if nowrap else ''
    return f'<div class="blots"{st}>' + ''.join(
        f'<div class="blot"><b style="background:{c["hex"]}"></b>{esc(c["en"]).lower()}</div>' for c in p) + '</div>'


def art(k, x, y, w, h, rot=0, tape='', frame=True, ax='c', ay='c'):
    """Artwork fitted (never cropped) inside the box; returns (html, rect of the frame)."""
    pad = 0.09 if frame else 0
    a = aspect(k)
    iw = min(w - 2 * pad, (h - 2 * pad) * a)
    ih = iw / a
    fw, fh = iw + 2 * pad, ih + 2 * pad
    fx = x if ax == 'l' else x + w - fw if ax == 'r' else x + (w - fw) / 2
    fy = y if ay == 't' else y + h - fh if ay == 'b' else y + (h - fh) / 2
    tp = ''.join(f'<i class="tape {t}"></i>' for t in tape.split())
    html = (f'<div class="art{"" if frame else " bare"}" style="left:{fx:.3f}in;top:{fy:.3f}in;width:{fw:.3f}in;height:{fh:.3f}in;'
            f'transform:rotate({rot}deg)">{tp}<img src="{I(k)}"></div>')
    return html, (fx, fy, fw, fh)


def tag(text, x, y, rot=-3, n=None):
    nn = f'<b>{n}</b>' if n else ''
    return f'<div class="tag" style="left:{x:.3f}in;top:{y:.3f}in;transform:rotate({rot}deg)">{nn}{text}</div>'


ARROWS = {
    'up': '<path d="M8 70 C 20 40, 40 20, 70 10" /><path d="M58 4 L70 10 L62 22" />',
    'upleft': '<path d="M70 70 C 55 40, 35 20, 8 12" /><path d="M20 4 L8 12 L18 24" />',
    'left': '<path d="M78 40 C 55 20, 30 45, 6 34" /><path d="M16 24 L6 34 L18 42" />',
    'right': '<path d="M4 40 C 25 20, 50 45, 74 34" /><path d="M64 24 L74 34 L62 42" />',
    'down': '<path d="M10 8 C 40 20, 60 40, 62 72" /><path d="M52 62 L62 72 L70 60" />',
    'downleft': '<path d="M70 8 C 40 20, 20 40, 18 72" /><path d="M8 62 L18 72 L28 60" />',
}


def arrow(x, y, kind='up', size=0.7):
    return (f'<svg class="abs" style="left:{x:.3f}in;top:{y:.3f}in;width:{size}in;height:{size}in" viewBox="0 0 80 80" fill="none" '
            f'stroke="var(--hand)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">{ARROWS[kind]}</svg>')


def A(x, y, w, html, extra=''):
    return f'<div class="abs" style="left:{x:.3f}in;top:{y:.3f}in;width:{w:.3f}in;{extra}">{html}</div>'


def note(x, y, w, text, rot=-2, size=16):
    return A(x, y, w, f'<div class="hand" style="font-size:{size}pt">{text}</div>', f'transform:rotate({rot}deg)')


def ink(k, x, y, w, rot=0, op=1):
    ext = 'png' if k.startswith('cut-') else 'jpg'
    return f'<img class="inkel" src="img/{k}.{ext}" style="left:{x:.3f}in;top:{y:.3f}in;width:{w}in;transform:rotate({rot}deg);opacity:{op}">'


def wash(name, x, y, w, rot=0, op=0.9):
    return f'<img class="wash" src="img/cut-{name}.png" style="left:{x:.3f}in;top:{y:.3f}in;width:{w}in;transform:rotate({rot}deg);opacity:{op}">'


def inner_x(xin, w, side):
    return xin if side == 'recto' else W - xin - w


def outer_x(xout, w, side):
    return W - xout - w if side == 'recto' else xout


def head(kicker, title, cls='t2'):
    return f'<div class="k">{kicker}</div><div class="{cls}">{title}</div>'


def tipbox(text, label='Studio note'):
    return f'<div class="tip"><div class="k" style="font-size:6.6pt">{label}</div><div class="body">{text}</div></div>'


# ---------------- page templates ----------------
_n = [0]


def hero(k, kicker, title, note_txt, story='', layout=None, mode=None, frame=True, tip=None):
    """One artwork leads the page, on a background mixed from its own colours."""
    s = b.side()
    a = aspect(k)
    i = _n[0]; _n[0] += 1
    th = theme(k, mode)
    rot = [-1.2, 0.9, -0.6, 1.3][i % 4]
    if layout is None:
        layout = (['land', 'land2', 'card'][i % 3]) if a >= 1.15 else ('tall' if a < 0.9 else 'sq')
    f = ''
    txt = head(kicker, title) + (f'<div class="body">{story}</div>' if story else '') + (tipbox(tip) if tip else '')
    if layout == 'land':
        h, r = art(k, 0.5, 0.5, 7.5, 5.2, rot, 't' if frame else '', frame, ay='t')
        y0 = r[1] + r[3] + 0.32
        f += h + A(inner_x(0.8, 4.3, s), y0, 4.3, txt)
        nx = outer_x(0.55, 2.4, s)
        f += note(nx, y0 + 0.05, 2.4, note_txt, 2 if s == 'recto' else -2)
        f += arrow(nx + (1.7 if s == 'recto' else 0.1), y0 - 0.62, 'up' if s == 'recto' else 'upleft', 0.6)
        f += A(nx, 7.0, 2.6, blots(k, 4))
    elif layout == 'land2':
        f += A(inner_x(0.8, 4.4, s), 0.55, 4.4, txt)
        nx = outer_x(0.55, 2.3, s)
        f += note(nx, 0.7, 2.3, note_txt, -3 if s == 'recto' else 3)
        h, r = art(k, 0.5, 2.45, 7.5, 5.0, rot, '' if not frame else ('tl tr'), frame, ay='b')
        f += arrow(nx + (0.5 if s == 'recto' else 1.4), r[1] - 0.62, 'down' if s == 'recto' else 'downleft', 0.55)
        f += h + A(inner_x(0.8, 6.8, s), 7.62, 6.8, blots(k, 6, True), 'transform:scale(.72);transform-origin:left top')
    elif layout == 'card':
        h, r = art(k, 0.35, 0.4, 7.8, 6.2, rot / 2, '', frame, ay='t')
        f += h
        cx = inner_x(0.55, 3.6, s)
        f += (f'<div class="card" style="left:{cx:.3f}in;top:{max(r[1] + r[3] - 0.9, 4.6):.3f}in;width:3.6in;transform:rotate({1.5 if s == "verso" else -1.5}deg)">'
              f'<i class="tape t"></i>{txt}</div>')
        nx = outer_x(0.55, 2.6, s)
        f += note(nx, r[1] + r[3] + 0.25, 2.6, note_txt, -2)
        f += A(nx, 7.35, 2.9, blots(k, 4))
    elif layout == 'tall':
        h, r = art(k, outer_x(0.4, 4.9, s), 0.45, 4.9, 7.55, rot, 't' if frame else '', frame, ax='r' if s == 'recto' else 'l')
        f += h
        tw = max(2.2, min(3.2, (W - 0.4 - r[2]) - 0.9))
        tx = inner_x(0.75, tw, s)
        f += A(tx, 0.7, tw, txt)
        f += note(tx, 5.0, tw, note_txt, -2)
        f += arrow(tx + (tw - 0.45 if s == 'recto' else -0.1), 6.0, 'right' if s == 'recto' else 'left', 0.55)
        f += A(tx, 6.85, tw, blots(k, 4))
    else:  # sq
        h, r = art(k, inner_x(0.65, 5.4, s), 0.5, 5.4, 5.5, rot, 'tl' if frame and s == 'recto' else ('tr' if frame else ''), frame,
                   ax='l' if s == 'recto' else 'r', ay='t')
        f += h
        nx = outer_x(0.45, 1.85, s)
        f += note(nx, 0.9, 1.85, note_txt, 3)
        f += A(nx, 3.6, 1.9, blots(k, 4))
        f += A(inner_x(0.8, 6.4, s), r[1] + r[3] + 0.3, 6.4, txt.replace('class="body"', 'class="body" style="column-count:2;column-gap:.3in"'))
    page(f, th)


SLOTS = {
    2: [(0.45, 1.55, 4.1, 5.3), (4.15, 2.45, 4.0, 5.3)],
    3: [(0.45, 1.75, 4.65, 5.95), (5.3, 0.45, 2.8, 3.55), (5.3, 4.2, 2.8, 3.55)],
    4: [(0.45, 1.6, 3.8, 3.15), (4.35, 1.35, 3.75, 3.15), (0.45, 4.95, 3.8, 3.1), (4.35, 4.7, 3.75, 3.1)],
    5: [(0.45, 1.6, 2.5, 2.7), (3.05, 1.5, 2.45, 2.7), (5.6, 1.6, 2.5, 2.7), (0.45, 4.5, 3.8, 3.4), (4.35, 4.45, 3.75, 3.4)],
    6: [(0.45, 1.55, 2.5, 3.0), (3.0, 1.45, 2.5, 3.0), (5.6, 1.55, 2.5, 3.0), (0.45, 4.75, 2.5, 3.0), (3.0, 4.65, 2.5, 3.0), (5.6, 4.75, 2.5, 3.0)],
}


def mosaic(kicker, title, items, intro='', mode=None, key=None, numbered=False, notes=None, extra=''):
    """3–6 works on one page, each with a handwritten tag; colours from the lead work."""
    s = b.side()
    th = theme(key or items[0][0], mode or 'light')
    n = len(items)
    slots = SLOTS[n]
    tw = 4.5 if n == 3 else 7.0
    f = A(inner_x(0.75, tw, s) if n != 3 else (0.75 if s == 'recto' else 3.3), 0.5, tw,
          head(kicker, title) + (f'<div class="body" style="max-width:{tw - 0.2}in">{intro}</div>' if intro else ''))
    for j, (k, lab) in enumerate(items):
        x, y, w, hh = slots[j]
        if s == 'verso':
            x = W - x - w
        rot = [-2, 1.6, -1, 2.2, -1.5, 1][j % 6]
        h, r = art(k, x, y, w, hh, rot, ['t', 'tr', 'tl', 't', 'tr', 'tl'][j % 6])
        f += h
        if lab:
            f += tag(lab, r[0] + (0.15 if j % 2 else r[2] - min(2.6, 0.13 * len(lab) + 0.5)), r[1] + r[3] - 0.22, [-3, 2, -2, 3][j % 4], j + 1 if numbered else None)
    if notes:
        f += notes
    page(f + extra, th)


def chapter(num, title, text, photo, pos='center', mode='deep'):
    """Chapter opener: a studio photo full bleed, a colour panel taken from it."""
    th = theme(photo, mode)
    bg = (f'<div style="position:absolute;inset:0;background:url({I(photo)}) {pos}/cover"></div>'
          f'<div style="position:absolute;left:0;right:0;bottom:0;height:{3.55 + BLEED}in;background:{th["bg"]}"></div>')
    s = b.side()
    f = A(outer_x(0.45, 3.2, s), 5.05, 3.2, f'<div class="bignum" style="font-size:118pt;text-align:{"right" if s == "recto" else "left"}">{num}</div>')
    f += A(inner_x(0.75, 4.6, s), 5.35, 4.6, f'<div class="k">Chapter {num}</div><div class="t1" style="font-size:34pt;margin:.04in 0 .08in">{title}</div>'
           f'<div class="lede" style="font-size:11.5pt;opacity:.92">{text}</div>')
    b.add('', bleed=bg, free=f, folio=False, style=th['style'])


DETAIL = {
    'goat-11': ('32% 38%', 'up close: every window has a neighbour. this one has opinions.'),
    'w26-polly-snow': ('78% 72%', 'the snowman. unimpressed since the pencil stage.'),
    'sk07': ('47% 22%', 'the tower, up close. the lean is intentional. mostly.'),
    'sk18': ('52% 14%', 'the year sign, painted before the year began. optimism.'),
    'polly-hiding': ('14% 22%', 'the torch: light from the left. a rare event, documented.'),
    'polly-ny2026': ('30% 40%', 'up close: lights are dots of untouched paper.'),
}


def detail(k):
    pos, nt = DETAIL[k]
    s = b.side()
    th = theme(k, 'deep')
    b.add('', folio=False, style=th['style'], bleed=f'<div style="position:absolute;inset:0;background:url({I(k)}) {pos}/320% no-repeat"></div>',
          free=f'<div class="card" style="left:{inner_x(0.6, 2.7, s)}in;top:6.3in;width:2.7in;padding:.14in .2in;transform:rotate(-2deg)">'
               f'<i class="tape t"></i><div class="k">Close-up</div><div class="hand" style="font-size:15pt">{nt}</div></div>')


def spread(k, kicker, title, nt, story='', side='left'):
    """One picture across two pages; starts on a verso."""
    if b.side() == 'recto':
        detail(k)
    pw = W + BLEED
    th = theme(k, 'deep')
    for half in ('l', 'r'):
        bg = (f'<div style="position:absolute;inset:0;overflow:hidden;background:{th["bg"]}"><img src="{I(k)}" style="position:absolute;'
              f'{"left" if half == "l" else "right"}:0;top:0;width:{2 * pw}in;height:{H + 2 * BLEED}in;object-fit:cover"></div>')
        f = ''
        if (half == 'l') == (side == 'left'):
            x = 0.6 if half == 'l' else 4.35
            f = (f'<div class="card" style="left:{x}in;top:5.05in;width:3.55in;transform:rotate({1 if half == "l" else -1}deg)"><i class="tape t"></i>'
                 f'{head(kicker, title)}<div class="body">{story}</div><div class="hand" style="margin-top:.06in;font-size:15pt">{nt}</div></div>')
        b.add('', bleed=bg, free=f, folio=False)


def fullbleed(k, kicker, title, nt, story='', top=False, pos='center'):
    s = b.side()
    f = (f'<div class="card" style="left:{inner_x(0.6, 3.5, s)}in;top:{0.6 if top else 5.0}in;width:3.5in;transform:rotate({-1 if s == "recto" else 1}deg)">'
         f'<i class="tape t"></i>{head(kicker, title)}<div class="body">{story}</div><div class="hand" style="margin-top:.06in;font-size:15pt">{nt}</div></div>')
    b.add('', bleed=f'<div style="position:absolute;inset:0;background:url({I(k)}) {pos}/cover"></div>', free=f, folio=False)


def blockpage(kicker, title, lede, blocks, spot=None, note_txt=None, key=None, mode='light', cols=2, style='', doodles='', spot_note=None):
    """Text in blocks: title, lede, then cards in a grid; one artwork spot on the outer side."""
    s = b.side()
    th = theme(key or spot or 'sk11', mode)
    tw = 4.6 if spot else 7.0
    f = doodles
    f += A(inner_x(0.75, tw, s), 0.5, tw, head(kicker, title, 't1') + (f'<div class="lede">{lede}</div>' if lede else ''))
    if spot:
        h, r = art(spot, outer_x(0.4, 2.55, s), 0.45, 2.55, 3.0, 3 if s == 'recto' else -3, 'tr' if s == 'recto' else 'tl')
        f += h
        if spot_note:
            f += note(outer_x(0.45, 2.5, s), r[1] + r[3] + 0.15, 2.5, spot_note, -2, 14.5)
    y0 = 3.75 if spot else 2.55
    if lede and not spot and len(lede) > 140:
        y0 = 2.95
    gx = 0.75 if s == 'recto' else 0.6
    f += (f'<div class="abs blocks" style="left:{gx}in;top:{y0}in;width:{W - 1.35}in;grid-template-columns:repeat({cols},1fr);{style}">'
          + ''.join(f'<div class="blk{" line" if th["mode"] != "light" and j % 2 else ""}"><div class="bh">{bh}</div><div class="body">{bt}</div></div>'
                    for j, (bh, bt) in enumerate(blocks)) + '</div>')
    if note_txt:
        f += note(inner_x(0.85, 6.2, s), 7.55, 6.2, note_txt, -1)
    page(f, th)


def collage(kicker, title, items, intro='', mode='light'):
    """Process photos, taped and numbered, with handwritten notes (2 or 3 photos)."""
    s = b.side()
    th = theme(items[-1][0], mode)
    f = A(inner_x(0.75, 5.6, s), 0.5, 5.6, head(kicker, title) + (f'<div class="body" style="max-width:5.4in">{intro}</div>' if intro else ''))
    y0 = 1.75 if intro else 1.4
    if len(items) == 2 and all(aspect(k) < 1 for k, _, _ in items):
        spots = [(0.45, y0 + 0.05, 3.5, 4.6, -2.5, 'tl'), (4.4, y0 + 0.9, 3.5, 4.6, 2, 'tr')]
        notes = [(0.6, y0 + 4.8, 3.2), (4.55, 0.55 if not intro else y0 - 0.2, 3.3)]
        if intro:
            notes[1] = (0.6, y0 + 5.45, 3.4)
            notes[0] = (0.6, y0 + 4.75, 3.4)
    elif len(items) == 2:
        spots = [(0.45, y0, 4.5, 3.15, -2.5, 'tl'), (3.55, y0 + 2.9, 4.5, 3.15, 2, 'tr')]
        notes = [(5.15, y0 + 0.35, 2.85), (0.6, y0 + 3.45, 2.8)]
    else:
        spots = [(0.45, 1.35, 3.75, 2.95, -3, 't'), (4.35, 1.75, 3.75, 2.95, 2.5, 'tr'), (2.0, 4.75, 4.25, 3.0, -1, 'tl')]
        notes = [(0.55, 4.5, 1.4), (6.45, 4.85, 1.55), (6.45, 6.35, 1.55)]
    for j, (key, lab, nt) in enumerate(items):
        x, y, w, hh, r, t = spots[j]
        nx, ny, nw = notes[j]
        if s == 'verso':
            x, nx, r = W - x - w, W - nx - nw, -r
        h, rc = art(key, x, y, w, hh, r, t)
        f += h
        f += tag(lab, rc[0] + 0.2, rc[1] + rc[3] - 0.2, -3 if j % 2 else 2, j + 1)
        f += note(nx, ny, nw, nt, -1 if j % 2 else 1.5, 14.5)
    page(f, th)


def pair(k1, k2, kicker, title, n1, n2, mode='light'):
    s = b.side()
    th = theme(k2, mode)
    f = A(inner_x(0.8, 6.0, s), 0.5, 6.0, head(kicker, title))
    h1, r1 = art(k1, 0.45, 1.4, 3.85, 3.75, -2, 'tl')
    h2, r2 = art(k2, 4.2, 2.35, 3.85, 3.75, 2, 'tr')
    f += h1 + h2
    f += note(0.6, r1[1] + r1[3] + 0.25, 3.3, n1, 1)
    f += note(4.35, r2[1] + r2[3] + 0.25, 3.5, n2, -1.5)
    page(f, th)


def facing(k, kicker, title, nt, story, tip=None, mode=None):
    """Spread: the work alone, big, on the verso; words and palette on the recto, same colours."""
    if b.side() == 'recto':
        hero(k, kicker, title, nt, story, mode=mode)
        return
    th = theme(k, mode)
    h, r = art(k, 0.55, 0.55, 7.4, 7.4, -0.6, '', True)
    page(h, th)
    f = A(0.85, 0.7, 4.6, head(kicker, title, 't1') + f'<div class="body" style="font-size:10pt">{story}</div>' + (tipbox(tip) if tip else ''))
    f += note(4.9, 4.2, 2.9, nt, -3, 18)
    f += arrow(0.2, 4.0, 'left', 0.75)
    f += A(0.85, 6.4, 6.8, '<div class="k" style="margin-bottom:.08in">Palette, picked from the scan</div>' + blots(k, 7, True))
    page(f, th)


# ============================== FRONT ==============================
th0 = theme('w26-rooster-page', 'light')
b.add('', folio=False, style=th0['style'], bleed=bgdiv(th0['bg']), free=
      A(0.9, 0.85, 6.8, '<div class="k">Alina Otkinska · Pigeon Polly Art Lab</div>'
        '<div style="font:600 66pt/.9 Fraunces,serif;letter-spacing:-.02em;margin-top:.15in;color:var(--fg)">Crooked<br>First</div>'
        '<div class="lede" style="margin-top:.2in">A watercolour &amp; liner sketchbook.<br>Behind the scenes, swatches,<br>and honest margin notes.</div>')
      + art('w26-rooster-page', 4.6, 3.4, 3.1, 4.3, 4, 'tr')[0]
      + art('w26-rooster-pencil', 0.9, 4.75, 3.1, 2.4, -5, 'tl')[0]
      + note(1.15, 7.4, 3.2, 'crooked first. pretty later.', -2)
      + arrow(3.8, 5.9, 'right', 0.75))

b.add('', folio=False, free=A(0.6, 5.0, 5.6,
      '<div class="body" style="font-size:7.8pt;color:#5b524d">'
      '<p><b>Crooked First</b> — a watercolour &amp; liner sketchbook. Behind the scenes, swatches, and honest margin notes.</p>'
      '<p>Text and artwork © 2026 Alina Otkinska. All rights reserved. No part of this book may be reproduced without written permission, '
      'except short quotes in reviews — and you drawing your own crooked cubes, which is the whole point.</p>'
      '<p>Every artwork in this book is painted and drawn by hand, on paper, with real paint and real liners. No AI image generation was used for any of the art. '
      'Page colours are mixed from each painting\'s own palette; the paint blots next to the paintings are colour notes picked from the scans — handy for mixing, not a substitute for swatching.</p>'
      '<p>Brands are mentioned because I use them, not because anyone paid me. Nobody did. I checked.</p>'
      '<p>ISBN: <span class="fill">assigned by KDP</span> · First edition <span class="fill">2027</span> · Independently published · Riga, Latvia · pigeonpolly.com</p></div>')
      + ink('p81-145', 5.6, 0.8, 2.2, 0, 0.8))

TOC_IDX = len(b.pages)
b.add('', folio=False)  # contents, filled at the end

thq = theme('polly-hiding', 'deep')
b.add('', folio=False, style=thq['style'], bleed=bgdiv(thq['bg']),
      free=A(0.8, 0.9, 6.6, f'<div style="font:italic 500 40pt/1.08 Fraunces,serif;color:var(--fg)">“Talent is a<br>marketing trick.”</div>'
             f'<div class="hand big" style="margin-top:.2in">— me, after about two hundred cubes</div>')
      + art('polly-hiding', 1.2, 3.8, 6.4, 4.2, 2, '', False)[0])

# ============================== INTRO ==============================
S_INTRO = len(b.pages) + 1
s = b.side()
thi = theme('sk02', 'light')
page(A(inner_x(0.75, 4.7, s), 0.5, 4.7, head('Intro', 'I thought you needed talent', 't1')
       + '<div class="lede">For a long time I was sure drawing was something you get issued at birth, like freckles or perfect pitch.</div>')
     + f'<div class="abs blocks" style="left:{inner_x(0.75, 4.7, s)}in;top:2.75in;width:4.7in;grid-template-columns:1fr">'
       '<div class="blk"><div class="body"><p>Some people got the box with the pencils in it. I got other boxes. So I didn\'t draw. Not in a dramatic, tragic-artist way — '
       'I just quietly filed it under “not for me”, somewhere between skiing and understanding jazz.</p>'
       '<p>The logic was airtight. People who can draw were drawing horses at the age of five. I was not drawing horses at five. Therefore: no talent, case closed.</p></div></div>'
       '<div class="blk line"><div class="body"><p>What I didn\'t notice is that the kids drawing horses at five were also drawing horses at six, seven, eight and nine. '
       'Several thousand horses later, everybody called it talent. Nobody called it “several thousand horses”, because that sounds less magical and is much harder to put on a poster.</p>'
       '<p>Eventually curiosity beat embarrassment, by a very small margin. I bought a cheap sketchbook and started exactly where every tutorial tells you to start, '
       'and where nobody actually wants to: circles. Then cubes.</p></div></div></div>'
     + art('sk02', outer_x(0.4, 2.6, s), 0.6, 2.6, 2.3, 4, 'tr')[0]
     + note(outer_x(0.45, 2.4, s), 3.05, 2.4, 'nobody called it “several thousand horses”.', -3, 17)
     + ink('p54-104', outer_x(0.4, 2.5, s), 4.6, 2.5, -4)
     + ink('p42-69', outer_x(0.55, 2.0, s), 5.9, 1.9, 3), thi)

# circles & cubes: the exercises, scattered around a text block
s = b.side()
f = A(inner_x(0.75, 4.2, s), 0.5, 4.2, head('Intro', 'Circles, cubes, and a lunch break', 't1'))
f += A(inner_x(0.75, 3.9, s), 2.2, 3.9, '<div class="blk"><div class="body">'
       '<p>I drew them at work, in my lunch break. Sandwich on one side, sketchbook on the other, a pen that was definitely meant for signing documents. '
       'Thirty minutes. Circles that were supposed to be round. Cubes that were supposed to stand. Spheres that came out looking like potatoes with ambitions.</p>'
       '<p>It was not inspiring. There was a desk, a clock, and a cube leaning to the left like it had had a long night.</p>'
       '<p>And here\'s the slightly annoying part: it worked. Not because the cubes were good. Because there were a lot of them. Somewhere around cube number two hundred, '
       'the two hundred and first stopped leaning.</p></div></div>')
f += A(inner_x(0.75, 3.9, s), 6.25, 3.9, '<div class="pull" style="font-size:16pt">I didn\'t become talented in between. I just did enough cubes for my hand to stop arguing with my eyes.</div>')
ox = outer_x(0.35, 3.2, s)
f += ink('p44-75', ox + 0.3, 0.45, 2.4, -3) + ink('p42-71', ox + 1.1, 2.7, 1.9, 4) + ink('p40-65', ox - 0.1, 3.25, 1.6, -6)
f += ink('p44-77', ox + 0.2, 4.85, 2.7, 2) + note(ox + 0.2, 7.35, 3.0, 'the cubes. all of them leaning left.', -2, 15)
page(f, dict(bg='#efe6d6', style='', mode='light'))

s = b.side()
thp = theme('polly2019', 'light')
blockpage('Intro', 'And then a pigeon showed up', '',
          [('2019, a thesis', 'In 2019 I was writing my thesis and doing everything possible not to write my thesis. In the margins, a pigeon appeared. Slightly grumpy, very busy, '
            'clearly also not writing a thesis. That was the first Pigeon Polly — she\'s on the next page, with all her original wobbles.'),
           ('Then the others moved in', 'Polly stayed. Then came Mr. Chew, a snail who takes his coffee seriously, a family with pumpkins for heads, and eventually an entire island '
            'with its own holidays and syrup tax. That\'s what happens when you give a character a cup of coffee.'),
           ('The day job', 'My day job is designing how people learn: online courses, learning experiences, the structure behind them. The main thing I know professionally '
            'took me years to apply to myself: people don\'t learn from talent. They learn from small, repeated, slightly boring attempts, with some feedback, and a reason to come back tomorrow.'),
           ('This book', 'My feedback, laid out flat. Not the “best of”. The backstage: pages I would normally crop, the swatches, the mixes, the crooked first versions, '
            'and the notes I write to myself in the margins when nobody\'s supposed to be reading.')],
          spot='chars', spot_note='early pigeons. the casting call.', key='polly2019', note_txt='— alina, riga')

hero('polly2019', 'Exhibit A · 2019', 'The very first Pigeon Polly', 'drawn instead of a thesis. the thesis got written too. eventually.',
     'The proportions wander off, the lines are cautious, the shadows were added because I\'d read somewhere that you\'re supposed to have shadows. '
     'I keep this one on purpose: every time I think I haven\'t improved, I open this page.', layout='land', frame=False)

s = b.side()
thr = dict(bg='#f1e7d7', style='', mode='light')
f = A(inner_x(0.75, 7.0, s), 0.5, 7.0, head('Before we start', 'How to read this book', 't1'))
f += (f'<div class="abs blocks" style="left:{0.75 if s == "recto" else 0.6}in;top:1.75in;width:7.15in;grid-template-columns:1fr 1fr">'
      '<div class="blk"><div class="bh">Margin notes</div><div class="body"><span class="hand" style="font-size:15pt">like this, with arrows —</span> are me talking to myself. Mostly honest, occasionally rude.</div></div>'
      f'<div class="blk"><div class="bh">Paint blots</div><div class="body">The colours picked from each scan, with names. Use them to see what a palette is made of, or to steal it. I don\'t mind.</div>'
      f'<div style="margin-top:.08in">{blots("sk11", 5, True)}</div></div>'
      '<div class="blk"><div class="bh">Page colours</div><div class="body">Every page is dressed in its painting: the background is mixed from the picture\'s own main colour, the accents from its second one. The drawing is the boss; the page just agrees with it.</div></div>'
      '<div class="blk"><div class="bh">Taped photos</div><div class="body">Process: the same painting at different stages, from crooked pencil to finished thing, photographed on my desk, palette and all.</div></div>'
      '<div class="blk"><div class="bh">Shadows on the left</div><div class="body">Most of my light comes from the top right and most of my shadows fall left. Not a manifesto. A habit that turned into a style when I wasn\'t looking.</div></div>'
      '<div class="blk"><div class="bh">Greys that aren\'t grey</div><div class="body">I almost never use black or grey from a tube. The dark corners are mixed right on the paper. Chapter 1 explains how.</div></div></div>')
f += note(inner_x(0.9, 5.5, s), 7.45, 5.5, 'the last chapter has homework. lunch-break sized.', -1.5)
page(f, thr)

# ============================== 1 · GEAR & SWATCHES ==============================
S_GEAR = len(b.pages) + 1
chapter('01', 'Gear &amp; Swatches', 'What\'s actually on my desk, what I\'d buy again, and how a grey gets made without ever opening a tube of grey.', 'palette', '50% 40%')

# knolling: the kit laid out, labelled
s = b.side()
thk = dict(bg='#e9dfcf', style='', mode='light')
f = A(inner_x(0.75, 4.2, s), 0.5, 4.2, head('Gear', 'The kit, laid out', 't1') +
      '<div class="lede" style="font-size:11.5pt">The internet will tell you that you need forty-eight colours, three sable brushes and paper handmade by monks. You don\'t.</div>')
f += f'<img class="abs" src="img/cut-tin.png" style="left:{outer_x(0.35, 3.3, s)}in;top:0.55in;width:3.3in;transform:rotate(-4deg);filter:drop-shadow(0 .05in .08in rgba(0,0,0,.3))">'
f += note(outer_x(0.5, 2.9, s), 3.75, 2.9, 'mijello mission gold — only mission gold. the schmincke tin is just a retro case. a disguise.', 2, 14.5)
f += f'<img class="abs" src="img/cut-tubes.png" style="left:{inner_x(0.6, 3.2, s)}in;top:3.15in;width:3.2in;transform:rotate(5deg);filter:drop-shadow(0 .05in .08in rgba(0,0,0,.3))">'
f += note(inner_x(0.85, 2.6, s), 5.35, 2.6, 'tubes, for refilling pans. squeeze, wait, forget, repeat.', -2, 14.5)
f += f'<img class="abs" src="img/cut-pens.png" style="left:{outer_x(0.4, 2.6, s)}in;top:4.55in;width:2.6in;transform:rotate(-8deg);filter:drop-shadow(0 .05in .08in rgba(0,0,0,.3))">'
f += note(outer_x(0.55, 2.3, s), 7.15, 2.3, 'liners. they must survive water. test first.', 3, 14.5)
f += f'<img class="abs" src="img/cut-swatch.png" style="left:{inner_x(3.4, 1.35, s)}in;top:5.9in;width:1.35in;transform:rotate(-7deg);filter:drop-shadow(0 .04in .06in rgba(0,0,0,.3))">'
f += f'<img class="abs" src="img/cut-hand_box.png" style="left:{inner_x(0.55, 1.9, s)}in;top:6.2in;width:1.9in;transform:rotate(4deg);filter:drop-shadow(0 .04in .06in rgba(0,0,0,.3))">'
f += note(inner_x(2.6, 2.0, s), 7.65, 2.2, 'a swatch. always a swatch.', -3, 14)
page(f, thk)

blockpage('Gear', 'The kit, honestly', '',
          [('Paint', 'Mijello Mission Gold — and only Mission Gold. The pans live in an old Schmincke retro tin, purely because the tin is prettier. '
            'Yes, it confuses people in photos. No, I\'m not switching. Most paintings use five or six colours — the blots next to each picture are the proof.'),
           ('Liners', 'Waterproof pigment liners, 0.1–0.5, plus one brush pen for heavy lines. Mine: <span class="fill">brand</span>. '
            'Rule: it must survive water. Test it before you paint over a whole street of lovely lines.'),
           ('Brushes', 'Two or three round synthetics, one flat for skies, one old wreck for masking fluid and bad decisions. Mine: <span class="fill">brand / sizes</span>.'),
           ('Paper', 'Sketchbooks with watercolour or mixed-media paper. Mine: <span class="fill">brand, gsm</span>. Buckled paper is evidence of a life lived.'),
           ('Pencil &amp; eraser', 'Any HB, a kneaded eraser. The pencil sketch is for me, not for you. That\'s why it\'s crooked.'),
           ('Water', 'Two jars. One dirty, one clean. The cheapest upgrade in watercolour, and the one I forget most often.')],
          spot='tools_spread', spot_note='the whole crew, on duty.', mode='light', cols=2)

mosaic('Gear · in real life', 'Palettes at work', [('journal', 'mid-journal'), ('espresso_palette', 'coffee machine, coffee palette'),
                                                    ('tree_palette', 'plein air, plein palette'), ('olives', 'olives & greens'), ('turtles', 'the mess is the method')],
       intro='The tin never looks like the advert. Here it is mid-work: wells muddy, half the pans cracked, the painting next to it doing fine anyway.', key='journal')

s = b.side()
th = theme('chart', 'deep')
h, r = art('chart', 0.5, 0.5, 7.5, 5.6, -1, 't', ay='t')
f = h + A(inner_x(0.8, 4.2, s), r[1] + r[3] + 0.3, 4.2, head('Swatches', 'The full chart') +
          '<div class="body">Every pan in the tin, swatched: full strength on one side, watered down on the other. Ten minutes of boring work that saves hours of guessing. '
          'Do it once with every new set, then pin it above the desk.</div>')
f += note(outer_x(0.55, 2.4, s), r[1] + r[3] + 0.35, 2.4, 'the most useful page i own and the least exciting to paint.', -2, 15)
page(f, th)

mosaic('Swatches', 'Charts, mixes and textures', [('w217', 'swatch cards'), ('w187', 'textures'), ('w188', 'more textures'), ('w183', 'wet-in-wet'), ('w184', 'test strips')],
       intro='Swatching is not just colours. It\'s also what the paint does: bloom, granulate, run, refuse.', key='w187')

allc = {}
for k in ['sk05', 'sk07', 'sk08', 'sk11', 'sk14', 'sk17', 'sk20', 'polly-hiding', 'polly-trains', 'chew-psl', 'chew-garden', 'pump-blue', 'sk18', 'polly-busy']:
    for c in pal(k):
        allc.setdefault(c['en'], c)
chips = list(allc.values())[:42]
s = b.side()
th = theme('sk17', 'deep')
page(A(inner_x(0.8, 6.9, s), 0.55, 6.9,
       head('Swatches', 'Colours that keep showing up', 't1') +
       '<div class="body" style="max-width:5.4in">Picked from the paintings in this book: not paint names, but what actually ended up on the paper after mixing, layering and the occasional accident. The menu, not the recipe.</div>'
       '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:.12in .14in;margin-top:.22in">'
       + ''.join(f'<div class="blot" style="width:auto"><b style="width:.6in;height:.54in;margin:0 auto .04in;background:{c["hex"]}"></b>{esc(c["en"]).lower()}</div>' for c in chips) +
       '</div><div class="hand" style="margin-top:.16in">notice how few of them are “pure”. that\'s the point.</div>'), th)


def mixrow(a, an, bb, bn, r, rn):
    return (f'<div class="mix"><b style="background:{a}"></b><span>{an}</span><em>+</em><b style="background:{bb}"></b>'
            f'<span>{bn}</span><em>=</em><b style="background:{r}"></b><span><b>{rn}</b></span></div>')


s = b.side()
th = dict(bg='#e6e2e0', style='', mode='light')
f = A(inner_x(0.75, 4.6, s), 0.5, 4.6, head('Swatches', 'Greys that aren\'t grey', 't1') +
      '<div class="body">Tube grey and tube black are honest colours with no personality. They sit on paper like a wet pavement. A grey mixed from two opposite colours keeps breathing: '
      'a little warm on one side, a little cool on the other.</div>')
f += A(inner_x(0.75, 5.2, s), 2.75, 5.2, '<div class="blk">'
       + mixrow('#2f3f8f', 'ultramarine', '#9a4a24', 'burnt sienna', '#5d5458', 'everyday grey')
       + mixrow('#2f3f8f', 'ultramarine', '#5a3a26', 'burnt umber', '#2f2a2c', 'almost-black')
       + mixrow('#b5304a', 'crimson', '#2c6b4f', 'deep green', '#3a2f33', 'deep shadow')
       + mixrow('#6b3f8a', 'violet', '#c9962f', 'yellow ochre', '#7a6a62', 'warm stone')
       + mixrow('#1f5d8c', 'indigo-ish blue', '#b65a2c', 'orange', '#4a4a4e', 'storm cloud')
       + '<div class="body" style="font-size:7.8pt;opacity:.75;margin-top:.06in">Blots are approximations for the printed page. Your pigments will behave slightly differently — that\'s why you swatch your own.</div></div>')
f += art('w188', outer_x(0.4, 2.3, s), 0.6, 2.3, 2.6, 4, 'tr')[0]
f += note(outer_x(0.45, 2.2, s), 3.35, 2.2, 'more blue = cool grey. more brown = warm grey. more water = fog.', 3, 15)
f += note(inner_x(0.9, 6.0, s), 7.5, 6.0, 'that\'s it, that\'s the masterclass.', -1)
page(f, th)

blockpage('Swatches', 'Mixing on the paper',
          'Most of my darks are mixed directly on the sheet. Where two colours meet, you get the grey; where they don\'t, a hint of each on its own.',
          [('<span class="num">1</span>Wet the shape', 'Clean water or a very pale first wash.'),
           ('<span class="num">2</span>Drop in colour A', 'Usually the blue, where the shadow is deepest.'),
           ('<span class="num">3</span>Touch in colour B', 'The warm one, at the edge, while it\'s still shiny.'),
           ('<span class="num">4</span>Hands off', 'Don\'t stir. Stirring turns two opinions into one mud.'),
           ('<span class="num">5</span>Tilt the sketchbook', 'If you want the dark to pool on one side. I tilt it left. Of course I do.'),
           ('When it goes wrong', 'Cauliflower bloom? Call it texture. Too light? Second layer when dry. Too dark? Lift with a damp brush and a tissue, then stop touching it.')],
          spot='goat-08', spot_note='brown and blue, left to argue.', mode='light', cols=2)

blockpage('Swatches', 'Shadows on the left',
          'Light from the top right, shadows piling up on the left. Mugs, houses, snails, pigeons — all of them lean their darkness westwards.',
          [('<span class="num">1</span>Local colour, pale', 'The mug is red, so: pale red.'),
           ('<span class="num">2</span>The shadow shape', 'When dry, in a mixed grey: blue + the object\'s opposite.'),
           ('<span class="num">3</span>The darkest accents', 'Only where two things touch: under the mug, inside the handle, the corner of a window.'),
           ('<span class="num">4</span>The liner', 'Some lines stay; on the light side I leave some out, so the edge dissolves.')],
          spot='sk11', spot_note='white paper is a colour. the most expensive one.', mode='deep',
          note_txt='high contrast is not about how dark the darks are. it\'s about how brave you are about leaving the light alone.')

mosaic('Gear · ink', 'Liners, nibs and other sticks', [('p27-27', 'fountain pen'), ('p28-31', 'brush pens'), ('p32-47', 'glass dip pens'),
                                                        ('p33-53', 'water brushes'), ('p24-19', 'a bottle of black'), ('p23-18', 'ink day')],
       intro='Liner first, paint later — or ink alone, when the drawing is enough. A few of the sticks that make the lines.', key='p23-18')

s = b.side()
th = theme('desk_night', 'deep')
f = A(inner_x(0.75, 3.6, s), 0.55, 3.6, head('Gear', 'Things I paid for so you don\'t have to', 't1') +
      '<div class="body">A short list of lessons that cost money. Keep the receipt.</div>')
f += ('<div class="receipt" style="left:%.3fin;top:0.55in;width:3.35in;transform:rotate(2deg)"><h4>WATERCOLOUR LESSONS LTD</h4>' % outer_x(0.55, 3.35, s)
      + ''.join(f'<div class="row"><b>{a}</b><span>{p}</span></div>' for a, p in [
          ('The big set', 'used 9 of 48'), ('“Waterproof” liners', 'were not'), ('Fancy paper for practice', 'too scared to use'),
          ('Tiny detail brushes', 'a big round does it better'), ('Masking fluid on bad paper', 'took the paper with it'),
          ('Waiting for the mood', 'arrives 10 min after you start')]) +
      '<div class="tot"><span>TOTAL</span><span>LESSONS LEARNED</span></div>'
      '<div style="text-align:center;font:400 13pt Caveat;margin-top:.12in">thank you, come again</div></div>')
f += art('desk_night', inner_x(0.6, 3.6, s), 3.35, 3.6, 3.5, -2, 'tl')[0]
f += note(outer_x(0.6, 3.2, s), 6.6, 3.2, 'cheapest upgrade in watercolour: a second water jar.', -2, 16)
page(f, th)

fullbleed('desk-spring', 'Gear', 'The desk, honestly', 'two palettes, one laptop, one painting. only the painting isn\'t judging me.',
          'Wild strawberries in progress. No studio, no easel — a kitchen-table setup that gets packed away when dinner needs the table.')

# ============================== 2 · CROOKED FIRST ==============================
S_EVO = len(b.pages) + 1
chapter('02', 'Crooked First', 'How a drawing grows up: from a pencil scribble I wouldn\'t show my mum, through liner, to paint. Every finished piece was ugly at some point. Here\'s the proof.', 'goat-04')

pair('polly2019', 'polly-7years', 'Evolution · seven years', 'Same pigeon, same thesis energy',
     '2019. the lines ask permission. the shadows are a rumour.',
     '2026. same desk joke, seven years later. darker darks, braver colour — and a diploma on the wall.')

blockpage('Evolution', 'What changed in seven years', 'Put the two pigeons side by side and it\'s tempting to say “talent woke up”. It didn\'t. Here\'s the boring list:',
          [('Contrast', 'In 2019 the darkest dark was mid-grey. In 2026 there are real darks — mixed, not black — and the light parts are left alone.'),
           ('Shapes before details', 'The old Polly was built from details outwards. The new one is a big simple shape first, and only then a beak.'),
           ('Mixing on paper', 'Look at the wall and the shadows: several colours touching, not one flat wash.'),
           ('Line weight', 'The early line is the same thickness everywhere, like a cautious fence. The new one gets heavy in the shadows and nearly disappears in the light.'),
           ('Lore', 'The old drawing is a pigeon at a desk. The new one is a scene from someone\'s life. That\'s seven years of knowing who she is.')],
          spot='polly-7years', spot_note='none of this is talent. it\'s just a lot of pigeons.', mode='deep', cols=2)

mosaic('Stage zero', 'The pages nobody posts', [('breakfast_lines', 'pencil, before breakfast'), ('cats_sketch', 'cats, first try'),
                                                ('comic_pencil', 'a comic, before the jokes'), ('pumpkin_lines', 'pumpkins in outline')],
       intro='Pencil and liner straight onto paper. Most of a sketchbook looks like this. These are the cubes of the grown-up years.', key='cats_sketch')

collage('Stage zero', 'Liner from life',
        [('sk01', 'from memory', 'people on public transport. memory is not a reliable witness.'),
         ('sk03', 'thumbnails', 'ducks, boats, and a note for future me. future me did not get it.')],
        intro='No eraser, no second chance. The quickest way to stop being precious about a page.')

pair('pumpkin_lines', 'pumpkin_color', 'Evolution · same page', 'Lines first, then purple',
     'the line drawing. a colouring book only i was allowed to colour.',
     'the same page, painted. lilac shadows on orange pumpkins: opposites again.')
pair('tram_sketch', 'tram_man', 'Evolution · same tram', 'A man on a tram, twice',
     'the liner version. he never noticed. people on trams are professionals at not noticing.',
     'painted later. the blue went in wet and decided where his coat ends.')

hero('sk10', 'Stage zero · studies', 'A detective, studied', 'portrait practice from a still. the moustache took longer than the face. as it should.',
     'Studies are how I practise faces: no character design, no excuses, just looking. The violet-grey suit is mixed on the paper — no black anywhere, even in the hat.')
facing('poirot', 'Studies · finished', 'Little grey cells',
       'the moustache got its own palette.',
       'The same detective, given the full treatment: a square page, a violet-grey suit, a pale wall behind so the face is the brightest thing on it.',
       tip='Portraits read best when the background is quieter than the face. Paint it last, slightly darker than you think, then stop.')

# --- Town of Goats ---
spread('goat-11', 'Evolution · start to finish', 'The Town of Goats',
       'a neighbour in every window. some are goats. some are goats pretending not to be.',
       'One painting, from the first pencil line to your wall: my 2027 calendar. A hillside town, winter on one side, autumn on the other. '
       'It took weeks. Most of those weeks look terrible. The next pages prove it.')
collage('The Town of Goats · 1–2', 'Pencil, then liner',
        [('goat-01', 'pencil', 'one sheet, a hundred houses, zero colour, total optimism.'),
         ('goat-02', 'liner', 'pencil erased, ink in. a colouring book for one very patient person.')])
collage('The Town of Goats · 3–4', 'First washes',
        [('goat-03', 'sky &amp; snow', 'cool shadows on the snow. the roofs stay white — the most important colour here.'),
         ('goat-05', 'house by house', 'autumn creeping in from the right. every house gets one colour and an opinion.')])
collage('The Town of Goats · 5', 'The middle, which is always ugly',
        [('goat-06', 'halfway', 'the “why did i start this” stage. keep going.'),
         ('goat-08', 'wet darks', 'brown and blue meeting under the window, left to argue.'),
         ('goat-04', 'the desk', 'yesterday\'s mud is today\'s shadow.')])
blockpage('The Town of Goats', 'What happens, in order', '',
          [('<span class="num">1</span>Pencil', 'Every house, window and roof, very lightly. Crooked on purpose — old towns don\'t do right angles.'),
           ('<span class="num">2</span>Liner', 'Over the pencil, then the pencil gets erased. Briefly considered leaving it as a colouring book.'),
           ('<span class="num">3</span>Sky &amp; snow shadows', 'First washes, pale and cool, to set the light. Snow is paper with blue-violet shadows.'),
           ('<span class="num">4</span>House by house', 'Local colour, one building at a time, warm for autumn, cool for winter.'),
           ('<span class="num">5</span>The darks', 'Under every roof, in every window, on the left of every wall. Mixed on the paper, never from a tube.'),
           ('<span class="num">6</span>Print', 'Scan, colour check, and the moment of truth: does it survive being a calendar?')],
          spot='goat-09', spot_note='if you counted the windows: so did i. twice. different numbers.', mode='deep', cols=2)
mosaic('The Town of Goats', 'Close to finished', [('goat-07', 'almost'), ('goat-12', 'the last darks'), ('goat-10', 'the tin, on duty')], key='goat-12')
fullbleed('goat-13', 'The Town of Goats · 6', 'And then it became a calendar',
          'twelve months on one street. the goats are now in charge of your schedule.',
          'The best moment of any long painting is seeing it outside the sketchbook — and noticing a crooked window you\'ll never be able to unsee.', top=True)

# --- Polly in the snow ---
spread('w26-polly-snow', 'Evolution · start to finish', 'Polly in the snow',
       'a pigeon in a sweater in the snow. self-portrait, part two.',
       'A winter scene, from liner to the finished painting. Peeling the masking tape off is the most satisfying moment in watercolour. I save it for last.', side='right')
collage('Polly in the snow · 1–2', 'Sketch, tape, first dark',
        [('w26-sketch', 'liner sketch', 'every outline in place. the snowman already looks unimpressed.'),
         ('w26-taped', 'taped &amp; painted', 'the tape is still on. it looks finished. it is not finished.')])
collage('Polly in the snow · close-ups', 'The fence that looked like a stain',
        [('w26-wash', 'the first dark', 'wet brown dropped in and left alone. looks like a disaster. dries into wood.'),
         ('w26-detail-can', 'finished detail', 'paint can, brush, boots. small things carry the story.')])

# --- Rooster ---
s = b.side()
th = theme('w26-rooster-page', 'deep')
page(A(inner_x(0.8, 3.1, s), 0.6, 3.1, head('Evolution · the small one', 'The rooster lollipop', 't1') +
       '<div class="blk line" style="margin-top:.1in"><div class="body"><p><span class="num">1</span><b>Pencil</b> — one rooster, one stick.</p>'
       '<p><span class="num">2</span><b>Sky</b> — the whole background in one wet go: blues, teal, a touch of violet, mixed on the paper.</p>'
       '<p><span class="num">3</span><b>Rooster</b> — red, darkest on the left side of every curl.</p>'
       '<p><span class="num">4</span><b>Stars</b> — white dots last, flicked from the brush. Some landed on the desk. They\'re also stars now.</p></div></div>')
     + art('w26-rooster-pencil', outer_x(0.45, 3.7, s), 0.5, 3.7, 2.8, 3, 'tr')[0]
     + art('w26-rooster-page', outer_x(0.95, 3.3, s), 3.25, 3.3, 4.5, -2, 't')[0]
     + note(inner_x(0.8, 2.9, s), 6.7, 2.9, 'pencil, then done. the middle took an evening and a lot of tea.', -2), th)
mosaic('The rooster lollipop', 'On the desk', [('w26-rooster-desk', 'mid-sky'), ('w26-rooster-desk2', 'drying'), ('w26-detail-radio', 'meanwhile, a radio')], key='w26-rooster-desk')

# --- Breakfasts ---
collage('Evolution · breakfasts of the world', 'Ellipses everywhere',
        [('wb-02', 'one cup', 'every cup is a circle that sat down.'),
         ('wb-03', 'the whole page', 'pencil, both pages. plates, cups, a croissant with a past.'),
         ('wb-04', 'paint', 'one dish at a time. the pumpkin mug belongs to the painter.')])
pair('wb-05', 'wb-01', 'Breakfasts of the world', 'Quality control, then breakfast',
     'quality control arrived. it is orange and sits on the reference.',
     'done. blue bowl, warm food — the warm/cool trick, and suddenly it\'s edible.')
mosaic('Breakfasts', 'More breakfasts, fewer excuses', [('breakfast_cuba', 'breakfasts of the world'), ('breakfast_us', 'pancakes'),
                                                        ('breakfast_kitchen', 'break-fast, lettered')], key='breakfast_us')
pair('sk04', 'sk20', 'Evolution · the same street', 'A panorama and a street',
     'the accordion sketchbook: everything the same importance. very polite. very flat.',
     'later: one red shape, one tram, a lot left out. the picture finally has a boss.')

# ============================== 3 · THINGS ==============================
S_THINGS = len(b.pages) + 1
chapter('03', 'Things', 'Isolated objects: mugs, tubes, fruit, one surprisingly heroic car. The best way to learn light and shadow is to stare at one thing until it gives up its secrets.', 'moka', '50% 60%')
facing('sk11', 'Things', 'Coffee machine with an attitude', 'a cylinder, a cone and a cup. everything is circles and cubes, even the expensive stuff.',
       'No background to hide behind. The shiny steel is just three values — light, dark, and a very white highlight I didn\'t touch at all.',
       tip='Metal = big jumps in value with almost nothing in between. Leave the highlights as paper.')
hero('sk19', 'Things', 'A tube of paint, painted with itself', 'the most meta thing i\'ve done this year. the tube did not appreciate it.',
     'Lots of white page, one object, one shadow. If you don\'t know what to paint, paint your tools. They\'re always there and they don\'t move.')
hero('sk21', 'Things', 'Brushes, tubes, and the snitch mug they live in', 'a portrait of the people who actually do the work. the snitch has never caught anything.',
     'The mug is pink-red, so its shadow side is mixed with green and blue — never black. The almost-black lives inside the rim.')
mosaic('Things · kitchen shelf', 'Coffee things', [('moka_rust', 'moka pot'), ('grinder', 'grinder'), ('caffeine_cup', 'holiday latte'),
                                                   ('checker_coffee', 'coffee in a checked cup')], key='moka_rust')
fullbleed('sk17', 'Things', 'Persimmons on loud blue', 'orange on blue: the cheapest way to make something look expensive.',
          'The background was a gamble: one big wet wash around the fruit. Watercolour gives you one chance to do this without streaks.')
hero('sk06', 'Things', 'A very heroic delivery vehicle', 'the wheels are from a different car. nobody noticed until now.',
     'Mechanical things get easier when you stop drawing “a car” and start drawing boxes and cylinders. The violet-grey shadow glues it to the floor.')
mosaic('Things · tins &amp; jars', 'Small things in containers', [('ikra', 'caviar jar'), ('sardines', 'sardines'), ('plants_tin', 'plants in tins')], key='ikra')
hero('pump-cup', 'Things', 'A cup that went to a costume party', 'i wanted to paint a cup. the cup wanted to be a pumpkin. the cup won.',
     'Lots of texture; the cast shadow painted wet-in-wet so it melts into the table.', layout='land')
mosaic('Things · objects with opinions', 'Shiny, red, mechanical', [('nailpolish', 'red nail polish'), ('camera', 'a camera with splashes'),
                                                                     ('rembrandt', 'paint tubes'), ('inkbox', 'the ink box')], key='nailpolish')
hero('cactus', 'Things', 'A cactus for the drawing challenge', 'red on purple. complementary? no. loud? yes.',
     'Pocket sketchbook, done for the Pigeon Polly drawing challenge. The pens it was made with are lying right under it, for transparency.')
mosaic('Things · alive, mostly', 'Fruit, bugs and a lobster', [('apple', 'half an apple'), ('beetle', 'rhino beetle'), ('lobster', 'lobster'),
                                                                ('birdhouse', 'birdhouse in bloom'), ('geranium', 'geranium')], key='beetle')
pair('sk15', 'sk16', 'Things · loose', 'When the brush gets to decide',
     'cloudberries on a dark ground. no liner at all. very scary. very fun.',
     'wild strawberry in the grass. painted wet, mostly by accident, defended as intentional.')
blockpage('Things · exercise', 'The one-object exercise', 'If you take one exercise from this book, take this one.',
          [('<span class="num">1</span>Set up', 'One object near a window or lamp. A mug is perfect.'),
           ('<span class="num">2</span>Squint', 'Until it becomes three shapes: light, half-tone, shadow.'),
           ('<span class="num">3</span>Pencil', 'Only those shapes and the cast shadow. Two minutes.'),
           ('<span class="num">4</span>One pale colour', 'Everything. Let it dry. Make tea.'),
           ('<span class="num">5</span>Shadow side', 'In a mixed grey. Only the shadow side.'),
           ('<span class="num">6</span>One brave accent', 'The darkest dark where it touches the table. Tiny.'),
           ('<span class="num">7</span>Liner, selectively', 'Only where you want it. Skip the light side.'),
           ('Repeat ×5', 'Same mug, five days in a row. On day five you\'ll be annoyed at how much better it got, because it means I was right about talent.')],
          key='sk19', mode='light', cols=2, note_txt='a mug is a cylinder with a job. you can do a cylinder.')

# ============================== 4 · STREETS ==============================
S_STREETS = len(b.pages) + 1
chapter('04', 'Streets &amp; Outside', 'City sketches — the ones done on the spot, and the ones done later from a photo while pretending it was on the spot.', 'pleinair')
spread('sk07', 'Streets', 'Rooftops, chimneys, two towers', 'yes, the towers lean. so did i, out of the window.',
       'A city from above is a pile of triangles. The trick is variety: no two roofs at the same angle, no two chimneys the same height.')
mosaic('Outside · plein air', 'Sketchbook, held up against the real thing',
       [('tree', 'a tree, twice'), ('frozen_pond', 'frozen pond'), ('lake_inhand', 'the lake'), ('riga_construction', 'a building site'),
        ('roofs', 'roofs'), ('shore', 'the shore')],
       intro='The real view behind, the sketch in front. The real view usually has more detail. The sketch usually has more opinion.', key='frozen_pond')
fullbleed('sk08', 'Streets', 'A house, held up against the real one', 'the actual house is less interesting.',
          'On location, paint dries faster, people stare, and pigeons have opinions. But the colours are real, not what your phone decided they are.')
hero('sk14', 'Streets', 'On the pavement, by a red wall', 'he was reading. i was painting him reading. we were both very busy.',
     'Big red wall, one person, a tree that\'s mostly guesswork. People in city sketches don\'t need faces — a posture is enough.')
hero('sk20', 'Streets', 'A tram street in pink and grey', 'grey isn\'t grey. blue, violet, orange, all pretending to be asphalt.',
     'The tram is the boss, so it gets the darkest darks and the hardest edges. Everything else is allowed to be soft.')
mosaic('Outside · Riga', 'On the spot', [('riga_sketchbook', 'old town'), ('tramstop', 'tram stop'), ('pencilpark', 'park, in pencil'),
                                         ('bench_park', 'the bench office'), ('night_pleinair', 'night shift')], key='riga_sketchbook')
hero('blocks', 'Streets', 'Blue sky over the blocks', 'panel houses deserve portraits too.',
     'Soviet blocks against a very blue sky: the trees are a dark wet shape, the windows are left as paper. Simple shapes, loud colour.')
mosaic('Streets', 'Doors, windows and old houses', [('old_house', 'old house'), ('doors_framed', 'red door'), ('bookshop', 'bookshop window at night'),
                                                   ('windowsill_riga', 'windowsill, Riga')], key='doors_framed')
fullbleed('sk04', 'Streets', 'Panorama in an accordion sketchbook', 'my arm was tired. the view was patient.',
          'Long formats are great for streets and coastlines — and terrible for photographing, as the hand proves.', top=True)
mosaic('Outside · water', 'Ponds, parks and a car', [('park_pond', 'park pond'), ('pond', 'pond, from the bench'), ('car_boat', 'from the car window')], key='park_pond')
hero('sk12', 'Streets · indoors', 'Inside the coffee shop', 'the coffee machine is drawn properly. the barista is not, out of respect.',
     'Interiors are streets with a ceiling. Decide the boss (the counter), keep the rest simple, put the darks under things.')
hero('sk13', 'Streets · indoors', 'Kitchen, tiles, and a pan of something golden', 'i counted the tiles. then i stopped counting the tiles.',
     'Don\'t draw every tile: draw the first few properly and let the rest fade into suggestion.')

# ============================== 5 · TABLES ==============================
S_TABLES = len(b.pages) + 1
chapter('05', 'Tables &amp; Rooms', 'A table is the easiest still life in the world: it sets itself up three times a day.', 'kitchen')
spread('sk18', 'Tables', 'The New Year table, 2026', 'everything on this table was eaten within an hour. art is temporary.',
       'Lots of small objects in a row is a rhythm exercise: big plate, small glass, big plate, bottle. Same size everywhere = shop shelf.', side='right')
hero('sk05', 'Tables', 'Breakfast with garlands', 'pink curtain, gold garland, brown croissant. a palette that\'s 90% snack.',
     'The cup is the lightest thing on the page, so everything around it got a little darker. That\'s how a white cup “glows” without white paint.')
mosaic('Tables', 'Coffee shops &amp; counters', [('cafe', 'cafe, in progress'), ('central_perk', 'coffee with friends'), ('mixer', 'the mixer, numbered'),
                                                ('inkcups', 'cups in ink')], key='central_perk')
hero('sk09', 'Rooms', 'A corner with books, a lamp and two residents', 'the residents are imaginary. the books are real and unread.',
     'Rooms get cosy when the light is warm and the shadows are cool. That temperature contrast does more than any amount of detail.')
mosaic('Rooms', 'Corners at night', [('retro_tv', 'retro tv corner'), ('nywindow', 'new year window'), ('corner', 'a corner, after dark'), ('lanterns', 'paper lanterns')], key='nywindow')
blockpage('Tables', 'Painting a table without losing your mind', '',
          [('Choose the boss', 'One object is the main character; the others are supporting cast and get fewer details.'),
           ('Paint from the back', 'Wall and the far edge of the table first, pale. Then the objects, front last.'),
           ('Reflections are lazy', 'A glass is the colour of what\'s behind it, slightly bent, with one white highlight. Leave the highlight as paper.'),
           ('Food is warm, plates are cool', 'Shadows on plates: blue-violet. On bread: brown-orange. The whole secret of “appetising”.'),
           ('Stop earlier', 'When you start adding crumbs, put the brush down.')],
          spot='mcd_still', spot_note='the crumbs are a cry for help. listen to the crumbs.', mode='light', cols=2)

# ============================== 6 · CHARACTERS ==============================
S_CHARS = len(b.pages) + 1
chapter('06', 'Characters &amp; Lore', 'A pigeon with a job, a snail with a coffee problem, and a family of pumpkins. They started in the margins. Now they have addresses.', 'pigeon_wip')
blockpage('Characters', 'Who these people (and birds, and snails) are', '',
          [('Pigeon Polly', 'A pigeon. Not entirely ordinary: drinks strong morning coffee, reviews new books with a look on her face (if pigeons have faces), '
            'and lives on Yesterday\'s Tomorrow Street in New Wobbleton. Appeared in 2019 in the margins of a thesis and never left.'),
           ('Mr. Chew', 'A snail from Snailhollow, Mossy Shell Lane. Slow in everything except coffee. An outfit for every occasion and a shell for every season.'),
           ('The Pumpkin Family', 'Residents of Kettleford, where every household keeps at least three kettles. Portraits only, in oval frames, very respectable.'),
           ('Wobbleland', 'An island that seeped into the Baltic Sea when a giant cauldron of winter tea exploded. That\'s a different book. '
            'Here they\'re my favourite things to paint: a character is the best excuse to practise the same shapes for years.')],
          spot='chew-coffee', spot_note='a character is a circle with a backstory.', key='chew-coffee', mode='deep', cols=2)
spread('polly-hiding', 'Pigeon Polly · 2026', 'Polly is hiding something', 'lit by a torch on the left. for once the light is on the left. don\'t get used to it.',
       'A purple-grey night wall, warm torchlight, and a pigeon whose expression says she\'s just been caught. The darks behind her are blue + brown, mixed on the paper.', side='right')
hero('polly-fired', 'Pigeon Polly · 2026', 'Fired: back to the office after six years remote', 'sometimes a drawing doesn\'t need the full paint treatment. sometimes it\'s just tired.',
     'Mostly line with selective colour: only the important things get paint. When the subject is chaos, colouring everything just adds more chaos.', frame=False)
hero('polly-water', 'Pigeon Polly · 2026', 'Accidentally drank the brush water', 'based on true events. not mine. probably.',
     'Every watercolour painter has done this, or nearly. The painting sits on a real palette photo — scale and context at once.', frame=False)
mosaic('Pigeon Polly', 'Myths about pigeons', [('myth_read', 'pigeons are literate'), ('myth_beach', 'pigeons have a personal life'), ('myth_worm', 'worm chips')],
       key='myth_read', mode='deep')
hero('polly-busy', 'Pigeon Polly · 2026', 'Keeps busy living', 'washing machine, toilet, sink, pigeon. the holy trinity plus one.',
     'Busy rooms work when there\'s a calm area for the eye to rest — here, the pale wall.', frame=False)
hero('polly-tuna', 'Pigeon Polly · 2026', 'Polly and Tuna the rat, reading the news', 'a comic page, because some feelings need panels.',
     'Each frame has to read in one glance. Same rule as everywhere: one boss per frame, darks for emphasis.', frame=False)
spread('polly-ny2026', 'Pigeon Polly · 2026', 'New Year with Sam, Milka and the Horse of the Year', 'the cat was not invited. the cat came anyway.',
       'Tree lights on a dark wall are dots of untouched paper with a halo of colour dropped wet around them. Plan the dots before you paint the dark.')
hero('polly-trains', 'Pigeon Polly · 2025', 'Coffee and trains, autumn edition', 'a pigeon in a sweater on a train with a coffee. this is a self-portrait.',
     'Autumn palettes go muddy easily. The fix: a few clean, bright accents — the orange sweater — among all the browns.', frame=False)
mosaic('Pigeon Polly', 'Polly, off duty', [('yoga', 'yoga pigeon'), ('finland', 'polly in finland'), ('santa', 'santa shift'), ('sofa', 'the sofa'),
                                           ('garland', 'tangled in garland')], key='yoga', mode='light')
hero('polly-fancy', 'Pigeon Polly · 2026', 'Fancy life', 'the most expensive thing in this picture is the liner.',
     'Mostly line, minimal wash. A sketch is allowed to stay a sketch.', frame=False)
hero('polly-ny2025', 'Pigeon Polly · 2025', 'New Year, the year before', 'same tree, different year. the pigeon looks equally surprised.',
     'Holiday pages are rhythm practice: lights, baubles, presents — repeat a shape, change its size, and the page starts to sing.', frame=False)
for k, ki, ti, nt, st in [
    ('chew-coffee', 'Mr. Chew · 2023', 'Coffee passion', 'the one that started the snail.',
     'Spill, shell, coffee pot. Everything brown, and still not one muddy corner — the warm/cool trick at work.'),
    ('chew-psl', 'Mr. Chew · 2025', 'Pumpkin spice latte season is open', 'the season opens when mr. chew says it opens.',
     'Orange pumpkin, orange coffee, orange everything — so the shadows went blue-violet, to keep it from turning into one big carrot.'),
    ('chew-travel', 'Mr. Chew · 2025', 'Travel edition (can you find Polly?)', 'she\'s there. she\'s always there.',
     'The suitcase is the boss; Polly is a small dark accent you only find on the second look.'),
    ('chew-retired', 'Mr. Chew · 2025', 'Sometimes Mr. Chew wants to retire', 'retiring since 2024. it\'s going slowly. he\'s a snail.',
     'Simple pose, white background, isolated character — the same rules as an isolated mug.'),
    ('chew-garden', 'Mr. Chew · 2024', 'Gardening edition', 'he gardens at snail speed — the correct speed for gardening.',
     'Terracotta and green: a complementary pair again. The darkest darks live inside the pots.'),
    ('chew-steam', 'Mr. Chew · 2024', 'Steampunk edition', 'gears, pipes, a clock. he still has no idea what time it is.',
     'Metal is a jump from very dark to very light with almost nothing in between. Leave those white highlights. I mean it.'),
    ('chew-dnd', 'Mr. Chew · 2024', 'D&amp;D edition', 'rolled a 1 on speed. every time.',
     'The glowing potion is the only light source, so everything else got darker and cooler around it.'),
    ('chew-hw', 'Mr. Chew · 2024', 'Halloween edition', 'a snail and a pumpkin, both pretending to be scary.',
     'Dark wet background painted around the shapes in one go: indigo-ish blue, violet, a little brown, mixed on paper.')]:
    hero(k, ki, ti, nt, st, frame=False)
mosaic('Snails &amp; friends', 'More residents', [('snail_adam', 'snail and pigeon'), ('bee_rider', 'bee on a beetle'), ('apple_creature', 'apple creature'),
                                                  ('mushroom_house', 'mushroom house')], key='snail_adam')
for k, ki, ti, nt, st in [
    ('pump-blue', 'The Pumpkin Family', 'Portrait in blue', 'very respectable. no moustache. that\'s her brother, two pages later.',
     'Oval portraits are fun because the frame does half the work — it says “this is serious”, so the subject can be silly.'),
    ('pump-lady', 'The Pumpkin Family', 'The lady of the house', 'lace collar, oval frame, a pumpkin. aristocracy.',
     'The wood around the frame is dry brush over a mixed brown: little water, brush dragged flat, the paper grain does the rest.'),
    ('pump-moustache', 'The Pumpkin Family', 'A pumpkin with a moustache and a past', 'he solves crimes. mostly crimes against soup.',
     'Hat, cane, moustache: three props, and the pumpkin gets a whole character. Props are the cheapest storytelling there is.')]:
    hero(k, ki, ti, nt, st, frame=False)
mosaic('Halloween', 'Spooky season, mildly', [('pumpkin_stop', 'pumpkin bus stop'), ('plague', 'plague doctor, in ink'), ('cat_lights', 'cat in the lights')], key='pumpkin_stop', mode='deep')
mosaic('Characters · on paper', 'Printed, posted, given away', [('wedding_cards', 'cards'), ('postcard_world', 'postcard world'), ('postcrossing', 'postcrossing')],
       key='postcrossing')

# ============================== 7 · PEOPLE ==============================
S_PEOPLE = len(b.pages) + 1
chapter('07', 'People', 'Faces, hair, a yawn and a dancer. People are just mugs with feelings: shapes first, then light, then the one detail that makes them them.', 'karums_girl')
hero('karums_girl', 'People', 'Girl in a headscarf', 'the scarf did half the work.',
     'Warm face, cool background: the face pops without a single hard line.')
hero('redhair', 'People', 'Red hair', 'red hair is never one red.', 'Orange, crimson, a little violet in the darks. The hair is a shape first, strands only at the edges.')
mosaic('People', 'Faces, in every medium I own', [('yawn_woman', 'a yawn'), ('dancer', 'a dancer'), ('pencil_portrait', 'pencil portrait'),
                                                  ('people_markers', 'people, in markers')], key='yawn_woman')

# ============================== 8 · SIDE QUESTS ==============================
S_SIDE = len(b.pages) + 1
mosaic('Side quests', 'When watercolour isn\'t looking', [('burger', 'big burger'), ('cupcake', 'cherry cupcake'), ('cereal', 'milk splash'),
                                                         ('pbj', 'peanut butter &amp; jam'), ('cookies', 'milk and cookies'), ('rock_orange', 'rock on orange')],
       intro='Not every experiment is watercolour. These are the side quests — other paints, other rules, same circles and cubes underneath.', key='cereal', mode='deep')
mosaic('Side quests', 'Thick paint, loud colour', [('impasto_flowers', 'impasto flowers'), ('oil_stilllife', 'oil still life'), ('field_acrylic', 'green field'),
                                                  ('fuji', 'mount fuji'), ('monoprint', 'a monoprint')], key='impasto_flowers')
mosaic('Side quests · ink', 'Black, white, and a bit of red', [('p79-140', 'ink and waves'), ('p79-142', 'a skeleton, relaxing'), ('p80-144', 'ink + colour'),
                                                              ('p29-37', 'a crowded desk')], key='p80-144')

# ============================== YOUR TURN ==============================
S_TURN = len(b.pages) + 1
chapter('08', 'Your Turn', 'Thirty minutes, a pen, a sandwich. Here\'s what I would do if I started over.', 'tree_palette', '50% 62%')
blockpage('Your turn', 'The lunch-break programme', '',
          [('<span class="num">1</span>Week 1 · Circles &amp; cubes', 'One page a day. Don\'t judge them. Number them.'),
           ('<span class="num">2</span>Week 2 · Cylinders with jobs', 'Mugs, bottles, jars, a lamp. One object a day, three values.'),
           ('<span class="num">3</span>Week 3 · Swatch week', 'Swatch every colour you own. Mix every pair of opposites. Make your grey chart.'),
           ('<span class="num">4</span>Week 4 · One object, five days', 'The same mug, every day. Pretend you\'re not surprised.'),
           ('<span class="num">5</span>Week 5 · Out the window', 'Three big shapes of whatever is outside.'),
           ('<span class="num">6</span>Week 6 · Your character', 'A circle with a job and a cup of coffee. Draw it every day doing something boring.')],
          spot='sk02', spot_note='you will hate some pages. those pages are the cubes.', key='sk22', mode='light', cols=2)
s = b.side()
page(A(inner_x(0.8, 6.9, s), 0.55, 6.9,
       head('Your turn', 'Two hundred cubes', 't1') + '<div class="body">Or at least twenty. Number them. Look at number 1 and number 20 together. That\'s the whole book, in one exercise.</div>'
       '<div class="grid-blank" style="grid-template-columns:repeat(5,1fr);grid-auto-rows:1.05in;margin-top:.2in">'
       + ''.join(f'<div><span class="hand" style="position:absolute;left:.06in;top:0;font-size:12pt;color:#a99d94">{i}</span></div>' for i in range(1, 21)) + '</div>')
     + ink('p44-75', outer_x(0.3, 1.3, s), 0.25, 1.3, 8, 0.8))
s = b.side()
page(A(inner_x(0.8, 6.9, s), 0.55, 6.9,
       head('Your turn', 'A circle with a backstory', 't1') + '<div class="body">Draw a character from a circle. Give it a name, a job, an address and one bad habit. That\'s how all of mine started.</div>'
       '<div style="display:flex;gap:.3in;margin-top:.25in"><div style="flex:1;height:4.6in;border:1.2px dashed rgba(35,31,32,.35);border-radius:50%"></div>'
       '<div class="hand" style="width:2.2in;line-height:2;color:#2d2826">name: __________<br>job: __________<br>lives at: _______<br>bad habit: ______<br>afraid of: ______</div></div>'))

# ============================== ABOUT ==============================
S_ABOUT = len(b.pages) + 1
s = b.side()
th = theme('polly-7years', 'light')
page(A(inner_x(0.8, 4.3, s), 0.7, 4.3,
       head('About the author', 'Alina Otkinska', 't1') +
       '<div class="body"><p>Artist from Riga and the human behind Pigeon Polly. Paints watercolour and liner sketches of objects, streets and a small population of invented characters '
       'who live on an island called Wobbleland.</p><p>By day, a learning experience designer with more than six years in digital education: she designs online courses and the way people learn from them. '
       'By night, she applies the same principles to herself, with more coffee. Still draws circles when nervous.</p>'
       '<p><b>Also by Alina Otkinska</b><br><i>Ink Sketching: Creative Guide</i><br><i>Watercolor Sketches: Creative Guide</i></p>'
       '<p><b>pigeonpolly.com</b> — free lessons, palettes from every painting, a drawing challenge, and the island of Wobbleland.<br>Instagram · Pinterest · Patreon: <span class="fill">@handle</span></p></div>')
     + art('polly-7years', outer_x(0.45, 2.7, s), 1.0, 2.7, 2.4, 3, 'tr')[0]
     + note(outer_x(0.5, 2.6, s), 3.75, 2.6, 'if this book helped — a short review on amazon helps more than you\'d think. if it didn\'t, draw a cube and try again.', -2), th)
if b.side() == 'verso':
    b.add('', folio=False, free=A(1.2, 3.5, 6.1, '<div class="hand big" style="text-align:center;font-size:28pt">the end.<br>now go and draw a mug.</div>'))

TOC = [('—', 'Intro: I thought you needed talent', S_INTRO), ('01', 'Gear &amp; Swatches', S_GEAR), ('02', 'Crooked First', S_EVO), ('03', 'Things', S_THINGS),
       ('04', 'Streets &amp; Outside', S_STREETS), ('05', 'Tables &amp; Rooms', S_TABLES), ('06', 'Characters &amp; Lore', S_CHARS), ('07', 'People', S_PEOPLE),
       ('—', 'Side quests', S_SIDE), ('08', 'Your Turn', S_TURN), ('—', 'About the author', S_ABOUT)]
toc = '<ul class="toc">' + ''.join(f'<li><span class="n">{n}</span><span class="t">{t}</span><span class="p">{p}</span></li>' for n, t, p in TOC) + '</ul>'
tht = theme('sk22', 'light')
b.pages[TOC_IDX].update(style=tht['style'], bleed=bgdiv(tht['bg']), free=(
    A(0.8, 0.55, 4.6, head('Contents', 'What\'s inside', 't1').replace('class="t1"', 'class="t1" style="font-size:38pt"') + toc)
    + art('sk22', 5.5, 0.9, 2.4, 3.3, 4, 'tr')[0]
    + note(5.55, 4.55, 2.3, 'page numbers are real. the order of reading is up to you.', -2)))

if __name__ == '__main__':
    d = b.write()
    info = dict(pages=len(b.pages), spine_in=b.spine(), missing=b.missing)
    json.dump(info, open(os.path.join(d, 'build-info.json'), 'w'), indent=1, ensure_ascii=False)
    print(json.dumps(info, indent=1, ensure_ascii=False))
