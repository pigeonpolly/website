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
  pic('tram_stop', 30, 150, w=1572)
  + sm('a tram stop, winter', 62, 70)
  + hand('one more panorama, because a sketchbook spread is basically a tram window', 900, 690, 640, 28, -2))
