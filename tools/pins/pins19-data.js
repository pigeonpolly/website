// Пины №559–583 (новая база «🐸 ENG Media Contet for Social Media»): 25 палитр из работ Алины
// в раскладке «Heels in the snow» (шаблон palside, тёмно-синий фон): арт слева, 6 полос с HEX справа.
// 14.12.2026 переделано: сначала были фото жизни (торт, зимняя улица) — Алина: «Я же художник», нужны её работы.
// Арты — tools/pins/art19/ (копии с сайта), палитры — python3 tools/pins/life_pal.py art19.
// Рендер: SET=19 node tools/pins/pins13.js → site/images/social/card-0559…0583.jpg; Notion — node tools/pins/pins19-notion.js > tools/pins/pins19-cards.json, затем scf_refresh.py.
const PAL = require('./art19/palettes.json');
// ключ арта, заголовок на пине, Pin Title, что нарисовано (desc/alt), сезон, позиция кадра, ru-название, праздник
const D = [
  ['camera', 'Old camera, rusty splash', 'Vintage Film Camera Watercolor: Rust and Grey Color Palette', 'my watercolor and ink painting of an old twin-lens film camera with rusty orange splashes', 'Круглый год', '50% 50%', 'Старая плёночная камера'],
  ['geranium', 'Geranium on the sill', 'Red Geranium Watercolor: Warm Pink and Plum Color Palette', 'my watercolor of red geraniums in a clay pot on a deep purple background', 'Лето', '50% 50%', 'Герань в горшке'],
  ['grinder', 'Grandma’s coffee grinder', 'Coffee Grinder Sketch: Warm Brown Color Palette', 'my ink and watercolor sketch of an old wooden coffee grinder', 'Круглый год', '50% 50%', 'Бабушкина кофемолка'],
  ['coffeepot', 'Coffee pot glow', 'Glass Coffee Pot Watercolor: Caramel and Smoke Color Palette', 'my watercolor of a glass coffee pot next to my open paint box', 'Круглый год', '30% 50%', 'Кофейник'],
  ['teacup', 'Seashell teacup', 'Seashell Teacup Painting: Rust and Sage Color Palette', 'my painting of a seashell-shaped teacup with dark tea on a misty background', 'Круглый год', '50% 50%', 'Чашка-ракушка'],
  ['moka', 'Moka pot morning', 'Moka Pot Sketch: Plum and Cream Color Palette', 'my sketchbook page with a moka pot and a red polka-dot cup', 'Круглый год', '50% 50%', 'Мока и чашка в горошек'],
  ['hydrangea', 'Hydrangea in bloom', 'Hydrangea Watercolor: Coral and Ochre Color Palette', 'my loose watercolor of a hydrangea branch with coral blossoms on a long sketchbook page', 'Лето', '50% 50%', 'Гортензия'],
  ['vine', 'Little vine in a bottle', 'Plant in a Bottle Sketch: Soft Neutral Color Palette', 'my ink and watercolor sketch of a little vine growing out of bottles, next to my travel palette', 'Весна', '62% 50%', 'Росток в бутылке'],
  ['laundry', 'Laundromat colors', 'Laundromat Sketchbook Spread: Teal and Peach Color Palette', 'my sketchbook spread of washing machines with bottles of detergent on top', 'Круглый год', '50% 50%', 'Прачечная'],
  ['tubes', 'Paint tube dance', 'Paint Tubes and Brushes Illustration: Navy Ink Color Palette', 'my ink and watercolor drawing of paint tubes and brushes bundled together over a blue splash', 'Круглый год', '45% 50%', 'Танец тюбиков'],
  ['ducks', 'Two rubber ducks', 'Rubber Ducks Watercolor: Sunny Yellow and Blue Color Palette', 'my watercolor of two yellow rubber ducks floating on blue water', 'Лето', '45% 50%', 'Две резиновые уточки'],
  ['redhair', 'Red hair, leather jacket', 'Red Hair and Leather Jacket Watercolor: Coral and Grey Color Palette', 'my watercolor of a red-haired woman in a grey leather jacket seen from behind', 'Круглый год', '50% 50%', 'Рыжая в косухе'],
  ['merida', 'Street corner sketch', 'Urban Sketch of a Street Corner: Terracotta Color Palette', 'my urban sketch of a terracotta wall with a man resting on the pavement and green leaves above', 'Лето', '50% 50%', 'Угол улицы'],
  ['yawn', 'The big yawn', 'The Big Yawn Painting: Lilac and Apricot Color Palette', 'my painting of a woman in a cozy coat yawning on a purple background', 'Круглый год', '42% 50%', 'Большой зевок'],
  ['tram-man', 'Tram passenger', 'Tram Passenger Sketch: Warm Sand Color Palette', 'my ink and watercolor sketch of a man in a winter hat on a tram', 'Зима', '50% 50%', 'Пассажир трамвая'],
  ['delivery', 'Balloon delivery snail', 'Snail Delivery With Balloons: Sky Blue and Cocoa Color Palette', 'my illustration of Mr. Chew the snail flying a parcel on purple balloons across a blue sky', 'Круглый год', '45% 50%', 'Улитка-доставщик на шарах'],
  ['polly-ny', 'New Year in bed', 'Pigeon Celebrating New Year in Bed: Mustard and Plum Color Palette', 'my illustration of Pigeon Polly celebrating New Year in bed with a laptop and a slice of cake', 'Зима', '22% 50%', 'Полли встречает Новый год в кровати', 'Новый год и Рождество'],
  ['rooster', 'Rooster lollipop', 'Rooster Lollipop Watercolor: Teal and Berry Color Palette', 'my sketchbook watercolor of a red rooster lollipop on a stick on a teal background', 'Зима', '50% 50%', 'Петушок на палочке'],
  ['mixer', 'Concrete mixer', 'Concrete Mixer Urban Sketch: Stone and Brick Color Palette', 'my sketchbook watercolor of a concrete mixer on a street, painted on location', 'Круглый год', '50% 50%', 'Бетономешалка'],
  ['pumpkin-lady', 'Pumpkin lady portrait', 'Pumpkin Lady Portrait: Orange and Teal Halloween Color Palette', 'my watercolor portrait of a lady with a carved pumpkin head in a gold oval frame', 'Осень', '50% 50%', 'Дама с головой-тыквой', 'Хеллоуин'],
  ['gardening', 'Snail’s garden shed', 'Snail Garden Illustration: Terracotta and Moss Color Palette', 'my illustration of Mr. Chew the snail among garden pots, cacti and tools', 'Весна', '50% 50%', 'Улитка в саду'],
  ['hiding', 'Polly at the mirror', 'Pigeon at the Mirror Illustration: Coral and Midnight Color Palette', 'my illustration of Pigeon Polly in a pink coat looking into a mirror by torchlight', 'Круглый год', '72% 50%', 'Полли у зеркала'],
  ['garland', 'Tangled in the garland', 'Pigeon Tangled in Christmas Lights: Mustard and Slate Color Palette', 'my illustration of Pigeon Polly tangled in Christmas lights with a paintbrush', 'Зима', '50% 50%', 'Полли в гирлянде', 'Новый год и Рождество'],
  ['santa', 'Polly in a Santa hat', 'Pigeon in a Santa Hat Painting: Cozy Berry Color Palette', 'my painting of Pigeon Polly in a Santa hat having breakfast in bed', 'Зима', '28% 50%', 'Полли в колпаке Санты', 'Новый год и Рождество'],
  ['ny-window', 'New Year by the window', 'New Year Window Painting: Warm Night Color Palette', 'my painting of a cozy windowsill with a Christmas tree, a steaming cup and a winter sunset outside', 'Зима', '25% 50%', 'Новогоднее окно', 'Новый год и Рождество'],
];
const TP = 'Topics: Color palettes, Color inspiration, Photo color palette, Art references, Color combinations';
module.exports = D.map(([k, t, title, what, season, pos, ru, hol], i) => {
  const n = 559 + i, cols = PAL[k];
  if (!cols || cols.length !== 6) throw new Error('палитра ' + k);
  return {
    n, file: `card-0${n}.jpg`, tpl: 'palside', th: 'night', art: `art19/${k}.jpg`, pos, kick: 'colors from my art', t, fs: t.length > 22 ? 60 : 66, cols,
    foot: 'pigeonpolly.com', link: 'https://www.pigeonpolly.com/palettes/', type: 'Палитры', topics: TP, season, hol: hol || 'Без привязки к празднику', ru: `Палитра «${ru}», 6 цветов`,
    title: title + ' with HEX Codes',
    desc: `A 6-colour palette with HEX codes picked from ${what}. Save it for your next painting, illustration or design – more palettes on my website.`,
    alt: `Color palette with HEX codes ${cols.join(', ')} next to ${what.replace(/^my /, 'a ')} by Pigeon Polly.`,
  };
});
