// Данные карточек №141–150: 10 зимних пинов с артов, нарисованных 29.11.2026 (Drive «Pin New Images», IMG_6881–6907).
// Два арта: петушок-леденец на ночном небе в скетчбуке и «Полли красит снег» (голубь в шапке Санты и свитере белит дубовые листья, снеговик, ящик игрушек).
// Сезон у всех — Зима (Алина). Пошаговых «как нарисовать» нет (запрет 28.11). Палитры — цвета, снятые с фото (PIL), названия свои.
const { TH, BOARDS } = (() => { const d = require('./scf2611-data.js'); return { TH: d.TH, BOARDS: d.BOARDS }; })();
const W = 'Зима', NY = 'Новый год и Рождество', NO = 'Без привязки к празднику', LS = 'Лайфстайл художника';
const BIRD = '/art-portfolio/bird/', SK = '/art-portfolio/sketchbook/';
const BTAIL = 'More of Polly the pigeon, one painting for every big moment of the year, is in the gallery on my website.';
const STAIL = 'More pages from my sketchbook are in the gallery on my website.';

const POLLY = [['#CC3211', 'Santa Hat Red'], ['#698013', 'Ugly Sweater Green'], ['#6E5769', 'Fence at Dusk'], ['#C0662D', 'Stubborn Oak Leaf'], ['#FCB12B', 'Rubber Boot Yellow'], ['#2C8D90', 'Bauble Teal'], ['#BEB6C2', 'Lavender Sky'], ['#F5EFE3', 'Painted-On Snow']];
const ROOST = [['#702020', 'Candy Rooster Red'], ['#410E0D', 'Burnt Sugar'], ['#256C60', 'Night Teal'], ['#456B75', 'Winter Sky'], ['#8E95AB', 'Lilac Snowfall'], ['#DCC1B0', 'Sugar Stick']];

const cards = [
  { th: 'pine', type: 'stack', top: 290, w: 888, kick: 'New painting · ink & watercolour', h: 'Winter was late, <em>so Polly painted the snow</em>',
    imgs: [['s/w26-polly-snow.jpg', null, 'the whole backyard'], ['s/w26-detail-can.jpg', [0, .12, 1, .58], 'the can says SNOW']],
    path: BIRD, ntype: LS, season: W, hol: NY, board: 'Cozy Christmas Aesthetic', ru: 'Полли красит снег — новый арт целиком',
    title: 'Cozy Christmas Watercolor Illustration: Pigeon in a Santa Hat Painting the Snow by Hand',
    desc: 'A brand-new ink and watercolour painting: a pigeon in a Santa hat and a green Christmas sweater paints the orange oak leaves white from a can that says SNOW. All around: a snowman, a crate of baubles, string lights on bare trees and a radio on the fence. ' + BTAIL,
    alt: 'Watercolour illustration of a pigeon in a Santa hat and green sweater painting autumn oak leaves white in a backyard with a snowman, gift box and string lights.' },

  { th: 'cream', type: 'pal', art: 's/w26-polly-snow.jpg', ah: 560, kick: 'Palette from a painting', h: 'Christmas <em>before the snow</em>', cols: POLLY,
    path: '/palettes/', ntype: 'Палитры', season: W, hol: NY, board: 'Aesthetic Color Palettes', ru: 'Палитра «Christmas before the snow» (Полли красит снег), 8 цветов',
    title: 'Cozy Christmas Color Palette: Santa Red, Sweater Green, Rust Orange and Teal (8 HEX Codes)',
    desc: 'Eight colors taken from my watercolour of Polly painting the snow: Santa hat red, ugly sweater green, a dusky violet fence, rust oak leaves, rubber boot yellow, bauble teal, lavender sky and a creamy white. A warm, slightly autumn Christmas palette with HEX codes for cards, illustrations and holiday branding. More palettes from my paintings are on my website.',
    alt: 'Watercolour of a pigeon in a Santa hat in a backyard above eight color swatches with names and HEX codes.' },

  { th: 'night', type: 'full', art: 's/w26-rooster-desk.jpg', crop: [0, .2, 1, .75], kick: 'Sketchbook page', h: 'A sugar rooster <em>on a snowy night</em>',
    sub: 'Red candy, teal sky, white dots of snow. Painted today.',
    path: SK, ntype: LS, season: W, hol: NO, board: 'Sketchbook Spread Ideas', ru: 'Петушок-леденец в скетчбуке — разворот на столе',
    title: 'Watercolor Sketchbook Spread Idea: Rooster Lollipop Against a Snowy Night Sky',
    desc: 'A red rooster lollipop on a stick, painted across a sketchbook spread against a teal and indigo night sky with white dots of snow. Next to it: the paint box, a yellow water cup and the paper towel that got all the leftover colour. ' + STAIL,
    alt: 'Open sketchbook with a watercolour painting of a red rooster-shaped lollipop on a dark teal night sky with snow dots, next to a paint box and water cup.' },

  { th: 'dark', type: 'pal', art: 's/w26-rooster-page.jpg', crop: [0, .1, 1, .52], ah: 560, kick: 'Palette from a sketchbook', h: 'Candy <em>on a winter night</em>', cols: ROOST,
    path: '/palettes/', ntype: 'Палитры', season: W, hol: NO, board: 'Aesthetic Color Palettes', ru: 'Палитра «Candy on a winter night» (петушок-леденец), 6 цветов',
    title: 'Winter Night Color Palette: Candy Red, Dark Teal and Lilac Blue (6 HEX Codes from a Watercolor)',
    desc: 'Six colors from my sketchbook painting of a rooster lollipop: candy red, burnt sugar, night teal, winter sky blue, lilac snowfall and the pale sugar stick. A moody winter palette where one warm red glows against cold blues. More palettes from my paintings are on my website.',
    alt: 'Watercolour of a red rooster lollipop on a teal night sky above six color swatches with names and HEX codes.' },

  { th: 'paper', type: 'meme', art: 's/w26-polly-snow.jpg', crop: [.18, .06, .5, .66], fs: 60, top: 'Me, waiting for the first snow since October:', at: 300, ah: 840,
    sub: 'fine. I will paint it myself.',
    path: BIRD, ntype: 'Мемы', season: W, hol: NY, board: 'Relatable Artist Memes', ru: 'Мем: жду снег с октября — ладно, нарисую сама',
    title: 'Relatable Winter Meme for Artists: Waiting for Snow? Paint It Yourself (Watercolor Pigeon)',
    desc: 'For everyone who has been waiting for real snow since October: Polly the pigeon stopped waiting, put on a Santa hat and started painting the leaves white with a brush. A watercolour meme for artists who fix the weather the only way they can. ' + BTAIL,
    alt: 'Watercolour pigeon in a Santa hat and green sweater holding a brush with white paint and a can labelled SNOW.' },

  { th: 'clay', type: 'hero', art: 's/w26-rooster-desk2.jpg', ah: 760, top: 300, kick: 'Artist desk, real life', h: 'A watercolour desk, <em>exactly as it was</em>',
    cap: 'the paper towel is the second painting',
    path: SK, ntype: LS, season: W, hol: NO, board: 'Artist Studio & Aesthetic', ru: 'Стол художника: петушок, палитра, салфетка, ноутбук',
    title: 'Messy Watercolor Desk Aesthetic: Sketchbook, Paint Box and the Famous Paper Towel',
    desc: 'My desk right after a sketchbook painting: the rooster lollipop still drying, a metal paint box with half-empty pans, a yellow double water cup, a laptop and a paper towel that soaked up every colour of the evening. Not staged, just tidied a little. ' + STAIL,
    alt: 'Top-down photo of an artist desk with an open watercolour sketchbook, metal paint box, yellow water cup, paper towel with paint stains and a laptop.' },

  { th: 'sage', type: 'list', art: 's/w26-rooster-page.jpg', crop: [0, .12, 1, .36], ah: 360, two: 1, kick: 'Winter sketchbook prompts', h: '20 winter sweets <em>to paint</em>',
    items: ['Rooster lollipop', 'Gingerbread house', 'Candy cane', 'Cocoa + marshmallows', 'Mandarin peel spiral', 'Slice of stollen', 'Heart cookies', 'Marzipan pig', 'Roasted chestnuts', 'Sugared cranberries', 'Cinnamon roll', 'Cookie tin', 'Chocolate truffles', 'Snowball cookies', 'Honey cake', 'Popcorn garland', 'Toffee apple', 'Figs and nuts', 'Mulled wine mug', 'Sugar-dusted waffle'],
    path: '/prompts/', ntype: 'Лайфхаки', season: W, hol: NY, board: 'Drawing Prompts & Ideas', ru: 'Список: 20 зимних сладостей, которые можно нарисовать',
    title: '20 Winter Drawing Prompts: Christmas Sweets and Treats to Paint in Your Sketchbook',
    desc: 'Twenty cozy winter sweets to draw or paint this December, from a rooster lollipop and a gingerbread house to mandarin peel, marzipan pigs and a mug of cocoa. Pick one a day for your sketchbook or use the whole list for a holiday spread. Daily drawing prompts for every month are on my website.',
    alt: 'Watercolour rooster lollipop at the top and a numbered list of 20 winter sweets to draw.' },

  { th: 'wine', type: 'list', art: 's/w26-detail-radio.jpg', crop: [0, .04, 1, .58], ah: 400, two: 1, kick: 'Christmas illustration ideas', h: '16 cozy details <em>for a winter scene</em>',
    items: ['Lights on a bare tree', 'Old radio on a fence', 'Tiny house on a hill', 'Thermos and a cup', 'Crate of baubles', 'Gift on the grass', 'Bucket of white paint', 'Bauble on a branch', 'Lopsided snowman', 'Leaves that won\'t fall', 'Rubber boots', 'Ugly Christmas sweater', 'Winding path', 'Santa hat', 'Wooden fence', 'Paintbrush'],
    path: '/prompts/', ntype: 'Лайфхаки', season: W, hol: NY, board: 'Drawing Prompts & Ideas', ru: 'Список: 16 уютных деталей для зимней сцены (из арта Полли)',
    title: 'Cozy Christmas Illustration Ideas: 16 Little Details to Add to a Winter Backyard Scene',
    desc: 'Stuck on what to put in a holiday illustration? These sixteen details all live in my new watercolour of a winter backyard: string lights on a bare tree, an old radio on the fence, a thermos, a crate of baubles, a lopsided snowman and oak leaves that refuse to fall. Drawing prompts for every month are on my website.',
    alt: 'Close-up of a watercolour backyard with an old radio, string lights and orange oak leaves above a numbered list of 16 winter scene ideas.' },

  { th: 'blush', type: 'stack', top: 290, w: 740, kick: 'Same sheet, same desk', h: 'Pencil and ink <em>vs</em> watercolour',
    imgs: [['s/w26-sketch.jpg', [0, .05, 1, .9], 'before'], ['s/w26-polly-snow-paper.jpg', [0, .05, 1, .9], 'after']],
    path: BIRD, ntype: LS, season: W, hol: NY, board: 'Cozy Christmas Aesthetic', ru: 'До и после: тушь на листе и готовая акварель',
    title: 'Ink Drawing vs Finished Watercolor: Cozy Christmas Illustration Before and After',
    desc: 'The same sheet twice: first only pencil and ink lines on paper taped to the board, then the finished watercolour with a Santa hat, a green sweater, purple fence and orange leaves. Everything is painted by hand on paper, no digital colouring. ' + BTAIL,
    alt: 'Two photos of the same paper: a black ink line drawing of a pigeon in a backyard, and the same drawing finished in colourful watercolour.' },

  { th: 'night', type: 'quote', art: 's/w26-detail-can.jpg', crop: [0, .02, 1, .94], at: 440, ah: 820, fs: 74, kick: 'A note for December', q: 'If winter is late, paint your own snow.', who: 'Polly',
    path: BIRD, ntype: 'Мемы', season: W, hol: NY, board: 'Creative Motivation Quotes', ru: 'Цитата: «If winter is late, paint your own snow» + деталь с банкой SNOW',
    title: 'Cozy Winter Quote for Creatives: "If Winter Is Late, Paint Your Own Snow"',
    desc: 'A little December reminder for artists and everyone else: you do not have to wait for the perfect moment, you can paint it in. The picture is a detail of my new watercolour, a can of white paint labelled SNOW and a pigeon in yellow rubber boots. ' + BTAIL,
    alt: 'Watercolour detail of a pigeon in yellow boots and a green sweater holding a paint can labelled SNOW, with a quote above it.' },
];

module.exports = { START: 141, TH, BOARDS, cards };
