"""Full book draft: 'I Cried Over a Persimmon'. Reuses round-1 spreads (mock/build.py) and the Polly/Chew
spreads (mock2/polly2.py), adds the year chapters 2019-2026, then numbers pages and builds contents + index."""
import re, json
from PIL import Image

M = '/tmp/claude-0/s/125358087111/'
OUT = M + 'mock3/'

# ---- Polly & Chew spreads (round 2) ----
src = open(M + 'mock2/polly2.py').read()
src = src.replace("art(B('2019-pigeon-polly-writing-diploma'), 1632 - 816 * 1.262, 0, h=816)",
                  "art(PR('polly2019_hi'), 1632 - 816 * ratio(PR('polly2019_hi')), 0, h=816)")
src = src.replace('chapter three · pigeon polly', 'pigeon polly · since 2019')
src = src.replace('border-radius:50%;overflow:hidden;border:7px solid #fff;', 'overflow:hidden;')
src = src.replace("extra='border:9px solid #fff;box-shadow", "extra='box-shadow")
src = src.replace("""f'<div class="tape" style="left:{x0+120}px;top:418px;transform:rotate(-4deg);z-index:24"></div>'\n  + head('20 & 21'""", "head('20 & 21'")
src = src.replace('.tile{position:absolute;z-index:22;background:#fff;padding:7px;', '.tile{position:absolute;z-index:22;')
src = src.replace("hand('Worm Chips — 100% potato', 300, 530, 220, 23, 3)", "hand('Worm Chips — 100% potato', 290, 530, 180, 23, 3)")
src = src.replace("60, 240, 520, 'story', 'font-size:16.5px')", "60, 240, 420, 'story', 'font-size:16px')")
src = src.replace('chapter four · the postal snail', 'the postal snail · since 2023')
src = src.replace("""        s = 122; cw = fw // 3; y0 = 330
        for k, cap in enumerate(items):
            x = fx + (k % 3) * cw + (cw - s) // 2; y = y0 + (k // 3) * 215""", """        nc = 3 if fw >= 420 else 2
        s = 122 if nc == 3 else 96; cw = fw // nc; y0 = 330 if nc == 3 else 372; step = 215 if nc == 3 else 140
        if nc == 2: body = body.replace('font-size:15.5px', 'font-size:14px')
        for k, cap in enumerate(items):
            x = fx + (k % nc) * cw + (cw - s) // 2; y = y0 + (k // nc) * step""")
src = src.replace("+ hand(cap, fx + (k % 3) * cw + 2, y + s + 12, cw - 6, 19, 0, capcol, 'center')", "+ hand(cap, fx + (k % nc) * cw + 2, y + s + 8, cw - 6, 18, 0, capcol, 'center')")
src = src.replace("'#E6DDEE'))\nS[-1] = ('8 · '", "'#E6DDEE', H=816))\nS[-1] = ('8 · '")
src = src.replace("'#2F2B3A', '#F1E9DA', 'left', '#F2B880'))", "'#2F2B3A', '#F1E9DA', 'left', '#F2B880', H=816))")
src = src[:src.index("html = f'<!doctype")]
exec(src)
OUT = M + 'mock3/'
PS = S  # polly2 spreads

# ---- round-1 spreads ----
bsrc = open(M + 'mock/build.py').read()
ns = {}
exec(bsrc[:bsrc.index("html = f'<!doctype")], ns)
R = ns['spreads']

FOL = re.compile(r'<div class="folio"[^>]*>\d+</div>')
def folcols(h):
    l = re.search(r'class="folio" style="left:40px;color:([^"]*)"', h)
    r = re.search(r'class="folio" style="right:40px;color:([^"]*)"', h)
    return (l.group(1) if l else 'var(--mute)', r.group(1) if r else 'var(--mute)')

def item(t, h, new=False, **kw):
    fl, fr = folcols(h)
    d = dict(t=t, h=FOL.sub('', h), new=new, fl=kw.pop('fl', fl), fr=kw.pop('fr', fr))
    d.update(kw)
    return d

# ---------------- helpers for the new spreads ----------------
WARN = []
def pic(n, x, y, w=None, h=None, fr='flat', rot=0, extra='', cap='', z=10, pos='50% 50%'):
    p = n if n.startswith('/') else PR(n)
    pw, ph = Image.open(p).size; r = pw / ph
    if w is None: w = h * r
    if h is None: h = w / r
    dpi = 96 / max(w / pw, h / ph)
    if dpi < 225: WARN.append(f'{n}: {dpi:.0f} dpi at {w:.0f}x{h:.0f}')
    tr = f'transform:rotate({rot}deg);' if rot else ''
    img = f'<img src="file://{p}" style="object-position:{pos}">'
    if fr == 'flat':
        return f'<div class="art" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;height:{h:.0f}px;z-index:{z};{tr}{extra}">{img}</div>'
    pad, pb = (0, 0) if fr == 'photo' else (12, 46)
    c = f'<div class="cap" style="position:absolute;left:14px;right:14px;bottom:10px;font-family:Caveat;font-size:22px;color:var(--ink)">{cap}</div>' if fr == 'pola' else ''
    return (f'<div class="photo" style="left:{x-pad:.0f}px;top:{y-pad:.0f}px;width:{w+2*pad:.0f}px;height:{h+pad+pb:.0f}px;'
            f'padding:{pad}px {pad}px {pb}px;z-index:{z};{tr}{extra}">{img}{c}</div>')

exec(open(OUT + 'helpers3.py').read())

def sm(t, x, y, col='var(--mute)', w=None):
    ww = f'width:{w}px;' if w else 'white-space:nowrap;'
    return f'<div class="small" style="position:absolute;left:{x}px;top:{y}px;{ww}z-index:20;color:{col}">{t}</div>'

def ttl(t, x, y, w, size=44, col='var(--ink)', it=False):
    return (f'<div class="serif{" it" if it else ""}" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;font-size:{size}px;'
            f'line-height:1.02;z-index:20;color:{col}">{t}</div>')

def st(html, x, y, w, size=17, col='var(--ink)'):
    return txt(html, x, y, w, 'story', f'font-size:{size}px;color:{col}')

def sp(t, bl, br, body, fl='var(--mute)', fr='var(--mute)', **kw):
    def bg(c): return f"background:{c} url(&quot;{NOISE}&quot;)"
    h = f'<div class="pg l" style="{bg(bl)}"></div><div class="pg r" style="{bg(br)}"></div>{body}<div class="gut"></div>'
    return dict(t=t, h=h, new=True, fl=fl, fr=fr, **kw)

def opener(word, years, title, story, col='var(--ink)', sub='var(--mute)'):
    return (sm('part ' + word.lower(), 62, 58, sub)
            + f'<div class="serif" style="position:absolute;left:52px;top:78px;font-size:200px;line-height:.85;letter-spacing:-.02em;z-index:20;color:{col}">{word}</div>'
            + sm(years, 64, 270, sub) + ttl(title, 60, 300, 640, 64, col, True)
            + st(story, 64, 520, 560, 18, col))

def dashed(x, y, w, h, t):
    return (f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border:2px dashed #b3a58f;z-index:12"></div>'
            + hand(t, x + 30, y + h / 2 - 40, w - 60, 28, -3, 'var(--mute)', 'center'))

# ---------------- PART ONE · 2019 ----------------
Y19 = []
Y19.append(sp('Часть 1 · 2019 · открытие: яйцо (рамка — фото пришлёшь) и день 3', '#F2EBDD', '#F2EBDD',
  opener('ONE', '2019', 'It started<br>with an egg',
    '<p>In July 2019 I decided to try drawing. No art school, no plan, and no talent anyone had noticed.</p>'
    '<p>I started where every tutorial tells you to start: spheres, cubes, shadows. And one egg.</p>')
  + pic('y19_egg', 880, 90, w=380, fr='photo', rot=-2)
  + hand('the first egg I ever drew · July 2019', 880, 515, 380, 28, -2, align='center')
  + pic('y19_day3', 1300, 100, w=280, fr='photo', rot=1.5)
  + hand('day 3. spheres.<br>so many spheres.', 920, 640, 340, 32, -3), part='ONE'))

Y19.append(sp('2019 · кубы и шары, подписи по-русски', '#EFE9DF', '#EFE9DF',
  pic('y19_cubes', 60, 40, h=736, fr='photo')
  + sm('july 2019 · day 6', 450, 70) + ttl('Hollow cubes', 450, 92, 300, 36)
  + st('<p>Day six: cubes with their insides showing. I had no idea why everybody draws cubes. I drew them anyway.</p>', 450, 160, 300, 16.5)
  + pic('y19_spheres', 880, 60, w=690, fr='photo')
  + sm('july 2019', 880, 440) + st('<p>Spheres, again: light, shadow, reflected light, cast shadow. The notes are in Russian — I was explaining it to myself, because nobody else wanted to listen.</p>', 880, 464, 360, 16.5)
  + pic('y19_pyramid', 1290, 470, w=290, fr='photo', rot=2.5)
  + hand('a pyramid of spheres, with every pencil I owned', 1270, 730, 330, 22, -1)))

Y19.append(sp('2019 · рисую на работе в обед + первая натура (в обрез)', '#E9E6DF', '#E9E6DF',
  pic('y19_work', 60, 60, w=690, fr='photo')
  + sm('23 july 2019', 60, 440) + ttl('Drawing at work, on my lunch break', 60, 462, 520, 34)
  + st('<p>A sketchbook next to the keyboard and a sphere next to the sketchbook. Lunch breaks turned into drawing breaks — and they still are.</p>', 60, 560, 470, 16.5)
  + sm('16 september 2019', 560, 600) + hand('my first drawing from life →', 560, 625, 200, 30, -3)
  + pic('y19_life', 816, 0, 816, 816), fr='#fff'))

# ---------------- PART TWO · 2020 ----------------
Y20a, Y20b = [], []
Y20a.append(sp('Часть 2 · 2020 · открытие: цвет хурмы, кои в обрез, подпись про слёзы', '#C9572C', '#C9572C',
  opener('TWO', '2020', 'I cried over<br>a persimmon',
    '<p>Before this I painted with watercolour, cried because I hated how it looked, and said: never again.</p>'
    '<p>Who knew it would become my favourite medium.</p>', '#FBEFE3', '#F4CDB4')
  + sm('24 may 2020 · one of my first watercolours →', 64, 740, '#F4CDB4')
  + pic('y20_koi', 816, 0, 816, 816), fl='#F4CDB4', fr='#fff', part='TWO'))

Y20a.append(sp('2020 · пробую масло (апрель): космонавт и Йода на тёмной стене; сирень', '#EDE5D8', '#2F2A27',
  sm('april 2020 · oil', 62, 60) + ttl('Trying oil', 58, 84, 400, 70)
  + st('<p>In April 2020 I tried oil paints for the first time.</p><p>Baby Yoda (→) was bought by my husband’s friend — and with it she gave me a huge advance of confidence.</p>', 62, 190, 330, 17)
  + pic('y20_lilac', 440, 300, w=300, fr='photo', rot=-2)
  + hand('lilac, also April —<br>the month of trying everything', 62, 560, 330, 26, -2)
  + pic('y20_astronaut', 870, 130, h=500, fr='photo') + pic('y20_yoda', 1262, 130, h=500, fr='photo')
  + sm('april 2020 · oil on canvas board', 870, 680, '#bfb3a6'), fr='#bfb3a6'))

Y20a.append(sp('2020 · ещё масло: кресло с книгами, бутылка с апельсинами, селфи у мольберта', '#E7E0D3', '#E7E0D3',
  pic('y20_books', 60, 58, h=700, fr='photo')
  + hand('an armchair and a pile of books · April 2020', 610, 560, 150, 24, -3)
  + pic('y20_bottle', 880, 60, h=520, fr='photo')
  + sm('may 2020', 880, 620) + st('<p>A blue bottle and two oranges. Oil was fun, but slow: you wait for days until a layer dries.</p>', 880, 644, 380, 16.5)
  + pic('/home/user/website/artbooks/crooked-first/img/selfie_easel.jpg', 1300, 150, w=260, fr='pola', rot=3, cap='me, at the easel')))

PERSIMMON = 'persimmon'  # round-1 spread goes here

Y20a.append(sp('2020 · июньская серия: кот в духе Мухи в обрез, чёрный кот, натюрморт, варенье', '#F3EEE4', '#F3EEE4',
  pic('y20_mucha', 0, 0, 816, 816)
  + pic('y20_blackcat', 880, 60, w=400, fr='photo', rot=-1.5)
  + pic('y20_still', 1310, 90, w=270, fr='photo', rot=2)
  + pic('y20_jam', 1150, 450, w=420, fr='photo', rot=-1)
  + sm('2 — 24 june 2020', 880, 480) + st('<p>A series: a cat in the style of Mucha (←), a black cat, bottles, jam and cake.</p><p>Trying to understand where the water goes and where it doesn’t.</p>', 880, 504, 240, 16), fl='#fff'))

Y20a.append(sp('2020 · лето: импасто (июль), вино (июнь), Hollow Knight (август) в обрез', '#EAE3EF', '#EAE3EF',
  sm('june — august 2020', 62, 60) + ttl('Thick paint', 58, 84, 260, 44)
  + st('<p>Flowers in impasto, a bottle of wine, and Hollow Knight — games count as inspiration too.</p>', 62, 150, 250, 16.5)
  + pic('y20_wine', 70, 390, w=250, fr='photo', rot=-3)
  + pic('y20_impasto', 350, 70, w=400, extra=torn(), rot=1.5)
  + hand('so much paint you could touch it', 370, 540, 380, 28, -2)
  + pic('y20_hollow', 816, 0, 816, 816, pos='50% 40%'), fr='#fff'))

Y20b.append(sp('2020 · вставка «Материалы»: стол с пером и тушью в обрез + список', '#F2EBDD', '#F2EBDD',
  pic('y20_tools', 0, 0, 816, 816)
  + sm('insert · materials', 880, 70) + ttl('What’s on<br>my desk', 876, 94, 600, 60)
  + st('<p><b>Watercolour:</b> Mijello Mission Gold. The Schmincke box you’ll see in photos is just a retro case.</p>'
       '<p><b>Ink:</b> a dip pen and bottles of ink — from September 2020.</p>'
       '<p><b>Paper:</b> whatever pad is at hand. From March 2022 — sketchbooks.</p>'
       '<p><b>Time:</b> lunch breaks, phone calls, meetings, buses.</p>', 880, 270, 520, 17)
  + hand('← September 2020', 880, 650, 300, 30, -3), fl='#fff'))

Y20b.append(sp('2020 · первый Инктобер (13 октября): звезда и акула, белая бумага', '#FAF8F3', '#FAF8F3',
  pic('y20_star', 70, 80, w=640, extra='mix-blend-mode:multiply')
  + hand('13.10.2020', 520, 730, 200, 30, -3)
  + sm('october 2020', 880, 70) + ttl('My first Inktober', 876, 94, 400, 46)
  + st('<p>One ink drawing a day, all October. A star made of nothing but hatching — and a shark eating a cat, because it was October and anything goes.</p>', 880, 160, 320, 16.5)
  + pic('y20_shark', 1190, 270, w=390, extra='mix-blend-mode:multiply')
  + hand('poor cat.', 960, 600, 200, 34, -6)))

Y20b.append(sp('2020 · аптека ведьмы (29 ноября) в обрез + ёлка из художественных материалов (1 декабря)', '#2E2A2B', '#F0EDE4',
  pic('y20_witch', 0, 0, 816, 816)
  + pic('y20_tree', 1050, 60, w=500, fr='photo', rot=1.5)
  + sm('29 november · 1 december 2020', 880, 640)
  + st('<p>← A witch’s apothecary. → A Christmas tree made of art supplies: trying to understand watercolour.</p>', 880, 664, 640, 16.5)
  + hand('still trying.', 880, 585, 150, 34, -5), fl='#fff'))

Y20b.append(sp('2020 · первые персонажи (8 декабря): пчела верхом на жуке в обрез', '#F4EAD8', '#F4EAD8',
  sm('8 december 2020', 62, 60) + ttl('First characters', 58, 84, 420, 64)
  + st('<p>A bee riding a beetle. Up to this point I drew things. Now the things started to have opinions.</p>', 62, 240, 300, 17)
  + pic('y20_beetle', 400, 300, h=440, fr='photo', rot=2)
  + hand('13 December:<br>more beetles', 70, 560, 260, 30, -3)
  + pic('y20_bee', 816, 0, 816, 816), fr='#fff'))

Y20b.append(sp('2020 · первая открытка — шары «Laimīgo Jauno gadu» (декабрь) + жук-носорог (28 декабря)', '#E4ECF0', '#E4ECF0',
  '<div class="airmail" style="top:0;z-index:30"></div>'
  + pic('y20_baubles', 80, 90, h=560, fr='photo', rot=-2)
  + postmark(470, 60, 'RIGA · RIGA · RIGA ·', '2020', -10, 120)
  + sm('december 2020', 70, 690) + ttl('My first postcard', 70, 712, 400, 34)
  + hand('“Laimīgo Jauno gadu” — Happy New Year, in Latvian', 420, 700, 340, 24, -2)
  + pic('y20_rhino', 900, 90, h=620, fr='photo', rot=1)
  + sm('28 december 2020', 1390, 330, w=200) + ttl('A rhinoceros beetle', 1390, 354, 200, 30)
  + hand('beetles: still in season', 1390, 450, 200, 26, -3)))

# ---------------- PART THREE · 2021 ----------------
Y21 = []
Y21.append(sp('Часть 3 · 2021 · открытие: девушка с одуванчиком, «люди не даются»', '#DDE5D2', '#DDE5D2',
  opener('THREE', '2021', 'Whatever was<br>in front of me',
    '<p>2021 was the year of homework and everyday things: colour exercises, beetles, an eraser, a kettle, cafés, sandwiches, the sink.</p><p>I drew whatever was in front of me. People were the one thing that refused to work.</p>')
  + IMG('y21_girl', 816, 0, 816, 564, fy=.5)
  + sm('21 february 2021', 880, 610) + ttl('A girl with a dandelion. Drawing people: not working (yet).', 880, 636, 680, 30, it=True), part='THREE'))

Y21.append(sp('2021 · орхидея маслом (январь) + брызги (март)', '#F1ECF2', '#EEE8E0',
  pic('y21_orchid', 60, 58, h=700, fr='photo')
  + hand('January<br>2021 · oil', 655, 610, 110, 26, -4)
  + pic('y21_splatter', 1000, 60, w=560, fr='photo', rot=1)
  + sm('january · march 2021', 880, 660)
  + st('<p>← An orchid in oil. → March: I just threw paint at the paper. Very therapeutic. Zero control.</p>', 880, 684, 660, 16.5)))

Y21.append(sp('2021 · «Where is my crowffee?» (5 апреля), кафе с людьми, раковина гуашью', '#E8DCCB', '#F0E9DE',
  hand('Where is my crowffee?', 60, 120, 230, 44, -4) + sm('5 april 2021', 64, 260)
  + pic('y21_crow', 320, 40, h=736)
  + pic('y21_cafe', 880, 60, w=520, fr='photo', rot=-1)
  + pic('y21_sink', 1320, 480, w=250, fr='photo', rot=2)
  + sm('april 2021', 880, 530) + st('<p>A café with people in it (the people are still a problem) and a sink in gouache. I drew whatever was in front of me — even the dishes.</p>', 880, 554, 380, 16.5)))

Y21.append(sp('2021 · теория цвета (май): квадраты + Венеция тушью', '#FBFAF6', '#F3EFE8',
  pic('y21_sq_grey', 60, 60, w=330) + pic('y21_sq_bold', 420, 60, w=330)
  + pic('y21_sq_col', 60, 430, w=440)
  + sm('may 2021', 530, 440, w=230) + ttl('Colour theory, homework style', 530, 462, 230, 28)
  + st('<p>Squares, values, complementary colours. Not glamorous. Very useful.</p>', 530, 560, 230, 16)
  + pic('y21_venice', 880, 60, w=690, fr='photo')
  + sm('may 2021 · ink', 880, 620) + st('<p>Venice in ink. A lot of windows, a lot of patience.</p>', 880, 644, 500, 17)))

Y21.append(sp('2021 · июль: синие горы, волнистый попугай + селфи', '#E6ECF2', '#E6ECF2',
  pic('y21_mount', 60, 60, w=690, fr='photo')
  + sm('july 2021', 60, 620) + st('<p>Blue mountains, painted in one go, and a budgie in soft yellow and blue.</p>', 60, 644, 560, 17)
  + pic('selfie_red', 900, 330, w=250, fr='pola', rot=-3, cap='hi, it’s me again')
  + pic('y21_budgie', 1170, 60, h=560, fr='photo', rot=1.5)))

Y21.append(sp('2021 · лица по частям: глаза (июль), нос и губы (30 августа)', '#F5EEE6', '#F5EEE6',
  pic('y21_eyes', 60, 60, w=690, fr='photo')
  + sm('july — august 2021', 60, 620) + ttl('Faces, one piece at a time', 60, 642, 600, 34)
  + st('<p>If people don’t work out as a whole, try them in parts.</p>', 60, 690, 560, 17)
  + pic('y21_face', 950, 60, w=600, fr='photo', rot=-1)
  + hand('30 August 2021', 1300, 700, 260, 30, -3)))

Y21.append(sp('2021 · бирюзовый жук (16 августа), бутерброды (сентябрь), улитка с хвостом кота (октябрь)', '#EAF0EC', '#EAF0EC',
  pic('y21_beetle', 60, 58, h=700, fr='photo')
  + hand('16 August 2021', 610, 640, 150, 28, -4)
  + pic('y21_pbj', 880, 60, w=440, fr='photo', rot=-1.5)
  + pic('y21_snail', 1220, 400, w=340, fr='photo', rot=2)
  + sm('september · october 2021', 880, 450, w=320)
  + st('<p>Peanut butter and jelly in September. A snail in gouache in October — with a cat’s tail sneaking into the photo.</p>', 880, 474, 300, 16.5)))

Y21.append(sp('2021 · октябрь тушью: скелеты и кракен на тёмном', '#1E1C1F', '#1E1C1F',
  pic('y21_skel', 70, 80, w=640, fr='photo', rot=-1)
  + pic('y21_kraken', 1000, 60, w=560, fr='photo', rot=1.5)
  + sm('october 2021 · ink', 880, 660, '#a9a1a6')
  + ttl('October means ink', 880, 684, 500, 40, '#F2ECE4')
  + st('<p>Skeletons and a kraken. A year after the first Inktober, the lines got braver.</p>', 1240, 690, 340, 16, '#F2ECE4'),
  fl='#a9a1a6', fr='#a9a1a6'))

Y21.append(sp('2021 · ноябрь: белый кот в гирлянде в обрез + банки-аптека', '#1F1B22', '#EFE7DA',
  pic('y21_whitecat', 0, 0, 816, 816)
  + pic('y21_jars', 1110, 60, h=600, fr='photo', rot=1)
  + sm('november 2021', 880, 70, w=200)
  + st('<p>← A white cat tangled in fairy lights.</p><p>→ Apothecary jars. A year after the witch, I was still drawing shelves full of bottles.</p>', 880, 96, 200, 16), fl='#fff'))

Y21.append(sp('2021 · вставка «Выкраски»: дом с выкрасками + камин (5 декабря)', '#F3E9DC', '#F3E9DC',
  sm('insert · swatches', 62, 52) + pic('y21_swatch', 60, 80, w=620, fr='photo', rot=-1)
  + hand('swatches first, house second — the notes are in Russian again', 60, 730, 660, 26, -1)
  + pic('y21_fire', 1000, 60, w=560, fr='photo', rot=1.5)
  + sm('december 2021', 880, 660)
  + st('<p>5 December: a fireplace. Then a snowy house, tested colour by colour on the side before any of it went into the painting.</p>', 880, 684, 660, 16.5)))

Y21.append(sp('2021 · последняя неделя декабря: открытки 22, зима 25, ферма 28, булочка 30, фонарь 31', '#EDF1F4', '#EDF1F4',
  sm('december 2021', 62, 56) + ttl('Counting down to New Year', 58, 78, 640, 40)
  + pic('y21_cards', 60, 170, w=280, fr='photo', rot=-2) + hand('22.12 · two postcards', 60, 470, 280, 24, -2, align='center')
  + pic('y21_winter', 380, 300, w=370, fr='photo', rot=1.5) + hand('25.12', 380, 590, 370, 26, -2, align='center')
  + st('<p>The last week of 2021: almost a painting a day. Winter fields, a cinnamon bun, a lantern with rowan berries.</p>', 60, 560, 290, 16)
  + pic('y21_farm', 880, 60, w=420, fr='photo', rot=-1) + hand('28.12', 880, 395, 420, 26, -2, align='center')
  + pic('y21_lantern', 1335, 60, h=360, fr='photo', rot=2) + hand('31.12', 1335, 440, 270, 26, -2, align='center')
  + pic('y21_bun', 960, 490, w=350, fr='photo', rot=1) + hand('30.12', 1420, 600, 140, 30, -4)))

# ---------------- PART FOUR · 2022-2023 ----------------
Y22a, Y22b, Y22c, Y23a, Y23b, Y23c = [], [], [], [], [], []
Y22a.append(sp('Часть 4 · 2022–2023 · открытие: первый скетчбук (20.03.2022) в обрез', '#F4E2C9', '#F4E2C9',
  opener('FOUR', '2022 — 2023', 'Sketchbooks,<br>finally',
    '<p>20 March 2022: trying to draw in sketchbooks. (Spoiler: I never stopped.)</p><p>Also in these two years: commissions, postcards, and a pigeon who got a whole life of her own.</p>')
  + pic('y22_sunset', 816, 0, 816, 816), fr='#fff', part='FOUR'))

Y22a.append(sp('2022 · заказ в Испанию: коты и тот же рисунок на столе — рядом', '#E9E4DA', '#E9E4DA',
  '<div class="airmail" style="top:0;z-index:30"></div>'
  + sm('january 2022 · commission', 62, 70) + ttl('Someone paid me for this', 58, 94, 230, 36)
  + st('<p>My first commissions came in January 2021, a few rare ones that summer.</p><p>In January 2022 these two cats flew to Spain.</p>', 62, 250, 220, 16)
  + postmark(40, 600, 'RIGA · ESPAÑA · RIGA ·', '2022', -8, 110)
  + pic('y22_cats', 310, 90, h=610, fr='photo', rot=-1)
  + pic('y22_desk', 880, 90, w=680, fr='photo', rot=1)
  + hand('← the same cats, on my desk, next to the paints', 880, 640, 560, 30, -2)))

Y22b.append(sp('2022 · Рижский замок открыткой (13 февраля) + заметки о композиции (28 февраля)', '#E6EDF0', '#F4F1EA',
  sm('13 february 2022', 62, 60) + pic('y22_castle', 60, 120, w=690, fr='photo', rot=-1)
  + hand('Riga Castle, as a postcard', 70, 680, 500, 32, -2)
  + pic('y22_notes', 1000, 60, w=560, fr='photo', rot=1.5)
  + sm('28 february 2022', 880, 660)
  + st('<p>Composition notes: thumbnails and arrows, trying to understand why some pictures work and some don’t.</p>', 880, 684, 660, 16.5)))

Y22c.append(sp('2022 · тыква маслом (сентябрь) на тёмном + селфи утром', '#2A2420', '#F1E7D8',
  pic('y22_jack', 60, 40, h=736)
  + sm('september 2022 · oil', 880, 80) + ttl('Back to oil, for one pumpkin', 880, 104, 320, 40)
  + st('<p>Two years after my first oils, I took them out again. Autumn is pumpkin season.</p>', 880, 230, 320, 17)
  + pic('selfie_morning', 1260, 90, w=280, fr='pola', rot=3, cap='good morning'), fl='#bfb3a6'))

Y23a.append(sp('2023 · тушь (март): дом с окнами в обрез', '#F5F2EC', '#F5F2EC',
  sm('march 2023 · ink', 62, 60) + ttl('Buildings,<br>line by line', 58, 84, 500, 60)
  + st('<p>Ink, a dip pen and a building with a lot of windows.</p>', 62, 250, 400, 18)
  + hand('1 building,<br>∞ windows', 420, 560, 300, 40, -5)
  + pic('y23_ink', 816, 0, 816, 816), fr='#fff'))

Y23c.append(sp('2023 · тыквоголовый портрет (октябрь) + CAFFEINE (декабрь)', '#EDE3D6', '#EDE3D6',
  pic('y23_pumpkin', 60, 58, h=700, fr='photo', rot=-1)
  + hand('October 2023', 625, 600, 140, 28, -4)
  + pic('y23_caffeine', 1010, 50, w=560, fr='photo', rot=1)
  + sm('october · december 2023', 880, 650)
  + st('<p>← A portrait with a pumpkin for a head. → Iced coffees, in December. Yes, iced. Caffeine is a lifestyle.</p>', 880, 674, 660, 16.5)))

# ---------------- PART FIVE · 2024-2026 ----------------
Y24a, Y24b, Y25, Y26 = [], [], [], {}
Y24a.append(sp('2024 · витрина мясной лавки (март)', '#EFE4DA', '#EFE4DA',
  sm('march 2024', 62, 60) + ttl('Shop fronts', 58, 84, 500, 64)
  + st('<p>A shop front: signs, windows, a plant, and a lot of tiny lettering.</p>', 62, 190, 380, 18)
  + hand('every sign = one more tiny word to letter', 62, 560, 380, 32, -3)
  + pic('y24_shop', 856, 110, w=736, fr='photo', rot=1)))

Y24b.append(sp('2024 · машина с лодкой (июль) + синяя собака (август)', '#E8EEF2', '#E8EEF2',
  pic('car_boat', 60, 60, w=620, fr='photo', rot=-1)
  + sm('july · august 2024', 880, 70, w=220)
  + st('<p>July: a car and a boat. August: a dog, in blue.</p>', 880, 96, 220, 17)
  + hand('summer pages', 880, 260, 220, 36, -5)
  + pic('blue_dog', 1130, 60, h=600, fr='photo', rot=1.5)))

Y25.append(sp('2025 · прачечная (февраль) + кафе в скетчбуке (май)', '#EEE9F0', '#EEE9F0',
  pic('y25_laundry', 60, 50, w=560, fr='photo', rot=-1)
  + sm('february · may 2025', 60, 650)
  + st('<p>A laundromat in February, a café in May. Wherever I sit for longer than ten minutes, a sketchbook comes out.</p>', 60, 674, 640, 16.5)
  + pic('y25_cafebook', 1000, 58, h=700, fr='photo', rot=1)))

Y26['jan'] = sp('2026 · новогодний стол (январь) + книжка-гармошка Риги (февраль)', '#F1E9E2', '#F1E9E2',
  sm('january 2026', 62, 70, w=160) + hand('the New Year table', 62, 100, 145, 30, -4)
  + pic('y26_nytable', 236, 58, h=700, fr='photo', rot=-1)
  + pic('y26_accordion', 880, 58, h=700, fr='photo', rot=1)
  + sm('february 2026', 1430, 70, w=160)
  + st('<p>An accordion sketchbook: Riga, unfolding.</p>', 1430, 96, 160, 16))
Y26['mar'] = sp('2026 · дым над городом (март), автобус (30.03), «богатые» ноги (01.04)', '#E9E7E4', '#E9E7E4',
  pic('y26_smoke', 60, 58, h=700, fr='photo', rot=-1)
  + hand('March 2026', 615, 600, 150, 28, -4)
  + sm('march — april 2026', 880, 70, w=260)
  + st('<p>Smoke over the city, a bus on 30 March, and a pair of very rich legs on 1 April.</p>', 880, 96, 250, 16.5)
  + pic('bus_ink', 880, 400, w=280, fr='photo', rot=-2)
  + pic('y26_rich', 1170, 60, h=560, fr='photo', rot=1.5))
Y26['may'] = sp('2026 · рабочий стол (май)', '#EFE8DD', '#EFE8DD',
  sm('may 2026', 62, 60) + ttl('The desk,<br>as it is', 58, 84, 400, 60)
  + st('<p>A laptop, a paint box, a ginger cat. This is where most of this book happened — between work calls.</p>', 62, 250, 380, 18)
  + pic('y26_desk', 856, 120, w=736, fr='photo', rot=-1))
Y26['aug'] = sp('2026 · пленэр в Риге (9 августа): крупно — линия и цвет на улице, справа в обрез готовая на фоне той самой многоэтажки', '#E7EBE2', '#E7EBE2',
  sm('9 august 2026 · plein air', 62, 56) + ttl('Painting<br>outside', 58, 80, 280, 54)
  + st('<p>Riga, a block of flats with SPG on the roof, a clipboard, my paint box and a yellow cloth.</p>', 62, 210, 260, 16)
  + pic('plein_1', 370, 50, h=520, fr='photo', rot=2)
  + hand('1 · ink first, on the spot', 380, 600, 380, 30, -2, align='center')
  + hand('2 · then colour, fast ↓', 70, 320, 265, 28, -3)
  + pic('plein_2', 70, 380, h=360, fr='photo', rot=-3)
  + pic('plein_3', 1020, 0, h=816)
  + hand('3 · done —<br>next to the<br>real thing →', 862, 120, 150, 30, -4)
  + pic('y26_plein', 875, 430, h=210, fr='photo', rot=-4)
  + hand('and under the bridge, for the record', 860, 680, 150, 21, -3), fr='#fff')
Y26['sep'] = sp('2026 · рыжая с поталью (сентябрь) + портрет в поезде (1.10)', '#F2E6DF', '#F2E6DF',
  pic('y26_redhair', 60, 58, h=700, fr='photo', rot=-1)
  + hand('gold leaf!', 615, 300, 150, 34, -6)
  + sm('september · october 2026', 880, 70, w=280)
  + st('<p>A red-haired woman with gold leaf in September. Someone on the train on 1 October.</p><p>Remember when people didn’t work out? Five years later, they sort of do.</p>', 880, 96, 270, 16.5)
  + pic('train_portrait', 1180, 60, h=520, fr='photo', rot=1.5))
Y26['oct'] = sp('2026 · октябрь: лягушка в шляпе, отравленное яблоко, сапоги', '#E6E1EC', '#E6E1EC',
  pic('y26_frog', 60, 60, h=600, fr='photo', rot=-1.5)
  + sm('october 2026', 540, 70, w=220)
  + st('<p>A witchy October: a frog in a hat, a poison apple and a pair of boots.</p>', 540, 96, 220, 16.5)
  + pic('y26_apple', 880, 60, h=520, fr='photo', rot=1)
  + pic('y26_boots', 1290, 260, h=440, fr='photo', rot=-1.5))
CLOSE = sp('Финал: «Still learning» — тогда (день 3, 2019) и сейчас (Город коз, 2026)', '#F2EBDD', '#F2EBDD',
  sm('to be continued', 62, 70) + ttl('Still<br>learning.', 58, 96, 500, 90, it=True)
  + st('<p>Seven years ago I drew an egg. Since then: cubes, a persimmon I cried over, a pigeon, a snail who delivers mail, and a whole town of goats.</p>'
       '<p>If you think you need talent to start: I didn’t have any either. I just kept going.</p>', 62, 330, 470, 18)
  + hand('— Alina', 62, 620, 200, 40, -3)
  + pic('y19_day3', 900, 140, h=500, fr='photo', rot=-2) + hand('July 2019', 900, 680, 240, 30, -3, align='center')
  + pic('goat_final', 1210, 90, h=580, fr='photo', rot=1.5) + hand('2026', 1210, 710, 380, 30, -2, align='center'))

# ---------------- NEW SPREADS from the second Drive pass ----------------
N2 = {}
def bleedL(n): return pic(n, 0, 0, h=816)
def bleedR(n):
    from PIL import Image as _I
    w, h = _I.open(PR(n)).size
    return pic(n, 1632 - 816 * w / h, 0, h=816)

N2['y20floor'] = sp('2020 · 2 июня: всё нарисованное на полу — карандаш, сангина, кувшин, тыквы, первый масляный пейзаж', '#EFE7DA', '#EFE7DA',
  sm('2 june 2020', 62, 58) + ttl('Everything,<br>on the floor', 58, 82, 320, 46)
  + st('<p>One afternoon I laid out everything I had drawn so far and photographed it. Five photos in fifteen minutes.</p><p>Proof that it was not just one persimmon.</p>', 62, 210, 290, 16.5)
  + pic('y20_pencil', 395, 58, h=360, fr='photo', rot=-2)
  + pic('y20_sang', 120, 430, h=320, fr='photo', rot=3)
  + hand('sanguine — the<br>red chalk!', 470, 520, 220, 28, -4)
  + pic('y20_oilriver', 890, 70, h=420, fr='photo', rot=1.5)
  + hand('my first oil<br>landscape ↙', 1350, 520, 220, 28, -3)
  + pic('y20_jug', 1350, 60, h=230, fr='photo', rot=-2)
  + pic('y20_pumpk', 1010, 470, h=290, fr='photo', rot=2.5))

N2['y21jan'] = sp('2021 · январь: чайник по учебнику (15.01) + пастель — кувшин и гранаты (02.01)', '#E4E9EE', '#F4F1EA',
  sm('january 2021', 62, 58) + ttl('Pastel, and<br>a kettle from<br>the textbook', 58, 82, 420, 46)
  + st('<p>2 January: soft pastel, a jug and pomegranates on a blue cloth. 15 January: a kettle, copied from a drawing book, line by line.</p>', 62, 270, 330, 16.5)
  + pic('y21_pastel', 70, 440, w=640, fr='photo', rot=-1.5)
  + hand('the book is right there →', 860, 690, 160, 26, -4)
  + bleedR('y21_kettle'))

N2['y21colour'] = sp('2021 · апрель–май: цвет гуашью — шкалы, спирали, «один серый на четырёх фонах»', '#FAF8F3', '#FAF8F3',
  pic('y21_scale', 60, 60, h=420, fr='photo', rot=-1.5)
  + hand('yellow → violet,<br>red → teal,<br>blue → orange', 70, 520, 300, 28, -3)
  + pic('y21_spiral', 480, 330, w=280, fr='photo', rot=2)
  + sm('april — may 2021 · gouache', 500, 64, w=260)
  + st('<p>More homework. Mixing every colour into its opposite, painting one spiral in primaries and one in a single magenta.</p>', 500, 90, 260, 16)
  + pic('y21_magenta', 880, 60, w=330, fr='photo', rot=-2)
  + pic('y21_albers', 1250, 80, w=330, fr='photo', rot=1.5)
  + hand('the small squares are the same grey. Honestly.', 1250, 360, 330, 26, -2)
  + pic('y21_pinwheel', 900, 470, w=480, fr='photo', rot=1))

N2['y21beetle'] = sp('2021 · ластик с натуры (16.03) + два жука на тонированной бумаге (19.04)', '#EEE7DC', '#E9E2D3',
  pic('y21_eraser', 60, 60, w=560, fr='photo', rot=-1)
  + hand('the real eraser is on the right. I think.', 70, 660, 520, 28, -2)
  + sm('march — april 2021', 640, 70, w=130)
  + pic('y21_beetles', 880, 120, w=700, fr='photo', rot=1)
  + st('<p>Two beetles on tinted paper: one orange, one khaki. White gel pen for the shine.</p>', 900, 640, 420, 16.5))

N2['y22postx'] = sp('2022 · открытка «Postcrossman» (февраль)', '#D9C6AE', '#D9C6AE',
  sm('february 2022 · postcrossing', 62, 58) + ttl('Rust,<br>on purpose', 58, 82, 400, 60)
  + st('<p>A postcard for a stranger. Rusty texture, ink blots, a butterfly — and advice I should take myself.</p>', 62, 260, 360, 17)
  + hand('“If you want<br>to be happy —<br>be!”', 100, 470, 360, 44, -5)
  + pic('y22_postcrossman', 870, 120, w=730, fr='photo', rot=2))

N2['y23pond'] = sp('2023 · масло на пленэре: этюдник у пруда + селфи с тем же прудом (17.05), камыши акварелью (24.06)', '#E4E9DC', '#E4E9DC',
  bleedL('y23_pond')
  + hand('the box, the oil, the pond', 625, 300, 145, 26, -5)
  + sm('17 may 2023 · plein air', 880, 58) + ttl('Oil,<br>outside', 876, 82, 320, 54)
  + st('<p>A pochade box on my knees, the pond in front of me. Then a selfie to prove the pond exists.</p>', 880, 230, 300, 16.5)
  + pic('y23_pondselfie', 1250, 60, h=420, fr='photo', rot=2)
  + pic('y23_reeds', 900, 420, h=330, fr='photo', rot=-2.5)
  + hand('24 June: reeds,<br>held up to the river', 1180, 640, 330, 26, -3))

N2['y23boots'] = sp('2023 · ботинки с тюльпаном и брызгами (февраль) + мои инструменты (август)', '#F4F0EA', '#ECE6DC',
  pic('y23_boots', 18, 40, w=736)
  + sm('february 2023', 880, 70)
  + st('<p>Boots, a tulip, and a lot of orange splatter. Sometimes you just flick the brush.</p>', 880, 96, 270, 17)
  + pic('y23_tools', 1210, 70, h=620, fr='photo', rot=1.5)
  + hand('my tools,<br>August 2023 →', 920, 400, 260, 32, -4))

N2['y24out'] = sp('2024 · апрель: скетчбук на улицу — кирпичный дом (01.04), кафе Caffeine и спящая в автобусе (15.04)', '#EDE6DD', '#EDE6DD',
  sm('april 2024', 62, 58) + ttl('The sketchbook<br>goes out', 58, 82, 320, 50)
  + st('<p>1 April: a brick house, held up against the brick house.</p>', 62, 270, 260, 16.5)
  + pic('y24_brick', 400, 70, w=360, fr='photo', rot=-2)
  + pic('y24_bus', 80, 360, h=400, fr='photo', rot=2)
  + hand('15 April: she slept on the bus. I drew. ↘', 400, 480, 300, 30, -3)
  + hand('…then cake. zZZ is on the left page →', 430, 660, 320, 26, -2)
  + bleedR('y24_caffeine'))

N2['y24ramen'] = sp('2024 · рамен: тушью над настоящей миской (14.04) и через неделю в цвете (21.04) + Vairāk Saules (07.04)', '#F1E6E2', '#F1E6E2',
  pic('y24_ramen', 60, 58, h=700, fr='photo', rot=-1.5)
  + hand('14 April —<br>ink, over the<br>real bowl', 610, 110, 160, 28, -4)
  + sm('april 2024 · cafés', 610, 640, w=160)
  + pic('y24_yakuza', 880, 60, h=520, fr='photo', rot=1.5)
  + hand('a week later — in colour', 880, 650, 380, 30, -2)
  + pic('y24_saules', 1310, 300, h=380, fr='photo', rot=-2)
  + hand('7 April: the waitress was called Alya', 1330, 130, 270, 24, -3))

N2['y24dentist'] = sp('2024 · комикс-дневник: поход к стоматологу (апрель)', '#F3EFE6', '#F3EFE6',
  pic('y24_dent1', 60, 58, h=700, fr='photo', rot=-1)
  + sm('april 2024 · a comic', 610, 70, w=160)
  + st('<p>A day at the dentist, as it happened. Last meal, stress, a taxi to the wrong city.</p>', 610, 96, 160, 15)
  + pic('y24_dent2', 890, 60, h=520, fr='photo', rot=2)
  + pic('y24_dent3', 1230, 230, h=520, fr='photo', rot=-2)
  + hand('“Am I in heaven?”', 900, 650, 300, 32, -3))

N2['y24street'] = sp('2024 · ночная улица (январь), полка из 30 книг-слов (сентябрь), McDonald’s рядом с подносом (декабрь)', '#E3E2E6', '#EFE9DE',
  bleedL('y24_mcd')
  + hand('17 December: the tray, and the tray', 622, 120, 150, 26, -5)
  + pic('y24_night', 880, 60, h=440, fr='photo', rot=-2)
  + hand('31 January, 18:02 — a street at night', 880, 560, 290, 26, -3)
  + pic('y24_shelf', 1220, 230, w=370, fr='photo', rot=2)
  + st('<p>September: a shelf of 30 numbered books — thirty words, one for every day of October.</p>', 1230, 70, 340, 15.5))

N2['y25wed'] = sp('2025 · 3 января: приглашения на свадьбу — контур 18:44, надпись 20:01, готово 23:59', '#EFE6E0', '#EFE6E0',
  sm('3 january 2025', 62, 58) + ttl('One day,<br>one invitation', 58, 82, 420, 46)
  + pic('y25_wed1', 70, 230, w=430, fr='photo', rot=-2)
  + hand('18:44 · lines', 520, 280, 200, 32, -3)
  + pic('y25_wed2', 300, 480, w=420, fr='photo', rot=2)
  + hand('20:01 · the red letters', 70, 600, 195, 28, -4)
  + hand('23:59 · done. Just.', 864, 300, 150, 32, -6)
  + bleedR('y25_wed3'))

N2['y25kit'] = sp('2025 · январь–февраль: краски всегда с собой — набор в дороге, кофемашина, Costa, кофемолка-открытка', '#E9E4DD', '#E9E4DD',
  pic('y25_ferry', 60, 58, h=700, fr='photo', rot=-1)
  + sm('jan — feb 2025', 612, 70, w=160)
  + st('<p>A tin of Mission Gold, a water brush, a sketchbook the size of my hand. That is the whole studio.</p>', 612, 96, 160, 15)
  + pic('y25_espresso', 880, 60, h=420, fr='photo', rot=-2)
  + pic('y25_grinder', 1320, 50, h=330, fr='photo', rot=3)
  + pic('y25_costa', 1140, 420, w=440, fr='photo', rot=2)
  + hand('the swatches are labelled. I am that person.', 880, 560, 240, 26, -3))

N2['y25bf1'] = sp('2025 · серия «Завтраки» (октябрь): обложка с котом + Латвия тушью (13.10) и в цвете (16.10)', '#F2EADF', '#F2EADF',
  bleedL('y25_bfcover')
  + hand('the cat did not help', 625, 640, 140, 26, -5)
  + pic('y25_bflv_ink', 880, 60, h=500, fr='photo', rot=-2)
  + pic('y25_bflv', 1230, 140, h=600, fr='photo', rot=1.5)
  + hand('13 Oct · ink', 900, 590, 200, 30, -3)
  + sm('october 2025 · breakfasts of the world', 900, 650, w=300)
  + st('<p>Latvia first: sprats on rye, semolina mousse, curd snack.</p>', 900, 674, 300, 15.5))

N2['y25bf2'] = sp('2025 · «Завтраки»: США — тушь (13.10), в работе с котом (19.10, 14:00), готово (16:57)', '#EEE6DA', '#EEE6DA',
  bleedL('y25_bfus_cat')
  + hand('my supervisor →', 622, 520, 150, 28, -6)
  + pic('y25_bfus_ink', 880, 60, h=360, fr='photo', rot=-3)
  + hand('13 Oct', 900, 440, 160, 30, -3)
  + pic('y25_bfus', 1150, 50, h=640, fr='photo', rot=1.5)
  + hand('19 Oct, 16:57 — done', 900, 640, 210, 30, -3))

N2['y25bf3'] = sp('2025 · «Завтраки»: Англия и Куба в цвете, Китай и Испания тушью', '#F1EBE2', '#F1EBE2',
  pic('y25_bfeng', 60, 58, h=700, fr='photo', rot=-1)
  + hand('England,<br>on the Timers', 610, 90, 160, 28, -4)
  + pic('y25_bfcuba', 880, 60, h=600, fr='photo', rot=1.5)
  + pic('y25_bfspain_ink', 1340, 40, h=330, fr='photo', rot=2)
  + pic('y25_bfchina_ink', 1310, 400, h=360, fr='photo', rot=-2.5)
  + hand('Cuba →', 890, 690, 200, 30, -3))

N2['y25desk'] = sp('2025 · осень за столом: «Pumpkin Spice» с котом (06.09) + круассан в кофе — карандаш (11.10) и тушь (13.10)', '#EDE3D6', '#EDE3D6',
  pic('y25_croiss1', 60, 60, h=420, fr='photo', rot=-2)
  + pic('y25_croiss2', 390, 300, h=440, fr='photo', rot=2)
  + hand('pencil →<br>ink', 90, 540, 200, 34, -4)
  + sm('autumn 2025', 62, 690)
  + hand('6 September: the desk, the cat, the pumpkin', 862, 640, 150, 24, -6)
  + bleedR('y25_desk'))

N2['y25ptrain'] = sp('2025 · как рисовалась Полли в поезде (28.09): тушь и первый фиолетовый → готово, кот спит рядом', '#ECE4EE', '#ECE4EE',
  pic('y25_ptrain1', 40, 30, h=750, fr='photo', rot=-1)
  + hand('16:08 — ink and the first purple', 620, 150, 150, 28, -4)
  + hand('18:15 — done. The cat slept through both.', 862, 520, 140, 26, -5)
  + pic('y25_ptrain2', 1030, 30, h=750, fr='photo', rot=1))

N2['y26bus1'] = sp('2026 · дневник в автобусе по утрам: HARD MORNING (25.05), носы (19.05), «Why are you drawing me?» (08.07)', '#E9E9E6', '#E9E9E6',
  bleedL('y26_hard')
  + hand('25 May, 08:38', 622, 640, 150, 28, -5)
  + sm('2026 · the morning bus', 880, 58) + ttl('08:40,<br>the bus', 876, 82, 300, 54)
  + st('<p>Every morning, one stop to the next. Whoever sits opposite gets drawn. Some of them notice.</p>', 880, 230, 290, 16.5)
  + pic('y26_why', 1250, 60, h=460, fr='photo', rot=2)
  + hand('8 July: “Why are you drawing me?”', 1230, 560, 360, 26, -3)
  + pic('y26_noses', 900, 420, h=340, fr='photo', rot=-2.5))

N2['y26bus2'] = sp('2026 · автобус, июль: цитата Бродского (21.07), «что за музыка?» (22.07), женщина с цветком (29.07)', '#E6E8EA', '#E6E8EA',
  pic('y26_brodsky', 60, 58, h=700, fr='photo', rot=-1)
  + hand('21 July — and a<br>line of Brodsky', 610, 120, 160, 26, -4)
  + pic('y26_flower', 880, 60, h=560, fr='photo', rot=1.5)
  + pic('y26_music', 1290, 290, h=440, fr='photo', rot=-2)
  + hand('“I wonder what music he’s listening to”', 1335, 100, 265, 26, -3)
  + hand('29 July — a flower and a bag', 880, 680, 360, 28, -2))

N2['y26world'] = sp('2026 · скетчбук против мира: утки (22.04), дорожные работы (04.06), забор с цветами (31.07)', '#E5EBE1', '#E5EBE1',
  pic('y26_roadworks', 60, 60, h=520, fr='photo', rot=-2)
  + pic('y26_ducks', 470, 300, h=440, fr='photo', rot=2)
  + sm('april — july 2026', 62, 640) + ttl('Hold it up', 58, 664, 380, 44)
  + hand('4 June:<br>road works', 470, 90, 200, 28, -4)
  + hand('31 July: the fence, the flowers, the pen', 862, 300, 150, 26, -6)
  + bleedR('y26_fence'))

N2['y26cam'] = sp('2026 · черника: начата 05.07.2025, закончена 12.07.2026 + Rolleicord: тушь ночью (11.06, 23:07) и при дневном свете (12.06)', '#ECE7E1', '#ECE7E1',
  pic('y25_blue1', 60, 60, h=420, fr='photo', rot=-2)
  + hand('July 2025: started', 80, 520, 260, 30, -3)
  + pic('y26_blue2', 380, 280, h=480, fr='photo', rot=2)
  + hand('July 2026: finished.<br>A year, give or take.', 420, 60, 330, 28, -3)
  + pic('y26_cam1', 885, 330, h=400, fr='photo', rot=-3, z=12)
  + hand('11 June, 23:07', 890, 90, 165, 30, -4)
  + pic('y26_cam2', 1080, 58, h=700, fr='photo', rot=1)
  + hand('next morning →', 890, 160, 165, 28, -4))

N2['y26pwin'] = sp('2026 · как рисовалась Полли в окне скетчбука (23.05): разворот и стол с рыжим котом', '#EEE7DE', '#EEE7DE',
  pic('y26_pwin1', 60, 40, h=740, fr='photo', rot=-1)
  + hand('23 May — Polly, in a window of the sketchbook', 655, 200, 115, 26, -5)
  + pic('y26_pwin2', 880, 120, w=700, fr='photo', rot=1.5)
  + hand('the same desk, the same ginger cat', 900, 680, 500, 30, -2))

N2['y26seven'] = sp('2026 · «Seven years later» — карандаш до цвета (05.07)', '#F2EEE6', '#F2EEE6',
  sm('5 july 2026 · pencil', 62, 70) + ttl('Before<br>the colour', 58, 96, 400, 64)
  + st('<p>“Seven years later” started like everything else: a pencil, a mess of lines, a pigeon somewhere in the middle.</p>', 62, 300, 360, 17)
  + hand('find Polly →', 450, 560, 300, 40, -6)
  + pic('y26_seven', 870, 120, w=740, fr='photo', rot=1))

N2['y26window'] = sp('2026 · из окна (23.09): маскарон на доме напротив + натюрморт с котом (09.09)', '#E8E6E2', '#E8E6E2',
  bleedL('y26_facade')
  + hand('the house across the street, and its jester', 622, 230, 150, 26, -5)
  + pic('y26_mascaron', 880, 60, h=500, fr='photo', rot=-2)
  + pic('y26_toast', 1250, 180, h=560, fr='photo', rot=1.5)
  + hand('9 September: toast, Dune, a cat who wants the toast', 880, 620, 340, 26, -3))

N2['tram'] = sp('Трамвайная остановка зимой — панорама на развороте', '#E9E8EA', '#E9E8EA',
  pic('tram_stop', 340, 170, w=1260)
  + sm('a tram stop, winter', 62, 70)
  + hand('a sketchbook spread is basically a tram window', 62, 110, 250, 30, -3))

exec(open(OUT + 'redo.py').read())
# ---------------- assemble ----------------
pk = {t.split(' ·')[0]: (t, h) for t, h in PS}
def P(key, year, name):
    t, h = pk[key]
    return item(t, h, kind='polly', year=year, name=name)
ci = next(i for i, (t, _) in enumerate(PS) if t.startswith('22 ·'))
def CH(k):
    t, h = PS[ci + 1 + k]
    return item(t, h, kind='chew', year=chew[k][2], name=chew[k][1])
chopen = item(*PS[ci], kind='chew', year=2023, name='Meet the Australian postal snail')
R1 = {k: item(*R[i]) for k, i in [('cover', 0), ('fore', 1), ('part5', 2), ('pers', 3), ('gaps', 4), ('forest', 5), ('goat', 6)]}
R1['part5']['h'] = R1['part5']['h'].replace('PART<br>FOUR', 'PART<br>FIVE')
R1['part5']['part'] = 'FIVE'
import re as _re
R1['cover']['h'] = _re.sub(r'<img [^>]*border-radius:50%[^>]*>', '', R1['cover']['h'])

body = (Y19 + [P('1', 2019, 'Writing her diploma')]
  + Y20a[:3] + [R1['pers']] + Y20a[3:4] + [N2['y20floor']] + Y20a[4:] + Y20b
  + [Y21[0], N2['y21jan']] + Y21[1:2] + [N2['y21beetle']] + Y21[2:4] + [N2['y21colour']] + Y21[4:]
  + Y22a + [P('1b', 2022, 'Postcrossing'), N2['y22postx']] + Y22b + [P('1c', 2022, 'Just groceries'), P('2', 2022, 'Summer lover'),
     P('2b', 2022, 'Hot.'), P('3', 2022, 'Started her own small business'), P('4', 2022, 'Graphic designer')] + Y22c
  + [P('5', 2022, 'Celebrates Día de Muertos'), P('6', 2022, 'New Year, first time in bed')]
  + [P('8', 2023, 'Celebrates New Year')] + Y23a + [N2['y23boots'], N2['y23pond'], P('7', 2023, 'Thinking about relocation to Mars'), chopen]
  + [CH(k) for k in range(0, 4)] + [P('9', 2023, 'Against war')] + [CH(4), CH(5)] + Y23c + [CH(6), CH(7)]
  + [R1['part5'], R1['gaps'], CH(8), CH(9)] + Y24a + [N2['y24out'], N2['y24ramen'], N2['y24dentist']] + [CH(10), P('10', 2024, 'Bath relax'), CH(11)] + Y24b + [N2['y24street']]
  + [CH(12), CH(13), R1['forest'], CH(14)]
  + [P('12', 2025, 'Celebrates New Year'), N2['y25wed'], N2['y25kit']] + Y25 + [CH(16), CH(17), P('11', 2025, 'Romanticising coffee and trains'), N2['y25ptrain'], CH(15), N2['y25desk'], N2['y25bf1'], N2['y25bf2'], N2['y25bf3'], N2['tram']]
  + [P('13', 2026, 'Polly, Sam, Milka & the Horse'), Y26['jan'], P('14', 2026, 'Seven years later'), N2['y26seven'], Y26['mar'],
     P('15', 2026, 'Keeps busy living'), P('16', 2026, 'Polly and Tuna the rat vs. the news'), N2['y26bus1'], Y26['may'], N2['y26pwin'],
     P('17', 2026, 'Accidentally drank the brush water'), P('18', 2026, 'Fired: remote work → office'), P('19', 2026, 'Fancy life'),
     N2['y26cam'], N2['y26bus2'], N2['y26world'], Y26['aug'], Y26['sep'], N2['y26window'], P('20', 2026, 'Ready for Halloween'), Y26['oct'], P('21', 2026, 'Polly takes over'), R1['goat'], CLOSE])

def _ov(d):
    for k, v in OV.items():
        if d['t'].startswith(k):
            if v is None: return None
            if 'kind' in d: v = dict(v, kind=d['kind'], year=d['year'], name=d['name'])
            return v
    return d
body = [_ov(d) for d in body]
body = [x for d in body for x in (d if isinstance(d, list) else [d])]
body = [d for d in body if d is not None and not d.get('drop')]
for k, lst in INS.items():  # round 6: dated works placed in the timeline
    idx = next(i for i, d in enumerate(body) if d['t'].startswith(k))
    body[idx + 1:idx + 1] = lst
for d in body:  # round 5: text rewrites (TX in redo.py)
    for a, b in TX.items():
        if a in d['h']: d['h'] = d['h'].replace(a, b); TXHIT.add(a)
for a in TX:
    if a not in TXHIT: WARN.append('TX miss: ' + a[:60])
FRONT = 3  # foreword, contents, index
def pg(i):  # page numbers of body spread i
    a = 2 * (FRONT + 1 + i) - 2 + 2
    return a, a + 1
for i, d in enumerate(body): d['pages'] = pg(i)

PARTS = [('ONE', '2019', 'It started with an egg'), ('TWO', '2020', 'I cried over a persimmon'),
         ('THREE', '2021', 'Whatever was in front of me'), ('FOUR', '2022 — 2023', 'Sketchbooks, finally'),
         ('FIVE', '2024 — 2026', 'Everywhere, always')]
ppage = {d['part']: d['pages'][0] for d in body if d.get('part')}
mat = next(d['pages'][0] for d in body if d['t'].startswith('2020 · вставка'))
sw = next(d['pages'][0] for d in body if d['t'].startswith('2021 · вставка'))
goatp = next(d['pages'][0] for d in body if d['t'].startswith('Город коз'))

def crow(l, r, p, big=False):
    fs = 26 if big else 15
    return (f'<div style="display:flex;gap:14px;align-items:baseline;margin-bottom:{18 if big else 8}px">'
            f'<span class="small" style="width:70px">{l}</span><span class="serif" style="flex:1;font-size:{fs}px">{r}</span>'
            f'<span class="serif" style="font-size:{fs}px">{p}</span></div>')
contents = sp('Содержание + селфи', '#F2EBDD', '#E9E1D3',
  sm('contents', 62, 60) + ttl('What’s inside', 58, 84, 600, 56)
  + f'<div style="position:absolute;left:62px;top:190px;width:650px;z-index:20">'
  + crow2('', 'Hello, it’s me', 2) + crow2('', 'Index of characters: Polly &amp; Mr. Chew', 6)
  + ''.join(crow2('Part ' + w.lower() + ', ' + y.replace(' — ', '–'), t, ppage[w]) for w, y, t in PARTS)
  + crow2('Insert', 'What’s on my desk: materials', mat) + crow2('Insert', 'Swatches', sw) + crow2('', 'Goat Town', goatp) + '</div>'
  + IMG('selfie_peace', 1020, 0, 612, 816, fy=.4)
  + hand('me, by the way →', 870, 560, 140, 30, -5) + hand('peace.<br>let’s begin.', 880, 650, 130, 26, -3, 'var(--ink)'))

def irow(d):
    return (f'<div style="display:flex;gap:10px;align-items:baseline;font-size:13px;line-height:1.72">'
            f'<span style="color:var(--mute);width:38px">{d["year"]}</span><span style="flex:1">{d["name"]}</span>'
            f'<span style="flex:0 0 auto;border-bottom:1px dotted #b9ab98;width:26px"></span><span class="serif" style="width:30px;text-align:right">{d["pages"][0]}</span></div>')
pol = [d for d in body if d.get('kind') == 'polly']; chw = [d for d in body if d.get('kind') == 'chew']
index = sp('Указатель персонажей: все Полли и все Чу с номерами страниц', '#EDE4F0', '#EFE6D3',
  sm('index of characters', 62, 90) + ttl('Pigeon <i>Polly</i>', 58, 112, 400, 44)
  + f'<div style="position:absolute;left:62px;top:220px;width:650px;z-index:20">{"".join(irow(d) for d in pol)}</div>'
  + sm('index of characters', 880, 90) + ttl('Mr. <i>Chew</i>', 876, 112, 400, 44)
  + f'<div style="position:absolute;left:880px;top:220px;width:650px;z-index:20">{"".join(irow(d) for d in chw)}</div>')

book = [R1['cover'], R1['fore'], contents, index] + body
for i, d in enumerate(book):
    if i == 0: continue
    d['pages'] = (2 * i, 2 * i + 1)

html = f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>'
_ART = re.compile(r'class="art" style="left:(-?\d+)px;top:(-?\d+)px;width:(\d+)px;height:(\d+)px')
def _covered(h, px, py):  # an image block sits on the folio corner -> no page number there
    return any(int(x) <= px <= int(x) + int(w) and int(y) <= py <= int(y) + int(hh) for x, y, w, hh in _ART.findall(h))
for i, d in enumerate(book, 1):
    if i == 1:
        html += f'<div class="spread" id="s{i}" data-new="{int(d["new"])}" data-title="{d["t"]}">{d["h"]}</div>'; continue
    fl_ = '' if _covered(d['h'], 55, 790) else f'<div class="folio" style="left:40px;color:{d["fl"]}">{d["pages"][0]}</div>'
    fr_ = '' if _covered(d['h'], 1577, 790) else f'<div class="folio" style="right:40px;color:{d["fr"]}">{d["pages"][1]}</div>'
    fol = '' if i == 1 else fl_ + fr_
    html += f'<div class="spread" id="s{i}" data-new="{int(d["new"])}" data-title="{d["t"]}">{d["h"]}{fol}</div>'
open(OUT + 'book.html', 'w').write(html)
json.dump([[d['t'], d.get('pages', [0, 0])] for d in book], open(OUT + 'titles.json', 'w'), ensure_ascii=False)
print(len(book), 'spreads,', 2 * len(book), 'pages')
print('\n'.join(WARN))
