OV = {}
# ---------- 4–5 contents: one size for every line ----------
def crow2(l, r, p):
    return (f'<div style="display:flex;gap:18px;align-items:baseline;padding:9px 0;border-bottom:1px solid rgba(138,125,112,.25)">'
            f'<span class="serif" style="width:150px;font-size:18px;color:var(--mute)">{l}</span>'
            f'<span class="serif" style="flex:1;font-size:18px">{r}</span><span class="serif" style="font-size:18px">{p}</span></div>')
CONTENTS_ROWS = None  # filled at assemble time (page numbers)

# ---------- 10–11 cubes & spheres ----------
ov('2019 · кубы и шары', '2019 · кубы и шары', '#EFE9DF', '#EFE9DF',
  IMG('y19_cubes', 0, 0, 389, 816)
  + sm('july 2019 · day 6', 430, 70) + ttl('Hollow cubes', 426, 94, 330, 40)
  + st('<p>Day six: boxes with their insides showing. The date and the notes at the top are in Russian.</p>', 430, 160, 320, 16)
  + quote('I had no idea why everybody draws cubes and balls. I drew them anyway.', 430, 590, 320, 28)
  + IMG('y19_spheres', 816, 0, 816, 389)
  + sm('july 2019', 880, 440)
  + st('<p>Spheres, again: light, shadow, reflected light, cast shadow. The notes are in Russian — I was explaining it to myself, because nobody else wanted to listen.</p>', 880, 466, 330, 16)
  + IMG('y19_pyramid', 1240, 440, 340, 250, sh=True, rot=1.5)
  + hand('a pyramid of spheres, and every pencil I owned', 1240, 712, 340, 24, -2))

# ---------- 18–19 trying oil ----------
ov('2020 · пробую масло', '2020 · пробую масло (апрель): космонавт и Йода на тёмной стене; сирень', '#EDE5D8', '#2F2A27',
  sm('april 2020 · oil', 62, 60) + ttl('Trying oil', 58, 84, 360, 64)
  + st('<p>In April 2020 I tried oil paints for the first time.</p>'
       '<p>Baby Yoda (→) was bought by my husband’s friend — and with it she gave me a huge advance of confidence.</p>', 62, 180, 340, 16.5)
  + IMG('y20_lilac', 62, 470, 270, 300, fy=.45, sh=True)
  + hand('lilac, also April — the month of trying everything', 62, 400, 300, 24, -2)
  + IMG('y20_astronaut', 420, 150, 396, 511, fx=.5, fy=.5, zoom=1.6, sh=True)
  + IMG('y20_yoda', 932, 0, 700, 816, fx=.5), fr='#ddd')

# ---------- 20–21 armchair, bottle, selfie ----------
ov('2020 · ещё масло', '2020 · ещё масло: кресло с книгами, бутылка с апельсинами, селфи у мольберта', '#EDE5D8', '#EAE3D6',
  IMG('y20_books', 0, 0, 816, 816, fy=.5)
  + sm('may 2020', 880, 230)
  + st('<p>An armchair and a pile of books (←), then a blue bottle and two oranges.</p><p>You wait for days until a layer dries.</p>', 880, 256, 260, 16)
  + quote('Oil was fun, but slow.', 880, 440, 260, 34)
  + hand('← an armchair and a pile of books · April 2020', 880, 580, 260, 26, -3)
  + IMG('y20_bottle', 1170, 0, 462, 816, fx=.5), fl='#fff')

# ---------- 24–25 june series ----------
ov('2020 · июньская серия', '2020 · июньская серия: кот в духе Мухи в обрез, чёрный кот, натюрморт, варенье', '#EFE7DA', '#EFE7DA',
  IMG('y20_mucha', 0, 0, 816, 816)
  + sm('2 — 24 june 2020 · watercolour', 880, 60)
  + st('<p>A series: a cat in the style of Mucha (←), a black cat, bottles, jam and cake. Trying to understand where the water goes and where it doesn’t.</p>', 880, 86, 330, 16)
  + quote('Mostly, it went everywhere.', 1250, 86, 330, 30)
  + IMG('y20_blackcat', 816, 220, 816, 340, fy=.5)
  + IMG('y20_still', 816, 560, 400, 256, fy=.55)
  + IMG('y20_jam', 1216, 560, 416, 256, fy=.5), fl='#fff')

# ---------- 26–27 everything on the floor ----------
ov('2020 · 2 июня', '2020 · 2 июня: всё нарисованное на полу — карандаш, сангина, кувшин, тыквы, первый масляный пейзаж', '#EFE7DA', '#EFE7DA',
  sm('2 june 2020', 62, 58) + ttl('Everything,<br>on the floor', 58, 82, 330, 46)
  + st('<p>One afternoon I laid out everything I had drawn so far and photographed it. Five photos in fifteen minutes.</p><p>Proof that it was not just one persimmon.</p>', 62, 210, 300, 16)
  + IMG('y20_sang', 0, 470, 380, 346, fy=.45)
  + hand('sanguine — the red chalk!', 400, 700, 200, 26, -4)
  + IMG('y20_pencil', 400, 0, 416, 600, fx=.45)
  + IMG('y20_oilriver', 816, 0, 816, 470, fy=.4)
  + IMG('y20_jug', 816, 470, 420, 346, fy=.5)
  + IMG('y20_pumpk', 1236, 470, 396, 346, fy=.45)
  + hand('my first oil landscape →', 62, 400, 300, 28, -3), fl='var(--mute)', fr='#fff')

# ---------- 28–29 thick paint ----------
ov('2020 · лето: импасто', '2020 · лето: импасто (июль), вино (июнь), Hollow Knight (август) в обрез', '#E8E2EC', '#E8E2EC',
  sm('june — august 2020', 62, 58) + ttl('Thick paint', 58, 82, 330, 46)
  + st('<p>Flowers in impasto — so much paint you could touch it. A bottle of wine in oil. And Hollow Knight, because games count as inspiration too.</p>', 62, 150, 300, 16)
  + IMG('y20_wine', 62, 400, 300, 370, fx=.5, fy=.5, zoom=1.35, sh=True)
  + IMG('y20_impasto', 400, 0, 416, 816, fx=.5)
  + IMG('y20_hollow', 816, 0, 816, 816, fy=.5), fl='var(--mute)', fr='#fff')

# ---------- 44–45 orchid + splatter ----------
ov('2021 · орхидея маслом', '2021 · орхидея маслом (январь) + брызги (март)', '#F1ECF2', '#EEE8E0',
  IMG('y21_orchid', 0, 0, 816, 816, fy=.5)
  + IMG('y21_splatter', 952, 0, 680, 680)
  + sm('january — march 2021', 880, 704)
  + st('<p>← January: an orchid in oil. → March: I just threw paint at the paper. Very therapeutic. Zero control.</p>', 880, 728, 690, 16), fl='#fff')

# ---------- 48–49 crowffee, café, sink ----------
ov('2021 · «Where is my crowffee?»', '2021 · «Where is my crowffee?» (5 апреля), кафе с людьми, раковина гуашью', '#E9DFD4', '#EAE3D8',
  hand('Where is my crowffee?', 62, 80, 260, 40, -4) + sm('5 april 2021', 64, 200)
  + st('<p>A crow who lost his coffee. Coffee beans everywhere, except in the cup on his head.</p>', 64, 226, 250, 16)
  + IMG('y21_crow', 330, 0, 486, 816, fx=.5)
  + IMG('y21_cafe', 816, 0, 816, 520, fy=.5)
  + sm('april 2021 · gouache', 880, 560)
  + st('<p>A café with people in it (the people are still a problem) and a sink. I drew whatever was in front of me — even the dishes.</p>', 880, 586, 320, 16)
  + IMG('y21_sink', 1232, 520, 400, 296, fy=.55), fr='#fff')

# ---------- 50–51 colour theory + Venice ----------
ov('2021 · теория цвета', '2021 · теория цвета (май): квадраты + Венеция тушью', '#F6F3EC', '#F6F3EC',
  IMG('y21_sq_bold', 0, 0, 408, 408, zoom=1.14)
  + IMG('y21_sq_grey', 408, 0, 408, 408, zoom=1.14)
  + IMG('y21_sq_col', 62, 450, 220, 220, fx=.22, fy=.51, zoom=1.85)
  + IMG('y21_sq_col', 300, 450, 220, 220, fx=.75, fy=.51, zoom=1.85)
  + sm('may 2021', 545, 452) + ttl('Colour theory, homework style', 541, 476, 220, 26)
  + st('<p>Squares, values, complementary colours. The same pattern in grey, then in colour. Not glamorous. Very useful.</p>', 545, 560, 215, 15)
  + IMG('y21_venice', 816, 0, 816, 816)
  + hand('Venice in ink — a lot of windows, a lot of patience', 62, 720, 460, 26, -2), fr='#fff')

# ---------- 52–53 gouache colour (crisp swatches, no paper) ----------
ov('2021 · апрель–май: цвет гуашью', '2021 · апрель–май: цвет гуашью — шкалы, спирали, «один серый на четырёх фонах»', '#FAF8F3', '#FAF8F3',
  IMG('y21_scale', 62, 62, 400, 420, zoom=1.25)
  + hand('yellow → violet,<br>red → teal,<br>blue → orange', 70, 510, 300, 30, -3)
  + sm('april — may 2021 · gouache', 500, 64, w=260)
  + st('<p>More homework. Mixing every colour into its opposite, painting one spiral in primaries and one in a single magenta.</p>', 500, 90, 260, 16)
  + IMG('y21_spiral', 476, 420, 300, 300, zoom=1.2)
  + IMG('y21_magenta', 876, 62, 340, 340, zoom=1.2)
  + IMG('y21_albers', 1250, 62, 340, 255, zoom=1.16)
  + hand('the small squares are the same grey. Honestly.', 1250, 335, 340, 26, -2)
  + IMG('y21_pinwheel', 876, 450, 540, 340, zoom=1.07)
  + hand('one triangle, every colour', 1440, 600, 160, 26, -4), fl='var(--mute)')

# ---------- 54–55 mountains, budgie, selfie ----------
ov('2021 · июль: синие горы', '2021 · июль: синие горы, волнистый попугай + селфи', '#E4E9EE', '#E4E9EE',
  IMG('y21_mount', 0, 0, 816, 560, zoom=1.08)
  + sm('july 2021', 62, 600)
  + st('<p>Blue mountains, painted in one go, and a budgie in soft yellow and blue (→).</p>', 62, 626, 380, 16.5)
  + IMG('selfie_red', 520, 500, 230, 306, fy=.4, sh=True, rot=2)
  + hand('hi, it’s me again', 300, 740, 190, 26, -4)
  + IMG('y21_budgie', 816, 0, 816, 816), fl='var(--mute)', fr='#fff')

# ---------- 56–57 faces in parts ----------
ov('2021 · лица по частям', '2021 · лица по частям: глаза (июль), нос и губы (30 августа)', '#F3ECE6', '#F3ECE6',
  IMG('y21_eyes', 0, 0, 816, 560, zoom=1.15)
  + sm('july — august 2021', 62, 600) + ttl('Faces, one piece at a time', 58, 624, 600, 36)
  + st('<p>If people don’t work out as a whole, try them in parts. Eyes in July — one blue, one green. A nose and lips on 30 August (→).</p>', 62, 680, 560, 16)
  + IMG('y21_face', 816, 0, 816, 816, zoom=1.08), fr='#fff')

# ---------- 58–59 teal beetle, sandwiches, snail ----------
ov('2021 · бирюзовый жук', '2021 · бирюзовый жук (16 августа), бутерброды (сентябрь), улитка с хвостом кота (октябрь)', '#E9ECE8', '#E9ECE8',
  IMG('y21_beetle', 0, 0, 816, 816)
  + IMG('y21_pbj', 816, 0, 816, 520, zoom=1.2)
  + sm('september · october 2021', 880, 556)
  + st('<p>← A teal beetle, 16 August. ↑ Peanut butter and jelly in September. → A snail in gouache in October — with a cat’s tail sneaking into the photo.</p>', 880, 582, 320, 16)
  + IMG('y21_snail', 1232, 520, 400, 296, fy=.5), fl='#fff', fr='#fff')

# ---------- 60–61 october ink ----------
ov('2021 · октябрь тушью', '2021 · октябрь тушью: скелеты и кракен на тёмном', '#1E1C1F', '#1E1C1F',
  IMG('y21_skel', 0, 0, 816, 816)
  + IMG('y21_kraken', 816, 0, 816, 600, fy=.45)
  + sm('october 2021 · ink', 880, 640, '#b9ab98') + ttl('October means ink', 876, 664, 400, 36, '#F2ECE4')
  + st('<p>Skeletons and a kraken. A year after the first Inktober, the lines got braver.</p>', 1240, 668, 330, 16, '#F2ECE4'), fl='#888', fr='#888')

# ---------- 62–63 white cat + apothecary jars ----------
ov('2021 · ноябрь: белый кот', '2021 · ноябрь: белый кот в гирлянде в обрез + банки-аптека', '#1F1B22', '#EFE7DA',
  IMG('y21_whitecat', 0, 0, 816, 640, fy=.3)
  + sm('november 2021', 62, 672, '#b9ab98')
  + st('<p>A white cat tangled in fairy lights (↑) and apothecary jars (→). A year after the witch, I was still drawing shelves full of bottles.</p>', 62, 698, 640, 16, '#F2ECE4')
  + IMG('y21_jars', 816, 0, 816, 816), fl='#888', fr='#fff')

# ---------- 64–65 swatches insert ----------
ov('2021 · вставка «Выкраски»', '2021 · вставка «Выкраски»: дом с выкрасками + камин (5 декабря)', '#F3E9DC', '#F3E9DC',
  IMG('y21_swatch', 0, 0, 816, 816)
  + IMG('y21_fire', 816, 0, 816, 600, fy=.4)
  + sm('insert · swatches · december 2021', 880, 636)
  + st('<p>5 December: a fireplace (↑). Then a snowy house, tested colour by colour on the side before any of it went into the painting (←).</p>', 880, 662, 380, 16)
  + hand('swatches first, house second — the notes are in Russian again', 1290, 650, 300, 26, -3), fl='#fff')

# ---------- 66–67 last week of 2021 ----------
ov('2021 · последняя неделя декабря', '2021 · последняя неделя декабря: открытки 22, зима 25, ферма 28, булочка 30, фонарь 31', '#EDF1F4', '#EDF1F4',
  sm('december 2021', 62, 58) + ttl('Counting down<br>to New Year', 58, 82, 300, 40)
  + st('<p>The last week of 2021: almost a painting a day. Two postcards, winter fields, a cinnamon bun, a lantern with rowan berries.</p>', 62, 196, 300, 16)
  + CUT('y21_cards', 395, 50, h=460, rot=-3)
  + hand('22.12 · two postcards', 420, 560, 260, 28, -3)
  + IMG('y21_winter', 0, 470, 330, 346, zoom=1.12)
  + hand('25.12', 350, 700, 120, 30, -4)
  + IMG('y21_farm', 816, 0, 816, 440, zoom=1.1)
  + hand('28.12', 880, 456, 120, 30, -4)
  + IMG('y21_bun', 880, 510, 380, 285, zoom=1.12, sh=True, rot=-1.5)
  + hand('30.12', 1150, 456, 120, 30, -4)
  + CUT('y21_lantern', 1290, 470, h=320, rot=3)
  + hand('31.12', 1540, 520, 80, 30, -4), fr='var(--mute)')

# ---------- 70–71 Spain commission ----------
ov('2022 · заказ в Испанию', '2022 · заказ в Испанию: коты и тот же рисунок на столе — рядом', '#EDE6DD', '#EDE6DD',
  '<div class="airmail" style="top:0;z-index:30"></div>'
  + sm('january 2022 · commission', 62, 48) + ttl('Someone<br>paid me<br>for this', 58, 72, 230, 34)
  + st('<p>My first commissions came in January 2021, a few rare ones that summer.</p><p>In January 2022 these two cats flew to Spain: one in a tie, one in a yellow T-shirt.</p>', 62, 220, 220, 15.5)
  + hand('the same cats, on my desk, next to the paints →', 62, 560, 220, 26, -3)
  + IMG('y22_cats', 300, 0, 516, 816, fy=.5)
  + IMG('y22_desk', 816, 0, 816, 816), fl='var(--mute)', fr='#fff')

# ---------- 74–75 postcards 2022: Postcrossman + Riga Castle, cut out with their paper ----------
ov('2022 · открытка «Postcrossman»', '2022 · открытки: «Postcrossman» и Рижский замок (февраль), заметки о композиции', '#D9C6AE', '#D9C6AE',
  sm('february 2022 · postcards', 62, 58) + ttl('Postcards for strangers', 58, 82, 420, 44)
  + st('<p>Postcrossing: you send a postcard to a random person somewhere in the world, and someone else sends one to you.</p><p>Riga Castle on 13 February (↓) and “Postcrossman” — rusty texture, ink blots, a butterfly and advice I should take myself (→).</p>', 62, 196, 400, 16)
  + CUT('y22_castle', 90, 400, w=570, rot=-2.5)
  + CUT('y22_postcrossman', 880, 50, w=700, rot=2)
  + hand('“If you want to be happy — be!”', 880, 600, 300, 36, -4)
  + IMG('y22_notes', 1210, 596, 422, 220, fy=.45)
  + sm('28 february · composition notes', 1210, 572), fl='var(--mute)', fr='#fff')
OV['2022 · Рижский замок открыткой'] = None

# ---------- 88–89 pumpkin in oil + morning selfie ----------
ov('2022 · тыква маслом', '2022 · тыква маслом (сентябрь) на тёмном + селфи утром', '#2B2522', '#EDE5D8',
  IMG('y22_jack', -16, 0, 832, 816)
  + sm('september 2022 · oil', 880, 64) + ttl('Back to oil, for one pumpkin', 876, 88, 230, 34)
  + st('<p>Two years after my first oils, I took them out again. Autumn is pumpkin season.</p>', 880, 240, 220, 16)
  + hand('good morning →', 900, 640, 200, 32, -4)
  + IMG('selfie_morning', 1132, 0, 500, 816, fy=.4), fl='#fff', fr='#fff')

# ---------- 98–99 boots + tools ----------
ov('2023 · ботинки с тюльпаном', '2023 · ботинки с тюльпаном и брызгами (февраль) + мои инструменты (август)', '#F4F0EA', '#ECE6DC',
  IMG('y23_boots', 0, 0, 816, 640, fy=.45, zoom=1.08)
  + sm('february 2023', 62, 672)
  + st('<p>Boots, a tulip, and a lot of orange splatter. Sometimes you just flick the brush and see where it lands.</p>', 62, 698, 520, 16)
  + hand('my tools, August 2023 →', 868, 330, 120, 28, -6)
  + IMG('y23_tools', 1000, 0, 632, 816), fr='#fff')

# ---------- 90–91 Día de Muertos: flags only over the text, no stripe on the art ----------
_n = B('2022-pigeon-polly-celebrates-dia-de-muertos')
_cols = ['#B8322B', '#2F8C8C', '#E8A33A', '#7A3E8C', '#D9622B', '#2F4F8C', '#E05E8A']
ov('5 · Полли 2022 Día', '5 · Полли 2022 Día de Muertos — флажки только над текстом', '#E7A64A', '#E7A64A',
  '<div class="papel" style="left:20px;top:0">' + ''.join(f'<i style="background:{_cols[i%7]}"></i>' for i in range(5)) + '</div>'
  + '<svg style="position:absolute;left:0;top:0;width:340px;height:20px;z-index:21" viewBox="0 0 340 20"><path d="M0 4 Q170 14 340 4" stroke="#5a3a1a" stroke-width="1.5" fill="none"/></svg>'
  + head(5, 'Celebrates Día de Muertos', 2022, 62, 130, '#3A1F3D', 270)
  + txt('A skeleton Polly, one candle and a whole page of marigold orange.<br><br>Día de Muertos is a holiday about remembering, but it looks like a party: sugar skulls, flowers, candles, colour everywhere. I love that mix. Polly wears her bones on the outside and still looks cheerful about it.', 62, 260, 270, 'story', 'color:#3A1F3D;font-size:16px')
  + hand('¡Feliz Día de Muertos!', 62, 660, 280, 38, -4, '#3A1F3D')
  + IMG(_n, 400, 0, 1232, 816, zoom=1.07), fl='#3A1F3D', fr='#3A1F3D')

# ---------- 120–121 pumpkin portrait + iced coffees ----------
ov('2023 · тыквоголовый', '2023 · тыквоголовый портрет (октябрь) + CAFFEINE (декабрь)', '#EDE5D8', '#EDE5D8',
  IMG('y23_pumpkin', 0, 0, 816, 816)
  + IMG('y23_caffeine', 952, 0, 680, 680)
  + sm('october — december 2023', 880, 704)
  + st('<p>← A portrait with a pumpkin for a head, October. ↑ Iced coffees, in December. Yes, iced. Caffeine is a lifestyle.</p>', 880, 728, 700, 15.5), fl='#fff')

# ---------- 134–135 shop front ----------
ov('2024 · витрина', '2024 · витрина мясной лавки (март)', '#E8C9A4', '#EDE5D8',
  sm('march 2024', 62, 60, '#7a5a3a') + ttl('Shop<br>fronts', 58, 84, 500, 110)
  + st('<p>A shop front: signs, windows, a plant, and a lot of tiny lettering.</p>', 62, 360, 360, 18)
  + hand('every sign = one more tiny word to letter →', 62, 640, 420, 32, -3)
  + IMG('y24_shop', 816, 0, 816, 597)
  + hand('“Beer Restaurant Pa Pa” — every letter by hand', 880, 640, 600, 30, -2), fr='var(--mute)')

# ---------- 136–137 the sketchbook goes out: every photo whole ----------
ov('2024 · апрель: скетчбук', '2024 · апрель: скетчбук на улицу — кирпичный дом (01.04) крупно на всю страницу, спящая в автобусе и кафе Caffeine (15.04)', '#EDE6DD', '#EDE6DD',
  IMG('y24_brick', 0, 0, 776, 636, fx=.42)
  + sm('april 2024', 62, 654) + ttl('The sketchbook goes out', 58, 676, 700, 34)
  + st('<p>1 April: a brick house, held up against the brick house.<br>15 April: the bus, then a café →</p>', 62, 722, 690, 15)
  + IMG('y24_bus', 856, 0, 388, 816, fx=.55, fy=.6)
  + IMG('y24_caffeine', 1244, 0, 388, 816, fx=.42), fl='#fff', fr='#fff')

# ---------- 138–139 ramen ----------
ov('2024 · рамен', '2024 · рамен: тушью над настоящей миской (14.04) и через неделю в цвете (21.04) + Vairāk Saules (07.04)', '#F1E6E2', '#F1E6E2',
  IMG('y24_ramen', 0, 0, 612, 816)
  + hand('14 April — ink, over the real bowl', 632, 110, 125, 30, -4)
  + sm('april 2024 · cafés', 636, 700, w=140)
  + IMG('y24_yakuza', 856, 0, 520, 693)
  + hand('a week later — in colour ↑', 880, 720, 400, 30, -2)
  + hand('7 April: the waitress was called Alya', 1400, 250, 210, 26, -3)
  + IMG('y24_saules', 1392, 400, 240, 320, sh=True), fl='#fff')

# ---------- 140–141 dentist comic: the sketchbook pages themselves, big ----------
ov('2024 · комикс', '2024 · комикс-дневник: поход к стоматологу (апрель)', '#F3EFE6', '#F3EFE6',
  sm('april 2024 · a comic', 62, 58) + ttl('A day at the dentist', 58, 82, 600, 40)
  + st('<p>As it happened: last meal, stress, a taxi to the wrong city — then “say cheese”, a syringe and a lot of question marks.</p>', 62, 138, 600, 16)
  + IMG('y24_dent1', 62, 230, 560, 500, fy=.45, zoom=1.11, sh=True, rot=-1)
  + hand('1 · before', 640, 300, 120, 30, -4)
  + IMG('y24_dent2', 880, 40, 440, 393, fy=.45, zoom=1.11, sh=True, rot=1.5)
  + hand('2 · during', 1350, 120, 200, 30, -4)
  + IMG('y24_dent3', 1152, 400, 440, 393, fy=.45, zoom=1.11, sh=True, rot=-1.5)
  + hand('3 · “Am I in heaven?”', 880, 560, 240, 32, -3))

# ---------- 148–149 car with a boat + blue dog, both whole ----------
ov('2024 · машина', '2024 · машина с лодкой (июль) + синяя собака (август)', '#E6EAEE', '#E6EAEE',
  IMG('car_boat', 0, 0, 728, 711)
  + sm('july 2024', 62, 734) + st('<p>A car with a boat on its roof, on pages 5, 6 and 7 of the sketchbook.</p>', 62, 756, 640, 16)
  + IMG('blue_dog', 1132, 0, 500, 650, fy=.45)
  + sm('august 2024', 880, 64) + st('<p>A dog, in blue. With a red nose, for some reason.</p>', 880, 90, 220, 17)
  + hand('summer pages →', 880, 300, 220, 34, -4), fr='#fff')

# ---------- 150–151 McDonald’s tray, night street, shelf of words ----------
ov('2024 · ночная', '2024 · ночная улица (январь), полка из 30 книг-слов (сентябрь), McDonald’s рядом с подносом (декабрь)', '#E3E2E6', '#EFE9DE',
  IMG('y24_mcd', 0, 0, 612, 816)
  + hand('17 December: the tray, and the tray', 632, 120, 130, 28, -5)
  + IMG('y24_night', 816, 0, 420, 560, fy=.55)
  + IMG('y24_shelf', 1236, 0, 396, 396)
  + sm('2024 · one sketchbook', 880, 600)
  + st('<p>31 January, 18:02 — a street at night, held up against the street (↑).</p><p>September: a shelf of 30 numbered books — thirty words, one for every day of October (↗).</p>', 880, 626, 380, 16), fl='#fff')

# ---------- 162–163 wedding invitations: every photo whole ----------
ov('2025 · 3 января', '2025 · 3 января: приглашения на свадьбу — контур 18:44, надпись 20:01, готово 23:59', '#EFE6E0', '#EFE6E0',
  sm('3 january 2025', 62, 58) + ttl('One day, one invitation', 58, 82, 600, 40)
  + st('<p>Wedding invitations: drawn, lettered and finished in a single evening.</p>', 62, 136, 600, 16)
  + IMG('y25_wed1', 62, 200, 440, 330, sh=True, rot=-1.5)
  + hand('18:44 · lines', 530, 260, 220, 30, -3)
  + IMG('y25_wed2', 300, 460, 440, 330, sh=True, rot=1.5)
  + hand('20:01 · the red letters', 62, 600, 210, 30, -3)
  + hand('23:59 · done. Just.', 862, 360, 110, 30, -5)
  + IMG('y25_wed3', 977, 0, 655, 816), fr='#fff')

# ---------- 2025 kit: ferry bleed, café top bleed, espresso crop, grinder card cut out ----------
ov('2025 · январь–февраль: краски', '2025 · январь–февраль: краски всегда с собой — набор в дороге, кофемашина, Costa, кофемолка-открытка', '#E9E4DD', '#E9E4DD',
  IMG('y25_ferry', 0, 0, 612, 816)
  + sm('jan — feb 2025', 634, 64, w=140)
  + st('<p>A tin of Mission Gold, a water brush, a sketchbook the size of my hand. That is the whole studio.</p><p>It fits in a coat pocket, so it goes everywhere.</p>', 634, 90, 136, 14.5)
  + hand('the swatches are labelled. I am that person.', 634, 560, 136, 25, -5)
  + IMG('y25_costa', 856, 0, 776, 470, fy=.55)
  + IMG('y25_espresso', 856, 470, 430, 346, fx=.56, fy=.66, zoom=1.5)
  + CUT('y25_grinder', 1330, 500, h=290, rot=4), fl='#fff')

# ---------- 2025 laundry + café ----------
ov('2025 · прачечная', '2025 · прачечная (февраль) + кафе в скетчбуке (май)', '#EEE9F0', '#EEE9F0',
  IMG('y25_laundry', 0, 0, 740, 670)
  + sm('february · may 2025', 62, 692)
  + st('<p>A laundromat in February, a café in May. Wherever I sit for longer than ten minutes, a sketchbook comes out.</p>', 62, 716, 640, 15)
  + hand('May: the café, on my palm →', 880, 330, 170, 30, -5)
  + IMG('y25_cafebook', 1080, 40, 500, 736, fy=.47, zoom=1.15, sh=True, rot=1.5))

# ---------- 2025 Polly on the train: both stages big, to the edges ----------
ov('2025 · как рисовалась Полли в поезде', '2025 · как рисовалась Полли в поезде (28.09): тушь и первый фиолетовый → готово, кот спит рядом', '#ECE4EE', '#ECE4EE',
  IMG('y25_ptrain1', 0, 0, 612, 816)
  + sm('28 september 2025', 634, 64, w=140)
  + hand('16:08 — ink and the first purple', 634, 110, 136, 28, -4)
  + st('<p>Polly on a night train, with a pumpkin mug and worm chips. Taped to a board, on the bed.</p>', 634, 560, 136, 14.5)
  + hand('18:15 — done. The cat slept through both.', 876, 520, 130, 26, -5)
  + IMG('y25_ptrain2', 1020, 0, 612, 816), fl='#fff', fr='#fff')

# ---------- 2025 desk: Pumpkin Spice Season in progress, croissant pencil → ink ----------
ov('2025 · осень за столом', '2025 · осень за столом: «Pumpkin Spice» с котом (06.09) + круассан в кофе — карандаш (11.10) и тушь (13.10)', '#EDE3D6', '#EDE3D6',
  IMG('y25_desk', 0, 0, 612, 816, fy=.55)
  + sm('6 september 2025', 634, 64, w=140)
  + st('<p>“Pumpkin Spice Season”, in purple. Friends on the laptop, the cat in the window, fairy lights on.</p>', 634, 90, 136, 14.5)
  + hand('autumn officially starts here', 634, 600, 136, 26, -5)
  + IMG('y25_croiss1', 880, 50, 380, 507, zoom=1.08, sh=True, rot=-3)
  + hand('11 October · pencil', 900, 600, 260, 30, -3)
  + IMG('y25_croiss2', 1180, 230, 420, 560, zoom=1.06, sh=True, rot=2, z=11)
  + hand('13 October · ink, everything labelled', 1300, 70, 300, 28, -3), fl='#fff')

# ---------- Breakfasts: finished pages bleed, ink pages as loose sheets ----------
ov('2025 · серия «Завтраки»', '2025 · серия «Завтраки» (октябрь): обложка с котом + Латвия тушью (13.10) и в цвете (16.10)', '#F2EADF', '#F2EADF',
  IMG('y25_bfcover', 0, 0, 612, 816)
  + hand('the cat did not help', 634, 660, 136, 28, -5)
  + sm('october 2025', 634, 64, w=140) + ttl('Break-<br>fast', 630, 88, 140, 40)
  + st('<p>A series: breakfasts of the world. One country per page, ink first, colour later.</p>', 634, 200, 136, 14.5)
  + IMG('y25_bflv_ink', 874, 60, 186, 248, zoom=1.04, sh=True, rot=-3)
  + hand('13 Oct · ink', 880, 330, 180, 30, -3)
  + st('<p>Latvia first: sprats on rye, semolina mousse, curd snack.</p><p>16 Oct: colour →</p>', 880, 600, 180, 15)
  + IMG('y25_bflv', 1072, 0, 560, 760), fl='#fff', fr='#fff')

ov('2025 · «Завтраки»: США', '2025 · «Завтраки»: США — тушь (13.10), в работе с котом (19.10, 14:00), готово (16:57)', '#EEE6DA', '#EEE6DA',
  IMG('y25_bfus_cat', 0, 0, 612, 816)
  + hand('my supervisor ←', 634, 520, 136, 28, -6)
  + sm('19 october 2025', 634, 64, w=140)
  + st('<p>USA: pancakes, a waffle, a donut, bacon, an egg and a mug of coffee.</p>', 634, 90, 136, 14.5)
  + IMG('y25_bfus_ink', 874, 60, 186, 248, zoom=1.04, sh=True, rot=-3)
  + hand('13 Oct · ink', 880, 330, 180, 30, -3)
  + hand('19 Oct, 16:57 — done →', 880, 600, 170, 30, -4)
  + IMG('y25_bfus', 1072, 0, 560, 760), fl='#fff', fr='#fff')

ov('2025 · «Завтраки»: Англия', '2025 · «Завтраки»: Англия и Куба в цвете, Китай и Испания тушью', '#F1EBE2', '#F1EBE2',
  IMG('y25_bfeng', 0, 0, 612, 816)
  + hand('England, on the Timers', 634, 90, 136, 30, -4)
  + hand('Cuba →', 660, 640, 110, 34, -4)
  + IMG('y25_bfcuba', 856, 0, 444, 816, fy=.5)
  + IMG('y25_bfspain_ink', 1300, 0, 332, 408, fy=.5)
  + IMG('y25_bfchina_ink', 1300, 408, 332, 408, fy=.5), fl='#fff', fr='#fff')

ov('Трамвайная остановка', 'Трамвайная остановка зимой — панорама на развороте', '#E9E8EA', '#E9E8EA',
  IMG('tram_stop', 179, 206, 1274, 610)
  + sm('a tram stop, winter', 62, 64) + ttl('Waiting for the tram', 58, 88, 640, 44)
  + hand('a sketchbook spread is basically a tram window', 900, 70, 480, 32, -2), fl='#fff', fr='#fff')

# ---------- 192–193: Seven years later — pencil and colour on one spread ----------
ov('14 · Полли 2026', '14 · Полли 2026 «Seven years later» — карандаш слева, цвет справа', '#F1E6E3', '#F1E6E3',
  sm('pigeon polly · no. 14 · 2026', 62, 58) + ttl('Seven years later', 58, 82, 680, 40)
  + st('<p>In 2026 life spiralled me right back to applying to university. I got into a second master’s — but I couldn’t combine it with work, so I had to withdraw.</p>', 62, 140, 330, 14.5)
  + st('<p>Seven years after the first Polly wrote her diploma, here she is again: diplomas on the wall, a university application on the screen, a bag of Worm Chips on the desk. Some things never change.</p>', 410, 140, 330, 14.5)
  + IMG('y26_seven', 0, 262, 776, 554)
  + hand('5 July · pencil, taped to a board', 880, 650, 400, 30, -2)
  + hand('…and colour ↑', 1330, 690, 260, 34, -4)
  + IMG('/home/user/website/site/images/bird/2026-pigeon-polly-seven-years-later.jpg', 856, 0, 776, 615), fl='#fff')
OV['2026 · «Seven years later» — карандаш'] = None

# ---------- 204–205: the desk + Polly in the sketchbook window (photo turned the right way up) ----------
ov('2026 · рабочий стол', '2026 · рабочий стол (май) + Полли в окне скетчбука (23.05)', '#EDE6DC', '#EDE6DC',
  IMG('y26_desk', 0, 0, 776, 582)
  + sm('may 2026', 62, 610) + ttl('The desk, as it is', 58, 634, 600, 40)
  + st('<p>A laptop, a paint box, a ginger cat. This is where most of this book happened — between work calls.</p>', 62, 690, 560, 15)
  + IMG('y26_pwin1r', 856, 0, 776, 582, fy=.62)
  + hand('23 May — Polly, in a window of the sketchbook ↑', 880, 620, 420, 30, -2), fl='#fff', fr='#fff')
OV['2026 · как рисовалась Полли в окне'] = None

# ---------- smoke, bus, rich legs ----------
ov('2026 · дым над городом', '2026 · дым над городом (март), автобус (30.03), «богатые» ноги (01.04)', '#E9E7E3', '#E9E7E3',
  IMG('y26_smoke', 0, 0, 612, 816)
  + sm('march 2026', 634, 64, w=140)
  + st('<p>Smoke over the city, in March. Watercolour, with the paint box still in the shot.</p>', 634, 90, 136, 14.5)
  + sm('30 march · 1 april', 880, 64, w=280)
  + st('<p>On the bus: a pole, a pen, a lot of wires. Two days later — a pair of very rich legs and a VERY Rich brand bag.</p>', 880, 90, 280, 15)
  + IMG('bus_ink', 856, 330, 324, 486)
  + IMG('y26_rich', 1180, 0, 452, 816, fx=.55), fl='#fff', fr='#fff')

# ---------- morning bus diary ----------
ov('2026 · дневник в автобусе', '2026 · дневник в автобусе по утрам: HARD MORNING (25.05), носы (19.05), «Why are you drawing me?» (08.07)', '#E9E9E6', '#E9E9E6',
  IMG('y26_hard', 0, 0, 612, 816)
  + hand('25 May, 08:38 — HARD MORNING', 634, 600, 136, 28, -5)
  + sm('2026 · the morning bus', 880, 58) + ttl('08:40,<br>the bus', 876, 82, 300, 48)
  + st('<p>Every morning, one stop to the next. Whoever sits opposite gets drawn. Some of them notice.</p><p>8 July, on the right: “Why are you drawing me?”</p>', 880, 200, 290, 15)
  + IMG('y26_noses', 856, 330, 340, 486)
  + IMG('y26_why', 1196, 0, 436, 816, fx=.5)
  , fl="#fff", fr="#fff")

# ---------- blueberries + Rolleicord ----------
ov('2026 · черника', '2026 · черника: начата 05.07.2025, закончена 12.07.2026 + Rolleicord: тушь ночью (11.06, 23:07) и при дневном свете (12.06)', '#ECE7E1', '#ECE7E1',
  IMG('y25_blue1', 0, 0, 388, 816, fx=.32)
  + IMG('y26_blue2', 388, 0, 388, 816, fx=.56)
  + sm('blueberries · rolleicord', 880, 58, w=280)
  + hand('← July 2025: started. July 2026: finished. A year, give or take.', 880, 90, 290, 28, -3)
  + hand('11 June, 23:07 — ink at night ↓ · next morning, colour →', 880, 220, 290, 25, -3)
  + IMG('y26_cam1', 856, 330, 324, 486)
  + IMG('y26_cam2', 1180, 0, 452, 816, fx=.55), fl='#fff', fr='#fff')

# ---------- bus, July ----------
ov('2026 · автобус, июль', '2026 · автобус, июль: цитата Бродского (21.07), «что за музыка?» (22.07), женщина с цветком (29.07)', '#E6E8EA', '#E6E8EA',
  IMG('y26_brodsky', 0, 0, 612, 816)
  + sm('july 2026 · the bus', 634, 64, w=140)
  + hand('21 July — and a line of Brodsky', 634, 100, 136, 28, -4)
  + IMG('y26_flower', 856, 0, 324, 486)
  + IMG('y26_music', 1180, 0, 452, 816, fx=.5)
  + hand('29 July — a flower and a bag ↑', 880, 520, 280, 28, -3)
  + hand('22 July: “I wonder what music he’s listening to” →', 880, 620, 280, 26, -3), fl='#fff', fr='#fff')

# ---------- sketchbook vs the world ----------
ov('2026 · скетчбук против мира', '2026 · скетчбук против мира: утки (22.04), дорожные работы (04.06), забор с цветами (31.07)', '#E5EBE1', '#E5EBE1',
  IMG('y26_roadworks', 0, 0, 388, 816, fx=.4)
  + IMG('y26_ducks', 388, 0, 388, 816, fx=.5)
  + sm('april — july 2026', 876, 64, w=130) + ttl('Hold it up', 872, 88, 140, 36)
  + st('<p>Draw it, then hold the page up against the real thing. The world usually wins.</p>', 876, 190, 130, 14)
  + hand('← 4 June road works, 22 April ducks', 876, 420, 130, 25, -5)
  + hand('31 July: the fence, the flowers, the pen →', 876, 600, 130, 25, -5)
  + IMG('y26_fence', 1020, 0, 612, 816), fl='#fff', fr='#fff')

# ---------- plein air, Riga: every stage big, to the edges ----------
ov('2026 · пленэр в Риге', '2026 · пленэр в Риге (9 августа): тушь на месте → цвет → готово рядом с тем самым домом и под мостом', '#E7EBE2', '#E7EBE2',
  IMG('plein_1', 0, 0, 388, 816, fx=.45)
  + IMG('plein_2', 388, 0, 388, 816, fx=.5)
  + IMG('plein_3', 856, 0, 452, 816, fx=.5)
  + IMG('y26_plein', 1308, 0, 324, 486, fy=.5)
  + sm('9 august 2026 · plein air', 1326, 512, w=290) + ttl('Painting outside', 1322, 536, 290, 30)
  + st('<p>Riga, a block of flats with SPG on the roof. Ink on the spot, then colour, fast. Then once more under the bridge, for the record ↑</p>', 1326, 586, 280, 13.5), fl='#fff', fr='#fff')

# ---------- red hair + train portrait ----------
ov('2026 · рыжая', '2026 · рыжая с поталью (сентябрь) + портрет в поезде (1.10)', '#F1E7E2', '#F1E7E2',
  IMG('y26_redhair', 0, 0, 612, 816)
  + hand('gold leaf!', 634, 300, 136, 36, -6)
  + IMG('train_portrait', 1212, 0, 420, 574)
  + sm('september · october 2026', 880, 64, w=300)
  + st('<p>A red-haired woman with gold leaf in September. Someone on the train on 1 October.</p><p>Remember when people didn’t work out? Five years later, they sort of do.</p>', 880, 90, 300, 15)
  + hand('1 October, the train ↗', 880, 640, 300, 32, -3), fl='#fff', fr='#fff')

# ---------- from the window ----------
ov('2026 · из окна', '2026 · из окна (23.09): маскарон на доме напротив + натюрморт с котом (09.09)', '#E8E6E2', '#E8E6E2',
  IMG('y26_facade', 0, 0, 612, 816)
  + hand('23 September: the house across the street, and its jester', 634, 200, 136, 26, -5)
  + IMG('y26_mascaron', 856, 0, 388, 560, fy=.55)
  + IMG('y26_toast', 1244, 0, 388, 816, fx=.5)
  + hand('9 September: toast, Dune, a cat who wants the toast →', 880, 600, 340, 26, -3), fl='#fff', fr='#fff')

# ---------- witchy October ----------
ov('2026 · октябрь: лягушка', '2026 · октябрь: лягушка в шляпе, отравленное яблоко, сапоги', '#E6E1EC', '#E6E1EC',
  IMG('y26_frog', 0, 0, 612, 816)
  + sm('october 2026', 634, 64, w=140)
  + st('<p>A witchy October: a frog in a hat, a poison apple and a pair of boots.</p>', 634, 90, 136, 15)
  + IMG('y26_apple', 856, 0, 388, 816, fx=.5)
  + IMG('y26_boots', 1244, 0, 388, 816, fx=.5), fl='#fff', fr='#fff')

# ---------- Goat Town: the whole process, two spreads (secret until 31.12.2026; the watermelon window stays out) ----------
_C = '/home/user/website/site/images/calendar-2027/'
_g1 = sp('Город коз: от линии до цвета', '#F1EBDF', '#F1EBDF',
  IMG('goat_lineall', 0, 0, 612, 816)
  + sm('2026 · goat town', 634, 58, w=140)
  + ttl('What if every window had <span style="color:var(--org)">a goat in it?</span>', 630, 82, 142, 26)
  + hand('01 — one pen, many windows ←', 634, 420, 136, 26, -4)
  + hand('02 — first washes, house by house →', 634, 600, 136, 26, -4)
  + IMG(_C + '03.jpg', 856, 0, 388, 408)
  + IMG(_C + '05.jpg', 1244, 0, 388, 408)
  + IMG(_C + '06.jpg', 856, 408, 388, 408)
  + IMG(_C + '07.jpg', 1244, 408, 388, 408), fl='#fff', fr='#fff')
_g2 = sp('Город коз: цвет и календарь', '#F1EBDF', '#F1EBDF',
  IMG(_C + '09-r.jpg', 0, 0, 640, 432)
  + IMG(_C + '10-r.jpg', 0, 432, 640, 384)
  + hand('more colour, more goats ←', 656, 300, 116, 26, -5)
  + IMG(_C + '13.jpg', 856, 0, 296, 640, fx=.5)
  + IMG(_C + '11.jpg', 1152, 0, 480, 640)
  + hand('03 — done. It became my 2027 calendar ↑', 880, 680, 700, 34, -2), fl='#fff', fr='#fff')
OV['Город коз: от линии'] = [_g1, _g2]

# ---------- pond plein air: selfie and reeds to the edges ----------
ov('2023 · масло на пленэре', '2023 · масло на пленэре: этюдник у пруда + селфи с тем же прудом (17.05), камыши акварелью (24.06)', '#E4E9DC', '#E4E9DC',
  IMG('y23_pond', 0, 0, 612, 816)
  + hand('the box, the oil, the pond', 634, 300, 136, 26, -5)
  + sm('17 may 2023 · plein air', 880, 58) + ttl('Oil,<br>outside', 876, 82, 300, 48)
  + st('<p>A pochade box on my knees, the pond in front of me. Then a selfie to prove the pond exists.</p><p>24 June, below: reeds, held up to the river.</p>', 880, 200, 290, 15)
  + IMG('y23_reeds', 856, 400, 324, 416)
  + IMG('y23_pondselfie', 1180, 0, 452, 816), fl='#fff', fr='#fff')

# ---------- the end ----------
ov('Финал', 'Финал: «Still learning» — тогда (день 3, 2019) и сейчас (Город коз, 2026)', '#F2EBDD', '#F2EBDD',
  sm('to be continued', 62, 70) + ttl('Still<br>learning.', 58, 96, 500, 90, it=True)
  + st('<p>Seven years ago I drew an egg. Since then: cubes, a persimmon I cried over, a pigeon, a snail who delivers mail, and a whole town of goats.</p>'
       '<p>If you think you need talent to start: I didn’t have any either. I just kept going.</p>', 62, 330, 470, 18)
  + hand('— Alina', 62, 620, 200, 40, -3)
  + IMG('y19_egg', 864, 170, 280, 290, sh=True)
  + IMG(_C + '11.jpg', 1152, 0, 480, 640)
  + hand('July 2019 · the first egg', 870, 490, 270, 30, -3)
  + hand('2026 · Goat Town', 1200, 680, 380, 32, -2), fr='#fff')

# ---------- New Year table + Riga accordion (photo turned the right way up) ----------
ov('2026 · новогодний стол', '2026 · новогодний стол (январь) + книжка-гармошка Риги (февраль)', '#F1E9E2', '#F1E9E2',
  IMG('y26_nytable', 0, 0, 612, 816)
  + sm('january 2026', 634, 64, w=140)
  + hand('the New Year table: the tree, the cat, tangerines, salads', 634, 96, 136, 26, -4)
  + sm('february 2026', 880, 70) + ttl('Riga, unfolding', 876, 94, 700, 40)
  + st('<p>An accordion sketchbook: Riga, page after page.</p>', 880, 150, 600, 15)
  + IMG('y26_accordionr', 856, 230, 776, 430, zoom=1.12, fy=.47)
  + hand('← it keeps going →', 1060, 690, 400, 32, -2), fl='#fff')

# ================= round 4 (Alina, draft 3 notes) =================
def S(title, bl, br, body, **kw): return sp(title, bl, br, body, **kw)

# removed works: lilac, astronaut, black cat / still life / jam, 2 June floor, impasto/wine/Hollow Knight, Inktober, tree, bus+caffeine
ov('2020 · пробую масло', '2020 · пробую масло (апрель): Йода', '#EDE5D8', '#2F2A27',
  sm('april 2020 · oil', 62, 60) + ttl('Trying oil', 58, 84, 600, 90)
  + st('<p>In April 2020 I tried oil paints for the first time.</p>'
       '<p>Baby Yoda (→) was bought by my husband’s friend — and with it she gave me a huge advance of confidence.</p>', 62, 230, 420, 18)
  + quote('Somebody paid money for a thing I painted. I still think about it.', 62, 560, 520, 30)
  + IMG('y20_yoda', 932, 0, 700, 816, fx=.5), fr='#ddd')
ov('2020 · июньская серия', '2020 · июнь: кот в духе Мухи', '#EFE7DA', '#EFE7DA',
  IMG('y20_mucha', 0, 0, 816, 816)
  + sm('june 2020 · watercolour', 880, 70) + ttl('A cat,<br>after Mucha', 876, 96, 600, 64)
  + st('<p>A cat in the style of Mucha (←). Trying to understand where the water goes and where it doesn’t.</p>', 880, 290, 420, 18)
  + quote('Mostly, it went everywhere.', 880, 560, 500, 40), fl='#fff')
OV['2020 · 2 июня'] = None
OV['2020 · лето: импасто'] = None
OV['2020 · первый Инктобер'] = None
ov('2020 · аптека ведьмы', '2020 · аптека ведьмы (29 ноября)', '#2E2A2B', '#F0EDE4',
  IMG('y20_witch', 0, 0, 816, 816)
  + sm('29 november 2020', 880, 70) + ttl('A witch’s<br>apothecary', 876, 96, 600, 64)
  + st('<p>Shelves, bottles, labels. Trying to understand watercolour, one jar at a time.</p>', 880, 290, 420, 18)
  + hand('still trying.', 880, 520, 300, 44, -5), fl='#fff')
ov('2024 · апрель: скетчбук', '2024 · апрель: скетчбук на улицу — кирпичный дом (01.04) крупно', '#EDE6DD', '#EDE6DD',
  sm('1 april 2024', 62, 70) + ttl('The sketchbook<br>goes out', 58, 96, 640, 64)
  + st('<p>April 2024: the sketchbook leaves the house. First stop — a brick house, drawn on the spot.</p>', 62, 290, 460, 18)
  + hand('→ drawn standing on the pavement', 62, 520, 400, 34, -3)
  + IMG('y24_brick', 856, 0, 776, 582, fx=.42)
  + hand('1 April. Not a joke.', 880, 620, 500, 36, -2), fr='#fff')

# 2025 kit split: coffee machine on its own, Costa big on its own
ov('2025 · январь–февраль: краски', '2025 · январь–февраль: краски с собой — набор в дороге + кофемашина отдельно', '#E9E4DD', '#E9E4DD',
  IMG('y25_ferry', 0, 0, 612, 816)
  + sm('jan — feb 2025', 634, 64, w=140)
  + st('<p>A tin of Mission Gold, a water brush, a sketchbook the size of my hand. That is the whole studio.</p><p>It fits in a coat pocket, so it goes everywhere.</p>', 634, 90, 136, 14.5)
  + hand('the swatches are labelled. I am that person.', 634, 560, 136, 25, -5)
  + hand('a coffee machine, while the coffee was being made →', 876, 90, 128, 25, -4)
  + IMG('y25_espresso', 1020, 0, 612, 816), fl='#fff', fr='#fff')
OV['2025 · январь–февраль: краски'] = [OV['2025 · январь–февраль: краски'], S('2025 · Costa крупно + кофемолка-открытка', '#E9E4DD', '#E9E4DD',
  CUT('y25_grinder', 120, 120, h=560, rot=-3)
  + sm('2025 · costa', 880, 620) + st('<p>A café counter in Costa, the whole thing, with the bill at the bottom. And a coffee grinder that became a postcard (←).</p>', 880, 646, 600, 16)
  + IMG('y25_costa', 856, 0, 776, 582, fy=.55), fr='#fff')]

# Pumpkin Spice process spread, then the desk with the croissant
_pss = S('2025 · «Pumpkin Spice Fall Season»: тушь → цвет → готово', '#EDE3D6', '#EDE3D6',
  IMG('y25_pss_ink', 0, 0, 388, 816, fx=.5)
  + IMG('y25_pss_colour', 388, 0, 388, 816, fx=.55)
  + sm('autumn 2025', 876, 64, w=130)
  + hand('ink with a dip pen ← purple goes on ←', 876, 100, 128, 25, -4)
  + st('<p>“Pumpkin Spice Fall Season”. Then the pumpkins, the leaves, the cinnamon.</p>', 876, 560, 128, 14.5)
  + IMG('y25_pss_final', 1020, 0, 612, 816), fl='#fff', fr='#fff')
ov('2025 · осень за столом', '2025 · осень за столом (06.09) + круассан в кофе — карандаш (11.10) и тушь (13.10)', '#EDE3D6', '#EDE3D6',
  IMG('y25_desk', 0, 0, 612, 816, fy=.55)
  + sm('6 september 2025', 634, 64, w=140)
  + st('<p>The same painting, on the desk. Friends on the laptop, the cat in the window, fairy lights on.</p>', 634, 90, 136, 14.5)
  + hand('autumn officially starts here', 634, 600, 136, 26, -5)
  + IMG('y25_croiss1', 880, 50, 380, 507, zoom=1.08, sh=True, rot=-3)
  + hand('11 October · pencil', 900, 600, 260, 30, -3)
  + IMG('y25_croiss2', 1180, 230, 420, 560, zoom=1.06, sh=True, rot=2, z=11)
  + hand('13 October · ink, everything labelled', 1300, 70, 300, 28, -3), fl='#fff')
OV['2025 · осень за столом'] = [_pss, OV['2025 · осень за столом']]

# 208–211: whole images, nothing on top of each other
ov('2026 · черника', '2026 · черника: начата 05.07.2025, закончена 12.07.2026', '#ECE7E1', '#ECE7E1',
  IMG('y25_blue1', 0, 0, 612, 816)
  + sm('july 2025', 634, 64, w=140) + hand('← started', 634, 100, 136, 32, -4)
  + sm('july 2026', 876, 64, w=130) + hand('finished →<br>a year, give or take', 876, 100, 128, 28, -4)
  + IMG('y26_blue2', 1020, 0, 612, 816), fl='#fff', fr='#fff')
OV['2026 · черника'] = [OV['2026 · черника'], S('2026 · Rolleicord: тушь ночью (11.06, 23:07) и при дневном свете (12.06)', '#ECE7E1', '#ECE7E1',
  IMG('y26_cam1', 0, 0, 612, 816)
  + sm('11 june 2026', 634, 64, w=140) + hand('23:07 — ink, at night', 634, 100, 136, 30, -4)
  + st('<p>An old Rolleicord camera.</p>', 634, 600, 136, 15)
  + sm('12 june 2026', 876, 64, w=130) + hand('next morning, colour →', 876, 100, 128, 30, -4)
  + IMG('y26_cam2', 1020, 0, 612, 816), fl='#fff', fr='#fff')]
ov('2026 · автобус, июль', '2026 · автобус, июль: Бродский (21.07), «что за музыка?» (22.07), женщина с цветком (29.07)', '#E6E8EA', '#E6E8EA',
  IMG('y26_brodsky', 0, 0, 612, 816)
  + sm('july 2026 · the bus', 634, 64, w=140)
  + hand('21 July — and a line of Brodsky', 634, 100, 136, 28, -4)
  + IMG('y26_music', 856, 0, 388, 517)
  + IMG('y26_flower', 1244, 0, 388, 517)
  + hand('22 July: “I wonder what music he’s listening to” ↑', 880, 550, 340, 26, -3)
  + hand('29 July — a flower and a bag ↑', 1268, 550, 340, 26, -3), fl='#fff', fr='#fff')

# Lost and found: works with no place in the timeline
_lf = [
 S('Без даты · морошка — вступление', '#E9E2DA', '#E9E2DA',
  sm('lost and found', 62, 70) + ttl('No date,<br>no place', 58, 96, 640, 80)
  + st('<p>Some of my favourite paintings never found their year in this book. I didn’t want to leave them out.</p>'
       '<p>So here they are, all together, like the good spoons.</p>', 62, 320, 460, 18)
  + IMG('x_cloud', 1000, 88, 480, 640, sh=True)
  + hand('cloudberries, held up against the wall', 1000, 750, 480, 28, -2), fl='#fff'),
 S('Без даты · Пуаро + чумной доктор', '#EEE9E4', '#F5F3EF',
  IMG('x_poirot', 0, 0, 776, 816)
  + sm('two gentlemen', 880, 64, w=150)
  + hand('← Mon ami Poirot', 880, 100, 150, 30, -4)
  + hand('a plague doctor, ink and red →', 880, 600, 150, 28, -4)
  + IMG('x_plague', 1056, 0, 576, 816, fx=.62), fl='#fff', fr='#fff'),
 S('Без даты · гейзерная кофеварка + тюбики Rembrandt', '#F1ECE6', '#F1ECE6',
  IMG('x_moka', 0, 0, 612, 816)
  + sm('moka pot', 634, 64, w=140)
  + hand('rust is just another colour', 634, 100, 136, 30, -4)
  + hand('paint tubes, squeezed →', 634, 640, 136, 28, -4)
  + IMG('x_rembrandt', 856, 0, 776, 816), fl='#fff', fr='#fff'),
 S('Без даты · кружка со снитчем + шкатулка с тушью', '#F3EFE9', '#F3EFE9',
  IMG('x_snitch', 0, 0, 700, 700)
  + hand('a mug of brushes, and a snitch', 62, 724, 600, 32, -2)
  + IMG('x_inkbox', 932, 0, 700, 700, zoom=1.13)
  + hand('a box, a bottle of ink, a puddle of it', 932, 724, 640, 30, -2), fl='var(--mute)', fr='var(--mute)'),
 S('Без даты · земляника на столе', '#ECEAE4', '#ECEAE4',
  sm('no date, no place', 62, 70) + ttl('A strawberry,<br>taped down', 58, 96, 640, 52)
  + st('<p>A strawberry, taped to a board: the reference on the iPad, a video on the laptop, both palettes open.</p>'
       '<p>One small berry, and the whole desk is busy with it.</p>', 62, 250, 520, 18)
  + IMG('x_straw', 856, 117, 776, 582), fl='var(--mute)', fr='var(--mute)'),
 S('Без даты · крыши', '#ECEAE4', '#ECEAE4',
  IMG('x_roofs', 0, 0, 1100, 816, fy=.45)
  + sm('no date, no place', 1140, 70) + ttl('Rooftops', 1136, 96, 440, 52)
  + st('<p>Rooftops, towers and a dome. Ink first, then a lot of water.</p>', 1140, 190, 440, 18)
  + hand('a city seen from above is just cubes again', 1140, 660, 440, 30, -3), fl='#fff', fr='var(--mute)'),
]

# the end: back to the persimmon
_fin = S('Финал: «Still learning» — снова хурма', '#F2EBDD', '#F2EBDD',
  sm('to be continued', 62, 70) + ttl('Still<br>learning.', 58, 96, 600, 96, it=True)
  + st('<p>Seven years ago I drew an egg. Since then: cubes, a persimmon I cried over, a pigeon, a snail who delivers mail, and a whole town of goats.</p>'
       '<p>If you think you need talent to start: I didn’t have any either. I just kept going.</p>', 62, 340, 470, 18)
  + hand('— Alina', 62, 640, 200, 40, -3)
  + IMG('persimmon_2020', 856, 116, 776, 584)
  + hand('2020 · the persimmon I cried over', 900, 730, 600, 34, -2), fr='#fff')
OV['Финал'] = _lf + [_fin]


# ================= round 5: materials insert with watercolour + texts in her voice =================
OV['2020 · вставка «Материалы»'] = [
 S('2020 · вставка «Материалы»: акварель — коробка, кисти, выкраски', '#EFE6D6', '#EFE6D6',
  IMG('w_kit', 0, 0, 612, 816)
  + sm('insert · materials', 880, 64) + ttl('What’s on<br>my desk', 876, 88, 600, 56)
  + st('<p><b>Watercolour:</b> Mijello Mission Gold. The tin says Schmincke, but that’s just the retro case — what lives inside is Mission Gold.</p>'
       '<p>Every colour is swatched and labelled on the lid. Wet pans all look black, and I refuse to play roulette with my paintings.</p>'
       '<p><b>Brushes:</b> a few round ones and three water brushes. No jar, no spills, no excuses.</p>', 880, 222, 560, 15.5)
  + IMG('w_swatch_grid', 940, 470, 520, 361 - 15)
  , fl='#fff'),
 S('2020 · вставка «Материалы»: выкраски с помидорами + тушь и перо', '#EFE6D6', '#EFE6D6',
  IMG('w_swatch_szmal', 0, 0, 776, 582)
  + st('<p>Swatch charts are supposed to be boring. Mine grew tomatoes, sausages with an egg and two ladies in their prime era.</p>', 62, 612, 320, 15)
  + st('<p><b>Ink:</b> a dip pen and a bottle of ink, since September 2020 (→).</p>'
       '<p><b>Paper:</b> whatever pad was at hand; sketchbooks from March 2022.</p>'
       '<p><b>Time:</b> lunch breaks, phone calls, meetings, buses.</p>', 420, 612, 320, 15)
  + IMG('y20_tools', 856, 0, 776, 816), fr='#fff'),
]

TX = {
 'I started where every tutorial tells you to start: spheres, cubes, shadows. And one egg.':
   'I started where every tutorial starts: spheres, cubes, shadows. The alphabet before the first letter — boring, and absolutely necessary. And one egg.',
 'Day six: boxes with their insides showing. The date and the notes at the top are in Russian.':
   'Day six: boxes with their insides showing. Look around the room — a wardrobe, a kettle, a house, a phone. Everything is a cube in disguise.',
 'I had no idea why everybody draws cubes and balls. I drew them anyway.':
   'Everybody draws cubes and spheres for a simple reason: the whole world is made of them.',
 'Spheres, again: light, shadow, reflected light, cast shadow. The notes are in Russian — I was explaining it to myself, because nobody else wanted to listen.':
   'Spheres, again: light, shadow, reflected light, cast shadow. An orange, a head, a cup — learn the ball, and half the world comes for free. The notes are me explaining it to myself, because nobody else wanted to listen.',
 'Lunch breaks turned into drawing breaks — and they still are.':
   'Lunch breaks quietly turned into drawing breaks. Seven years later, they still haven’t turned back.',
 'You wait for days until a layer dries.':
   'You paint a layer and then wait for days for it to dry — like a guest who won’t leave.',
 'Trying to understand where the water goes and where it doesn’t.':
   'Watercolour has its own opinion about where the water should go, and it rarely matches mine.',
 'Shelves, bottles, labels. Trying to understand watercolour, one jar at a time.':
   'Shelves, bottles, labels. If you can’t control the water yet, at least you can put it in jars.',
 '15 January: a kettle, copied from a drawing book, line by line.':
   '15 January: a kettle, copied from a drawing book, line by line. Copying is my hand learning a song by singing along.',
 'White gel pen for the shine.':
   'White gel pen for the shine. Tinted paper is a cheat code: the middle tone is already done, you only add the dark and the light.',
 'The same pattern in grey, then in colour. Not glamorous. Very useful.':
   'The same pattern in grey, then in colour. Nobody frames this kind of thing, but every painting after it stands on it.',
 'the small squares are the same grey. Honestly.':
   'the small squares are the same grey. My eyes still refuse to believe it.',
 'If people don’t work out as a whole, try them in parts.':
   'If people don’t work out as a whole, take them apart like a LEGO set.',
 'A year after the witch, I was still drawing shelves full of bottles.':
   'A year after the witch, I was still drawing shelves full of bottles. Some themes just move in and stay.',
 'swatches first, house second — the notes are in Russian again':
   'swatches first, house second — a dress rehearsal',
 'Postcrossing: you send a postcard to a random person somewhere in the world, and someone else sends one to you.':
   'I love the idea: a painting leaves Riga and lands in a stranger’s mailbox on the other side of the world.',
 'Ink, a dip pen and a building with a lot of windows.':
   'Ink, a dip pen and a building with a lot of windows. Windows are a meditation: draw one, then the next, and the thoughts slowly go quiet.',
 'April 2024: the sketchbook leaves the house. First stop — a brick house, drawn on the spot.':
   'April 2024: the sketchbook leaves the house. Drawing outside is like talking to a stranger: scary for a minute, then you can’t stop. First stop — a brick house, drawn on the spot.',
}
TXHIT = set()

# ================= round 6: Alina's own texts (translated close to her words) + dates for the undated works =================
for _k in ['I started where every tutorial tells you to start: spheres, cubes, shadows. And one egg.',
           'Lunch breaks turned into drawing breaks — and they still are.',
           'You wait for days until a layer dries.',
           'Trying to understand where the water goes and where it doesn’t.',
           'Shelves, bottles, labels. Trying to understand watercolour, one jar at a time.',
           'White gel pen for the shine.',
           'April 2024: the sketchbook leaves the house. First stop — a brick house, drawn on the spot.']:
    TX.pop(_k, None)

# 8–9 part one opener
ov('Часть 1', 'Часть 1 · 2019 · открытие: яйцо и день 3', '#F2EBDD', '#F2EBDD',
  sm('part one', 62, 58)
  + '<div class="serif" style="position:absolute;left:52px;top:78px;font-size:150px;line-height:.85;letter-spacing:-.02em;z-index:20;color:var(--ink)">ONE</div>'
  + sm('2019', 64, 222) + ttl('It started<br>with an egg', 60, 246, 640, 48, it=True)
  + st('<p>In July 2019 I started drawing because someone advised me to find a hobby. Honestly, I was almost sure nothing would come of it: to draw, you need talent (or so I thought). My husband and I started drawing together at the same time, and I’m very grateful for his support.</p>'
       '<p>We found a book with a very pretentious title, “Learn to Draw in 30 Days”, and it made me laugh. I decided to try it purely out of spite, because I didn’t believe that title one bit. It all started with ordinary geometric shapes. It wasn’t very hard, and I felt there had to be a catch somewhere.</p>', 64, 370, 610, 15.5)
  + pic('y19_egg', 880, 90, w=380, fr='photo', rot=-2)
  + hand('the first egg I ever drew · July 2019', 880, 515, 380, 28, -2, align='center')
  + pic('y19_day3', 1300, 100, w=280, fr='photo', rot=1.5)
  + hand('day 3. spheres.<br>so many spheres.', 920, 600, 340, 32, -3)
  + st('<p>Then the ordinary shapes turned three-dimensional. I got excited and started filling them with all sorts of things.</p>', 880, 712, 700, 16), part='ONE')

# 10–11 cubes and spheres
TX['Day six: boxes with their insides showing. The date and the notes at the top are in Russian.'] = \
  'Day six: boxes with their insides showing. I fooled around, drawing spheres over and over again. It was very calming.'
TX['I had no idea why everybody draws cubes and balls. I drew them anyway.'] = 'But I still didn’t think I was actually “drawing”.'
TX['Spheres, again: light, shadow, reflected light, cast shadow. The notes are in Russian — I was explaining it to myself, because nobody else wanted to listen.'] = \
  'Spheres, again: light, shadow, reflected light, cast shadow — with little notes to myself.'

# 12–13 lunch breaks
ov('2019 · рисую на работе', '2019 · рисую на работе в обед + первая натура (в обрез)', '#E9E6DF', '#E9E6DF',
  pic('y19_work', 60, 60, w=690, fr='photo')
  + sm('23 july 2019', 62, 430) + ttl('Drawing at work, on my lunch break', 60, 452, 690, 32)
  + st('<p>I had an office job, and I kept wanting to practise those funny shapes, so instead of having lunch, I drew. I had a Bullet Journal and set aside a few spreads in it for this — sure it was just another obsession that would switch to something else as soon as I realised it was hard and I couldn’t do it.</p>', 62, 506, 680, 15.5)
  + hand('16 September 2019 — my first drawing from life →', 62, 700, 690, 28, -2)
  + pic('y19_life', 816, 0, 816, 816), fr='#fff')

# 18–19 oil
ov('2020 · пробую масло', '2020 · пробую масло (апрель): Йода', '#EDE5D8', '#2F2A27',
  sm('april 2020 · oil', 62, 60) + ttl('Trying oil', 58, 84, 600, 90)
  + st('<p>The book taught me something very important: everything around us is made of geometric shapes. And you know what? After 30 days I really was drawing… And some time later I started trying different art materials. Oil, for example.</p>'
       '<p>This little Baby Yoda (→) was bought by my husband’s friend, and that gave me an incredible boost of confidence to keep going.</p>', 62, 220, 560, 17)
  + quote('Somebody paid money for a thing I painted.', 62, 600, 560, 30)
  + IMG('y20_yoda', 932, 0, 700, 816, fx=.5), fr='#ddd')

# 22–23 the persimmon
ov('История хурмы', 'История хурмы: май 2020 (та самая) и 2025', '#EFE9DF', '#EFE9DF',
  IMG('persimmon_2020', 0, 0, 776, 816, fx=.62)
  + sm('26 may 2020 · watercolour', 66, 62, '#6d6a66')
  + hand('I cried over this persimmon.', 62, 96, 330, 42, -2)
  + hand('and then painted it three or four times', 560, 640, 200, 25, -3)
  + IMG('persimmon_pages', 856, 0, 776, 330, fy=0)
  + hand('2025 · same fruit, no tears ↑', 1200, 342, 400, 26, -2)
  + st('<p>Why is this artbook called “I Cried Over a Persimmon”? That was when I decided to try online drawing lessons, and we had to paint a persimmon in watercolour. It didn’t work at all. Not even a little. I sat there crying and told my husband that once I handed this one in, I would never paint with watercolour again.</p>'
       '<p>Many years later it’s my favourite medium — and I found out that back then the whole problem was the paper. I had good watercolour and “brand-name” paper, but it was terrible paper. Since then I’ve painted a lot of interesting things, and recently I painted the persimmon again.</p>', 880, 392, 700, 15.5), fl='#fff')

# 24–25 Mucha: online school
ov('2020 · июньская серия', '2020 · июнь: кот в духе Мухи', '#EFE7DA', '#EFE7DA',
  IMG('y20_mucha', 0, 0, 816, 816)
  + sm('june 2020 · watercolour', 880, 70) + ttl('A cat,<br>after Mucha', 876, 96, 600, 64)
  + st('<p>A cat in the style of Mucha (←).</p><p>Studying drawing online was really great. The teachers knew so much and were so supportive — I don’t have a single one of those typical stories so many people bring from art school, where they were tormented. Everything was explained in such an interesting way, they helped us find our mistakes on our own, and they encouraged us to make mistakes, because that’s the only way to learn anything.</p>', 880, 270, 600, 16.5), fl='#fff')

# 26–29 materials
OV['2020 · вставка «Материалы»'] = [
 S('2020 · вставка «Материалы»: акварель — коробка, кисти, выкраски', '#EFE6D6', '#EFE6D6',
  IMG('w_kit', 0, 0, 612, 816)
  + sm('insert · materials', 880, 64) + ttl('What’s on<br>my desk', 876, 88, 600, 56)
  + st('<p>Over the years my palette has changed many times. I’ve tried different watercolour brands, but for now I’ve settled on <b>Mijello Mission Gold</b>. And my love of all things retro pushed me to put it into a retro Schmincke case.</p>'
       '<p>I adore making swatches, too — it’s incredibly meditative (↓).</p>'
       '<p><b>Brushes:</b> a few round ones and three water brushes. No jar, no spills, no excuses.</p>', 880, 222, 600, 15)
  + IMG('w_swatch_grid', 940, 486, 476, 330), fl='#fff'),
 S('2020 · вставка «Материалы»: выкраски Романа Шмаля + тушь и перо', '#EFE6D6', '#EFE6D6',
  IMG('w_swatch_szmal', 0, 0, 776, 582)
  + st('<p>I suppose you could say I’ve become a watercolour connoisseur, in the sense that I love trying new ones. Not long ago a friend sent me handmade watercolour by Roman Szmal, and I did a detailed review of it (↑). That was so cool! The chart grew tomatoes, sausages with an egg and two ladies in their prime era.</p>', 62, 606, 680, 15)
  + IMG('y20_tools', 856, 0, 776, 470, fy=.55)
  + st('<p>Besides watercolour, I use good paper (taught by bitter experience, haha) — at the moment, Daler-Rowney. And I draw in sketchbooks from Art Creation and Etchr.</p>'
       '<p><b>Ink:</b> a dip pen and a bottle of ink, since September 2020 (↑).</p>'
       '<p>And yes, I still work in an office — a different one now — and I draw on weekends, in the evenings and on my way to work.</p>', 880, 494, 700, 15), fl='#fff', fr='#fff'),
]

# 30–31 witch: looking for a style
ov('2020 · аптека ведьмы', '2020 · аптека ведьмы (29 ноября)', '#2E2A2B', '#F0EDE4',
  IMG('y20_witch', 0, 0, 816, 816)
  + sm('29 november 2020', 880, 70) + ttl('A witch’s<br>apothecary', 876, 96, 600, 64)
  + st('<p>Looking for my style was painful, but interesting. I tried to understand what a style even is and why you need one. But the main question that tormented me was how on earth to look for it. Everyone said your style will find you, and all that. But you know, I’m a more structured person. I can’t accept an answer along the lines of “do nothing and it will find you by itself”. Pfffff.</p>', 880, 270, 600, 16.5)
  + hand('still looking.', 880, 640, 300, 44, -5), fl='#fff')

# 32–33 first characters
TX['A bee riding a beetle. Up to this point I drew things. Now the things started to have opinions.'] = \
  'A bee riding a beetle (→). While searching, I drew characters. I loved inventing them then, and I still do. It got to the point where I have my own mini universe, where the heroes I drew live.'

# 42–43 beetles as a signature
ov('2021 · ластик', '2021 · ластик с натуры (16.03) + два жука на тонированной бумаге (19.04)', '#EEE7DC', '#E9E2D3',
  pic('y21_eraser', 60, 60, w=560, fr='photo', rot=-1)
  + hand('the real eraser is on the right. I think.', 70, 660, 520, 28, -2)
  + sm('march — april 2021', 640, 70, w=130)
  + pic('y21_beetles', 900, 80, w=620, fr='photo', rot=1)
  + st('<p>Two beetles on tinted paper: one orange, one khaki.</p><p>I came across the opinion that to find your style, you just need to invent a few signature things and repeat them from work to work — so I decided to draw beetles. That didn’t last very long.</p>', 900, 560, 640, 16))

# 72–73 Polly as my second self
TX['Headphones on, backpack on, a baguette in the basket — and then the price tags. Four euros for milk. Twenty for sunflower oil.'] = \
  'What distracted me from looking for a style was the chance to put my characters into situations that happen to me. So I started drawing Polly as if she were my second self. Through her I passed on outrage and anger, but also love and inspiration. Depending on the situation, of course.'
TX['Polly counts the coins in her wing. The face says everything.'] = 'Here: just groceries. Four euros for milk, twenty for sunflower oil.'

# 94–95 drawing outside
ov('2023 · масло на пленэре', '2023 · масло на пленэре: этюдник у пруда + селфи с тем же прудом (17.05), камыши акварелью (24.06)', '#E4E9DC', '#E4E9DC',
  IMG('y23_pond', 0, 0, 612, 816)
  + hand('the box, the oil, the pond', 634, 300, 136, 26, -5)
  + hand('24 June: reeds, held up to the river →', 634, 560, 136, 24, -5)
  + sm('17 may 2023 · plein air', 880, 58) + ttl('Oil,<br>outside', 876, 82, 280, 46)
  + st('<p>It took me many hours to talk myself into going out to draw outside. It was very scary, because it meant declaring that I’m an artist — and I had a problem with that. I was very shy, I felt I was a bit too old for drawing, and that somebody would definitely say I was wasting my time on nonsense.</p>', 880, 196, 280, 14)
  + IMG('y23_reeds', 856, 540, 324, 276)
  + IMG('y23_pondselfie', 1180, 0, 452, 816), fl='#fff', fr='#fff')

# 114–115 Halloween portrait + three brands of watercolour
ov('2023 · тыквоголовый', '2023 · тыквоголовый портрет (октябрь) + CAFFEINE (декабрь)', '#EDE5D8', '#EDE5D8',
  IMG('y23_pumpkin', 0, 0, 816, 816)
  + IMG('y23_caffeine', 1032, 0, 600, 600)
  + sm('october — december 2023', 880, 624)
  + st('<p>I really love painting Halloween portraits (←), but I love experiments too. On the right, I tried painting the same coffee with three different brands of watercolour. Sadly, I no longer remember which is which — but one of them was ordinary children’s watercolour.</p>', 880, 648, 700, 15.5), fl='#fff')

# 142–143 the boat, again
ov('2024 · машина', '2024 · машина с лодкой (июль) + синяя собака (август)', '#E6EAEE', '#E6EAEE',
  IMG('car_boat', 0, 0, 620, 605)
  + sm('july 2024', 62, 626)
  + st('<p>I want to show you this boat once more, because I really like it. I painted it with my travel set in the car, while I waited for my mum to get the car through its inspection. I didn’t think anything would come of it. But since then I often look at this sketch and wonder how to paint something else like it.</p>', 62, 648, 680, 15)
  + IMG('blue_dog', 1132, 0, 500, 650, fy=.45)
  + sm('august 2024', 880, 64) + st('<p>A dog, in blue. With a red nose, for some reason.</p>', 880, 90, 220, 17)
  + hand('summer pages →', 880, 300, 220, 34, -4), fr='#fff')

# the "no date" works now have dates: each goes to its place in the timeline
OV['Финал'] = [_fin]
INS = {
 '2021 · июль: синие горы': [
  S('2021 · 3 июля: чумной доктор', '#F3F0EB', '#F5F3EF',
   sm('3 july 2021', 62, 70) + ttl('A plague<br>doctor', 58, 96, 600, 72)
   + st('<p>Painted at the height of the pandemic. Masks were everywhere, and this one is the oldest of them all.</p>', 62, 290, 460, 18)
   + hand('ink and red →', 62, 620, 400, 36, -3)
   + IMG('x_plague', 856, 0, 776, 816, fx=.62), fr='#fff')],
 '5 · Полли 2022 Día': [
  S('2022 · 14 ноября: крыши', '#ECEAE4', '#ECEAE4',
   IMG('x_roofs', 0, 0, 1100, 816, fy=.45)
   + sm('14 november 2022', 1140, 70) + ttl('Rooftops', 1136, 96, 440, 52)
   + st('<p>Rooftops, towers and a dome. Ink first, then a lot of water.</p>', 1140, 190, 440, 18)
   + hand('a city seen from above is just cubes again', 1140, 660, 440, 30, -3), fl='#fff', fr='var(--mute)'),
  S('2022 · 29 декабря: тюбики акварели', '#F1ECE6', '#F1ECE6',
   IMG('x_rembrandt', 0, 0, 776, 816)
   + sm('29 december 2022', 880, 70) + ttl('Watercolour<br>tubes', 876, 96, 600, 64)
   + st('<p>The end of the year, and a still life that was lying on my desk anyway: tubes of watercolour, squeezed.</p>', 880, 290, 460, 18), fl='#fff')],
 '2023 · масло на пленэре': [
  S('2023 · 30 июля и 2 августа: шкатулка с тушью + кружка со снитчем', '#F3EFE9', '#F3EFE9',
   IMG('x_inkbox', 0, 0, 700, 700, zoom=1.13)
   + hand('30 July 2023 — a box, a bottle of ink, a puddle of it', 62, 724, 640, 28, -2)
   + IMG('x_snitch', 932, 0, 700, 700)
   + hand('2 August 2023 — a mug of brushes, and a snitch', 932, 724, 640, 28, -2))],
 '28 · Мистер Чу №7': [
  S('2023 · 24 октября: гейзерная кофеварка', '#F1ECE6', '#F1ECE6',
   sm('24 october 2023', 62, 70) + ttl('Moka pot', 58, 96, 600, 72)
   + hand('rust is just another colour', 62, 300, 500, 36, -3)
   + IMG('x_moka', 980, 0, 652, 816), fr='#fff')],
 '2024 · комикс-дневник': [
  S('2024 · 19 мая: Пуаро', '#EEE9E4', '#EEE9E4',
   sm('19 may 2024', 62, 70) + ttl('Mon ami<br>Poirot', 58, 96, 600, 72)
   + st('<p>I adore detective stories.</p><p>Little grey cells, a moustache with a personality of its own, and a case that always gets solved in the last chapter.</p>', 62, 290, 460, 18)
   + IMG('x_poirot', 856, 0, 776, 816), fr='#fff')],
 '2025 · прачечная': [
  S('2025 · 22 июня: земляника на столе', '#ECEAE4', '#ECEAE4',
   sm('22 june 2025', 62, 70) + ttl('A strawberry,<br>taped down', 58, 96, 640, 52)
   + st('<p>A strawberry, taped to a board: the reference on the iPad, a video on the laptop, both palettes open.</p>'
        '<p>One small berry, and the whole desk is busy with it.</p>', 62, 250, 520, 18)
   + IMG('x_straw', 856, 117, 776, 582)),
  S('2025 · 29 июня: морошка', '#E9E2DA', '#E9E2DA',
   sm('29 june 2025', 62, 70) + ttl('Cloudberries', 58, 96, 600, 72)
   + st('<p>A week after the strawberry — more berries.</p>', 62, 210, 460, 18)
   + IMG('x_cloud', 1000, 88, 480, 640, sh=True)
   + hand('held up against the wall', 1000, 750, 480, 28, -2), fl='var(--mute)')],
}
TX.pop('Polly counts the coins in her wing. The face says everything.', None)
TX['<p>Polly counts the coins in her wing. The face says everything.</p>'] = ''

# ================= round 7: Escoda brushes, moka details, berries to the edges =================
OV['2020 · вставка «Материалы»'][0]['h'] = OV['2020 · вставка «Материалы»'][0]['h'].replace(
  '<b>Brushes:</b> a few round ones and three water brushes.', '<b>Brushes:</b> Escoda, plus three water brushes.')
INS['28 · Мистер Чу №7'] = [
  S('2023 · 24 октября: гейзерная кофеварка', '#F1ECE6', '#F1ECE6',
   sm('24 october 2023', 62, 60) + ttl('Moka pot', 58, 84, 600, 64)
   + hand('rust is just another colour', 62, 168, 500, 32, -3)
   + IMG('x_moka', 62, 250, 400, 500, fx=.5, fy=.22, zoom=1.7)
   + IMG('x_moka', 490, 250, 260, 240, fx=.12, fy=.3, zoom=2.6)
   + IMG('x_moka', 490, 510, 260, 240, fx=.75, fy=.88, zoom=2.6)
   + IMG('x_moka', 980, 0, 652, 816), fr='#fff')]
INS['2025 · прачечная'] = [
  S('2025 · 22 июня: земляника на столе', '#ECEAE4', '#ECEAE4',
   sm('22 june 2025', 62, 70) + ttl('A strawberry,<br>taped down', 58, 96, 640, 52)
   + st('<p>A strawberry, taped to a board: the reference on the iPad, a video on the laptop, both palettes open.</p>'
        '<p>One small berry, and the whole desk is busy with it.</p>', 62, 250, 520, 18)
   + IMG('x_straw', 778, 0, 854, 640)
   + hand('the berry itself is on the iPad, top left ↑', 880, 680, 700, 30, -2)),
  S('2025 · 29 июня: морошка', '#E9E2DA', '#E9E2DA',
   sm('29 june 2025', 62, 70) + ttl('Cloudberries', 58, 96, 600, 72)
   + st('<p>A week after the strawberry — more berries.</p>', 62, 210, 460, 18)
   + IMG('x_cloud', 400, 300, 300, 400, fx=.5, fy=.5, zoom=1.6)
   + IMG('x_cloud', 1152, 0, 480, 640)
   + hand('held up against the wall ↑', 1152, 680, 480, 30, -2), fl='var(--mute)', fr='var(--mute)')]
INS['2025 · прачечная'] = [
  S('2025 · 22 июня: земляника на столе', '#ECEAE4', '#ECEAE4',
   sm('22 june 2025', 62, 70) + ttl('A strawberry,<br>taped down', 58, 96, 640, 52)
   + st('<p>A strawberry, taped to a board: the reference on the iPad, a video on the laptop, both palettes open.</p>'
        '<p>One small berry, and the whole desk is busy with it.</p>', 62, 250, 520, 18)
   + IMG('x_straw', 856, 0, 776, 816, fx=.5), fr='#fff'),
  S('2025 · 29 июня: морошка', '#E9E2DA', '#E9E2DA',
   sm('29 june 2025', 62, 70) + ttl('Cloudberries', 58, 96, 600, 72)
   + st('<p>A week after the strawberry — more berries.</p>', 62, 210, 460, 18)
   + hand('held up against the wall →', 62, 620, 500, 34, -3)
   + IMG('x_cloud', 856, 0, 776, 816, fy=.55), fr='#fff')]
INS['2025 · прачечная'][1] = S('2025 · 29 июня: морошка', '#E9E2DA', '#E9E2DA',
   sm('29 june 2025', 62, 70) + ttl('Cloudberries', 58, 96, 600, 72)
   + st('<p>A week after the strawberry — more berries.</p>', 62, 210, 500, 18)
   + hand('held up against the wall →', 62, 620, 500, 34, -3)
   + IMG('x_cloud', 682, 0, 950, 816, fy=.62), fr='#fff')
INS['2025 · прачечная'][0] = S('2025 · 22 июня: земляника на столе', '#ECEAE4', '#ECEAE4',
   sm('22 june 2025', 62, 70) + ttl('A strawberry,<br>taped down', 58, 96, 440, 52)
   + st('<p>A strawberry, taped to a board: the reference on the iPad, a video on the laptop, both palettes open.</p>'
        '<p>One small berry, and the whole desk is busy with it.</p>', 62, 250, 420, 18)
   + IMG('x_straw', 544, 0, 1088, 816), fr='#fff')
INS['2025 · прачечная'][0]['h'] = INS['2025 · прачечная'][0]['h'].replace('/x_straw.jpg', '/x_straw_b.jpg')
