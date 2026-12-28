// Пиксельная «шкурка» кабинета зельевара для Птичьего рынка /shop/, «Всех птичек» /flock/ и «Моего кабинета» /bird/ (docs/brew.md, часть З).
// Видят только те, кому виден кабинет зельевара (whoami.user.brew: флаг brewOn 2 — все, 1 — админ); остальным — старый вид без изменений.
// Логику страниц не трогает: класс html.brw-skin + стили brew-skin.css, навигация рынка через те же адреса (#bird:hat, #cart),
// карточки стаи — PPSkin.card(b) (flock-list.js спрашивает PPSkin.ready, портреты — PPBrewBird, кадр idle, лениво и с кэшем).
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0, pre = ['', '/ru', '/lv'][L];
  const T = {
    nav: ['Market stalls', 'Ряды рынка', 'Tirgus rindas'],
    newS: ['New', 'Новое', 'Jaunumi'], seeds: ['Seeds', 'Семена', 'Sēklas'], cat: ['All goods', 'Все товары', 'Visas preces'], cart: ['Cart', 'Корзина', 'Grozs'],
    kinds: ['What', 'Что', 'Kas'], any: ['Any', 'Любое', 'Jebkas'],
    have: ['have', 'есть', 'ir'],
    lv: ['Potion study level', 'Уровень кабинета зельевара', 'Zāļu kabineta līmenis'],
    works: ['sketches', 'рисунков', 'skices'], feathers: ['feathers', 'пёрышек', 'spalviņas'],
    room: ['Visit the room →', 'В комнату →', 'Uz istabu →'], me: ['you', 'это ты', 'tu'],
  };
  const t = k => T[k][L];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const html = document.documentElement;

  // кто видит: прошлый ответ — сразу (без мигания), точный — по whoami
  let was = false; try { was = localStorage.getItem('pp-brw-skin') === '1'; } catch (e) { /* нет хранилища */ }
  if (was) html.classList.add('brw-skin');
  const ready = new Promise(res => {
    const take = d => { const on = !!(d && d.user && d.user.brew); html.classList.toggle('brw-skin', on); try { localStorage.setItem('pp-brw-skin', on ? '1' : '0'); } catch (e) { /* ок */ } res(on); };
    if (window.PPWho) return take(window.PPWho);
    document.addEventListener('pp:whoami', e => take(e.detail), { once: true });
    setTimeout(() => { if (!window.PPWho) take(null); }, 6000); // whoami не ответил — старый вид
  });

  // пиксельные значки строками: буква → цвет; пуговка (валюта), рамка-картинка, пёрышко
  const INK = '#2A1B2E';
  function bmp(rows, pal, k) {
    const c = document.createElement('canvas'); c.width = rows[0].length * k; c.height = rows.length * k;
    const x = c.getContext('2d');
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i * k, j * k, k, k); } }));
    return c.toDataURL();
  }
  const ICON = {
    coin: bmp(['...ooooo...', '..oHHHHHo..', '.oHhhhhhbo.', 'oHhhhhhhhbo', 'oHhhKhKhhbo', 'oHhhhhhhhbo', 'oHhhKhKhhbo', 'oHhhhhhhbbo', '.obhhhhbbo.', '..obbbbbo..', '...ooooo...'],
      { o: INK, H: '#FFE9A8', h: '#E9A23B', b: '#B8662E', K: '#6B2E1E' }, 2),
    works: bmp(['oooooooo', 'oFFFFFFo', 'oFssssFo', 'oFsyssFo', 'oFgsggFo', 'oFggggFo', 'oFFFFFFo', 'oooooooo'], { o: INK, F: '#C98A4A', s: '#9BD3E8', y: '#F2C230', g: '#6FB04A' }, 2),
    feathers: bmp(['.....ooo', '....ohho', '...ohhbo', '..ohhbo.', '.ohhbo..', '.ohbo...', '.obo....', 'o.......'], { o: INK, h: '#F4E6C8', b: '#C98AD8' }, 2),
  };
  html.style.setProperty('--brw-coin', `url(${ICON.coin})`);

  // ===== Птичий рынок /shop/ =====
  function shop() {
    const box = document.getElementById('shop'); if (!box || !box.classList.contains('cat-shop')) return;
    const B = () => window.PPBirds, C = () => window.PPCatalog;
    // ряды рынка: Новое · Семена · Все товары · Корзина — переход к разделу; баланс пуговок
    const nav = document.createElement('nav'); nav.className = 'brs-nav'; nav.setAttribute('aria-label', t('nav'));
    const SEC = [['newS', '.shop-new'], ['seeds', '.shop-seeds'], ['cat', '.shop-cat']];
    nav.innerHTML = SEC.map(([k, s]) => `<button type="button" class="brs-nb" data-to="${s}">${t(k)}</button>`).join('')
      + `<button type="button" class="brs-nb brs-cart" data-cart>${t('cart')}<b hidden></b></button><span class="brs-money" hidden><i class="brs-coin"></i><b></b></span>`;
    box.prepend(nav);
    nav.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.cart) { const c = document.querySelector('.shop-cart-btn'); if (c) c.click(); else if (window.PPAccount) window.PPAccount.openSignIn(); return; }
      const el = box.querySelector(b.dataset.to); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const syncNav = () => {
      nav.querySelectorAll('[data-to]').forEach(b => { const el = box.querySelector(b.dataset.to); b.hidden = !el || el.hidden; });
      const n = window.PPCart ? window.PPCart.count() : 0, cb = nav.querySelector('.brs-cart b'); cb.hidden = !n; cb.textContent = n;
      const me = document.querySelector('.shop-me b'), m = me && (me.textContent.match(/\d[\d\s]*/) || [''])[0].replace(/\s/g, '');
      const mo = nav.querySelector('.brs-money'); mo.hidden = !m; mo.querySelector('b').textContent = m || '';
    };
    // «Что»: виды вещей текущей вкладки (Птичке / Комнате) — те же ссылки, что из сумки (#bird:hat); тот же вид ещё раз — снять
    const kinds = document.createElement('div'); kinds.className = 'brs-kinds';
    { const m = decodeURIComponent(location.hash.slice(1)).split(':'); // открыли по ссылке #bird:hat — shop.html взяла вид из адреса, но ещё не запомнила
      if (['bird', 'room'].includes(m[0])) try { const f = JSON.parse(localStorage.getItem('pp-shop-f') || '{}') || {}; f.tab = m[0]; f.kind = m[1] || ''; localStorage.setItem('pp-shop-f', JSON.stringify(f)); } catch (e) { /* ок */ } }
    let lastK = '';
    const drawKinds = () => {
      const tabs = box.querySelector('.cat-tabs-row'), sel = box.querySelector('.cat-tabs [aria-selected="true"]');
      if (!tabs || !C() || !B()) return;
      if (kinds.parentNode !== tabs.parentNode || kinds.previousSibling !== tabs) tabs.after(kinds);
      const tab = sel ? sel.dataset.v : 'all';
      let cur = ''; try { cur = (JSON.parse(localStorage.getItem('pp-shop-f') || '{}') || {}).kind || ''; } catch (e) { /* ок */ }
      const ks = (tab === 'bird' || tab === 'room') ? B().GIFT_KINDS.map(k => k[0]).filter(k => k !== 'any' && C().grpOf(k) === tab) : [];
      const sig = tab + '|' + cur + '|' + ks.length; if (sig === lastK) return; lastK = sig;
      kinds.hidden = !ks.length;
      kinds.innerHTML = ks.length ? `<span class="brs-kl">${t('kinds')}</span>` + [['', t('any')], ...ks.map(k => [k, C().kindsLabel(k)])]
        .map(([k, n]) => `<a href="#${tab}${k && k !== cur ? ':' + k : ''}" data-k="${k}" aria-pressed="${k === cur}">${esc(n)}</a>`).join('') : '';
    };
    kinds.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return; e.preventDefault();
      const tab = a.getAttribute('href').slice(1);
      if (location.hash === '#' + tab) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = tab; // shop.html fromHash → вкладка и вид
    });
    // цена: «🔘 12» → пиксельная пуговка и число; «уже есть» — лента
    const tidy = () => {
      box.querySelectorAll('.cat-price:not([data-px])').forEach(p => { p.dataset.px = '1'; const m = p.textContent.match(/^🔘\s*(\d+)$/); if (m) { p.textContent = m[1]; p.classList.add('brs-pr'); } });
      box.querySelectorAll('.cat-tile:not([data-px])').forEach(x => { x.dataset.px = '1'; if (x.querySelector('.cat-badge.have')) x.classList.add('brs-own'); });
      drawKinds(); syncNav();
    };
    let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; tidy(); }); };
    new MutationObserver(later).observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'aria-selected'] });
    const me = document.querySelector('.shop-me'); if (me) new MutationObserver(later).observe(me, { childList: true, subtree: true });
    addEventListener('pp-cart', later);
    tidy();
  }

  // ===== Все птички /flock/: карточка с портретом (PPBrewBird, кадр idle) =====
  const need = src => new Promise(res => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = s.onerror = () => res(); document.head.appendChild(s); });
  let libs = null;
  const loadLibs = () => libs || (libs = need('/assets/brew-pix.js').then(() => need('/assets/brew-bird.js')));
  const PORT = new Map(); // id|внешность → картинка
  let cacheBox = null; try { cacheBox = sessionStorage; } catch (e) { /* ок */ }
  function portrait(b) {
    const key = 'pp-brp:' + b.id + '|' + JSON.stringify(b.avatar || {});
    if (PORT.has(key)) return PORT.get(key);
    let url = null; try { url = cacheBox && cacheBox.getItem(key); } catch (e) { /* ок */ }
    if (!url) {
      const BB = window.PPBrewBird; if (!BB) return null;
      const fr = BB.create(b.id, b.avatar || null).frame({ pose: 'idle', f: 0, eyes: 'open', noSpoon: true });
      const c = document.createElement('canvas'); c.width = 96; c.height = 84; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      // фон — стена хижины и пол (палитра brew-room.js)
      x.fillStyle = '#D9B98F'; x.fillRect(0, 0, 96, 84); x.fillStyle = '#CDA97C'; for (let i = 0; i < 96; i += 6) for (let j = (i / 6) % 2 * 3; j < 62; j += 7) x.fillRect(i + 2, j, 2, 1);
      x.fillStyle = '#6B4330'; x.fillRect(0, 60, 96, 3); x.fillStyle = '#9A6440'; x.fillRect(0, 63, 96, 21); x.fillStyle = '#7E4E33'; for (let j = 68; j < 84; j += 5) x.fillRect(0, j, 96, 1);
      x.fillStyle = 'rgba(42,27,46,.25)'; x.fillRect(30, 72, 36, 3);
      x.drawImage(fr, 12, 74 - BB.FOOT); // ноги — на полу
      url = c.toDataURL();
      try { cacheBox && cacheBox.setItem(key, url); } catch (e) { /* место кончилось — только в памяти */ }
    }
    PORT.set(key, url); return url;
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); draw(e.target);
  }), { rootMargin: '600px' }) : null;
  function draw(slot) {
    loadLibs().then(() => { const u = portrait(slot._b); if (u) { const im = new Image(); im.alt = ''; im.width = 96; im.height = 84; im.src = u; slot.appendChild(im); } });
  }
  function card(b) {
    const a = document.createElement('a');
    a.className = 'brs-bird' + (b.hi ? ' hi' : ''); a.href = pre + '/bird/?nick=' + encodeURIComponent(b.nick);
    a.innerHTML = `<span class="brs-port"></span>${b.brew ? `<span class="brs-lv" title="${esc(t('lv'))}" aria-label="${esc(t('lv'))}: ${b.brew}">${b.brew}</span>` : ''}
      <b class="brs-nick">@${esc(b.nick)}</b>
      <span class="brs-st"><span title="${t('works')}"><img src="${ICON.works}" alt="${t('works')}" width="16" height="16">${b.works}</span><span title="${t('feathers')}"><img src="${ICON.feathers}" alt="${t('feathers')}" width="16" height="16">${b.feathers}</span></span>
      <span class="brs-go">${t('room')}</span>`;
    const slot = a.querySelector('.brs-port'); slot._b = b;
    if (io) io.observe(slot); else draw(slot);
    return a;
  }

  // ===== «Мой кабинет» /bird/: вкладки — значок над подписью (компактно, без прокрутки вбок) =====
  function cabTabs() {
    const split = () => document.querySelectorAll('.cab-tabs [data-cab]:not([data-px])').forEach(b => {
      b.dataset.px = '1'; const m = b.textContent.match(/^(\S+)\s+(.+)$/);
      if (m) b.innerHTML = `<i aria-hidden="true">${esc(m[1])}</i><span>${esc(m[2])}</span>`;
      b.title = m ? m[2] : b.textContent;
    });
    const tabs = document.querySelector('.cab-tabs'); if (!tabs || tabs._px) return;
    tabs._px = 1; split(); new MutationObserver(split).observe(tabs, { childList: true });
  }
  document.addEventListener('pp:profile', () => setTimeout(() => ready.then(on => { if (on) cabTabs(); }))); // профиль мог прийти раньше whoami — тогда ниже

  window.PPSkin = { ready, card, ICON };
  ready.then(on => {
    if (!on) return;
    const go = () => { shop(); cabTabs(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
    if (document.querySelector('.fl-list')) loadLibs();
  });
})();
