"""10 approval mockups for Alina's artbook — square 8.5in pages, rendered as spreads."""
import json, os

PREP = '/tmp/claude-0/s/125358087111/scratchpad/ab/prep/'
SITE = '/home/user/website/site/images/'
FONTS = '/home/user/website/artbooks/fonts/'
OUT = '/tmp/claude-0/s/125358087111/mock/'

def P(n): return 'file://' + PREP + n + '.jpg'
def B(n): return 'file://' + SITE + 'bird/' + n + '.jpg'
def C(n): return 'file://' + SITE + 'snail/' + n + '.jpg'

bird = json.load(open('/home/user/website/content/galleries/bird.json'))
snail = json.load(open('/home/user/website/content/galleries/snail.json'))

NOISE = ("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>"
         "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/>"
         "<feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .09 0'/></filter>"
         "<rect width='100%' height='100%' filter='url(%23n)'/></svg>")

CSS = f"""
@font-face{{font-family:Fraunces;src:url(file://{FONTS}fraunces.woff2)}}
@font-face{{font-family:Fraunces;font-style:italic;src:url(file://{FONTS}fraunces-italic.woff2)}}
@font-face{{font-family:Karla;src:url(file://{FONTS}karla-latin-400-normal.woff2)}}
@font-face{{font-family:Karla;font-weight:700;src:url(file://{FONTS}karla-latin-700-normal.woff2)}}
@font-face{{font-family:Karla;font-style:italic;src:url(file://{FONTS}karla-latin-400-italic.woff2)}}
@font-face{{font-family:Caveat;src:url(file://{FONTS}caveat-latin-400-normal.woff2)}}
@font-face{{font-family:Caveat;font-weight:700;src:url(file://{FONTS}caveat-latin-700-normal.woff2)}}
:root{{--paper:#F2EBDD;--ink:#2A231E;--red:#A3322A;--org:#D9622B;--mute:#8A7D70;--in:96px}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#5b5650;padding:40px;font-family:Karla;color:var(--ink)}}
.spread{{width:calc(17*var(--in));height:calc(8.5*var(--in));display:flex;position:relative;margin:0 auto 60px;
  box-shadow:0 30px 60px rgba(0,0,0,.45)}}
.pg{{width:50%;height:100%;position:relative;overflow:hidden;background:var(--paper) url("{NOISE}")}}
.pg.l::after{{content:'';position:absolute;inset:0 0 0 auto;width:60px;background:linear-gradient(90deg,transparent,rgba(0,0,0,.10));pointer-events:none;z-index:50}}
.pg.r::after{{content:'';position:absolute;inset:0 auto 0 0;width:60px;background:linear-gradient(270deg,transparent,rgba(0,0,0,.12));pointer-events:none;z-index:50}}
.full{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
.serif{{font-family:Fraunces;font-weight:400}}
.it{{font-style:italic}}
.hand{{font-family:Caveat;color:var(--red);line-height:1.05}}
.body{{font-size:13.5px;line-height:1.62;letter-spacing:.005em}}
.body p+p{{margin-top:.8em}}
.small{{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--mute)}}
.folio{{position:absolute;bottom:26px;font-size:10px;letter-spacing:.2em;color:var(--mute);z-index:60}}
.l .folio{{left:40px}} .r .folio{{right:40px}}
.tape{{position:absolute;width:110px;height:30px;background:rgba(236,226,196,.78);box-shadow:0 1px 2px rgba(0,0,0,.12);z-index:20}}
.photo{{position:absolute;box-shadow:0 10px 22px rgba(40,25,10,.28),0 2px 4px rgba(0,0,0,.15);background:#fff}}
.photo img{{display:block;width:100%;height:100%;object-fit:cover}}
.pola{{padding:10px 10px 38px}}
.pola .cap{{position:absolute;left:12px;right:12px;bottom:8px;font-family:Caveat;font-size:19px;color:var(--ink)}}
svg.arrow{{position:absolute;overflow:visible;z-index:30}}
.rule{{width:44px;height:2px;background:var(--org)}}
"""

def arrow(x, y, w, h, d, sw=2):
    return (f'<svg class="arrow" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px" viewBox="0 0 {w} {h}">'
            f'<path d="{d}" fill="none" stroke="#A3322A" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>')

spreads = []

# 1 — Cover + back cover
spreads.append(('Обложка и задняя обложка', f'''
<div class="pg l" style="background:#EFE6D6">
  <div style="position:absolute;left:84px;right:84px;top:120px">
    <div class="small">a visual memoir · 2019 — 2026</div>
    <p class="serif" style="font-size:30px;line-height:1.25;margin-top:26px">This is not a book about talent.</p>
    <div class="body" style="margin-top:22px;font-size:14.5px;max-width:520px">
      <p>It's about an egg I drew in July 2019, a persimmon I cried over, a pigeon who moved into my sketchbook and never left — and a few thousand crooked pages in between.</p>
      <p>If you think you need talent to start: I didn't have any either. I just kept going.</p>
    </div>
    <p class="hand" style="font-size:34px;margin-top:30px;transform:rotate(-2deg)">— Alina</p>
  </div>
  <img src="{B('2026-pigeon-polly-keeps-busy-living')}" style="position:absolute;right:84px;bottom:92px;width:230px;border-radius:50%;aspect-ratio:1;object-fit:cover;box-shadow:0 8px 18px rgba(0,0,0,.2)">
  <div class="small" style="position:absolute;left:84px;bottom:96px">Pigeon Polly Art Lab · Riga</div>
</div>
<div class="pg r"><img class="full" src="{P('cover')}"></div>'''))

# 2 — Hello / foreword with selfie
spreads.append(('Вступление: «Hello, it\'s me» + селфи', f'''
<div class="pg l"><img class="full" src="{P('selfie_tired')}" style="object-position:50% 40%;filter:sepia(.25) saturate(.9)">
  <div class="hand" style="position:absolute;left:46px;top:70px;font-size:30px;color:#F6E7D2;transform:rotate(-4deg);width:300px">my “it's 11 pm and I should be asleep” face</div>
  {arrow(150, 150, 200, 160, "M10 10 C 60 90, 120 120, 185 140 M170 128 L186 141 L168 150", 2.4).replace('#A3322A','#F6E7D2')}
</div>
<div class="pg r">
  <div style="position:absolute;left:96px;right:110px;top:132px">
    <div class="small">foreword</div>
    <h1 class="serif" style="font-size:64px;line-height:1;margin-top:16px">Hello,<br><span class="it">it's me.</span></h1>
    <div class="rule" style="margin:30px 0 26px"></div>
    <div class="body" style="max-width:470px">
      <p>I'm Alina. By day I design how people learn. The rest of the time — lunch breaks, phone calls, work meetings, buses — I draw.</p>
      <p>I started in July 2019 with an egg. Not a metaphor: an actual egg, slightly lopsided. Nobody told me I was talented. Honestly, nobody had a reason to.</p>
      <p>Everything here is real — the wobbly first pages, the watercolours I hated, the ones I loved, and the pigeon who became my alter ego.</p>
    </div>
  </div>
  <div class="folio">7</div>
</div>'''))

# 3 — Part opener (typographic, organic cut)
spreads.append(('Открытие главы: PART FOUR', f'''
<div class="pg l">
  <div class="serif" style="position:absolute;left:52px;top:46px;font-size:118px;letter-spacing:.02em;line-height:.9">PART<br>FOUR</div>
  <div style="position:absolute;left:58px;bottom:120px;width:330px">
    <div class="small">2024 — 2026</div>
    <div class="body" style="margin-top:14px">Cafés, cars, trains, a bus with pink glasses in it. The sketchbook stopped being a project and became the place where I live.</div>
  </div>
  <div class="folio">142</div>
</div>
<div class="pg r">
  <img src="{P('cafe')}" style="position:absolute;right:-60px;top:40px;width:640px;height:520px;object-fit:cover;border-radius:58% 42% 47% 53% / 52% 44% 56% 48%">
  <div class="serif it" style="position:absolute;right:56px;bottom:40px;font-size:96px;line-height:.9;text-align:right;color:var(--ink)">everywhere,<br>always</div>
  <div class="hand" style="position:absolute;left:50px;top:70px;font-size:26px;transform:rotate(-5deg);width:180px">11 April 2024 — yellow cup, tart, rain outside</div>
</div>'''))

# 4 — Persimmon story: 2020 (the one I cried over) vs 2025
spreads.append(('История хурмы: май 2020 (та самая) и 2025', f'''
<div class="pg l">
  <div class="small" style="position:absolute;left:66px;top:62px">may 2020 · first watercolours</div>
  <div class="photo" style="left:120px;top:110px;width:560px;height:470px;transform:rotate(-2deg);background:#E9E1D2;display:flex;align-items:center;justify-content:center">
    <div class="small" style="text-align:center;line-height:2">here goes the persimmon<br>from May 2020<br>(photo from the Word file)</div></div>
  <div class="tape" style="left:350px;top:92px;transform:rotate(3deg)"></div>
  <div class="hand" style="position:absolute;left:70px;top:610px;width:640px;font-size:40px;transform:rotate(-1.5deg)">I cried over this persimmon and painted it three or four times.</div>
  <div class="folio">38</div>
</div>
<div class="pg r">
  <div class="photo" style="left:150px;top:70px;width:560px;height:470px;transform:rotate(1.8deg)"><img src="{P('persimmon_pages')}"></div>
  <div class="tape" style="left:380px;top:52px;transform:rotate(-3deg)"></div>
  <div class="small" style="position:absolute;left:90px;top:590px">2025 · same fruit, no tears</div>
  <div class="body" style="position:absolute;left:90px;top:618px;width:520px">Back then every watercolour ended with me, a wet page and the words “never again”. Five years later it's the only thing I paint with.</div>
  <div class="folio">39</div>
</div>'''))

# 5 — Drawing in the gaps (collage)
spreads.append(('Скетчбук в жизни: коллаж с заметками', f'''
<div class="pg l">
  <div class="small" style="position:absolute;left:60px;top:54px">chapter four · drawing in the gaps</div>
  <h2 class="serif" style="position:absolute;left:58px;top:80px;font-size:44px;line-height:1.05;width:420px">Ten minutes<br><span class="it">nobody wanted</span></h2>
  <div class="photo" style="left:300px;top:250px;width:470px;height:460px;transform:rotate(2.5deg)"><img src="{P('car_boat')}"></div>
  <div class="tape" style="left:480px;top:232px;transform:rotate(-4deg)"></div>
  <div class="body" style="position:absolute;left:60px;top:250px;width:210px;font-size:12.5px">Most of my drawings didn't happen in a studio. They happened in cars, buses, trains and queues — in the ten minutes nobody else wanted.</div>
  <div class="hand" style="position:absolute;left:58px;top:560px;width:220px;font-size:25px;transform:rotate(-3deg)">13 Jul 2024 · waiting in the car. The boat was not waiting for me.</div>
  {arrow(230, 600, 90, 50, "M5 20 C 30 40, 60 40, 82 26 M70 20 L83 26 L74 37")}
  <div class="folio">150</div>
</div>
<div class="pg r">
  <div class="photo" style="left:70px;top:60px;width:340px;height:376px;transform:rotate(-3deg)"><img src="{P('bus_ink')}"></div>
  <div class="tape" style="left:180px;top:44px;transform:rotate(2deg)"></div>
  <div class="photo" style="left:440px;top:300px;width:300px;height:408px;transform:rotate(3.5deg)"><img src="{P('train_portrait')}"></div>
  <div class="tape" style="left:540px;top:284px;transform:rotate(-3deg)"></div>
  <div class="hand" style="position:absolute;left:450px;top:80px;width:270px;font-size:25px;transform:rotate(2deg)">bus, 30 Mar 2026 — pink glasses, two rings, one very shiny backpack</div>
  {arrow(395, 130, 70, 50, "M64 10 C 40 6, 20 20, 8 40 M6 26 L8 41 L20 34")}
  <div class="hand" style="position:absolute;left:90px;top:520px;width:300px;font-size:27px;transform:rotate(-2deg)">train, 1 Oct 2026. She never knew. (Sorry.)</div>
  {arrow(330, 560, 110, 40, "M5 20 C 40 30, 80 26, 104 12 M92 6 L105 12 L96 23")}
  <div class="folio">151</div>
</div>'''))

# 6 — Forest full bleed + plein air polaroid
spreads.append(('Пейзаж в обрез на разворот + полароид-селфи', f'''
<div class="pg l"><img src="{P('forest')}" style="position:absolute;left:0;top:0;width:200%;height:100%;object-fit:cover">
  <div class="folio" style="color:#F2EBDD">96</div></div>
<div class="pg r"><img src="{P('forest')}" style="position:absolute;left:-100%;top:0;width:200%;height:100%;object-fit:cover">
  <div style="position:absolute;right:60px;top:58px;width:330px;background:rgba(242,235,221,.9);padding:26px 28px">
    <div class="small">watercolour · landscape</div>
    <p class="serif it" style="font-size:28px;line-height:1.15;margin-top:10px">Some days I go big and quiet.</p>
    <p class="body" style="margin-top:12px;font-size:12.5px">No ink, no people, no deadline. Just layers of green and waiting for the paper to dry — the hardest skill I've learned so far.</p>
  </div>
  <div class="photo pola" style="right:70px;bottom:60px;width:240px;height:330px;transform:rotate(4deg)"><img src="{P('selfie_plein')}" style="height:250px"><div class="cap" style="font-size:17px">and some nights I paint outside, under a street lamp</div></div>
  <div class="tape" style="right:140px;bottom:350px;transform:rotate(-6deg)"></div>
  <div class="folio" style="color:#F2EBDD">97</div>
</div>'''))

# 7 — Goat Town process
spreads.append(('Город коз: от линии до цвета', f'''
<div class="pg l">
  <div class="small" style="position:absolute;left:60px;top:54px">2026 · goat town</div>
  <h2 class="serif" style="position:absolute;left:58px;top:80px;font-size:50px;line-height:1">What if every<br>window had<br><span class="it" style="color:var(--org)">a goat in it?</span></h2>
  <div class="photo" style="left:380px;top:46px;width:380px;height:450px;transform:rotate(-1.5deg)"><img src="{P('goat_line')}"></div>
  <div class="photo" style="left:60px;top:430px;width:400px;height:270px;transform:rotate(1.5deg)"><img src="{P('goat_mid')}"></div>
  <div class="hand" style="position:absolute;left:500px;top:520px;width:250px;font-size:26px">01 — one pen, many windows<br>02 — first washes, many goats</div>
  <div class="folio">178</div>
</div>
<div class="pg r"><img class="full" src="{P('goat_final')}" style="object-position:50% 40%">
  <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(transparent,rgba(30,20,15,.75))"></div>
  <div class="hand" style="position:absolute;left:48px;bottom:34px;font-size:32px;color:#F6E7D2">03 — done. It became my 2027 calendar.</div>
</div>'''))

# 8 — Index Polly & Chew
pages_b = list(range(12, 12 + 20 * 9, 9))
pages_c = list(range(60, 60 + 19 * 8, 8))
FIX = {
 'Pigeon Polly, Sam, Milka cat and Horse of the year celebrates New Year': 'New Year with Sam, Milka the cat and the Horse of the Year',
 'Pigeon Polly and rat Tuna are scared of last news about drones and hantavirus': 'Polly and Tuna the rat, scared of the latest news',
 'Pigeon Polly accidentaly drinked brush-watercolor water': 'Accidentally drinks the brush water',
 'Pigeon Polly Fired, changing remote work to office job after 6 years': 'Fired: from remote work to an office after 6 years',
 'Pigeon Polly celebrates New Year first time in the bed': 'Celebrates New Year in bed for the first time',
 'Pigeon Polly romantizing coffee and trains in autumn vibes': 'Romanticising coffee, trains and autumn',
 'Pigeon Polly thinking about relocation to Mars': 'Thinking about moving to Mars',
 'Mr.Chew Booklyne Nine-Nine edition': 'Brooklyn Nine-Nine edition',
 'Mr.Chew Steamphunk edition': 'Steampunk edition',
 'Mr.Chew - Australian postal snail introduction': 'Meet the Australian postal snail',
 'Mr.Chew DND edition': 'Dungeons & Dragons edition',
}
def rows(items, pages, strip):
    out = []
    for x, p in zip(items, pages):
        cap = x['caption']; yr = cap[1:5]; t = FIX.get(cap[7:]) or cap[7:].replace(strip, '').strip(' -,') or cap[7:]
        t = t[0].upper() + t[1:]
        out.append(f'<div style="display:flex;gap:10px;align-items:baseline;font-size:12.2px;line-height:1.75">'
                   f'<span style="color:var(--mute);width:36px">{yr}</span><span style="flex:1">{t}</span>'
                   f'<span style="flex:0 0 auto;border-bottom:1px dotted #b9ab98;width:30px"></span><span class="serif" style="width:26px;text-align:right">{p}</span></div>')
    return ''.join(out)
spreads.append(('Отдельное содержание: все Полли и все Чу', f'''
<div class="pg l">
  <img src="{B('2019-pigeon-polly-writing-diploma')}" style="position:absolute;left:60px;top:60px;width:150px;height:150px;border-radius:50%;object-fit:cover;object-position:62% 70%">
  <div style="position:absolute;left:240px;top:86px"><div class="small">index of characters</div>
    <h2 class="serif" style="font-size:46px;line-height:1;margin-top:8px">Pigeon <span class="it">Polly</span></h2></div>
  <div style="position:absolute;left:62px;right:70px;top:240px">{rows(sorted(bird,key=lambda x:x['caption']), pages_b, 'Pigeon Polly')}</div>
  <div class="folio">4</div>
</div>
<div class="pg r">
  <img src="{C('2023-mr-chew-australian-postal-snail-introduction')}" style="position:absolute;right:60px;top:60px;width:150px;height:150px;border-radius:50%;object-fit:cover">
  <div style="position:absolute;left:70px;top:86px"><div class="small">index of characters</div>
    <h2 class="serif" style="font-size:46px;line-height:1;margin-top:8px">Mr. <span class="it">Chew</span></h2></div>
  <div style="position:absolute;left:70px;right:62px;top:240px">{rows(sorted(snail,key=lambda x:x['caption']), pages_c, 'Mr.Chew')}</div>
  <div class="folio">5</div>
</div>'''))

# 9 — Polly feature
spreads.append(('Полли: большой арт + первая Полли', f'''
<div class="pg l" style="background:#E9DFF0 url('{NOISE}')">
  <div class="small" style="position:absolute;left:66px;top:62px">pigeon polly · 2019 — 2026</div>
  <h2 class="serif it" style="position:absolute;left:58px;top:90px;font-size:120px;line-height:.9;color:#4A3566">Polly</h2>
  <div class="body" style="position:absolute;left:68px;top:250px;width:330px">
    <p>Polly arrived in 2019 and never left. She celebrates New Year, gets fired, thinks about moving to Mars, drinks the brush water.</p>
    <p>She lives the year with me — usually with more feathers and fewer regrets.</p></div>
  <div class="photo pola" style="left:430px;top:330px;width:320px;height:300px;transform:rotate(-3deg)"><img src="{B('2019-pigeon-polly-writing-diploma')}" style="height:252px"><div class="cap">2019 — the very first Polly</div></div>
  <div class="tape" style="left:540px;top:314px;transform:rotate(4deg)"></div>
  <div class="folio">12</div>
</div>
<div class="pg r"><img class="full" src="{B('2026-pigeon-polly-seven-years-later')}">
  <div style="position:absolute;right:40px;bottom:40px;background:rgba(242,235,221,.92);padding:10px 16px" class="small">2026 · Polly, seven years later</div>
</div>'''))

# 10 — Chew feature (mosaic + snail trail)
spreads.append(('Мистер Чу: мозаика разного размера', f'''
<div class="pg l">
  <div class="small" style="position:absolute;left:62px;top:56px">mr. chew · postal snail · since 2023</div>
  <h2 class="serif" style="position:absolute;left:58px;top:82px;font-size:58px;line-height:.95">Mr. Chew<br><span class="it" style="font-size:40px">delivers. Slowly.</span></h2>
  <div class="photo" style="left:62px;top:280px;width:420px;height:280px"><img src="{C('2023-mr-chew-australian-postal-snail-introduction')}"></div>
  <div class="photo" style="left:510px;top:200px;width:250px;height:170px"><img src="{C('2024-mr-chew-dnd-edition')}"></div>
  <div class="photo" style="left:510px;top:395px;width:250px;height:170px"><img src="{C('2024-mr-chew-gardening-edition')}"></div>
  <div class="body" style="position:absolute;left:64px;top:600px;width:420px;font-size:12.5px">Coffee, Halloween, Dungeons &amp; Dragons, gardening — whatever the season asks, he shows up. Late, but he shows up.</div>
  {arrow(480, 600, 290, 120, "M0 60 C 60 10, 120 110, 180 60 S 260 20, 285 70", 2).replace('stroke-linecap','stroke-dasharray="2 9" stroke-linecap')}
  <div class="folio">60</div>
</div>
<div class="pg r">
  <div class="photo" style="left:40px;top:60px;width:470px;height:305px"><img src="{C('2025-mr-chew-travel-edition-can-you-find-polly')}"></div>
  <div class="photo" style="left:535px;top:60px;width:225px;height:150px"><img src="{C('2023-mr-chew-coffee-passion')}"></div>
  <div class="photo" style="left:535px;top:225px;width:225px;height:140px"><img src="{C('2024-mr-chew-steamphunk-edition')}"></div>
  <div class="photo" style="left:40px;top:390px;width:340px;height:225px"><img src="{C('2025-mr-chew-opened-pumpkin-spice-latte-season')}"></div>
  <div class="photo" style="left:405px;top:390px;width:355px;height:225px"><img src="{C('2025-sometimes-mr-chew-wants-to-be-retired')}"></div>
  <div class="hand" style="position:absolute;left:50px;top:640px;font-size:26px">psst — Polly is hiding in the travel one. Find her.</div>
  <div class="folio">61</div>
</div>'''))

html = f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>'
for i, (t, s) in enumerate(spreads, 1):
    html += f'<div class="spread" id="s{i}" data-title="{t}">{s}</div>'
open(OUT + 'mock.html', 'w').write(html)
json.dump([t for t, _ in spreads], open(OUT + 'titles.json', 'w'), ensure_ascii=False)
print(len(spreads), 'spreads')
