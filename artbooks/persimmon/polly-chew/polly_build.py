"""Polly & Mr. Chew section of the artbook — one Polly work per spread, stories by Alina (EN draft)."""
import json, re
from PIL import Image

src = open('/tmp/claude-0/s/125358087111/mock/build.py').read()
exec(src[:src.index('spreads = []')])          # CSS, P(), B(), C(), arrow(), NOISE
OUT = '/tmp/claude-0/s/125358087111/mock2/'
SITE = '/home/user/website/site/images/'

CSS += """
.spread{overflow:hidden}
.gut{position:absolute;left:776px;top:0;width:80px;height:100%;z-index:45;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(0,0,0,.13) 50%,transparent)}
.art{position:absolute;z-index:10}
.art img{display:block;width:100%;height:auto}
.pin{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#A3322A;color:#fff;
  font:600 17px/34px Fraunces;text-align:center;box-shadow:0 0 0 3px rgba(255,255,255,.9),0 3px 8px rgba(0,0,0,.35);z-index:12}
.legend{list-style:none;counter-reset:n}
.legend li{position:relative;padding-left:40px;margin-bottom:13px;font-size:13px;line-height:1.45}
.legend li b{position:absolute;left:0;top:-3px;width:27px;height:27px;border-radius:50%;background:#A3322A;color:#fff;
  font:600 14px/27px Fraunces;text-align:center}
.story{font-family:Fraunces;font-size:19px;line-height:1.5}
.story p+p{margin-top:.7em}
.no{font-family:Fraunces;font-style:italic;color:var(--mute)}
.loupe{position:absolute;border-radius:50%;overflow:hidden;border:7px solid #fff;box-shadow:0 8px 22px rgba(30,20,40,.35);z-index:20}
.loupe img{width:100%;height:100%;object-fit:cover}
.lowres{position:absolute;z-index:30;background:#A3322A;color:#fff;font:700 10px Karla;letter-spacing:.14em;text-transform:uppercase;padding:6px 10px}
"""

def ratio(path):
    w, h = Image.open(path).size
    return w / h

def bsrc(n): return SITE + 'bird/' + n + '.jpg'
def csrc(n): return SITE + 'snail/' + n + '.jpg'
def psrc(n): return PREP + n + ('' if '.' in n else '.jpg')

def art(path, x, y, w=None, h=None, pins=(), style=''):
    r = ratio(path)
    if w is None: w = h * r
    out = f'<div class="art" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;{style}"><img src="file://{path}">'
    for k, (px, py) in enumerate(pins, 1):
        out += f'<div class="pin" style="left:{px}%;top:{py}%">{k}</div>'
    return out + '</div>', w, w / r

def legend(items):
    return '<ul class="legend">' + ''.join(f'<li><b>{k}</b>{t}</li>' for k, t in enumerate(items, 1)) + '</ul>'

page = [12]
def folios(color_l='var(--mute)', color_r='var(--mute)'):
    a = page[0]; page[0] += 2
    return (f'<div class="folio" style="left:40px;color:{color_l}">{a}</div>'
            f'<div class="folio" style="right:40px;color:{color_r}">{a+1}</div>')

def spread(title, bg_l, bg_r, body, fl='var(--mute)', fr='var(--mute)'):
    def bg(c): return f"background:{c} url(&quot;{NOISE}&quot;)" if c.startswith('#') else f'background:{c}'
    return (title, f'<div class="pg l" style="{bg(bg_l)}"></div><div class="pg r" style="{bg(bg_r)}"></div>'
                   f'{body}<div class="gut"></div>{folios(fl, fr)}')

def head(no, title, year, x, y, color='var(--ink)', w=420, kicker='pigeon polly'):
    return (f'<div class="small" style="position:absolute;left:{x}px;top:{y}px;z-index:20;color:{color};opacity:.75">{kicker} · no. {no} · {year}</div>'
            f'<h3 class="serif" style="position:absolute;left:{x}px;top:{y+22}px;width:{w}px;font-size:40px;line-height:1.02;z-index:20;color:{color}">{title}</h3>')

def txt(html, x, y, w, cls='story', style=''):
    return f'<div class="{cls}" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;z-index:20;{style}">{html}</div>'

def hand(t, x, y, w, size=28, rot=-2, color='var(--red)', align='left'):
    return (f'<div class="hand" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;font-size:{size}px;'
            f'transform:rotate({rot}deg);color:{color};text-align:{align};z-index:25">{t}</div>')

S = []

# ---------------------------------------------------------------- 1. 2019 diploma: art over the gutter + 2 loupes
a, w, h = art(bsrc('2019-pigeon-polly-writing-diploma'), 1632 - 816 * 1.262, 0, h=816)
S.append(spread('Полли №1, 2019 — диплом: арт через корешок, 2 лупы (Worm Chips, игра в свёрнутом окне)', '#E9DFF0', '#E9DFF0', a +
  '<div class="small" style="position:absolute;left:62px;top:56px;z-index:20">chapter three · pigeon polly</div>'
  '<h2 class="serif it" style="position:absolute;left:54px;top:76px;font-size:116px;line-height:.85;color:#4A3566;z-index:20">Polly</h2>'
  + txt('writing her diploma · 2019', 60, 192, 400, 'serif', 'font-size:22px;color:#4A3566') +
  txt('<p>The very first Polly happened because of <i>Brooklyn Nine-Nine</i>. In one episode they were choosing a name for the police pigeon mascot — and my husband and I kept that joke going for far too long.</p>'
      '<p>I had just started drawing, and when you start, you try to draw everything that pops into your head. I was also writing my diploma. So one thing landed right on top of the other.</p>',
      60, 240, 520, 'story', 'font-size:16.5px') +
  '<div class="loupe" style="left:60px;top:560px;width:190px;height:190px"><img src="file://' + psrc('polly1_screen') + '"></div>'
  '<div class="loupe" style="left:300px;top:590px;width:170px;height:170px"><img src="file://' + psrc('polly1_chips') + '"></div>'
  + hand('a computer game, hiding in a minimised window', 60, 500, 220, 22, -3)
  + hand('Worm Chips — 100% potato', 300, 530, 220, 23, 3)
  + hand('+ New Year vibes, obviously', 300, 775, 260, 22, -1), fr='#fff'))

# ---------------------------------------------------------------- 2–3. 2022 without stories: one art per page
def pair(title, n1, t1, n2, t2, no1, no2, bg, style):
    if style == 'frame':
        a1, w1, h1 = art(bsrc(n1), 70, 0, w=676, style='border:12px solid #fff;box-shadow:0 14px 30px rgba(0,0,0,.25)')
        a2, w2, h2 = art(bsrc(n2), 816 + 70, 0, w=676, style='border:12px solid #fff;box-shadow:0 14px 30px rgba(0,0,0,.25)')
        y1, y2 = 110, 110
        a1 = a1.replace('top:0px', f'top:{y1}px'); a2 = a2.replace('top:0px', f'top:{y2}px')
        cap = (f'<div class="no" style="position:absolute;left:82px;top:{y1+h1+50}px;font-size:16px;z-index:20">no. {no1} · 2022</div>'
               f'<div class="serif" style="position:absolute;left:82px;top:{y1+h1+74}px;font-size:30px;z-index:20">{t1}</div>'
               f'<div class="no" style="position:absolute;left:898px;top:{y2+h2+50}px;font-size:16px;z-index:20">no. {no2} · 2022</div>'
               f'<div class="serif" style="position:absolute;left:898px;top:{y2+h2+74}px;font-size:30px;z-index:20">{t2}</div>')
        return spread(title, bg, bg, a1 + a2 + cap)
    a1, w1, h1 = art(bsrc(n1), 0, 0, w=816)
    a2, w2, h2 = art(bsrc(n2), 816, 816 - 816 / ratio(bsrc(n2)), w=816)
    cap = (f'<div class="no" style="position:absolute;left:62px;top:{h1+40}px;font-size:16px;z-index:20">no. {no1} · 2022</div>'
           f'<div class="serif it" style="position:absolute;left:62px;top:{h1+62}px;font-size:46px;line-height:1;z-index:20;width:700px">{t1}</div>'
           f'<div class="no" style="position:absolute;left:878px;top:46px;font-size:16px;z-index:20">no. {no2} · 2022</div>'
           f'<div class="serif it" style="position:absolute;left:878px;top:68px;font-size:46px;line-height:1;z-index:20;width:700px">{t2}</div>')
    return spread(title, bg, bg, a1 + a2 + cap, fr='#fff')

S.append(pair('Полли 2022 без историй: Summer lover + Small business — по арту на страницу, в рамке', '2022-pigeon-polly-summer-lover', 'Summer lover',
              '2022-pigeon-polly-started-own-small-business', 'Started her own small business', 2, 3, '#F4E3C3', 'frame'))
S.append(pair('Полли 2022 без историй: Graphic designer + Día de Muertos — на всю ширину страницы, лесенкой', '2022-pigeon-polly-graphic-designer', 'Graphic designer',
              '2022-pigeon-polly-celebrates-dia-de-muertos', 'Celebrates Día de Muertos', 4, 5, '#E7E0D2', 'bleed'))

# ---------------------------------------------------------------- 4. 2022 NY in bed: centred across gutter, story on top
n = bsrc('2022-pigeon-polly-celebrates-new-year-first-time-in-the-bed')
a, w, h = art(n, 0, 0, h=600)
a = a.replace('left:0px', f'left:{(1632-w)/2:.0f}px').replace('top:0px', 'top:216px')
S.append(spread('Полли 2022 — Новый год в кровати впервые: арт по центру через корешок, история сверху', '#F3DCD2', '#F3DCD2', a +
  head(6, 'New Year, first time in bed', 2022, 62, 54, w=560) +
  txt('New Year is one of my favourite holidays. Here Polly spends it in bed — because Polly can. And yes, that’s Olivier salad.', 900, 70, 620, 'story', 'font-size:21px'), fl='#7a6a66', fr='#7a6a66'))

# ---------------------------------------------------------------- 5. 2023 Mars: night page, art flush right
n = bsrc('2023-pigeon-polly-thinking-about-relocation-to-mars')
a, w, h = art(n, 0, 0, h=816); a = a.replace('left:0px', f'left:{1632-w:.0f}px')
S.append(spread('Полли 2023 — переезд на Марс: ночная страница, арт справа через корешок', '#14131C', '#14131C', a +
  head(7, 'Thinking about relocation to Mars', 2023, 62, 70, '#EDE6F5', 380) +
  txt('Polly is thinking about moving. But with everything going on in the world, plus a mid-life crisis, Mars was the best option I could come up with.<br><br>I think I had just watched <i>The Martian</i>.',
      62, 250, 330, 'story', 'color:#EDE6F5;font-size:19px'), fl='#888'))

# ---------------------------------------------------------------- 6. 2023 NY: annotated easter eggs
n = bsrc('2023-pigeon-polly-celebrates-new-year')
a, w, h = art(n, 0, 0, h=816, pins=[(85, 57), (94, 36), (78, 13), (71, 9), (63, 11), (11, 92)]); a = a.replace('left:0px', f'left:{1632-w:.0f}px')
S.append(spread('Полли 2023 — второй Новый год в кровати: пасхалки с номерами на арте и список', '#E6DDEE', '#E6DDEE', a +
  head(8, 'Celebrates New Year', 2023, 52, 54, w=360) +
  txt('Why not a second Polly-in-bed, right before New Year again? This time with more easter eggs:', 52, 160, 330, 'story', 'font-size:16.5px') +
  txt(legend(['<i>The Rookie</i> — what I was watching back then',
              'my vice: dirty dishes left in the room (go on, fine me)',
              'my plush octopus from IKEA',
              'LEGO flowers on the shelf',
              'a photo of Mr. Chew',
              'phone on silent. I was badly burned out at work.']), 52, 300, 330, 'x'), fr='#fff'))

# ---------------------------------------------------------------- 7. 2023 against war: quiet black spread
n = bsrc('2023-pigeon-polly-against-war')
a, w, h = art(n, 816 + 58, 0, w=700); a = a.replace('top:0px', f'top:{(816-h)/2:.0f}px')
S.append(spread('Полли 2023 — против войны: тихий чёрный разворот, одна строка', '#111', '#111', a +
  f'<div class="small" style="position:absolute;left:62px;top:70px;color:#999;z-index:20">pigeon polly · no. 9 · 2023</div>'
  + txt('This one is about the war escalating.', 62, 330, 560, 'serif', 'font-size:40px;line-height:1.15;color:#eee')
  + txt('Against war', 62, 440, 400, 'small', 'color:#999'), fl='#666', fr='#666'))

# ---------------------------------------------------------------- 8. 2024 bath: big hand quote left, art right
n = bsrc('2024-pigeon-polly-bath-relax')
a, w, h = art(n, 816, 0, w=816); a = a.replace('top:0px', f'top:{(816-h)/2+40:.0f}px')
S.append(spread('Полли 2024 — ванна: крупная рукописная цитата слева, арт справа', '#DCE8EC', '#2E5A78', a +
  head(10, 'Bath relax', 2024, 62, 54, '#2E5A78') +
  hand('I don’t even like baths. I’m a shower person.', 58, 170, 640, 62, -3, '#2E5A78') +
  txt('But I wanted to show the cliché version of rest. The sponge is real, though — I have that exact one. Polly is watching <i>Friends</i>, my favourite show, and drinking coffee (I have that mug too, by the way).',
      62, 470, 560, 'story', 'font-size:18px'), fr='#DCE8EC'))

# ---------------------------------------------------------------- 9. 2025 autumn: annotated, art left
n = bsrc('2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes')
a, w, h = art(n, 0, 0, h=816, pins=[(46, 46), (66, 4), (55, 61), (26, 72), (33, 52), (36, 13), (73, 22)])
S.append(spread('Полли 2025 — осень, кофе и поезда: арт слева через корешок, пасхалки справа', '#EAD7BE', '#EAD7BE', a +
  head(11, 'Romanticising coffee and trains', 2025, int(w) + 44, 54, w=1632 - int(w) - 80) +
  txt('I adore autumn and wanted to make something cosy.', int(w) + 44, 196, 1632 - int(w) - 90, 'story', 'font-size:16.5px') +
  txt(legend(['pumpkin spice in the mug',
              'fairy lights I decided not to paint — it became my little signature',
              'a jelly — a nod to <i>The Office</i>',
              'and of course, Worm Chips',
              'the orange blanket',
              'a sleep mask: my husband has one, it’s so cute',
              'the train. I love travelling.']), int(w) + 44, 270, 1632 - int(w) - 90, 'x')
  + hand('+ Milka’s tail is in there somewhere', int(w) + 44, 700, 300, 23, -2), fl='#fff'))

# ---------------------------------------------------------------- 10. 2025 NY: annotated, same room as 2023
n = bsrc('2025-pigeon-polly-celebrates-new-year')
a, w, h = art(n, 0, 0, h=816, pins=[(10, 72), (12, 93), (64, 77), (22, 6), (85, 55)]); a = a.replace('left:0px', f'left:{1632-w:.0f}px')
S.append(spread('Полли 2025 — Новый год: пасхалки, «та же комната, что в 2023»', '#2F2B3A', '#2F2B3A', a +
  head(12, 'Celebrates New Year', 2025, 52, 54, '#F1E9DA', 360) +
  txt('Another New Year.', 52, 160, 330, 'story', 'color:#F1E9DA') +
  txt(legend(['cola became Fanta', 'the phone is still on silent', 'Polly is still only making the salads',
              'the snake up top — symbol of the year', '<i>Squid Game</i> had just come out, right there on the laptop']), 52, 230, 330, 'x', 'color:#F1E9DA')
  + hand('same room as 2023. spot what changed →', 52, 640, 300, 26, -3, '#F2B880'), fl='#888', fr='#fff'))

# ---------------------------------------------------------------- 11. 2026 NY: annotated, art left
n = bsrc('2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year')
a, w, h = art(n, 0, 0, h=816, pins=[(54, 79), (80, 79), (63, 95), (77, 61), (86, 33), (8, 36), (33, 11), (25, 87)])
S.append(spread('Полли 2026 — Новый год с Сэмом, Милкой и конём: пасхалки (чайка — муж)', '#E3DCEB', '#E3DCEB', a +
  head(13, 'Polly, Sam, Milka the cat and the Horse of the Year', 2026, int(w) + 40, 54, w=1632 - int(w) - 70).replace('font-size:40px', 'font-size:28px') +
  txt('2026 was full of surprises.', int(w) + 40, 190, 1632 - int(w) - 80, 'story', 'font-size:16.5px') +
  txt(legend(['ribs', 'pancakes', 'fish', 'the cat', 'the seagull on the right is my husband, haha', 'a horse — year of the horse',
              'a McDonald’s <i>Friends</i> figure on the shelf. I actually collected them all!', 'and we’re watching ballet']),
      int(w) + 40, 240, 1632 - int(w) - 80, 'x').replace('margin-bottom:13px', 'margin-bottom:9px'), fl='#fff'))

# ---------------------------------------------------------------- 12. 2026 seven years later: loupes 2019 vs 2026
n = bsrc('2026-pigeon-polly-seven-years-later')
a, w, h = art(n, 0, 0, h=816); a = a.replace('left:0px', f'left:{1632-w:.0f}px')
S.append(spread('Полли 2026 — «Seven years later»: лупы «Diploma I» 2019 → «University application» 2026', '#F0E4E0', '#F0E4E0', a +
  head(14, 'Seven years later', 2026, 60, 54, '#7A3B44') +
  txt('In 2026 life spiralled me right back to applying to university. I got into a second master’s — but I couldn’t combine it with work, so I had to withdraw.', 60, 160, 520, 'story', 'font-size:18px') +
  '<div class="loupe" style="left:70px;top:430px;width:200px;height:200px"><img src="file://' + psrc('polly1_screen') + '"></div>'
  '<div class="loupe" style="left:330px;top:430px;width:200px;height:200px"><img src="file://' + psrc('polly20_screen') + '"></div>'
  + hand('2019', 140, 650, 100, 32, -2) + hand('2026', 400, 650, 100, 32, 2)
  + arrow(272, 500, 60, 40, "M4 20 L52 20 M40 10 L52 20 L40 30"), fr='#fff'))

# ---------------------------------------------------------------- 13. 2026 keeps busy living: centred, one line
n = bsrc('2026-pigeon-polly-keeps-busy-living')
a, w, h = art(n, 0, 0, h=620); a = a.replace('left:0px', f'left:{(1632-w)/2:.0f}px').replace('top:0px', 'top:196px')
S.append(spread('Полли 2026 — «Keeps busy living»: арт по центру, одна фраза сверху', '#E4E8DE', '#E4E8DE', a +
  head(15, 'Keeps busy living', 2026, 62, 50) +
  txt('I left remote work, and now my only rest is sitting on the toilet. Burnout.', 900, 66, 640, 'serif', 'font-size:28px;line-height:1.25')))

# ---------------------------------------------------------------- 14. 2026 drones: comic, art left
n = bsrc('2026-pigeon-polly-and-rat-tuna-are-scared-of-last-news-about-drones-and-hantavirus')
a, w, h = art(n, 0, 0, h=816)
S.append(spread('Полли 2026 — дроны и хантавирус: комикс через корешок, текст справа', '#EEE6D4', '#EEE6D4', a +
  head(16, 'Polly and Tuna the rat vs. the news', 2026, int(w) + 40, 70, w=1632 - int(w) - 70) +
  txt('All these wars, epidemics and drones scare me to death.', int(w) + 40, 250, 1632 - int(w) - 80, 'serif', 'font-size:30px;line-height:1.2')
  + hand('drones + hantavirus, 2026', int(w) + 40, 420, 300, 24, -3), fl='#fff'))

# ---------------------------------------------------------------- 15. 2026 brush water: giant quote
n = bsrc('2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water')
a, w, h = art(n, 816, 0, w=816); a = a.replace('top:0px', f'top:{816-h:.0f}px')
S.append(spread('Полли 2026 — выпила воду из-под кисти: огромная рукописная фраза', '#F5EFE3', '#F5EFE3', a +
  head(17, 'Accidentally drank the brush water', 2026, 62, 54, w=600) +
  hand('All artists do this…', 58, 230, 700, 96, -4) + hand('All of them.', 140, 420, 600, 110, -2, 'var(--ink)')))

# ---------------------------------------------------------------- 16. 2026 fired: art flush right
n = bsrc('2026-pigeon-polly-fired-changing-remote-work-to-office-job-after-6-years')
a, w, h = art(n, 0, 0, h=816); a = a.replace('left:0px', f'left:{1632-w:.0f}px')
S.append(spread('Полли 2026 — уход с удалёнки после 6 лет: арт справа через корешок', '#F2EEE6', '#F2EEE6', a +
  head(18, 'Fired: remote work → office, after 6 years', 2026, 62, 54, w=430) +
  '<div class="serif" style="position:absolute;left:52px;top:250px;font-size:220px;line-height:.8;color:#E2D9C8;z-index:5">6</div>'
  + txt('This is me leaving remote work…<br>after 6 years.', 62, 520, 420, 'serif', 'font-size:30px;line-height:1.2'), fr='#fff'))

# ---------------------------------------------------------------- 17. 2026 fancy life: centred with time stamps
n = bsrc('2026-pigeon-polly-fancy-life')
a, w, h = art(n, 0, 0, h=600); a = a.replace('left:0px', f'left:{(1632-w)/2:.0f}px').replace('top:0px', 'top:110px')
S.append(spread('Полли 2026 — Fancy life, дорога на работу: арт по центру, «по полтора часа утром и вечером»', '#DCDCD6', '#DCDCD6', a +
  head(19, 'Fancy life', 2026, 62, 30).replace('font-size:40px', 'font-size:30px') +
  hand('mornings: ~1.5 h', 70, 730, 300, 34, -2) + hand('evenings: ~1.5 h', 1330, 730, 260, 34, 2) +
  txt('And now every morning I spend about an hour and a half in the company of strange people. And the same again in the evening.', 430, 728, 780, 'story', 'font-size:18px;text-align:center')))

# ---------------------------------------------------------------- 18. 2026 Halloween pair
a1, w1, h1 = art(psrc('lowres_halloween_ready'), 60, 150, w=696)
a2, w2, h2 = art(bsrc('2026-pigeon-polly-is-hiding-something'), 816 + 60, 150, w=696)
S.append(spread('Полли 2026 — два хеллоуинских арта: по одному на страницу (готов к Хеллоуину — нужен оригинал)', '#1E1824', '#1E1824', a1 + a2 +
  '<div class="lowres" style="left:72px;top:162px">low-res preview — need the original from Drive</div>'
  + f'<div class="small" style="position:absolute;left:62px;top:60px;color:#bbb;z-index:20">pigeon polly · no. 20 &amp; 21 · 2026</div>'
  + txt('Two Halloween pieces, because I love Halloween. The bath one turned out great — there’s even a <i>Supernatural</i> poster on the wall. I adore that show.',
        62, 150 + h1 + 36, 690, 'story', 'color:#EDE4F2;font-size:17px')
  + txt('Ready for Halloween', 62, 92, 500, 'serif', 'font-size:30px;color:#F2A65A')
  + txt('Polly is hiding something', 878, 92, 600, 'serif', 'font-size:30px;color:#F2A65A'), fl='#777', fr='#777'))

# ---------------------------------------------------------------- 19. 2026 November: fog page
a, w, h = art(psrc('lowres_november'), 816 + 40, 0, w=736, style='box-shadow:0 20px 40px rgba(0,0,0,.18)')
a = a.replace('top:0px', f'top:{(816-h)/2:.0f}px')
S.append(spread('Полли 2026 — ноябрь, перекрашивает листья в белый: туманный разворот (нужен оригинал)', '#C9CBCB', '#D6D8D7', a +
  f'<div class="lowres" style="left:{816+52}px;top:{(816-h)/2+12:.0f}px">low-res preview — need the original from Drive</div>'
  + head(22, 'Polly takes things into own hands', 2026, 62, 54, '#4E5556', 600) +
  txt('<p>November is a horrible month for me. Everything is grey. Fog. No sun. And no snow either.</p><p>So Polly repaints the last few leaves white — to fake a bit of winter mood.</p>',
      62, 230, 560, 'story', 'color:#3D4344;font-size:21px')
  + '<div style="position:absolute;inset:0 50% 0 0;background:linear-gradient(180deg,rgba(255,255,255,.55),transparent 40%,rgba(255,255,255,.4));z-index:6"></div>'))

# ================================================================ MR. CHEW
def postmark(x, y, txtp, yr, rot=-12, size=150, col='#3B3A55'):
    return (f'<svg style="position:absolute;left:{x}px;top:{y}px;width:{size*2}px;height:{size}px;transform:rotate({rot}deg);z-index:25;opacity:.72" viewBox="0 0 300 150">'
            f'<defs><path id="pm{x}{y}" d="M75 75 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0"/></defs>'
            f'<circle cx="75" cy="75" r="62" fill="none" stroke="{col}" stroke-width="3"/><circle cx="75" cy="75" r="40" fill="none" stroke="{col}" stroke-width="2"/>'
            f'<text font-family="Karla" font-size="13" letter-spacing="3" fill="{col}"><textPath href="#pm{x}{y}">{txtp}</textPath></text>'
            f'<text x="75" y="82" text-anchor="middle" font-family="Fraunces" font-size="22" fill="{col}">{yr}</text>'
            + ''.join(f'<path d="M145 {48+i*14} q15 -8 30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="{col}" stroke-width="3"/>' for i in range(4)) + '</svg>')

# opener with the origin story
a, w, h = art(csrc('2023-mr-chew-australian-postal-snail-introduction'), 816 + 20, 120, w=780)
S.append(spread('Мистер Чу — открывающий разворот с историей: подруга в Австралии, улитки погрызли письма', '#E9DCC4', '#F2EBDD', a +
  '<div class="airmail" style="top:0;z-index:30"></div><div class="airmail" style="bottom:0;z-index:30"></div>'
  '<div class="small" style="position:absolute;left:62px;top:60px;z-index:20">chapter four · the postal snail</div>'
  '<h2 class="serif" style="position:absolute;left:58px;top:84px;font-size:96px;line-height:.9;z-index:20">Mr.<br><span class="it">Chew</span></h2>'
  + txt('<p>A friend of mine moved to Australia and told me that snails had chewed the letters in her mailbox.</p><p>That’s how Mr. Chew was born — a postal snail. (Chew — as in, <i>to chew</i>.)</p>',
        62, 320, 540, 'story', 'font-size:21px')
  + postmark(60, 600, 'RIGA · AUSTRALIA · RIGA ·', '2023', -8)
  + txt('no. 1 · 2023 · Australian postal snail — introduction', 878, 700, 640, 'small'), fl='#888'))

chew = [
  ('2023-mr-chew-be-careful-on-the-road', 'Be careful on the road', 2023),
  ('2023-mr-chew-be-careful-on-the-road-ii', 'Be careful on the road II', 2023),
  ('2023-mr-chew-booklyne-nine-nine-edition', 'Brooklyn Nine-Nine edition', 2023),
  ('2023-mr-chew-delivery', 'Delivery', 2023),
  ('2023-mr-chew-halloween-edition', 'Halloween edition', 2023),
  ('2023-mr-chew-lgbtq-edition', 'LGBTQ+ edition', 2023),
  ('2023-mr-chew-take-away-coffee', 'Take-away coffee', 2023),
  ('2023-mr-chew-coffee-passion', 'Coffee passion', 2023),
  ('2024-mr-chew-celebrates-new-year', 'Celebrates New Year', 2024),
  ('2024-mr-chew-celebrates-valentines-day', 'Celebrates Valentine’s Day', 2024),
  ('2024-mr-chew-gardening-edition', 'Gardening edition', 2024),
  ('2024-mr-chew-steamphunk-edition', 'Steampunk edition', 2024),
  ('2024-mr-chew-rainbow-candy-edition', 'Rainbow Candy edition', 2024),
  ('2024-mr-chew-dnd-edition', 'D&amp;D edition', 2024),
  ('2024-halloween-edition', 'Halloween edition', 2024),
  ('2025-mr-chew-opened-pumpkin-spice-latte-season', 'Opened Pumpkin Spice Latte season', 2025),
  ('2025-mr-chew-travel-edition-can-you-find-polly', 'Travel edition — can you find Polly?', 2025),
  ('2025-sometimes-mr-chew-wants-to-be-retired', 'Sometimes Mr. Chew wants to retire', 2025),
]
CBG = ['#E9DCC4', '#DCE3E8', '#EFD9D2', '#E1E6D6', '#E8E0EE', '#F0E3C8', '#DDE6E3', '#EADBD0', '#E3E3EB']

def white_bg(path):
    im = Image.open(path).convert('L'); w, h = im.size
    return min(im.getpixel(p) for p in [(3, 3), (w-4, 3), (3, h-4), (w-4, h-4)]) > 232

def chew_page(i, side, n, t, yr, no):
    x0 = 0 if side == 'l' else 816
    kind = i % 3
    if white_bg(csrc(n)):          # no box: the snail sits right on the coloured paper
        a, w, h = art(csrc(n), x0 + 30, 0, w=756, style='mix-blend-mode:multiply')
        y = 816 - h - 40 if kind != 1 else 150
        a = a.replace('top:0px', f'top:{y:.0f}px')
        ty = 60 if kind != 1 else y + h + 10
        return (a + f'<div class="no" style="position:absolute;left:{x0+62}px;top:{ty}px;font-size:15px;z-index:20">no. {no} · {yr}</div>'
                  f'<div class="serif it" style="position:absolute;left:{x0+62}px;top:{ty+22}px;width:690px;font-size:44px;line-height:1;z-index:20">{t}</div>')
    if kind == 0:   # big perforated stamp + postmark
        r = ratio(csrc(n)); w = 680; h = w / r
        y = 90
        return (f'<div class="stamp" style="left:{x0+68}px;top:{y}px;width:{w}px;height:{h+26:.0f}px;padding:13px;z-index:10;transform:rotate({-1.2 if side=="l" else 1.2}deg)">'
                f'<img src="file://{csrc(n)}"><span class="val" style="font-size:19px">{yr}</span></div>'
                + postmark(x0 + 470, int(y + h - 50), 'MR CHEW · POST ·', str(yr), 9, 120)
                + f'<div class="no" style="position:absolute;left:{x0+72}px;top:{y+h+70:.0f}px;font-size:15px;z-index:20">no. {no} · {yr}</div>'
                  f'<div class="serif" style="position:absolute;left:{x0+72}px;top:{y+h+92:.0f}px;width:640px;font-size:32px;line-height:1.05;z-index:20">{t}</div>')
    if kind == 1:   # bleed to the page edges at the top
        a, w, h = art(csrc(n), x0, 0, w=816)
        return (a + f'<div class="no" style="position:absolute;left:{x0+62}px;top:{h+44:.0f}px;font-size:15px;z-index:20">no. {no} · {yr}</div>'
                    f'<div class="serif it" style="position:absolute;left:{x0+62}px;top:{h+66:.0f}px;width:690px;font-size:44px;line-height:1;z-index:20">{t}</div>')
    a, w, h = art(csrc(n), x0 + 50, 0, w=716)    # sits low, title above in handwriting
    a = a.replace('top:0px', f'top:{816-h-60:.0f}px')
    return (a + f'<div class="no" style="position:absolute;left:{x0+56}px;top:60px;font-size:15px;z-index:20">no. {no} · {yr}</div>'
              + hand(t, x0 + 52, 86, 680, 44, -2))

for k in range(0, len(chew), 2):
    (n1, t1, y1), (n2, t2, y2) = chew[k], chew[k + 1]
    body = chew_page(k, 'l', n1, t1, y1, k + 2) + chew_page(k + 1, 'r', n2, t2, y2, k + 3)
    S.append(spread(f'Мистер Чу №{k+2}–{k+3}: по арту на страницу', CBG[k // 2 % len(CBG)], CBG[(k // 2 + 3) % len(CBG)], body,
                    fl='#fff' if (k % 3) == 1 else 'var(--mute)', fr='#fff' if ((k + 1) % 3) == 1 else 'var(--mute)'))

html = f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>'
for i, (t, s) in enumerate(S, 1):
    html += f'<div class="spread" id="s{i}" data-title="{t}">{s}</div>'
open(OUT + 'mock.html', 'w').write(html)
json.dump([t for t, _ in S], open(OUT + 'titles.json', 'w'), ensure_ascii=False)
print(len(S), 'spreads; last page', page[0] - 1)
