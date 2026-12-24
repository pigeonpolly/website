// /drawing-prompt-generator/ — генератор тем для рисования: готовые списки, без сервера и ИИ (docs/challenge.md «Генератор тем»)
(function () {
  const app = document.getElementById('dpg-app');
  if (!app) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2), L = { en: 0, ru: 1, lv: 2 }[lang] || 0, pre = L ? '/' + lang : '';
  const URL_SHORT = 'pigeonpolly.com/drawing-prompt-generator';
  // картины: [картинка, ссылка, название en/ru/lv, три цвета с картины]
  const ARTS = [
    ['/images/polly-2027/t/art.jpg', '/polly-2027/', ['Polly meets 2027', 'Полли встречает 2027', 'Pollijs sagaida 2027'], ['#8F164C', '#D6A40E', '#2269A7']],
    ['/images/bird/2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year-800.jpg', '/polly-2026/', ['Polly meets 2026', 'Полли встречает 2026', 'Pollijs sagaida 2026'], ['#E58339', '#538309', '#3C334E']],
    ['/images/autumn-leaves/t/print.jpg', '/autumn-leaves/', ['Autumn leaves', 'Осенние листья', 'Rudens lapas'], ['#892204', '#D18217', '#A56247']],
    ['/images/rolleicord/t/print.jpg', '/rolleicord/', ['Rolleicord', 'Rolleicord', 'Rolleicord'], ['#D34407', '#DD9A60', '#352724']],
    ['/images/persimmon/t/cover.jpg', '/persimmon/', ['I Cried Over a Persimmon', 'I Cried Over a Persimmon', 'I Cried Over a Persimmon'], ['#31ACC4', '#F68619', '#654E3B']],
    ['/images/bird/2024-pigeon-polly-bath-relax-800.jpg', '/art-portfolio/bird/', ['Polly in the bath', 'Полли в ванне', 'Pollijs vannā'], ['#436F8C', '#A5CFD9', '#8F4B37']],
    ['/images/bird/2022-pigeon-polly-summer-lover-800.jpg', '/art-portfolio/bird/', ['Polly at the seaside', 'Полли на море', 'Pollijs pie jūras'], ['#E9BF77', '#95B9D3', '#D68E2A']],
    ['/images/bird/2026-pigeon-polly-fancy-life-800.jpg', '/art-portfolio/bird/', ['Fancy life', 'Красивая жизнь', 'Skaistā dzīve'], ['#7DA801', '#D88000', '#815B3F']],
    ['/images/bird/2022-pigeon-polly-celebrates-dia-de-muertos-800.jpg', '/art-portfolio/bird/', ['Día de Muertos', 'Día de Muertos', 'Día de Muertos'], ['#DB9F49', '#39275B', '#1A8986']],
    ['/images/bird/2023-pigeon-polly-thinking-about-relocation-to-mars-800.jpg', '/art-portfolio/bird/', ['Moving to Mars', 'Переезд на Марс', 'Pārcelšanās uz Marsu'], ['#DAB74E', '#6F301A', '#ADA28C']],
    ['/images/bird/2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water-800.jpg', '/art-portfolio/bird/', ['Polly drank the paint water', 'Полли и вода от красок', 'Pollijs un krāsu ūdens'], ['#D13102', '#FFA60B', '#836355']],
  ];
  // простые предметы — сами по себе и с поворотом
  const THINGS = [
    ['A teapot', 'Чайник', 'Tējkanna'], ['An old key', 'Старый ключ', 'Veca atslēga'], ['A pair of glasses', 'Очки', 'Brilles'], ['A lemon', 'Лимон', 'Citrons'], ['A house plant', 'Комнатное растение', 'Istabas augs'],
    ['A suitcase', 'Чемодан', 'Čemodāns'], ['A bicycle', 'Велосипед', 'Velosipēds'], ['A street lamp', 'Уличный фонарь', 'Ielas laterna'], ['A pigeon', 'Голубь', 'Balodis'], ['A cat', 'Кошка', 'Kaķis'],
    ['A wool sock', 'Шерстяной носок', 'Vilnas zeķe'], ['A film camera', 'Плёночный фотоаппарат', 'Filmiņu fotoaparāts'], ['A slice of cake', 'Кусок торта', 'Kūkas gabals'], ['A snail', 'Улитка', 'Gliemezis'], ['A kitchen chair', 'Кухонный стул', 'Virtuves krēsls'],
    ['A letter box', 'Почтовый ящик', 'Pastkastīte'], ['A rubber boot', 'Резиновый сапог', 'Gumijas zābaks'], ['A pear', 'Груша', 'Bumbieris'], ['A tram', 'Трамвай', 'Tramvajs'], ['An umbrella', 'Зонт', 'Lietussargs'],
    ['A mushroom', 'Гриб', 'Sēne'], ['A stack of books', 'Стопка книг', 'Grāmatu kaudze'], ['A coffee pot', 'Кофейник', 'Kafijas kanna'], ['A goat', 'Коза', 'Kaza'], ['A balcony', 'Балкон', 'Balkons'],
    ['A jar of brushes', 'Банка с кистями', 'Burka ar otām'], ['A fish', 'Рыба', 'Zivs'], ['A winter hat', 'Зимняя шапка', 'Ziemas cepure'], ['A radio', 'Радио', 'Radio'], ['A crow', 'Ворона', 'Vārna'],
    ['A sandwich', 'Бутерброд', 'Sviestmaize'], ['A small boat', 'Маленькая лодка', 'Maza laiva'], ['A chimney', 'Печная труба', 'Skurstenis'], ['A candle', 'Свеча', 'Svece'], ['A garden gate', 'Садовая калитка', 'Dārza vārtiņi'], ['A persimmon', 'Хурма', 'Hurma'],
  ];
  const TWISTS = [
    ['in the rain', 'под дождём', 'lietū'], ['at night', 'ночью', 'naktī'], ['seen from above', '— вид сверху', '— skats no augšas'], ['on the Moon', 'на Луне', 'uz Mēness'], ['with a moustache', 'с усами', 'ar ūsām'],
    ['under water', 'под водой', 'zem ūdens'], ['without lifting the pen', 'одной линией', 'vienā līnijā'], ['in the first snow', 'в первый снег', 'pirmajā sniegā'], ['with a secret', 'с секретом', 'ar noslēpumu'], ['using only shadows', '— только тенями', '— tikai ar ēnām'],
    ['the size of a house', 'размером с дом', 'mājas lielumā'], ['on a Monday morning', 'утром в понедельник', 'pirmdienas rītā'], ['on holiday', 'в отпуске', 'atvaļinājumā'], ['with your other hand', '— другой рукой', '— ar otru roku'], ['at a birthday party', 'на дне рождения', 'dzimšanas dienā'],
    ['in a strong wind', 'на сильном ветру', 'stiprā vējā'], ['as a stamp', 'на почтовой марке', 'uz pastmarkas'], ['in a tiny garden', 'в крошечном саду', 'mazītiņā dārzā'],
  ];
  // сценки: кто + что делает + где
  const WHO = [['A pigeon', 'Голубь', 'Balodis'], ['A tired cat', 'Сонный кот', 'Miegains kaķis'], ['A goat', 'Козёл', 'Āzis'], ['A bear', 'Медведь', 'Lācis'], ['A snail detective', 'Детектив-улитка', 'Gliemezis detektīvs'], ['A small robot', 'Маленький робот', 'Mazs robots'],
    ['An old postman', 'Старый почтальон', 'Vecs pastnieks'], ['A frog', 'Лягушонок', 'Vardulēns'], ['A ghost', 'Призрак', 'Spoks'], ['A painter', 'Художник', 'Mākslinieks'], ['A hedgehog', 'Ёжик', 'Ezis'], ['A crow', 'Ворон', 'Krauklis']];
  const DOES = [['drinking tea', 'пьёт чай', 'dzer tēju'], ['waiting for a letter', 'ждёт письмо', 'gaida vēstuli'], ['reading the news', 'читает новости', 'lasa ziņas'], ['eating pancakes', 'ест блины', 'ēd pankūkas'], ['looking for a lost glove', 'ищет потерянную перчатку', 'meklē pazaudētu cimdu'],
    ['pretending to work', 'делает вид, что работает', 'izliekas, ka strādā'], ['watering a cactus', 'поливает кактус', 'laista kaktusu'], ['writing a diary', 'пишет дневник', 'raksta dienasgrāmatu'], ['falling asleep', 'засыпает', 'iemieg'], ['playing cards', 'играет в карты', 'spēlē kārtis'], ['trying on hats', 'примеряет шляпы', 'laiko cepures'], ['counting the stars', 'считает звёзды', 'skaita zvaigznes']];
  const WHERE = [['on a night train', 'в ночном поезде', 'nakts vilcienā'], ['on a rooftop', 'на крыше', 'uz jumta'], ['in a tiny kitchen', 'в крошечной кухне', 'mazītiņā virtuvē'], ['at the bus stop', 'на остановке', 'autobusa pieturā'], ['on Mars', 'на Марсе', 'uz Marsa'], ['in the bath', 'в ванне', 'vannā'],
    ['in a library', 'в библиотеке', 'bibliotēkā'], ['by the sea', 'у моря', 'pie jūras'], ['under the table', 'под столом', 'zem galda'], ['in an empty museum', 'в пустом музее', 'tukšā muzejā'], ['in a snowy park', 'в заснеженном парке', 'apsnigušā parkā'], ['at the flea market', 'на блошином рынке', 'krāmu tirgū']];
  const MODES = { easy: [THINGS], twist: [THINGS, TWISTS], scene: [WHO, DOES, WHERE] }, KEYS = Object.keys(MODES), MIN = { easy: 5, twist: 10, scene: 15 };
  const W = {
    easy: ['Quick', 'Быстро', 'Ātri'], twist: ['With a twist', 'С поворотом', 'Ar pavērsienu'], scene: ['Little scene', 'Сценка', 'Aina'], group: ['Kind of prompt', 'Вид темы', 'Temata veids'],
    next: ['Another prompt', 'Другая тема', 'Cits temats'], save: ['Save as a picture', 'Сохранить картинкой', 'Saglabāt kā attēlu'], link: ['Copy the link', 'Скопировать ссылку', 'Kopēt saiti'], copied: ['Link copied', 'Ссылка скопирована', 'Saite nokopēta'],
    start: ['Start {n} minutes', 'Засечь {n} минут', 'Uzņemt {n} minūtes'], stop: ['{t}, stop', '{t}, остановить', '{t}, apturēt'], done: ['Time is up. Sign it!', 'Время вышло. Осталось подписать!', 'Laiks beidzies. Atliek parakstīt!'],
    from: ['Colours from “{a}”, a painting by Alina Otkinska', 'Цвета с работы «{a}», автор — Alina Otkinska', 'Krāsas no darba “{a}”, autore — Alīna Otkinska'], see: ['Look at the painting', 'Посмотреть работу', 'Apskatīt darbu'],
    idea: ['Today I draw', 'Сегодня рисую', 'Šodien zīmēju'], fail: ['Could not save the picture. Try a screenshot.', 'Не вышло сохранить. Можно сделать снимок экрана.', 'Neizdevās saglabāt. Var uzņemt ekrānattēlu.'],
  };
  const t = (k, o) => Object.entries(o || {}).reduce((s, [a, b]) => s.replace('{' + a + '}', b), W[k][L]);
 
  const rnd = (n, not) => { let i = Math.floor(Math.random() * n); if (n > 1 && i === not) i = (i + 1) % n; return i; };
  const text = () => MODES[st.m].map((l, i) => l[st.i[i]][L]).join(' ');

  let st, timer = null, end = 0;
  function roll(m) {
    const same = st && st.m === m;
    st = { m, i: MODES[m].map((l, k) => rnd(l.length, same ? st.i[k] : -1)), a: rnd(ARTS.length, st ? st.a : -1) };
  }
  function fromHash() { // #twist-3-5-0: вид, номера слов, номер картины
    const p = location.hash.slice(1).split('-'), l = MODES[KEYS.includes(p[0]) ? p[0] : ''];
    if (!l) return false;
    const n = p.slice(1).map(Number);
    if (n.length !== l.length + 1 || !n.every((x, k) => Number.isInteger(x) && x >= 0 && x < (l[k] || ARTS).length)) return false;
    st = { m: p[0], i: n.slice(0, -1), a: n[n.length - 1] }; return true;
  }
  const hash = () => '#' + [st.m, ...st.i, st.a].join('-');

  app.innerHTML = `<div class="dpg-l"><div class="dpg-md" role="group" aria-label="${t('group')}">${KEYS.map(k => `<button type="button" data-m="${k}">${t(k)}</button>`).join('')}</div>
    <h2 class="dpg-t" aria-live="polite"></h2><ul class="dpg-c"></ul>
    <div class="dpg-b"><button type="button" class="btn pri" data-a="next">${t('next')}</button><button type="button" class="btn" data-a="time"></button></div>
    <div class="dpg-x"><button type="button" data-a="save">${t('save')}</button><button type="button" data-a="link">${t('link')}</button></div></div>
    <figure class="dpg-art"><a class="dpg-im"><img alt=""></a><figcaption><span></span><br><a class="dpg-see">${t('see')}</a></figcaption></figure>`;
  const $ = s => app.querySelector(s);
  function stopTimer() { clearInterval(timer); timer = null; $('[data-a=time]').textContent = t('start', { n: MIN[st.m] }); }
  function draw() {
    const a = ARTS[st.a];
    $('.dpg-t').textContent = text();
    $('.dpg-c').innerHTML = a[3].map(c => `<li><i style="background:${c}"></i>${c}</li>`).join('');
    app.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === st.m)));
    const im = $('.dpg-art img'); im.src = a[0]; im.alt = a[2][L];
    $('.dpg-im').href = $('.dpg-see').href = pre + a[1];
    $('figcaption span').textContent = t('from', { a: a[2][L] });
    stopTimer();
  }
  function flash(b, s) { const o = b.dataset.o || (b.dataset.o = b.textContent); b.textContent = s; clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = o; }, 2600); }

  function wrap(x, s, w) { const out = []; let l = ''; for (const q of s.split(' ')) { const n = l ? l + ' ' + q : q; if (x.measureText(n).width > w && l) { out.push(l); l = q; } else l = n; } out.push(l); return out; }
  async function save(b) { // карточка 1080×1350: картина целиком, тема, цвета, адрес
    const a = ARTS[st.a], s = text();
    try {
      const im = new Image(); im.src = a[0]; await im.decode();
      if (document.fonts) await Promise.all([document.fonts.load('400 80px Fraunces'), document.fonts.load('700 30px Karla')]).catch(() => {});
      const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
      const x = c.getContext('2d'); x.fillStyle = '#FBF9F5'; x.fillRect(0, 0, 1080, 1350);
      const k = Math.min(940 / im.naturalWidth, 600 / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      x.drawImage(im, (1080 - w) / 2, 70 + (600 - h) / 2, w, h);
      x.fillStyle = '#6C6058'; x.font = '700 30px Karla, sans-serif'; x.fillText(t('idea'), 70, 765);
      x.fillStyle = '#2A211C'; let z = 86, ls; do { x.font = `400 ${z}px Fraunces, serif`; ls = wrap(x, s, 940); z -= 4; } while (ls.length > 3 && z > 44);
      ls.forEach((l, i) => x.fillText(l, 70, 850 + i * (z + 4) * 1.1));
      a[3].forEach((q, i) => { x.fillStyle = q; x.beginPath(); x.ellipse(130 + i * 150, 1165, 60, 46, .15 * (i - 1), 0, 7); x.fill(); });
      x.fillStyle = '#2A211C'; x.font = '700 30px Karla, sans-serif'; x.fillText(URL_SHORT, 70, 1290);
      const blob = await new Promise(r => c.toBlob(r, 'image/png')), u = URL.createObjectURL(blob), d = document.createElement('a');
      d.href = u; d.download = 'drawing-prompt.png'; document.body.appendChild(d); d.click(); d.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    } catch (e) { flash(b, t('fail')); }
  }
  app.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m || b.dataset.a === 'next') { roll(b.dataset.m || st.m); history.replaceState(null, '', hash()); return draw(); }
    if (b.dataset.a === 'save') return save(b);
    if (b.dataset.a === 'link') {
      try { await navigator.clipboard.writeText(location.origin + location.pathname + hash()); flash(b, t('copied')); } catch (x) { history.replaceState(null, '', hash()); flash(b, location.host + location.pathname + hash()); }
      return;
    }
    if (timer) return stopTimer();
    end = Date.now() + MIN[st.m] * 60000;
    const tick = () => { const s = Math.round((end - Date.now()) / 1000); if (s <= 0) { clearInterval(timer); timer = null; b.textContent = t('done'); return; } b.textContent = t('stop', { t: Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }); };
    timer = setInterval(tick, 500); tick();
  });
  window.addEventListener('hashchange', () => { if (fromHash()) draw(); });
  if (!fromHash()) roll('twist');
  draw();
})();
