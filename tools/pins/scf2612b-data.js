// Данные карточек №346–375: 30 пинов на артбук «I Cried Over a Persimmon» (Алина 06.12.2026: «30 пинов, которые будут вести непосредственно на этот новый артбук»). Генератор — scf2612b.js.
// Ссылка — прямо на товар Ko-fi. Картинки — развороты книги (pb-m* — мокап раскрытой книги, pb-s* — плоский разворот, pb-closed — книга под углом)
// и арты из книги (pb-*, галерея bird/ и snail/), всё в site/images/social/src/. Город коз (секрет до 31.12.2026) не берём; тексты — только из книги.
const base = require('./scf2611-data.js');
const TH = { ...base.TH,
  linen: { bg: '#E3D5C2', fg: '#2A211C', acc: '#B4451A', mut: '#6E5C4E', card: '#F2E9DC', logo: 'color-autumn' },
  persim: { bg: '#1E6BAE', fg: '#FFF8EE', acc: '#FFB25E', mut: '#CFE0F0', card: '#2878BC', logo: 'color-winter' },
  peach: { bg: '#FBEADB', fg: '#2A211C', acc: '#C9461A', mut: '#7A6052', card: '#FFF6EE', logo: 'color-autumn' } };
const BOARDS = [...base.BOARDS, 'Digital Art Prints'];
const LINK = 'https://ko-fi.com/s/d266b9bea9';
const KT = 'Ko-Fi платные материалы', NO = 'Без привязки к празднику', Y = 'Круглый год';
const TAIL = 'The whole 250-page artbook “I Cried Over a Persimmon” (PDF) is in my Ko-fi shop.';
const s = k => 's/' + k;
const pp = (title, o) => ({ ntype: KT, season: Y, hol: NO, title, ...o });

const cards = [
  // 346 — книга под углом (на обложке уже есть название — не дублируем)
  pp('I Cried Over a Persimmon: Watercolor Artbook and Visual Memoir of Learning to Draw (PDF)', {
    th: 'linen', type: 'full', art: s('pb-closed.jpg'), crop: [.2, .04, .62, .83], kick: 'a visual memoir · 2019 — 2026', h: 'This is not a book <em>about talent</em>',
    sub: '250 pages of real drawings and the stories behind them',
    board: 'Sketchbook Spread Ideas', ru: 'Книга под углом: «This is not a book about talent»',
    desc: 'A 250-page artbook and visual memoir: seven years of learning to draw, from a lopsided egg in 2019 to watercolour sketchbooks on the morning bus. Ink, watercolour and oil, a pigeon called Polly and a postal snail. ' + TAIL,
    alt: 'A square artbook standing at an angle, its cover painted with orange watercolour persimmons on a bright blue background and a taped label with the title.' }),

  // 347 — та самая хурма: 2020 и 2025
  pp('I Cried Over This Watercolor Persimmon: 2020 vs 2025, Same Fruit, No Tears', {
    th: 'peach', type: 'vs', bh: 365, imgs: [[s('pb-persimmon_2020.jpg'), 'May 2020 · tears'], [s('pb-persimmon_pages.jpg'), '2025 · no tears']],
    kick: 'why the book has this title', h: 'I cried over <em>this persimmon</em>',
    board: 'Easy Watercolor Painting Ideas', ru: 'Хурма 2020 и 2025 — почему книга так называется',
    desc: 'In May 2020 my online drawing class had to paint a persimmon in watercolour. It didn’t work at all, and I cried and said I would never paint with watercolour again. Years later it’s my favourite medium, and the whole problem back then was the paper. ' + TAIL,
    alt: 'Two watercolour persimmons side by side: a first attempt from 2020 and a confident sketchbook page of persimmons from 2025.' }),

  // 348 — яйцо 2019 → пленэр 2026
  pp('Drawing Progress Over 7 Years: From My First Pencil Egg in 2019 to Plein Air Watercolor', {
    th: 'paper', type: 'vs', row: true, bh: 760, imgs: [[s('pb-y19_egg.jpg'), 'July 2019 · an egg'], [s('pb-y26_plein.jpg'), 'August 2026 · Riga']], q: 'Not a metaphor: an actual egg, slightly lopsided.',
    kick: 'seven years, one hobby', h: 'It started <em>with an egg</em>',
    board: 'Sketchbook Spread Ideas', ru: 'Прогресс: первое яйцо 2019 → пленэр 2026',
    desc: 'In July 2019 I drew an egg. Not a metaphor: an actual egg, slightly lopsided, from a book called “Learn to Draw in 30 Days” that I tried purely out of spite. Seven years later I paint outside in Riga with ink and watercolour. ' + TAIL,
    alt: 'A pencil drawing of a shaded egg from 2019 next to a 2026 ink and watercolour sketch of a block of flats painted outdoors.' }),

  // 349 — цитата с задней обложки
  pp('“I Didn’t Have Any Talent Either. I Just Kept Going.” Art Motivation for Beginners', {
    th: 'persim', type: 'quote', art: s('pb-y19_spheres.jpg'), at: 760, ah: 420, fs: 58, kick: 'from the back cover',
    q: 'If you think you need talent to start: I didn’t have any either. I just kept going.', who: 'Alina, 7 years later',
    board: 'Creative Motivation Quotes', ru: 'Цитата: «I didn’t have any talent either. I just kept going»',
    desc: 'For everyone who thinks you need talent to start drawing. I started at a lunch break in 2019 with pencil spheres in a Bullet Journal and was sure nothing would come of it. These pages and everything after them are in my artbook. ' + TAIL,
    alt: 'A quote about not needing talent to start drawing, above a sketchbook page of pencil spheres with light and shadow notes from 2019.' }),

  // 350 — открывающий разворот
  pp('Inside My Artbook: “It Started With an Egg”, the First Pages of 2019', {
    th: 'linen', type: 'book', art: s('pb-m5.jpg'), kick: 'part one · 2019', h: 'It started <em>with an egg</em>',
    q: 'We found a book with a very pretentious title, “Learn to Draw in 30 Days”, and it made me laugh. I decided to try it purely out of spite.',
    board: 'Sketchbook Spread Ideas', ru: 'Разворот «It started with an egg» (часть 1)',
    desc: 'The first spread of part one: the egg I drew in July 2019 and day three of the course, spheres and more spheres. I was almost sure nothing would come of it, because to draw you need talent (or so I thought). ' + TAIL,
    alt: 'An open square artbook showing a pencil egg and a page of shaded spheres, with the heading It started with an egg.' }),

  // 351 — что внутри (список)
  pp('What’s Inside a 250-Page Watercolor Artbook: Sketchbooks, Characters, Materials', {
    th: 'cream', type: 'list', art: s('pb-s4.jpg'), ah: 444, kick: 'what’s inside', h: '250 pages, <em>2019 — 2026</em>',
    items: ['Year by year, from the first egg to today', 'Ink, watercolour, gouache, oil and plein air', 'Every Pigeon Polly, with the stories behind her', 'Every edition of Mr. Chew, the postal snail', 'What’s on my desk: paints, brushes, swatches', 'Sketchbooks from cafés, buses and trains', 'Why it’s called “I Cried Over a Persimmon”'],
    board: 'Sketchbook Spread Ideas', ru: 'Что внутри артбука — список',
    desc: 'A digital artbook in 125 spreads: real drawings, sketchbook pages and process photos from seven years of learning to draw, with an index of every Polly and every Mr. Chew. ' + TAIL,
    alt: 'An artbook spread with an index of characters, above a list of what the book contains.' }),

  // 352 — Мистер Чу
  pp('How a Friend’s Chewed Letters Became a Character: Mr. Chew, the Postal Snail', {
    th: 'sage', type: 'book', art: s('pb-m54.jpg'), kick: 'the postal snail · since 2023', h: 'Chewed letters → <em>a whole character</em>',
    q: 'A friend of mine moved to Australia and told me that snails had chewed the letters in her mailbox. That’s how Mr. Chew was born.',
    board: 'Comic Art & Illustration', ru: 'Разворот: как появился Мистер Чу',
    desc: 'Character design from real life: Mr. Chew, a postal snail in a cap, was born from a friend’s story about snails eating her mail in Australia. The artbook has every edition of him, from road safety to Halloween and D&D. ' + TAIL,
    alt: 'An open artbook with a watercolour snail in a postman’s cap carrying a letter, next to an envelope with postmarks.' }),

  // 353 — Полли: пасхалки в комнате
  pp('Hidden Details in a Watercolor Illustration: My Real Life in Polly’s Room', {
    th: 'night', type: 'book', art: s('pb-m48.jpg'), kick: 'pigeon polly · new year 2023', h: 'I hid my real life <em>in the room</em>',
    q: 'If you know me, you’ll find me everywhere here — from the TV show to the dishes I never take to the kitchen on time.',
    board: 'Comic Art & Illustration', season: 'Зима', hol: 'Новый год и Рождество', ru: 'Разворот: Полли, Новый год 2023 — пасхалки',
    desc: 'Storytelling in illustration: Pigeon Polly spends New Year in bed, and the room is full of tiny details from my own life, from a plush IKEA octopus to a phone on silent. In the book each detail is cut out and signed. ' + TAIL,
    alt: 'An open artbook with a watercolour pigeon in bed at New Year and a row of cut-out details from the room with handwritten captions.' }),

  // 354 — мем: вода из-под кисти
  pp('All Watercolor Artists Do This: Accidentally Drinking the Brush Water (Artist Meme)', {
    th: 'paper', type: 'show', art: 'bird/2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water.jpg', mh: 760, top: 330,
    kick: 'from my artbook', h: 'All artists do this… <em>All of them.</em>', cap: 'coffee or brush water? both murky.',
    board: 'Relatable Artist Memes', ru: 'Мем: Полли выпила воду из-под кисти',
    desc: 'Coffee on the table, brush water in the glass, both within reach, both murky, and one moment of being too focused to look. If you paint with watercolour, you know how this ends. This Polly has her own spread in my artbook. ' + TAIL,
    alt: 'Watercolour illustration of a pigeon artist at her desk realising she has just drunk the dirty brush water instead of coffee.' }),

  // 355 — материалы
  pp('What’s on a Watercolor Artist’s Desk: Mission Gold Paints, Escoda Brushes, Swatches', {
    th: 'linen', type: 'book', art: s('pb-m14.jpg'), kick: 'insert · materials', h: 'What’s on <em>my desk</em>',
    q: 'Brushes: Escoda, plus three water brushes. No jar, no spills, no excuses.',
    cap: 'swatching is incredibly meditative',
    board: 'Watercolor & Art Supplies', ru: 'Разворот «What’s on my desk» — материалы',
    desc: 'My watercolour setup after years of trying brands: Mijello Mission Gold in a retro case, Escoda brushes, three water brushes and a lot of swatches. The materials insert in my artbook shows all of it, plus paper and sketchbooks. ' + TAIL,
    alt: 'An open artbook with a watercolour tin full of labelled swatches, brushes, water brushes and a large swatch grid.' }),

  // 356 — копирование
  pp('Is Copying Drawings Cheating? “My Hand Learning a Song by Singing Along”', {
    th: 'clay', type: 'spread', art: s('pb-s20.jpg'), kick: 'january 2021', h: 'Copying is <em>not cheating</em>',
    q: 'Copying is my hand learning a song by singing along.', cap: 'a kettle, copied from a drawing book, line by line',
    board: 'Sketchbook Spread Ideas', ru: 'Разворот: копирование — «рука учит песню»',
    desc: 'In January 2021 I copied a kettle from a drawing book, line by line, next to a soft pastel jug with pomegranates. For a beginner, copying is how the hand learns. More pages like this, year by year, are in my artbook. ' + TAIL,
    alt: 'An artbook spread with a soft pastel jug and pomegranates on a blue cloth and a pencil kettle copied from an open drawing book.' }),

  // 357 — автобус
  pp('Sketching Strangers on the Morning Bus: Ink Sketchbook Pages from Riga', {
    th: 'cream', type: 'spread', art: s('pb-s108.jpg'), kick: '2026 · the morning bus', h: 'Whoever sits opposite <em>gets drawn</em>',
    q: 'Every morning, one stop to the next. Some of them notice.', cap: '8 July: “Why are you drawing me?”',
    board: 'Plein Air & Urban Sketching', ru: 'Разворот: скетчи в утреннем автобусе',
    desc: 'Urban sketching on the commute: quick ink sketches of people on the morning bus in Riga, with the time written in the corner. One of them asked: “Why are you drawing me?” ' + TAIL,
    alt: 'An artbook spread of ink sketches of bus passengers, with handwritten notes like HARD MORNING and a time stamp.' }),

  // 358 — Hold it up
  pp('Sketchbook vs Reality: Holding Watercolor Sketches Up Against the Real Thing', {
    th: 'sage', type: 'spread', art: s('pb-s116.jpg'), kick: 'april — july 2026', h: 'Draw it, then <em>hold it up</em>',
    q: 'Draw it, then hold the page up against the real thing. The world usually wins.',
    board: 'Plein Air & Urban Sketching', ru: 'Разворот «Hold it up»: скетч на фоне реальности',
    desc: 'Ducks, road works and a fence with flowers, each sketchbook page photographed against the place it was drawn. A fun way to keep an urban sketching diary. ' + TAIL,
    alt: 'An artbook spread of sketchbook pages held up in front of real ducks, road works and a flowered fence.' }),

  // 359 — страх рисовать на улице
  pp('Afraid to Draw in Public? My First Plein Air Painting With Oil by a Pond', {
    th: 'linen', type: 'book', art: s('pb-m51.jpg'), kick: '17 may 2023 · plein air', h: 'It was very scary <em>to draw outside</em>',
    q: 'It meant declaring that I’m an artist — and I had a problem with that.',
    board: 'Plein Air & Urban Sketching', ru: 'Разворот: страх пленэра, масло у пруда',
    desc: 'It took me many hours to talk myself into going outside to paint. I felt a bit too old for drawing and was sure someone would say I was wasting my time. This is the day I went anyway, with an oil box by a pond. ' + TAIL,
    alt: 'An open artbook with a photo of a paint box and oil sketch by a pond, a selfie by the same pond and a watercolour of reeds.' }),

  // 360 — Seven years later
  pp('Pencil to Watercolor: “Seven Years Later”, a Pigeon Polly Illustration', {
    th: 'blush', type: 'book', art: s('pb-m104.jpg'), kick: 'pigeon polly · 2026', h: 'Seven years <em>later</em>',
    q: 'Seven years after the first Polly wrote her diploma, here she is again. Some things never change.',
    board: 'Comic Art & Illustration', ru: 'Разворот «Seven years later»: карандаш и цвет',
    desc: 'The same illustration twice: the pencil drawing taped to a board on 5 July and the finished watercolour, with diplomas on the wall and a bag of Worm Chips on the desk. ' + TAIL,
    alt: 'An open artbook with a pencil sketch on the left and the finished watercolour of a pigeon at a desk with diplomas on the right.' }),

  // 361 — разворот хурмы
  pp('Why My Watercolor Failed: It Was the Paper. The Persimmon Story From My Artbook', {
    th: 'persim', type: 'book', art: s('pb-m12.jpg'), kick: 'a watercolour lesson', h: 'The whole problem <em>was the paper</em>',
    q: 'I had good watercolour and “brand-name” paper, but it was terrible paper.',
    board: 'Watercolor & Art Supplies', ru: 'Разворот хурмы: всё дело было в бумаге',
    desc: 'A beginner watercolour tip learned the hard way: in 2020 I blamed myself, but the paper was the problem. The persimmon spread shows the painting I cried over and the same fruit years later. ' + TAIL,
    alt: 'An open artbook with a watercolour persimmon from 2020 and a page of persimmons painted in 2025.' }),

  // 362 — пленэр в Риге
  pp('Plein Air in Riga: Ink on the Spot, Watercolor Right After (Urban Sketching)', {
    th: 'wash', type: 'book', art: s('pb-m117.jpg'), kick: '9 august 2026 · plein air', h: 'Ink on the spot, <em>colour fast</em>',
    q: 'Riga, a block of flats with SPG on the roof. Ink on the spot, then colour, fast.', cap: 'then once more under the bridge, for the record',
    board: 'Plein Air & Urban Sketching', ru: 'Разворот: пленэр в Риге, 9 августа',
    desc: 'A block of flats in Riga drawn outdoors in ink, then coloured fast with watercolour, photographed next to the real building. The book has the whole sequence. ' + TAIL,
    alt: 'An open artbook with an ink and watercolour sketch of a building held up next to the real block of flats in Riga.' }),

  // 363 — рисую в паузах
  pp('Drawing in the 10 Minutes Nobody Wanted: Sketching in Cars, Buses and Trains', {
    th: 'dark', type: 'spread', art: s('pb-s67.jpg'), kick: 'drawing in the gaps', h: 'Ten minutes <em>nobody wanted</em>',
    q: 'Most of my drawings didn’t happen in a studio. They happened in cars, buses, trains and queues.',
    board: 'Sketchbook Spread Ideas', ru: 'Разворот: рисую в машине, автобусе, поезде',
    desc: 'No time to draw? Most of my sketchbook happened while waiting: in the car, on the bus, on a train. Small pages, fast lines, no studio. ' + TAIL,
    alt: 'An artbook spread with ink sketches drawn in a car, on a bus and on a train, each with a handwritten date.' }),

  // 364 — Завтраки мира
  pp('A Sketchbook Series Idea: Breakfasts of the World in Ink and Watercolor', {
    th: 'peach', type: 'book', art: s('pb-m98.jpg'), kick: 'october 2025 · a series', h: 'Breakfasts <em>of the world</em>',
    q: 'One country per page, ink first, colour later.', cap: 'the cat did not help',
    board: 'Sketchbook Spread Ideas', ru: 'Разворот: серия «Завтраки мира»',
    desc: 'A sketchbook series you can steal: one breakfast per country, ink first and colour later. Latvia came first: sprats on rye, semolina mousse and a curd snack. ' + TAIL,
    alt: 'An open artbook with a watercolour breakfast book cover held in hand and an ink and watercolour page of Latvian breakfast foods.' }),

  // 365 — люди не даются → через 5 лет
  pp('Can’t Draw People? My Portraits in 2021 vs 2026 (Watercolor Progress)', {
    th: 'clay', type: 'vs', imgs: [[s('pb-y21_girl.jpg'), 'February 2021 · not working (yet)'], [s('pb-train_portrait.jpg'), 'October 2026 · the train']], bh: 395, top: 245,
    kick: 'drawing people', h: 'People refused <em>to work</em>',
    board: 'Easy Watercolor Painting Ideas', ru: 'Портреты: 2021 «не получается» → 2026',
    desc: 'In 2021 people were the one thing that refused to work, so I took faces apart like a LEGO set: eyes, a nose, lips. Five years later, they sort of do. ' + TAIL,
    alt: 'A 2021 watercolour of a girl with a dandelion next to a 2026 sketch of a person on a train.' }),

  // 366 — лодка в машине
  pp('Watercolor Sketch Painted in the Car While Waiting: The Boat I Keep Coming Back To', {
    th: 'wash', type: 'spread', art: s('pb-s78.jpg'), kick: 'july 2024 · travel set', h: 'Painted in the car, <em>while I waited</em>',
    q: 'I didn’t think anything would come of it. But since then I often look at this sketch.',
    board: 'Easy Watercolor Painting Ideas', ru: 'Разворот: лодка, написанная в машине',
    desc: 'I painted this boat with my travel set in the car while my mum got the car through its inspection. It’s still one of my favourite sketches. ' + TAIL,
    alt: 'An artbook spread with a loose watercolour sketch of a boat painted in a car and a blue dog with a red nose.' }),

  // 367 — Полли в поезде (осень)
  pp('Cozy Autumn Watercolor: Polly Romanticising Coffee and Trains', {
    th: 'wine', type: 'book', art: s('pb-m93.jpg'), kick: 'pigeon polly · autumn 2025', h: 'Romanticising <em>coffee and trains</em>',
    q: 'This is my favourite kind of day — going somewhere slowly, with snacks.',
    board: 'Cozy Autumn Aesthetic', season: 'Осень', ru: 'Разворот: Полли, кофе и поезда (осень)',
    desc: 'A train, a blanket, a hot drink and a window full of yellow trees: a cosy autumn illustration with every hidden detail cut out and signed, from pumpkin spice in the mug to Worm Chips. ' + TAIL,
    alt: 'An open artbook with a watercolour pigeon on an autumn train with a mug and blanket, and a row of cut-out details.' }),

  // 368 — Чу: тыквенный латте
  pp('Pumpkin Spice Latte Season Illustration: Mr. Chew the Postal Snail, Watercolor', {
    th: 'peach', type: 'show', art: 'snail/2025-mr-chew-opened-pumpkin-spice-latte-season.jpg', mh: 800, top: 320,
    kick: 'mr. chew · no. 17', h: 'Pumpkin spice latte <em>season is open</em>', cap: 'scarf on, cake ready, whipped cream on top',
    board: 'Cozy Autumn Aesthetic', season: 'Осень', ru: 'Мистер Чу: сезон тыквенного латте',
    desc: 'The most important date of autumn, officially opened by a postal snail in a scarf. Mr. Chew has a spread in my artbook for every one of his editions. ' + TAIL,
    alt: 'Watercolour illustration of a snail in a scarf with a pumpkin spice latte topped with whipped cream and a piece of cake.' }),

  // 369 — Новый год 2026
  pp('Cozy New Year Watercolor Illustration: Polly, Sam, Milka the Cat and the Horse', {
    th: 'pine', type: 'book', art: s('pb-m102.jpg'), kick: 'pigeon polly · new year 2026', h: 'Lots of food, a show on, <em>everyone together</em>',
    q: 'This New Year Polly isn’t alone anymore.',
    board: 'Cozy Christmas Aesthetic', season: 'Зима', hol: 'Новый год и Рождество', ru: 'Разворот: Новый год 2026 — вся компания',
    desc: 'A festive table, a tree, a cat, a seagull and the Horse of the year. The book spread cuts out eight hidden details, from pancakes to a Friends figure. ' + TAIL,
    alt: 'An open artbook with a watercolour New Year scene of a pigeon, a seagull, a cat and a horse at a full festive table, with cut-out details below.' }),

  // 370 — Чу 4 выпуска
  pp('Cute Snail Character Illustrations: 4 Editions of Mr. Chew in Watercolor', {
    th: 'cream', type: 'grid2', imgs: [['snail/2023-mr-chew-delivery.jpg', 'No. 5 · Delivery'], ['snail/2024-mr-chew-steamphunk-edition.jpg', 'No. 13 · Steampunk'], ['snail/2024-mr-chew-rainbow-candy-edition.jpg', 'No. 14 · Rainbow Candy'], ['snail/2024-mr-chew-dnd-edition.jpg', 'No. 15 · D&D']],
    kick: 'the postal snail', h: 'Every edition <em>of Mr. Chew</em>', note: 'he rolled for delivery. natural twenty.',
    board: 'Comic Art & Illustration', ru: 'Мистер Чу: 4 выпуска сеткой',
    desc: 'Character design ideas: one snail, many costumes. Butterflies for express delivery, a brass steampunk shell, unicorn candy mode and a D&D wizard. The artbook has every edition with its story. ' + TAIL,
    alt: 'Four watercolour illustrations of a snail character: carried by butterflies, with a steampunk shell, as a rainbow unicorn and as a wizard.' }),

  // 371 — Полли 4 работы
  pp('Pigeon Polly: Watercolor Character Illustrations About Everyday Life', {
    th: 'blush', type: 'grid2', imgs: [['bird/2022-pigeon-polly-summer-lover.jpg', 'Summer lover'], ['bird/2022-pigeon-polly-started-own-small-business.jpg', 'Small business'], ['bird/2022-pigeon-polly-graphic-designer.jpg', 'Graphic designer'], ['bird/2026-pigeon-polly-fancy-life.jpg', 'Fancy life']],
    kick: 'pigeon polly · my second self', h: 'Every painting <em>has a story</em>',
    board: 'Comic Art & Illustration', ru: 'Полли: 4 работы сеткой',
    desc: 'I started drawing Polly as my second self, putting her into situations that happen to me: outrage, love, burnout, a summer with no plans. Every Polly has her own spread in my artbook. ' + TAIL,
    alt: 'Four watercolour illustrations of a pigeon character: in a deck chair, in an ice cream van, at a designer’s desk and among strange fellow passengers.' }),

  // 372 — домашка по цвету
  pp('Color Theory Exercises in Gouache: The Homework Nobody Frames', {
    th: 'paper', type: 'spread', art: s('pb-s25.jpg'), kick: 'april — may 2021 · gouache', h: 'The homework <em>nobody frames</em>',
    q: 'The small squares are the same grey. My eyes still refuse to believe it.',
    board: 'Color Mixing Guide & Tips', ru: 'Разворот: упражнения по цвету гуашью',
    desc: 'Colour exercises from my online classes: mixing every colour into its opposite, spirals in primaries and one grey on four backgrounds. Nobody frames this kind of thing, but every painting after it stands on it. ' + TAIL,
    alt: 'An artbook spread of gouache colour theory exercises: value scales, colour spirals, a pinwheel and grey squares on coloured backgrounds.' }),

  // 373 — уроки за 7 лет
  pp('7 Things 7 Years of Drawing Taught Me (Watercolor Tips for Beginners)', {
    th: 'sage', type: 'list', art: s('pb-y19_spheres.jpg'), ah: 330, kick: 'from my artbook', h: '7 years of drawing <em>taught me</em>',
    items: ['Bad watercolour is often just bad paper', 'Copying is how your hand learns', 'Windows are a meditation: one, then the next', 'Swatch first, paint second', 'Waiting for the paper to dry is a skill', 'Draw in the ten minutes nobody wanted', 'Mistakes are the only way to learn'],
    board: 'Easy Watercolor Painting Ideas', ru: 'Список: 7 уроков за 7 лет рисования',
    desc: 'Lessons from seven years of learning to draw with no talent to start with: paper matters more than you think, copying is allowed, and small kits beat big plans. Every lesson comes with its pages in my artbook. ' + TAIL,
    alt: 'A pencil sketchbook page of shaded spheres above a numbered list of seven drawing lessons.' }),

  // 374 — земляника
  pp('Painting a Tiny Strawberry in Watercolor: The Whole Desk Busy With One Berry', {
    th: 'linen', type: 'book', art: s('pb-m89.jpg'), kick: '22 june 2025', h: 'One small berry, <em>the whole desk</em>',
    q: 'The reference on the iPad, a video on the laptop, both palettes open.',
    board: 'Artist Studio & Aesthetic', season: 'Лето', ru: 'Разворот: земляника на столе',
    desc: 'A real artist desk: a strawberry taped to a board, two watercolour palettes, a reference on the iPad and a video on the laptop. One small berry, and the whole desk is busy with it. ' + TAIL,
    alt: 'An open artbook with a photo of a desk with a watercolour strawberry painting taped down, two paint palettes and a laptop.' }),

  // 375 — трамвайная остановка
  pp('Winter Watercolor Sketchbook Spread: Waiting for the Tram', {
    th: 'night', type: 'spread', art: s('pb-s101.jpg'), kick: 'a tram stop · winter', h: 'Waiting <em>for the tram</em>',
    q: 'A sketchbook spread is basically a tram window.',
    board: 'Sketchbook Spread Ideas', season: 'Зима', ru: 'Разворот: трамвайная остановка зимой',
    desc: 'A winter tram stop painted across a whole sketchbook spread, like the view through a tram window. One of the panoramas in my artbook. ' + TAIL,
    alt: 'An artbook spread with a hand holding an open sketchbook painted with a watercolour panorama of a winter tram stop.' }),
];
module.exports = { START: 346, LINK, TH, BOARDS, cards };
