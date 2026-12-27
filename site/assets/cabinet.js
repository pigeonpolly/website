/* «Мой кабинет» — свой профиль /bird/ (без ?nick=). sketch-wall.js renderPage() рисует профиль и шлёт pp:profile;
   здесь он раскладывается по вкладкам: 📚 Учёба · 🐦 Птичка и игры · ✉️ Письма · ⚙ Настройки. Чужой профиль — как был.
   Вкладка запоминается (localStorage pp-cab); /bird/#learn, #bird, #mail, #settings — сразу нужная; #room/#bag/#album — «Птичка и игры». */
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  const pre = ['', '/ru', '/lv'][L];
  const T = {
    title: ['My space', 'Мой кабинет', 'Mans kabinets'],
    learn: ['📚 Learning', '📚 Учёба', '📚 Mācības'],
    bird: ['🐦 Bird & games', '🐦 Птичка и игры', '🐦 Putniņš un spēles'],
    mail: ['✉️ Letters', '✉️ Письма', '✉️ Vēstules'],
    acc: ['⚙ Settings', '⚙ Настройки', '⚙ Iestatījumi'],
    vipT: ['Watercolour review', 'Обзор акварели', 'Akvareļu apskats'],
    watch: ['▶ Watch', '▶ Смотреть', '▶ Skatīties'],
    schT: ['See the World Like an Artist', 'Смотри на мир как художник', 'Skaties uz pasauli kā mākslinieks'],
    schS: n => [`Stamps: ${n} of 12`, `Печатей: ${n} из 12`, `Zīmogi: ${n} no 12`][L],
    schNew: ['Twelve small drawing lessons with a pixel diploma at the end', 'Двенадцать маленьких уроков рисования, в конце — пиксельный диплом', 'Divpadsmit mazas zīmēšanas nodarbības, beigās — pikseļu diploms'],
    schGo: ['Continue →', 'Продолжить →', 'Turpināt →'],
    schStart: ['Start →', 'Начать →', 'Sākt →'],
    dipT: ['📜 Diploma: See the World Like an Artist', '📜 Диплом: «Смотри на мир как художник»', '📜 Diploms: «Skaties uz pasauli kā mākslinieks»'],
    dipS: ['All twelve stamps are in. Your diploma lives here.', 'Все двенадцать печатей собраны. Твой диплом лежит здесь.', 'Visi divpadsmit zīmogi savākti. Tavs diploms glabājas šeit.'],
    dipGo: ['Open the diploma →', 'Открыть диплом →', 'Atvērt diplomu →'],
    books: ['📘 My textbooks', '📘 Мои учебники', '📘 Manas mācību grāmatas'],
    study: ['Programming textbook', 'Учебник программирования', 'Programmēšanas mācību grāmata'],
    english: ['English course', 'Учебник английского', 'Angļu valodas kurss'],
    norsk: ['Norwegian course', 'Учебник норвежского', 'Norvēģu valodas kurss'],
    norskpost: ['Polly’s Post: a Norwegian game', 'Почта Полли: игра на норвежском', 'Pollijas pasts: norvēģu valodas spēle'],
    nederlands: ['Dutch course', 'Учебник нидерландского', 'Nīderlandiešu valodas kurss'],
    norsklv: ['Norwegian A1 in Latvian', 'Норвежский A1 на латышском', 'Norvēģu valoda A1 latviski'],
    openBook: ['Open →', 'Открыть →', 'Atvērt →'],
    dips: ['📜 Diplomas', '📜 Дипломы', '📜 Diplomi'],
    dipNext: ['On the way to a diploma', 'На пути к диплому', 'Ceļā uz diplomu'],
    guidesH: ['🎬 Video lessons', '🎬 Видеоуроки', '🎬 Video nodarbības'],
    allT: ['All video lessons', 'Все видеоуроки', 'Visas video nodarbības'],
    allS: ['Free lessons and lessons for insiders — in one place', 'Бесплатные уроки и уроки для своих — в одном месте', 'Bezmaksas nodarbības un nodarbības saviem — vienuviet'],
    seeAll: ['See all →', 'Смотреть все →', 'Skatīt visus →'],
    gNew: ['New', 'Новое', 'Jaunākais'], gLast: ['Last watched', 'Последний просмотренный', 'Pēdējais skatītais'],
    gNext: ['Next to watch', 'Посмотреть дальше', 'Skaties tālāk'], gSeen: ['watched', 'просмотрено', 'skatīts'],
    vidT: ['Video lesson', 'Видеоурок', 'Video nodarbība'],
    pdf: ['Books →', 'Книги →', 'Grāmatas →'],
    soon: ['Courses and materials you get will appear here too.', 'Сюда же лягут курсы и материалы, которые у тебя появятся.', 'Šeit parādīsies arī tavi kursi un materiāli.'],
    all: ['✓ Tick all', '✓ Отметить все', '✓ Atzīmēt visus'], none: ['Untick all', 'Снять все', 'Noņemt visus'],
    brew: ['🧪 Potion study', '🧪 Кабинет зельевара', '🧪 Zāļu kabinets'], soonB: ['Polly is still setting this up — very soon!', 'Полли ещё обустраивает это место — совсем скоро!', 'Pollijs vēl to iekārto — pavisam drīz!'],
    play: ['Games', 'Игры', 'Spēles'], shop: ['Bird market', 'Птичий рынок', 'Putnu tirgus'], flock: ['Other birds’ rooms', 'Комнаты других птичек', 'Citu putniņu istabas'],
  };
  const t = k => T[k][L];
  const NAMES = [[/pepper|перец|перц/i, ['Pepper sketching', 'Скетч перца', 'Pipara skice']], [/caf[eé]|outdoor|кафе/i, ['Outdoor sketching in a cafe', 'Скетч на выезде: кафе', 'Skices ārpus mājām: kafejnīca']]]; // как в v2.js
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
  if (!TABS.includes(cur) && cur !== 'brew') cur = 'learn';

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

  // Учёба: 📘 учебники книжечками (если доступны) · 📜 дипломы (Школа Полли; пока не пройдена — печати) · 🎬 гайды:
  // новый и последний просмотренный (localStorage pp-yt-last — пишет v2.js при запуске видео на странице /learn/v/<id>/) + «Смотреть все» → /learn/
  const FREE_YT = ['eRa1uB_7s9U', 'VVvLZcIqUbM']; // как в src/pages/preview-learn.html, новое первым
  const INK = { t: ['Ink: Sketching Without Fear', 'Тушь: скетчинг без страха', 'Tuša: skicēšana bez bailēm'], s: ['Fifteen lessons from Alina’s ink book, stamps from Polly and a diploma', 'Пятнадцать уроков по книге Алины о туши, печати от Полли и диплом', 'Piecpadsmit nodarbības pēc Alīnas tušas grāmatas, Pollija zīmogi un diploms'] }; // курс туши в «📜 Дипломах»
  const BOOK = { study: ['#2F5F6A', '/study/', '/images/books/textbook-programming.webp'], english: ['#22405F', '/english/', '/images/books/textbook-english.webp'], norsk: ['#8E2F3C', '/norsk/', '/images/books/textbook-norsk.webp'], norskpost: ['#1F5F74', '/norsk/post/', '/images/books/norsk-post.webp'], nederlands: ['#C8601E', '/nederlands/', '/images/books/textbook-nederlands.webp'], norsklv: ['#1F3B5A', '/norsk-lv/', '/images/books/textbook-norsk-lv.webp'] }; // norsklv — курс «Norsk A1 latviski» (docs/norsk-lv-a1.md): админу и птичкам из NORSK_LV_NICKS (worker), флаг whoami norsklv
  const sec = (k, h, more) => `<section class="cab-sec cab-${k}"${k === 'books' ? ' hidden' : ''}><div class="cab-sh"><h2>${h}</h2>${more || ''}</div><div class="cab-body"></div></section>`;
  function learnPane(el) {
    el.innerHTML = sec('books', t('books'))
      + sec('dips', t('dips'))
      + sec('guides', t('guidesH'))
      + `<p class="cab-soon">${t('soon')} <a href="${pre}/books/">${t('pdf')}</a></p>`;
    const dips = el.querySelector('.cab-dips .cab-body'), guides = el.querySelector('.cab-guides .cab-body');
    dips.innerHTML = `<div class="cab-card cab-school"><span class="cab-k">${t('schT')}</span><b class="cab-sch-t">${t('schT')}</b><p class="cab-sch-s">${t('schNew')}</p>
        <div class="cab-stamps" aria-hidden="true">${'<i></i>'.repeat(12)}</div><a class="cab-btn" href="${pre}/polly-helps/#school">${t('schStart')}</a></div>`;
    fetch('/api/school?peek=1&lang=' + ['en', 'ru', 'lv'][L], { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(d => {
      if (!d || !d.me) return;
      const n = (d.works || []).filter(w => w.status === 'ok').length, box = dips.querySelector('.cab-school');
      box.querySelectorAll('.cab-stamps i').forEach((i, k) => i.classList.toggle('on', k < n));
      if (n >= 12) {
        box.classList.add('cab-dip');
        box.querySelector('.cab-sch-t').textContent = t('dipT'); box.querySelector('.cab-sch-s').textContent = t('dipS');
        const b = box.querySelector('.cab-btn'); b.href = pre + '/polly-helps/#diploma'; b.textContent = t('dipGo');
      } else if (n || (d.works || []).length) {
        box.querySelector('.cab-k').textContent = t('dipNext');
        box.querySelector('.cab-sch-s').textContent = T.schS(n);
        box.querySelector('.cab-btn').textContent = t('schGo');
      } else box.querySelector('.cab-k').textContent = t('dipNext');
    }).catch(() => {});
    // курс туши /ink/ (для своих, 15 уроков, docs/ink.md): печати из /api/school?course=ink
    const ink = document.createElement('div'); ink.className = 'cab-card cab-school';
    ink.innerHTML = `<span class="cab-k">${t('dipNext')}</span><b class="cab-sch-t">${INK.t[L]}</b><p class="cab-sch-s">${INK.s[L]}</p><div class="cab-stamps" aria-hidden="true">${'<i></i>'.repeat(15)}</div><a class="cab-btn" href="${pre}/ink/">${t('schStart')}</a>`;
    dips.append(ink);
    fetch('/api/school?peek=1&course=ink&lang=' + ['en', 'ru', 'lv'][L], { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(d => {
      if (!d || !d.me) return;
      const n = (d.works || []).filter(w => w.status === 'ok').length;
      ink.querySelectorAll('.cab-stamps i').forEach((i, k) => i.classList.toggle('on', k < n));
      if (n >= 15) { ink.classList.add('cab-dip'); ink.querySelector('.cab-sch-s').textContent = t('dipS'); const b = ink.querySelector('.cab-btn'); b.href = pre + '/ink/#diploma'; b.textContent = t('dipGo'); }
      else if ((d.works || []).length) { ink.querySelector('.cab-sch-s').textContent = [`Stamps: ${n} of 15`, `Печатей: ${n} из 15`, `Zīmogi: ${n} no 15`][L]; ink.querySelector('.cab-btn').textContent = t('schGo'); }
    }).catch(() => {});
    // гайды: VIP (вошедшим) новее бесплатных
    const get = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).catch(() => null);
    Promise.all([get('/api/v2/vip'), get('/api/v2/guides')]).then(([d, g]) => {
      const nm = x => (x.t && (x.t[['en', 'ru', 'lv'][L]] || x.t.en || x.t.ru)) || ''; // добавленные в кабинете «🎬 Видео и гайды» (worker/guides.js)
      const added = ((g && g.items) || []).filter(x => x.kind === 'video' && !x.vip && !x.soon && x.yt).map(x => ({ id: x.yt, cover: x.cover, name: nm(x) }));
      const vids = [...((d && d.videos) || []).map(v => ({ id: v.id, vip: 1, cover: v.cover, name: v.t ? nm(v) : '' })), ...added, ...FREE_YT.filter(id => !added.some(x => x.id === id)).map(id => ({ id }))];
      let last = null; try { last = localStorage.getItem('pp-yt-last'); } catch (e) {}
      const seen = vids.find(v => v.id === last && v !== vids[0]);
      const pick = [[vids[0], t('gNew')], seen ? [seen, t('gLast')] : [vids[1], t('gNext')]].filter(x => x[0]);
      if (last && last === vids[0].id) pick[0][1] = t('gNew') + ' · ' + t('gSeen');
      guides.innerHTML = '<div class="cab-grid">' + pick.map(([v, k]) => `<a class="cab-card cab-vid" href="${pre}/learn/v/${encodeURIComponent(v.id)}/" data-ytn="${v.id}">
        <span class="cab-cover"><img src="${v.cover || (v.vip ? '/images/v2/lesson-szmal.jpg' : `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`)}" alt="" loading="lazy"><i>▶</i></span>
        <span class="cab-k">${k}${v.vip ? ' · ' + ['For insiders', 'Для своих', 'Saviem'][L] : ''}</span><b>${esc(v.name || (v.vip ? t('vipT') : '…'))}</b><em>${t('watch')}</em></a>`).join('')
        + `<a class="cab-card cab-more" href="${pre}/learn/"><span class="cab-k">${t('guidesH').slice(3)}</span><b>${t('allT')}</b><p>${t('allS')}</p><em class="cab-go">${t('seeAll')}</em></a></div>`;
      guides.querySelectorAll('.cab-vid').forEach((a, i) => {
        if (pick[i][0].vip || pick[i][0].name) return;
        const b = a.querySelector('b'); b.textContent = t('vidT');
        fetch('/api/v2/yt?id=' + a.dataset.ytn).then(r => r.ok ? r.json() : null).then(x => {
          const tt = x && x.title; if (!tt) return;
          const nm = NAMES.find(n => n[0].test(tt)); b.textContent = nm ? nm[1][L] : tt;
        }).catch(() => {});
      });
    });
    who().then(w => {
      const u = w && (w.user || w); if (!u) return;
      const ks = Object.keys(BOOK).filter(k => k === 'norsklv' ? (u.admin || u.norsklv) : k === 'norskpost' ? u.norsk : u[k]);
      if (!ks.length) return;
      const b = el.querySelector('.cab-books'); b.hidden = false;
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
    learnPane(pane('learn'));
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
    if (open || cur === 'brew') show('brew');
  }
})();
