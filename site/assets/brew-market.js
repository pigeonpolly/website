// Кабинет зельевара (docs/brew.md «Биржа»), часть «Д»: биржа зелий поверх комнаты — PPBrewUI.market(api, data, {recipe}).
// Продают игроки, покупают жители Воббленда (worker/brew-market.js): доска объявлений с заказами жителей дня, мой прилавок (выставить из шкафа,
// снять лот), история продаж. Окна и помощники — PPBrewKit (brew-cauldron.js), рисунки — PPPix. Открывается из шкафа (brew-book.js, кнопка «Продать»).
(function () {
  const K = window.PPBrewKit, X = window.PPPix; if (!K || !X) return;
  const { L, esc, panel, ask, nameOf, bottleCv, stars, rarName, reload } = K;
  const T = {
    title: ['Potion exchange', 'Биржа зелий', 'Dziru birža'], sub: [d => `today ${d}`, d => `сегодня ${d}`, d => `šodien ${d}`],
    tabBoard: ['Orders board', 'Доска заказов', 'Pasūtījumu dēlis'], tabStall: ['My stall', 'Мой прилавок', 'Mana lete'], tabHist: ['Sold', 'Продано', 'Pārdots'],
    boardHint: ['Wobbleland residents come to the exchange. Each town has its own law — and every day different shoppers. They buy on their own, hour by hour.',
      'На биржу ходят жители Воббленда. У каждого города свой закон, а покупатели каждый день новые. Покупают сами, час за часом.',
      'Uz biržu nāk Vobblendas iedzīvotāji. Katrai pilsētai savs likums, un pircēji katru dienu citi. Pērk paši, stundu pēc stundas.'],
    nobody: ['Nobody is shopping today.', 'Сегодня на бирже никого.', 'Šodien biržā neviena nav.'],
    wants: ['Looking for', 'Ищет', 'Meklē'], any: ['any potion', 'любое зелье', 'jebkuru dziru'], from: ['from', 'от', 'no'],
    bought: [(a, b) => `bought ${a} of ${b}`, (a, b) => `покупок: ${a} из ${b}`, (a, b) => `nopirka ${a} no ${b}`],
    elem: { e: ['earth', 'земли', 'zemes'], w: ['water', 'воды', 'ūdens'], a: ['air', 'воздуха', 'gaisa'], f: ['fire', 'огня', 'uguns'] },
    elemOf: [e => `with ${e}`, e => `со стихией ${e}`, e => `ar ${e} stihiju`],
    season: [e => `Season demand: potions of ${e} sell dearer.`, e => `Спрос сезона: зелья ${e} дороже.`, e => `Sezonas pieprasījums: ${e} dziras ir dārgākas.`],
    weekend: ['Fair days (Fri–Sun): one more shopper.', 'Ярмарка (пт–вс): на одного покупателя больше.', 'Tirgus dienas (pk–sv): viens pircējs vairāk.'],
    law: {
      tax: ['Syrup tax: never pays more than the fair price.', 'Сиропный налог: дороже честной цены не платят.', 'Sīrupa nodoklis: nemaksā vairāk par godīgu cenu.'],
      sweet: ['Sweet tooth: buys only potions with something sweet — and pays extra.', 'Сладкоежки: берут только зелья со сладким — и доплачивают.', 'Saldummīļi: pērk tikai dziras ar saldumu — un piemaksā.'],
      slow: ['Better late: comes only on Saturdays and Sundays, pays extra.', 'Лучше поздно: приходят только в субботу и воскресенье, доплачивают.', 'Labāk vēlu: nāk tikai sestdienās un svētdienās, piemaksā.'],
      earth: ['Forest folk: pays extra for earthy potions.', 'Лесной народ: за зелья земли доплачивают.', 'Meža ļaudis: par zemes dzirām piemaksā.'],
      water: ['Soup town: pays extra for watery potions.', 'Город супа: за зелья воды доплачивают.', 'Zupas pilsēta: par ūdens dzirām piemaksā.'],
      fire: ['Kettle town: pays extra for fiery potions.', 'Город чайников: за зелья огня доплачивают.', 'Tējkannu pilsēta: par uguns dzirām piemaksā.'],
      air: ['Windy town: pays extra for airy potions.', 'Ветреный город: за зелья воздуха доплачивают.', 'Vējaina pilsēta: par gaisa dzirām piemaksā.'],
      cheap: [n => `Thrifty: never pays more than ${n} buttons.`, n => `Бережливые: дороже ${n} пуговок не платят.`, n => `Taupīgi: nemaksā vairāk par ${n} pogām.`],
      legend: ['Button tower: pays extra for epic and legendary, little for plain ones.', 'Пуговичная башня: за эпическое и легендарное доплачивают, за простое — мало.', 'Pogu tornis: par episkām un leģendārām piemaksā, par vienkāršām — maz.'],
      season: ['Jam cellars: pays extra if all ingredients are of this season.', 'Погреба с вареньем: доплачивают, если все ингредиенты этого сезона.', 'Ievārījumu pagrabi: piemaksā, ja visas sastāvdaļas ir šīs sezonas.'],
      aged: ['Cheese caves: buys only lots that have aged a day — and pays extra.', 'Сырные пещеры: берут только лоты, что пролежали сутки, — и доплачивают.', 'Siera alas: pērk tikai lotes, kas nogulējušas diennakti, — un piemaksā.'],
    },
    lots: [(a, b) => `On the stall: ${a} of ${b}`, (a, b) => `На прилавке: ${a} из ${b}`, (a, b) => `Uz letes: ${a} no ${b}`],
    noLots: ['Nothing on the stall yet.', 'На прилавке пока пусто.', 'Uz letes vēl nekā nav.'],
    pick: ['Pick a potion from your cabinet to sell:', 'Выберите зелье из шкафа на продажу:', 'Izvēlies dziru no skapja pārdošanai:'],
    shelfEmpty: ['Your cabinet is empty — brew something first.', 'Шкаф пуст — сначала сварите что-нибудь.', 'Skapis ir tukšs — vispirms izvāri kaut ko.'],
    price: ['Price', 'Цена', 'Cena'], fair: [n => `fair price ${n}`, n => `честная цена ${n}`, n => `godīga cena ${n}`],
    range: [(a, b) => `from ${a} to ${b}`, (a, b) => `от ${a} до ${b}`, (a, b) => `no ${a} līdz ${b}`],
    sell: ['Put on the stall', 'Выставить', 'Izlikt uz letes'], sold1: ['On the stall! Residents will drop by.', 'Выставлено! Жители заглянут.', 'Izlikts! Iedzīvotāji ieskatīsies.'],
    cancel: ['Take back', 'Снять', 'Noņemt'], cancelAsk: [s => `Take “${s}” back to the cabinet?`, s => `Вернуть «${s}» в шкаф?`, s => `Atlikt “${s}” atpakaļ skapī?`],
    back: ['Back in the cabinet.', 'Снова в шкафу.', 'Atkal skapī.'], no: ['Not now', 'Не сейчас', 'Ne tagad'], yes: ['Yes', 'Да', 'Jā'],
    best: [(w, n) => `${w} would pay up to ${n}`, (w, n) => `${w}: готовы заплатить до ${n}`, (w, n) => `${w} maksātu līdz ${n}`],
    noBuyer: ['No one today wants this one at this price. Wait or lower it.', 'Сегодня такое по этой цене никому не нужно. Подождите или снимите и выставьте дешевле.', 'Šodien to par šo cenu neviens negrib. Pagaidi vai noliec lētāk.'],
    noHist: ['No sales yet.', 'Продаж пока нет.', 'Pārdošanu vēl nav.'],
    total: [(n, s) => `Sold ${n} · earned ${s}`, (n, s) => `Продано: ${n} · заработано: ${s}`, (n, s) => `Pārdots: ${n} · nopelnīts: ${s}`],
    to: ['to', 'кому:', 'kam:'],
    err: { lots: ['The stall is full.', 'Прилавок полон.', 'Lete ir pilna.'], price: ['Price out of range.', 'Цена вне диапазона.', 'Cena ārpus robežām.'],
      full: ['No room in the cabinet.', 'В шкафу нет места.', 'Skapī nav vietas.'], none: ['That potion is gone.', 'Этого зелья уже нет.', 'Šīs dziras vairs nav.'],
      x: ['Something went wrong. Try again.', 'Что-то не так. Попробуйте ещё раз.', 'Kaut kas nogāja greizi. Mēģini vēlreiz.'] },
    tick: ['Run the residents now (admin)', 'Прогнать покупку сейчас (админ)', 'Palaist pircējus tagad (admins)'],
    ticked: [n => `Sold now: ${n}`, n => `Продано сейчас: ${n}`, n => `Pārdots tagad: ${n}`],
  };
  const t = (k, ...a) => { const v = T[k][L]; return typeof v === 'function' ? v(...a) : v; };
  const tt = (o, ...a) => { const v = o[L]; return typeof v === 'function' ? v(...a) : v; };

  const css = `.brwm-tabs{display:flex;gap:6px;flex-wrap:wrap}
  .brwm-tabs .brw-btn{padding:7px 12px;font-size:13px}.brwm-tabs .brw-btn[aria-selected=true]{background:#E9C14A;box-shadow:0 0 0 2px #2A1B2E,inset 0 -4px 0 #B8862E,inset 0 3px 0 #FFE9A0}
  .brwm-awn{height:28px;flex:none;image-rendering:pixelated;background-repeat:repeat-x;background-size:48px 28px;margin:-10px -12px 0}
  .brwm-board{position:relative;padding:12px 10px 10px;background:#B9834F;box-shadow:0 0 0 3px #6B4330,0 0 0 5px #2A1B2E,inset 0 0 0 2px #CF9A63;
    background-image:radial-gradient(#9E6B3D 1px,transparent 1.2px),radial-gradient(#D2A06B 1px,transparent 1.2px);background-size:6px 6px,9px 9px;background-position:0 0,3px 4px}
  .brwm-notes{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}
  .brwm-note{position:relative;padding:14px 8px 8px;background:#FBF1DA;color:#2A1B2E;box-shadow:0 0 0 2px #2A1B2E,3px 3px 0 1px rgba(42,27,46,.35);display:flex;flex-direction:column;gap:4px;font-size:12px}
  .brwm-note:nth-child(3n+1){transform:rotate(-1deg)}.brwm-note:nth-child(3n+2){transform:rotate(1.2deg);background:#FFF6DA}.brwm-note:nth-child(4n){background:#F1E6FA}
  .brwm-pin{position:absolute;left:50%;top:-6px;width:14px;margin-left:-7px;image-rendering:pixelated}
  .brwm-who{display:flex;gap:6px;align-items:center}.brwm-who img{width:40px;height:40px;image-rendering:pixelated;box-shadow:0 0 0 2px #2A1B2E;background:#E8D6AE;flex:none}
  .brwm-who b{font:800 13px/1.1 'Fredoka','Karla',sans-serif;display:block}.brwm-who small{opacity:.7}
  .brwm-want{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-weight:700}
  .brwm-law{font-size:11px;opacity:.85;font-style:italic}
  .brwm-el{width:16px;image-rendering:pixelated;vertical-align:middle}
  .brwm-coin{width:14px;image-rendering:pixelated;vertical-align:-2px}
  .brwm-list{display:flex;flex-direction:column;gap:6px}
  .brwm-row{display:grid;grid-template-columns:auto 1fr auto;gap:2px 10px;align-items:center;padding:6px 8px;background:#FBF1DA;box-shadow:0 0 0 2px #2A1B2E}
  .brwm-row .brw-bt{grid-row:span 2}.brwm-row b{font:800 13px/1.15 'Fredoka','Karla',sans-serif}.brwm-row small{font-size:11px;opacity:.8}
  .brwm-row .brwm-p{font:800 15px 'Karla',sans-serif;white-space:nowrap;grid-row:span 2;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
  .brwm-row .brwm-p .brw-btn{padding:6px 10px;font-size:12px}
  .brwm-row.sold img{width:20px;height:20px;image-rendering:pixelated;vertical-align:middle;box-shadow:0 0 0 1px #2A1B2E;margin-right:3px;display:inline-block}
  .brwm-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px}
  .brwm-pick .brw-cell{height:88px}
  .brwm-form{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px;background:#FFF6DA;box-shadow:0 0 0 2px #2A1B2E}
  .brwm-form input{width:72px;padding:7px 6px;font:800 15px 'Karla',sans-serif;border:0;box-shadow:inset 0 0 0 2px #2A1B2E;background:#fff;text-align:center}
  .brwm-form .brw-mini{width:28px;height:28px;font-size:16px;line-height:28px}
  @media (max-width:760px){.brwm-notes{grid-template-columns:1fr 1fr;gap:8px}.brwm-note{padding:12px 6px 6px;font-size:11px}.brwm-who img{width:30px;height:30px}.brwm-who b{font-size:12px}
    .brwm-pick{grid-template-columns:repeat(auto-fill,minmax(60px,1fr))}.brwm-pick .brw-cell{height:78px}}`;
  if (!document.getElementById('brw-market-css')) { const st = document.createElement('style'); st.id = 'brw-market-css'; st.textContent = css; document.head.append(st); }

  // ---------- пиксельные значки ----------
  const PAL = { e: '#7A9A3A', w: '#4A8AD8', a: '#BFD4E8', f: '#F08A24' };
  const ELEM_ROWS = {
    e: ['...aa...', '..aaaa..', '.aabaaa.', 'aaabaaaa', '..cbc...', '.ccbccc.', 'cccccccc'], // росток на холмике
    w: ['...a....', '...a....', '..aaa...', '.aaaba..', 'aaaaaba.', 'aaaaaaa.', '.aaaaa..', '..aaa...'], // капля
    a: ['.aaaa...', 'a....a..', '...aa...', 'aaaaaaaa', '........', 'aaaaaa..', '......a.', '...aaa..'], // ветер
    f: ['...a....', '..aa..a.', '..aaa.a.', '.aabaaa.', '.abbbaa.', 'aabcbbaa', 'abcccba.', '.abccba.'], // огонь
  };
  function elemIcon(e) {
    const g = X.grid(10, 10), r = X.ramp(PAL[e]);
    g.stamp(ELEM_ROWS[e], 1, 1, e === 'e' ? { a: r.li, b: r.sh, c: '#8C5B3F' } : e === 'f' ? { a: '#E0502A', b: '#F2C230', c: '#FFF3A8' } : { a: r.base, b: r.hi });
    g.outline(X.INK); const c = g.canvas(); c.className = 'brwm-el'; c.title = tt(T.elem[e]); return c;
  }
  function coin() { // пуговка
    const g = X.grid(9, 9), r = X.ramp('#E9C14A');
    g.blob(4, 4, 4, 4, (tn, u, v, x, y) => g.tone(r, tn, x, y));
    for (const [x, y] of [[3, 3], [5, 3], [3, 5], [5, 5]]) g.put(x, y, r.dk);
    g.outline(X.INK); const c = g.canvas(); c.className = 'brwm-coin'; return c;
  }
  function pin(col) {
    const g = X.grid(7, 8), r = X.ramp(col);
    g.blob(3, 3, 3, 3, (tn, u, v, x, y) => g.tone(r, tn, x, y)); g.put(3, 7, '#8E8597'); g.put(3, 6, '#B3AAB8');
    g.outline(X.INK); const c = g.canvas(); c.className = 'brwm-pin'; return c;
  }
  // навес прилавка: полосы слива/пергамент с фестонами — плитка 24×14, повторяется фоном (×2)
  let awnUrl = '';
  function awning() {
    const d = document.createElement('div'); d.className = 'brwm-awn';
    if (!awnUrl) awnUrl = awnTile().toDataURL();
    d.style.backgroundImage = `url(${awnUrl})`; return d;
  }
  function awnTile() {
    const w = 24, h = 14, g = X.grid(w, h), A = X.ramp('#8E3B6E'), B = X.ramp('#F4E6C8');
    for (let x = 0; x < w; x++) {
      const s = Math.floor(x / 12) % 2 ? B : A, dx = x % 12, dip = Math.round(Math.sqrt(Math.max(0, 36 - (dx - 5.5) ** 2)) / 2);
      for (let y = 0; y < 9 + dip; y++) g.put(x, y, y < 2 ? s.hi : y > 6 + dip ? s.sh : dx === 0 ? s.li : s.base);
    }
    for (let x = 0; x < w; x++) for (let y = h - 1; y >= 0; y--) if (g.has(x, y)) { g.put(x, y + 1, X.INK); break; } // нижний край
    return g.canvas();
  }
  const money = n => { const s = document.createElement('span'); s.style.whiteSpace = 'nowrap'; s.append(document.createTextNode(n + ' '), coin()); return s; };
  const nm = x => (x && x.n ? x.n[L] || x.n[0] : '');
  const portrait = key => { const i = document.createElement('img'); i.src = '/images/wobbleland/ch-' + key + '.png'; i.alt = ''; i.loading = 'lazy'; i.onerror = () => { i.style.visibility = 'hidden'; }; return i; };
  const dateOf = s => new Date(s * 1000).toLocaleDateString(['en-GB', 'ru-RU', 'lv-LV'][L], { day: 'numeric', month: 'short' });

  async function call(path, body) {
    try {
      const r = await fetch('/api/brew/market' + (path ? '/' + path : ''), body ? { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : { credentials: 'same-origin' });
      const j = await r.json().catch(() => ({})); if (!r.ok && !j.error) j.error = 'x'; return j;
    } catch (e) { return { error: 'x' }; }
  }
  const errText = e => tt(T.err[e] || T.err.x);

  let tab = 'board';
  async function market(api, _d, opt) {
    opt = opt || {};
    if (opt.recipe) tab = 'stall';
    const m = await call('');
    if (!m || !m.on) { api.say(errText('x')); return; }
    const p = panel(api, t('title'), t('sub', new Date().toLocaleDateString(['en-GB', 'ru-RU', 'lv-LV'][L], { weekday: 'short', day: 'numeric', month: 'short' })));
    let sel = opt.recipe || null;
    const draw = () => {
      p.body.innerHTML = '';
      p.body.append(awning());
      const tabs = document.createElement('div'); tabs.className = 'brwm-tabs'; tabs.setAttribute('role', 'tablist');
      for (const [k, lab] of [['board', t('tabBoard')], ['stall', t('tabStall') + ' · ' + m.lots.length], ['hist', t('tabHist') + ' · ' + m.total.n]]) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(tab === k)); b.textContent = lab;
        b.onclick = () => { tab = k; draw(); }; tabs.append(b);
      }
      p.body.append(tabs);
      ({ board, stall, hist })[tab]();
    };

    // ---------- доска заказов жителей ----------
    function board() {
      const info = document.createElement('p'); info.className = 'brw-note';
      info.append(document.createTextNode(t('boardHint') + ' ' + t('season', tt(T.elem[m.seasonElem])) + ' '), elemIcon(m.seasonElem));
      if (m.wd === 5 || m.wd === 6 || m.wd === 0) info.append(document.createTextNode(' ' + t('weekend')));
      p.body.append(info);
      const bd = document.createElement('div'); bd.className = 'brwm-board';
      const notes = document.createElement('div'); notes.className = 'brwm-notes'; bd.append(notes);
      if (!m.demand.length) notes.innerHTML = `<p class="brw-note" style="color:#fff">${esc(t('nobody'))}</p>`;
      const pins = ['#E05A4A', '#4A8AD8', '#6FB04A', '#E9C14A', '#C98AD8'];
      m.demand.forEach((b, i) => {
        const n = document.createElement('div'); n.className = 'brwm-note';
        n.append(pin(pins[i % pins.length]));
        const who = document.createElement('div'); who.className = 'brwm-who'; who.append(portrait(b.key));
        who.insertAdjacentHTML('beforeend', `<span><b>${esc(nm(b))}</b><small>${esc(t('from'))} ${esc(cityName(b.city))}</small></span>`); n.append(who);
        const w = document.createElement('div'); w.className = 'brwm-want'; w.append(document.createTextNode(t('wants') + ': '));
        if (b.elem) { w.append(elemIcon(b.elem), document.createTextNode(' ' + t('elemOf', tt(T.elem[b.elem])))); } else w.append(document.createTextNode(t('any')));
        n.append(w);
        const r = document.createElement('div'); r.className = 'brwm-want'; r.append(stars(b.minR, 1.4)); r.insertAdjacentHTML('beforeend', `<small>${esc(rarName(b.minR))}+</small>`); n.append(r);
        n.insertAdjacentHTML('beforeend', `<div class="brwm-law">${esc(tt(T.law[b.law] || T.law.tax, m.cfg.cheapMax))}</div><small>${esc(t('bought', b.bought, b.max))}</small>`);
        notes.append(n);
      });
      p.body.append(bd);
      if (m.admin) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn'; b.textContent = t('tick'); b.style.alignSelf = 'flex-start';
        b.onclick = async () => { b.disabled = true; const x = await call('tick', { force: true }); api.say(x.error ? errText(x.error) : t('ticked', (x.sold || []).length)); refresh(); };
        p.body.append(b);
      }
    }

    // ---------- мой прилавок ----------
    function stall() {
      const head = document.createElement('p'); head.innerHTML = `<b>${esc(t('lots', m.lots.length, m.cfg.lots))}</b>`; p.body.append(head);
      const list = document.createElement('div'); list.className = 'brwm-list';
      if (!m.lots.length) list.innerHTML = `<p class="brw-note">${esc(t('noLots'))}</p>`;
      for (const l of m.lots) {
        const row = document.createElement('div'); row.className = 'brwm-row'; row.append(bottleCv(l, 1.6));
        row.insertAdjacentHTML('beforeend', `<b>${esc(nameOf(l.recipe))}</b>`);
        const pr = document.createElement('div'); pr.className = 'brwm-p'; pr.append(money(l.price));
        const c = document.createElement('button'); c.type = 'button'; c.className = 'brw-btn'; c.textContent = t('cancel'); pr.append(c); row.append(pr);
        const best = m.demand.find(b => l.best && b.key === l.best.key);
        const s = document.createElement('small'); s.append(stars(l.rarity, 1.2), document.createTextNode(' ' + (best ? t('best', nm(best), l.best.will) : t('noBuyer')))); row.append(s);
        c.onclick = () => ask(p, esc(t('cancelAsk', nameOf(l.recipe))), [[t('yes'), 'brw-go', async () => {
          const x = await call('cancel', { id: l.id });
          if (x.error) { api.say(errText(x.error)); return; }
          api.say(t('back')); await reload(); refresh();
        }], [t('no'), '']]);
        list.append(row);
      }
      p.body.append(list);
      if (m.lots.length >= m.cfg.lots) return;
      p.body.insertAdjacentHTML('beforeend', `<p class="brw-note">${esc(m.shelf.length ? t('pick') : t('shelfEmpty'))}</p>`);
      if (!m.shelf.length) return;
      if (sel && !m.shelf.some(r => r.recipe === sel)) sel = null;
      const grid = document.createElement('div'); grid.className = 'brwm-pick';
      for (const r of m.shelf) {
        const c = document.createElement('button'); c.type = 'button'; c.className = 'brw-cell' + (r.recipe === sel ? ' on' : '');
        c.append(bottleCv(r, 2)); c.insertAdjacentHTML('beforeend', `<span>${esc(nameOf(r.recipe))}</span><i>${r.n}</i>`); c.title = nameOf(r.recipe) + ' · ' + rarName(r.rarity);
        c.onclick = () => { sel = r.recipe; draw(); };
        grid.append(c);
      }
      p.body.append(grid);
      const r = m.shelf.find(x => x.recipe === sel);
      if (!r) return;
      const rg = m.range[r.rarity], f = document.createElement('div'); f.className = 'brwm-form';
      f.innerHTML = `<b>${esc(t('price'))}</b><button type="button" class="brw-mini" data-d="-1" aria-label="−">−</button><input type="number" inputmode="numeric" min="${rg.min}" max="${rg.max}" value="${rg.hint}" aria-label="${esc(t('price'))}"><button type="button" class="brw-mini" data-d="1" aria-label="+">+</button>`;
      f.append(coin());
      f.insertAdjacentHTML('beforeend', `<small class="brw-note">${esc(t('fair', rg.hint) + ' · ' + t('range', rg.min, rg.max))}</small><span style="flex:1"></span>`);
      const go = document.createElement('button'); go.type = 'button'; go.className = 'brw-btn brw-go'; go.textContent = t('sell'); f.append(go);
      const inp = f.querySelector('input'), clamp = v => Math.max(rg.min, Math.min(rg.max, Math.round(+v || rg.hint)));
      f.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { inp.value = clamp(+inp.value + +b.dataset.d); });
      inp.onchange = () => { inp.value = clamp(inp.value); };
      go.onclick = async () => {
        go.disabled = true; const x = await call('sell', { recipe: r.recipe, price: clamp(inp.value) });
        if (x.error) { api.say(errText(x.error)); go.disabled = false; return; }
        api.say(t('sold1')); api.bird.act('happy', 1000, 'happy'); sel = null;
        window.PPBrewMusic && PPBrewMusic.sfx('click');
        await reload(); refresh();
      };
      p.body.append(f);
    }

    // ---------- история продаж ----------
    function hist() {
      p.body.insertAdjacentHTML('beforeend', `<p><b>${esc(t('total', m.total.n, m.total.sum))}</b></p>`);
      const list = document.createElement('div'); list.className = 'brwm-list';
      if (!m.sold.length) list.innerHTML = `<p class="brw-note">${esc(t('noHist'))}</p>`;
      for (const s of m.sold) {
        const row = document.createElement('div'); row.className = 'brwm-row sold'; row.append(bottleCv(s, 1.6));
        row.insertAdjacentHTML('beforeend', `<b>${esc(nameOf(s.recipe))}</b>`);
        const pr = document.createElement('div'); pr.className = 'brwm-p'; pr.append(money('+' + s.price)); pr.insertAdjacentHTML('beforeend', `<small>${esc(dateOf(s.sold_at))}</small>`); row.append(pr);
        const w = document.createElement('small'); w.append(document.createTextNode(t('to') + ' '));
        if (s.who) { w.append(portrait(s.buyer), document.createTextNode(nm(s.who) + ', ' + cityName(s.who.city))); } else w.append(document.createTextNode('?'));
        row.append(w);
        list.append(row);
      }
      p.body.append(list);
    }

    async function refresh() {
      const n = await call('');
      if (n && n.on) { Object.assign(m, n); if (p.el.isConnected) draw(); }
    }
    draw();
    return p;
  }
  const CITY = { newwobbleton: 'New Wobbleton', maplewink: 'Maplewink', snailhollow: 'Snailhollow', pinecrust: 'Pinecrust', lemonvale: 'LemonVale', buttonspire: 'Buttonspire',
    noodleford: 'Noodleford', jamshire: 'Jamshire', cheddarford: 'Cheddarford', kettleford: 'Kettleford' };
  const cityName = k => CITY[k] || k;
  window.PPBrewUI = Object.assign(window.PPBrewUI || {}, { market });
})();
