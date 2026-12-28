// Редизайн 2.0 (/preview/): сезон (по дате, кнопки в шапке), меню ☰, вход, папка Лаборатории, блог на живых данных.
(function () {
  const html = document.documentElement, lang = html.lang || 'en', L = { en: 0, ru: 1, lv: 2 }[lang] ?? 0;
  const pre = lang === 'en' ? '' : '/' + lang;
  const COL = { winter: '#9E1B22', spring: '#BE2F3A', summer: '#1F7FAE', autumn: '#22405F' };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function season(s, save) {
    if (!COL[s]) return;
    html.setAttribute('data-season', s);
    if (save) try { localStorage.setItem('pp_season', s); } catch (e) {}
    document.querySelectorAll('.switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s ? 'true' : 'false'));
    document.querySelectorAll('.sea-b i').forEach(i => { i.style.background = COL[s]; });
  }
  document.querySelectorAll('.switch button').forEach(b => {
    (b.querySelector('i') || b).style.background = COL[b.dataset.s];
    b.addEventListener('click', () => { season(b.dataset.s, true); seaMenu(false); });
  });
  // выбор сезона в шапке: один кружок текущего сезона, по нажатию — список из 4
  const seaB = document.querySelector('.sea-b'), seaM = document.getElementById('sea-m');
  function seaMenu(open) { if (!seaB || !seaM) return; seaM.hidden = !open; seaB.setAttribute('aria-expanded', String(open)); }
  if (seaB && seaM) {
    seaB.addEventListener('click', e => { e.stopPropagation(); seaMenu(seaM.hidden); });
    document.addEventListener('click', e => { if (!seaM.hidden && !e.target.closest('.sea2')) seaMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !seaM.hidden) { seaMenu(false); seaB.focus(); } });
  }
  season(html.getAttribute('data-season'));
  // выбор языка в шапке: кнопка текущего языка, по нажатию — список из 3
  const langB = document.querySelector('.lang-b'), langM = document.getElementById('lang-m');
  if (langB && langM) {
    const langMenu = open => { langM.hidden = !open; langB.setAttribute('aria-expanded', String(open)); };
    langB.addEventListener('click', e => { e.stopPropagation(); seaMenu(false); langMenu(langM.hidden); });
    seaB && seaB.addEventListener('click', () => langMenu(false));
    document.addEventListener('click', e => { if (!langM.hidden && !e.target.closest('.lang2')) langMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !langM.hidden) { langMenu(false); langB.focus(); } });
  }

  // меню на телефоне
  const burger = document.querySelector('.burger'), drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => { const o = drawer.hidden; drawer.hidden = !o; burger.setAttribute('aria-expanded', String(o)); burger.textContent = o ? '✕' : '☰'; });
    drawer.addEventListener('click', e => { if (e.target.closest('a')) { drawer.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.textContent = '☰'; } });
  }

  // шапка не помещается (у вошедшей птички справа корзина, колокольчик, пуговки): сначала плотнее (.snug), если мало — меню в ☰ (.tight), v2-shell.css
  const hd = document.querySelector('.hd2'), lgo = hd && hd.querySelector('.lg'), nv = hd && hd.querySelector('.nv'), hrr = hd && hd.querySelector('.hr');
  if (hd && lgo && nv && hrr) {
    const fit = () => {
      hd.classList.remove('snug', 'tight');
      if (getComputedStyle(nv).display === 'none') return;
      const w = hd.querySelector('.w');
      const over = () => lgo.getBoundingClientRect().right + 24 > nv.getBoundingClientRect().left || hrr.getBoundingClientRect().right > w.getBoundingClientRect().right - (parseFloat(getComputedStyle(w).paddingRight) || 0) + 1;
      if (over()) { hd.classList.add('snug'); if (over()) { hd.classList.remove('snug'); hd.classList.add('tight'); } }
    };
    fit(); addEventListener('resize', fit); addEventListener('load', fit);
    if (document.fonts) document.fonts.ready.then(fit);
    new MutationObserver(fit).observe(hrr, { childList: true, subtree: true, characterData: true });
  }

  // текущий раздел в шапке
  const here = location.pathname.replace(/^\/(ru|lv)\//, '/');
  document.querySelectorAll('.nv a, .drawer a').forEach(a => { const p = a.pathname.replace(/^\/(ru|lv)\//, '/'); if (p !== '/' && p !== '/preview/' && here.startsWith(p)) a.setAttribute('aria-current', 'page'); });
  // комнаты в шапке: на компьютере список открывается наведением (v2-shell.css), нажатием — тоже (телефон, планшет, клавиатура)
  const rooms = [...document.querySelectorAll('.nv .nr')];
  const shut = except => rooms.forEach(r => { if (r !== except) { r.classList.remove('on'); r.querySelector('.nr-b').setAttribute('aria-expanded', 'false'); } });
  rooms.forEach(r => {
    const b = r.querySelector('.nr-b');
    if (r.querySelector('.nr-d a[aria-current]')) b.setAttribute('aria-current', 'true');
    // пункт-ссылка (Скетчбук, Игры): с мышью — сразу переход, список открывается наведением; на сенсорном экране первое касание открывает список, второе — переход
    b.addEventListener('click', e => {
      if (!r.querySelector('.nr-d')) return;
      if (b.tagName === 'A' && (matchMedia('(hover: hover)').matches || r.classList.contains('on'))) return;
      e.preventDefault();
      const o = !r.classList.contains('on'); shut(r); r.classList.toggle('on', o); r.classList.toggle('off', !o); b.setAttribute('aria-expanded', String(o));
    });
    r.addEventListener('mouseleave', () => r.classList.remove('off'));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nv .nr')) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  document.querySelectorAll('.drawer details.dr-nr').forEach(d => { if (d.querySelector('a[aria-current]')) d.open = true; });
  // Полли со связкой ключей (polly.js PollyPet.keys) прилетает к открытому кабинету и улетает в угол, когда он закрылся
  const keys = el => { if (window.PollyPet && PollyPet.keys) PollyPet.keys(el); };
  const sync = () => requestAnimationFrame(() => {
    const d = [...document.querySelectorAll('.nv .nr-d')].find(e => getComputedStyle(e).display !== 'none' && e.offsetParent);
    const dr = document.getElementById('drawer'), sm = dr && !dr.hidden && getComputedStyle(dr).display !== 'none' && dr.querySelector('details.dr-nr[open] > summary');
    keys(d || sm || null);
  });
  rooms.forEach(r => { r.addEventListener('mouseenter', sync); r.addEventListener('mouseleave', sync); r.addEventListener('focusin', sync); r.addEventListener('focusout', sync); });
  document.addEventListener('click', () => setTimeout(sync, 0));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setTimeout(sync, 0); });

  // папка Лаборатории: на телефоне открывается нажатием
  const fold = document.querySelector('.fold');
  if (fold) fold.querySelector('.cv').addEventListener('click', () => fold.classList.add('open'));

  // номер версии сайта в подвале (видно всем); если на сервере уже новее — подсказка обновить страницу
  const verEl = document.querySelector('.ft2 .ver');
  if (verEl) fetch('/assets/version.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(v => {
    if (v && v.n > +verEl.dataset.ver) verEl.textContent += ' · ' + ['on server: v', 'на сервере: v', 'serverī: v'][L] + v.n + ' — ' + ['reload', 'обнови страницу', 'pārlādē'][L];
    else if (v) verEl.textContent += ' ✓';
  }).catch(() => {});

  // вход: вошедшему — птичка и ник (→ профиль), гостю — «Войти» (окно входа на старых страницах, /games/#signin)
  const acct = document.getElementById('acct2');
  if (acct) fetch('/api/whoami', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(d => {
    const u = d && d.user;
    if (!u) { acct.textContent = ['Sign in', 'Войти', 'Ienākt'][L]; return; }
    acct.href = pre + '/bird/'; // «Мой кабинет» (cabinet.js)
    acct.innerHTML = `<canvas width="28" height="26" aria-hidden="true"></canvas><span>${esc(u.nick || ['My bird', 'Моя птичка', 'Mans putniņš'][L])}</span>`;
    const draw = () => { if (!window.PPBirds) return; try { acct.querySelector('canvas').getContext('2d').drawImage(window.PPBirds.sprite(window.PPBirds.dress(window.PPBirds.looks(u.id), u.avatar), 0), 0, 0); } catch (e) {} };
    if (window.PPBirds) draw(); else addEventListener('load', draw);
  }).catch(() => {});

  // книги, добавленные в кабинете «📘 Книги» (/api/v2/guides, worker/guides.js): новые — первыми
  const G = { pdf: ['Free PDF', 'Бесплатный PDF', 'Bezmaksas PDF'], dl: ['Download free →', 'Скачать бесплатно →', 'Lejupielādēt bez maksas →'], amz: ['Amazon', 'Amazon', 'Amazon'], onAmz: ['On Amazon →', 'На Amazon →', 'Amazon →'], guide: ['Book', 'Книга', 'Grāmata'], soon: ['Soon', 'Скоро', 'Drīzumā'], soonB: ['Coming soon', 'Скоро выйдет', 'Drīzumā'], open: ['Open →', 'Открыть →', 'Atvērt →'] };
  const tOf = x => (x.t && (x.t[lang] || x.t.en || x.t.ru || x.t.lv)) || '';
  const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
  if (document.querySelector('.shelf, .books')) fetch('/api/v2/guides', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(d => {
    const books = (d && d.items) || [];
    // /books/: полка — новые книги первыми
    const shelf = document.querySelector('.shelf');
    if (shelf && books.length) shelf.insertAdjacentHTML('afterbegin', books.map(x => {
      const k = x.soon ? ['soon', G.soonB[L], x.url ? G.open[L] : G.soon[L]] : x.free ? ['free', G.pdf[L], G.dl[L]] : /amazon\.|a\.co\//.test(x.url) ? ['buy', G.amz[L], G.onAmz[L]] : ['buy', G.guide[L], G.open[L]];
      return `<a class="gb ${k[0]}"${x.url ? ` href="${esc(x.url)}"${ext(x.url)}` : ''}><span class="cvr"><img src="${esc(x.cover)}" alt="" loading="lazy"></span><span class="lbl2">${k[1]}</span><b>${esc(tOf(x))}</b><span class="go">${k[2]}</span></a>`;
    }).join(''));
    // главная: блок «Книги» — три обложки, новые первыми
    const bk = document.querySelector('.books');
    if (bk && books.length) {
      const old = [...bk.querySelectorAll('a[class^="b"]')];
      const add = books.slice(0, 3).map(x => { const a = document.createElement('a'); if (x.url) a.href = x.url; if (/^https?:/.test(x.url)) { a.target = '_blank'; a.rel = 'noopener'; } a.innerHTML = (x.soon ? `<span class="lbl">${G.soon[L]}</span>` : '') + `<img src="${esc(x.cover)}" alt="${esc(tOf(x))}" loading="lazy">`; return a; });
      const all = [...add, ...old].slice(0, 3);
      old.forEach(a => { if (!all.includes(a)) a.remove(); });
      const hand = bk.querySelector('.hand');
      all.forEach((a, i) => { a.className = 'b' + i; bk.insertBefore(a, hand || null); });
    }
  }).catch(() => {});

  // «Войти»: окно входа прямо здесь, без перехода на другую страницу
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#signin"]');
    if (!a || !window.PPAccount) return;
    e.preventDefault(); window.scrollTo({ top: 0, behavior: 'instant' }); // окно входа крепится к шапке — сначала наверх
    window.PPAccount.openSignIn();
  });

  // своя статистика посетителей (как в site.js)
  try {
    // на страницах со старыми скриптами (src/layout-v2-lab.html) посещение уже считает site.js
    if (!navigator.webdriver && !/^(localhost|127\.)/.test(location.hostname) && !document.querySelector('script[src*="/assets/site.js"]')) {
      // в который по счёту день этот браузер на сайте: только счётчик дней в localStorage, без id и cookie (новые / вернувшиеся в аналитике)
      const vk = (() => { try { const t = new Date().toLocaleDateString('sv-SE'), s = JSON.parse(localStorage.getItem('pp-vd') || 'null') || { d: '', n: 0 }; if (s.d !== t) { s.d = t; s.n = (s.n || 0) + 1; localStorage.setItem('pp-vd', JSON.stringify(s)); } return s.n; } catch (e) { return 0; } })();
      const body = JSON.stringify({ p: location.pathname, r: document.referrer, u: {}, w: screen.width, t: navigator.maxTouchPoints > 1, k: vk });
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/hit', new Blob([body], { type: 'application/json' })))) fetch('/api/hit', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
    }
  } catch (e) {}

  // время на странице: сколько секунд вкладка была на виду — кабинет → «📊 Аналитика» (worker/analytics.js stayHit)
  try {
    if (!window.PPStay && !navigator.webdriver && !(/^(localhost|127\.)/.test(location.hostname) && !/[?&]track=1/.test(location.search))) {
      window.PPStay = 1;
      let sec = 0, shown = document.visibilityState === 'visible' ? Date.now() : 0, sent = 0;
      const send = () => {
        if (shown) { sec += (Date.now() - shown) / 1000; shown = document.visibilityState === 'visible' ? Date.now() : 0; }
        const t = Math.round(Math.min(sec, 3600)); if (t < 1 || t === sent) return; sent = t;
        const body = JSON.stringify({ e: 't', p: location.pathname, t });
        if (!(navigator.sendBeacon && navigator.sendBeacon('/api/hit', new Blob([body], { type: 'application/json' })))) fetch('/api/hit', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
      };
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); else shown = Date.now(); });
      addEventListener('pagehide', send);
    }
  } catch (e) { /* статистика не должна ломать сайт */ }

  // нажатие на ссылку книги на Amazon — для «🗓 Недели» в кабинете (worker/week.js); один обработчик на страницу
  try {
    if (!window.PPOut && !navigator.webdriver && !/^(localhost|127\.)/.test(location.hostname)) {
      window.PPOut = 1;
      document.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
        let h = ''; try { h = new URL(a.href, location.href).hostname.replace(/^www\./, ''); } catch (x) { return; }
        if (!/(^|\.)amazon\.[a-z.]+$|^a\.co$/.test(h)) return;
        const body = JSON.stringify({ o: 'amazon', p: location.pathname, h: a.href });
        if (!(navigator.sendBeacon && navigator.sendBeacon('/api/hit', new Blob([body], { type: 'application/json' })))) fetch('/api/hit', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
      }, true);
    }
  } catch (e) { /* статистика не должна ломать сайт */ }
})();
