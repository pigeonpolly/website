"""Book 1 — CROOKED FIRST. Watercolour & liner sketchbook, behind the scenes.
KDP paperback 8.5 x 8.5 in, premium colour, bleed. python3 artbooks/crooked_first.py
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Book, img, slot, palette, esc, ROOT

ACC = '#b4532a'   # rust
INK = '#231f20'
EXTRA = """
.fill{background:#fff1a8;padding:0 .03in;border-radius:2px}
.opener{justify-content:flex-end}
.opener h1{color:#fff;font-size:40pt}
.opener .kicker{color:#ffe2c9}
.opener p{color:#fff6ee;font:italic 400 12pt/1.4 Fraunces,serif;max-width:5.2in}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(35,31,32,0) 35%,rgba(35,31,32,.78) 100%)}
.stage{display:flex;flex-direction:column;gap:.06in;flex:1;min-height:0}
.stage .n{font:700 7.5pt Karla;letter-spacing:.2em;color:#ACC;text-transform:uppercase}
.mix{display:flex;align-items:center;gap:.08in;margin:.04in 0 .1in}
.mix b{width:.42in;height:.42in;border-radius:50%;display:inline-block}
.mix span{font:400 9pt Karla;color:#5b524d}
.mix em{font:700 12pt Karla;color:#8a7f78;font-style:normal}
.grid-blank{display:grid;grid-template-columns:repeat(6,1fr);gap:.12in;flex:1}
.grid-blank div{border:1px solid #cfc4bc;border-radius:.05in}
.toc li{display:flex;justify-content:space-between;font:400 11pt Fraunces,serif;padding:.07in 0;border-bottom:1px dotted #cfc4bc}
.toc li span:last-child{font-family:Karla;color:#8a7f78}
""".replace('#ACC', ACC)

PK = {  # short key -> palettes.json key
    'polly2019': '2019-pigeon-polly-writing-diploma', 'polly-7years': '2026-pigeon-polly-seven-years-later',
    'polly-hiding': '2026-pigeon-polly-is-hiding-something',
    'polly-fired': '2026-pigeon-polly-fired-changing-remote-work-to-office-job-after-6-years',
    'polly-water': '2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water',
    'polly-busy': '2026-pigeon-polly-keeps-busy-living',
    'polly-ny2026': '2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year',
    'polly-trains': '2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes',
    'polly-fancy': '2026-pigeon-polly-fancy-life',
    'polly-tuna': '2026-pigeon-polly-and-rat-tuna-are-scared-of-last-news-about-drones-and-hantavirus',
    'chew-psl': '2025-mr-chew-opened-pumpkin-spice-latte-season', 'chew-travel': '2025-mr-chew-travel-edition-can-you-find-polly',
    'chew-retired': '2025-sometimes-mr-chew-wants-to-be-retired', 'chew-dnd': '2024-mr-chew-dnd-edition',
    'chew-steam': '2024-mr-chew-steamphunk-edition', 'chew-garden': '2024-mr-chew-gardening-edition',
    'chew-coffee': '2023-mr-chew-coffee-passion', 'chew-hw': '2024-halloween-edition',
    'pump-cup': 'halloween-cup', 'pump-blue': 'halloween-in-blue', 'pump-lady': 'halloween-lady', 'pump-moustache': 'halloween-poirot',
}


def pk(k):
    if k.startswith('sk'):
        return 'sketchbook-%d' % int(k[2:])
    return PK.get(k, k)


def I(k):
    return 'img/%s.jpg' % k


b = Book('crooked-first', 'Crooked First', 8.5, 8.5,
         dict(inside=0.8, outside=0.6, top=0.65, bottom=0.75), ACC, '#fffdf9', EXTRA, runhead='Crooked First')


def art(k, kicker, title, note, story='', chips=True, runhead=None):
    """One artwork per page: kicker, title, picture, palette chips, margin note, short story."""
    st = f'<p class="small" style="margin-top:.08in">{story}</p>' if story else ''
    b.add(f'<div class="kicker">{kicker}</div><h3>{title}</h3>'
          + img(I(k), chips=palette(pk(k)) if chips else None, style='flex:1') +
          f'<div class="note" style="margin-top:.08in">{note}</div>{st}', runhead=runhead)


def pair(k1, k2, kicker, title, n1, n2, runhead=None):
    b.add(f'<div class="kicker">{kicker}</div><h3>{title}</h3>'
          f'<div class="cols grow">'
          f'<div class="fig">{img(I(k1), style="flex:1")}<div class="note">{n1}</div></div>'
          f'<div class="fig">{img(I(k2), style="flex:1")}<div class="note">{n2}</div></div></div>', runhead=runhead)


def opener(k, kicker, title, text, pos='center'):
    b.add(f'<div class="opener" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end">'
          f'<div class="kicker">{kicker}</div><h1>{title}</h1><p>{text}</p></div>',
          folio=False, bleed=f'<div style="position:absolute;inset:0;background:url({I(k)}) {pos}/cover no-repeat"></div><div class="shade"></div>')


def text(kicker, title, body, runhead=None, dropcap=False):
    b.add(f'<div class="kicker">{kicker}</div><h2>{title}</h2>' + body, runhead=runhead)


# ================= FRONT MATTER =================
b.add(f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center">'
      f'<div class="kicker">Alina Otkinska · Pigeon Polly Art Lab</div>'
      f'<h1 style="font-size:46pt">Crooked First</h1>'
      f'<p class="lede">A watercolour &amp; liner sketchbook.<br>Behind the scenes, swatches, and honest margin notes.</p>'
      f'<div style="height:2.6in;margin-top:.3in">{img(I("sk22"), style="height:100%")}</div></div>', folio=False)

b.add('<div style="flex:1"></div><div class="small">'
      '<p><b>Crooked First</b><br>A watercolour &amp; liner sketchbook. Behind the scenes, swatches, and honest margin notes.</p>'
      '<p>Text and artwork © 2026 Alina Otkinska. All rights reserved. No part of this book may be reproduced without written permission, '
      'except short quotes in reviews — and you drawing your own crooked cubes, which is the whole point.</p>'
      '<p>Every artwork in this book is painted and drawn by hand, on paper, with real paint and real liners. No AI image generation was used for any of the art. '
      'Colour chips next to the paintings are digital colour notes picked from the scans — handy for mixing, not a substitute for swatching.</p>'
      '<p>Paint and paper brands are mentioned because I use them, not because anyone paid me. Nobody did. I checked.</p>'
      '<p>ISBN: <span class="fill">assigned by KDP</span><br>First edition, <span class="fill">2027</span><br>Independently published · Riga, Latvia</p>'
      '<p>pigeonpolly.com</p></div>', folio=False)

TOC = [('Intro: I Thought You Needed Talent', 5), ('How to Read This Book', 9), ('1 · Gear &amp; Swatches', 10),
       ('2 · Crooked First: How a Drawing Grows Up', 20), ('3 · Things', 30), ('4 · Streets', 40),
       ('5 · Tables, Rooms &amp; Small Celebrations', 48), ('6 · Characters &amp; Lore', 54), ('Your Turn', 74), ('About the Author', 77)]
b.add('<div class="kicker">Contents</div><h2>What\'s inside</h2><ul class="clean toc" style="margin-top:.15in">'
      + ''.join(f'<li><span>{t}</span><span>{n}</span></li>' for t, n in TOC) + '</ul>'
      '<div class="grow"></div><p class="note dark" style="text-align:right">page numbers are real. the order of reading is up to you.</p>', folio=False)
TOC_PAGE = len(b.pages) - 1

b.add('<div style="flex:1;display:flex;flex-direction:column;justify-content:center">'
      '<p style="font:italic 500 26pt/1.2 Fraunces,serif;color:#231f20">“Talent is a marketing trick.”</p>'
      '<p class="note" style="font-size:20pt">— me, after about two hundred cubes</p></div>', folio=False)

# ================= INTRO =================
S_INTRO = len(b.pages) + 1
text('Intro', 'I Thought You Needed Talent',
     '<p class="lede">For a long time I was sure drawing was something you get issued at birth, like freckles or perfect pitch.</p>'
     '<p class="dropcap">Some people got the box with the pencils in it. I got other boxes. So I didn\'t draw. Not in a dramatic, '
     'tragic-artist way — I just quietly filed it under “not for me”, somewhere between skiing and understanding jazz.</p>'
     '<p>The logic was airtight. People who can draw were drawing horses at the age of five. I was not drawing horses at five. '
     'Therefore: no talent, case closed, let\'s go and do something useful.</p>'
     '<p>What I didn\'t notice is that the kids drawing horses at five were also drawing horses at six, seven, eight and nine. '
     'Several thousand horses later, everybody called it talent. Nobody called it “several thousand horses”, because that sounds less magical '
     'and is much harder to put on a poster.</p>'
     '<p>Eventually curiosity beat embarrassment, by a very small margin. I bought a cheap sketchbook and started exactly where every drawing '
     'tutorial on the internet tells you to start, and where nobody actually wants to start: circles. Then cubes.</p>', runhead='Intro')

text('Intro', 'Circles, cubes, and a lunch break',
     '<p>I drew them at work, in my lunch break. Sandwich on one side, sketchbook on the other, a pen that was definitely meant for signing '
     'documents. Thirty minutes. Circles that were supposed to be round. Cubes that were supposed to stand. Spheres that came out looking '
     'like potatoes with ambitions.</p>'
     '<p>It was not inspiring. Nobody walked past and gasped. There were no sunsets, no Paris, no linen apron. There was a desk, '
     'a clock, and a cube leaning to the left like it had had a long night.</p>'
     '<p>And here\'s the slightly annoying part: it worked. Not because the cubes were good. Because there were a lot of them. '
     'Somewhere around cube number two hundred, the two hundred and first stopped leaning. I didn\'t become talented in between. '
     'I just did enough cubes for my hand to stop arguing with my eyes.</p>'
     '<p>Then I moved from cubes to mugs, because a mug is a cylinder with a job. From mugs to the coffee machine. From the coffee machine to the street outside. '
     'The circles never fully left. They\'re hiding inside every teapot, every snail shell and every pigeon in this book.</p>'
     '<div class="grow"></div><p class="note">if you\'re in your lunch break right now — hi. you have time for three circles.</p>', runhead='Intro')

text('Intro', 'And then a pigeon showed up',
     '<p>In 2019 I was writing my thesis and doing everything possible not to write my thesis. In the margins, a pigeon appeared. '
     'Slightly grumpy, very busy, clearly also not writing a thesis. That was the first Pigeon Polly — you\'ll find her on the next page, '
     'with all her original wobbles.</p>'
     '<p>Polly stayed. Then came Mr. Chew, a snail who takes his coffee seriously, a family with pumpkins for heads, and eventually '
     'an entire island with its own holidays and syrup tax. That\'s what happens when you give a character a cup of coffee — they move in.</p>'
     '<p>My day job, for the record, is designing how people learn: online courses, learning experiences, the boring-but-important structure behind them. '
     'Which is mildly embarrassing, because the main thing I know professionally is the thing it took me years to apply to myself: '
     'people don\'t learn from talent. They learn from small, repeated, slightly boring attempts, with some feedback, and a reason to come back tomorrow.</p>'
     '<p>This book is my feedback, laid out flat. Not the “best of”. The backstage. Pages I would normally crop, the swatches, the mixes, '
     'the crooked first versions, and the notes I write to myself in the margins when nobody\'s supposed to be reading.</p>'
     '<div class="grow"></div><p class="note dark" style="text-align:right">— Alina, Riga</p>', runhead='Intro')

art('polly2019', 'Exhibit A · 2019', 'The very first Pigeon Polly',
    'drawn instead of a thesis. the thesis got written too. eventually. the pigeon got a career.',
    'Look at the desk: the stack of papers, the cup, the “Diploma” mood. The proportions wander off, the lines are cautious, the shadows were added because I\'d read somewhere that you\'re supposed to have shadows. I keep this one on purpose. Every time I think I haven\'t improved, I open this page and feel better.',
    runhead='Intro')

text('Before we start', 'How to read this book',
     '<p>There are no rules, but there is a system, because I can\'t help myself.</p>'
     '<ul class="clean">'
     '<li><b>Margin notes</b> — <span class="note" style="font-size:13pt">handwritten-looking lines like this</span>. That\'s me talking to myself. Mostly honest, occasionally rude.</li>'
     '<li><b>Colour chips</b> under the paintings — six colours picked from each scan, with names and HEX codes. Use them to see what a palette is made of, or to steal it. I don\'t mind.</li>'
     '<li><b>Stages</b> — in chapter 2 you\'ll see drawings growing up: from a crooked pencil scribble to liner to paint.</li>'
     '<li><b>Shadows on the left</b> — you\'ll notice most of my light comes from the top right and most of my shadows fall left. That\'s not a manifesto. It\'s a habit that turned into a style when I wasn\'t looking.</li>'
     '<li><b>Greys that aren\'t grey</b> — I almost never use black or grey from a tube. The dark corners are mixed right on the paper. Chapter 1 explains how, with recipes.</li>'
     '</ul><div class="grow"></div>'
     '<p class="note">and if you want to paint along — the last chapter has homework. gentle homework. lunch-break sized.</p>')

# ================= 1 · GEAR & SWATCHES =================
S_GEAR = len(b.pages) + 1
opener('sk21', 'Chapter 1', 'Gear &amp; Swatches', 'What\'s actually on my desk, what I\'d buy again, and how a grey gets made without ever opening a tube of grey.')

text('Gear', 'The kit, honestly',
     '<p class="lede">The internet will tell you that you need forty-eight colours, three sable brushes and paper handmade by monks. You don\'t.</p>'
     '<div class="cols"><div>'
     '<h3>Paint</h3><p>Mijello Mission Gold — and only Mission Gold. The pans live in an old Schmincke retro tin, purely because the tin is prettier. Yes, it confuses people in photos. No, I\'m not switching. '
     'Twelve colours is plenty. Most of my paintings use five or six — the chips under each picture are the proof.</p>'
     '<h3>Liners</h3><p>Waterproof pigment liners, sizes 0.1–0.5, plus one brush pen for the heavy lines. Mine: <span class="fill">brand</span>. '
     'The only rule: it must survive water. Test it before you paint over a whole street of lovely lines and watch them turn into a puddle.</p>'
     '</div><div>'
     '<h3>Brushes</h3><p>Two or three round synthetics, one flat for skies, one old wreck for masking fluid and bad decisions. '
     'Mine: <span class="fill">brand / sizes</span>. A good round brush with a sharp tip does 90% of the work.</p>'
     '<h3>Paper</h3><p>Sketchbooks with watercolour or mixed-media paper — you\'ll see their spines and rubber bands in the photos. '
     'Mine: <span class="fill">brand, gsm</span>. Thin paper buckles, and that\'s fine; buckled paper is evidence of a life lived.</p>'
     '<h3>Pencil &amp; eraser</h3><p>Any HB pencil, a kneaded eraser. The pencil sketch is for me, not for you. That\'s why it\'s crooked.</p>'
     '</div></div>'
     '<div class="grow"></div><p class="note">the most important tool is a jar of water you won\'t drink. see chapter 6 for what happens otherwise.</p>')

art('sk22', 'Gear', 'The working palette, in its natural habitat',
    'a clean palette is a palette that hasn\'t been used yet.',
    'This is what the desk looks like mid-painting: the pan set open, the mixing wells full of mud, a sketchbook drying next to it. '
    'I don\'t wash the mixing area between paintings. Yesterday\'s mud is today\'s shadow — half of my best greys started their careers there.')

# swatch chart from all paintings' palettes
allc = {}
for k in ['sk05', 'sk07', 'sk08', 'sk11', 'sk14', 'sk17', 'sk20', 'polly-hiding', 'polly-trains', 'chew-psl', 'chew-garden', 'pump-blue']:
    for c in palette(pk(k)):
        allc.setdefault(c['en'], c)
chips = list(allc.values())[:48]
b.add('<div class="kicker">Swatches</div><h3>Colours that keep showing up</h3>'
      '<p class="small">Picked from the paintings in this book — not paint names, but what actually ended up on the paper after mixing, layering and the occasional accident. '
      'Think of it as the menu, not the recipe.</p>'
      '<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:.09in .07in;margin-top:.08in">'
      + ''.join(f'<div class="chip"><b style="height:.42in;background:{c["hex"]}"></b>{esc(c["en"])}<br>{c["hex"]}</div>' for c in chips) +
      '</div><div class="grow"></div><p class="note">notice how few of them are “pure”. that\'s the point.</p>')

b.add('<div class="kicker">Swatches</div><h3>The tin, mid-painting</h3>'
      + img(I('goat-10'), style='flex:1') +
      '<div class="note" style="margin-top:.1in">mission gold in a schmincke tin. a disguise worthy of a detective snail.</div>'
      '<p class="small">How I swatch: a strip per colour, painted at full strength and dragged out with water until it almost disappears. Write the name and the pigment code underneath, in pencil. '
      'Then — the important part — a little patch where the colour crosses a liner line. Now you know which colours are transparent enough to paint over ink, and which ones sit on top like a duvet. '
      'Swatching is boring. Not swatching is more boring: you spend twenty minutes looking for the “nice blue” that turns out to be two blues.</p>')

art('desk-spring', 'Gear', 'The desk, honestly',
    'laptop, mouse, two palettes, one painting. the painting is the only thing on this desk that isn\'t judging me.',
    'Wild strawberries in progress (the finished page is in chapter 3). This is what “a sketching day” looks like: no studio, no easel — a kitchen-table setup that gets packed away when dinner needs the table.')

def mixrow(a, an, bb, bn, r, rn):
    return (f'<div class="mix"><b style="background:{a}"></b><span>{an}</span><em>+</em><b style="background:{bb}"></b>'
            f'<span>{bn}</span><em>=</em><b style="background:{r}"></b><span><b>{rn}</b></span></div>')

text('Swatches', 'Greys that aren\'t grey',
     '<p>Tube grey and tube black are honest colours with no personality. They sit on paper like a wet pavement. '
     'A grey mixed from two opposite colours keeps breathing: a little warm on one side, a little cool on the other.</p>'
     + mixrow('#2f3f8f', 'Ultramarine', '#9a4a24', 'Burnt Sienna', '#5d5458', 'my everyday grey')
     + mixrow('#2f3f8f', 'Ultramarine', '#5a3a26', 'Burnt Umber', '#2f2a2c', 'almost-black')
     + mixrow('#b5304a', 'Crimson', '#2c6b4f', 'Phthalo-ish green', '#3a2f33', 'deep shadow')
     + mixrow('#6b3f8a', 'Violet', '#c9962f', 'Yellow Ochre', '#7a6a62', 'warm stone')
     + mixrow('#1f5d8c', 'Indigo-ish blue', '#b65a2c', 'Orange', '#4a4a4e', 'storm cloud')
     + '<p class="small" style="margin-top:.06in">The chips are approximations for the printed page. Your pigments will behave slightly differently — that\'s why you swatch your own.</p>'
     '<div class="grow"></div><p class="note">more blue = cool grey. more brown = warm grey. more water = fog. that\'s it, that\'s the masterclass.</p>')

text('Swatches', 'Mixing on the paper, not in the palette',
     '<p>Most of my darks are mixed directly on the sheet. I drop the first colour into a wet area, then touch the second one into it while it\'s still shiny, '
     'and let them argue. Where they meet, you get the grey. Where they don\'t, you get a little hint of each colour on its own. '
     'That\'s the “chromatic” part — the shadow still remembers what it was made of.</p>'
     '<h3>The procedure</h3>'
     '<p><b>1. Wet the shape</b> with clean water or a very pale first wash.<br>'
     '<b>2. Drop in colour A</b> — usually the blue — where the shadow is deepest.<br>'
     '<b>3. Touch in colour B</b> — the warm one — at the edge, while it\'s still wet.<br>'
     '<b>4. Hands off.</b> Don\'t stir. Stirring turns two opinions into one mud.<br>'
     '<b>5. Tilt the sketchbook</b> if you want the dark to pool on one side. I tilt it left. Of course I do.</p>'
     '<h3>When it goes wrong</h3>'
     '<p>Cauliflower bloom? Call it texture. Too light? Second layer when dry. Too dark? Lift with a damp brush and a tissue, then stop touching it, '
     'because a third attempt is how the paper gets a hole.</p>'
     '<div class="grow"></div><p class="note">“hands off” is the hardest part of watercolour and also of life.</p>')

text('Swatches', 'Shadows on the left (a confession)',
     '<p>If you flip through this book you\'ll notice a pattern: the light falls from the top right, and the shadows pile up on the left. '
     'Mugs, houses, snails, pigeons — all of them lean their darkness westwards.</p>'
     '<p>I\'d love to tell you this is a deep artistic decision. It started as a habit and stayed because it works: when the dark side is always '
     'on the same side, the whole sketchbook feels lit by one sun, even though the pages were painted months apart in different rooms.</p>'
     '<h3>How I build a deep shadow</h3>'
     '<p><b>Layer 1</b> — the local colour, pale. The mug is red, so: pale red.<br>'
     '<b>Layer 2</b> — when it\'s dry, the shadow shape in a mixed grey (blue + the complement of the object). Red mug → blue + green-ish grey.<br>'
     '<b>Layer 3</b> — the darkest accents only where two things touch: under the mug, inside the handle, in the corner of a window. '
     'This is where the almost-black lives. Small, but very confident.<br>'
     '<b>Layer 4</b> — the liner. Some lines stay, some I deliberately leave out on the light side, so the edge “dissolves”.</p>'
     '<p>High contrast is not about how dark the darks are. It\'s about how brave you are about leaving the light parts alone.</p>'
     '<div class="grow"></div><p class="note">white paper is a colour. the most expensive one. don\'t paint over it out of anxiety.</p>')

text('Gear', 'Things I paid for so you don\'t have to',
     '<ul class="clean">'
     '<li><b>The big set.</b> I used about nine colours out of it. The rest are a very expensive rainbow for the shelf.</li>'
     '<li><b>“Waterproof” liners that weren\'t.</b> Test every pen with a wet brush before it goes anywhere near a finished drawing.</li>'
     '<li><b>Fancy paper for practice.</b> Expensive paper makes you scared to ruin it, and scared people draw stiff. Practise on cheap, finish on good.</li>'
     '<li><b>Tiny brushes for “detail”.</b> A big round brush with a good tip does details better than a tiny brush does anything.</li>'
     '<li><b>Masking fluid on bad paper.</b> It took the paper with it. Both left together, like a couple who decided to go to the shop and never came back.</li>'
     '<li><b>Waiting for the right mood.</b> The mood shows up about ten minutes after you start, never before.</li>'
     '</ul><div class="grow"></div><p class="note">cheapest upgrade in watercolour: a second water jar. one dirty, one clean.</p>')

b.add('<div class="kicker">Your swatches</div><h3>Practice grid</h3>'
      '<p class="small">This paper is not watercolour paper — it will hate water. Use coloured pencils, a pencil, or a pen: write the name of a colour you own in each square, '
      'and its opposite underneath. Then go and mix every pair on real paper. Congratulations, you\'ve made a grey chart.</p>'
      '<div class="grid-blank">' + '<div></div>' * 36 + '</div>'
      '<p class="note" style="margin-top:.08in">yes, you\'re allowed to draw in this book. that\'s what it\'s for.</p>')

# ================= 2 · CROOKED FIRST =================
S_EVO = len(b.pages) + 1
opener('sk03', 'Chapter 2', 'Crooked First', 'How a drawing grows up: from a pencil scribble I wouldn\'t show my mum, through liner, to paint. Every finished piece was ugly at some point. Here\'s the proof.')

pair('polly2019', 'polly-7years', 'Evolution · seven years', 'Same pigeon, same thesis energy',
     '2019. the lines ask permission. the shadows are a rumour. the pigeon is cute because i didn\'t know how to make it anything else.',
     '2026. same desk joke, seven years later. darker darks, braver colour, and she finally has a diploma on the wall.')

text('Evolution', 'What actually changed in seven years',
     '<p>Put the two pigeons next to each other and it\'s tempting to say “talent woke up”. It didn\'t. Here\'s the boring list of what changed:</p>'
     '<ul class="clean">'
     '<li><b>Contrast.</b> In 2019 the darkest dark was mid-grey. In 2026 there are real darks — mixed, not black — and the light parts are left alone.</li>'
     '<li><b>Shapes before details.</b> The old Polly was built from details outwards. The new one is a big simple shape first, and only then a beak.</li>'
     '<li><b>Mixing on paper.</b> Look at the wall and the shadows: several colours touching, not one flat wash.</li>'
     '<li><b>Line weight.</b> The early line is the same thickness everywhere, like a cautious fence. The new one gets heavy in the shadows and nearly disappears in the light.</li>'
     '<li><b>Lore.</b> The old drawing is a pigeon at a desk. The new one is a scene from someone\'s life. That\'s not drawing skill, that\'s seven years of knowing who she is.</li>'
     '</ul><div class="grow"></div><p class="note">none of this is talent. it\'s just a lot of pigeons.</p>')

b.add('<div class="kicker">Stage zero</div><h3>The pages nobody posts</h3>'
      '<div class="cols grow">'
      f'<div class="fig">{img(I("sk01"), style="flex:1")}<div class="note">people on public transport, from memory. memory is not a reliable witness.</div></div>'
      f'<div class="fig">{img(I("sk02"), style="flex:1")}<div class="note">faces in liner, no pencil. half of them look like the same uncle.</div></div>'
      '</div><p class="small" style="margin-top:.08in">This is what most of a sketchbook actually looks like: liner straight onto paper, no eraser, no second chance, '
      'no colour. Nobody sees these pages. They\'re the cubes of the grown-up years — practice that\'s only meant to make the next page easier.</p>')

art('sk03', 'Stage zero', 'Ducks, boats, and notes to myself',
    'the handwriting at the bottom is a joke for future me. future me did not get it.',
    'Thumbnail sketches are where I decide composition before I commit paint to it. Tiny, ugly, fast. If the composition works at the size of a stamp, it\'ll work on the full page. If it doesn\'t, no amount of beautiful paint will save it.')


art('sk10', 'Stage zero · studies', 'A detective, studied',
    'portrait practice from a still. the moustache took longer than the face. as it should.',
    'Studies from film stills or photos are how I practise faces: no character design, no excuses, just looking. The violet-grey suit is mixed on the paper — no black anywhere, even in the hat.')


def steps(kicker, title, items, note=''):
    """items: list of (img key, label, margin note); 2 per page, stacked."""
    for j in range(0, len(items), 2):
        part = items[j:j + 2]
        cells = ''.join(f'<div class="stage"><div class="n">{lab}</div>{img(I(k), style="flex:1")}<div class="note">{n}</div></div>' for k, lab, n in part)
        b.add(f'<div class="kicker">{kicker}</div><h3>{title}</h3><div style="display:flex;flex-direction:column;gap:.15in;flex:1;min-height:0">{cells}</div>')


text('Evolution · start to finish', 'The Town of Goats',
     '<p class="lede">One painting, from the first pencil line to the thing hanging on a wall. My 2027 calendar: a hillside town with a neighbour — usually a goat — in every window, winter on one side and autumn on the other.</p>'
     '<p>It took weeks. Most of those weeks look terrible. That\'s the point of the next pages.</p>'
     '<h3>What happens, in order</h3>'
     '<p><b>1. Pencil.</b> Every house, window and roof, very lightly. Crooked on purpose — old towns don\'t do right angles.<br>'
     '<b>2. Liner.</b> Over the pencil, then the pencil gets erased. Now it looks like a colouring book, and I briefly consider leaving it like that.<br>'
     '<b>3. Sky and snow shadows.</b> The first washes, pale and cool, to set the light. Snow is just paper with blue-violet shadows.<br>'
     '<b>4. House by house.</b> Local colour, one building at a time, warm for autumn, cool for winter.<br>'
     '<b>5. The darks.</b> Under every roof, in every window, on the left of every wall. Mixed on the paper, never from a tube.<br>'
     '<b>6. Print.</b> Scan, colour check, and the moment of truth: does it survive being a calendar?</p>'
     '<div class="grow"></div><p class="note">if you counted the windows: so did i. twice. got different numbers both times.</p>')

steps('Evolution · the town of goats', 'Pencil, then liner', [
    ('goat-01', '1 · pencil', 'the scariest stage. one sheet, a hundred houses, zero colour, total optimism.'),
    ('goat-02', '2 · liner', 'pencil gone, ink in. a colouring book for exactly one very patient person.')])
steps('Evolution · the town of goats', 'First washes', [
    ('goat-03', '3 · sky &amp; snow', 'sky first, then the cool shadows on the snow. the roofs stay white. that white is the most important colour here.'),
    ('goat-05', '4 · house by house', 'autumn creeping in from the right. every house gets one main colour and an opinion.')])
steps('Evolution · the town of goats', 'The middle, which is always ugly', [
    ('goat-06', '5 · halfway', 'the “why did i start this” stage. every painting has it. keep going.'),
    ('goat-08', 'detail · wet darks', 'the dark mixed right on the paper — brown and blue meeting under the window, left to argue.')])
steps('Evolution · the town of goats', 'Real life interrupts', [
    ('goat-04', 'the desk', 'mission gold in a schmincke tin, mixing wells full of yesterday. yesterday\'s mud is today\'s shadow.'),
    ('goat-09', 'the desk, again', 'more town, same mess. pumpkin on the left for moral support.')])
art('goat-11', 'Evolution · the town of goats', 'Done', 'a neighbour in every window. some of them are goats. some of them are goats pretending not to be.',
    'Look at the left sides of the houses: that\'s where all the darks went. Look at the windows: every one is a tiny story, and every one started as a pencil rectangle on page one.', chips=False)
art('goat-13', 'Evolution · the town of goats', 'And then it became a calendar',
    'twelve months on one street. the goats are now officially in charge of your schedule.',
    'Scanned, colour-checked, printed. The best moment of any long painting is seeing it outside the sketchbook — and noticing a crooked window you\'ll never be able to unsee.', chips=False)

text('Evolution · start to finish', 'Polly in the snow',
     '<p>A shorter one: a winter scene with Pigeon Polly, from pencil-and-liner to the finished painting, with the masking tape still on.</p>'
     '<p><b>Taping</b> the paper to the board stops it from buckling and gives you that crisp white border at the end. Peeling the tape off is the single most satisfying moment in watercolour. '
     'I save it for last, like the cherry on a cake.</p>'
     '<p><b>The wash</b> on the next page is the first dark in the wooden fence — a wet brown dropped in, left to spread. It looks like a disaster. It\'s a fence.</p>'
     '<div class="grow"></div>' + img(I('w26-polly-snow'), style='height:3.4in') +
     '<div class="note" style="margin-top:.06in">a pigeon in a sweater in the snow. self-portrait, part two.</div>')
steps('Evolution · polly in the snow', 'Sketch, tape, first dark', [
    ('w26-sketch', '1 · liner sketch', 'every outline in place. the snowman already looks unimpressed.'),
    ('w26-taped', '2 · taped &amp; painted', 'the tape is still on. the painting looks finished. it is not finished.')])
steps('Evolution · polly in the snow', 'Close-ups', [
    ('w26-wash', 'detail · the fence', 'wet brown, dropped in and left alone. looks like a stain. dries into wood.'),
    ('w26-detail-can', 'detail · finished', 'paint can, brush, boots. small things carry the story.')])

text('Evolution · start to finish', 'The rooster lollipop',
     '<p>The smallest one: a red rooster lollipop on a dark starry sky, in a pocket sketchbook.</p>'
     '<p><b>Pencil</b> — one rooster, one stick. That\'s it.<br><b>Sky</b> — the whole background in one wet go: blues, teal, a touch of violet, mixed on the paper.<br>'
     '<b>Rooster</b> — red, with the darkest red on the left side of every curl.<br><b>Stars</b> — white gouache dots last, flicked from the brush. Some landed on the desk. They\'re also stars now.</p>'
     '<div class="cols grow" style="margin-top:.1in">' + img(I('w26-rooster-pencil'), style='flex:1') + img(I('w26-rooster-page'), style='flex:1') + '</div>'
     '<div class="note" style="margin-top:.06in">pencil on the left, done on the right. the middle took an evening and a lot of tea.</div>')

text('Evolution · start to finish', 'Breakfasts of the world',
     '<p>A page of breakfasts: pencil first, a whole sheet of plates and cups, then paint, one dish at a time.</p>'
     '<div class="cols grow" style="margin-top:.1in">' + img(I('wb-02'), style='flex:1') + img(I('wb-03'), style='flex:1') + '</div>'
     '<div class="note" style="margin-top:.06in">pencil, both pages. ellipses everywhere. every cup is a circle that sat down.</div>')
steps('Evolution · breakfasts of the world', 'Paint, and the cat', [
    ('wb-04', '2 · paint', 'one dish at a time. the pumpkin mug on the left is not part of the painting. it\'s part of the painter.'),
    ('wb-05', '3 · supervision', 'quality control arrived. quality control is orange and sits on the reference.')])
art('wb-01', 'Evolution · breakfasts of the world', 'Breakfast, finished',
    'lettering by hand, egg by hand, bowl by hand. hungry by the end.', 'Blue bowl, warm food: the warm/cool trick again. Food is warm, plates are cool — and suddenly it looks edible.', chips=False)

pair('sk04', 'sk20', 'Evolution · the same street', 'A panorama and a street, two years apart',
     'the long accordion sketchbook. a panorama of everything, all the same importance. very polite. very flat.',
     'a later street: one red shape, one tram, a lot left out. the picture finally has a boss.')

# ================= 3 · THINGS =================
S_THINGS = len(b.pages) + 1
opener('sk11', 'Chapter 3', 'Things', 'Isolated objects: mugs, tubes, fruit, one surprisingly heroic car. The best way to learn light and shadow is to stare at a single thing until it gives up its secrets.')

art('sk11', 'Things', 'Coffee machine with an attitude',
    'a cylinder, a cone and a cup. everything is cubes and circles, even the expensive stuff.',
    'Isolated objects are my favourite practice: no background to hide behind. The shiny steel is just three values — light, dark, and a very white highlight I didn\'t touch at all.')

art('sk19', 'Things', 'A tube of paint, painted with itself',
    'the most meta thing i\'ve done this year. the tube did not appreciate it.',
    'Lots of white page, one object, one shadow. If you don\'t know what to paint, paint your tools. They\'re always there and they don\'t move.')

art('sk17', 'Things', 'Persimmons on loud blue',
    'orange on blue. complementary colours, the cheapest way to make something look expensive.',
    'The background was a gamble: one big wet wash around the fruit. Watercolour gives you one chance to do this without streaks. I used it, and then didn\'t touch it again, which was the hard part.')

art('sk06', 'Things', 'A very heroic delivery vehicle',
    'the numbers on the wall are from a parking garage. the car is from my imagination. the wheels are from a different car.',
    'Mechanical things get easier when you stop drawing “a car” and start drawing boxes and cylinders. The shadow under it, in that dark violet-grey, is what glues it to the floor.')

art('sk21', 'Things', 'Brushes, tubes, and the mug they live in',
    'a portrait of the people who actually do the work. the snitch is decorative. it has never caught anything.',
    'The mug is pink-red, so its shadow side is mixed with green and blue — never with black. Look at the inside of the rim: that\'s where the almost-black is.')

art('pump-cup', 'Things', 'A cup that went to a costume party',
    'i wanted to paint a cup. the cup wanted to be a pumpkin. the cup won.',
    'Wide format, lots of texture. The cast shadow is deliberately soft — painted wet-in-wet so it melts into the table.')

pair('sk15', 'sk16', 'Things · loose', 'When the brush gets to decide',
     'cloudberries and leaves on a dark ground. no liner at all. very scary. very fun.',
     'wild strawberry in the grass. painted wet, mostly by accident, then defended as intentional.')

art('cactus', 'Things', 'A cactus for the drawing challenge',
    'red on purple. complementary? no. loud? yes. alive? the cactus, yes. me, barely.', 'Pocket sketchbook, done for the Pigeon Polly drawing challenge. The pens it was made with are lying right there under it, for transparency.', chips=False)

text('Things', 'The one-object exercise',
     '<p>If you only take one exercise from this book, take this one.</p>'
     '<p><b>1.</b> Put one object on a table near a window or a lamp. A mug is perfect. A teapot if you\'re feeling brave.<br>'
     '<b>2.</b> Squint until it becomes three shapes: light, half-tone, shadow. Ignore the pattern, the logo and the chip on the rim.<br>'
     '<b>3.</b> Pencil: just those three shapes and the cast shadow. Two minutes.<br>'
     '<b>4.</b> Paint the whole thing in one pale colour. Let it dry. Make tea. Don\'t touch it.<br>'
     '<b>5.</b> Paint only the shadow side, with a mixed grey (the object\'s colour + its opposite).<br>'
     '<b>6.</b> Add the darkest accent where the object touches the table. Tiny. Brave.<br>'
     '<b>7.</b> Liner, only where you want it. Skip the light side.</p>'
     '<p>Do it with the same mug five days in a row. On day five you\'ll be annoyed at how much better it got, because it means I was right about talent.</p>'
     '<div class="grow"></div><p class="note">a mug is a cylinder with a job. you can do a cylinder.</p>')

# ================= 4 · STREETS =================
S_STREETS = len(b.pages) + 1
opener('sk14', 'Chapter 4', 'Streets', 'City sketches — the ones done on the spot, and the ones done later from a photo while pretending it was on the spot.')

art('sk07', 'Streets', 'Rooftops, chimneys, two towers',
    'yes, the towers lean. so did i, out of the window.',
    'A city from above is a pile of triangles. The trick is variety: no two roofs the same angle, no two chimneys the same height.')

art('sk08', 'Streets', 'A house held up against the real one',
    'the sketchbook is in front of the actual house. the actual house is less interesting.',
    'Painting on location means paint dries faster, people stare, and pigeons have opinions. It also means the colours are real and not what your phone decided they are.')

art('sk14', 'Streets', 'Sitting on the pavement, by a red wall',
    'the figure is reading. i was not reading. i was painting him reading. we were both very busy.',
    'Big red wall, one person, a tree that\'s mostly guesswork. People in city sketches don\'t need faces — a posture is enough.')

art('sk20', 'Streets', 'A tram street in pink and grey',
    'grey isn\'t grey. look at the road: blue, violet, a bit of orange. all of them pretending to be asphalt.',
    'The tram is the boss of this picture, so it gets the darkest darks and the hardest edges. Everything else is allowed to be soft.')

art('sk04', 'Streets', 'Panorama in an accordion sketchbook',
    'held at arm\'s length in front of the real view. my arm was tired. the view was patient.',
    'Long formats are great for streets and coastlines — and terrible for photographing, as you can see by the hand in the picture.')

art('sk12', 'Streets', 'Inside the coffee shop',
    'the coffee machine is drawn properly. the barista is not, out of respect for his privacy and my skills.',
    'Interiors are streets with a ceiling. Same rule: decide the boss (the counter), keep the rest simple, put the darks under things.')

art('sk13', 'Streets', 'Kitchen, tiles, and a pan of something golden',
    'i counted the tiles. then i stopped counting the tiles.',
    'Tiles, shelves and windows are where people give up. Don\'t draw every tile — draw the first few properly and let the rest fade into suggestion.')

# ================= 5 · TABLES & ROOMS =================
S_TABLES = len(b.pages) + 1
text('Chapter 5', 'Tables, Rooms &amp; Small Celebrations',
     '<p class="lede">A table is the easiest still life in the world, because it sets itself up three times a day.</p>'
     '<p>I paint breakfasts, New Year tables, cosy corners, and other people\'s rooms that are suspiciously similar to mine. '
     'These pages are less about technique and more about the mood. The technique is the same: big shapes, mixed shadows, darks on the left, and knowing when to stop before the croissant turns grey.</p>'
     '<div class="grow"></div>' + img(I('sk05'), style='height:3.6in') +
     '<div class="note" style="margin-top:.08in">a croissant, a coffee, garlands, a candle. this page is basically a personality test.</div>')

art('sk18', 'Tables', 'The New Year table, 2026',
    'everything on this table was eaten within an hour of painting it. art is temporary.',
    'Lots of small objects in a row is a rhythm exercise: big plate, small glass, big plate, bottle. If everything is the same size the table looks like a shop shelf.')

art('sk09', 'Rooms', 'A corner with books, a lamp and two strange residents',
    'the residents are imaginary. the books are real and unread.',
    'Rooms get cosy when the light is warm and the shadows are cool. That temperature contrast does more than any amount of detail.')

art('sk05', 'Tables', 'Breakfast with garlands',
    'pink curtain, gold garland, brown croissant. a palette that\'s 90% snack.',
    'The cup is the lightest thing on the page, so everything around it got a little darker. That\'s how you make a white cup “glow” without white paint.')

text('Tables', 'Painting a table without losing your mind',
     '<p><b>Choose the boss.</b> One object is the main character. The others are supporting cast and get fewer details.</p>'
     '<p><b>Paint from the back.</b> The wall and the far edge of the table first, pale. Then the objects, front last.</p>'
     '<p><b>Reflections are lazy.</b> A glass is just the colour of what\'s behind it, slightly distorted, with one white highlight. Leave the highlight as paper.</p>'
     '<p><b>Food is warm, plates are cool.</b> Shadows on plates: blue-violet. Shadows on bread: brown-orange. That\'s the whole secret of “appetising”.</p>'
     '<p><b>Stop earlier.</b> When you start adding crumbs, it\'s time to put the brush down.</p>'
     '<div class="grow"></div><p class="note">the crumbs are a cry for help. listen to the crumbs.</p>')

b.add('<div class="kicker">Tables · tiny exercise</div><h3>Draw your table, right now</h3>'
      + slot('Your table', 'Whatever is in front of you. Pencil, pen, anything. 5 minutes. No erasing.', 'flex:1') +
      '<p class="note" style="margin-top:.08in">if it\'s a laptop and a cold coffee, that counts. that\'s a still life of modern sorrow.</p>')

# ================= 6 · CHARACTERS & LORE =================
S_CHARS = len(b.pages) + 1
opener('polly-hiding', 'Chapter 6', 'Characters &amp; Lore', 'A pigeon with a job, a snail with a coffee problem, and a family of pumpkins. They started as doodles in margins and now have addresses, holidays, and opinions about the syrup tax.')

text('Characters', 'Who these people (and birds, and snails) are',
     '<p><b>Pigeon Polly</b> — a pigeon. Not entirely ordinary: drinks strong morning coffee, reviews new books with a look on her face (if pigeons have faces), '
     'and lives on Yesterday\'s Tomorrow Street in New Wobbleton. Appeared in 2019 in the margins of a thesis and never left.</p>'
     '<p><b>Mr. Chew</b> — a snail originally from Snailhollow, Mossy Shell Lane. Slow in everything except coffee. Has an outfit for every occasion and a shell for every season.</p>'
     '<p><b>The Pumpkin Family</b> — residents of Kettleford, a town where every household keeps at least three kettles. Portraits only, in oval frames, very respectable.</p>'
     '<p>They all live on Wobbleland, an island that seeped into the Baltic Sea when a giant cauldron of winter tea exploded. That\'s a different book. '
     'Here, they\'re just my favourite things to paint, because a character is the best excuse to keep practising the same shapes for years without getting bored.</p>'
     '<div class="grow"></div><p class="note">a character is a circle with a backstory.</p>')

art('polly-hiding', 'Pigeon Polly · 2026', 'Polly is hiding something',
    'lit from the side by a torch on the left. for once the light is on the left. don\'t get used to it.',
    'A purple-grey night wall, warm torchlight, and a pigeon whose expression says she\'s just been caught. The darks behind her are blue + brown, mixed on the paper.')

art('polly-fired', 'Pigeon Polly · 2026', 'Fired, changing remote work to an office job after six years',
    'liner-heavy, colour-light. sometimes a drawing doesn\'t need the full paint treatment. sometimes it\'s just tired.',
    'This one is mostly line with selective colour: only the important things get paint. It\'s a good trick when the subject is “chaos” — colour everything, and you get more chaos.')

art('polly-water', 'Pigeon Polly · 2026', 'Accidentally drank the brush water',
    'based on true events. not mine. probably.',
    'Every watercolour painter has done this or nearly done it. The painting sits on a real palette photo, which is my favourite way of showing scale and context at once.')

art('polly-busy', 'Pigeon Polly · 2026', 'Keeps busy living',
    'washing machine, toilet, sink, pigeon. the holy trinity plus one.',
    'Busy rooms work when there\'s a calm area for the eye to rest. Here it\'s the pale wall. Without it, the whole thing would be a catalogue of plumbing.')

art('polly-tuna', 'Pigeon Polly · 2026', 'Polly and Tuna the rat, reading the news',
    'a comic page, because some feelings need panels.',
    'Panels are a different discipline: each frame has to read in one glance. Same rule as everywhere: one boss per frame, darks for emphasis.')

art('polly-ny2026', 'Pigeon Polly · 2026', 'New Year with Sam, Milka the cat and the Horse of the Year',
    'the horse was invited for astrological reasons. the cat was not invited. the cat came anyway.',
    'Christmas tree lights on a dark wall are dots of untouched paper with a halo of colour wet-in-wet around them. Plan the dots before you paint the dark.')

art('polly-trains', 'Pigeon Polly · 2025', 'Romanticizing coffee and trains, autumn edition',
    'a pigeon in a sweater on a train with a coffee. this is a self-portrait.',
    'Autumn palettes are easy to make muddy. The fix: keep a few clean, bright accents — the orange of the sweater — among all the browns.')

art('polly-fancy', 'Pigeon Polly · 2026', 'Fancy life',
    'the most expensive thing in this picture is the liner.',
    'Mostly line, minimal wash. A reminder that a sketch is allowed to stay a sketch.')

art('chew-coffee', 'Mr. Chew · 2023', 'Coffee passion', 'the one that started the snail.',
    'The first Mr. Chew picture that I liked. Spill, shell, coffee pot. Everything brown, and still not one muddy corner — that\'s the warm/cool trick at work.')

art('chew-psl', 'Mr. Chew · 2025', 'Pumpkin spice latte season is open',
    'the season opens when mr. chew says it opens. the calendar is just a suggestion.',
    'Orange pumpkin, orange coffee, orange everything — so the shadows went blue-violet to keep it from turning into one big carrot.')

art('chew-travel', 'Mr. Chew · 2025', 'Travel edition (can you find Polly?)',
    'she\'s there. she\'s always there. she paid for her own ticket this time.',
    'Hidden-character pictures are fun to paint and a nightmare to plan. The suitcase is the boss; Polly is a small dark accent you only find on the second look.')

art('chew-retired', 'Mr. Chew · 2025', 'Sometimes Mr. Chew wants to retire',
    'he has been retiring since 2024. it\'s going slowly. he\'s a snail.',
    'Simple pose, white background, isolated character — the same rules as an isolated mug.')

art('chew-garden', 'Mr. Chew · 2024', 'Gardening edition',
    'he gardens at snail speed, which is the correct speed for gardening.',
    'Lots of terracotta and green: complementary pair again. The darkest darks are inside the pots.')

art('chew-steam', 'Mr. Chew · 2024', 'Steampunk edition',
    'gears, pipes, a clock. he still has no idea what time it is.',
    'Metal is all about the jump from very dark to very light with almost nothing in between. Leave those white highlights. I mean it.')

art('chew-dnd', 'Mr. Chew · 2024', 'D&amp;D edition',
    'rolled a 1 on speed. every time.',
    'Glowing green potion: the only light source in the picture, so everything else got darker and cooler around it.')

art('chew-hw', 'Mr. Chew · 2024', 'Halloween edition',
    'a snail and a pumpkin, both pretending to be scary. neither of them is.',
    'Dark, wet background painted around the shapes in one go. Mixed on paper: indigo-ish blue, violet, a little brown.')

art('pump-blue', 'The Pumpkin Family', 'Portrait in blue',
    'very respectable. no moustache. that\'s her brother, two pages later.',
    'Oval portraits are fun because the frame does half the work — it tells you “this is serious”, so the subject can be silly.')

art('pump-lady', 'The Pumpkin Family', 'The lady of the house',
    'lace collar, oval frame, a pumpkin. aristocracy.',
    'The wood texture around the frame is a dry-brush layer over a mixed brown. Dry brush: little water, drag the brush flat, let the paper\'s grain do the rest.')

art('pump-moustache', 'The Pumpkin Family', 'A pumpkin with a moustache and a past',
    'he solves crimes. mostly crimes against soup.',
    'Hat, cane, moustache: three props, and the pumpkin gets a whole character. Props are the cheapest storytelling there is.')

# ================= YOUR TURN =================
S_TURN = len(b.pages) + 1
text('Your turn', 'The lunch-break programme',
     '<p class="lede">Thirty minutes, a pen, a sandwich. Here\'s what I would do if I started over.</p>'
     '<ul class="clean">'
     '<li><b>Week 1 · Circles &amp; cubes.</b> One page a day. Don\'t judge them. Number them.</li>'
     '<li><b>Week 2 · Cylinders with jobs.</b> Mugs, bottles, jars, a lamp. One object a day, three values.</li>'
     '<li><b>Week 3 · Swatch week.</b> Swatch every colour you own. Mix every pair of opposites. Make your grey chart.</li>'
     '<li><b>Week 4 · One object, five days.</b> The same mug, every day. Watch it get better and pretend you\'re not surprised.</li>'
     '<li><b>Week 5 · Out the window.</b> Three big shapes of whatever is outside. Roofs, trees, a parked car.</li>'
     '<li><b>Week 6 · Your character.</b> Take a circle, give it a job and a cup of coffee. Draw it every day doing something boring.</li>'
     '</ul><div class="grow"></div><p class="note">you will hate some pages. that\'s not a bug. those pages are the cubes.</p>')

b.add('<div class="kicker">Your turn</div><h3>A circle with a backstory</h3>'
      '<p class="small">Draw a character from a circle. Give it a name, a job, a home address and one bad habit. That\'s how all of mine started.</p>'
      + slot('Your character', 'circle → body → eyes → one prop → a shadow on the left (if you like)', 'flex:1') +
      '<div class="cols" style="margin-top:.1in"><p class="small">Name: ____________________<br>Job: ______________________</p>'
      '<p class="small">Lives at: __________________<br>Bad habit: ________________</p></div>')

b.add('<div class="kicker">Your turn</div><h3>Two hundred cubes</h3>'
      '<p class="small">Or at least twenty. Number them. Look at number 1 and number 20 together. That\'s the whole book, in one exercise.</p>'
      '<div class="grid-blank" style="grid-template-columns:repeat(5,1fr)">' + ''.join(
          f'<div style="position:relative"><span style="position:absolute;left:.05in;top:.02in;font:400 7pt Karla;color:#b9aca4">{i}</span></div>' for i in range(1, 21)) + '</div>')

# ================= ABOUT =================
S_ABOUT = len(b.pages) + 1
b.add('<div class="kicker">About the author</div><h2>Alina Otkinska</h2>'
      '<div class="cols"><div>'
      '<p>Artist from Riga and the human behind Pigeon Polly. Paints watercolour and liner sketches of objects, streets and a small population of invented characters '
      'who live on an island called Wobbleland.</p>'
      '<p>By day, a learning experience designer with more than six years in digital education: she designs online courses and the way people learn from them. '
      'By night, she applies the same principles to herself, with more coffee.</p>'
      '<p>Still draws circles when nervous.</p>'
      '</div><div>' + img(I('polly-7years'), style='height:2.6in') + '</div></div>'
      '<h3 style="margin-top:.2in">Also by Alina Otkinska</h3>'
      '<p><i>Ink Sketching: Creative Guide</i><br><i>Watercolor Sketches: Creative Guide</i></p>'
      '<h3>Come and say hi</h3><p>pigeonpolly.com — free lessons, palettes from every painting, a drawing challenge, and the island of Wobbleland.<br>'
      'Instagram · Pinterest · Patreon: <span class="fill">@handle</span></p>'
      '<div class="grow"></div><p class="note">if this book helped — a short review on amazon helps more than you\'d think. if it didn\'t, draw a cube and try again.</p>')

b.pad_even(lambda: b.add('<div style="flex:1;display:flex;align-items:center;justify-content:center">'
                         '<p class="note" style="font-size:22pt;text-align:center">the end.<br>now go and draw a mug.</p></div>', folio=False))

# fix TOC page numbers to the real ones
real = [S_INTRO, S_INTRO + 4, S_GEAR, S_EVO, S_THINGS, S_STREETS, S_TABLES, S_CHARS, S_TURN, S_ABOUT]
b.pages[TOC_PAGE]['inner'] = ('<div class="kicker">Contents</div><h2>What\'s inside</h2><ul class="clean toc" style="margin-top:.15in">'
                              + ''.join(f'<li><span>{t}</span><span>{n}</span></li>' for (t, _), n in zip(TOC, real)) + '</ul>'
                              '<div class="grow"></div><p class="note dark" style="text-align:right">page numbers are real. the order of reading is up to you.</p>')

if __name__ == '__main__':
    d = b.write()
    info = dict(pages=len(b.pages), spine_in=b.spine(), missing=b.missing)
    json.dump(info, open(os.path.join(d, 'build-info.json'), 'w'), indent=1, ensure_ascii=False)
    print(json.dumps(info, indent=1, ensure_ascii=False))
