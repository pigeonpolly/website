// Пины №559–583 (новая база «🐸 ENG Media Contet for Social Media»): 25 палитр «behind the artist camera»
// в раскладке «Heels in the snow» (шаблон palside, тёмно-синий фон): фото слева, 6 полос с HEX справа.
// Фото — tools/pins/life2/ (20 с сайта + 5 drive-* с Диска «разное», 14.12.2026), палитры — python3 tools/pins/life_pal.py life2.
// Рендер: SET=19 node tools/pins/pins13.js → site/images/social/card-0559…0583.jpg; Notion — node tools/pins/pins19-notion.js > tools/pins/pins19-cards.json, затем scf_create.py.
const PAL = require('./life2/palettes.json');
// кирпич высоток на фото тёмный по пикселям — ставлю его вместо одного из серых, иначе палитра без «red towers»
PAL['drive-snow-street'] = ['#E8EBE9', '#BAC0CA', '#8E9095', '#7A4A3F', '#505052', '#0C0E12'];
// ключ фото, заголовок на пине, Pin Title, что на фото (desc/alt), сезон, позиция кадра, ru-название
const D = [
  ['drive-snow-street', 'Fresh snow, red towers', 'Fresh Snow and Red Brick Towers: Winter City Color Palette', 'a snowy street with bare trees, parked cars under snow and red brick towers', 'Зима', '38% 50%', 'Снег и красные высотки'],
  ['drive-kitten-tree', 'Kitten under the tree', 'Kitten Under the Christmas Tree: Cozy Color Palette', 'a ginger kitten peeking out of a leopard-print cat bed under a Christmas tree with red and silver baubles', 'Зима', '50% 50%', 'Котёнок под ёлкой'],
  ['drive-tree-window', 'Little tree by the window', 'Little Christmas Tree by the Window: Warm Holiday Color Palette', 'a small Christmas tree with colorful lights by a bright window, garlands and a cookie jar', 'Зима', '52% 50%', 'Ёлочка у окна'],
  ['drive-selfie-lights', 'Fairy lights mood', 'Fairy Lights Mood: Red and Pine Green Color Palette', 'the artist peeking through pine branches with red fairy lights', 'Зима', '50% 50%', 'Селфи в огоньках'],
  ['drive-cake', 'Cake with pigeon cookies', 'Homemade Cake With Pigeon Cookies: Soft Neutral Color Palette', 'a homemade layered cake topped with cream and little pigeon-shaped cookies', 'Круглый год', '48% 50%', 'Торт с печеньем-голубями'],
  ['frozen-pond', 'Frozen pond sketch', 'Frozen Pond: Muted Winter Color Palette', 'a sketchbook held up in front of a half-frozen river with dry grass', 'Зима', '50% 50%', 'Скетч у замёрзшего пруда'],
  ['pencilpark', 'Pencil in the park', 'Pencil Sketch in the Park: Early Spring Color Palette', 'a pencil sketch of a building held up in a sunny park with long shadows', 'Весна', '50% 50%', 'Карандаш в парке'],
  ['pleinair', 'Easel by the river', 'Easel by the River: Sand and Sky Blue Color Palette', 'a wooden plein-air easel on a sandy river bank under a deep blue sky', 'Весна', '50% 50%', 'Этюдник у реки'],
  ['bench-park', 'Bench studio', 'Park Bench Studio: Soft Spring Color Palette', 'a backpack, sketchbook and paints on a wooden park bench', 'Весна', '50% 50%', 'Мастерская на скамейке'],
  ['riga-construction', 'Sketching a building site', 'Sketching a Building Site: Sunny Blue and Sand Color Palette', 'an ink sketch held up in front of a sunny building site with sand piles and trees', 'Весна', '50% 50%', 'Скетч у стройки'],
  ['riga-sketchbook', 'Sunny street sketch', 'Sunny Street Sketch: Blue Sky Color Palette', 'an ink sketch of a street lamp held up on a sunny street with an old wooden pavilion', 'Лето', '50% 50%', 'Солнечный скетч улицы'],
  ['tree-palette', 'Palette in the garden', 'Watercolor Palette in the Garden: Green and Red Color Palette', 'a watercolor palette and a little tree sketch held in front of red begonias and green bushes', 'Лето', '50% 50%', 'Палитра в саду'],
  ['lake-inhand', 'Lake, painted and real', 'Lake Painted and Real: Summer Blue Color Palette', 'a small lake painting held up in front of the real lake on a summer evening', 'Лето', '50% 50%', 'Озеро на холсте и наяву'],
  ['selfie-easel', 'Fountain and easel', 'Painting by the Fountain: Warm Park Color Palette', 'the artist with an open paint box easel in a park by a fountain', 'Лето', '12% 50%', 'Селфи с этюдником у фонтана'],
  ['car-boat', 'Sketching from the car', 'Sketching From the Car: Grey Day Color Palette', 'a sketchbook with a boat drawing held up in a car, a real boat outside the window', 'Круглый год', '50% 50%', 'Скетч из машины'],
  ['windowsill', 'Windowsill studio', 'Windowsill Studio: Cool Grey City Color Palette', 'paints, brushes and a sketch on a windowsill facing old city facades', 'Круглый год', '50% 50%', 'Мастерская на подоконнике'],
  ['roofs', 'Rooftops on my lap', 'Rooftops on My Lap: Warm Taupe Color Palette', 'a long sketchbook with a rooftop drawing held over a cozy sofa', 'Круглый год', '50% 50%', 'Крыши на коленях'],
  ['tramstop', 'Tram stop, sketched at home', 'Tram Stop Sketched at Home: Beige and Grey Color Palette', 'a long sketchbook with a tram stop drawing held up in a beige room', 'Круглый год', '50% 50%', 'Трамвайная остановка дома'],
  ['shore', 'Blue sea, cozy room', 'Blue Sea Sketch in a Cozy Room: Sand Color Palette', 'a long sketchbook with a blue seaside drawing held up in a warm room', 'Круглый год', '50% 50%', 'Синее море в уютной комнате'],
  ['inkcups', 'Ink cups', 'Ink Cups Sketch: Warm Grey Color Palette', 'a little sketchbook with grey ink cups held up in a cozy room', 'Круглый год', '50% 50%', 'Чашки тушью'],
  ['tram-seat', 'Blue tram seat', 'Blue Tram Seat: Commute Sketch Color Palette', 'a pen sketch in a sketchbook on a tram, with a bright blue seat in front', 'Круглый год', '50% 50%', 'Синее сиденье трамвая'],
  ['tram-desk', 'Black coffee, grey tram', 'Black Coffee and a Grey Tram Sketch: Rust Color Palette', 'a big mug of black coffee next to a tram stop sketchbook on an orange table', 'Круглый год', '28% 50%', 'Чёрный кофе и серый трамвай'],
  ['croissant', 'Croissant and a sketch', 'Croissant and a Café Sketch: Warm Latte Color Palette', 'a croissant, a latte and an open sketchbook on a café table', 'Круглый год', '30% 50%', 'Круассан и скетч'],
  ['cat-titos', 'Sleepy studio cat', 'Sleepy Studio Cat: Ginger and Cream Color Palette', 'a ginger and white cat asleep on an open sketchbook', 'Круглый год', '55% 50%', 'Сонный кот на скетчбуке'],
  ['marker-tin', 'Festive marker tin', 'Festive Marker Tin: Cozy Teal and Gold Color Palette', 'a tin of markers with a festive sketch in hand, a teal blanket behind', 'Зима', '50% 50%', 'Жестянка маркеров'],
];
const TP = 'Topics: Color palettes, Color inspiration, Photo color palette, Art references, Color combinations';
module.exports = D.map(([k, t, title, what, season, pos, ru], i) => {
  const n = 559 + i, cols = PAL[k];
  if (!cols || cols.length !== 6) throw new Error('палитра ' + k);
  return {
    n, file: `card-0${n}.jpg`, tpl: 'palside', th: 'night', art: `life2/${k}.jpg`, pos, kick: 'behind the artist camera', t, fs: t.length > 22 ? 60 : 66, cols,
    foot: 'pigeonpolly.com', link: 'https://www.pigeonpolly.com/palettes/', type: 'Палитры', topics: TP, season, ru: `Палитра «${ru}», 6 цветов`,
    title: title + ' with HEX Codes',
    desc: `A 6-colour palette with HEX codes picked from my own photo: ${what}. Little moments like this end up in my sketchbook sooner or later. Save it for your next painting, illustration or design – more palettes on my website.`,
    alt: `Color palette with HEX codes ${cols.join(', ')} next to a photo of ${what}.`,
  };
});
