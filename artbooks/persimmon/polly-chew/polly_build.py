"""Polly & Mr. Chew, round 2 — art big, easter eggs as cut-out details (never on top of the art),
palette chips, tape, torn paper, handwritten notes; Mr. Chew as a postal story."""
import json, random
from PIL import Image

src = open('/tmp/claude-0/s/125358087111/mock/build.py').read()
exec(src[:src.index('spreads = []')])          # CSS, P(), arrow(), NOISE, PREP
OUT = '/tmp/claude-0/s/125358087111/mock2/'
SITE = '/home/user/website/site/images/'
random.seed(7)

CSS += """
.spread{overflow:hidden}
.gut{position:absolute;left:776px;top:0;width:80px;height:100%;z-index:45;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(0,0,0,.13) 50%,transparent)}
.art{position:absolute;z-index:10}
.art img{display:block;width:100%;height:100%;object-fit:cover}
.story{font-family:Fraunces;font-size:18px;line-height:1.5}
.story p+p{margin-top:.7em}
.no{font-family:Fraunces;font-style:italic;color:var(--mute)}
.tile{position:absolute;z-index:22;background:#fff;padding:7px;box-shadow:0 6px 14px rgba(40,25,10,.28)}
.tile img{display:block;width:100%;height:100%;object-fit:cover}
.tile .cap{position:absolute;left:-6px;right:-6px;top:100%;margin-top:8px;font-family:Caveat;font-size:21px;line-height:1.02;color:var(--red);text-align:center}
.chips{position:absolute;display:flex;gap:8px;z-index:22}
.chip{width:52px}
.chip i{display:block;height:52px;box-shadow:0 2px 4px rgba(0,0,0,.18)}
.chip b{display:block;font:400 8.5px Karla;letter-spacing:.06em;margin-top:5px;color:var(--mute)}
.slip{position:absolute;z-index:24;background:#F7F0DF url("NOISE");padding:20px 24px;box-shadow:0 8px 18px rgba(40,25,10,.22);font-family:Karla}
.slip .row{display:flex;gap:10px;border-bottom:1px dashed #b9ab92;padding:7px 0 5px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8A7D70}
.slip .row span{font-family:Caveat;font-size:24px;letter-spacing:0;text-transform:none;color:#2A231E;line-height:.9}
.env{position:absolute;z-index:22;background:#F7F2E6;box-shadow:0 10px 22px rgba(40,25,10,.22);
  border:12px solid transparent;border-image:repeating-linear-gradient(-45deg,#B8322B 0 14px,#F7F2E6 14px 24px,#2F4F8C 24px 38px,#F7F2E6 38px 48px) 12}
.bignum{position:absolute;font-family:Fraunces;font-weight:400;line-height:.8;z-index:3}
.papel{position:absolute;display:flex;z-index:20}
.papel i{width:58px;height:62px;clip-path:polygon(0 0,100% 0,100% 72%,50% 100%,0 72%);margin-right:6px;opacity:.92}
""".replace('NOISE', NOISE)

def ratio(path):
    w, h = Image.open(path).size
    return w / h
def B(n): return SITE + 'bird/' + n + '.jpg'
def C(n): return SITE + 'snail/' + n + '.jpg'
def PR(n): return PREP + n + ('' if '.' in n else '.jpg')

def palette(path, k=5):
    im = Image.open(path).convert('RGB'); im.thumbnail((200, 200))
    q = im.quantize(colors=k + 3, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:3 * (k + 3)]
    counts = sorted(q.getcolors(), reverse=True)
    cols = []
    for cnt, idx in counts:
        c = tuple(pal[idx * 3: idx * 3 + 3])
        if all(sum(abs(a - b) for a, b in zip(c, d)) > 60 for d in cols):
            cols.append(c)
        if len(cols) == k: break
    return ['#%02X%02X%02X' % c for c in cols]

def chips(path, x, y, k=5, label=True):
    out = f'<div class="chips" style="left:{x}px;top:{y}px">'
    for h in [c for c in palette(path, k+1) if sum(int(c[i:i+2],16) for i in (1,3,5)) < 690][:k]:
        out += f'<div class="chip"><i style="background:{h}"></i>' + (f'<b>{h}</b>' if label else '') + '</div>'
    return out + '</div>'

def torn(n=26, amp=1.6):
    pts = []
    for side in range(4):
        for i in range(n):
            t = i / n * 100
            j = random.uniform(0, amp)
            pts.append([(t, j), (100 - j, t), (100 - t, 100 - j), (j, 100 - t)][side])
    return 'clip-path:polygon(' + ','.join(f'{a:.1f}% {b:.1f}%' for a, b in pts) + ')'

def art(path, x, y, w=None, h=None, extra=''):
    r = ratio(path)
    if w is None: w = h * r
    if h is None: h = w / r
    return f'<div class="art" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;height:{h:.0f}px;{extra}"><img src="file://{path}"></div>', w, h

def tile(img, cap, x, y, s=150, rot=0, tape=True, tear=False):
    t = (f'<div class="tape" style="left:{x+s/2-40:.0f}px;top:{y-14}px;width:80px;height:24px;transform:rotate({rot*-2+3}deg);z-index:23"></div>' if tape else '')
    st = torn() if tear else ''
    return (f'<div class="tile" style="left:{x}px;top:{y}px;width:{s}px;height:{s}px;transform:rotate({rot}deg);{st}"><img src="file://{PR(img)}">'
            + (f'<div class="cap">{cap}</div>' if cap and not tear else '') + '</div>' + t
            + (f'<div class="hand" style="position:absolute;left:{x-10}px;top:{y+s+10}px;width:{s+20}px;font-size:21px;text-align:center;z-index:23">{cap}</div>' if cap and tear else ''))

page = [12]
def folios(l, r):
    a = page[0]; page[0] += 2
    return (f'<div class="folio" style="left:40px;color:{l}">{a}</div><div class="folio" style="right:40px;color:{r}">{a+1}</div>')

def spread(title, bg_l, bg_r, body, fl='var(--mute)', fr='var(--mute)'):
    def bg(c): return f"background:{c} url(&quot;{NOISE}&quot;)"
    return (title, f'<div class="pg l" style="{bg(bg_l)}"></div><div class="pg r" style="{bg(bg_r)}"></div>{body}<div class="gut"></div>{folios(fl, fr)}')

def head(no, title, year, x, y, color='var(--ink)', w=420, size=40, kicker='pigeon polly'):
    return (f'<div class="small" style="position:absolute;left:{x}px;top:{y}px;z-index:20;color:{color};opacity:.7">{kicker} · no. {no} · {year}</div>'
            f'<h3 class="serif" style="position:absolute;left:{x}px;top:{y+22}px;width:{w}px;font-size:{size}px;line-height:1.02;z-index:20;color:{color}">{title}</h3>')

def txt(html, x, y, w, cls='story', style=''):
    return f'<div class="{cls}" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;z-index:20;{style}">{html}</div>'

def hand(t, x, y, w, size=28, rot=-2, color='var(--red)', align='left', caps=False):
    tt = 'text-transform:uppercase;letter-spacing:.06em;' if caps else ''
    return (f'<div class="hand" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;font-size:{size}px;{tt}'
            f'transform:rotate({rot}deg);color:{color};text-align:{align};z-index:25">{t}</div>')

def under(x, y, w, color='#A3322A', rot=-1):
    return (f'<svg style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:14px;z-index:25;transform:rotate({rot}deg)" viewBox="0 0 {w} 14">'
            f'<path d="M2 8 C {w*.3:.0f} 2, {w*.6:.0f} 12, {w-2} 5" fill="none" stroke="{color}" stroke-width="2.2" stroke-linecap="round"/></svg>')

S = []

# 1. 2019 diploma — kept from round 1 (Alina did not object)
a, w, h = art(B('2019-pigeon-polly-writing-diploma'), 1632 - 816 * 1.262, 0, h=816)
S.append(spread('1 · Полли 2019 — диплом (как было)', '#E9DFF0', '#E9DFF0', a +
  '<div class="small" style="position:absolute;left:62px;top:56px;z-index:20">chapter three · pigeon polly</div>'
  '<h2 class="serif it" style="position:absolute;left:54px;top:76px;font-size:116px;line-height:.85;color:#4A3566;z-index:20">Polly</h2>'
  + txt('writing her diploma · 2019', 60, 192, 400, 'serif', 'font-size:22px;color:#4A3566') +
  txt('<p>The very first Polly happened because of <i>Brooklyn Nine-Nine</i>. In one episode they were choosing a name for the police pigeon mascot — and my husband and I kept that joke going for far too long.</p>'
      '<p>I had just started drawing, and when you start, you try to draw everything that pops into your head. I was also writing my diploma. So one thing landed right on top of the other.</p>',
      60, 240, 520, 'story', 'font-size:16.5px') +
  '<div class="loupe" style="position:absolute;left:60px;top:560px;width:190px;height:190px;border-radius:50%;overflow:hidden;border:7px solid #fff;box-shadow:0 8px 22px rgba(30,20,40,.35);z-index:20"><img style="width:100%;height:100%;object-fit:cover" src="file://' + PR('polly1_screen') + '"></div>'
  '<div class="loupe" style="position:absolute;left:300px;top:590px;width:170px;height:170px;border-radius:50%;overflow:hidden;border:7px solid #fff;box-shadow:0 8px 22px rgba(30,20,40,.35);z-index:20"><img style="width:100%;height:100%;object-fit:cover" src="file://' + PR('polly1_chips') + '"></div>'
  + hand('a computer game, hiding in a minimised window', 60, 500, 220, 22, -3)
  + hand('Worm Chips — 100% potato', 300, 530, 220, 23, 3)
  + hand('+ New Year vibes, obviously', 300, 775, 260, 22, -1), fr='#fff'))

# 2. 2022 Summer lover — huge SUMMER, art over the gutter, palette, cut-out detail
n = B('2022-pigeon-polly-summer-lover')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('2 · Полли 2022 Summer lover — огромное SUMMER, палитра, вырезка-деталь, рукописный текст', '#F6E7C4', '#F6E7C4', a +
  '<div class="bignum serif it" style="left:50px;top:52px;font-size:104px;color:#F0B43C;opacity:.9">Summer</div>'
  + head(2, 'Summer lover', 2022, 62, 230, w=330)
  + txt('Polly’s idea of a perfect summer: a deck chair, a good book, a cold lemonade — and absolutely no plans.', 62, 340, 300, 'story', 'font-size:17px')
  + tile('d_summer_book', 'book + lemonade = summer', 110, 500, 170, -4)
  + hand('do not disturb', 62, 470, 200, 26, -6, caps=True)
  + chips(n, 62, 715, 5), fr='#fff'))

# 3. 2022 Small business — art left, "OPEN" sign, cone detail, menu-like text
n = B('2022-pigeon-polly-started-own-small-business')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 50
S.append(spread('3 · Полли 2022 Small business — арт слева, табличка OPEN, вырезка с мороженым, текст-меню', '#DDEBF2', '#DDEBF2', a +
  f'<div style="position:absolute;left:{x0+170}px;top:46px;z-index:24;transform:rotate(6deg);background:#B8322B;color:#fff;font:700 26px Karla;letter-spacing:.25em;padding:12px 18px 10px;border-radius:6px;box-shadow:0 6px 14px rgba(0,0,0,.25)">OPEN</div>'
  f'<svg style="position:absolute;left:{x0+190}px;top:0;width:120px;height:52px;z-index:23" viewBox="0 0 120 52"><path d="M10 0 L50 48 M110 0 L80 48" stroke="#555" stroke-width="2"/></svg>'
  + head(3, 'Started her own small business', 2022, x0, 140, w=1632 - x0 - 50, size=34)
  + txt('A tiny van, a giant ice cream on the roof and a coffee sign out front. Polly is officially the boss now.', x0, 260, 1632 - x0 - 60, 'story', 'font-size:17px')
  + tile('d_biz_cone', 'the roof is the menu', x0 + 40, 440, 200, 3)
  + hand('· coffee<br>· ice cream<br>· more coffee', x0 + 10, 690, 260, 26, -3), fl='#fff'))

# 4. 2022 Graphic designer — Pantone cards from the art
n = B('2022-pigeon-polly-graphic-designer')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
pal = palette(n, 4)
cards = ''.join(f'<div style="position:absolute;left:{62+(i%2)*130}px;top:{330+(i//2)*190}px;width:104px;height:150px;background:#fff;box-shadow:0 6px 14px rgba(0,0,0,.2);transform:rotate({[-5,3,-2,6][i]}deg);z-index:22">'
                f'<div style="height:104px;background:{c}"></div><div style="padding:7px 8px;font:700 9px Karla;letter-spacing:.08em">POLLY {2022+i}</div>'
                f'<div style="padding:0 8px;font:9px Karla;color:#777">{c}</div></div>' for i, c in enumerate(pal))
S.append(spread('4 · Полли 2022 Graphic designer — карточки цветов как Pantone из её же арта', '#ECE4D3', '#ECE4D3', a +
  head(4, 'Graphic designer', 2022, 62, 60, w=290)
  + txt('A pencil the size of a log, a fan of swatches, brushes in every pocket. Every graphic designer’s desk — just with more feathers.', 62, 172, 290, 'story', 'font-size:17px')
  + cards + hand('colours picked straight from the painting', 62, 712, 290, 24, -2), fr='#fff'))

# 5. 2022 Día de Muertos — papel picado, orange page
n = B('2022-pigeon-polly-celebrates-dia-de-muertos')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
cols = ['#B8322B', '#2F8C8C', '#E8A33A', '#7A3E8C', '#D9622B', '#2F4F8C', '#E05E8A']
papel = '<div class="papel" style="left:20px;top:0">' + ''.join(f'<i style="background:{cols[i%7]}"></i>' for i in range(10)) + '</div>'
S.append(spread('5 · Полли 2022 Día de Muertos — бумажные флажки папель-пикадо, оранжевая страница', '#E7A64A', '#E7A64A', a + papel +
  '<svg style="position:absolute;left:0;top:0;width:700px;height:20px;z-index:21" viewBox="0 0 700 20"><path d="M0 4 Q350 14 700 4" stroke="#5a3a1a" stroke-width="1.5" fill="none"/></svg>'
  + head(5, 'Celebrates Día de Muertos', 2022, 62, 130, '#3A1F3D', 360)
  + txt('A skeleton Polly, one candle and a whole page of marigold orange.<br><br>Día de Muertos is a holiday about remembering, but it looks like a party: sugar skulls, flowers, candles, colour everywhere. I love that mix. Polly wears her bones on the outside and still looks cheerful about it.', 62, 250, 330, 'story', 'color:#3A1F3D;font-size:17px')
  + hand('¡Feliz Día de Muertos!', 62, 620, 360, 40, -4, '#3A1F3D'), fl='#3A1F3D', fr='#3A1F3D'))

# 6. 2022 New Year in bed — art left, salad cut-out
n = B('2022-pigeon-polly-celebrates-new-year-first-time-in-the-bed')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 50
S.append(spread('6 · Полли 2022 Новый год в кровати — арт через корешок, вырезка с оливье', '#F3DCD2', '#F3DCD2', a +
  head(6, 'New Year, first time in bed', 2022, x0, 60, w=1632 - x0 - 50, size=34)
  + txt('New Year is one of my favourite holidays. Here Polly spends it in bed — because Polly can.', x0, 190, 1632 - x0 - 60, 'story')
  + tile('d_ny22_salad', '', x0 + 40, 420, 220, -3)
  + hand('and yes, that’s Olivier salad', x0 + 10, 690, 300, 30, -3) + under(x0 + 20, 735, 230), fl='#fff'))

# 7. 2023 Mars — kept (Alina: «неплохо»)
n = B('2023-pigeon-polly-thinking-about-relocation-to-mars')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('7 · Полли 2023 Марс (как было)', '#14131C', '#14131C', a +
  head(7, 'Thinking about relocation to Mars', 2023, 62, 70, '#EDE6F5', 380) +
  txt('Polly is thinking about moving. But with everything going on in the world, plus a mid-life crisis, Mars was the best option I could come up with.<br><br>I think I had just watched <i>The Martian</i>.',
      62, 250, 330, 'story', 'color:#EDE6F5;font-size:19px'), fl='#888'))

def eggs_spread(no, title, year, key, n, items, intro, bg, color='var(--ink)', side='right', capcol='var(--red)', extra='', mode='grid', H=700):
    """easter eggs as cut-outs with handwritten captions — never on top of the art.
    grid: art full height on one side, tiles in a 2-col grid in the free column.
    strip: art in a top corner, a big text block beside it, a film-strip of tiles along the bottom."""
    r = ratio(n); rots = [-4, 3, -2, 5, -3, 2, -5, 4]
    if mode == 'grid':
        h = H; w = h * r; ax = 1632 - w if side == 'right' else 0
        a, _, _ = art(n, ax, 816 - h, w=w, h=h)
        fx = 52 if side == 'right' else int(w) + 46; fw = int(1632 - w - 98)
        body = a + head(no, title, year, fx, 50, color, fw, 32) + txt(intro, fx, 150, fw, 'story', f'color:{color};font-size:15.5px')
        s = 122; cw = fw // 3; y0 = 330
        for k, cap in enumerate(items):
            x = fx + (k % 3) * cw + (cw - s) // 2; y = y0 + (k // 3) * 215
            body += tile(f'egg_{key}_{k+1}', '', x, y, s, rots[k]) + hand(cap, fx + (k % 3) * cw + 2, y + s + 12, cw - 6, 19, 0, capcol, 'center')
    else:
        h = 540; w = h * r; ax = 1632 - w if side == 'right' else 0
        a, _, _ = art(n, ax, 0, w=w, h=h)
        fx = 60 if side == 'right' else int(w) + 56; fw = int(1632 - w - 120)
        body = a + head(no, title, year, fx, 56, color, fw, 44) + txt(intro, fx, 190, fw, 'story', f'color:{color};font-size:18px')
        m = len(items); cell = (1632 - 80) / m; s = min(150, int(cell - 34))
        for k, cap in enumerate(items):
            x = int(40 + k * cell + (cell - s) / 2); y = 572 + (k % 2) * 8
            body += tile(f'egg_{key}_{k+1}', '', x, y, s, rots[k]) + hand(cap, int(40 + k * cell + 4), y + s + 12, int(cell - 8), 19, 0, capcol, 'center')
    fl = '#fff' if (side == 'left' or mode == 'strip') else 'var(--mute)'
    return spread(title, bg, bg, body + extra, fr='#fff' if side == 'right' and mode == 'grid' else 'var(--mute)', fl=fl)

S.append(eggs_spread(8, 'Celebrates New Year', 2023, 'ny23', B('2023-pigeon-polly-celebrates-new-year'),
  ['<i>The Rookie</i> — what I was watching', 'my vice: dirty dishes in the room (fine me)', 'plush octopus from IKEA', 'LEGO flowers', 'a photo of Mr. Chew', 'phone on silent. burnout.'],
  'Why not a second Polly-in-bed, right before New Year again? This time I hid more of my real life in the room. If you know me, you’ll find me everywhere here — from the TV show to the dishes I never take to the kitchen on time.', '#E6DDEE'))
S[-1] = ('8 · ' + 'Полли 2023 Новый год — пасхалки вырезками с подписями, ничего поверх арта', S[-1][1])

# 9. 2023 against war — big art, colour of the art, quiet
n = B('2023-pigeon-polly-against-war')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('9 · Полли 2023 против войны — арт большой, через корешок, страница в тон', '#2B2233', '#2B2233', a +
  f'<div class="small" style="position:absolute;left:62px;top:70px;color:#b9aec4;z-index:20">pigeon polly · no. 9 · 2023</div>'
  + txt('Against war', 62, 92, 400, 'serif', 'font-size:40px;color:#F0E6D8')
  + txt('Not every Polly is a joke.', 62, 200, 380, 'story', 'font-size:20px;color:#F0E6D8') + txt('Sometimes the news is so loud that you can’t draw anything funny. Polly wraps herself in a blanket, the radio is on, the bag is packed by the door. I didn’t want to explain it with words — the picture says enough.', 62, 250, 380, 'story', 'font-size:17px;color:#cfc4d8') + txt('This one is about the war escalating.', 62, 600, 380, 'serif', 'font-size:26px;line-height:1.25;color:#F0E6D8;font-style:italic'), fl='#777', fr='#ddd'))

# 10. 2024 bath — art wide (onto the left page), text left
n = B('2024-pigeon-polly-bath-relax')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('10 · Полли 2024 ванна — арт шире, заходит на левую страницу, текст слева', '#DCE8EC', '#DCE8EC', a +
  head(10, 'Bath relax', 2024, 52, 54, '#2E5A78', 340) +
  hand('I don’t even like baths. I’m a shower person.', 48, 160, 350, 46, -3, '#2E5A78') +
  txt('But I wanted to show the cliché version of rest. The sponge is real, though — I have that exact one. Polly is watching <i>Friends</i>, my favourite show, and drinking coffee (I have that mug too, by the way).',
      52, 400, 320, 'story', 'font-size:16px') + chips(n, 52, 690, 5, False), fr='#fff'))

S.append(eggs_spread(11, 'Romanticising coffee and trains', 2025, 'aut25', B('2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes'),
  ['pumpkin spice in the mug', 'lights I don’t paint — my signature', 'jelly: a nod to <i>The Office</i>', 'Worm Chips, of course', 'the orange blanket', 'sleep mask — my husband has one', 'the train. I love travelling.'],
  'I adore autumn and wanted to make something cosy: a train, a blanket, a hot drink and a window full of yellow trees. This is my favourite kind of day — going somewhere slowly, with snacks. Milka’s tail is in there somewhere too. Can you find it?', '#EAD7BE', side='left', mode='strip', extra=chips(B('2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes'), 1150, 400, 5) + hand('autumn, but make it a train ride', 1450, 330, 160, 26, -4)))
S[-1] = ('11 · Полли 2025 осень — пасхалки вырезками', S[-1][1])

S.append(eggs_spread(12, 'Celebrates New Year', 2025, 'ny25', B('2025-pigeon-polly-celebrates-new-year'),
  ['cola became Fanta', 'phone still on silent', 'Polly still only making salads', 'the snake — symbol of the year', '<i>Squid Game</i> just came out'],
  'Another New Year — the same room as in 2023. Two years passed, and honestly, not much changed: the phone is still on silent and Polly is still cooking only salads. Play spot the difference with the 2023 spread:', '#2F2B3A', '#F1E9DA', 'left', '#F2B880'))
S[-1] = ('12 · Полли 2025 Новый год — пасхалки вырезками, «та же комната»', S[-1][1])

S.append(eggs_spread(13, 'Polly, Sam, Milka & the Horse', 2026, 'ny26', B('2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year'),
  ['ribs', 'pancakes', 'fish', 'the cat', 'the seagull = my husband, haha', 'horse — year of the horse', 'McDonald’s <i>Friends</i> figure — I collected them all!', 'we’re watching ballet'],
  '2026 was full of surprises, so this New Year Polly isn’t alone anymore. The whole gang is here: Polly, Sam the seagull, Milka the cat and the Horse of the year. And the table is full — this is how I like holidays: lots of food, a show on, everyone together.', '#E3DCEB', side='right', mode='strip', extra=hand('lots of food, a show on,<br>everyone together', 60, 330, 520, 40, -3) + under(70, 440, 360) + chips(B('2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year'), 540, 390, 5)))
S[-1] = ('13 · Полли 2026 Новый год — 8 пасхалок вырезками (чайка — муж)', S[-1][1])

# 14. seven years later — just art + text
n = B('2026-pigeon-polly-seven-years-later')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('14 · Полли 2026 «Seven years later» — просто арт и текст слева', '#F0E4E0', '#F0E4E0', a +
  '<div class="bignum serif" style="left:40px;top:330px;font-size:420px;color:#E6D2CC">7</div>'
  + head(14, 'Seven years later', 2026, 60, 54, '#7A3B44', 480)
  + txt('In 2026 life spiralled me right back to applying to university. I got into a second master’s — but I couldn’t combine it with work, so I had to withdraw.<br><br>Seven years after the first Polly wrote her diploma, here she is again: diplomas on the wall, a university application on the screen, a bag of Worm Chips on the desk. Some things never change.', 60, 160, 480, 'story'), fr='#fff'))

# 15. keeps busy living — art left, one word big
n = B('2026-pigeon-polly-keeps-busy-living')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 50
S.append(spread('15 · Полли 2026 Keeps busy living — арт слева через корешок, крупное «Burnout.»', '#E4E8DE', '#E4E8DE', a +
  head(15, 'Keeps busy living', 2026, x0, 60, w=1632 - x0 - 50)
  + txt('I left remote work, and now my only rest is sitting on the toilet.<br><br>Phone in one hand, snack in the other, the laundry waiting. The bathroom is the only room where nobody needs anything from you — for five minutes.', x0, 160, 1632 - x0 - 60, 'story', 'font-size:18px')
  + hand('Burnout.', x0 - 10, 420, 400, 92, -6) + under(x0, 530, 300), fl='#fff'))

# 16. drones — kept
n = B('2026-pigeon-polly-and-rat-tuna-are-scared-of-last-news-about-drones-and-hantavirus')
a, w, h = art(n, 0, 0, h=816)
S.append(spread('16 · Полли 2026 дроны (как было)', '#EEE6D4', '#EEE6D4', a +
  head(16, 'Polly and Tuna the rat vs. the news', 2026, int(w) + 40, 70, w=1632 - int(w) - 70) +
  txt('All these wars, epidemics and drones scare me to death.', int(w) + 40, 250, 1632 - int(w) - 80, 'serif', 'font-size:30px;line-height:1.2') + txt('So I drew a whole comic about it. Breaking news, masks, a plan to escape to Mars — and in the end, Polly and Tuna just stop reading the news. Chips, coffee and each other. That’s enough.', int(w) + 40, 470, 1632 - int(w) - 80, 'story', 'font-size:16.5px'), fl='#fff'))

# 17. brush water — focus on the painting
n = B('2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('17 · Полли 2026 вода из-под кисти — фокус на рисунке, арт большой, фраза меньше', '#F5EFE3', '#F5EFE3', a +
  head(17, 'Accidentally drank the brush water', 2026, 60, 60, w=500, size=34) +
  hand('All artists do this…', 56, 250, 540, 54, -4) + hand('All of them.', 120, 340, 480, 64, -2, 'var(--ink)') + txt('Coffee on the table, brush water in the glass. Both within reach, both murky, and one moment of being too focused to look. If you paint with watercolour, you know exactly how this one ends.', 60, 520, 300, 'story', 'font-size:17px'), fr='#fff'))

# 18. fired — line break fixed
n = B('2026-pigeon-polly-fired-changing-remote-work-to-office-job-after-6-years')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('18 · Полли 2026 уход с удалёнки (исправлен перенос)', '#F2EEE6', '#F2EEE6', a +
  head(18, 'Fired: remote work → office, after 6 years', 2026, 62, 54, w=430) +
  '<div class="serif" style="position:absolute;left:52px;top:250px;font-size:220px;line-height:.8;color:#E2D9C8;z-index:5">6</div>'
  + txt('This is me leaving remote work…<br>after 6 years.', 62, 470, 520, 'serif', 'font-size:28px;line-height:1.25') + txt('A box with a cactus, a mug and all my little things — and suddenly an office, a desk and a commute again. Polly looks shocked, and honestly, so was I.', 62, 600, 300, 'story', 'font-size:16.5px'), fr='#fff'))

# 19. fancy life — art left, commute times on the right
n = B('2026-pigeon-polly-fancy-life')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 50
S.append(spread('19 · Полли 2026 Fancy life — арт слева, справа «1,5 часа утром / вечером»', '#DCDCD6', '#DCDCD6', a +
  head(19, 'Fancy life', 2026, x0, 60)
  + txt('And now every morning I spend about an hour and a half in the company of strange people. And the same again in the evening.', x0, 160, 1632 - x0 - 60, 'story')
  + '<div class="bignum serif" style="left:%dpx;top:440px;font-size:150px;color:#B9B9B0">1.5<span style="font-size:50px"> h</span></div>' % x0
  + hand('every morning', x0 + 10, 590, 200, 28, -3) + hand('+ every evening', x0 + 10, 630, 240, 28, -3), fl='#fff'))

# 20. Halloween — digital one is the hero, the watercolour one as a taped print
n = PR('polly_halloween')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 40
n2 = B('2026-pigeon-polly-is-hiding-something')
a2, w2, h2 = art(n2, x0 + 10, 430, w=1632 - x0 - 60, extra='border:9px solid #fff;box-shadow:0 10px 22px rgba(0,0,0,.4);transform:rotate(3deg);z-index:22')
S.append(spread('20 · Полли 2026 Хеллоуин — цифровой главный на весь разворот, акварельный — отпечатком на скотче', '#1E1824', '#1E1824', a + a2 +
  f'<div class="tape" style="left:{x0+120}px;top:418px;transform:rotate(-4deg);z-index:24"></div>'
  + head('20 & 21', 'Ready for Halloween', 2026, x0, 50, '#F2A65A', 1632 - x0 - 50, 34)
  + txt('Two Halloween pieces, because I love Halloween. The bath one turned out great — there’s even a <i>Supernatural</i> poster on the wall. I adore that show.', x0, 160, 1632 - x0 - 60, 'story', 'color:#EDE4F2;font-size:16px')
  + hand('no. 21 — Polly is hiding something', x0, 380, 330, 23, -2, '#F2A65A'), fl='#fff', fr='#777'))

# 21. November — original, fog page
n = PR('polly_november')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
S.append(spread('21 · Полли 2026 ноябрь — оригинал, арт через корешок, туманная страница, белые листья', '#CDD0D0', '#CDD0D0', a +
  head(22, 'Polly takes over', 2026, 52, 54, '#3D4344', 400)
  + txt('<p>November is a horrible month for me. Everything is grey. Fog. No sun. And no snow either.</p><p>So Polly repaints the last few leaves white — to fake a bit of winter mood.</p>',
        52, 170, 380, 'story', 'color:#3D4344;font-size:18px')
  + hand('a can of SNOW. if only.', 52, 560, 300, 30, -4, '#3D4344') + chips(n, 52, 680, 5, False), fr='#fff'))

# ================================================================ MR. CHEW — a postal story
def postmark(x, y, txtp, yr, rot=-12, size=150, col='#3B3A55', z=25):
    return (f'<svg style="position:absolute;left:{x}px;top:{y}px;width:{size*2}px;height:{size}px;transform:rotate({rot}deg);z-index:{z};opacity:.72" viewBox="0 0 300 150">'
            f'<defs><path id="pm{x}{y}" d="M75 75 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0"/></defs>'
            f'<circle cx="75" cy="75" r="62" fill="none" stroke="{col}" stroke-width="3"/><circle cx="75" cy="75" r="40" fill="none" stroke="{col}" stroke-width="2"/>'
            f'<text font-family="Karla" font-size="13" letter-spacing="3" fill="{col}"><textPath href="#pm{x}{y}">{txtp}</textPath></text>'
            f'<text x="75" y="82" text-anchor="middle" font-family="Fraunces" font-size="22" fill="{col}">{yr}</text>'
            + ''.join(f'<path d="M145 {48+i*14} q15 -8 30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="{col}" stroke-width="3"/>' for i in range(4)) + '</svg>')

def stamp(img, x, y, w, h, yr, rot=4):
    return (f'<div class="stamp" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({rot}deg);z-index:26">'
            f'<img src="file://{img}"><span class="val">{yr}</span></div>')

def slip(x, y, no, title, yr, status, rot=-2, w=330):
    return (f'<div class="slip" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({rot}deg)">'
            f'<div style="font:700 11px Karla;letter-spacing:.3em;color:#B8322B;margin-bottom:6px">SNAIL MAIL · DELIVERY NOTE</div>'
            f'<div class="row">parcel<span>no. {no}</span></div><div class="row">contents<span>{title}</span></div>'
            f'<div class="row">posted<span>{yr}</span></div><div class="row">status<span>{status}</span></div></div>')

def white_bg(path):
    im = Image.open(path).convert('L'); w, h = im.size
    return min(im.getpixel(p) for p in [(3, 3), (w-4, 3), (3, h-4), (w-4, h-4)]) > 232

# ---- two Polly arts sent later: postcrossing (2020) and the supermarket
def kick(t, x, y, col='var(--mute)'):
    return f'<div class="small" style="position:absolute;left:{x}px;top:{y}px;z-index:20;color:{col}">{t}</div>'

n = PR('polly_postcrossing')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
cw = int(1632 - w - 110)
pc = (f'<div style="position:absolute;left:70px;top:520px;width:{cw}px;height:200px;z-index:22;background:#FBF6EA url(&quot;{NOISE}&quot;);'
      'box-shadow:0 8px 18px rgba(40,25,10,.22);transform:rotate(-3deg)">'
      f'<div style="position:absolute;left:{cw//2}px;top:18px;bottom:18px;border-left:1px solid #c9bba2"></div>'
      + ''.join(f'<div style="position:absolute;left:{cw//2+16}px;right:20px;top:{96+i*30}px;border-bottom:1px solid #c9bba2"></div>' for i in range(3))
      + f'<div class="hand" style="position:absolute;left:18px;top:22px;width:{cw//2-30}px;font-size:22px;line-height:1.1;color:#2A231E">Hello from Riga!<br>Hope this one finds you.<br>— Polly</div>'
      '<div style="position:absolute;right:18px;top:16px;width:58px;height:70px;border:2px dashed #B8322B;font:9px Karla;color:#B8322B;display:flex;align-items:center;justify-content:center;text-align:center">STAMP</div></div>')
S.insert(1, spread('1b · Полли январь 2022 Postcrossing — арт справа через корешок, открытка-обратная сторона, штемпель', '#DCE6EE', '#DCE6EE', a
  + kick('pigeon polly · january 2022', 70, 64)
  + txt('<h2 class="serif" style="font-size:52px;line-height:.95">Postcrossing</h2>', 66, 90, cw)
  + txt('<p>Postcrossing is a project where you send postcards to strangers all over the world — and get postcards back from someone else, somewhere else.</p>'
        '<p>Here Polly is at her desk with a monocle, a cup of tea and a world map full of red pins, writing the next card. Glue, scissors, stamps, a little mess — the usual.</p>', 70, 200, cw, 'story', 'font-size:17px')
  + pc + postmark(cw - 140, 690, 'POSTCROSSING · RIGA ·', '2022', -10, 110), fr='#fff'))

n = PR('polly_supermarket')
a, w, h = art(n, 0, 0, h=816)
x0 = int(w) + 50; cw = 1632 - x0 - 50
items = [('MŪ milk', '4.00'), ('S', '8.00'), ('fish', '7.00'), ('sunflower oil', '20.00'), ('baguette', '?')]
rows = ''.join(f'<div style="display:flex;justify-content:space-between;padding:3px 0">{a_}<span>{b_}</span></div>' for a_, b_ in items)
rc = (f'<div style="position:absolute;left:{x0+10}px;top:370px;width:{cw-30}px;z-index:22;background:#FBFAF6;padding:22px 22px 30px;'
      'font:14px/1.4 \'Courier New\',monospace;color:#2A231E;box-shadow:0 8px 18px rgba(40,25,10,.2);transform:rotate(2deg);'
      'clip-path:polygon(0 0,100% 0,100% 96%,92% 100%,84% 96%,76% 100%,68% 96%,60% 100%,52% 96%,44% 100%,36% 96%,28% 100%,20% 96%,12% 100%,4% 96%,0 100%)">'
      '<div style="text-align:center;font-weight:700;letter-spacing:.2em">POLLY MARKET</div><div style="text-align:center;font-size:11px;margin-bottom:10px">thank you, come again</div>'
      + '<div style="border-top:1px dashed #999;padding-top:8px">' + rows + '</div>'
      '<div style="border-top:1px dashed #999;margin-top:8px;padding-top:8px;display:flex;justify-content:space-between;font-weight:700">TOTAL<span>too much</span></div></div>')
sup = spread('1c · Полли апрель 2022 — Супермаркет: арт слева через корешок, справа чек с ценами с картинки', '#F1E6D6', '#F1E6D6', a
  + kick('pigeon polly · april 2022', x0, 64)
  + txt('<h2 class="serif" style="font-size:40px;line-height:1">Just groceries</h2>', x0, 88, cw)
  + txt('<p>Headphones on, backpack on, a baguette in the basket — and then the price tags. Four euros for milk. Twenty for sunflower oil.</p><p>Polly counts the coins in her wing. The face says everything.</p>', x0, 150, cw, 'story', 'font-size:16px')
  + rc + hand('the face says everything', x0, 690, cw, 26, -3), fl='#fff')
S.insert(2, sup)

n = PR('polly_fan')
a, w, h = art(n, 1632 - 816 * ratio(n), 0, h=816)
cw = int(1632 - w - 110)
waves = ''.join(f'<path d="M0 {20+i*26} q20 -12 40 0 t40 0 t40 0 t40 0" fill="none" stroke="#C8462E" stroke-width="3" opacity=".55"/>' for i in range(3))
thermo = ('<svg style="position:absolute;left:%dpx;top:300px;width:70px;height:330px;z-index:20" viewBox="0 0 70 330">'
          '<rect x="22" y="6" width="26" height="270" rx="13" fill="#FBF3E4" stroke="#2A231E" stroke-width="3"/>'
          '<rect x="29" y="40" width="12" height="240" fill="#C8462E"/><circle cx="35" cy="292" r="30" fill="#C8462E" stroke="#2A231E" stroke-width="3"/>'
          + ''.join('<line x1="48" y1="%d" x2="58" y2="%d" stroke="#2A231E" stroke-width="2"/>' % (30+i*30, 30+i*30) for i in range(8)) + '</svg>') % (cw - 30)
fan = spread('2b · Полли август 2022 — жара: арт справа, огромное «hot.», градусник', '#F3D9A6', '#F3D9A6', a
  + kick('pigeon polly · august 2022', 66, 64)
  + '<div class="bignum serif it" style="left:52px;top:96px;font-size:150px;color:#C8462E">hot.</div>'
  + f'<svg style="position:absolute;left:270px;top:110px;width:160px;height:90px;z-index:20" viewBox="0 0 160 90">{waves}</svg>'
  + txt('<p>August 2022. Too hot to move, too hot to draw, too hot to pick up the bottles from the floor.</p><p>The fan works at full power and changes nothing. Polly has simply melted into the sofa. And look at the wall — the same world map from the postcrossing picture.</p>',
        66, 300, cw - 120, 'story', 'font-size:17px')
  + thermo + hand('melted.', 66, 690, 240, 40, -4) + under(70, 742, 150), fr='#fff')
S.insert(next(i for i, (t, _) in enumerate(S) if t.startswith('2 ·')) + 1, fan)

# opener
n = C('2023-mr-chew-australian-postal-snail-introduction')
a, w, h = art(n, 560, 90, w=1040, extra='mix-blend-mode:multiply')
S.append(spread('22 · Мистер Чу — открывающий: история, письмо-конверт, штемпель', '#EADFC8', '#EADFC8', a +
  '<div class="airmail" style="top:0;z-index:30"></div><div class="airmail" style="bottom:0;z-index:30"></div>'
  '<div class="small" style="position:absolute;left:62px;top:60px;z-index:20">chapter four · the postal snail</div>'
  '<h2 class="serif" style="position:absolute;left:58px;top:84px;font-size:96px;line-height:.9;z-index:20">Mr.<br><span class="it">Chew</span></h2>'
  + txt('<p>A friend of mine moved to Australia and told me that snails had chewed the letters in her mailbox.</p><p>That’s how Mr. Chew was born — a postal snail. (Chew — as in, <i>to chew</i>.)</p>',
        62, 320, 470, 'story', 'font-size:20px')
  + postmark(60, 610, 'RIGA · AUSTRALIA · RIGA ·', '2023', -8)
  + hand('chewed letters → a whole character', 1230, 640, 330, 26, -3), fl='#888'))

chew = [
 ('2023-mr-chew-be-careful-on-the-road', 'Be careful on the road', 2023,
  'The first rule of snail mail: look both ways. Then look again. At his speed, crossing a road is a whole afternoon, so Mr. Chew takes safety very seriously.',
  ['look left', 'look right', 'wait for spring']),
 ('2023-mr-chew-be-careful-on-the-road-ii', 'Be careful on the road II', 2023,
  'Part two, because one warning is never enough. The road is still dangerous, the parcel is still late, and Mr. Chew is still completely calm about it.',
  ['still careful', 'still slow', 'still delivering']),
 ('2023-mr-chew-booklyne-nine-nine-edition', 'Brooklyn Nine-Nine edition', 2023,
  'Nine-Nine! A crime scene, a top secret file and a donut. Every good detective knows the case gets solved faster with sugar. Mr. Chew is on duty.',
  ['a top secret file', 'police tape', 'a pink donut', 'coffee, of course']),
 ('2023-mr-chew-delivery', 'Delivery', 2023,
  'When the parcel is heavier than you, you call for help. Four purple butterflies, a lot of rope and one very confident snail. Express delivery, snail style.',
  ['four butterflies', 'a lot of rope', 'one brave snail']),
 ('2023-mr-chew-halloween-edition', 'Halloween edition', 2023,
  'His first Halloween: a pumpkin almost as big as his shell, a spider web and a candy apple on a stick. Trick or treat, but mostly treat.',
  ['a jack-o’-lantern', 'a spider', 'a candy apple']),
 ('2023-mr-chew-lgbtq-edition', 'LGBTQ+ edition', 2023,
  'A rainbow shell, heart-shaped glasses and a spotlight. Some letters are about love, and those should be delivered loudly, on stage, with a microphone.',
  ['heart glasses', 'a rainbow shell', 'a peace tie']),
 ('2023-mr-chew-take-away-coffee', 'Take-away coffee', 2023,
  'Fairy lights on the shell, coffee to go and a Poirot novel in the mail bag. Even a postal snail deserves a cosy break between deliveries.',
  ['fairy lights', 'a Poirot book', 'coffee to go']),
 ('2023-mr-chew-coffee-passion', 'Coffee passion', 2023,
  'More passion. More energy. More coffee. Mr. Chew doesn’t drink a cup — he wears the whole coffee pot, belted on, just in case.',
  ['a coffee pot', 'a leather belt', 'zero chill']),
 ('2024-mr-chew-celebrates-new-year', 'Celebrates New Year', 2024,
  'A Santa hat, a sack full of presents and a snowman friend. Jo-ho-ho! The garland is unplugged, because snails are responsible with electricity.',
  ['a snowman', 'a sack of gifts', 'an unplugged garland']),
 ('2024-mr-chew-celebrates-valentines-day', 'Celebrates Valentine’s Day', 2024,
  'Covered in lipstick kisses and wrapped in a garland of hearts. Snail mail is the most romantic mail: it takes forever, so you know it’s serious.',
  ['lipstick kisses', 'a garland of hearts', 'heart antennae']),
 ('2024-mr-chew-gardening-edition', 'Gardening edition', 2024,
  'Spring delivery: pots, cacti, a watering can and one plant that looks back at you. Mr. Chew is a gardener now. The lettuce is not safe.',
  ['a watering can', 'cacti', 'a plant with a face']),
 ('2024-mr-chew-steamphunk-edition', 'Steampunk edition', 2024,
  'A brass shell with a pressure gauge, pipes and green steam. Faster delivery through engineering — or at least that was the plan.',
  ['a pressure gauge', 'gears', 'green steam']),
 ('2024-mr-chew-rainbow-candy-edition', 'Rainbow Candy edition', 2024,
  'Unicorn mode: a rainbow tail, a golden horn, stars on the shell and a lollipop. Pure sugar rush in watercolour.',
  ['a unicorn horn', 'a rainbow tail', 'a lollipop']),
 ('2024-mr-chew-dnd-edition', 'D&amp;D edition', 2024,
  'Mr. Chew the wizard: a bubbling cauldron, a potion and a twenty-sided die. He rolled for delivery. Natural twenty.',
  ['a cauldron', 'a d20', 'a potion bottle']),
 ('2024-halloween-edition', 'Halloween edition', 2024,
  'Second Halloween, darker sky. A pumpkin full of green apples and a witch hat that has seen things. Spooky, but polite.',
  ['a witch hat', 'apple bobbing', 'a candy apple']),
 ('2025-mr-chew-opened-pumpkin-spice-latte-season', 'Opened Pumpkin Spice Latte season', 2025,
  'The most important date of autumn: pumpkin spice latte season is officially open. Scarf on, cake ready, whipped cream on top.',
  ['a cosy scarf', 'a slice of cake', 'a PSL with cream']),
 ('2025-mr-chew-travel-edition-can-you-find-polly', 'Travel edition — can you find Polly?', 2025,
  'Camera, compass, a suitcase full of stickers and a cactus on top. Mr. Chew is travelling — and Polly is hiding somewhere in this picture. Look closely.',
  ['a camera', 'a compass', 'Polly (somewhere)']),
 ('2025-sometimes-mr-chew-wants-to-be-retired', 'Sometimes Mr. Chew wants to retire', 2025,
  'Some days even the most dedicated postal snail wants a blanket, a cane, tea, knitting and a basket of apples. Relatable. Deeply relatable.',
  ['a blanket', 'knitting', 'tea', 'a crossword']),
]
CBG = ['#F3EFE6', '#EEF0EC', '#F4ECE6', '#EDEDF0', '#F2EEDF', '#EFEAE4']

def hard(path):
    """darkest saturated-ish colour of the art"""
    pal = palette(path, 6)
    def lum(h): return sum(int(h[i:i+2], 16) for i in (1, 3, 5))
    return sorted(pal, key=lum)[1]
def vivid(path):
    pal = palette(path, 6)
    def sat(h):
        r, g, b = (int(h[i:i+2], 16) for i in (1, 3, 5))
        return (max(r, g, b) - min(r, g, b)) - abs(sum((r, g, b)) / 3 - 120) * .3
    return max(pal, key=sat)

def tornL():
    pts = [(0 + random.uniform(0, 4.5), 100 - i * 100 / 40) for i in range(41)]
    return 'clip-path:polygon(100% 0,100% 100%,' + ','.join(f'{a:.1f}% {b:.1f}%' for a, b in pts) + ')'

ART_L = 'left'
for k, (nm, t, yr, para, spot) in enumerate(chew):
    n = C(nm); no = k + 2; bg = CBG[k % len(CBG)]; L = k % 6; wb = white_bg(n)
    mb = 'mix-blend-mode:multiply' if wb else ''
    pm = lambda x, y, r=-8: postmark(x, y, 'MR CHEW · POST ·', yr, r, 110)
    W = 816 * ratio(n)
    if L == 0:   # editorial: art bleeds left, clean panel with a huge number
        a, w, h = art(n, 0, 0, h=816, extra=mb)
        x0 = int(w) + 46; cw = 1632 - x0 - 48
        body = (a + f'<div class="small" style="position:absolute;left:{x0}px;top:70px;z-index:20">mr. chew</div>'
            f'<div style="position:absolute;left:{x0-4}px;top:96px;z-index:20;font:800 150px/0.85 Karla;letter-spacing:-.04em;color:#2A231E">'
            f'<span style="font-size:30px;font-weight:700;letter-spacing:0">No.</span>{no:02d}</div>'
            + txt(f'<h3 class="serif" style="font-size:30px;line-height:1.05">{t}</h3><div class="small" style="margin:8px 0 18px">{yr}</div><p>{para}</p>', x0, 260, cw, 'story', 'font-size:17px')
            + pm(x0 - 10, 640))
        fl, fr = ('#fff' if not wb else 'var(--mute)'), 'var(--mute)'
    elif L == 1:  # museum guide: number + question + speech box left, art top of right page
        col = vivid(n)
        a, w, h = art(n, 0, 0, w=700, extra=mb)
        a = a.replace('left:0px;top:0px', f'left:{1632-60-700}px;top:64px')
        bl = ''.join(f'<li>{s}</li>' for s in spot)
        body = (a + f'<div class="serif" style="position:absolute;left:70px;top:64px;z-index:20;font-size:150px;line-height:.85;color:{col}">No.{no}</div>'
            f'<h3 class="serif" style="position:absolute;left:74px;top:210px;width:600px;z-index:20;font-size:38px;color:{col}">{t}</h3>'
            f'<div class="serif it" style="position:absolute;left:74px;top:270px;z-index:20;font-size:24px;color:{col}">— what’s in the parcel?</div>'
            + txt(f'<p>{para}</p>', 74, 335, 600, 'story', 'font-size:21px')
            + f'<div style="position:absolute;left:74px;top:560px;width:380px;z-index:20;border:2px solid {col};border-radius:16px;padding:30px 28px 20px;font:18px/1.6 Karla;color:#2A231E">'
              f'<div style="position:absolute;top:-15px;left:24px;background:{bg};padding:0 10px;font:italic 22px Fraunces;color:{col}">I spotted</div>'
              f'<ul style="padding-left:18px">{bl}</ul></div>'
            + f'<div class="small" style="position:absolute;left:{1632-60-700}px;top:{64+h+14:.0f}px;z-index:20">Mr. Chew no. {no} · {t} · {yr}</div>'
            + pm(1632 - 60 - 230, 64 + h + 70, 6))
        fl = fr = 'var(--mute)'
    elif L == 2:  # torn edge, vertical title
        a, w, h = art(n, 1632 - W + 10, 0, h=816, extra=tornL() + (';' + mb if mb else ''))
        body = (a + f'<div style="position:absolute;left:{1632-W-70:.0f}px;top:60px;z-index:20;writing-mode:vertical-rl;font:700 30px Karla;letter-spacing:.32em;text-transform:uppercase;color:#2A231E;height:700px">{t}</div>'
            + f'<div class="small" style="position:absolute;left:56px;top:70px;z-index:20">mr. chew · no. {no} · {yr}</div>'
            + txt(f'<p>{para}</p>', 56, 420, 1632 - W - 170, 'story', 'font-size:16.5px')
            + hand(spot[-1] + '!', 56, 330, 280, 30, -4))
        fl, fr = 'var(--mute)', ('#fff' if not wb else 'var(--mute)')
    elif L == 3:  # colour block from the art's own palette
        col = hard(n)
        a, w, h = art(n, 0, 0, h=816, extra=mb)
        x0 = int(w)
        body = (a + f'<div style="position:absolute;left:{x0}px;top:0;width:{1632-x0}px;height:816px;background:{col};z-index:5"></div>'
            + f'<div class="small" style="position:absolute;left:{x0+44}px;top:70px;z-index:20;color:#fff;opacity:.75">mr. chew · no. {no} · {yr}</div>'
            + f'<h3 class="serif it" style="position:absolute;left:{x0+44}px;top:110px;width:{1632-x0-90}px;z-index:20;font-size:40px;line-height:1.05;color:#fff">{t}</h3>'
            + txt(f'<p>{para}</p>', x0 + 44, 300, 1632 - x0 - 90, 'story', 'font-size:17px;color:#fff')
            + postmark(x0 + 30, 650, 'MR CHEW · POST ·', yr, -6, 110, '#fff'))
        fl, fr = ('#fff' if not wb else 'var(--mute)'), '#fff'
    elif L == 4:  # handwritten letter on airmail paper
        a, w, h = art(n, 1632 - W, 0, h=816, extra=mb)
        cw = int(1632 - W - 90)
        body = (a + f'<div class="env" style="left:44px;top:90px;width:{cw}px;height:560px;transform:rotate(-2deg)"></div>'
            + stamp(n, 44 + cw - 120, 110, 96, 72, yr, 5)
            + f'<div class="small" style="position:absolute;left:84px;top:130px;z-index:24;transform:rotate(-2deg)">airmail · no. {no}</div>'
            + hand(f'Dear everyone,<br><br>{para}<br><br>Yours slowly,<br>Mr. Chew', 80, 190, cw - 70, 24, -2, '#2A231E')
            + pm(60, 640, -10))
        fl, fr = 'var(--mute)', ('#fff' if not wb else 'var(--mute)')
    else:         # concept board: palette + "spotted" notes
        a, w, h = art(n, 0, 0, h=816, extra=mb)
        x0 = int(w) + 44; cw = 1632 - x0 - 44
        notes = ''.join(hand('→ ' + s, x0, 380 + i * 46, cw, 27, -2 + i % 2 * 2) for i, s in enumerate(spot))
        body = (a + f'<div class="small" style="position:absolute;left:{x0}px;top:66px;z-index:20">mr. chew · no. {no} · {yr}</div>'
            + txt(f'<h3 class="serif" style="font-size:30px;line-height:1.05">{t}</h3><p style="margin-top:14px">{para}</p>', x0, 96, cw, 'story', 'font-size:16px')
            + hand('spotted:', x0, 336, 200, 30, -3, '#2A231E') + notes
            + chips(n, x0, 650, 5, False))
        fl, fr = ('#fff' if not wb else 'var(--mute)'), 'var(--mute)'
    S.append(spread(f'{23+k} · Мистер Чу №{no} — {t}', bg, bg, body, fl=fl, fr=fr))

html = f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>'
for i, (t, s) in enumerate(S, 1):
    html += f'<div class="spread" id="s{i}" data-title="{t}">{s}</div>'
open(OUT + 'mock.html', 'w').write(html)
json.dump([t for t, _ in S], open(OUT + 'titles.json', 'w'), ensure_ascii=False)
print(len(S), 'spreads; last page', page[0] - 1)
