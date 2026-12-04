"""Book 2 — WOBBLELAND: a field guide (bestiary + almanac + cookbook + drawing prompts).
Work-in-progress layout: every missing illustration is a labelled slot. KDP 8 x 10 in, premium colour, bleed.
Facts come from content/wobbleland.json and the story on /wobbleland/. python3 artbooks/wobbleland.py
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Book, img, slot, esc, ROOT, write_cover
import wobbleland_texts as T

ACC = '#2f6f73'   # sea teal
AMB = '#b5791f'   # syrup amber
EXTRA = f"""
.fill{{background:#fff1a8;padding:0 .03in;border-radius:2px}}
.date{{font:600 44pt/1 Fraunces,serif;color:{AMB};margin:.05in 0 .1in}}
.motto{{font:italic 400 15pt Fraunces,serif;color:{AMB};margin:0 0 .15in}}
.box{{border-left:3px solid {AMB};padding:.04in 0 .04in .14in;margin:.12in 0}}
.box .h{{font:700 7.5pt Karla;letter-spacing:.2em;text-transform:uppercase;color:{AMB};margin-bottom:.04in}}
.polly{{font:italic 400 11pt/1.45 Fraunces,serif;color:#3d3633}}
.studio{{background:#eef4f3;border-radius:.08in;padding:.14in .18in;margin-top:.12in}}
.studio .h{{font:700 7.5pt Karla;letter-spacing:.2em;text-transform:uppercase;color:{ACC};margin-bottom:.05in}}
.crest{{height:1.5in;float:right;margin:0 0 .1in .2in}}
.res{{display:flex;gap:.2in;flex:1;min-height:0;padding:.12in 0;border-bottom:1px solid rgba(35,31,32,.12)}}
.res:last-child{{border-bottom:0}}
.res .pic{{width:2.2in;display:flex}} .res .pic img{{width:100%;height:100%;object-fit:contain}}
.res dl{{margin:0;font-size:9.4pt}} .res dt{{font:700 7pt Karla;letter-spacing:.18em;text-transform:uppercase;color:{ACC};margin-top:.07in}} .res dd{{margin:0}}
.cal li{{display:flex;gap:.12in;font-size:9.2pt;padding:.035in 0;border-bottom:1px dotted #cfc4bc}}
.cal li b{{width:.55in;color:{AMB}}} .cal li span:last-child{{margin-left:auto;color:#8a7f78;font-size:8pt}}
.toc li{{display:flex;justify-content:space-between;font:400 11pt Fraunces,serif;padding:.06in 0;border-bottom:1px dotted #cfc4bc}}
.toc li span:last-child{{font-family:Karla;color:#8a7f78}}
.dots{{flex:1;background-image:radial-gradient(#cfc4bc 1px,transparent 1.2px);background-size:.25in .25in;border-radius:.05in}}
.wip{{position:absolute;top:.05in;left:0;right:0;text-align:center;font:700 6.5pt Karla;letter-spacing:.2em;color:#c33}}
"""

DATA = json.load(open(os.path.join(ROOT, '..', 'content', 'wobbleland.json'), encoding='utf-8'))['cities']
b = Book('wobbleland', 'Wobbleland', 8, 10, dict(inside=0.85, outside=0.65, top=0.75, bottom=0.8), ACC, '#fffcf5', EXTRA,
         runhead='Wobbleland · A Field Guide')

MON = {m: i for i, m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(), 1)}


def mdkey(d):
    m, dd = d.split()
    return MON[m] * 100 + int(dd)


def first_sentence(s):
    return re.split(r'(?<=[.;])\s', s)[0].rstrip(';')


def to_verso(label='Sketch notes'):
    """Spreads must start on an even (left) page; pad with a dotted sketch page if needed."""
    if len(b.pages) % 2 == 0:  # next page would be odd = recto
        b.add(f'<div class="kicker">{label}</div><p class="small">For your own drawings, notes, and inventions.</p><div class="dots"></div>')


def text(kicker, title, body, runhead=None):
    b.add(f'<div class="kicker">{kicker}</div><h2>{title}</h2>' + body, runhead=runhead)


def studio(t):
    return f'<div class="studio"><div class="h">Studio note</div><p class="small" style="margin:0">{t}</p></div>'


# ================= FRONT MATTER =================
b.add('<div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center">'
      '<div class="kicker">Alina Otkinska · as told by Pigeon Polly</div>'
      '<h1 style="font-size:52pt">Wobbleland</h1>'
      '<p class="lede">A field guide to the island that isn\'t there:<br>towns, holidays, kitchens, residents —<br>and how to invent a world of your own.</p>'
      f'<div style="height:3.4in;margin-top:.25in">{img("img/map.jpg", style="height:100%")}</div></div>', folio=False)
b.add('<div style="flex:1"></div><div class="small">'
      '<p><b>Wobbleland: A Field Guide</b><br>Text and artwork © 2026 Alina Otkinska. All rights reserved.</p>'
      '<p>All illustrations are painted and drawn by hand. No AI image generation was used for the art.</p>'
      '<p>Wobbleland is a work of fiction. Any resemblance to real islands, seagulls, or syrup tax policies is coincidental and slightly worrying.</p>'
      '<p>ISBN: <span class="fill">assigned by KDP</span><br>First edition, <span class="fill">year</span> · Independently published · Riga, Latvia</p>'
      '<p>Visit the island: pigeonpolly.com/wobbleland</p></div>', folio=False)
TOC_PAGE = len(b.pages)
b.add('', folio=False)  # contents, filled at the end
b.add('<div style="flex:1"></div>', folio=False)  # verso blank so the welcome opens a spread

# welcome spread
S_WELCOME = len(b.pages) + 1
text('Welcome', 'Welcome to Wobbleland!',
     '<p class="lede">Greetings, dear reader. My name is Polly, and I am a pigeon.</p>'
     '<p>Though, to be entirely precise, I am not quite an ordinary representative of my species. I suppose in our world, no one is surprised by a bird capable of '
     'holding a conversation over a cup of strong morning coffee or critically reviewing the latest literary releases with a look on her face — if, of course, '
     'a pigeon can be said to have a face.</p>'
     '<p>My life, much like the life of Wobbleland itself, is a sequence of small oddities that have become second nature. But if you do not mind the company '
     'of a feathered guide with a sharp beak and an even sharper eye for things, I shall be your guide. After all, who else is going to tell you about our island '
     'the way a bird would — one who is accustomed to seeing everything from the height of a ledge and knows a little more about city secrets than any self-respecting '
     'townsperson ought to?</p>'
     '<div class="box"><div class="h">How this guide works</div><p class="small" style="margin:0">'
     'Every town gets a chapter: its crest and motto, its streets, a spread for every holiday, a spread for every dish, and an entry for some of its residents — '
     'bestiary-style, with habitat and distinguishing features. Between them you\'ll find <b>Studio notes</b> (how I draw this stuff) and <b>Try it</b> pages '
     '(so you can invent your own). Pages with an empty frame are still waiting for their painting. So, possibly, are you.</p></div>'
     '<p class="note" style="text-align:right">— Polly, your feathered guide</p>')
b.add(img('img/res/polly.jpg', cap='Pigeon Polly at home, Yesterday\'s Tomorrow Street 5, New Wobbleton', style='flex:1'))

text('History', 'How the island got here',
     '<p class="dropcap">The island of Wobbleland seeped through the fabric of reality while ordinary folk were busy with ordinary things. The elders insist it happened at the height of '
     '“Winter Brew Eve”, when the thirty towns of old Wobbleton all at once filled with festive hum and the steam of enormous shared cauldrons. Taking turns on the squares, '
     'the townsfolk brewed spiced tea, seasoning it generously with spices brought from their most distant outskirts. The cauldron swelled so large that it began to swallow '
     'everything around it, and then it burst, echoing through the farthest galaxies. The surviving elders carried the shards of the old world into the Baltic Sea, where the island '
     'of Wobbleland settled and stayed.</p>'
     '<p>Now the magic flowing from the broken cauldron, which became the island\'s beating heart, keeps it safely hidden from stray eyes. The rulers of the great powers recognised '
     'Wobbleland\'s sovereignty, but for the common good agreed to pretend the island does not exist, and the islanders have no need to know about the outside world at all. '
     'The conspiracy of silence is kept with care: prejudice runs too deep about magic and about talking birds, snails, squirrels, other creatures and even people. '
     'Still, every now and then the worlds do brush against each other.</p>'
     '<p>Of old Wobbleton only shadows remain, a couple of forgotten traditions and scraps of memory. The streets had to be paved anew and small, tidy houses built again, '
     'but the lesson of the past was learned well: thirty towns are an unaffordable luxury for so fragile a balance. In the end only a few quarters survived on the island, '
     'their people just numerous enough to keep memory from crumbling away completely.</p>')
text('Everyday life', 'Magic, hens, and syrup',
     '<p>Everyday life in Wobbleland is woven entirely from magic and unshakable traditions. Electricity in the usual sense is unknown here: in the evenings the lanes are bathed '
     'in a soft glow seeping from the central cauldron, and suppers are cooked on hearths whose logs very rarely burn all the way down.</p>'
     '<p>The postal service is run by chatty hens, who stroll sedately along the cobbles carrying messages from doorstep to doorstep. The hens, however, are kidnapped regularly, '
     'and then the town papers explode with sensations that grow thick with gossip. Should you run out of a pinch of salt or a portion of fresh rumours, simply step out onto the porch '
     'and wait for a hen with a crumpled envelope in her beak. And yet garden gates here are kept bolted: everyone, from the baker to the elder, knows that a town\'s true wealth lies '
     'not in gold but in the knack of intercepting someone else\'s hen in time.</p>'
     '<p>Wobbleland is steeped in a sweet aroma: natural springs of syrup gush here, and syrup has become the backbone of the local economy. Its extraction is strictly taxed, and any '
     'attempt to carry the sticky nectar off the island is punished as a grave crime. The town\'s industry thrives, offering infusions for every occasion, from healing remedies to brews '
     'that bring vigour or calm. But in the shadow of the lawful shops lurk dealers in forbidden syrups of dubious effect, and the town guard wages an endless and dangerous war against them.</p>'
     '<p>Allow me to lift the veil and introduce you to the architecture of our towns and the curious tangle of their traditions. Until then, let this book be your guidebook to a world you have never known.</p>')

# map spread
to_verso()
S_MAP = len(b.pages) + 1
towns = ''.join(f'<li><b>{c["no"]} · {esc(c["name"])}</b> — <i>{esc(c["motto"])}</i><br><span class="small">{esc(c["neighbors"])}</span></li>' for c in DATA)
b.add('<div class="kicker">The map</div><h2>Eleven towns, one wobble</h2>'
      '<p class="small">Eleven towns — well, ten towns and one Department you\'d rather not visit — around the Ripple Tickle Sea, joined by one red railway.</p>'
      f'<ul class="clean" style="font-size:9pt">{towns}</ul>')
b.add(img('img/map.jpg', cap='The watercolour map of Wobbleland. North is up, probably. The seagulls have never confirmed it.', style='flex:1') +
      studio('How I drew this map: I painted the water first, wet, in two blues, and left the land as paper. Then the land in pale ochre and green, the forests as '
             'little dabs, the mountains as triangles with a shadow on one side. The towns came last — a crest each, so you can find them without reading. '
             'A map doesn\'t have to be accurate. It has to be <i>believable</i>, and the easiest way to be believable is to have a reason for every shape: '
             'the cheese town on a river (caves for ageing), the forest bakery town in the Nut Forest, the Department squeezed on a lonely road between two towns that would rather not discuss it.'))

# calendar
allh = sorted([(mdkey(h['date']), h, c) for c in DATA for h in c['holidays']], key=lambda x: x[0])
half = (len(allh) + 1) // 2
def callist(xs):
    return '<ul class="clean cal">' + ''.join(f'<li><b>{h["date"]}</b><span>{esc(h["title"])}</span><span>{esc(c["name"] if c["key"] != "department" else "Department")}</span></li>' for _, h, c in xs) + '</ul>'
b.add('<div class="kicker">Almanac</div><h2>The Wobbleland year</h2>'
      f'<p class="small">{len(allh)} holidays, in calendar order. If two towns celebrate on the same day, you are expected to attend both. Nobody does. Everybody pretends.</p>'
      f'<div class="cols">{callist(allh[:half])}{callist(allh[half:])}</div>')

text('Studio', 'How to build a world out of leftovers',
     '<p class="lede">Wobbleland didn\'t start as a world. It started as a pigeon with a coffee, a snail with a coffee, and a pumpkin who wanted a portrait.</p>'
     '<p>Then the pigeon needed an address. The address needed a street. The street needed a town, the town needed a neighbour to argue with, and the argument needed a holiday. '
     'That\'s how worlds are built — not from a master plan, but from one small question asked over and over: <b>“and where does this one live?”</b></p>'
     '<h3>The town formula I use</h3>'
     '<p><b>1. One obsession.</b> Lemons. Cheese. Kettles. Buttons. A town is a place where everyone agrees on one thing a bit too much.<br>'
     '<b>2. A motto</b> that sounds like a tea towel: “Squeeze the Day!”, “Better Late than Faster”.<br>'
     '<b>3. One dish</b> that only makes sense in that town.<br>'
     '<b>4. One holiday</b> where the obsession goes public — usually with a contest that\'s slightly absurd.<br>'
     '<b>5. One neighbour</b> they quietly compete with.<br>'
     '<b>6. Residents made of objects.</b> A chestnut that won\'t stop talking. A leaf pile that\'s ticklish. A candle afraid of drafts. '
     'Look around your kitchen: every object there is a resident waiting for a name.</p>'
     '<p class="note">creativity isn\'t lightning. it\'s asking “and then what?” until something funny happens.</p>')

# ================= TOWNS =================
starts = []
for c in DATA:
    key = c['key']
    to_verso()
    starts.append((c['name'] if key != 'department' else 'The Department', len(b.pages) + 1))
    streets = ''.join(f'<li><b>{esc(s["name"])}</b>{(" — " + esc(s["desc"])) if s["desc"] not in ("—", "") else ""}</li>' for s in c['streets'])
    b.add(f'<div style="display:flex;gap:.25in;align-items:flex-start"><div style="flex:1"><div class="kicker">Town {c["no"]}</div><h1>{esc(c["name"])}</h1>'
          f'<p class="motto">“{esc(c["motto"])}”</p></div><img src="img/crest-{key}.jpg" style="height:1.7in;flex:none"></div><p>{esc(c["desc"])}</p>'
          f'<div class="box"><div class="h">Where</div><p class="small" style="margin:0">{esc(c["neighbors"])}</p></div>'
          f'<h3>Streets worth knowing</h3><ul class="clean small">{streets}</ul>', runhead=c['name'])
    b.add(img(f'img/city-{key}.jpg', cap=f'{esc(c["name"])}, watercolour', style='flex:1') +
          f'<p class="small" style="margin-top:.1in">Holidays: {len(c["holidays"])} · Dishes: {len(c["dishes"])} · Residents in this guide: {len(c["residents"])}</p>', runhead=c['name'])

    for i, h in enumerate(c['holidays']):
        n = sum(1 for _ in b.pages)
        tip = T.STUDIO_HOLIDAY[(n // 2) % len(T.STUDIO_HOLIDAY)]
        b.add(f'<div class="kicker">{esc(c["name"])} · Holiday</div><div class="date">{h["date"]}</div><h2>{esc(h["title"])}</h2>'
              f'<p>{esc(h["desc"])}</p>'
              f'<div class="box"><div class="h">Polly\'s note</div><p class="polly" style="margin:0">{esc(T.HOLIDAY[h["title"]])}</p></div>'
              + studio(tip), runhead=c['name'])
        b.add(slot(f'Illustration: {esc(h["title"])}', f'Suggested scene — {esc(first_sentence(h["desc"]))}. Full page, 6.5 × 8.4 in, 300 dpi.', 'flex:1', b) +
              f'<p class="cap">{esc(h["title"])} · {esc(c["name"])}, {h["date"]}</p>', runhead=c['name'])

    for i, d in enumerate(c['dishes']):
        n = len(b.pages)
        tip = T.STUDIO_DISH[(n // 2) % len(T.STUDIO_DISH)]
        b.add(f'<div class="kicker">{esc(c["name"])} · Kitchen</div><h2>{esc(d["name"])}</h2>'
              f'<p class="lede">{esc(d["desc"])}</p>'
              f'<div class="box"><div class="h">Polly\'s note</div><p class="polly" style="margin:0">{esc(T.DISH[d["name"]])}</p></div>'
              + studio(tip) +
              '<div class="grow"></div><div class="box"><div class="h">Your version</div><p class="small" style="margin:0">'
              'How would your town make this? Sketch it in the margin. Nobody is checking.</p></div>', runhead=c['name'])
        b.add(slot(f'Illustration: {esc(d["name"])}', f'{esc(d["desc"])} Full page or vignette, 300 dpi.', 'flex:1', b) +
              f'<p class="cap">{esc(d["name"])} · {esc(c["name"])}</p>', runhead=c['name'])

    # residents, two per page
    rs = c['residents']
    def entry(r):
        k = r.get('key')
        special = {'Pigeon Polly': 'polly', 'Mr. Chew': 'chew', 'Detective Titos': 'titos', 'The Pumpkin Family': 'pumpkin-family'}
        src = None
        if r['name'] in special:
            src = f'img/res/{special[r["name"]]}.jpg'
        elif k and os.path.exists(os.path.join(ROOT, 'wobbleland', 'img', 'res', k + '.jpg')):
            src = f'img/res/{k}.jpg'
        pic = f'<div class="pic"><img src="{src}"></div>' if src else f'<div class="pic">{slot("Portrait", esc(r["name"]) + " · 300 dpi", "", b)}</div>'
        rows = f'<dt>Habitat</dt><dd>{esc(r["home"])}, {esc(c["name"])}</dd>'
        if r.get('work'):
            rows += f'<dt>Works at</dt><dd>{esc(r["work"])}</dd>'
        if r.get('job'):
            rows += f'<dt>Occupation</dt><dd>{esc(r["job"])}</dd>'
        if r.get('trait'):
            rows += f'<dt>Distinguishing features</dt><dd>{esc(r["trait"])}</dd>'
        if r.get('note'):
            rows += f'<dt>Field note</dt><dd>{esc(r["note"])}</dd>'
        if r['name'] == 'Pigeon Polly':
            rows += '<dt>Distinguishing features</dt><dd>Strong morning coffee, strong opinions on new books. Your guide.</dd>'
        if r['name'] == 'The Pumpkin Family':
            rows += '<dt>Field note</dt><dd>Prefer oval portraits. Very respectable. Do not mention soup.</dd>'
        return f'<div class="res">{pic}<div><h3>{esc(r["name"])}</h3><dl>{rows}</dl></div></div>'
    for j in range(0, len(rs), 2):
        b.add(f'<div class="kicker">{esc(c["name"])} · Residents</div>' + ''.join(entry(r) for r in rs[j:j + 2]), runhead=c['name'])

    t, body = T.PROMPTS[key]
    b.add(f'<div class="kicker">Try it · {esc(c["name"])}</div><h2>{t}</h2><p>{body}</p><div class="dots"></div>', runhead=c['name'])

# ================= MAKE YOUR OWN =================
to_verso()
S_OWN = len(b.pages) + 1
text('Studio', 'Turning objects into residents',
     '<p>Half of the island\'s residents started as objects: a leaf pile, a chestnut, a candle, a pincushion, a bag. Here\'s the recipe.</p>'
     '<p><b>1. Pick a boring object.</b> The more boring, the better. A spool of thread. A teabag.<br>'
     '<b>2. Find the face.</b> Where would eyes go so it still reads as the object? Usually high and close together.<br>'
     '<b>3. Give it a job related to what it is.</b> A spool keeps threads. A candle is a night light. A chestnut sells chestnuts (awkward, but brave).<br>'
     '<b>4. Give it a flaw that comes from its nature.</b> The candle fears drafts. The leaf pile is ticklish. The ghost hates its reflection.<br>'
     '<b>5. Give it an address.</b> Street and number. It changes everything — suddenly it has neighbours.</p>'
     '<div class="studio"><div class="h">Studio note</div><p class="small" style="margin:0">Draw the object realistically first, with its real shadow. '
     'Then add the eyes. If you design a “cute” version from the start, it stops looking like the object, and the joke disappears.</p></div>'
     '<p class="note" style="margin-top:.15in">every resident is an object with a complaint.</p>')
b.add('<div class="kicker">Try it</div><h2>Your resident card</h2>'
      '<div class="cols grow"><div class="dots"></div><div><dl class="small" style="line-height:2.4">'
      '<dt>Name</dt><dd>______________________</dd><dt>Made from (object)</dt><dd>______________________</dd><dt>Habitat (street &amp; number)</dt><dd>______________________</dd>'
      '<dt>Occupation</dt><dd>______________________</dd><dt>Distinguishing features</dt><dd>______________________<br>______________________</dd>'
      '<dt>Afraid of</dt><dd>______________________</dd></dl></div></div>')
b.add('<div class="kicker">Try it</div><h2>Design your town</h2>'
      '<p class="small">Obsession · motto · one dish · one holiday · one neighbour you compete with. Then a crest: a shield, the obsession in the middle, and one tiny joke in the corner.</p>'
      '<div class="cols grow"><div class="dots"></div><div class="small" style="line-height:2.6">'
      'Town name: ________________<br>Obsessed with: ______________<br>Motto: “_______________”<br>Signature dish: _____________<br>'
      'Holiday &amp; date: ____________<br>Rival town: _______________</div></div>')
b.add('<div class="kicker">Try it</div><h2>Invent a holiday</h2>'
      '<p class="small">Formula: <b>a date</b> + <b>a public version of the obsession</b> + <b>a slightly absurd contest</b> + <b>a treat for an animal</b>. '
      'E.g. the Great Wobble Day: swaying platforms, holding a coffee, the title “Wobble Master”, and bread for the seagulls.</p><div class="dots"></div>')
b.add('<div class="kicker">Try it</div><h2>Map your street as an island</h2>'
      '<p class="small">Draw your own street as if it were floating in a sea. Which buildings become towns? Where does the railway go? Who lives in the box on the corner?</p><div class="dots"></div>')

b.add('<div class="kicker">About the author</div><h2>Alina Otkinska</h2>'
      '<p>Artist from Riga and the human behind Pigeon Polly. Paints watercolour and liner sketches, and has been building Wobbleland one resident at a time. '
      'By day, a learning experience designer who designs how people learn; by night, she designs islands.</p>'
      '<p>Walk the streets, find the holidays, and read the recipe book of the island at <b>pigeonpolly.com/wobbleland</b>.</p>'
      '<h3>Also by Alina Otkinska</h3><p><i>Crooked First: A Watercolour &amp; Liner Sketchbook</i><br><i>Ink Sketching: Creative Guide</i><br><i>Watercolor Sketches: Creative Guide</i></p>'
      '<div class="grow"></div><p class="note">the island is still growing. so is the book.</p>')
b.pad_even()

# contents
toc = [('Welcome to Wobbleland', S_WELCOME), ('The Map &amp; the Year', S_MAP)] + [(esc(n), p) for n, p in starts] + [('Make Your Own', S_OWN)]
b.pages[TOC_PAGE - 0]['inner'] = ('<div class="kicker">Contents</div><h2>Inside the island</h2><ul class="clean toc">'
                                  + ''.join(f'<li><span>{t}</span><span>{p}</span></li>' for t, p in toc) + '</ul>')

if __name__ == '__main__':
    d = b.write()
    COV = f"""
.f{{position:absolute;inset:0;background:#f4ecd9}}
.f-map{{position:absolute;left:.4in;right:.4in;top:3.1in;bottom:1.1in;background:url(img/map.jpg) center/contain no-repeat}}
.f-t{{position:absolute;left:.7in;right:.75in;top:.75in;text-align:center}}
.f-t .k{{font:700 9pt Karla;letter-spacing:.24em;text-transform:uppercase;color:{ACC}}}
.f-t h1{{font:600 60pt/1 Fraunces,serif;margin:.08in 0 .06in;color:#231f20}}
.f-t p{{font:italic 400 15pt/1.3 Fraunces,serif;margin:0;color:#3d3633}}
.f-a{{position:absolute;left:0;right:.125in;bottom:.6in;text-align:center;font:700 10pt Karla;letter-spacing:.22em;text-transform:uppercase;color:#231f20}}
.bk{{position:absolute;inset:0;background:{ACC}}}
.b-in{{position:absolute;left:.75in;right:.65in;top:.8in;color:#fff}}
.b-in h2{{font:600 21pt/1.15 Fraunces,serif;margin:0 0 .16in}}
.b-in p{{font:400 10.8pt/1.5 Karla;margin:0 0 .1in}}
.b-in .n{{font:400 16pt/1.1 Caveat,cursive;color:#ffe2a6}}
.crests{{position:absolute;left:.75in;bottom:.7in;display:flex;gap:.08in}} .crests img{{height:.8in}}
.sp{{position:absolute;inset:0;background:#231f20;display:flex;align-items:center;justify-content:center}}
.sp span{{transform:rotate(90deg);white-space:nowrap;color:#f4ecd9;font:600 11pt Fraunces,serif;letter-spacing:.06em}}
"""
    front = ('<div class="f"></div><div class="f-t"><div class="k">A field guide</div><h1>Wobbleland</h1>'
             '<p>Towns, holidays, kitchens and residents<br>of the island that isn\'t there</p></div><div class="f-map"></div>'
             '<div class="f-a">Alina Otkinska · as told by Pigeon Polly</div>')
    back = ('<div class="bk"></div><div class="b-in"><h2>Eleven towns. Thirty-three holidays.<br>One very opinionated pigeon.</h2>'
            '<p>Somewhere in the Baltic Sea there\'s an island that everyone has agreed to pretend isn\'t there. It runs on syrup, its post is delivered by hens '
            '(when they aren\'t kidnapped), and every town is obsessed with one thing a bit too much: lemons, cheese, kettles, buttons, noodles.</p>'
            '<p>Pigeon Polly takes you town by town: the history, the map, a spread for every holiday and every dish, and a bestiary of residents — '
            'from a ghost food critic to a leaf pile that hates rakes. Along the way: studio notes on how it was drawn, and prompts to invent your own town, '
            'resident and holiday.</p><p class="n">hand-painted. no ai. one seagull has filed a complaint.</p></div>'
            '<div class="crests">' + ''.join(f'<img src="img/crest-{c["key"]}.jpg">' for c in DATA[:5]) + '</div>')
    sp = b.spine()
    spine = '<div class="sp"><span>WOBBLELAND · Alina Otkinska</span></div>' if len(b.pages) >= 80 else ''
    cov = write_cover(b, front, back, spine, '#f4ecd9', COV)
    info = dict(pages=len(b.pages), spine_in=sp, cover=cov, slots=len(b.missing))
    json.dump(dict(info, missing=b.missing), open(os.path.join(d, 'build-info.json'), 'w'), indent=1, ensure_ascii=False)
    print(json.dumps(info))
