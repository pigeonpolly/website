// Кабинет зельевара, часть Г (docs/brew.md): доска игр — «игровой автомат» внутри комнаты. Кнопка-пуговка в сцене → PPBrewUI.games(api, data).
// Карточки всех игр сайта (как на /games/): пиксельный значок, что даёт игра (пуговки, ингредиенты, вещи), рекорд птички (GET /api/top?g=…&p=all → me.score),
// шанс ингредиента «за всё» и что уже нашлось сегодня (GET /api/brew/drops). Ссылки — с учётом языка страницы. Нет этого файла — cabinet.js ведёт на /games/, как раньше.
// Иконки ингредиентов — window.PPBrewIcons (brew-icons.js); нет — простая заглушка.
(function () {
  const X = window.PPPix;
  const L = { en: 0, ru: 1, lv: 2 }[document.documentElement.lang] ?? 0, pre = ['', '/ru', '/lv'][L];
  const T = {
    title: ['Game machine', 'Игровой автомат', 'Spēļu automāts'],
    sub: ['Play, earn buttons — and find ingredients for the cauldron', 'Играй, получай пуговки — и находи ингредиенты для котла', 'Spēlē, krāj pogas — un atrodi sastāvdaļas katlam'],
    close: ['Close', 'Закрыть', 'Aizvērt'], play: ['Play', 'Играть', 'Spēlēt'],
    btn: ['buttons', 'пуговки', 'pogas'], ing: ['ingredient', 'ингредиент', 'sastāvdaļa'], ings: ['ingredients', 'ингредиенты', 'sastāvdaļas'], item: ['things', 'вещи', 'lietas'],
    cat: ['cat potion', 'зелье для котика', 'dzira kaķim'], fun: ['just for fun', 'просто для радости', 'prieka pēc'],
    rec: ['Record', 'Рекорд', 'Rekords'], place: ['place', 'место', 'vieta'], none: ['no record yet', 'рекорда пока нет', 'rekorda vēl nav'],
    today: ['Ingredients found today', 'Ингредиентов найдено сегодня', 'Šodien atrastas sastāvdaļas'],
    also: ['Also with buttons for', 'Ещё — вместе с пуговками за', 'Vēl — kopā ar pogām par'],
    daily: ['daily visit', 'ежедневный вход', 'ikdienas apmeklējumu'], friend: ['a friend', 'друга', 'draugu'],
    all: ['All games page', 'Страница всех игр', 'Visu spēļu lapa'], chance: ['chance', 'шанс', 'iespēja'],
  };
  const t = k => T[k][L];
  // игры сайта (docs/games.md, хаб /games/): top — доска топа (worker/top.js), unit — что значит число рекорда; give — что даёт
  const GAMES = [
    { id: 'rain', url: '/rain/', top: 'rain', n: ['Button Rain', 'Пуговичный дождь', 'Pogu lietus'], d: ['Catch the buttons!', 'Лови пуговки!', 'Ķer pogas!'], unit: ['level', 'уровень', 'līmenis'], give: ['btn', 'ing', 'item'] },
    { id: 'maze', url: '/potions/', top: 'maze', n: ['Polly’s Maze', 'Лабиринт Полли', 'Pollijas labirints'], d: ['Collect ingredients in the maze', 'Собирай ингредиенты в лабиринте', 'Vāc sastāvdaļas labirintā'], unit: ['levels', 'уровней', 'līmeņi'], give: ['ings', 'cat'] },
    { id: 'pan', url: '/pancakes/', top: 'pan', n: ['Polly’s Pancakes', 'Блинная Полли', 'Pollijas pankūkas'], d: ['Pancakes to order', 'Блины на заказ', 'Pankūkas pēc pasūtījuma'], unit: ['level', 'уровень', 'līmenis'], give: ['btn', 'ing', 'item'] },
    { id: 'train', url: '/train/', top: 'train', n: ['Polly’s Train', 'Поезд Полли', 'Pollijas vilciens'], d: ['Words in 4 languages', 'Слова на 4 языках', 'Vārdi 4 valodās'], unit: ['station', 'станция', 'stacija'], give: ['btn', 'ing', 'item'] },
    { id: 'titos', url: '/titos/', top: 'titos', n: ['Detective Titos', 'Детектив Титос', 'Detektīvs Tito'], d: ['Detective cases', 'Детективные дела', 'Detektīvu lietas'], unit: ['cases', 'дел', 'lietas'], give: ['btn', 'ing', 'item'] },
    { id: 'shift', url: '/shift/', n: ['Shift with Polly', 'Смена с Полли', 'Maiņa ar Polliju'], d: ['Work together with Polly', 'Работай вместе с Полли', 'Strādā kopā ar Polliju'], give: ['btn', 'ing'] },
    { id: 'office', url: '/polly-office/', n: ['Polly’s Office', 'Офис Полли', 'Pollijas birojs'], d: ['Sort Polly’s mail', 'Разбери почту Полли', 'Sašķiro Pollijas pastu'], give: ['fun'] },
    { id: 'advent', url: '/advent/', n: ['Advent calendar', 'Адвент-календарь', 'Adventes kalendārs'], d: ['Windows with gifts', 'Окошки с подарками', 'Lodziņi ar dāvanām'], give: ['btn', 'item'], when: () => { const d = new Date(Date.now() + 2 * 36e5); return d.getUTCMonth() === 11 || (d.getUTCMonth() === 0 && d.getUTCDate() <= 23); } },
  ];

  // ---------- пиксельные значки игр 24×24 ----------
  const tone = (g, c) => (tt, u, v, x, y) => g.tone(X.ramp(c), tt, x, y);
  const BTN = g => (x, y) => { g.blob(x, y, 3, 3, tone(g, '#E9C14A')); g.put(x - 1, y - 1, '#8A6A1E'); g.put(x, y - 1, '#8A6A1E'); g.put(x - 1, y, '#8A6A1E'); g.put(x, y, '#8A6A1E'); };
  const ICO = {
    rain(g) { g.blob(12, 6, 9, 4.5, tone(g, '#C9C3D6')); g.blob(7, 7, 4, 3, tone(g, '#D8D2E4')); const b = BTN(g); b(6, 15); b(13, 19); b(18, 13); },
    maze(g) { g.rect(2, 2, 20, 20, '#8E8597'); g.rect(4, 4, 16, 16, '#3A2E40'); const w = '#B3AAB8';
      [[4, 8, 9, 1], [12, 4, 1, 6], [8, 12, 9, 1], [8, 12, 1, 5], [15, 15, 5, 1], [4, 16, 3, 1]].forEach(([x, y, a, h]) => g.rect(x, y, a, h, w));
      g.blob(16, 8, 2, 2, tone(g, '#8FD06A')); g.rect(5, 18, 2, 2, '#E9C14A'); },
    pan(g) { g.rect(16, 14, 7, 3, '#6B4330'); g.blob(10, 15, 9, 5, tone(g, '#4A4050')); g.blob(10, 13.5, 6.5, 3.4, tone(g, '#E9B86A')); g.put(8, 12, '#FFF3A8'); g.put(12, 14, '#B87A3A'); },
    train(g) { g.rect(3, 9, 14, 8, '#C8343A'); g.rect(13, 5, 7, 12, '#9A2830'); g.rect(15, 7, 3, 3, '#BFE6F5'); g.rect(5, 5, 3, 4, '#3A2E40'); g.rect(3, 9, 14, 1, '#E86A5A');
      g.blob(6, 19, 2.6, 2.6, tone(g, '#4A4050')); g.blob(14, 19, 2.6, 2.6, tone(g, '#4A4050')); g.rect(2, 2, 3, 2, '#E8E2F0'); g.rect(1, 0, 2, 2, '#F4F0FA'); },
    titos(g) { g.blob(10, 10, 7, 7, (tt, u, v, x, y) => (u * u + v * v > .55 ? g.tone(X.ramp('#B87A4A'), tt, x, y) : g.tone(X.ramp('#BFE6F5'), tt, x, y))); for (let k = 0; k < 6; k++) g.rect(15 + k, 15 + k, 3, 2, '#6B4330'); },
    shift(g) { g.blob(12, 12, 9.5, 9.5, tone(g, '#F4E6C8')); g.line(12, 12, 12, 6, '#2A1B2E'); g.line(12, 12, 16, 14, '#2A1B2E'); g.put(12, 4, '#6B2E4E'); g.put(20, 12, '#6B2E4E'); g.put(12, 20, '#6B2E4E'); g.put(4, 12, '#6B2E4E'); },
    office(g) { g.rect(2, 6, 20, 13, '#F4E6C8'); g.rect(2, 17, 20, 2, '#D9BE8E'); g.line(2, 6, 12, 13, '#B89A78'); g.line(21, 6, 12, 13, '#B89A78'); g.blob(12, 13, 2.4, 2.4, tone(g, '#C8343A')); },
    advent(g) { g.rect(3, 9, 18, 12, '#C8343A'); g.rect(2, 6, 20, 4, '#D8463E'); g.rect(11, 6, 3, 15, '#E9C14A'); g.rect(2, 7, 20, 1, '#E86A5A'); g.blob(9, 4, 3, 2, tone(g, '#E9C14A')); g.blob(15, 4, 3, 2, tone(g, '#E9C14A')); },
  };
  // значки наград 10×10
  const RW = {
    btn(g) { g.blob(5, 5, 4, 4, tone(g, '#E9C14A')); [[4, 4], [6, 4], [4, 6], [6, 6]].forEach(([x, y]) => g.put(x, y, '#8A6A1E')); },
    item(g) { g.rect(1, 4, 8, 5, '#C8343A'); g.rect(1, 3, 8, 2, '#D8463E'); g.rect(4, 3, 2, 6, '#E9C14A'); g.put(3, 2, '#E9C14A'); g.put(6, 2, '#E9C14A'); },
    cat(g) { g.rect(3, 1, 4, 2, '#F4F0FA'); g.blob(5, 6, 3.6, 3.4, tone(g, '#C98AD8')); g.put(4, 5, '#FFF6DA'); },
    fun(g) { [[2, 3], [7, 3], [5, 1], [5, 6], [3, 7], [7, 7]].forEach(([x, y]) => g.put(x, y, '#E9C14A')); g.blob(5, 5, 2, 2, tone(g, '#F49BB0')); },
    trophy(g) { g.rect(2, 1, 6, 4, '#E9C14A'); g.rect(3, 5, 4, 1, '#C9A030'); g.rect(4, 6, 2, 2, '#C9A030'); g.rect(3, 8, 4, 1, '#8A6A1E'); g.put(1, 2, '#E9C14A'); g.put(8, 2, '#E9C14A'); g.put(3, 2, '#FFF3A8'); },
  };
  const paint = (w, h, f, soft) => { const g = X.grid(w, h); f(g); g.outline(X.INK, soft); const c = g.canvas(); return c; };
  function ingIcon(id) {
    for (const I of [window.PPBrewIcons]) {
      if (!I) continue;
      try { const c = typeof I.icon === 'function' ? I.icon(id) : typeof I === 'function' ? I(id) : null; if (c && c.nodeName) return c; } catch (e) { /* другая подпись — следующая */ }
    }
    return paint(10, 10, RW.fun);
  }
  const seasonIng = () => { const P = window.PPPotion, s = (window.PPBrew && window.PPBrew.data && window.PPBrew.data.season) || (X.riga().season); const l = P && P.SEASONS && P.SEASONS[s]; return (l && l[0] && (l[0][0] || l[0])) || { autumn: 'amanita', winter: 'snow', spring: 'tulip', summer: 'sun' }[s] || 'snow'; };
  const ingName = id => { const I = window.PPBrewIcons; if (I && I.name) { try { const n = I.name(id); if (n) return n; } catch (e) { /* заглушка ниже */ } } const P = window.PPPotion; return (P && P.IG && P.IG[id] && P.IG[id].n) || id; };

  function css() {
    if (document.getElementById('brwg-css')) return;
    const s = document.createElement('style'); s.id = 'brwg-css';
    s.textContent = `
.brwg { position: absolute; inset: 0; z-index: 6; display: flex; align-items: center; justify-content: center; padding: 2.4%; background: rgba(42, 27, 46, .62); font-family: 'Karla', system-ui, sans-serif; color: #2A1B2E; }
.brwg-box { position: relative; width: min(100%, 860px); max-height: 100%; min-height: 0; display: flex; flex-direction: column; background: #6B2E4E;
  box-shadow: 0 0 0 3px #2A1B2E, inset 0 3px 0 #8E3B6E, inset 0 -4px 0 #4A1E36, 5px 5px 0 3px rgba(42, 27, 46, .45); }
.brwg-top { flex: none; display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 12px; border-bottom: 3px solid #2A1B2E; background: repeating-linear-gradient(90deg, #6B2E4E 0 10px, #74335A 10px 20px); }
.brwg-lamps { display: flex; gap: 5px; }
.brwg-lamps i { width: 7px; height: 7px; background: #E9C14A; box-shadow: 0 0 0 2px #2A1B2E; animation: brwg-l 1.2s steps(1) infinite; }
.brwg-lamps i:nth-child(2n) { animation-delay: .6s; }
@keyframes brwg-l { 50% { background: #8A6A1E; } }
.brwg-h { flex: 1; min-width: 0; }
.brwg-h b { display: block; font: 800 20px/1.05 'Fredoka', 'Karla', sans-serif; color: #FFF3A8; text-shadow: 2px 2px 0 #2A1B2E; letter-spacing: .02em; }
.brwg-h small { display: block; font: 700 12px/1.25 'Karla', sans-serif; color: #F4E6C8; opacity: .9; }
.brwg-x { width: 34px; height: 34px; flex: none; border: 0; padding: 0; cursor: pointer; display: grid; place-items: center; background: #F4E6C8;
  box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #D9BE8E, inset 0 2px 0 #FFF6DA; }
.brwg-x:focus-visible, .brwg-go:focus-visible, .brwg-all:focus-visible { outline: 3px solid #E9C14A; outline-offset: 2px; }
.brwg-x canvas, .brwg canvas { image-rendering: pixelated; image-rendering: crisp-edges; }
.brwg-x canvas { width: 18px; height: 18px; }
.brwg-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 10px; background: #3A2430; box-shadow: inset 0 3px 0 #2A1B2E; scrollbar-width: thin; }
.brwg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
.brwg-c { display: grid; grid-template-columns: 56px 1fr; gap: 4px 10px; align-items: start; padding: 8px; background: #F4E6C8;
  box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #D9BE8E, inset 0 2px 0 #FFF6DA, 3px 3px 0 2px rgba(0, 0, 0, .3); }
.brwg-ico { grid-row: span 3; width: 56px; height: 56px; display: grid; place-items: center; background: #2A1B2E; box-shadow: inset 0 0 0 2px #4A3050; }
.brwg-ico canvas { width: 48px; height: 48px; }
.brwg-n { font: 800 15px/1.15 'Fredoka', 'Karla', sans-serif; }
.brwg-d { font: 600 12px/1.25 'Karla', sans-serif; opacity: .8; }
.brwg-gv { display: flex; flex-wrap: wrap; gap: 4px; }
.brwg-chip { display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px 1px 3px; font: 700 11px/18px 'Karla', sans-serif; background: #FFFDF6; box-shadow: 0 0 0 1px #2A1B2E; }
.brwg-chip canvas { width: 14px; height: 14px; }
.brwg-ft { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 4px; }
.brwg-rec { display: inline-flex; align-items: center; gap: 4px; font: 700 12px/1.2 'Karla', sans-serif; min-height: 18px; }
.brwg-rec canvas { width: 14px; height: 14px; }
.brwg-rec.off { opacity: .55; }
.brwg-go { flex: none; padding: 5px 12px; font: 800 13px/1 'Fredoka', 'Karla', sans-serif; color: #2A1B2E; text-decoration: none; background: #E9C14A;
  box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #B8902A, inset 0 2px 0 #FFF3A8; }
.brwg-go:hover { background: #F2D060; } .brwg-go:active { box-shadow: 0 0 0 2px #2A1B2E, inset 0 3px 0 #B8902A; }
.brwg-bot { flex: none; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding: 8px 12px; border-top: 3px solid #2A1B2E; color: #F4E6C8; font: 700 12px/1.3 'Karla', sans-serif; }
.brwg-drops { display: inline-flex; align-items: center; gap: 4px; }
.brwg-drops canvas { width: 20px; height: 20px; }
.brwg-drops b { color: #FFF3A8; }
.brwg-all { margin-left: auto; color: #FFF3A8; }
@media (max-width: 760px) {
  .brwg { padding: 0; }
  .brwg-box { width: 100%; height: 100%; box-shadow: none; }
  .brwg-top { padding: 6px 8px; gap: 6px; } .brwg-lamps { display: none; }
  .brwg-h b { font-size: 16px; } .brwg-h small { font-size: 10.5px; }
  .brwg-body { padding: 8px; } .brwg-grid { grid-template-columns: 1fr; gap: 8px; }
  .brwg-c { grid-template-columns: 44px 1fr; padding: 6px; } .brwg-ico { width: 44px; height: 44px; } .brwg-ico canvas { width: 36px; height: 36px; }
  .brwg-bot { padding: 6px 8px; font-size: 11px; }
}`;
    document.head.append(s);
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = u => fetch(u, { credentials: 'same-origin', headers: window.PPDevH ? window.PPDevH() : {} }).then(r => r.ok ? r.json() : null).catch(() => null);

  function open(api) {
    if (!X || !api || !api.el) { location.href = pre + '/games/'; return; }
    const host = api.el, was = host.querySelector('.brwg'); if (was) { was.remove(); return; }
    css();
    const ov = document.createElement('div'); ov.className = 'brwg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t('title'));
    const list = GAMES.filter(g => !g.when || g.when());
    ov.innerHTML = `<div class="brwg-box"><div class="brwg-top"><span class="brwg-lamps" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="brwg-h"><b>${t('title')}</b><small>${t('sub')}</small></div><button type="button" class="brwg-x" aria-label="${t('close')}" title="${t('close')}"></button></div>
      <div class="brwg-body"><div class="brwg-grid">${list.map(g => `<div class="brwg-c" data-g="${g.id}"><span class="brwg-ico" aria-hidden="true"></span>
        <b class="brwg-n">${esc(g.n[L])}</b><span class="brwg-d">${esc(g.d[L])}</span><span class="brwg-gv">${g.give.map(k => `<span class="brwg-chip" data-k="${k}">${t(k)}</span>`).join('')}</span>
        <div class="brwg-ft"><span class="brwg-rec${g.top ? '' : ' off'}">${g.top ? '' : ''}</span><a class="brwg-go" href="${pre}${g.url}">${t('play')} ▸</a></div></div>`).join('')}</div></div>
      <div class="brwg-bot"><span class="brwg-drops" hidden></span><span class="brwg-also" hidden></span><a class="brwg-all" href="${pre}/games/">${t('all')} →</a></div></div>`;
    host.append(ov);
    const say = host.querySelector('.brw-say'); if (say) say.hidden = true;
    // крестик
    ov.querySelector('.brwg-x').append(paint(9, 9, g => { for (let k = 1; k < 8; k++) { g.put(k, k, '#6B2E4E'); g.put(8 - k, k, '#6B2E4E'); g.put(k + 1, k, '#8E3B6E'); g.put(9 - k, k, '#8E3B6E'); } }));
    const sIng = seasonIng();
    for (const c of ov.querySelectorAll('.brwg-c')) {
      const g = GAMES.find(x => x.id === c.dataset.g);
      c.querySelector('.brwg-ico').append(paint(24, 24, ICO[g.id], '#4A3050'));
      for (const ch of c.querySelectorAll('.brwg-chip')) { const k = ch.dataset.k, ic = k === 'ing' || k === 'ings' ? ingIcon(sIng) : paint(10, 10, RW[k]); ch.prepend(ic); }
    }
    const close = () => { ov.remove(); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    ov.querySelector('.brwg-x').onclick = close;
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    // «Играть» и «Страница всех игр» — игра в рамке внутри комнаты (brew-frame.js), после неё — свежие ингредиенты и пуговки; нет его — обычный переход
    ov.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a.brwg-go, a.brwg-all'), F = window.PPBrewUI && window.PPBrewUI.frame; if (!a || !F || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); close(); const c = a.closest('.brwg-c'), g = c && GAMES.find(x => x.id === c.dataset.g);
      F(api, { title: g ? g.n[L] : t('all'), url: a.href, onClose: () => window.PPBrew && window.PPBrew.reload && window.PPBrew.reload() }); });
    ov.querySelector('.brwg-x').focus({ preventScroll: true });
    if (api.bird && api.bird.act) api.bird.act('happy', 900, 'happy');
    // рекорды — доски топа (за всё время)
    for (const g of list.filter(x => x.top)) get(`/api/top?g=${g.top}&p=all`).then(d => {
      const el = ov.querySelector(`.brwg-c[data-g="${g.id}"] .brwg-rec`); if (!el) return;
      const me = d && d.me, n = me && me.score > 0 ? me.score : 0;
      el.classList.toggle('off', !n);
      el.textContent = n ? `${t('rec')}: ${n} ${g.unit[L]}${me.place > 0 ? ` · ${me.place} ${t('place')}` : ''}` : t('none');
      el.prepend(paint(10, 10, RW.trophy));
    });
    // шанс ингредиента и что нашлось сегодня
    get('/api/brew/drops').then(d => {
      if (!d || !d.pct) return;
      for (const g of list) if (g.give.includes('ing') && d.pct.game > 0) { const ch = ov.querySelector(`.brwg-c[data-g="${g.id}"] .brwg-chip[data-k="ing"]`); if (ch) ch.lastChild.textContent = `${t('ing')} ${d.pct.game}%`; }
      if (!(d.pct.game > 0)) ov.querySelectorAll('.brwg-chip[data-k="ing"]').forEach(x => x.remove());
      const dr = ov.querySelector('.brwg-drops');
      dr.innerHTML = `${t('today')}: <b>${d.today || 0}/${d.max || 0}</b>`; dr.hidden = !(d.max > 0);
      const day = (d.drops || [])[0] && d.drops[0].day;
      (d.drops || []).filter(x => x.day === day && d.today > 0).slice(0, 8).forEach(x => { const c = ingIcon(x.ing); c.title = ingName(x.ing); c.setAttribute('aria-label', ingName(x.ing)); dr.append(c); });
      const also = [d.pct.daily > 0 && `${t('daily')} ${d.pct.daily}%`, d.pct.friend > 0 && `${t('friend')} ${d.pct.friend}%`].filter(Boolean);
      const al = ov.querySelector('.brwg-also'); if (also.length && d.max > 0) { al.textContent = `${t('also')}: ${also.join(', ')}`; al.hidden = false; }
    });
  }

  window.PPBrewUI = window.PPBrewUI || {};
  window.PPBrewUI.games = open;
})();
