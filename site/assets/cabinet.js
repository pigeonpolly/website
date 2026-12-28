/* «Мой кабинет» — свой профиль /bird/ (без ?nick=). sketch-wall.js renderPage() рисует профиль и шлёт pp:profile;
   здесь он раскладывается по вкладкам: 📚 Учёба (только если открыт хоть один учебник) · 🐦 Птичка и игры · ✉️ Письма · ⚙ Настройки. Чужой профиль — как был.
   Вкладка запоминается (localStorage pp-cab); /bird/#learn, #bird, #mail, #settings — сразу нужная; #room/#bag/#album — «Птичка и игры». */
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  const pre = ['', '/ru', '/lv'][L];
  const T = {
    study: ['Programming textbook', 'Учебник программирования', 'Programmēšanas mācību grāmata'],
    english: ['English course', 'Учебник английского', 'Angļu valodas kurss'],
    nederlands: ['Dutch course', 'Учебник нидерландского', 'Nīderlandiešu valodas kurss'],
    title: ['My space', 'Мой кабинет', 'Mans kabinets'],
    learn: ['📚 Learning', '📚 Учёба', '📚 Mācības'],
    bird: ['🐦 Bird & games', '🐦 Птичка и игры', '🐦 Putniņš un spēles'],
    mail: ['✉️ Letters', '✉️ Письма', '✉️ Vēstules'],
    acc: ['⚙ Settings', '⚙ Настройки', '⚙ Iestatījumi'],
    books: ['📘 My textbooks', '📘 Мои учебники', '📘 Manas mācību grāmatas'],
    norsk: ['Norwegian course', 'Учебник норвежского', 'Norvēģu valodas kurss'],
    norskpost: ['Polly’s Post: a Norwegian game', 'Почта Полли: игра на норвежском', 'Pollijas pasts: norvēģu valodas spēle'],
    norsklv: ['Norwegian A1 in Latvian', 'Норвежский A1 на латышском', 'Norvēģu valoda A1 latviski'],
    openBook: ['Open →', 'Открыть →', 'Atvērt →'],
    all: ['✓ Tick all', '✓ Отметить все', '✓ Atzīmēt visus'], none: ['Untick all', 'Снять все', 'Noņemt visus'],
    brew: ['🧪 Potion study', '🧪 Кабинет зельевара', '🧪 Zāļu kabinets'], soonB: ['Polly is still setting this up — very soon!', 'Полли ещё обустраивает это место — совсем скоро!', 'Pollijs vēl to iekārto — pavisam drīz!'],
    play: ['Games', 'Игры', 'Spēles'], shop: ['Bird market', 'Птичий рынок', 'Putnu tirgus'], flock: ['Other birds’ rooms', 'Комнаты других птичек', 'Citu putniņu istabas'],
  };
  const t = k => T[k][L];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TABS = ['learn', 'bird', 'mail', 'acc'];
  const HASH = { learn: 'learn', bird: 'bird', mail: 'mail', settings: 'acc', brew: 'brew' };
  // 🧪 кабинет зельевара (docs/brew.md): вкладка появляется, только если /api/brew отвечает on (флаг brewOn: пока — только админ)
  const brewReq = location.search.includes('nick=') ? Promise.resolve(null) : fetch('/api/brew', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).catch(() => null);
  let cur = null, root = null;
  try { cur = localStorage.getItem('pp-cab'); } catch (e) {}
  const h0 = location.hash.slice(1);
  if (HASH[h0]) cur = HASH[h0];
  if (['room', 'bag', 'album', 'gift'].includes(h0)) cur = 'bird';
  const asked = !!HASH[h0] || ['room', 'bag', 'album', 'gift'].includes(h0);
  if (!TABS.includes(cur) && cur !== 'brew') cur = 'bird';

  function show(k) {
    if (!TABS.includes(k)) return;
    cur = k;
    try { localStorage.setItem('pp-cab', k); } catch (e) {}
    if (!root) return;
    root.querySelectorAll('.cab-tabs [data-cab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.cab === k)));
    root.querySelectorAll('.cab-pane').forEach(p => { p.hidden = p.dataset.pane !== k; });
    if (k === 'bird') dispatchEvent(new Event('resize')); // комната мерит ширину
  }
  window.PPCab = { show };
  addEventListener('hashchange', () => { const k = HASH[location.hash.slice(1)]; if (k) show(k); });

  const who = () => window.PPWho ? Promise.resolve(window.PPWho) : fetch('/api/whoami', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).catch(() => null);

  // Учёба: 📘 учебники книжечками (какие открыты — /api/whoami); ни одного нет — вкладка спрятана
  const BOOK = { study: ['#2F5F6A', '/study/', '/images/books/textbook-programming.webp'], english: ['#22405F', '/english/', '/images/books/textbook-english.webp'], norsk: ['#8E2F3C', '/norsk/', '/images/books/textbook-norsk.webp'], norskpost: ['#1F5F74', '/norsk/post/', '/images/books/norsk-post.webp'], nederlands: ['#C8601E', '/nederlands/', '/images/books/textbook-nederlands.webp'], norsklv: ['#1F3B5A', '/norsk-lv/', '/images/books/textbook-norsk-lv.webp'] }; // norsklv — курс «Norsk A1 latviski» (docs/norsk-lv-a1.md): админу и птичкам из NORSK_LV_NICKS (worker), флаг whoami norsklv
  function learnPane(el, tab) {
    el.innerHTML = `<section class="cab-sec cab-books"><div class="cab-sh"><h2>${t('books')}</h2></div><div class="cab-body"></div></section>`;
    tab.hidden = true;
    who().then(w => {
      const u = (w && (w.user || w)) || {};
      const ks = Object.keys(BOOK).filter(k => k === 'norsklv' ? (u.admin || u.norsklv) : k === 'norskpost' ? u.norsk : u[k]);
      if (!ks.length) { if (cur === 'learn') show('bird'); return; }
      const b = el.querySelector('.cab-books'); tab.hidden = false;
      b.querySelector('.cab-body').innerHTML = '<div class="cab-shelf">' + ks.map(k => `<a class="cab-book" href="${BOOK[k][1]}" style="--bk:${BOOK[k][0]}"><span class="cab-bk-c"><img src="${BOOK[k][2]}" width="300" height="400" alt="${esc(t(k))}" loading="lazy" decoding="async"></span><em>${t('openBook')}</em></a>`).join('') + '</div>';
    });
  }

  document.addEventListener('pp:profile', e => {
    const page = document.getElementById('bird-profile');
    if (!page || !e.detail || !e.detail.mine) { document.body.classList.remove('cab-on'); return; }
    document.body.classList.add('cab-on');
    document.title = t('title') + ' · Pigeon Polly';
    const cr = document.querySelector('.crumbs'); if (cr) cr.hidden = true; // свой кабинет — не раздел «Стаи»
    const head = page.querySelector('.bp-head');
    const kids = [...page.children].filter(x => x !== head);
    const accAt = kids.findIndex(x => x.classList.contains('bp-acc'));
    const birdEls = accAt < 0 ? kids : kids.slice(0, accAt), accEls = accAt < 0 ? [] : kids.slice(accAt);
    const kick = document.createElement('p'); kick.className = 'cab-kick'; kick.textContent = t('title');
    head.querySelector('.bp-who').prepend(kick);
    root = document.createElement('div'); root.className = 'cab';
    root.innerHTML = `<div class="cab-tabs" role="tablist">${TABS.map(k => `<button type="button" role="tab" data-cab="${k}">${t(k)}</button>`).join('')}</div>`
      + TABS.map(k => `<div class="cab-pane" data-pane="${k}" role="tabpanel"></div>`).join('');
    head.after(root);
    const pane = k => root.querySelector(`[data-pane="${k}"]`);
    learnPane(pane('learn'), root.querySelector('[data-cab="learn"]'));
    const quick = document.createElement('div'); quick.className = 'cab-row cab-quick';
    quick.innerHTML = `<a class="cab-pill" href="${pre}/games/">🎮 ${t('play')}</a><a class="cab-pill" href="${pre}/shop/">🛍 ${t('shop')}</a><a class="cab-pill" href="${pre}/flock/">🏠 ${t('flock')}</a>`;
    pane('bird').append(quick, ...birdEls);
    pane('mail').innerHTML = `<div class="cab-mail"><div class="cab-col" data-my-news></div><div class="cab-col" data-fn="site"></div><div class="cab-col" data-fn="rooms"></div></div>`;
    if (window.PPNews && window.PPNews.inline) window.PPNews.inline();
    if (window.PPFlockNews) { window.PPFlockNews.mount(pane('mail').querySelector('[data-fn="site"]'), { limit: 5, view: 'site' }); window.PPFlockNews.mount(pane('mail').querySelector('[data-fn="rooms"]'), { limit: 5, view: 'rooms' }); }
    pane('acc').append(...accEls);
    const mb = pane('acc').querySelector('#mail'); // письма с сайта: «Отметить все» / «Снять все» одной кнопкой
    if (mb) {
      const all = document.createElement('button'); all.type = 'button'; all.className = 'cab-all';
      const boxes = () => [...mb.querySelectorAll('input[type=checkbox]')];
      const label = () => { all.textContent = boxes().every(b => b.checked) ? t('none') : t('all'); };
      all.onclick = () => {
        const on = !boxes().every(b => b.checked);
        const dm = [...mb.querySelectorAll('[data-mail]')];
        dm.forEach(b => { b.checked = on; });
        if (dm[0]) dm[0].dispatchEvent(new Event('change')); // sketch-wall сохраняет все три галочки разом
        mb.querySelectorAll('input:not([data-mail])').forEach(b => { if (b.checked !== on) { b.checked = on; b.dispatchEvent(new Event('change')); } });
        label();
      };
      mb.addEventListener('change', label); label();
      mb.querySelector('legend').after(all);
    }
    root.querySelectorAll('.cab-tabs [data-cab]').forEach(b => b.onclick = () => { show(b.dataset.cab); history.replaceState(null, '', location.pathname + location.search); });
    show(cur);
    brewReq.then(d => { if (d && d.on && window.PPBrewRoom) brewTab(d, !asked, e.detail.pr); });
  });
  // части игры регистрируют себя сами: window.PPBrewUI[ключ] = (api, data) => …  (котёл — cauldron, книга — book, шкаф — shelf, сумка — bag,
  // карта — map, игры — games, комнаты — door, стая — flock); нет своей — запасное поведение ниже. Так части не правят cabinet.js.
  const brewOn = def => Object.fromEntries(Object.keys(def).map(k => [k, api => { const f = window.PPBrewUI && window.PPBrewUI[k]; if (f) return f(api, window.PPBrew && window.PPBrew.data); if (def[k]) def[k](api); }]));
  function brewTab(d, open, pr) {
    TABS.unshift('brew');
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.cab = 'brew'; b.textContent = t('brew');
    b.onclick = () => { show('brew'); history.replaceState(null, '', location.pathname + location.search); };
    root.querySelector('.cab-tabs').prepend(b);
    const pane = document.createElement('div'); pane.className = 'cab-pane cab-brew'; pane.dataset.pane = 'brew'; pane.setAttribute('role', 'tabpanel');
    root.querySelector('.cab-tabs').after(pane);
    const box = document.createElement('div'); pane.append(box);
    const pre2 = pre;
    const soon = api => api.say(t('soonB'));
    const me = d.me;
    const api = window.PPBrewRoom.mount(box, { id: me.id, avatar: (pr && pr.avatar) || null, cat: me.cats ? { id: 10 } : null,
      state: { level: me.level, xp: me.xp, need: me.need, slots: me.slots, shelf: [], cauldron: { dirt: Math.min(10, me.dirt || 0) } },
      on: brewOn({ cauldron: soon, book: soon, shelf: soon, bag: soon, window: null, bird: null,
        door: () => show('bird'), games: () => { location.href = pre2 + '/games/'; }, map: () => { location.href = pre2 + '/wobbleland/'; }, flock: () => { location.href = pre2 + '/flock/'; } }) });
    // шкаф: вид бутылочки — PPBrewUI.look(строка шкафа) из части «Котёл», пока её нет — цвет и форма по хэшу рецепта
    const look = r => (window.PPBrewUI && window.PPBrewUI.look) ? window.PPBrewUI.look(r) : (() => { let hh = 0; for (const ch of r.recipe) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0; return { color: ['#E07B5A', '#7FA3E8', '#C98AD8', '#6FBF73', '#F2C230', '#EE7DB0', '#5FC8C0', '#B8452E', '#8E7BE0', '#A8D05A', '#F08A24', '#4A7BD8'][hh % 12], shape: r.rarity >= 5 ? 3 : hh % 3 }; })();
    const toState = x => ({ level: x.me.level, xp: x.me.xp, need: x.me.need, slots: x.me.slots, shelf: (x.shelf || []).map(r => Object.assign({ n: r.n, rare: r.rarity }, look(r))), cauldron: { dirt: Math.min(10, x.me.dirt || 0) } });
    window.PPBrew = { api, data: d, toState,
      reload: () => fetch('/api/brew', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(x => { if (x && x.on) { window.PPBrew.data = x; api.setState(toState(x)); } return x; }) };
    api.setState(toState(d));
    if (window.PPBrewMusic) window.PPBrewMusic.mount(api); // музыка и кнопка звука (brew-music.js)
    if (open || cur === 'brew') show('brew');
  }
})();
