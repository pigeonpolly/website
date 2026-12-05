# Round 3 (Alina's notes on draft 2): no white frames, bleeds and big crops, cut-outs only where clean.
CUTD = '/tmp/claude-0/s/125358087111/cut/'

def IMG(n, x, y, w, h, fx=.5, fy=.5, zoom=1.0, z=10, sh=False, rot=0, extra=''):
    """image block with no frame: cover-crops the photo into w x h, optional zoom around focus (fx, fy)."""
    p = n if n.startswith('/') else PR(n)
    pw, ph = Image.open(p).size
    s = max(w / pw, h / ph) * zoom
    iw, ih = pw * s, ph * s
    ox = min(0, max(w - iw, w / 2 - fx * iw)); oy = min(0, max(h - ih, h / 2 - fy * ih))
    dpi = 96 / s
    if dpi < 225: WARN.append(f'{n}: {dpi:.0f} dpi in block {w:.0f}x{h:.0f}')
    shd = 'box-shadow:0 10px 24px rgba(40,25,10,.25),0 2px 5px rgba(0,0,0,.12);' if sh else ''
    tr = f'transform:rotate({rot}deg);' if rot else ''
    return (f'<div class="art" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;height:{h:.0f}px;overflow:hidden;z-index:{z};{shd}{tr}{extra}">'
            f'<img src="file://{p}" style="position:absolute;left:{ox:.1f}px;top:{oy:.1f}px;width:{iw:.1f}px;height:{ih:.1f}px;max-width:none;object-fit:fill"></div>')

def CUT(n, x, y, w=None, h=None, rot=0, z=12):
    """clean cut-out (postcard with its paper, checked by eye) with a soft shadow."""
    p = CUTD + n + '.png'
    pw, ph = Image.open(p).size
    if w is None: w = h * pw / ph
    if h is None: h = w * ph / pw
    dpi = 96 / (w / pw)
    if dpi < 225: WARN.append(f'{n} cut: {dpi:.0f} dpi')
    tr = f'transform:rotate({rot}deg);' if rot else ''
    return (f'<div class="art" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;height:{h:.0f}px;z-index:{z};{tr}'
            f'filter:drop-shadow(0 10px 14px rgba(40,25,10,.28)) drop-shadow(0 2px 3px rgba(0,0,0,.15))"><img src="file://{p}"></div>')

def quote(t, x, y, w, size=30, col='var(--ink)'):
    return ttl(t, x, y, w, size, col, it=True)

def ov(prefix, title, bl, br, body, **kw):
    OV[prefix] = sp(title, bl, br, body, **kw)

