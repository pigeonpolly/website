// Кабинет зельевара (docs/brew.md), часть «Котёл»: книга рецептов на тумбочке (PPBrewUI.book — разворот с найденными зельями: бутылочка,
// название, канон ингредиентов иконками, редкость) и шкаф с зельями (PPBrewUI.shelf — выпить, купить полку). Окна и помощники — PPBrewKit (brew-cauldron.js).
(function () {
  const K = window.PPBrewKit; if (!K) return;
  const { L, esc, panel, post, nameOf, ingsOf, bottleCv, stars, rarName, icon, reload, data, ask } = K;
  const T = {
    book: ['Recipe book', 'Книга рецептов', 'Receptu grāmata'], empty: ['No potions yet. Brew something in the cauldron!', 'Пока ни одного зелья. Сварите что-нибудь в котле!', 'Vēl nav nevienas dziras. Izvāri kaut ko katlā!'],
    found: [n => `${n} found`, n => `найдено: ${n}`, n => `atrastas: ${n}`], old: ['from the old Potion Lab', 'из старой Зельеварни', 'no vecās dziru virtuves'],
    times: [n => `brewed ${n}×`, n => `сварено ${n}×`, n => `izvārīts ${n}×`], prev: ['Previous page', 'Назад', 'Atpakaļ'], next: ['Next page', 'Дальше', 'Tālāk'],
    page: [(a, b) => `${a} / ${b}`, (a, b) => `${a} / ${b}`, (a, b) => `${a} / ${b}`],
    shelf: ['Potion cabinet', 'Шкаф с зельями', 'Dziru skapis'], slots: [(a, b) => `${a} of ${b} places`, (a, b) => `занято ${a} из ${b}`, (a, b) => `aizņemtas ${a} no ${b}`],
    shelfEmpty: ['The cabinet is empty — brewed potions go here.', 'Шкаф пуст — сюда встают сваренные зелья.', 'Skapis ir tukšs — šeit nonāk izvārītās dziras.'],
    drink: ['Drink', 'Выпить', 'Izdzert'], drank: [n => `Gulp! +${n} XP`, n => `Буль! +${n} опыта`, n => `Malks! +${n} pieredzes`],
    drinkAsk: [s => `Drink “${s}”? One bottle will be gone.`, s => `Выпить «${s}»? Одна бутылочка пропадёт.`, s => `Izdzert “${s}”? Viena pudelīte pazudīs.`],
    buy: [(n, p) => `Buy a shelf: +${n} places — ${p} buttons`, (n, p) => `Купить полку: +${n} мест — ${p} пуговок`, (n, p) => `Nopirkt plauktu: +${n} vietas — ${p} pogas`],
    bought: ['New shelf!', 'Новая полка!', 'Jauns plaukts!'], maxed: ['All shelves are bought.', 'Все полки куплены.', 'Visi plaukti nopirkti.'],
    poor: ['Not enough buttons.', 'Не хватает пуговок.', 'Nepietiek pogu.'], err: ['Something went wrong. Try again.', 'Что-то не так. Попробуйте ещё раз.', 'Kaut kas nogāja greizi. Mēģini vēlreiz.'],
    no: ['Not now', 'Не сейчас', 'Ne tagad'], sell: ['Sell', 'Продать', 'Pārdot'], market: ['Potion exchange', 'Биржа зелий', 'Dziru birža'],
  };
  const t = (k, ...a) => { const v = T[k][L]; return typeof v === 'function' ? v(...a) : v; };
  const css = `.brw-book{display:grid;grid-template-columns:1fr 1fr;gap:0;flex:1;background:#E8D6AE;box-shadow:0 0 0 3px #6B4330,0 0 0 5px #2A1B2E}
  .brw-page{padding:10px;display:flex;flex-direction:column;gap:8px;background:#FBF1DA;box-shadow:inset -6px 0 0 -3px #E8D6AE}
  .brw-page+.brw-page{box-shadow:inset 6px 0 0 -3px #E8D6AE;border-left:2px dashed #CDB792}
  .brw-rec{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:center;padding:4px 0;border-bottom:1px dotted #CDB792}
  .brw-rec .brw-bt{grid-row:span 3}.brw-rec b{font:800 14px/1.15 'Fredoka','Karla',sans-serif}.brw-rec small{font-size:11px;opacity:.75}
  .brw-rec.fail{opacity:.55}.brw-rec .brw-ings{display:flex;flex-wrap:wrap;gap:3px;align-items:center;font:700 11px 'Karla',sans-serif}
  .brw-pg{display:flex;align-items:center;justify-content:center;gap:12px}
  .brw-sh{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}
  .brw-cell{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;height:96px;padding:4px 2px;border:0;cursor:pointer;background:#6B4330;color:#F4E6C8;
    box-shadow:0 0 0 2px #2A1B2E,inset 0 -6px 0 #4A2C22,inset 0 2px 0 #8C5B3F;font:700 10px/1.1 'Karla',sans-serif;text-align:center}
  .brw-cell i{position:absolute;right:3px;top:3px;font-style:normal;font:800 11px/1 'Karla',sans-serif;background:#F4E6C8;color:#2A1B2E;padding:1px 3px;box-shadow:0 0 0 1px #2A1B2E}
  .brw-cell.off{cursor:default;background:#4A2C22;opacity:.7}.brw-cell.on{outline:3px solid #E9C14A;outline-offset:1px}
  .brw-cell span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:100%}
  .brw-lock{width:24px;image-rendering:pixelated}
  @media (max-width:760px){.brw-book{grid-template-columns:1fr}.brw-page+.brw-page{border-left:0;border-top:2px dashed #CDB792}.brw-sh{grid-template-columns:repeat(auto-fill,minmax(62px,1fr))}.brw-cell{height:84px}}`;
  if (!document.getElementById('brw-book-css')) { const st = document.createElement('style'); st.id = 'brw-book-css'; st.textContent = css; document.head.append(st); }
  const X = window.PPPix;
  const lock = () => { const g = X.grid(9, 10); g.stamp(['..aaaaa..', '.a.....a.', '.a.....a.', 'bbbbbbbbb', 'bcccccccb', 'bccc.cccb', 'bccc.cccb', 'bcccccccb', 'bbbbbbbbb'], 0, 0, { a: '#B3AAB8', b: '#B8862E', c: '#E9C14A' }); g.outline(X.INK); const c = g.canvas(); c.className = 'brw-lock'; return c; };

  // ---------- книга рецептов ----------
  let page = 0;
  function book(api, d0) {
    const d = d0 || data(), list = (d.book || []).slice().sort((a, b) => (b.rarity > 0) - (a.rarity > 0) || (b.created_at || 0) - (a.created_at || 0));
    const okN = list.filter(r => r.rarity > 0).length;
    const p = panel(api, t('book'), t('found', okN));
    if (!list.length) { p.body.innerHTML = `<p>${esc(t('empty'))}</p>`; return p; }
    const per = matchMedia('(max-width: 760px)').matches ? 4 : 8, pages = Math.ceil(list.length / per);
    const draw = () => {
      page = Math.max(0, Math.min(pages - 1, page));
      p.body.innerHTML = `<div class="brw-book"><div class="brw-page"></div><div class="brw-page"></div></div>
        <div class="brw-pg"><button type="button" class="brw-btn" data-d="-1" aria-label="${t('prev')}"${page ? '' : ' disabled'}>‹</button><span>${t('page', page + 1, pages)}</span><button type="button" class="brw-btn" data-d="1" aria-label="${t('next')}"${page < pages - 1 ? '' : ' disabled'}>›</button></div>`;
      const side = p.body.querySelectorAll('.brw-page'), part = list.slice(page * per, page * per + per);
      part.forEach((r, i) => {
        const el = document.createElement('div'); el.className = 'brw-rec' + (r.rarity ? '' : ' fail');
        el.append(bottleCv(r, 2));
        el.insertAdjacentHTML('beforeend', `<b>${esc(r.rarity ? nameOf(r.recipe) : rarName(0))}</b>`);
        const ings = document.createElement('div'); ings.className = 'brw-ings';
        ingsOf(r.recipe).forEach(([id, n], j) => { if (j && !r.recipe.startsWith('old:')) ings.insertAdjacentHTML('beforeend', '›'); ings.append(icon(id, 22)); if (n > 1) ings.insertAdjacentHTML('beforeend', '×' + n); });
        el.append(ings);
        const foot = document.createElement('small'); if (r.rarity) { foot.append(stars(r.rarity, 1.5)); foot.insertAdjacentHTML('beforeend', ' '); }
        foot.insertAdjacentHTML('beforeend', esc([r.rarity ? rarName(r.rarity) : '', t('times', r.n || 1), r.recipe.startsWith('old:') ? t('old') : ''].filter(Boolean).join(' · ')));
        el.append(foot);
        side[i < per / 2 ? 0 : 1].append(el);
      });
      p.body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { page += +b.dataset.d; draw(); });
    };
    draw();
    return p;
  }

  // ---------- шкаф ----------
  function shelf(api, d0) {
    const d = d0 || data(), me = d.me || {}, cfg = d.cfg || {}, rows = d.shelf || [];
    const p = panel(api, t('shelf'), t('slots', rows.length, me.slots || 0));
    p.body.innerHTML = `${rows.length ? '' : `<p class="brw-note">${esc(t('shelfEmpty'))}</p>`}<div class="brw-sh"></div><div class="brw-row brw-buy"></div><div class="brw-row brw-mkt"></div>`;
    // биржа зелий (часть «Д», brew-market.js): кнопка открывает прилавок
    const mk = window.PPBrewUI && window.PPBrewUI.market, sell = recipe => () => { p.close(); mk(api, d, { recipe }); };
    if (mk) { const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn brw-plum'; b.textContent = t('market'); b.onclick = sell(null); p.body.querySelector('.brw-mkt').append(b); }
    const grid = p.body.querySelector('.brw-sh');
    for (let i = 0; i < Math.max(me.slots || 0, rows.length); i++) {
      const r = rows[i], c = document.createElement('button'); c.type = 'button'; c.className = 'brw-cell' + (r ? '' : ' off');
      if (r) {
        c.append(bottleCv(r, 2)); c.insertAdjacentHTML('beforeend', `<span>${esc(nameOf(r.recipe))}</span><i>${r.n}</i>`); c.title = nameOf(r.recipe) + ' · ' + rarName(r.rarity);
        c.onclick = () => ask(p, esc(t('drinkAsk', nameOf(r.recipe))), [[t('drink'), 'brw-go', async () => {
          const x = await post('drink', { recipe: r.recipe });
          if (x.error) { api.say(t('err')); return; }
          api.bird.act('happy', 1200, 'happy'); api.say(t('drank', x.xp));
          const nd = await reload(); if (nd) shelf(api, nd);
        }], ...(mk ? [[t('sell'), 'brw-plum', sell(r.recipe)]] : []), [t('no'), '']]);
      } else c.disabled = true;
      grid.append(c);
    }
    // ещё не открытые места — с замочком (как в комнате)
    for (let i = 0; i < (cfg.shelfMax > cfg.shelves ? cfg.shelfSlots || 0 : 0); i++) { const c = document.createElement('div'); c.className = 'brw-cell off'; c.append(lock()); grid.append(c); }
    const buy = p.body.querySelector('.brw-buy');
    if (cfg.shelfMax && cfg.shelves < cfg.shelfMax) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn brw-plum'; b.textContent = t('buy', cfg.shelfSlots, cfg.shelfPrice);
      b.disabled = (me.buttons || 0) < cfg.shelfPrice;
      b.onclick = async () => {
        b.disabled = true; const x = await post('shelf', { price: cfg.shelfPrice });
        if (x.error) { api.say(t(x.error === 'poor' ? 'poor' : 'err')); b.disabled = false; return; }
        api.say(t('bought')); api.bird.act('flap', 1200, 'happy');
        const nd = await reload(); if (nd) shelf(api, nd);
      };
      buy.append(b); if (b.disabled) buy.insertAdjacentHTML('beforeend', `<span class="brw-note">${esc(t('poor'))}</span>`);
    } else if (cfg.shelfMax) buy.innerHTML = `<span class="brw-note">${esc(t('maxed'))}</span>`;
    return p;
  }
  window.PPBrewUI = Object.assign(window.PPBrewUI || {}, { book, shelf });
})();
