// Кабинет зельевара (docs/brew.md): пиксельные иконки 16×16 всех ингредиентов (те же id и порядок, что SEASON_ING в worker/index.js
// и PPPotion в potion-names.js), нарисованы на PPPix — объём со светом сверху слева, селективный контур. Без эмодзи.
// PPBrewIcons.icon(id, scale) → canvas (16·scale), .name(id) — название на языке страницы, .ids, .season(id), .sweet(id)
(function () {
  const X = window.PPPix; if (!X) return;
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  // [id, en, ru, lv] по сезонам; последние 6 в каждом сезоне — сладкие
  const SEASONS = {
    autumn: [['amanita', 'Fly agaric', 'Мухомор', 'Mušmire'], ['pumpkin', 'Pumpkin', 'Тыква', 'Ķirbis'], ['web', 'Spider web', 'Паутинка', 'Zirnekļtīkls'], ['bat', 'Bat wing', 'Крыло летучей мыши', 'Sikspārņa spārns'],
      ['eye', 'Newt eye', 'Глаз тритона', 'Tritona acs'], ['mandrake', 'Mandrake root', 'Корень мандрагоры', 'Mandragoras sakne'], ['moon', 'Moon dust', 'Лунная пыль', 'Mēness putekļi'], ['feather', 'Owl feather', 'Совиное перо', 'Pūces spalva'],
      ['bone', 'Old bone', 'Старая косточка', 'Vecs kauliņš'], ['candle', 'Candle stub', 'Огарок свечи', 'Sveces galiņš'], ['garlic', 'Garlic', 'Чеснок', 'Ķiploks'], ['pepper', 'Dragon pepper', 'Драконий перчик', 'Pūķa pipars'],
      ['frog', 'Frog spawn', 'Лягушачья икра', 'Vardes kurkuļi'], ['clover', 'Four-leaf clover', 'Четырёхлистный клевер', 'Četrlapu āboliņš'], ['star', 'Star dust', 'Звёздная пыль', 'Zvaigžņu putekļi'],
      ['apple', 'Candy apple', 'Яблоко в карамели', 'Karameles ābols'], ['candy', 'Sweetie', 'Конфета', 'Konfekte'], ['choco', 'Chocolate', 'Шоколадка', 'Šokolāde'], ['milk', 'Warm milk', 'Тёплое молоко', 'Silts piens'],
      ['honey', 'Honey', 'Мёд', 'Medus'], ['cookie', 'Grandma’s cookie', 'Бабушкино печенье', 'Vecmāmiņas cepums']],
    winter: [['snow', 'Snowflake', 'Снежинка', 'Sniegpārsliņa'], ['icicle', 'Icicle', 'Сосулька', 'Lāsteka'], ['pine', 'Fir twig', 'Еловая веточка', 'Egles zariņš'], ['mitten', 'Lost mitten', 'Потерянная варежка', 'Pazaudēts dūrainis'],
      ['bell', 'Sleigh bell', 'Бубенчик', 'Kamanu zvaniņš'], ['scarf', 'Scarf thread', 'Ниточка от шарфа', 'Šalles diegs'], ['snowman', 'Snowman’s nose', 'Нос снеговика', 'Sniegavīra deguns'], ['tea', 'Herbal tea', 'Травяной чай', 'Zāļu tēja'],
      ['salt', 'Pinch of salt', 'Щепотка соли', 'Šķipsna sāls'], ['log', 'Fireplace log', 'Полено из камина', 'Kamīna pagale'], ['tree', 'Tree needle', 'Ёлочная иголка', 'Eglītes skuja'], ['ribbon', 'Gift ribbon', 'Ленточка от подарка', 'Dāvanas lente'],
      ['deer', 'Reindeer horn', 'Олений рожок', 'Ziemeļbrieža rags'], ['owlw', 'Owl down', 'Совиный пух', 'Pūces pūkas'], ['comet', 'Comet tail', 'Хвост кометы', 'Komētas aste'],
      ['tangerine', 'Tangerine', 'Мандарин', 'Mandarīns'], ['cupcake', 'Cupcake', 'Кекс', 'Kēksiņš'], ['hotcoco', 'Cocoa with marshmallows', 'Какао с зефирками', 'Kakao ar zefīriem'], ['lolly', 'Lollipop', 'Леденец', 'Konfekte uz kociņa'],
      ['pie', 'Warm pie', 'Тёплый пирог', 'Silts pīrāgs'], ['cake', 'Holiday cake', 'Праздничный торт', 'Svētku torte']],
    spring: [['tulip', 'Tulip', 'Тюльпан', 'Tulpe'], ['daisy', 'Daisy', 'Ромашка', 'Margrietiņa'], ['sakura', 'Cherry petal', 'Лепесток сакуры', 'Sakuras ziedlapiņa'], ['sprout', 'Sprout', 'Росток', 'Asns'],
      ['butterfly', 'Butterfly dust', 'Пыльца бабочки', 'Tauriņa putekšņi'], ['ladybug', 'Ladybird spot', 'Пятнышко божьей коровки', 'Mārītes punktiņš'], ['rainbow', 'Piece of rainbow', 'Кусочек радуги', 'Varavīksnes gabaliņš'],
      ['drop', 'Raindrop', 'Капля дождя', 'Lietus lāse'], ['bee', 'Bee buzz', 'Пчелиное жужжание', 'Bites dūkoņa'], ['snail', 'Snail trail', 'Улиточья дорожка', 'Gliemeža taka'], ['egg', 'Painted egg', 'Крашеное яйцо', 'Krāsota ola'],
      ['nest', 'Nest twig', 'Веточка из гнезда', 'Ligzdas zariņš'], ['worm', 'Polite worm', 'Вежливый червячок', 'Pieklājīgs tārpiņš'], ['kite', 'Kite string', 'Нитка воздушного змея', 'Pūķa aukla'], ['cloud', 'Little cloud', 'Облачко', 'Mākonītis'],
      ['strawberry', 'Strawberry', 'Клубника', 'Zemene'], ['cherry', 'Cherries', 'Вишенки', 'Ķirši'], ['pancake', 'Pancakes', 'Блинчики', 'Pankūkas'], ['waffle', 'Waffle', 'Вафля', 'Vafele'],
      ['pudding', 'Pudding', 'Пудинг', 'Pudiņš'], ['croissant', 'Croissant', 'Круассан', 'Kruasāns']],
    summer: [['sun', 'Sunbeam', 'Солнечный зайчик', 'Saules zaķītis'], ['shell', 'Seashell', 'Ракушка', 'Gliemežvāks'], ['wave', 'Sea foam', 'Морская пена', 'Jūras putas'], ['crab', 'Crab claw', 'Клешня краба', 'Krabja spīle'],
      ['palm', 'Palm leaf', 'Пальмовый лист', 'Palmas lapa'], ['cactus', 'Cactus spine', 'Колючка кактуса', 'Kaktusa ērkšķis'], ['sunflower', 'Sunflower seed', 'Семечко подсолнуха', 'Saulgriezes sēkla'], ['fish', 'Fish scale', 'Рыбья чешуйка', 'Zivs zvīņa'],
      ['coral', 'Coral', 'Коралл', 'Korallis'], ['sand', 'Hourglass sand', 'Песок из часов', 'Smilšu pulksteņa smiltis'], ['compass', 'Compass needle', 'Стрелка компаса', 'Kompasa adata'], ['strawhat', 'Straw hat', 'Соломенная шляпка', 'Salmu cepure'],
      ['shades', 'Sunglasses', 'Тёмные очки', 'Saulesbrilles'], ['spark', 'Campfire spark', 'Искра костра', 'Ugunskura dzirkstele'], ['dolphin', 'Dolphin whistle', 'Свист дельфина', 'Delfīna svilpiens'],
      ['watermelon', 'Watermelon', 'Арбуз', 'Arbūzs'], ['icecream', 'Ice cream', 'Мороженое', 'Saldējums'], ['peach', 'Peach', 'Персик', 'Persiks'], ['lemonade', 'Lemonade', 'Лимонад', 'Limonāde'],
      ['sherbet', 'Sherbet', 'Шербет', 'Šerbets'], ['pineapple', 'Pineapple', 'Ананас', 'Ananass']],
  };
  const INFO = {};
  for (const [s, list] of Object.entries(SEASONS)) list.forEach((r, i) => { INFO[r[0]] = { id: r[0], n: [r[1], r[2], r[3]], s, sweet: i >= 15 }; });

  // ---------- рисование ----------
  const W = '#FFFFFF';
  function draw(id) {
    const g = X.grid(16, 16);
    const B = (cx, cy, rx, ry, c, cut) => { const r = X.ramp(c); g.blob(cx, cy, rx, ry, (t, u, v, x, y) => (cut && !cut(u, v, x, y)) ? null : g.tone(r, t, x, y)); };
    const F = (x, y, w, h, c) => g.rect(x, y, w, h, c), P = (x, y, c) => g.put(x, y, c), Ln = (a, b, c, d, col) => g.line(a, b, c, d, col);
    const S = (rows, x, y, pal) => g.stamp(rows, x, y, pal);
    // прямоугольник с объёмом: светлый верх/лево, тёмный низ/право
    const Box = (x, y, w, h, c) => { const r = X.ramp(c); F(x, y, w, h, r.base); F(x, y, w, 1, r.li); F(x, y, 1, h, r.li); F(x, y + h - 1, w, 1, r.sh); F(x + w - 1, y, 1, h, r.sh); };
    // повёрнутый объёмный овал (перо, веточка): ang — угол большой оси
    const Rot = (cx, cy, rx, ry, ang, c, stripe) => { const r = X.ramp(c), ca = Math.cos(ang), sa = Math.sin(ang);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const dx = x + .5 - cx, dy = y + .5 - cy, u = (dx * ca + dy * sa) / rx, v = (-dx * sa + dy * ca) / ry, d = u * u + v * v;
        if (d > 1) continue; const t = Math.max(0, .55 * Math.sqrt(1 - d) - v * .45 + .2); P(x, y, stripe && stripe(u, v) ? r.sh : g.tone(r, t, x, y)); } };
    const leaf = (x, y, d) => { P(x, y, '#5FA645'); P(x + d, y - 1, '#7FC45A'); P(x + d, y, '#4A8A36'); P(x + 2 * d, y - 1, '#5FA645'); };
    const star = (cx, cy, c) => { const r = X.ramp(c); S(['...a...', '...a...', '..aba..', 'aabbbaa', '.abbba.', '..bcb..', '.bc.cb.', '.c...c.'], cx - 3, cy - 4, { a: r.hi, b: r.base, c: r.sh }); };
    switch (id) {
      // ---- осень ----
      case 'amanita': F(6, 9, 4, 5, '#EFE3CC'); F(9, 9, 1, 5, '#CDBFA6'); B(8, 8, 6.5, 5, '#D9412E', (u, v) => v < .3); P(5, 5, W); P(9, 4, W); P(11, 6, W); P(7, 7, W); break;
      case 'pumpkin': B(5, 10, 3.5, 4.5, '#E07A26'); B(11, 10, 3.5, 4.5, '#E07A26'); B(8, 10, 3.5, 5, '#F0943A'); F(7, 3, 2, 3, '#5C7A33'); P(9, 3, '#7FA34A'); break;
      case 'web': { const c = '#ECE8F4'; for (const [a, b] of [[1, 1], [8, 0], [15, 1], [15, 8], [15, 15], [8, 15], [1, 15], [0, 8]]) Ln(8, 8, a, b, c); for (const k of [3, 6]) { Ln(8 - k, 8 - k, 8 + k, 8 - k, c); Ln(8 + k, 8 - k, 8 + k, 8 + k, c); Ln(8 + k, 8 + k, 8 - k, 8 + k, c); Ln(8 - k, 8 + k, 8 - k, 8 - k, c); } P(8, 8, '#B9A8D0'); break; }
      case 'bat': S(['.a.........a.', 'aab..b.b..baa', 'abbb.bbb.bbba', 'abbbbbbbbbbba', '.abbbbbbbbba.', '..ab.bbb.ba..', '...a..b..a...'], 2, 5, { a: '#5E4E78', b: '#3E3352' }); P(7, 7, '#F4D35E'); P(9, 7, '#F4D35E'); break;
      case 'eye': B(8, 8, 6.5, 5, '#F2EEE4'); B(8, 8, 3, 3, '#6BBF59'); F(8, 6, 1, 4, '#1E1A24'); P(6, 6, W); break;
      case 'mandrake': Ln(6, 1, 7, 5, '#5FA645'); Ln(10, 1, 9, 5, '#5FA645'); Ln(8, 0, 8, 5, '#7FC45A'); B(8, 9, 3.5, 4, '#C9A06A'); Ln(6, 12, 4, 15, '#A87E4E'); Ln(10, 12, 12, 15, '#A87E4E'); P(7, 8, '#2A1B2E'); P(9, 8, '#2A1B2E'); P(8, 10, '#8A5E3A'); break;
      case 'moon': B(8, 8, 6, 6, '#F4E7A8', (u, v) => (u - .55) ** 2 + (v + .25) ** 2 > .62); P(12, 3, '#FFF6CC'); P(13, 6, '#FFF6CC'); P(11, 12, '#E9D27A'); break;
      case 'feather': Rot(8, 8, 7.5, 3, -.85, '#D8C29C', (u, v) => Math.abs(Math.sin(u * 9 + v)) > .93); Ln(2, 15, 12, 3, '#6B4E33'); P(3, 13, '#F4E6C8'); break;
      case 'bone': F(4, 7, 8, 2, '#EDE3CC'); F(4, 8, 8, 1, '#CDBFA6'); B(3.5, 6.5, 2, 2, '#EDE3CC'); B(3.5, 9.5, 2, 2, '#EDE3CC'); B(12.5, 6.5, 2, 2, '#EDE3CC'); B(12.5, 9.5, 2, 2, '#EDE3CC'); break;
      case 'candle': Box(5, 7, 6, 8, '#F4E7C8'); F(9, 7, 1, 3, '#E6D5AE'); P(8, 6, '#2A1B2E'); B(8, 3.5, 1.8, 2.8, '#F7A23A'); P(8, 4, '#FFF3A8'); break;
      case 'garlic': B(8, 10, 5.5, 4.5, '#F2EBDD'); B(8, 6, 2, 3, '#F2EBDD'); Ln(6, 8, 5, 13, '#D6CBB4'); Ln(10, 8, 11, 13, '#D6CBB4'); P(8, 2, '#BDB29A'); F(7, 14, 3, 1, '#C8BBA0'); break;
      case 'pepper': B(8, 9, 3.2, 5.5, '#D8352A'); F(7, 2, 3, 2, '#4A8A36'); P(9, 1, '#4A8A36'); P(7, 6, '#FF9A8A'); P(8, 15, '#A82A20'); break;
      case 'frog': for (const [x, y] of [[5, 6], [10, 5], [7, 10], [12, 10], [4, 12]]) { B(x, y, 2.6, 2.6, '#BFE0C9'); P(x, y, '#2E3A2E'); } break;
      case 'clover': B(5.5, 5.5, 2.8, 2.8, '#5FA645'); B(10.5, 5.5, 2.8, 2.8, '#5FA645'); B(5.5, 10, 2.8, 2.8, '#5FA645'); B(10.5, 10, 2.8, 2.8, '#5FA645'); Ln(8, 9, 11, 15, '#3E7A2E'); P(8, 8, '#9BD27A'); break;
      case 'star': star(8, 8, '#F2C230'); P(2, 3, '#FFF3A8'); P(13, 2, '#FFF3A8'); P(14, 12, '#FFF3A8'); break;
      case 'apple': F(8, 0, 1, 5, '#B98A5A'); B(8, 10, 5.5, 5, '#C8322E'); P(5, 8, '#FFB0A0'); P(6, 7, '#FFB0A0'); break;
      case 'candy': S(['a......a', 'aa....aa', 'aaa..aaa', 'aa....aa', 'a......a'], 0, 6, { a: '#F49BB0' }); S(['a......a', 'aa....aa', 'aaa..aaa', 'aa....aa', 'a......a'], 8, 6, { a: '#F49BB0' }); B(8, 8, 4, 3.4, '#EE5F96'); P(6, 7, W); break;
      case 'choco': Box(3, 3, 10, 11, '#6B3A22'); for (let x = 6; x < 13; x += 3) Ln(x, 4, x, 12, '#4A2616'); for (let y = 6; y < 14; y += 3) Ln(4, y, 12, y, '#4A2616'); F(3, 10, 10, 4, '#C9C2D6'); F(3, 10, 10, 1, '#ECE8F4'); break;
      case 'milk': Box(5, 4, 6, 11, '#F6F3EC'); F(6, 2, 4, 2, '#7FA3E8'); F(6, 9, 4, 2, '#7FA3E8'); P(6, 5, W); Ln(7, 0, 7, 1, '#E0D8E8'); Ln(9, 0, 9, 1, '#E0D8E8'); break;
      case 'honey': Box(4, 6, 8, 9, '#E9A62A'); Box(3, 4, 10, 2, '#9A6440'); F(5, 9, 6, 3, '#F4E6C8'); P(5, 7, '#FFE08A'); P(12, 7, '#E9A62A'); P(12, 8, '#E9A62A'); break;
      case 'cookie': B(8, 8, 6.5, 6.5, '#D79A55'); for (const [x, y] of [[5, 6], [9, 5], [11, 9], [6, 10], [8, 8], [10, 12]]) P(x, y, '#5A3420'); break;
      // ---- зима ----
      case 'snow': { const c = '#E3F1FF', d = '#B7D2EE'; Ln(8, 1, 8, 15, c); Ln(2, 4, 14, 12, c); Ln(2, 12, 14, 4, c); for (const [x, y] of [[7, 2], [9, 2], [7, 14], [9, 14]]) P(x, y, d); P(8, 8, W); break; }
      case 'icicle': S(['aaaaaaaaaa', 'abbbbbbbbc', '.abbbbbbc.', '.abbbbbbc.', '..abbbbc..', '..abbbbc..', '...abbc...', '...abbc...', '....bc....', '....bc....', '....b.....'], 3, 2, { a: '#F2FAFF', b: '#BFE0F4', c: '#8EBEDC' }); break;
      case 'pine': Rot(8, 8, 7.5, 3.6, -.78, '#4F9A3E', (u, v) => Math.abs(Math.sin(u * 11)) > .9 && Math.abs(v) > .3); Ln(2, 14, 13, 3, '#7A4E30'); break;
      case 'mitten': S(['..aaaaa..', '.abbbbba.', 'abbbbbbba', 'abbbbbbba', 'abbbbbbbaaa', 'abbbbbbbbba', 'abbbbbbbba.', 'abbbbbbba..', 'abbbbbbba..', 'ccccccccc..', 'cdcdcdcdc..'], 3, 3, { a: '#B8452E', b: '#D9573C', c: '#F4F0FA', d: '#D8D2E4' }); P(5, 6, '#F08A70'); break;
      case 'bell': F(7, 2, 2, 2, '#B8452E'); B(8, 9, 5.5, 5.5, '#E9C14A'); Ln(4, 10, 12, 10, '#B8862E'); F(7, 11, 2, 2, '#5A3A1A'); break;
      case 'scarf': for (let x = 1; x < 15; x++) { const y = 8 + Math.round(Math.sin(x / 2.2) * 3); P(x, y, (x >> 1) % 2 ? '#D9573C' : '#F4F0FA'); P(x, y + 1, (x >> 1) % 2 ? '#A83A28' : '#C8C0D6'); } break;
      case 'snowman': S(['aa..........', 'abbb........', 'abbbbbb.....', 'abbbbbbbbbb.', 'acccccccccc.', '.cccccccc...', '.ccccc......'], 2, 5, { a: '#B85A1A', b: '#F08A24', c: '#C8661E' }); P(4, 7, '#FFC27A'); break;
      case 'tea': Box(3, 7, 9, 7, '#F6F3EC'); F(4, 7, 7, 2, '#B87A3A'); F(12, 8, 2, 1, '#E0D8E8'); F(13, 9, 1, 2, '#E0D8E8'); F(12, 11, 2, 1, '#E0D8E8'); Ln(6, 5, 7, 2, '#E0D8E8'); Ln(9, 5, 10, 2, '#E0D8E8'); P(5, 11, '#6E9A4A'); break;
      case 'salt': B(8, 12, 6, 3, '#F4F4F6'); for (const [x, y] of [[4, 6], [7, 4], [11, 7], [9, 2], [12, 4]]) { P(x, y, W); P(x + 1, y + 1, '#C9CDD8'); } break;
      case 'log': Box(1, 7, 12, 6, '#8A5636'); Ln(2, 9, 10, 9, '#6E4128'); Ln(3, 11, 11, 11, '#6E4128'); B(12.5, 10, 2.5, 3.5, '#D9A06A'); P(12, 10, '#9A6440'); P(13, 9, '#B57A50'); break;
      case 'tree': Ln(2, 13, 13, 2, '#4A8A3A'); Ln(3, 13, 13, 3, '#2E6A2A'); B(4, 11, 2, 2, '#D9412E'); P(4, 10, W); break;
      case 'ribbon': S(['aa.....aa', 'abb...bba', 'abbb.bbba', 'abbbcbbba', 'abbb.bbba', 'abb...bba', 'aa.b.b.aa', '...b.b...', '..b...b..', '..b...b..'], 3, 3, { a: '#B8303E', b: '#E04A5A', c: '#F2C230' }); break;
      case 'deer': { const c = '#B88A5A'; Ln(7, 15, 8, 2, c); Ln(8, 9, 12, 5, c); Ln(12, 5, 13, 2, c); Ln(8, 5, 4, 2, c); Ln(10, 7, 11, 4, c); F(6, 14, 3, 2, '#8E6440'); break; }
      case 'owlw': B(6, 9, 3.5, 3, '#F4ECDC'); B(10, 7, 3.5, 3.2, '#ECE0C8'); B(9, 11, 3, 2.5, '#F8F2E6'); Ln(8, 13, 7, 15, '#C8B89C'); break;
      case 'comet': for (let i = 0; i < 9; i++) { Ln(1 + i, 14 - i, 2 + i, 15 - i, X.mix('#3A4E9A', '#BFE0F4', i / 8)); } star(11, 5, '#FFE27A'); break;
      case 'tangerine': B(8, 9, 6, 5.5, '#F28A1E'); for (const [x, y] of [[6, 8], [10, 10], [8, 12]]) P(x, y, '#D86E10'); leaf(8, 3, 1); P(8, 4, '#4A6B33'); break;
      case 'cupcake': S(['abbbbbbbbbc', '.abbbbbbbc.', '.abbbbbbbc.', '..abbbbbc..'], 3, 10, { a: '#F49BB0', b: '#EE7DA0', c: '#C85A80' }); B(8.5, 8, 5.5, 3.5, '#FFF0E6'); B(8.5, 4, 1.6, 1.6, '#D9412E'); break;
      case 'hotcoco': Box(3, 6, 9, 9, '#C8664E'); F(4, 6, 7, 2, '#7A4528'); F(12, 8, 2, 1, '#A85440'); F(13, 9, 1, 3, '#A85440'); F(12, 12, 2, 1, '#A85440'); F(4, 4, 3, 3, '#FFFFFF'); F(8, 3, 3, 3, '#F9C9D9'); P(6, 6, '#E0D8E8'); break;
      case 'lolly': F(7, 9, 2, 7, '#F4F0FA'); B(8, 6, 5.5, 5.5, '#F49BB0'); for (let a = 0; a < 12; a += .5) P(8 + Math.cos(a) * a / 2.6, 6 + Math.sin(a) * a / 2.6, W); break;
      case 'pie': B(8, 10, 7, 4, '#D99A4E'); Ln(4, 9, 12, 9, '#F0C27A'); for (const x of [5, 8, 11]) P(x, 10, '#8A4A2A'); F(1, 12, 14, 2, '#B87A3A'); Ln(6, 5, 6, 3, '#E0D8E8'); Ln(10, 5, 10, 2, '#E0D8E8'); break;
      case 'cake': Box(2, 8, 12, 7, '#F2C9A0'); F(2, 8, 12, 2, '#FFFFFF'); P(4, 10, W); P(9, 10, W); F(2, 12, 12, 1, '#E04A5A'); F(7, 4, 2, 4, '#7FA3E8'); B(8, 2.5, 1.2, 1.8, '#F7A23A'); break;
      // ---- весна ----
      case 'tulip': Ln(8, 9, 8, 15, '#4A8A36'); S(['a....', 'aa...', 'aaa..', '.aaa.'], 3, 10, { a: '#5FA645' }); S(['a.a.a', 'aaaaa', 'aaaaa', 'aaaaa', '.aaa.'], 6, 3, { a: '#E04A6A' }); B(8, 6, 3, 3, '#E85A7A', (u, v) => v > -.3); P(7, 5, '#FFB0C0'); break;
      case 'daisy': for (let a = 0; a < 8; a++) B(8 + Math.cos(a * .785) * 4, 8 + Math.sin(a * .785) * 4, 1.8, 1.8, '#FBFBF6'); B(8, 8, 2.5, 2.5, '#F2C230'); break;
      case 'sakura': for (let a = 0; a < 5; a++) B(8 + Math.cos(a * 1.257 - 1.57) * 3.6, 8 + Math.sin(a * 1.257 - 1.57) * 3.6, 2.6, 2.6, '#F9C0D4'); P(8, 8, '#E0608A'); P(7, 7, '#F2C230'); P(9, 9, '#F2C230'); break;
      case 'sprout': B(8, 14, 6, 2, '#8A5636'); Ln(8, 13, 8, 7, '#5FA645'); B(5, 6, 3, 2, '#7FC45A'); B(11, 5, 3, 2.2, '#6FB04A'); break;
      case 'butterfly': B(5, 6, 3.5, 3.5, '#8E7BE0'); B(11, 6, 3.5, 3.5, '#8E7BE0'); B(5.5, 11, 2.5, 2.5, '#EE7DB0'); B(10.5, 11, 2.5, 2.5, '#EE7DB0'); F(8, 4, 1, 10, '#3A2E4A'); P(7, 2, '#3A2E4A'); P(9, 2, '#3A2E4A'); P(4, 5, '#F4F0FA'); break;
      case 'ladybug': B(8, 9, 5.5, 5, '#D8352A'); B(8, 4, 3, 2, '#2A1B2E'); Ln(8, 5, 8, 14, '#2A1B2E'); for (const [x, y] of [[5, 8], [11, 8], [6, 11], [10, 11]]) P(x, y, '#2A1B2E'); P(5, 6, '#FF9A8A'); break;
      case 'rainbow': ['#E04A4A', '#F28A1E', '#F2C230', '#5FA645', '#4A7BD8', '#8E5BC8'].forEach((c, i) => { const r = 7 - i; for (let a = 0; a <= Math.PI; a += .05) { P(8 + Math.cos(a) * r, 13 - Math.sin(a) * r, c); P(8 + Math.cos(a) * (r - .5), 13 - Math.sin(a) * (r - .5), c); } }); break;
      case 'drop': B(8, 10, 4.5, 4.5, '#5FA8E8'); S(['..a..', '..a..', '.aaa.', '.aaa.'], 6, 3, { a: '#5FA8E8' }); P(6, 9, '#DDF0FF'); P(6, 10, '#DDF0FF'); break;
      case 'bee': B(5, 5, 2.5, 2, '#F4FAFF'); B(10, 5, 2.5, 2, '#F4FAFF'); B(8, 10, 5, 3.8, '#F2C230'); Ln(7, 7, 7, 13, '#2A1B2E'); Ln(10, 7, 10, 13, '#2A1B2E'); P(13, 10, '#2A1B2E'); P(4, 9, '#2A1B2E'); break;
      case 'snail': F(1, 12, 13, 2, '#A8B8A0'); Ln(0, 14, 15, 14, '#DDE8F0'); B(7, 8, 4.5, 4.5, '#C88A4E'); for (let a = 0; a < 11; a += .4) P(7 + Math.cos(a) * a / 3, 8 + Math.sin(a) * a / 3, '#8A5636'); Ln(13, 12, 14, 8, '#A8B8A0'); break;
      case 'egg': B(8, 9, 4.5, 6, '#9BD0F0'); Ln(4, 8, 12, 8, '#F49BB0'); Ln(4, 11, 12, 11, '#F2C230'); for (const x of [5, 8, 11]) P(x, 6, W); break;
      case 'nest': B(8, 11, 7, 4, '#9A6440', (u, v) => v > -.2); for (let i = 0; i < 6; i++) Ln(1 + i * 2, 10 + (i % 2), 4 + i * 2, 13 - (i % 2), '#C89060'); B(8, 9, 2, 1.6, '#BFE0F4'); break;
      case 'worm': for (let i = 0; i < 6; i++) B(3 + i * 2, 10 + Math.sin(i) * 2, 1.8, 1.8, i % 2 ? '#F49BB0' : '#E87D9A'); P(13, 9, '#2A1B2E'); F(12, 6, 3, 1, '#2A1B2E'); F(13, 5, 1, 1, '#2A1B2E'); break;
      case 'kite': S(['....a....', '...aab...', '..aaabb..', '.aaaabbb.', 'ccccddddd', '.cccddd..', '..ccdd...', '...cd....', '....d....'], 3, 0, { a: '#E04A5A', b: '#F2C230', c: '#4A7BD8', d: '#5FA645' }); for (let y = 9; y < 16; y++) P(7 + Math.round(Math.sin(y) * 1.5), y, '#F4F0FA'); break;
      case 'cloud': B(5, 10, 3.5, 3, '#FFFFFF'); B(9, 8, 4, 4, '#F4F8FF'); B(12, 11, 3, 2.5, '#FFFFFF'); F(3, 11, 10, 2, '#E6EEF8'); break;
      case 'strawberry': B(8, 9, 5, 4, '#E0303E'); S(['aaaaaaaaa', '.aaaaaaa.', '..aaaaa..', '...aaa...', '....a....'], 4, 10, { a: '#E0303E' }); for (const [x, y] of [[6, 9], [9, 10], [11, 8], [7, 12], [10, 12]]) P(x, y, '#FFE27A'); leaf(5, 5, 1); leaf(11, 5, -1); P(8, 4, '#4A8A36'); break;
      case 'cherry': Ln(5, 9, 9, 2, '#4A6B33'); Ln(11, 9, 9, 2, '#4A6B33'); B(5, 11, 3, 3, '#C8202E'); B(11, 11, 3, 3, '#C8202E'); P(4, 10, '#FF8A8A'); P(10, 10, '#FF8A8A'); leaf(9, 2, 1); break;
      case 'pancake': for (const y of [12, 9, 6]) { B(8, y, 6.5, 2, '#E6A65A'); } F(6, 4, 4, 2, '#FFE88A'); Ln(3, 6, 3, 10, '#B85A1A'); Ln(12, 6, 12, 12, '#B85A1A'); break;
      case 'waffle': Box(2, 2, 12, 12, '#E2A852'); for (let i = 4; i < 13; i += 3) { Ln(i, 3, i, 12, '#B87A2E'); Ln(3, i, 12, i, '#B87A2E'); } break;
      case 'pudding': F(2, 13, 12, 2, '#E8E2F0'); B(8, 10, 5, 4, '#F2C26A', (u, v) => v > -.9); B(8, 7, 4, 1.8, '#8A4A1E'); P(7, 6, '#C87A3A'); break;
      case 'croissant': [[3, 10, 2.2], [5.5, 8, 2.6], [8, 7, 3], [10.5, 8, 2.6], [13, 10, 2.2]].forEach(([x, y, r]) => B(x, y, r, r, '#E0A050')); for (const x of [5, 8, 11]) Ln(x, 6, x, 9, '#B8742E'); break;
      // ---- лето ----
      case 'sun': for (let a = 0; a < 8; a++) Ln(8 + Math.cos(a * .785) * 5, 8 + Math.sin(a * .785) * 5, 8 + Math.cos(a * .785) * 7, 8 + Math.sin(a * .785) * 7, '#F7A23A'); B(8, 8, 4.5, 4.5, '#FFD84A'); P(6, 6, '#FFF6CC'); break;
      case 'shell': B(8, 9, 6.5, 5.5, '#F9C9B8', (u, v) => v < .6); for (const a of [-1.2, -.6, 0, .6, 1.2]) Ln(8, 13, 8 + Math.sin(a) * 6, 13 - Math.cos(a) * 8, '#E89A86'); F(6, 13, 5, 2, '#E89A86'); break;
      case 'wave': for (let x = 0; x < 16; x++) { const y = 10 + Math.round(Math.sin(x / 2.5) * 2); F(x, y, 1, 16 - y, x % 3 ? '#4A9AD8' : '#3A84C4'); P(x, y, '#FFFFFF'); } B(10, 6, 2, 1.6, '#FFFFFF'); B(5, 5, 1.4, 1.2, '#F4FAFF'); break;
      case 'crab': B(7, 10, 5, 4, '#E05A3A'); B(11, 5, 3, 3.5, '#E8664A', (u, v) => !(u < -.1 && v < .3 && v > -.6)); P(5, 8, '#FFB0A0'); break;
      case 'palm': Ln(3, 15, 9, 6, '#6E9A4A'); for (let i = 0; i < 6; i++) { const x = 4 + i, y = 14 - i * 1.5; Ln(x, y, x - 3, y - 3, '#5FA645'); Ln(x, y, x + 3, y - 1, '#4A8A36'); } B(10, 5, 2.5, 1.8, '#7FC45A'); break;
      case 'cactus': B(8, 8, 2.8, 6.5, '#5FA645'); B(4, 8, 1.6, 3, '#5FA645'); B(12, 6, 1.6, 3, '#5FA645'); F(5, 14, 6, 2, '#C8664E'); for (const [x, y] of [[7, 4], [9, 7], [7, 10], [3, 7], [13, 5]]) P(x, y, '#F4F0D0'); P(8, 1, '#F49BB0'); break;
      case 'sunflower': B(8, 9, 3.6, 5.6, '#3A3036'); Ln(8, 4, 8, 14, '#EFEAE0'); Ln(6, 6, 6, 12, '#7A6E72'); Ln(10, 6, 10, 12, '#7A6E72'); break;
      case 'fish': B(8, 8, 5.5, 6, '#5FC8C0', (u, v) => v < .7 - Math.abs(u) * .3); Ln(5, 6, 11, 6, '#8EE8DC'); Ln(4, 9, 12, 9, '#3E9A94'); P(6, 4, W); break;
      case 'coral': { const c = '#F27A6A'; Ln(8, 15, 8, 4, c); Ln(8, 10, 4, 6, c); Ln(4, 6, 4, 2, c); Ln(8, 8, 12, 4, c); Ln(12, 4, 13, 1, c); Ln(9, 15, 9, 6, '#D85A4A'); Ln(5, 7, 5, 3, '#FF9A88'); break; }
      case 'sand': F(3, 1, 10, 2, '#9A6440'); F(3, 13, 10, 2, '#9A6440'); S(['abbbbbba', '.abbbba.', '..abba..', '...aa...', '...aa...', '..accb..', '.acccc..', 'acccccca'], 4, 3, { a: '#C8DCEC', b: '#EAF4FA', c: '#E9C77A' }); break;
      case 'compass': B(8, 8, 6.5, 6.5, '#E9C14A'); B(8, 8, 5, 5, '#F4F0E4'); Ln(8, 4, 8, 8, '#D8352A'); Ln(8, 8, 8, 12, '#3A3346'); P(8, 8, '#2A1B2E'); F(7, 0, 2, 2, '#B8862E'); break;
      case 'strawhat': B(8, 11, 7.5, 2.5, '#E9C77A'); B(8, 7, 4, 3.5, '#F2D58A', (u, v) => v < .5); F(4, 8, 9, 1, '#E04A5A'); break;
      case 'shades': B(4.5, 8, 3.5, 3, '#2E2A3E'); B(11.5, 8, 3.5, 3, '#2E2A3E'); Ln(7, 6, 9, 6, '#2E2A3E'); Ln(0, 6, 1, 6, '#2E2A3E'); Ln(14, 6, 15, 6, '#2E2A3E'); P(3, 7, '#9BE0F0'); P(10, 7, '#9BE0F0'); break;
      case 'spark': B(8, 10, 4, 5, '#F05A1E', (u, v) => v > -.5 || Math.abs(u) < .4 - v * .3); B(8, 11, 2.5, 3, '#F7A23A'); P(8, 12, '#FFF3A8'); P(3, 4, '#F7A23A'); P(12, 2, '#FFE27A'); P(13, 6, '#F7A23A'); break;
      case 'dolphin': B(8, 9, 6, 3.2, '#7FA3C8'); S(['..a', '.aa', 'aaa'], 7, 4, { a: '#6E92B8' }); S(['a..a', '.aa.'], 0, 7, { a: '#6E92B8' }); B(13, 10, 2, 1.4, '#9EBEDC'); P(11, 8, '#2A1B2E'); B(8, 10, 4, 1.2, '#DCE8F4'); P(14, 4, '#DDF0FF'); P(13, 2, '#DDF0FF'); break;
      case 'watermelon': B(8, 6, 7, 7, '#E8424E', (u, v) => v > .05); for (let a = 0; a <= Math.PI; a += .05) { P(8 + Math.cos(a) * 6.8, 6 + Math.sin(a) * 6.8, '#4A8A36'); P(8 + Math.cos(a) * 6, 6 + Math.sin(a) * 6, '#F4F0D0'); } for (const [x, y] of [[5, 8], [8, 9], [11, 8], [7, 11], [10, 11]]) P(x, y, '#2A1B2E'); break;
      case 'icecream': S(['aaaaaaa', 'abababa', '.aaaaa.', '.ababa.', '..aaa..', '..aba..', '...a...'], 5, 9, { a: '#E0A050', b: '#B8742E' }); B(8, 7, 3.6, 3, '#F9C0D4'); B(8, 4, 2.8, 2.4, '#FFF0D6'); P(9, 1, '#D9412E'); break;
      case 'peach': B(8, 9, 6, 5.5, '#F7A88A'); Ln(8, 5, 7, 13, '#E8806A'); leaf(9, 3, 1); P(5, 7, '#FFE0C8'); break;
      case 'lemonade': Box(4, 4, 8, 11, '#F4EC9A'); F(5, 4, 6, 1, '#FFFFFF'); B(10, 4, 2.5, 2.5, '#F2D23A'); Ln(6, 0, 7, 9, '#E04A5A'); P(5, 8, W); P(6, 11, W); break;
      case 'sherbet': S(['abbbbbbbbbc', '.abbbbbbbc.', '..abbbbbc..', '....bbb....', '...ccccc...'], 2, 10, { a: '#E8E2F0', b: '#C8C0D6', c: '#A89EC0' }); B(5, 9, 2.6, 2.4, '#C8F09A'); B(11, 9, 2.6, 2.4, '#F9C0D4'); B(8, 7, 2.8, 2.6, '#FFE27A'); break;
      case 'pineapple': B(8, 11, 4.5, 4.5, '#F2C230'); for (let i = 0; i < 4; i++) { Ln(4 + i * 2, 8, 6 + i * 2, 14, '#C8901E'); Ln(6 + i * 2, 8, 4 + i * 2, 14, '#C8901E'); } S(['a.a.a', '.aaa.', 'a.a.a', '.aaa.'], 6, 2, { a: '#4A8A36' }); P(8, 1, '#5FA645'); break;
      default: B(8, 8, 5, 5, '#C98AD8');
    }
    g.outline(X.INK, '#5A4560');
    return g;
  }

  const cache = {};
  function icon(id, scale = 2) {
    const k = id + '|' + scale;
    if (!cache[k]) {
      const src = (cache[id] = cache[id] || draw(id).canvas());
      const c = document.createElement('canvas'); c.width = c.height = 16 * scale;
      const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, 16 * scale, 16 * scale);
      cache[k] = c;
    }
    // каждый раз новый холст (один и тот же элемент нельзя вставить в два места)
    const out = document.createElement('canvas'); out.width = out.height = 16 * scale; out.className = 'brw-ic';
    out.getContext('2d').drawImage(cache[k], 0, 0);
    return out;
  }
  window.PPBrewIcons = {
    icon, ids: Object.keys(INFO), SEASONS: Object.fromEntries(Object.entries(SEASONS).map(([s, l]) => [s, l.map(r => r[0])])),
    name: id => (INFO[id] ? INFO[id].n[L] : id), season: id => (INFO[id] || {}).s, sweet: id => !!(INFO[id] || {}).sweet, has: id => !!INFO[id],
  };
})();
