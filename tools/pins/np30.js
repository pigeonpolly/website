// «30 … things to draw» с артом из проекта сайта и ссылкой на страницу этого арта (Алина 2.01.2027, по успеху №477 «30 fairytale things»).
// Раскладка как popen (scf2612w.js): арт сверху уходит в тёмный фон, плашка, заголовок, 30 тем сеткой 5×6 + строка-приглашение на страницу арта.
// node tools/pins/np30.js [ID…] → site/images/social/np-0NNN.jpg + tools/pins/np30.json (загрузка: python3 tools/pins/new_pins.py tools/pins/np30.json)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const START = 839, CAMP = 'np30';
const GT = { ink: ['#1E2638', '#2A3449', '#9FB4D9'], brown: ['#2B1F1C', '#3A2B26', '#E6B04A'], plum: ['#2A1A2C', '#3A2840', '#F2A7C3'], teal: ['#14302F', '#1F4240', '#F2C14E'], wine: ['#2E1719', '#43242A', '#F0A35E'] };
const P = [
  { img: 'polly-2027/art.jpg', pos: '50% 38%', th: 'plum', page: '/polly-2027/', kick: 'COSY NIGHTS IN · 30 IDEAS', h: ['30 ', 'cosy', ' things to draw with friends'],
    hint: 'this painting, from pencil to paint → pigeonpolly.com/polly-2027',
    items: ['a blanket fort', 'fairy lights', 'a pile of pillows', 'a board game', 'two mugs of cocoa', 'a friend asleep', 'a plate of cake', 'a sparkler', 'a cat on a lap', 'a wishes list', 'paper crowns', 'a laptop movie', 'fuzzy socks', 'a teapot', 'a bowl of snacks', 'a photo strip', 'a fluffy duvet', 'a birthday card', 'a guitar', 'a candle jar', 'a cheese plate', 'a sleeping dog', 'a silly hat', 'a pizza box', 'a sleepy smile', 'a window at night', 'a group hug', 'a shared scarf', 'a music speaker', 'a goodnight wave'],
    ru: 'Список 30: уютный вечер с друзьями (Полли 2027)', title: '30 Cosy Things to Draw with Friends: Cute Drawing Ideas for Nights In',
    desc: 'Thirty cosy drawing ideas for a night in with friends: a blanket fort, fairy lights, two mugs of cocoa, a cat on a lap. The painting at the top is my watercolour "Polly meets 2027" – Polly and her friends in bed with snacks. On my website you can see it step by step, from the first pencil lines to the last layer of paint.',
    alt: 'Watercolour of Polly the pigeon and friends in bed with snacks, above a grid of 30 cosy drawing ideas' },
  { img: 'polly-2027/art.jpg', pos: '50% 85%', th: 'wine', page: '/polly-2027/', kick: 'SNACK TIME · 30 IDEAS', h: ['30 ', 'tasty', ' little things to draw'],
    hint: 'every snack in this painting has a story → pigeonpolly.com/polly-2027',
    items: ['a slice of cake', 'a cheese board', 'a bowl of olives', 'a croissant', 'a tangerine', 'a jam jar', 'a cup of tea', 'a donut', 'a pretzel', 'sushi rolls', 'a cookie tin', 'a lemon slice', 'a pancake stack', 'a cherry', 'a sandwich', 'popcorn', 'a teacup and saucer', 'a honey pot', 'a muffin', 'a cracker', 'strawberries', 'a milk carton', 'a baguette', 'a bowl of soup', 'a grape bunch', 'a pie slice', 'a lollipop', 'a fork and knife', 'crumbs on a plate', 'an empty plate'],
    ru: 'Список 30: вкусные мелочи (Полли 2027, стол)', title: '30 Tasty Little Things to Draw: Cute Food Drawing Ideas for Your Sketchbook',
    desc: 'Thirty small food drawing ideas for your sketchbook: a slice of cake, a cheese board, a jam jar, a pancake stack. The snacks at the top come from my watercolour "Polly meets 2027". On my website you can find the hidden references in this painting and see how it was made, step by step.',
    alt: 'Detail of a watercolour table full of snacks and cake, above a grid of 30 food drawing ideas' },
  { img: 'calendar-2027/11.jpg', pos: '50% 18%', size: '120% auto', th: 'brown', page: '/calendar-2027/', kick: 'WHIMSICAL TOWN · 30 IDEAS', h: ['30 ', 'whimsical', ' houses to draw'],
    hint: 'a whole town, step by step → pigeonpolly.com/calendar-2027',
    items: ['a crooked chimney', 'a round attic window', 'a house on stilts', 'a roof with snow', 'a tiny balcony', 'a house in a tree', 'a lighthouse home', 'a teapot house', 'a boot house', 'a leaning tower', 'a door with a bell', 'a house on a hill', 'a bakery corner', 'a house with ivy', 'a houseboat', 'a moss roof', 'a shoe-shop window', 'a house for birds', 'a spiral staircase', 'a bridge house', 'a blue shutter', 'a weather vane', 'a house of books', 'a clock tower', 'a cottage garden', 'a skinny townhouse', 'a lantern by a door', 'a cellar door', 'a rooftop garden', 'a house that smiles'],
    ru: 'Список 30: сказочные дома (город коз)', title: '30 Whimsical Houses to Draw: Cute Storybook Town Drawing Ideas',
    desc: 'Thirty whimsical house drawing ideas for a storybook town: a crooked chimney, a round attic window, a teapot house, a house on stilts. The painting at the top is my watercolour town where goats look out of every window. On my website you can see the whole painting and how it grew from pencil to colour.',
    alt: 'Watercolour of crooked snowy houses with goats in the windows, above a grid of 30 whimsical house drawing ideas' },
  { img: 'calendar-2027/11.jpg', pos: '50% 62%', size: '120% auto', th: 'teal', page: '/calendar-2027/', kick: 'WHO LIVES THERE? · 30 IDEAS', h: ['30 ', 'window', ' scenes to draw'],
    hint: 'find every goat in this painting → pigeonpolly.com/calendar-2027',
    items: ['a cat on a sill', 'someone reading', 'a plant jungle', 'a goat with tea', 'a birthday party', 'laundry drying', 'a fish tank', 'a piano player', 'a baker at work', 'a sleepy owl', 'a kid waving', 'a painter', 'a dog waiting', 'a candle glow', 'a telescope', 'someone cooking', 'a tailor sewing', 'a dancing couple', 'a parrot cage', 'a snow globe', 'a knitting granny', 'a cuckoo clock', 'a puppet show', 'a radio', 'a flower box', 'a fishbowl cat', 'rain on glass', 'a lamp at night', 'a hidden letter', 'an empty chair'],
    ru: 'Список 30: что в окнах (город коз)', title: '30 Window Scenes to Draw: Who Lives Behind the Window? Drawing Ideas',
    desc: 'Thirty window scene drawing ideas: a cat on a sill, a baker at work, a knitting granny, rain on glass. Draw a house and imagine who lives behind each window. In my watercolour town at the top, goats live in every window. On my website you can see the whole painting and how it was made.',
    alt: 'Watercolour town with goats in lit windows, above a grid of 30 window scene drawing ideas' },
  { img: 'autumn-leaves/print.jpg', pos: '50% 45%', th: 'ink', page: '/autumn-leaves/', kick: 'WINDOW SEAT · 30 IDEAS', h: ['30 ', 'train journey', ' things to draw'],
    hint: 'this painting step by step → pigeonpolly.com/autumn-leaves',
    items: ['a ticket', 'a window seat', 'trees rushing by', 'a cup of tea', 'a slice of cake', 'a suitcase', 'a sleeping traveller', 'a station clock', 'a map on a table', 'a conductor', 'a lunch box', 'a rainy window', 'a backpack', 'a book and glasses', 'a luggage rack', 'a tunnel', 'a station cat', 'fields and cows', 'a platform bench', 'a steaming kettle', 'headphones', 'a postcard', 'a hat on a hook', 'a bridge over water', 'a snack trolley', 'a small radio', 'string lights', 'a window reflection', 'the last station', 'a wave goodbye'],
    ru: 'Список 30: путешествие на поезде (Autumn leaves)', title: '30 Train Journey Things to Draw: Cosy Travel Drawing Ideas for Your Sketchbook',
    desc: 'Thirty cosy travel drawing ideas for a train journey: a window seat, trees rushing by, a cup of tea, a sleeping traveller. The painting at the top is my watercolour of Polly on a train with tea and cake. On my website you can see it step by step, from the pencil drawing to the last colours.',
    alt: 'Watercolour of Polly the pigeon on a train with tea and cake, above a grid of 30 train journey drawing ideas' },
  { img: 'rolleicord/print.jpg', pos: '50% 48%', th: 'brown', page: '/rolleicord/', kick: 'VINTAGE FINDS · 30 IDEAS', h: ['30 ', 'vintage', ' things to draw'],
    hint: 'the camera, the painting and its colours → pigeonpolly.com/rolleicord',
    items: ['an old camera', 'a rotary phone', 'a typewriter', 'a pocket watch', 'a record player', 'a film roll', 'an oil lamp', 'a tin toy robot', 'a fountain pen', 'a suitcase', 'a radio', 'a teapot', 'old glasses', 'a sewing machine', 'a key ring', 'a music box', 'a bicycle bell', 'a postcard', 'a candle holder', 'a jewellery box', 'a coffee grinder', 'a film projector', 'an hourglass', 'a kettle', 'a compass', 'a doorknob', 'a leather bag', 'an old book', 'a brass key', 'a photo frame'],
    ru: 'Список 30: винтажные вещи (Rolleicord)', title: '30 Vintage Things to Draw: Old Objects Drawing Ideas for Your Sketchbook',
    desc: 'Thirty vintage object drawing ideas: an old camera, a rotary phone, a typewriter, a pocket watch, a record player. The painting at the top is my watercolour of a real Rolleicord camera with ink and orange splashes. On my website you can see the original camera, the painting step by step and its colours.',
    alt: 'Watercolour and ink painting of a vintage Rolleicord camera with orange splashes, above a grid of 30 vintage drawing ideas' },
  { img: 'world-breakfasts/01.jpg', pos: '50% 50%', th: 'teal', page: '/world-breakfasts/', kick: 'GOOD MORNING · 30 IDEAS', h: ['30 ', 'breakfast', ' things to draw'],
    hint: 'this painting step by step → pigeonpolly.com/world-breakfasts',
    items: ['a boiled egg', 'a bowl of porridge', 'a croissant', 'a teapot', 'pancakes', 'a jam jar', 'a coffee cup', 'toast with butter', 'a whisk', 'a milk jug', 'a fruit bowl', 'a frying pan', 'a honey spoon', 'a cereal box', 'a kettle', 'a bagel', 'an egg cup', 'a waffle', 'a moka pot', 'a bread basket', 'a yogurt jar', 'a banana', 'a sugar bowl', 'a breakfast tray', 'an orange juice', 'a cheese slice', 'a spoon rack', 'a tea towel', 'a muesli jar', 'a sleepy face'],
    ru: 'Список 30: завтрак (World Breakfasts)', title: '30 Breakfast Things to Draw: Cute Kitchen Drawing Ideas for Your Sketchbook',
    desc: 'Thirty breakfast drawing ideas for your sketchbook: a boiled egg, a bowl of porridge, a teapot, pancakes, a moka pot. The painting at the top is my watercolour "Break-fast" with kitchen tools and a bowl of porridge. On my website you can see how it was made, step by step.',
    alt: 'Hand holding a watercolour of kitchen utensils and a bowl of porridge lettered Break-fast, above a grid of 30 breakfast drawing ideas' },
  { img: 'sketchbook/sketchbook-17.jpg', pos: '50% 50%', th: 'ink', page: '/persimmon/', kick: 'FRUIT BOWL · 30 IDEAS', h: ['30 ', 'fruit', ' things to draw'],
    hint: 'the story of this persimmon painting → pigeonpolly.com/persimmon',
    items: ['a persimmon', 'a cut lemon', 'a pear', 'a fig cut open', 'cherries', 'a pomegranate', 'a bunch of grapes', 'a peach', 'a plum', 'a kiwi slice', 'a banana peel', 'a melon slice', 'an apple core', 'an orange peel spiral', 'raspberries', 'a mango', 'a fruit bowl', 'a strawberry', 'a lime', 'a quince', 'blueberries', 'a fruit on a branch', 'a market crate', 'a fruit in a paper bag', 'a jam jar', 'a pineapple', 'a coconut', 'an apricot', 'a fruit shadow', 'a bitten apple'],
    ru: 'Список 30: фрукты (хурма)', title: '30 Fruit Things to Draw: Easy Fruit Drawing Ideas for Your Sketchbook',
    desc: 'Thirty easy fruit drawing ideas for your sketchbook: a persimmon, a cut lemon, a fig cut open, a pomegranate, an orange peel spiral. The painting at the top is my watercolour of orange persimmons on turquoise. On my website you can read the story of this persimmon painting and see its colours.',
    alt: 'Watercolour of orange persimmons on a turquoise background in a sketchbook, above a grid of 30 fruit drawing ideas' },
];
const T = (p, n) => {
  const [bg, card, acc] = GT[p.th], top = 660, ch = Math.floor((1390 - top - 20 - 5 * 10) / 6);
  const url = `file://${path.join(ROOT, 'site/images', p.img)}`;
  return `<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1000px;height:1500px;overflow:hidden}body{position:relative;background:${bg};color:#F6ECDF;font-family:Karla}
.tp{position:absolute;left:0;right:0;top:0;height:500px;background:url('${url}') ${p.pos}/${p.size || 'cover'} no-repeat}.tp:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,${bg}00 45%,${bg})}
.hd{position:absolute;left:56px;right:56px;top:420px}.pill{display:inline-block;background:#F6ECDF;color:${bg};font:700 22px Karla;letter-spacing:.24em;padding:12px 24px;border-radius:30px}
h1{font:600 ${p.h.join('').length > 34 ? 60 : 68}px/1.02 Fraunces;letter-spacing:-.02em;margin-top:16px}h1 i{font-style:italic;font-weight:400;color:${acc}}
.gr{position:absolute;left:44px;right:44px;top:${top}px;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:${ch}px;gap:10px}
.gr div{background:${card};border-radius:10px;padding:8px 11px;overflow:hidden}.gr b{display:block;font:italic 400 25px/1 Fraunces;color:${acc}}.gr span{display:block;font:500 21px/1.12 Karla;margin-top:5px}
.ft{position:absolute;left:44px;right:44px;bottom:26px;height:70px;display:flex;align-items:center;gap:14px}.ft p{font:italic 400 27px Fraunces;color:${acc}}.ft img{margin-left:auto;width:70px;height:70px}</style>
<div class="tp"></div><div class="hd"><span class="pill">${esc(p.kick)}</span><h1>${esc(p.h[0])}<i>${esc(p.h[1])}</i>${esc(p.h[2])}</h1></div>
<div class="gr">${p.items.map((q, i) => `<div><b>${i + 1}</b><span>${esc(q)}</span></div>`).join('')}</div>
<div class="ft"><p>${esc(p.hint)}</p><img src="file://${ROOT}/site/images/logo/v3/pigeon-polly-white-only-transparent-4000.png"></div>`;
};
P.forEach((p, i) => { if (p.items.length !== 30) throw new Error(`${START + i}: ${p.items.length} тем`); if (p.title.length > 100) throw new Error(`${START + i}: заголовок`); });
(async () => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 1000, height: 1500 } }), only = process.argv.slice(2).map(Number);
  const tmp = path.join(ROOT, 'site/images/social/_np30.html');
  const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&display=swap">';
  for (const [i, p] of P.entries()) {
    const n = START + i; if (only.length && !only.includes(n)) continue;
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}</head><body>${T(p, n)}</body></html>`);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
    const ov = await page.evaluate(() => [...document.querySelectorAll('.gr div')].filter(e => e.scrollHeight > e.clientHeight + 2).length);
    if (ov) console.log('⚠', n, 'текст не влез в', ov);
    await page.screenshot({ path: path.join(ROOT, `site/images/social/np-0${n}.jpg`), type: 'jpeg', quality: 86 });
  }
  fs.unlinkSync(tmp); await b.close();
  const link = (p, n) => `https://www.pigeonpolly.com${p.page}?utm_source=pinterest&utm_medium=social&utm_campaign=${CAMP}&utm_content=np-${n}`;
  fs.writeFileSync(path.join(__dirname, 'np30.json'), JSON.stringify({ board: 'Drawing Prompts', link: '', pins: P.map((p, i) => [`social/np-0${START + i}.jpg`, p.ru, p.title, p.desc, p.alt, 'Круглый год', link(p, START + i)]) }, null, 1));
})();
