"""Shared layout engine for the KDP artbooks: pages -> HTML -> PDF (render.js).

KDP paperback with bleed: interior page = trim width + 0.125 in, trim height + 0.25 in.
Recto (odd) pages bleed on the right, verso (even) on the left.
"""
import html, json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
BLEED = 0.125
SPINE_PER_PAGE = 0.002347  # KDP premium colour, white paper (in per page)

_pal = None


def palette(key):
    """Colours from content/palettes.json (picked from Alina's scans on the site)."""
    global _pal
    if _pal is None:
        p = os.path.join(ROOT, '..', 'content', 'palettes.json')
        _pal = {x['key']: x['colors'] for x in json.load(open(p, encoding='utf-8'))}
    return _pal.get(key, [])


def esc(s):
    return html.escape(s, quote=True)


FONTS = """
@font-face{font-family:Fraunces;src:url(../fonts/fraunces.woff2) format('woff2');font-weight:100 900;font-style:normal}
@font-face{font-family:Fraunces;src:url(../fonts/fraunces-italic.woff2) format('woff2');font-weight:100 900;font-style:italic}
@font-face{font-family:Karla;src:url(../fonts/karla-latin-400-normal.woff2) format('woff2');font-weight:400}
@font-face{font-family:Karla;src:url(../fonts/karla-latin-700-normal.woff2) format('woff2');font-weight:700}
@font-face{font-family:Karla;src:url(../fonts/karla-latin-400-italic.woff2) format('woff2');font-weight:400;font-style:italic}
@font-face{font-family:Karla;src:url(../fonts/karla-latin-700-italic.woff2) format('woff2');font-weight:700;font-style:italic}
@font-face{font-family:Caveat;src:url(../fonts/caveat-latin-400-normal.woff2) format('woff2');font-weight:400}
@font-face{font-family:Caveat;src:url(../fonts/caveat-latin-700-normal.woff2) format('woff2');font-weight:700}
"""


def base_css(w, h, m, accent, paper):
    """w,h trim in inches; m = dict(inside, outside, top, bottom)."""
    pw, ph = w + BLEED, h + 2 * BLEED
    return FONTS + f"""
@page{{size:{pw}in {ph}in;margin:0}}
*{{box-sizing:border-box}}
html,body{{margin:0;padding:0}}
body{{font-family:Karla,sans-serif;font-size:10.4pt;line-height:1.5;color:#231f20;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.page{{position:relative;width:{pw}in;height:{ph}in;overflow:hidden;page-break-after:always;break-after:page;background:{paper}}}
.trim{{position:absolute;top:{BLEED}in;width:{w}in;height:{h}in}}
.recto .trim{{left:0}} .verso .trim{{left:{BLEED}in}}
.safe{{position:absolute;top:{m['top']}in;bottom:{m['bottom']}in;display:flex;flex-direction:column}}
.recto .safe{{left:{m['inside']}in;right:{m['outside']}in}}
.verso .safe{{left:{m['outside']}in;right:{m['inside']}in}}
.bleedbg{{position:absolute;inset:0}}
.folio{{position:absolute;bottom:{max(0.32, m['bottom'] - 0.38)}in;font:600 8pt Fraunces,serif;letter-spacing:.08em;color:#8a7f78}}
.recto .folio{{right:{m['outside']}in}} .verso .folio{{left:{m['outside']}in}}
.runhead{{position:absolute;top:{max(0.3, m['top'] - 0.36)}in;font:italic 400 8pt Fraunces,serif;color:#8a7f78}}
.recto .runhead{{right:{m['outside']}in}} .verso .runhead{{left:{m['outside']}in}}
h1,h2,h3{{font-family:Fraunces,serif;font-weight:600;line-height:1.08;margin:0 0 .18in;color:#231f20}}
h1{{font-size:34pt;letter-spacing:-.01em}} h2{{font-size:22pt}} h3{{font-size:13pt;margin-bottom:.08in}}
.kicker{{font:700 7.5pt Karla,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:{accent};margin-bottom:.1in}}
p{{margin:0 0 .11in}}
.lede{{font:italic 400 12.5pt/1.45 Fraunces,serif;color:#3d3633}}
.note{{font:400 14.5pt/1.08 Caveat,cursive;color:{accent}}}
.note.dark{{color:#3d3633}}
.small{{font-size:8.6pt;line-height:1.4;color:#5b524d}}
.fig{{display:flex;flex-direction:column;min-height:0}}
.fig img{{display:block;width:100%;height:100%;object-fit:contain;object-position:center}}
.imgbox{{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}}
.imgbox img{{max-width:100%;max-height:100%;width:auto;height:auto;box-shadow:0 .02in .08in rgba(35,31,32,.18)}}
.cap{{font:600 8.4pt Karla,sans-serif;letter-spacing:.04em;color:#5b524d;margin-top:.08in}}
.cap i{{font-weight:400}}
.chips{{display:flex;gap:.06in;margin-top:.08in}}
.chip{{flex:1;font:400 6.2pt/1.2 Karla,sans-serif;color:#5b524d}}
.chip b{{display:block;height:.22in;border-radius:.03in;margin-bottom:.03in}}
.slot{{flex:1;border:1.6px dashed #b9aca4;border-radius:.08in;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:.2in;color:#8a7f78;background:rgba(255,255,255,.35)}}
.slot .t{{font:600 10pt Fraunces,serif;color:#6d625c;margin-bottom:.05in}}
.slot .s{{font:400 8pt Karla,sans-serif}}
.cols{{display:flex;gap:.3in}} .cols>*{{flex:1;min-width:0}}
.grow{{flex:1;min-height:0}}
.center{{text-align:center}}
ul.clean{{list-style:none;padding:0;margin:0}}
ul.clean li{{padding:.05in 0;border-bottom:1px solid rgba(35,31,32,.12)}}
.dropcap::first-letter{{font:600 40pt/0.8 Fraunces,serif;float:left;margin:.05in .08in 0 0;color:{accent}}}
"""


class Book:
    def __init__(self, name, title, w, h, margins, accent, paper, extra_css='', runhead=''):
        self.name, self.title, self.w, self.h = name, title, w, h
        self.m, self.accent, self.paper = margins, accent, paper
        self.css = base_css(w, h, margins, accent, paper) + extra_css
        self.pages = []  # (inner_html, opts)
        self.runhead = runhead
        self.missing = []  # placeholders still to draw / scan

    def add(self, inner, folio=True, bg=None, bleed='', runhead=None, cls='', free='', style=''):
        self.pages.append(dict(inner=inner, folio=folio, bg=bg, bleed=bleed, runhead=runhead, cls=cls, free=free, style=style))

    def side(self):
        return 'recto' if (len(self.pages) + 1) % 2 else 'verso'

    def blank(self):
        self.add('', folio=False)

    def pad_even(self, filler=None):
        if len(self.pages) % 2:
            if filler:
                filler()
            else:
                self.blank()

    def html(self):
        out = []
        for i, p in enumerate(self.pages, 1):
            side = 'recto' if i % 2 else 'verso'
            bg = f'<div class="bleedbg" style="background:{p["bg"]}"></div>' if p['bg'] else ''
            folio = f'<div class="folio">{i}</div>' if p['folio'] else ''
            rh = p['runhead'] if p['runhead'] is not None else (self.runhead if p['folio'] else '')
            rh = f'<div class="runhead">{esc(rh)}</div>' if rh else ''
            out.append(f'<section class="page {side} {p["cls"]}" style="{p.get("style", "")}">{bg}{p["bleed"]}'
                       f'<div class="trim">{p.get("free", "")}{rh}<div class="safe">{p["inner"]}</div>{folio}</div></section>')
        return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{esc(self.title)}</title>'
                f'<style>{self.css}</style></head><body>{"".join(out)}</body></html>')

    def spine(self):
        return round(len(self.pages) * SPINE_PER_PAGE, 4)

    def write(self):
        d = os.path.join(ROOT, self.name)
        with open(os.path.join(d, 'interior.html'), 'w', encoding='utf-8') as f:
            f.write(self.html())
        return d


# ---------- building blocks ----------

def img(src, cap='', note='', chips=None, style='', note_pos='below', h=None):
    hs = f'height:{h}in;flex:none;' if h else ''
    ch = ''
    if chips:
        ch = '<div class="chips">' + ''.join(
            f'<div class="chip"><b style="background:{c["hex"]}"></b>{esc(c["en"])}<br>{c["hex"]}</div>' for c in chips[:6]) + '</div>'
    capd = f'<div class="cap">{cap}</div>' if cap else ''
    nt = f'<div class="note" style="margin-top:.06in">{note}</div>' if note else ''
    return (f'<div class="fig" style="{hs}{style}"><div class="imgbox"><img src="{src}"></div>{capd}{ch}{nt}</div>')


def slot(title, sub, style='', book=None):
    if book is not None:
        book.missing.append(f'{title} — {sub}')
    return f'<div class="slot" style="{style}"><div class="t">{title}</div><div class="s">{sub}</div></div>'


def bleed_img(src, side, w, h, pos='center'):
    """Full-bleed picture covering trim + bleed on the given page side."""
    left = 0
    return (f'<div style="position:absolute;inset:0;background:url({src}) {pos}/cover no-repeat"></div>')


def write_cover(book, front, back, spine_html='', bg='#fff', extra_css=''):
    """Full wrap cover for KDP: back | spine | front, 0.125 in bleed all round."""
    sp = book.spine()
    W = 2 * book.w + sp + 2 * BLEED
    H = book.h + 2 * BLEED
    css = FONTS + f"""
@page{{size:{W}in {H}in;margin:0}}*{{box-sizing:border-box}}html,body{{margin:0}}
body{{font-family:Karla,sans-serif;color:#231f20;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.cv{{position:relative;width:{W}in;height:{H}in;overflow:hidden;background:{bg}}}
.back{{position:absolute;left:0;top:0;width:{BLEED + book.w}in;height:{H}in}}
.front{{position:absolute;right:0;top:0;width:{BLEED + book.w}in;height:{H}in}}
.spine{{position:absolute;left:{BLEED + book.w}in;width:{sp}in;top:0;height:{H}in}}
.barcode{{position:absolute;right:{0.25 + 0.0}in;bottom:{BLEED + 0.25}in;width:2in;height:1.2in;background:#fff}}
""" + extra_css
    doc = (f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body><div class="cv">'
           f'<div class="back">{back}<div class="barcode"></div></div><div class="spine">{spine_html}</div>'
           f'<div class="front">{front}</div></div></body></html>')
    p = os.path.join(ROOT, book.name, 'cover.html')
    open(p, 'w', encoding='utf-8').write(doc)
    return dict(width_in=round(W, 4), height_in=H, spine_in=sp)
