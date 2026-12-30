/* /time-machine/ — поиск и сайты не новее выбранного года, всё внутри страницы. docs/time-machine.md
   Состояние — в адресе (#y=2014&t=pictures&q=frog или &go=pinterest.com), поэтому «назад» в браузере работает. */
(() => {
  const $ = id => document.getElementById(id), out = $('tm-out'), view = $('tm-view');
  const MIN = 2005, MAX = 2022, TABS = ['sites', 'pictures', 'videos'];
  let st, turn = 0;

  // 2022 кончается за день до ChatGPT (30.11.2022)
  const cut = y => y >= MAX ? '20221129' : y + '1231';
  const iso = d => d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8);
  const nice = d => new Date(iso(d) + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const host = u => u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
  const isSite = q => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(:\d+)?([/?#]\S*)?$/i.test(q);

  function el(tag, props, ...kids) {
    const e = Object.assign(document.createElement(tag), props || {});
    e.append(...kids.filter(k => k != null));
    return e;
  }
  async function json(url, again = true) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
    try {
      const r = await fetch(url, { signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      if (!again || c.signal.aborted) throw e;
    } finally { clearTimeout(t); }
    await new Promise(k => setTimeout(k, 1200));
    return json(url, false);
  }

  /* ---------- адрес страницы ---------- */
  function read() {
    const p = new URLSearchParams(location.hash.slice(1)), y = Math.round(+p.get('y'));
    return { y: y >= MIN && y <= MAX ? y : 2014, t: TABS.includes(p.get('t')) ? p.get('t') : 'sites', q: (p.get('q') || '').trim(), go: (p.get('go') || '').trim() };
  }
  function move(ch) {
    const n = Object.assign({}, st, ch), p = new URLSearchParams({ y: n.y, t: n.t });
    if (n.q) p.set('q', n.q);
    if (n.go) p.set('go', n.go);
    if ('#' + p === location.hash) render(); else location.hash = p;
  }

  /* ---------- Полли в бумагах ---------- */
  const sheet = (x, y, w = 12, h = 15) => `<path fill="#2A2140" d="M${x - 1} ${y - 1}h${w + 2}v${h + 2}h-${w + 2}z"/><path fill="#FFFDF8" d="M${x} ${y}h${w}v${h}h-${w}z"/><path fill="#A99BC4" d="M${x + 2} ${y + 3}h${w - 4}v1h-${w - 4}zM${x + 2} ${y + 6}h${w - 5}v1h-${w - 5}zM${x + 2} ${y + 9}h${w - 4}v1h-${w - 4}z"/>`;
  const pile = (x, n) => Array.from({ length: n }, (_, i) => {
    const y = 114 - i * 5, dx = [0, 2, -1, 3, 1, -2][i % 6];
    return `<path fill="#2A2140" d="M${x + dx - 1} ${y - 1}h34v6h-34z"/><path fill="${['#FFFDF8', '#E8C06F', '#FFFDF8', '#D9CDEB'][i % 4]}" d="M${x + dx} ${y}h32v4h-32z"/>`;
  }).join('');
  const PAPERS = {
    idle: pile(2, 5) + pile(134, 3),
    leaf: pile(2, 9) + pile(134, 6),
    lost: pile(2, 15) + pile(134, 11) + sheet(38, 106, 15, 11) + sheet(112, 108, 14, 9) + `<g class="tm-fly">${sheet(14, 18)}</g><g class="tm-fly">${sheet(142, 30)}</g>`
  };
  function scene(kind, title, text, ...btns) {
    const room = el('div', { className: 'tm-room' });
    room.setAttribute('aria-hidden', 'true');
    room.innerHTML = `<svg viewBox="0 0 170 124"><path fill="#C9BBAA" d="M0 119h170v2H0z"/>${PAPERS[kind]}</svg><div class="tm-polly"></div>`;
    return el('div', { className: 'tm-scene tm-' + kind }, room, el('h2', { textContent: title }), text ? el('p', { textContent: text }) : null, btns.length ? el('div', { className: 'tm-chips' }, ...btns) : null);
  }
  const btn = (text, fn, cls = 'btn') => el('button', { type: 'button', className: cls, textContent: text, onclick: fn });
  const later = () => st.y < MAX ? [btn(`Try ${Math.min(MAX, st.y + 3)}`, () => move({ y: Math.min(MAX, st.y + 3) }))] : [];
  const lost = text => out.replaceChildren(scene('lost', 'We haven’t found this one yet', text, ...later()));
  // Справочник копий лежит, а сами копии могут открываться: тогда можно зайти без проверки даты, архив возьмёт ближайшую к середине года
  const silent = () => out.replaceChildren(scene('lost', 'The archive isn’t answering', 'It gets tired sometimes. Give it a minute.' + (st.go ? ' Or go in without checking the date, it may be a bit off.' : ''), btn('Try again', render), ...(st.go ? [btn('Open it anyway', () => showSite(st.y + '0701', true))] : [])));
  const wait = text => out.replaceChildren(scene('leaf', text));

  /* ---------- источники ---------- */
  // Последняя копия сайта не новее даты. Архив отдаёт ближайшую в обе стороны, поэтому отступаем назад, пока не попадём.
  async function copy(url, end) {
    const day = Date.parse(iso(end) + 'T23:59:59Z');
    for (const back of [0, 0.5, 1, 2, 4, 8]) {
      const ts = new Date(day - back * 31557600000).toISOString().replace(/\D/g, '').slice(0, 14);
      if (ts < '1996') break;
      const r = await json('https://archive.org/wayback/available?url=' + encodeURIComponent(url) + '&timestamp=' + ts);
      if (r.error && /403/.test(r.error.message)) return null; // хозяин сайта закрыл его от архива (neopets.com)
      if (r.error) throw new Error(r.error.message);
      const c = r.archived_snapshots.closest;
      if (c && c.available && c.timestamp.slice(0, 8) <= end) return c.timestamp;
    }
    return null;
  }

  async function sites(q, end) {
    const e = encodeURIComponent(q);
    const [wiki, hn] = await Promise.allSettled([
      json(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${e}&srlimit=6&srprop=&format=json&origin=*`),
      json(`https://hn.algolia.com/api/v1/search?query=${e}&tags=story&hitsPerPage=20&numericFilters=created_at_i%3C%3D${Date.parse(iso(end) + 'T23:59:59Z') / 1000}`)
    ]);
    if (wiki.status === 'rejected' && hn.status === 'rejected') throw wiki.reason;
    const list = [];
    if (wiki.value && wiki.value.query) for (const r of wiki.value.query.search) list.push({ title: r.title, url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.title.replace(/ /g, '_')), from: 'Wikipedia, as it was then' });
    if (hn.value) for (const h of hn.value.hits) if (/^https?:/i.test(h.url || '') && !list.some(x => x.url === h.url)) list.push({ title: h.title, url: h.url, from: new URL(h.url).hostname.replace(/^www\./, '') + ', shared in ' + h.created_at.slice(0, 4) });
    return list.slice(0, 20);
  }

  const plain = html => new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
  async function pictures(q, end) {
    const base = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=50&prop=imageinfo&iiprop=url%7Ctimestamp%7Cextmetadata&iiextmetadatafilter=LicenseShortName%7CArtist&iiurlwidth=960&format=json&origin=*&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap');
    const seen = new Map();
    // сначала самые подходящие; мало старых — ещё раз, начиная с самых давних
    for (const sort of ['', '&gsrsort=create_timestamp_asc']) {
      const r = await json(base + sort);
      const pages = Object.values((r.query || {}).pages || {}).sort((a, b) => a.index - b.index);
      for (const p of pages) {
        const i = (p.imageinfo || [])[0];
        if (!i || !i.thumburl || i.timestamp.slice(0, 10) > iso(end)) continue;
        const m = i.extmetadata || {};
        seen.set(p.title, { title: p.title.replace(/^File:|\.\w+$/g, ''), img: i.thumburl, page: i.descriptionurl, year: i.timestamp.slice(0, 4), by: plain((m.Artist || {}).value).slice(0, 120), lic: plain((m.LicenseShortName || {}).value) });
      }
      if (seen.size >= 8) break;
    }
    return [...seen.values()].slice(0, 40);
  }

  async function videos(q, end) {
    const words = q.replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/\b(AND|OR|NOT|TO)\b/g, ' ').trim();
    if (!words) return [];
    // без любительских загрузок, теленовостей и проповедей: там попадается что угодно
    const lucene = `(title:(${words}) OR subject:(${words})) AND mediatype:movies AND publicdate:[1996-01-01 TO ${iso(end)}] AND NOT collection:(opensource_movies OR deemphasize OR no-preview OR tvnews OR tvarchive OR TV* OR newsandpublicaffairs OR spiritualityandreligion)`;
    const r = await json('https://archive.org/advancedsearch.php?output=json&rows=30&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=publicdate&q=' + encodeURIComponent(lucene));
    return r.response.docs.map(d => ({ id: d.identifier, title: [].concat(d.title || d.identifier)[0], year: d.publicdate.slice(0, 4), img: 'https://archive.org/services/img/' + encodeURIComponent(d.identifier) }));
  }

  /* ---------- показ ---------- */
  function open(media, ...info) {
    view.replaceChildren(media, el('div', {}, el('p', {}, ...info), btn('Close', () => view.close())));
    view.showModal();
    view.querySelector('button').focus(); // иначе фокус уходит в плеер и Esc не закрывает
  }
  view.addEventListener('close', () => view.replaceChildren()); // видео замолкает
  view.addEventListener('click', e => { if (e.target === view) view.close(); });
  const link = (href, textContent) => el('a', { href, textContent, target: '_blank', rel: 'noopener' });

  const DRAW = {
    sites: l => el('ul', { className: 'tm-list' }, ...l.map(r => el('li', {}, el('button', { type: 'button', onclick: () => move({ go: r.url }) }, r.title, el('small', { textContent: r.from }))))),
    pictures: l => el('div', { className: 'tm-pics' }, ...l.map(r => el('button', { type: 'button', onclick: () => open(el('img', { src: r.img, alt: r.title }), `${r.title}. ${[r.by, r.lic, 'uploaded in ' + r.year].filter(Boolean).join(', ')}. `, link(r.page, 'Wikimedia Commons')) }, el('img', { src: r.img, alt: '', loading: 'lazy' }), r.title, el('small', { textContent: r.year })))),
    videos: l => el('div', { className: 'tm-pics vid' }, ...l.map(r => el('button', { type: 'button', onclick: () => open(el('iframe', { src: 'https://archive.org/embed/' + encodeURIComponent(r.id), title: r.title, allow: 'fullscreen' }), `${r.title}. `, link('https://archive.org/details/' + encodeURIComponent(r.id), 'Internet Archive')) }, el('img', { src: r.img, alt: '', loading: 'lazy' }), r.title, el('small', { textContent: r.year }))))
  };
  const FIND = { sites, pictures, videos };

  function showSite(ts, rough) {
    const at = 'https://web.archive.org/web/' + ts, url = /^https?:/i.test(st.go) ? st.go : 'http://' + st.go;
    const f = el('iframe', { title: host(st.go) + ' in ' + ts.slice(0, 4), referrerPolicy: 'no-referrer' });
    // без allow-popups и allow-top-navigation: старый сайт не уведёт со страницы и не откроет окон
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms');
    const win = el('div', { className: 'tm-win wait' }, scene('leaf', 'Unpacking the box…', 'Old websites are slow. It can take half a minute.'), f);
    const show = () => win.classList.remove('wait');
    f.addEventListener('load', show);
    setTimeout(show, 12000); // тяжёлые копии грузятся долго, но уже видны
    f.src = at + 'if_/' + url;
    out.replaceChildren(el('div', { className: 'tm-bar' },
      st.q ? btn('Back to results', () => move({ go: '' })) : btn('Another place', () => move({ go: '' })),
      el('b', { textContent: host(st.go) }), el('span', { textContent: rough ? 'Somewhere around ' + st.y : 'Saved on ' + nice(ts) }), link(at + '/' + url, 'Open in a new tab')), win);
  }

  function hello() {
    const places = ['youtube.com', 'deviantart.com', 'tumblr.com', 'pinterest.com', 'etsy.com', 'google.com'];
    out.replaceChildren(scene('idle', `Where to in ${st.y}?`, 'Search for something above, or drop in on an old friend.', ...places.map(p => btn(p, () => move({ go: p })))));
  }

  async function render() {
    st = read();
    const me = ++turn, end = cut(st.y), stale = () => me !== turn;
    if (view.open) view.close();
    $('tm-range').value = st.y;
    $('tm-year').textContent = st.y;
    $('tm-q').value = st.go && !st.q ? host(st.go) : st.q;
    document.querySelectorAll('.tm-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === st.t));
    if (!st.go && !st.q) return hello();
    wait(`Looking through ${st.y}…`);
    try {
      if (st.go) {
        const ts = await copy(st.go, end);
        if (stale()) return;
        return ts ? showSite(ts) : lost(`Polly went through every box up to ${st.y}, and ${host(st.go)} isn’t in any of them.`);
      }
      const list = await FIND[st.t](st.q, end);
      if (stale()) return;
      if (!list.length) return lost(`Polly went through every box up to ${st.y}. Nothing on “${st.q}”. Try simpler words or a later year.`);
      out.replaceChildren(el('h2', { textContent: `“${st.q}”, up to ${st.y}` }), DRAW[st.t](list));
    } catch (e) { if (!stale()) silent(); }
  }

  $('tm-range').addEventListener('input', e => { $('tm-year').textContent = e.target.value; });
  $('tm-range').addEventListener('change', e => move({ y: +e.target.value }));
  $('tm-form').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('tm-q').value.trim();
    if (!q) return $('tm-q').focus();
    move(isSite(q) ? { q: '', go: q } : { q, go: '' });
  });
  document.querySelectorAll('.tm-tabs button').forEach(b => b.addEventListener('click', () => {
    const q = $('tm-q').value.trim();
    move({ t: b.dataset.t, go: '', q: isSite(q) ? '' : q });
  }));
  window.addEventListener('hashchange', render);
  render();
})();
