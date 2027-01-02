// Кабинет зельевара (docs/brew.md → «Всё внутри комнаты»): окно-в-комнате. Всё, что раньше уводило со страницы, открывается в рамке на всю сцену .brw.
// PPBrewUI.frame(api, {title, url | el, onClose}) → рамка: шапка как у окон котла/карты, ✕ / Esc / «← В кабинет»; на телефоне — во весь экран, как карта.
//   url — страница сайта в <iframe name="pp-brew" src="…?in=brew">: шаблон (src/layout-v2*.html) прячет там шапку, подвал и плавающие окна, ссылки остаются в рамке.
// PPBrewUI.flock(api) — стая в рамке: карточки-портреты (PPSkin.card, /api/birds), поиск, «Случайная птичка»; клик — комната птички (PPRoom.mount) в той же рамке.
// PPBrewUI.roomIn(api, {nick, onClose}) — комната в рамке (без nick — своя), «Соседняя комната», «В гости» (brew-door.js после анимации двери).
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0, pre = ['', '/ru', '/lv'][L];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = {
    back: ['← Back to the study', '← В кабинет', '← Uz kabinetu'],
    close: ['Close', 'Закрыть', 'Aizvērt'],
    flock: ['All birds', 'Все птички', 'Visi putniņi'],
    toFlock: ['← To the flock', '← К стае', '← Uz baru'],
    q: ['Find a bird by nickname', 'Найти птичку по нику', 'Atrast putniņu pēc segvārda'],
    random: ['Random bird', 'Случайная птичка', 'Nejaušs putniņš'],
    more: ['Show more', 'Показать ещё', 'Rādīt vēl'],
    none: ['No birds with this nickname.', 'Птичек с таким ником нет.', 'Putniņu ar tādu segvārdu nav.'],
    err: ['Could not load. Try again later.', 'Не удалось загрузить. Попробуй позже.', 'Neizdevās ielādēt. Pamēģini vēlāk.'],
    load: ['Loading…', 'Загружается…', 'Ielādē…'],
    mine: ['My room', 'Моя комната', 'Mana istaba'],
    next: ['Next room →', 'Соседняя комната →', 'Blakus istaba →'],
    visit: ['Visit a bird →', 'В гости →', 'Ciemos →'],
    locked: ['The other rooms are still locked — the house plan shows how to open them.', 'Остальные комнаты пока закрыты — на плане дома видно, как их открыть.', 'Pārējās istabas vēl ir slēgtas — mājas plānā redzams, kā tās atvērt.'],
  };
  const t = k => T[k][L];
  const SUFFIX = / · Pigeon Polly.*$/;

  function css() {
    if (document.getElementById('brf-css')) return;
    const s = document.createElement('style'); s.id = 'brf-css';
    s.textContent = `
@media (min-width: 761px) { .brw.brf-on { aspect-ratio: auto; height: min(88vh, 860px); min-height: 420px; } }
.brw.brf-on > :not(.brf) { visibility: hidden; }
.brf { position: absolute; inset: 0; z-index: 8; display: flex; font-family: 'Karla', system-ui, sans-serif; color: #2A1B2E; background: #2A1B2E; }
.brf-box { position: relative; flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; background: #6B2E4E;
  box-shadow: inset 0 0 0 3px #2A1B2E, inset 0 6px 0 #8E3B6E, inset 0 -7px 0 #4A1E36; }
.brf-top { flex: none; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-bottom: 3px solid #2A1B2E; background: repeating-linear-gradient(90deg, #6B2E4E 0 10px, #74335A 10px 20px); }
.brf-t { flex: 1; min-width: 0; font: 800 17px/1.15 'Fredoka', 'Karla', sans-serif; color: #FFF3A8; text-shadow: 2px 2px 0 #2A1B2E; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.brf button, .brf .brf-b { border: 0; cursor: pointer; padding: 8px 12px; background: #F4E6C8; color: #2A1B2E; font: 700 14px/1.2 'Karla', system-ui, sans-serif; text-decoration: none;
  box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #D9BE8E, inset 0 2px 0 #FFF6DA, 3px 3px 0 2px rgba(42, 27, 46, .35); border-radius: 0; }
.brf button:hover { transform: translateY(-1px); } .brf button:active { transform: translateY(1px); }
.brf button:focus-visible, .brf a:focus-visible, .brf input:focus-visible { outline: 3px solid #E9C14A; outline-offset: 3px; }
.brf button:disabled { opacity: .6; cursor: default; transform: none; }
.brf .brf-back { flex: none; background: #E9C14A; box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #B98E22, inset 0 2px 0 #FFF0A8, 3px 3px 0 2px rgba(42, 27, 46, .35); }
.brf .brf-x { flex: none; width: 36px; height: 36px; padding: 0; display: grid; place-items: center; }
.brf-x canvas { width: 18px; height: 18px; image-rendering: pixelated; }
.brf-nav { flex: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 10px; background: #4A1E36; border-bottom: 3px solid #2A1B2E; }
.brf-nav[hidden] { display: none; }
.brf-nav .brf-sub { background: #6B2E4E; color: #FFF6DA; box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #4A1F36, inset 0 2px 0 #8E4A6B, 3px 3px 0 2px rgba(42, 27, 46, .35); }
.brf-msg { flex-basis: 100%; margin: 2px 0 0; color: #FFF6DA; font-size: 13px; }
.brf-body { position: relative; flex: 1; min-height: 0; margin: 0 7px 7px; background: #FFF8E6; overflow: auto; -webkit-overflow-scrolling: touch; box-shadow: inset 0 0 0 2px #2A1B2E; }
.brf-body.brf-page { overflow: hidden; background: #FFFDF6; }
.brf-if { display: block; width: 100%; height: 100%; border: 0; background: #FFFDF6; }
.brf-wait { position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%); padding: 8px 14px; background: #F4E6C8; font-weight: 700; box-shadow: 0 0 0 2px #2A1B2E; }
.brf-wait[hidden] { display: none; }
.brf-pad { padding: 14px; }
.brf-fbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 14px; }
.brf-fbar input { flex: 1 1 200px; min-width: 0; padding: 9px 12px; border: 0; background: #fff; font: 600 15px 'Karla', sans-serif; box-shadow: 0 0 0 2px #2A1B2E, inset 0 2px 0 #E3CFA6; border-radius: 0; }
.brf-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 18px; padding: 4px; }
.brf-grid .brs-bird { cursor: pointer; }
.brf-plain { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px; background: #F4E6C8; color: #2A1B2E; text-decoration: none; font-weight: 700; box-shadow: 0 0 0 2px #2A1B2E; }
.brf-more { display: block; margin: 16px auto 4px; }
.brf .brf-more[hidden] { display: none; }
.brf-note { margin: 10px 0; font-weight: 700; text-align: center; }
.brf-room .room { margin: 0; }
.brf-fe { margin-top: 12px; }
@media (max-width: 760px) {
  .brf { position: fixed; z-index: 9990; }
  .brf-box { box-shadow: none; }
  .brf-top { padding: 6px 8px; gap: 8px; padding-top: max(6px, env(safe-area-inset-top)); }
  .brf-t { font-size: 15px; }
  .brf button, .brf .brf-b { padding: 8px 9px; font-size: 13px; }
  .brf-body { margin: 0; box-shadow: none; }
  .brf-nav button { flex: 1 1 auto; }
  .brf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  html.brf-lock, html.brf-lock body { overflow: hidden; }
}`;
    document.head.appendChild(s);
  }
  // пиксельный крестик, как у доски игр
  function cross() {
    const X = window.PPPix; if (!X) return document.createTextNode('✕');
    const g = X.grid(9, 9); for (let k = 1; k < 8; k++) { g.put(k, k, '#6B2E4E'); g.put(8 - k, k, '#6B2E4E'); g.put(k + 1, k, '#8E3B6E'); g.put(9 - k, k, '#8E3B6E'); }
    g.outline(X.INK, '#4A3050'); return g.canvas();
  }
  // адрес страницы сайта для рамки: тот же сайт, язык страницы, метка in=brew
  function inUrl(url) {
    const u = new URL(url, location.href);
    if (u.origin !== location.origin) return null;
    u.searchParams.set('in', 'brew'); return u.pathname + u.search + u.hash;
  }
  const profNick = href => { try { const u = new URL(href, location.href); return u.origin === location.origin && /\/bird\/$/.test(u.pathname) ? (u.searchParams.get('nick') || '').replace(/^@/, '') || null : null; } catch (e) { return null; } };

  let cur = null;
  function frame(api, o) {
    o = o || {};
    const host = api && api.el;
    if (!host) { if (o.url) location.href = o.url; return null; }
    css();
    if (cur) cur.close(true);
    host.querySelectorAll('.brwg, .brwm').forEach(x => x.remove()); // доска игр и карта — под рамкой не нужны
    const back = document.activeElement;
    const ov = document.createElement('div'); ov.className = 'brf'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `<div class="brf-box"><div class="brf-top"><button type="button" class="brf-back">${t('back')}</button><b class="brf-t"></b>
      <button type="button" class="brf-x" aria-label="${t('close')}" title="${t('close')}"></button></div><div class="brf-nav" hidden></div><div class="brf-body"></div></div>`;
    ov.querySelector('.brf-x').append(cross());
    const body = ov.querySelector('.brf-body'), nav = ov.querySelector('.brf-nav'), tl = ov.querySelector('.brf-t');
    host.classList.add('brf-on'); host.append(ov);
    document.documentElement.classList.add('brf-lock');
    const say = host.querySelector('.brw-say'); if (say) say.hidden = true;
    const F = { api, el: ov, body, closed: false, onClose: [] };
    F.title = s => { tl.textContent = s || ''; ov.setAttribute('aria-label', s || ''); };
    F.nav = list => { // [{label, on, cls}]
      nav.innerHTML = ''; (list || []).forEach(b => { const x = document.createElement('button'); x.type = 'button'; x.className = 'brf-sub ' + (b.cls || ''); x.textContent = b.label; x.onclick = e => b.on(e, x); nav.append(x); });
      const m = document.createElement('p'); m.className = 'brf-msg'; m.hidden = true; m.setAttribute('aria-live', 'polite'); nav.append(m);
      nav.hidden = !(list && list.length);
    };
    F.msg = s => { const m = nav.querySelector('.brf-msg'); if (m) { m.textContent = s || ''; m.hidden = !s; } };
    F.cleanup = null; // что убрать при смене содержимого (комната, iframe)
    const clear = () => { if (F.cleanup) { try { F.cleanup(); } catch (e) { /* ок */ } F.cleanup = null; } body.innerHTML = ''; body.classList.remove('brf-page'); body.scrollTop = 0; };
    // страница сайта в iframe
    F.page = (url, title) => {
      const src = inUrl(url); if (!src) { window.open(url, '_blank', 'noopener'); return; }
      clear(); F.nav(F.pageNav || []); F.title(title || '');
      body.classList.add('brf-page');
      body.innerHTML = `<iframe class="brf-if" name="pp-brew" title="${esc(title || '')}" allow="autoplay; fullscreen; clipboard-write"></iframe><span class="brf-wait">${t('load')}</span>`;
      const fr = body.querySelector('iframe'), w = body.querySelector('.brf-wait');
      let first = !!title; // первая страница — название от кнопки (на 3 языках), дальше — заголовок страницы
      fr.addEventListener('load', () => { w.hidden = true; if (first) { first = false; return; } try { const d = fr.contentDocument; const n = d && d.title ? d.title.replace(SUFFIX, '') : ''; if (n) F.title(n); } catch (e) { /* ок */ } });
      fr.src = src; F.iframe = fr;
    };
    // своё содержимое (HTML-элемент)
    F.show = (el, title) => { clear(); F.iframe = null; if (title != null) F.title(title); if (el) body.append(el); };
    // ссылки внутри своего содержимого: профиль птички → комната здесь же, другие страницы сайта → iframe здесь же
    body.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]'); if (!a || !body.contains(a) || a.target === '_blank' || a.hasAttribute('download') || e.defaultPrevented) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      const nick = profNick(a.href);
      if (nick != null) { e.preventDefault(); e.stopPropagation(); room(F, { nick, toFlock: F.fromFlock }); return; }
      const u = new URL(a.href, location.href); if (u.origin !== location.origin || /^\/(api|files)\//.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.hash && !u.search) return;
      e.preventDefault(); e.stopPropagation(); F.pageNav = []; F.page(u.href, '');
    });
    const onMsg = e => { if (e.origin !== location.origin || !e.data || !F.iframe || e.source !== F.iframe.contentWindow) return; if (e.data.pp === 'brew-close' || e.data.pp === 'brew-esc') F.close(); };
    const onKey = e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && !(e.target.closest && e.target.closest('.room-plan:not([hidden])'))) F.close(); };
    addEventListener('message', onMsg); document.addEventListener('keydown', onKey);
    F.close = quiet => {
      if (F.closed) return; F.closed = true;
      clear(); ov.remove(); host.classList.remove('brf-on'); document.documentElement.classList.remove('brf-lock');
      removeEventListener('message', onMsg); document.removeEventListener('keydown', onKey);
      if (cur === F) cur = null;
      F.onClose.forEach(f => { try { f(quiet); } catch (e) { /* ок */ } });
      if (o.onClose) try { o.onClose(quiet); } catch (e) { /* ок */ }
      if (!quiet && back && back.focus && back.isConnected) back.focus({ preventScroll: true });
    };
    ov.querySelector('.brf-back').onclick = () => F.close();
    ov.querySelector('.brf-x').onclick = () => F.close();
    cur = F;
    F.title(o.title || '');
    if (o.url) F.page(o.url, o.title); else if (o.el) F.show(o.el, o.title);
    // сцена в окне браузера сверху (на компьютере рамка выше сцены)
    if (innerWidth > 760) { const top = host.getBoundingClientRect().top; if (top < 0 || top > innerHeight * .35) scrollTo({ top: Math.max(0, top + scrollY - 70), behavior: 'auto' }); }
    ov.querySelector('.brf-back').focus({ preventScroll: true });
    return F;
  }

  // ---------- стая в рамке ----------
  function flock(api) {
    const F = frame(api, { title: t('flock') }); if (!F) return;
    list(F);
  }
  function list(F) {
    F.fromFlock = true;
    const box = document.createElement('div'); box.className = 'brf-pad brs-flock';
    box.innerHTML = `<div class="brf-fbar"><input type="search" class="brf-q" placeholder="${t('q')}" aria-label="${t('q')}" maxlength="40" autocomplete="off"><button type="button" class="brf-rnd">${t('random')}</button></div>
      <div class="brf-grid"></div><p class="brf-note" hidden></p><button type="button" class="brf-more" hidden>${t('more')}</button>`;
    F.nav([]); F.show(box, t('flock'));
    const grid = box.querySelector('.brf-grid'), note = box.querySelector('.brf-note'), more = box.querySelector('.brf-more');
    let q = '', next = 0, gen = 0, skin = false;
    const card = b => {
      if (skin && window.PPSkin) return window.PPSkin.card(b);
      const a = document.createElement('a'); a.className = 'brf-plain'; a.href = pre + '/bird/?nick=' + encodeURIComponent(b.nick);
      if (window.PPBirds) a.append(window.PPBirds.avatar(b.id, b.avatar, 64));
      a.insertAdjacentHTML('beforeend', `<b>@${esc(b.nick)}</b>`); return a;
    };
    async function load(reset) {
      const my = reset ? ++gen : gen; if (reset) next = 0;
      more.disabled = true;
      const u = new URLSearchParams({ sort: 'recent', offset: next }); if (q) u.set('q', q);
      let d; try { d = await fetch('/api/birds?' + u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : Promise.reject()); } catch (e) { if (my === gen) { note.textContent = t('err'); note.hidden = false; } return; }
      if (my !== gen || F.closed) return;
      if (reset) grid.innerHTML = '';
      (d.birds || []).forEach(b => grid.append(card(b)));
      next = d.next; more.hidden = !d.more; more.disabled = false;
      note.hidden = !!grid.children.length; note.textContent = q ? t('none') : '';
    }
    more.onclick = () => load(false);
    let qt; box.querySelector('.brf-q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value.trim().replace(/^@/, ''); load(true); }, 300); });
    box.querySelector('.brf-rnd').onclick = e => visit(F, e.currentTarget, true);
    (window.PPSkin ? window.PPSkin.ready : Promise.resolve(false)).then(on => { skin = !!on; load(true); });
  }
  // «В гости» / «Случайная птичка»: как кнопка в стае — /api/birds?random=1
  async function visit(F, btn, toFlock) {
    if (btn) btn.disabled = true;
    const d = await fetch('/api/birds?random=1&r=' + Date.now(), { credentials: 'same-origin' }).then(r => r.json()).catch(() => ({}));
    if (F.closed) return;
    if (d && d.nick) room(F, { nick: d.nick, toFlock }); else if (btn) btn.disabled = false;
  }

  // ---------- комната в рамке (room.js) ----------
  let meP = null;
  const getMe = () => meP || (meP = fetch('/api/me', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(x => (x && x.user) || null).catch(() => null));
  const getJ = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : Promise.reject(r.status));
  async function room(F, o) {
    o = o || {};
    const nav = [];
    if (o.toFlock) nav.push({ label: t('toFlock'), on: () => list(F) });
    nav.push({ label: t('next'), on: () => nextRoom(F) });
    nav.push({ label: t('visit'), on: (e, b) => visit(F, b, o.toFlock) });
    const wait = document.createElement('p'); wait.className = 'brf-note'; wait.textContent = t('load');
    F.show(wait, o.nick ? '@' + o.nick : t('mine')); F.nav(nav);
    let me, pr;
    try { [me, pr] = await Promise.all([getMe(), getJ(o.nick ? '/api/profile?nick=' + encodeURIComponent(o.nick) : '/api/profile?me=1')]); }
    catch (e) { if (!F.closed) wait.textContent = t('err'); return; }
    if (F.closed || !F.body.contains(wait)) return;
    if (!window.PPRoom) { wait.textContent = t('err'); return; }
    const mine = !!(me && me.id === pr.id);
    const wrap = document.createElement('div'); wrap.className = 'brf-pad brf-room';
    const rb = document.createElement('div'); rb.className = 'bp-room'; wrap.append(rb);
    const fe = document.createElement('div'); fe.className = 'bp-feathers brf-fe'; wrap.append(fe);
    F.show(wrap, mine ? t('mine') : '@' + pr.nick); F.nav(nav);
    const was = window.PPRoom.live; // своя комната на странице (вкладка «Птичка») — вернуть, когда рамка закроется
    window.PPRoom.mount(rb, { id: pr.id, nick: pr.nick, avatar: pr.avatar, room: pr.room, doors: pr.doors, mine, me,
      guest: !mine && me && me.nick ? { id: me.id, nick: me.nick, avatar: me.avatar } : null, onRoom: r => { if (me) me.room = r; } });
    F.cleanup = () => { if (mine && window.PPRoom) window.PPRoom.live = was; rb.remove(); };
    if (window.PPFeathers) window.PPFeathers.mount(fe, { nick: pr.nick, room: rb, signedIn: !!(me && me.nick), onShare: () => {} }); else fe.remove();
  }
  // соседняя комната дома: план дома room.js (кнопка 🚪 в комнате) — следующая открытая после текущей
  function nextRoom(F) {
    const rb = F.body.querySelector('.bp-room'), btn = rb && rb.querySelector('.room-door-btn'); if (!btn) return;
    const plan = rb.querySelector('.room-plan'); if (!plan || plan.hidden) btn.click();
    const hs = [...rb.querySelectorAll('.room-plan [data-home]')], now = Math.max(0, hs.findIndex(x => x.classList.contains('on')));
    const open = hs.map((x, i) => [x, i]).filter(([x, i]) => i !== now && !x.classList.contains('locked'));
    const nx = open.find(([, i]) => i > now) || open[0];
    if (!nx) { F.msg(t('locked')); return; } // план остаётся открытым: на нём замки и условия
    F.msg(''); nx[0].click();
  }
  function roomIn(api, o) {
    o = o || {};
    const F = frame(api, { title: o.nick ? '@' + o.nick : t('mine'), onClose: o.onClose }); if (!F) return null;
    room(F, { nick: o.nick }); return F;
  }

  window.PPBrewUI = window.PPBrewUI || {};
  Object.assign(window.PPBrewUI, { frame, flock, roomIn });
})();
