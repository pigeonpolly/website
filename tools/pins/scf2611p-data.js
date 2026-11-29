// Данные карточек №121–140: 20 пинов на принты сайта (Алина 29.11.2026: «20 пинов ведущих на принты на сайте»). Генератор — scf2611p.js.
// Ведут на страницы работ (там процесс и кнопка Ko-fi), не на ko-fi.com. Календарь 2027 не берём: его страница открыта только с 31.12.
// Палитры — цвета, снятые с print.jpg (PIL quantize), названия — свои.
const { TH, BOARDS } = (() => { const d = require('./scf2611-data.js'); return { TH: d.TH, BOARDS: d.BOARDS }; })();
const KT = 'Ko-Fi платные материалы', FREE = 'Бесплатные материалы', NO = 'Без привязки к празднику', Y = 'Круглый год';
const R = '/rolleicord/', A = '/autumn-leaves/', W = '/world-breakfasts/', S = '/prints/';
const RTAIL = 'The print file (A5, 5×7, 8×10 and US Letter, RGB and CMYK) and photos of the original sheet are on my website.';
const ATAIL = 'The print file (A5 and 7×5 in, RGB and CMYK) and photos of the process are on my website.';
const WTAIL = 'The whole coloring book is a free PDF on my website, with photos of how the pages were drawn.';

const ROLL = [['#DD8856', 'Film Orange'], ['#B1370C', 'Rust Leak'], ['#E4A67A', 'Peach Wash'], ['#54676D', 'Teal Bloom'], ['#3D3839', 'Camera Black'], ['#E8F0EF', 'Paper White']];
const AUT = [['#C8895A', 'Puffy Jacket'], ['#792E0B', 'Brick Carriage'], ['#48271A', 'Strong Tea'], ['#638E95', 'Window Blue'], ['#B3A191', 'Field Haze'], ['#D2C5B5', 'Garland Glow']];

const cards = [
  // ── Rolleicord ×7
  { th: 'paper', type: 'show', art: 'rolleicord/print.jpg', mh: 960, top: 290, kick: 'Art print · ink & watercolour', h: 'Rolleicord <em>in watercolour</em>', chips: ['A5', '5×7', '8×10', 'US Letter'],
    path: R, ntype: KT, season: Y, hol: NO, board: 'Watercolor & Art Supplies', ru: 'Принт Rolleicord — картина целиком, размеры',
    title: 'Vintage Camera Watercolor Art Print: Rolleicord in Ink and Watercolour, Printable Wall Art',
    desc: 'A vintage twin-lens Rolleicord camera painted by hand in ink and watercolour, with orange and teal washes running around it like light leaking into film. Not AI, not stock: painted on paper at my desk. ' + RTAIL,
    alt: 'Ink and watercolour painting of a vintage Rolleicord twin-lens camera surrounded by orange, rust and teal washes on white paper.' },

  { th: 'cream', type: 'pal', art: 'rolleicord/print.jpg', crop: [0, .26, 1, .5], ah: 620, kick: 'Palette from a painting', h: 'Light leaking <em>into film</em>', cols: ROLL,
    path: R, ntype: 'Палитры', season: Y, hol: NO, board: 'Aesthetic Color Palettes', ru: 'Палитра «Light leaking into film» (Rolleicord), 6 цветов',
    title: 'Retro Film Color Palette: Burnt Orange, Rust, Peach and Teal (HEX Codes from a Watercolor)',
    desc: 'Six colors taken from my watercolour of a vintage Rolleicord camera: film orange, rust, peach, a muted teal, camera black and paper white, all with HEX codes. A warm retro palette for illustrations, branding or a photo-themed room. ' + RTAIL,
    alt: 'Watercolour of a vintage camera in orange and teal washes above six color swatches with names and HEX codes.' },

  { th: 'dark', type: 'show', art: 'rolleicord/04.jpg', mh: 920, top: 310, kick: 'The original up close', h: 'Every screw <em>is ink and a fine brush</em>', cap: 'no digital drawing, just paper',
    path: R, ntype: KT, season: Y, hol: NO, board: 'Watercolor & Art Supplies', ru: 'Rolleicord: крупный план — каждый винтик тушью',
    title: 'Ink and Watercolor Detail: Hand-Painted Vintage Camera Lens Close-Up (Art Print)',
    desc: 'A close-up of my Rolleicord painting: the lens, the letters and every little screw are drawn in ink with a fine brush, and the watercolour blooms are left as they dried. This is the painting the print is made from. ' + RTAIL,
    alt: 'Close-up photo of a watercolour painting showing the lens and name plate of a Rolleicord camera drawn in black ink.' },

  { th: 'clay', type: 'grid', kick: 'Real photos of the sheet', h: 'One camera, <em>painted by hand</em>', ih: 500, top: 290,
    imgs: [['rolleicord/01.jpg', [0, .08, 1, .8], 'Late evening in the studio'], ['rolleicord/06.jpg', null, 'Name plate in ink'], ['rolleicord/05.jpg', null, 'Blooms left as they dried'], ['rolleicord/07.jpg', [0, .05, 1, .85], 'Daylight: the print source']],
    path: R, ntype: KT, season: Y, hol: NO, board: 'Artist Studio & Aesthetic', ru: 'Rolleicord: 4 фото оригинала (студия, детали, дневной свет)',
    title: 'Hand-Painted Watercolor Camera: Real Photos of the Original Painting in the Artist Studio',
    desc: 'Four phone photos of my Rolleicord painting: the whole sheet in the studio late at night, the name plate in ink, the watercolour blooms and the sheet in morning daylight. Proof that every piece starts on paper, not in AI. ' + RTAIL,
    alt: 'Four photos of a watercolour painting of a vintage camera: held up in an artist studio, close-ups of ink details and washes, and the full sheet in daylight.' },

  { th: 'paper', type: 'meme', art: 'rolleicord/02.jpg', crop: [0, .05, 1, .7], at: 330, ah: 900, top: 'Me: wants a vintage camera. Also me, a painter:', fs: 58, sub: 'paints one instead',
    path: R, ntype: 'Мемы', season: Y, hol: NO, board: 'Relatable Artist Memes', ru: 'Мем: хочу винтажную камеру — нарисую',
    title: 'Relatable Artist Meme: When You Want a Vintage Camera but Paint One Instead',
    desc: 'Every artist has done it: you want something you cannot have, so you paint it. This Rolleicord took me evenings of ink and watercolour instead of a trip to a flea market. ' + RTAIL,
    alt: 'Hand holding a watercolour painting of a vintage Rolleicord camera with orange and teal washes in a cosy studio.' },

  { th: 'sage', type: 'list', art: 'rolleicord/print.jpg', crop: [0, .24, 1, .52], ah: 560, two: false, kick: 'Gift idea', h: 'A gift for <em>someone who loves film</em>',
    items: ['download the print file', 'print it at home or in a print shop', 'matte watercolour paper looks best', 'A5 or 5×7 fits a small frame', 'add a roll of film to the gift'],
    path: R, ntype: 'Лайфхаки', season: Y, hol: NO, board: 'Watercolor & Art Supplies', ru: 'Подарок любителю плёнки: принт Rolleicord (список)',
    title: 'Gift Idea for Film Photographers: Printable Vintage Camera Watercolor Art (Print at Home)',
    desc: 'A last-minute gift for a friend who shoots film: download the Rolleicord watercolour, print it on matte paper, frame it and add a roll of film. A5 and 5×7 fit a small frame, 8×10 and Letter a bigger one. ' + RTAIL,
    alt: 'Watercolour of a vintage camera in orange washes above a short list of steps for turning a printable into a gift.' },

  { th: 'night', type: 'quote', art: 'rolleicord/03.jpg', crop: [0, .12, 1, .7], at: 560, ah: 800, kick: 'Painted, not generated', q: 'Every piece starts on paper at my desk.', fs: 60,
    path: R, ntype: 'Лайфстайл художника', season: Y, hol: NO, board: 'Creative Motivation Quotes', ru: 'Цитата «Every piece starts on paper» + Rolleicord в студии',
    title: 'Hand-Painted, Not AI: Watercolor Art Print of a Vintage Camera from an Artist Studio',
    desc: 'Every painting in my little art shop starts on paper at my desk, with ink, a fine brush and too many cups of tea. This Rolleicord is one of them, photographed in the studio late in the evening. ' + RTAIL,
    alt: 'A watercolour painting of a vintage camera held up in a dim artist studio, under a quote about painting on paper.' },

  // ── Autumn Leaves ×6
  { th: 'clay', type: 'show', art: 'autumn-leaves/print.jpg', top: 290, mw: 900, kick: 'Art print · ink & watercolour', h: 'Autumn leaves, <em>a cup of tea</em>', cap: 'a pigeon, a train and nowhere to be', chips: ['A5', '7×5 in', 'RGB + CMYK'],
    path: A, ntype: KT, season: 'Осень', hol: NO, board: 'Cozy Autumn Aesthetic', ru: 'Принт Autumn Leaves — Полли в поезде, целиком',
    title: 'Cozy Autumn Watercolor Art Print: Pigeon on a Train with a Cup of Tea (Printable Wall Art)',
    desc: 'Polly the pigeon rides a train through autumn in a puffy jacket, with a pumpkin mug, worm chips, a jelly cake and fields flying past the window. Painted by hand in ink and watercolour. ' + ATAIL,
    alt: 'Watercolour illustration of a pigeon in a puffy orange jacket sitting at a train table with tea and cake, autumn fields in the windows and a garland above.' },

  { th: 'cream', type: 'pal', art: 'autumn-leaves/print.jpg', ah: 620, kick: 'Palette from a painting', h: 'Cosy <em>autumn train</em>', cols: AUT,
    path: A, ntype: 'Палитры', season: 'Осень', hol: NO, board: 'Aesthetic Color Palettes', ru: 'Палитра «Cosy autumn train», 6 цветов',
    title: 'Cozy Autumn Color Palette: Amber, Brick, Strong Tea and Window Blue (HEX Codes)',
    desc: 'Six colors from my watercolour of Polly on an autumn train: a warm amber jacket, brick-red carriage walls, strong tea brown, a soft window blue, field haze and garland glow, with HEX codes. ' + ATAIL,
    alt: 'Watercolour of a pigeon on an autumn train above six warm brown, amber and blue color swatches with HEX codes.' },

  { th: 'paper', type: 'steps', top: 320, kick: 'From ink to colour', h: 'How Autumn Leaves <em>was painted</em>',
    imgs: [['autumn-leaves/01.jpg', [.05, .05, .5, .9], 'ink first'], ['autumn-leaves/02.jpg', [.1, .45, .8, .55], 'cat on duty'], ['autumn-leaves/print.jpg', [.2, 0, .5, 1], 'finished']],
    note: 'Real photos from my sofa, not generated steps.',
    path: A, ntype: 'Лайфстайл художника', season: 'Осень', hol: NO, board: 'Artist Studio & Aesthetic', ru: 'Autumn Leaves: процесс — тушь, кот, готово (реальные фото)',
    title: 'Watercolor Process Photos: Cozy Autumn Pigeon Illustration from Ink Drawing to Finished Painting',
    desc: 'Real phone photos of how my Autumn Leaves painting grew: all the lines in ink first, then the dark train walls while a ginger cat slept behind the board, then the jacket, fields and garland lights. ' + ATAIL,
    alt: 'Three photos: an ink drawing of a pigeon on a train, the half-coloured painting with a ginger cat sleeping behind it, and the finished watercolour.' },

  { th: 'blush', type: 'meme', art: 'autumn-leaves/print.jpg', at: 450, ah: 652, top: 'POV: tea, a jelly cake and two more hours on the train', fs: 64, sub: 'the only plan for today',
    path: A, ntype: 'Мемы', season: 'Осень', hol: NO, board: 'Relatable Artist Memes', ru: 'Мем POV: чай, желе и ещё два часа в поезде',
    title: 'Cozy Autumn POV Meme: Tea, Cake and a Long Train Ride (Watercolor Illustration)',
    desc: 'Some days the whole plan is tea, a wobbly jelly cake and fields flying past the window. Polly knows. This cozy autumn painting is ink and watercolour on paper. ' + ATAIL,
    alt: 'Watercolour of a pigeon in a puffy jacket at a train table with a mug and jelly cake, under a POV caption about a slow train ride.' },

  { th: 'wash', type: 'show', art: 'autumn-leaves/02.jpg', crop: [0, .2, 1, .62], top: 290, mh: 960, kick: 'Studio assistant', h: 'The cat <em>approved this painting</em>', cap: 'by sleeping right behind it',
    path: A, ntype: 'Лайфстайл художника', season: 'Осень', hol: NO, board: 'Cute Orange Cat Aesthetic', ru: 'Рыжий кот спит за доской с Autumn Leaves',
    title: 'Orange Cat Sleeping Next to a Watercolor Painting: Cozy Artist Life with a Studio Cat',
    desc: 'While I painted the dark train walls of Autumn Leaves, my ginger cat fell asleep right behind the board. I am taking that as approval. ' + ATAIL,
    alt: 'A ginger cat sleeping on a sofa behind a board with a half-coloured watercolour of a pigeon on a train.' },

  { th: 'sage', type: 'list', art: 'autumn-leaves/print.jpg', ah: 629, two: true, kick: 'Spot them in the painting', h: 'Everything <em>on Polly’s table</em>',
    items: ['pumpkin mug', 'worm chips', 'jelly cake', 'a little radio', 'puffy jacket', 'garland lights', 'suitcases', 'autumn fields'],
    path: A, ntype: 'Игры', season: 'Осень', hol: NO, board: 'Cozy Autumn Aesthetic', ru: 'Autumn Leaves: найди на картине 8 вещей (список)',
    title: 'Cozy Autumn Illustration: Can You Spot the Pumpkin Mug, Worm Chips and Jelly Cake?',
    desc: 'My Autumn Leaves painting is full of little things: a pumpkin mug, worm chips, a jelly cake, a radio, suitcases and garland lights. Look closely and find all eight. ' + ATAIL,
    alt: 'Watercolour of a pigeon on an autumn train above a list of eight objects to find in the painting.' },

  // ── World Breakfasts (бесплатно) ×4
  { th: 'cream', type: 'show', art: 'world-breakfasts/01.jpg', crop: [.1, .02, .85, .78], top: 290, mh: 960, kick: 'Free coloring book · PDF', h: 'World Breakfasts, <em>to colour</em>', cap: 'free to print at home',
    path: W, ntype: FREE, season: Y, hol: NO, board: 'Free Printables', ru: 'Бесплатная раскраска World Breakfasts — обложка',
    title: 'Free Printable Coloring Book: Breakfasts Around the World (Hand-Drawn PDF for Kids and Adults)',
    desc: 'A free coloring book about what people eat in the morning around the world: croissants and coffee, waffles, dumplings, empanadas and much more. Every page is drawn by hand in ink. ' + WTAIL,
    alt: 'Hand holding a watercolour cover with the word Breakfast, a blue bowl of porridge, a whisk, eggs and kitchen tools hanging on tiles.' },

  { th: 'wash', type: 'duo', top: 310, ih: 760, kick: 'Inside the book', h: 'One country <em>on every page</em>',
    imgs: [['world-breakfasts/03.jpg', [.05, 0, .9, 1], 'all pages in ink'], ['world-breakfasts/02.jpg', [.1, .1, .8, .85], 'Italy in pencil']],
    path: W, ntype: FREE, season: Y, hol: NO, board: 'Free Printables', ru: 'World Breakfasts: страницы тушью и эскиз Италии',
    title: 'Hand-Drawn Food Coloring Pages: Free Printable Breakfasts from Italy, Cuba, China and More',
    desc: 'Inside my free World Breakfasts coloring book: one country per page, each dish signed by hand. Italy started as a pencil sketch of a croissant dripping into coffee. Big shapes for kids, small details for grown-ups. ' + WTAIL,
    alt: 'Two photos: several ink coloring pages with breakfast dishes spread out, and a pencil sketch of a croissant dripping into a coffee cup.' },

  { th: 'blush', type: 'show', art: 'world-breakfasts/05.jpg', crop: [0, .15, 1, .85], top: 290, mh: 960, kick: 'Coloring with a helper', h: 'The donut is pink now. <em>The cat wants one.</em>',
    path: W, ntype: FREE, season: Y, hol: NO, board: 'Cute Orange Cat Aesthetic', ru: 'World Breakfasts: розовый пончик и кот',
    title: 'Watercolor Coloring Page with an Orange Cat: Pink Donut, Eggs and Bacon (Free Printable)',
    desc: 'Testing colours on the American breakfast page: egg, bacon, toast, and a donut that turned very pink. My ginger cat immediately asked for one. ' + WTAIL,
    alt: 'A coloring page with a painted pink donut, egg and bacon on a desk with watercolour paints, and a ginger cat looking up from below.' },

  { th: 'paper', type: 'list', art: 'world-breakfasts/04.jpg', crop: [0, .3, 1, .4], ah: 400, two: true, kick: 'What’s inside', h: 'Breakfasts <em>to colour</em>',
    items: ['Italy: croissant + coffee', 'England: full breakfast', 'USA: pancakes, eggs', 'Cuba: rice and beans', 'China: dumplings', 'Spain: churros', 'empanadas', 'waffles and more'],
    path: W, ntype: FREE, season: Y, hol: NO, board: 'Free Printables', ru: 'World Breakfasts: какие завтраки внутри (список)',
    title: 'Breakfasts Around the World Coloring Pages: Free Printable PDF for Kids and Grown-Ups',
    desc: 'A free printable coloring book of breakfasts from around the world: Italy, England, the USA, Cuba, China, Spain and more. Colour them with pencils, markers or watercolour. ' + WTAIL,
    alt: 'Desk with watercolour paints and a half-coloured breakfast page, above a list of breakfasts from different countries.' },

  // ── Магазин /prints/ ×3
  { th: 'pine', type: 'grid', kick: 'Art shop · print at home', h: 'Paintings <em>for your wall</em>', ih: 470, top: 290,
    imgs: [['rolleicord/print.jpg', [0, .12, 1, .76], 'Rolleicord'], ['autumn-leaves/print.jpg', [.15, 0, .7, 1], 'Autumn leaves'], ['world-breakfasts/01.jpg', [.1, .05, .85, .7], 'World Breakfasts · free'], ['rolleicord/04.jpg', null, 'every line by hand']],
    path: S, ntype: KT, season: Y, hol: NO, board: 'Artist Studio & Aesthetic', ru: 'Магазин принтов: 3 работы сеткой',
    title: 'Printable Watercolor Wall Art: Hand-Painted Art Prints to Download and Print at Home',
    desc: 'Reproductions of my ink and watercolour paintings as high-resolution files: buy once, print at home or in any print shop, frame it and hang it up. Every piece starts on paper at my desk. All prints and a free coloring book are in the art shop on my website.',
    alt: 'Grid of four images: a watercolour vintage camera, a pigeon on an autumn train, a breakfast coloring book cover and an ink close-up.' },

  { th: 'cream', type: 'list', art: 'rolleicord/07.jpg', crop: [0, .25, 1, .35], ah: 360, two: false, kick: 'Print-at-home tips', h: 'How to print art <em>so it looks painted</em>',
    items: ['matte watercolour paper, not glossy', 'RGB file for a home printer', 'CMYK file for a print shop', 'turn on the best quality setting', 'let the ink dry before framing', 'a mat around A5 makes it look bigger'],
    path: S, ntype: 'Лайфхаки', season: Y, hol: NO, board: 'Watercolor & Art Supplies', ru: 'Советы: как распечатать арт дома (список)',
    title: 'How to Print Art at Home So It Looks Painted: Paper, RGB vs CMYK and Framing Tips',
    desc: 'Six small things that make a printed watercolour look like the real one: matte watercolour paper, the RGB file at home and CMYK in a print shop, best quality mode, drying time and a mat. My printable art comes in both RGB and CMYK. Hand-painted prints are in the art shop on my website.',
    alt: 'A watercolour painting of a vintage camera above a list of tips for printing art at home.' },

  { th: 'dark', type: 'duo', top: 310, ih: 760, kick: 'Original vs print file', h: 'On paper, <em>then on your wall</em>',
    imgs: [['rolleicord/01.jpg', [0, 0, 1, .95], 'the original'], ['rolleicord/print.jpg', null, 'the print file']],
    note: 'Painted by hand. Scanned. Ready to print.',
    path: S, ntype: KT, season: Y, hol: NO, board: 'Artist Studio & Aesthetic', ru: 'Оригинал и файл для печати (Rolleicord) — магазин',
    title: 'Original Watercolor vs Printable File: Hand-Painted Art Prints from a Real Artist',
    desc: 'On the left, my Rolleicord painting in the studio; on the right, the clean print file made from it. Not AI, not stock: each print in my shop starts as a real sheet of paper. All prints are in the art shop on my website.',
    alt: 'Side by side: a hand holding a watercolour camera painting in a studio, and the clean printable version of the same painting.' },
];

module.exports = { START: 121, TH, BOARDS, cards };
