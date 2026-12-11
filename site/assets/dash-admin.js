// Кабинет → «📊 Аналитика»: 4 вкладки, как в YouTube Studio (11.12.2026, docs/admin.md «Аналитика: 4 вкладки»).
// 📊 Обзор (главное) · 👥 Аудитория (кто люди) · 📰 Контент (статьи, игры, бесплатное…) · 🧭 Пути (куда переходят).
// Период, сравнение и фильтры одни на все вкладки и живут в адресе (#analytics?t=…&p=…&src=…) и в localStorage pp-dash.
// Нажатие на строку (страна, источник, раздел) = фильтр «только эти люди» на всех вкладках. «📄 Отчёт партнёру» — PDF на 1 страницу (EN/LV/RU).
// Данные — GET /api/admin/dash (worker/dash.js). Старая таблица — #antable (admin.js), ссылка из «Контента».
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const n = v => Number(v || 0).toLocaleString('ru-RU');
  const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
  const mmss = s => s == null ? '—' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const api = async q => { const r = await fetch('/api/admin/dash?' + q, { credentials: 'same-origin' }); const d = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(d.error || r.status); e.code = d.error || r.status; throw e; } return d; };
  const KEY = 'pp-dash';
  const TABS = [['overview', '📊 Обзор'], ['audience', '👥 Аудитория'], ['content', '📰 Контент'], ['paths', '🧭 Пути']];
  const PRE = [['today', 'Сегодня'], ['7', '7 дней'], ['28', '28 дней'], ['90', '90 дней'], ['month', 'Этот месяц'], ['lastmonth', 'Прошлый месяц'], ['365', 'Год'], ['custom', 'Свой…']];
  const CMP = [['prev', '⇄ к прошлому периоду'], ['year', '⇄ к году назад'], ['none', 'без сравнения']];
  const GRP = [['art', '📰 Статьи'], ['games', '🎮 Игры'], ['free', '🎁 Бесплатное'], ['learn', '🎨 Рисование и уроки'], ['shop', '🛍 Магазин'], ['all', 'Все разделы']];
  const FK = { src: '🌐 Источник', device: '📱 Устройство', country: '🌍 Страна', lang: '🗣 Язык', sec: '📂 Раздел', campaign: '🏷 Метка', seg: '👥 Кто' };
  const SEG = { new: 'Новые', ret: 'Вернувшиеся', bird: 'Птички (вошли)' };
  const SRC_IC = { Google: '🔎', Bing: '🔎', Yandex: '🔎', DuckDuckGo: '🔎', 'Другие поисковики': '🔎', Instagram: '📸', Facebook: '👥', Pinterest: '📌', TikTok: '🎵', Threads: '🧵', LinkedIn: '💼', Telegram: '✈️', YouTube: '▶️', Patreon: '🎨', 'X (Twitter)': '✖️', VK: '🅥', Reddit: '👽', 'ChatGPT и др. ИИ': '🤖', 'Почта': '✉️', 'Напрямую': '🔗', 'Другие сайты': '🌐' };
  const DEV_IC = { 'Телефон': '📱', 'Компьютер': '💻', 'Планшет': '📲' };
  const flag = c => /^[A-Z]{2}$/.test(c || '') ? String.fromCodePoint(...[...c].map(ch => 127397 + ch.charCodeAt(0))) : '🏳️';
  const regionIn = lang => { try { const dn = new Intl.DisplayNames([lang], { type: 'region' }); return c => { try { return dn.of(c); } catch (e) { return c; } }; } catch (e) { return c => c; } };
  const region = regionIn('ru');
  const RIGA = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
  const dAdd = (day, k) => { const x = new Date(day + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + k); return x.toISOString().slice(0, 10); };
  const dShort = (day, loc) => new Date(day + 'T12:00').toLocaleDateString(loc || 'ru-RU', { day: 'numeric', month: 'short' });
  const WD = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const rigaWH = h => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(h * 3600000)); return [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf((p.find(t => t.type === 'weekday') || {}).value), Number((p.find(t => t.type === 'hour') || {}).value)]; };

  let S = null, D = null, main = null, busy = 0;
  function st() {
    if (S) return S;
    S = { tab: 'overview', preset: '28', from: '', to: '', cmp: 'prev', f: {}, grp: 'art', row: '', kpi: 'people' };
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') S = { ...S, ...s, row: '' }; } catch (e) {}
    return S;
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...S, row: '' })); } catch (e) {} };
  function rangeOf() {
    const s = st(), today = RIGA();
    if (s.preset === 'custom' && s.from && s.to) return { from: s.from, to: s.to };
    if (s.preset === 'today') return { from: today, to: today };
    if (s.preset === 'month') return { from: today.slice(0, 8) + '01', to: today };
    if (s.preset === 'lastmonth') { const [y, m] = today.split('-').map(Number), ly = m === 1 ? y - 1 : y, lm = m === 1 ? 12 : m - 1; return { from: `${ly}-${String(lm).padStart(2, '0')}-01`, to: new Date(Date.UTC(ly, lm, 0)).toISOString().slice(0, 10) }; }
    return { from: dAdd(today, 1 - (Number(s.preset) || 28)), to: today };
  }
  function query(tab) {
    const s = st(), r = rangeOf(), q = new URLSearchParams({ tab: tab || s.tab, from: r.from, to: r.to, cmp: s.cmp });
    for (const [k, v] of Object.entries(s.f)) if (v != null && v !== '') q.set(k, v);
    if ((tab || s.tab) === 'content') { q.set('grp', s.grp); if (s.row) q.set('row', s.row); }
    return q.toString();
  }
  function hash() {
    const s = st(), q = new URLSearchParams({ t: s.tab, p: s.preset });
    if (s.preset === 'custom') { q.set('from', s.from); q.set('to', s.to); }
    if (s.cmp !== 'prev') q.set('cmp', s.cmp);
    for (const [k, v] of Object.entries(s.f)) if (v != null && v !== '') q.set(k, v);
    if (s.tab === 'content') { q.set('grp', s.grp); if (s.row) q.set('row', s.row); }
    return '#analytics?' + q.toString();
  }
  function parse(qs) {
    const s = st(), q = new URLSearchParams(qs || '');
    if (!q.has('t') && !q.has('p')) return;
    if (TABS.some(t => t[0] === q.get('t'))) s.tab = q.get('t');
    if (q.get('p')) s.preset = q.get('p');
    if (s.preset === 'custom') { s.from = q.get('from') || ''; s.to = q.get('to') || ''; if (!s.from || !s.to) s.preset = '28'; }
    s.cmp = q.get('cmp') || 'prev';
    s.f = {}; for (const k of Object.keys(FK)) if (q.has(k)) s.f[k] = q.get(k);
    if (q.get('grp')) s.grp = q.get('grp');
    s.row = q.get('row') || '';
  }
  const sync = () => { try { history.replaceState(null, '', hash()); } catch (e) {} save(); };
  const fName = (k, v) => k === 'country' ? `${flag(v)} ${region(v)}` : k === 'seg' ? SEG[v] || v : k === 'sec' ? (D && D.secs && D.secs[v === 'home' ? '' : v] ? D.secs[v === 'home' ? '' : v][0] : v || 'Главная') : k === 'src' ? `${SRC_IC[v] || '🌐'} ${v}` : k === 'device' ? `${DEV_IC[v] || ''} ${v}` : v;
  const delta = (a, b, unit) => { if (b == null) return ''; if (!b) return a ? '<span class="dh-up">новое</span>' : ''; const d = Math.round((a - b) * 100 / b); return `<span class="${d >= 0 ? 'dh-up' : 'dh-dn'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(d)}%${unit || ''}</span>`; };
  const secLabel = k => { const s = D && D.secs && D.secs[k]; return s ? `${s[2]} ${s[0]}` : (k ? '/' + k + '/' : '🏠 Главная'); };

  // ---------- маленькие рисунки ----------
  // линия: этот период сплошной, прошлый — пунктиром; пометки событий; подсказка по наведению — <title> у точек
  function lineSvg(vals, prev, o = {}) {
    const W = o.w || 800, H = o.h || 180, pad = 6, m = Math.max(1, ...vals.map(v => v || 0), ...(prev || []).map(v => v || 0)) * 1.12;
    const xy = (arr) => arr.map((v, i) => [arr.length < 2 ? W / 2 : i * W / (arr.length - 1), H - pad - (v || 0) / m * (H - pad * 2)]);
    const pts = xy(vals), line = a => a.map(p => p.map(x => x.toFixed(1)).join(',')).join(' ');
    let g = '';
    for (let i = 1; i < 4; i++) g += `<line x1="0" x2="${W}" y1="${H * i / 4}" y2="${H * i / 4}" class="dh-grid"/>`;
    if (!o.noArea) g += `<polygon points="0,${H} ${line(pts)} ${W},${H}" class="dh-area"/>`;
    if (prev && prev.length) g += `<polyline points="${line(xy(prev.slice(0, Math.max(vals.length, 2))))}" class="dh-prev"/>`;
    g += `<polyline points="${line(pts)}" class="dh-line"/>`;
    (o.marks || []).forEach(([i, t, tip]) => { const x = vals.length < 2 ? W / 2 : i * W / (vals.length - 1); g += `<g class="dh-mark"><title>${esc(tip)}</title><line x1="${x}" x2="${x}" y1="0" y2="${H}"/><text x="${x + 3}" y="14">${t}</text></g>`; });
    if (o.tips) g += pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${Math.max(4, W / vals.length / 2)}" class="dh-hit"><title>${esc(o.tips[i])}</title></circle>`).join('');
    return `<svg class="dh-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(o.label || 'график')}">${g}</svg>`;
  }
  // большой график «Обзора»: оси с датами и числами, наведение/касание — подсказка (день, число, прошлый период, события),
  // нажатие на день — весь экран за этот день (↩ вернуться — в строке под панелью)
  const niceMax = v => { if (v <= 4) return 4; const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
  let CH = null;
  function bigChart(pts, o) {
    // pts: [{day, v, pv, pday, ev:[...] }]
    const W = 800, H = 200, nPts = pts.length, top = niceMax(Math.max(1, ...pts.map(x => x.v || 0), ...pts.map(x => x.pv || 0)));
    const X = i => nPts < 2 ? W / 2 : i * W / (nPts - 1), Y = v => H - (v || 0) / top * H;
    const line = key => pts.map((x, i) => `${X(i).toFixed(1)},${Y(x[key]).toFixed(1)}`).join(' ');
    let g = '';
    for (let i = 1; i < 4; i++) g += `<line x1="0" x2="${W}" y1="${H * i / 4}" y2="${H * i / 4}" class="dh-grid"/>`;
    g += `<polygon points="0,${H} ${line('v')} ${W},${H}" class="dh-area"/>`;
    if (o.prev) g += `<polyline points="${line('pv')}" class="dh-prev"/>`;
    g += `<polyline points="${line('v')}" class="dh-line"/>`;
    const fmtY = v => o.time ? mmss(Math.round(v)) : n(Math.round(v * 10) / 10);
    // подписи дат: 5–7 штук, первая и последняя всегда
    const step = Math.max(1, Math.ceil(nPts / 6)), xl = [];
    for (let i = 0; i < nPts; i += step) xl.push(i);
    if (xl[xl.length - 1] !== nPts - 1) { if (nPts - 1 - xl[xl.length - 1] < step / 2) xl.pop(); xl.push(nPts - 1); }
    const left = i => (nPts < 2 ? 50 : i * 100 / (nPts - 1));
    const ev = pts.map((x, i) => x.ev.length ? `<span class="dh-evm" style="left:${left(i)}%" title="${esc(x.ev.map(e => e.ic + ' ' + e.t).join('\n'))}">${x.ev.length > 1 ? x.ev.length : x.ev[0].ic}</span>` : '').join('');
    CH = { pts, o };
    return `<div class="dh-chart" data-chart>
      <div class="dh-yax"><span>${fmtY(top)}</span><span>${fmtY(top / 2)}</span><span>0</span></div>
      <div class="dh-plot"><svg class="dh-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(o.label)}">${g}</svg>
        <div class="dh-evs">${ev}</div><i class="dh-cur" hidden></i><b class="dh-pt" hidden></b><div class="dh-tip" hidden></div></div>
      <div class="dh-xax">${xl.map((i, j) => `<span${j % 2 && j !== xl.length - 1 ? ' class="dh-x2"' : ''} style="left:${left(i)}%">${esc(dShort(pts[i].day))}</span>`).join('')}</div>
    </div>`;
  }
  function chartWire() {
    const box = main.querySelector('[data-chart]'); if (!box || !CH) return;
    const plot = box.querySelector('.dh-plot'), cur = box.querySelector('.dh-cur'), pt = box.querySelector('.dh-pt'), tip = box.querySelector('.dh-tip'), { pts, o } = CH;
    const top = niceMax(Math.max(1, ...pts.map(x => x.v || 0), ...pts.map(x => x.pv || 0)));
    const fmt = v => v == null ? '—' : o.time ? mmss(v) : `${n(v)} ${o.unit}`;
    const at = e => { const r = plot.getBoundingClientRect(), cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; return Math.max(0, Math.min(pts.length - 1, Math.round(cx / r.width * (pts.length - 1)))); };
    let shown = -1;
    const show = i => {
      shown = i; const x = pts[i], l = pts.length < 2 ? 50 : i * 100 / (pts.length - 1);
      cur.hidden = pt.hidden = tip.hidden = false; cur.style.left = pt.style.left = l + '%'; pt.style.top = (100 - (x.v || 0) * 100 / top) + '%';
      tip.innerHTML = `<b>${esc(new Date(x.day + 'T12:00').toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' }))}</b>
        <span class="dh-tv">${esc(fmt(x.v))}</span>${o.prev && x.pday ? `<small>${esc(dShort(x.pday))}: ${esc(fmt(x.pv))}</small>` : ''}
        ${x.ev.map(e => `<small>${e.ic} ${esc(e.t)}</small>`).join('')}<small class="dh-tgo">нажмите ещё раз — открыть этот день</small>`;
      tip.style.left = Math.min(Math.max(l, 12), 88) + '%';
    };
    const hide = () => { shown = -1; cur.hidden = pt.hidden = tip.hidden = true; };
    plot.onmousemove = e => show(at(e)); plot.onmouseleave = hide;
    plot.ontouchmove = e => show(at(e));
    plot.onclick = e => { const i = at(e); if (shown !== i || tip.hidden) { show(i); return; } const x = pts[i]; go(s => { s.back = { preset: s.preset, from: s.from, to: s.to }; s.preset = 'custom'; s.from = s.to = x.day; s.row = ''; }); };
  }
  const donut = (parts) => { // [[доля 0–100, класс]]
    let off = 25, out = '<circle cx="21" cy="21" r="15.9" class="dh-d0"/>';
    for (const [v, c] of parts) { out += `<circle cx="21" cy="21" r="15.9" class="${c}" stroke-dasharray="${v} ${100 - v}" stroke-dashoffset="${off}"/>`; off -= v; }
    return `<svg class="dh-donut" viewBox="0 0 42 42">${out}</svg>`;
  };
  // полоски: [{k, n}], подпись, клик-фильтр (fk — ключ фильтра)
  function bars(rows, o = {}) {
    if (!rows || !rows.length) return '<p class="dh-empty">Пока нет данных.</p>';
    const tot = o.total || rows.reduce((a, r) => a + (r.n || 0), 0), max = Math.max(...rows.map(r => r.n || 0), 1);
    return `<ul class="dh-bars">${rows.slice(0, o.max || 6).map(r => {
      const fv = o.fk ? st().f[o.fk] : null, on = fv != null && fv !== '' && (String(fv) === String(r.k) || (fv === 'home' && r.k === ''));
      return `<li${o.fk ? ` class="dh-click${on ? ' on' : ''}" data-fk="${o.fk}" data-fv="${esc(r.k)}" tabindex="0" title="Показать только этих людей"` : ''}><span class="dh-bar"><i style="width:${Math.max(2, (r.n || 0) * 100 / max)}%"></i><span>${o.label ? o.label(r) : esc(r.k)}</span></span><b>${o.val ? o.val(r) : pct(r.n, tot) + '%'}</b>${o.extra ? `<small>${o.extra(r)}</small>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  const card = (title, body, cls = '', note = '') => `<section class="dh-card ${cls}"><h3><span>${title}</span>${note ? `<i>${note}</i>` : ''}</h3>${body}</section>`;

  // ---------- верхняя полоска: вкладки, период, сравнение, фильтры, CSV, отчёт ----------
  function bar() {
    const s = st(), r = rangeOf();
    const chips = Object.entries(s.f).filter(([, v]) => v != null && v !== '').map(([k, v]) => `<button type="button" class="dh-chip" data-unf="${k}" title="Убрать фильтр">${esc(FK[k].split(' ')[0])} ${esc(fName(k, v))} ✕</button>`).join('');
    const fac = D && D.facets ? D.facets : {};
    const addOpts = ['src', 'device', 'country', 'lang', 'campaign'].filter(k => (fac[k] || []).length).map(k => `<optgroup label="${esc(FK[k])}">${fac[k].slice(0, 25).map(x => `<option value="${k}|${esc(x.k)}">${esc(fName(k, x.k))}</option>`).join('')}</optgroup>`).join('')
      + `<optgroup label="${FK.seg}">${Object.entries(SEG).map(([k, l]) => `<option value="seg|${k}">${l}</option>`).join('')}</optgroup>`;
    return `<div class="dh-top">
      <nav class="dh-tabs" role="tablist">${TABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${s.tab === k}" class="dh-tab${s.tab === k ? ' on' : ''}" data-tab="${k}">${l}</button>`).join('')}</nav>
      <div class="dh-ctl">
        <select data-d="preset" aria-label="Период">${PRE.map(([k, l]) => `<option value="${k}"${s.preset === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <select data-d="cmp" aria-label="Сравнение">${CMP.map(([k, l]) => `<option value="${k}"${s.cmp === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <select data-d="add" aria-label="Добавить фильтр" class="dh-add"><option value="">＋ фильтр</option>${addOpts}</select>
        <button type="button" class="dh-btn" data-d="csv" title="Скачать цифры этой вкладки">⬇ CSV</button>
        <button type="button" class="dh-btn dh-fill" data-d="report">📄 Отчёт партнёру</button>
      </div>
      <div class="dh-custom"${s.preset === 'custom' ? '' : ' hidden'}><input type="date" data-d="from" value="${esc(r.from)}"> — <input type="date" data-d="to" value="${esc(r.to)}"> <button type="button" class="dh-btn" data-d="apply">Показать</button></div>
      <p class="dh-sub">${esc(r.from === r.to ? new Date(r.from + 'T12:00').toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }) : dShort(r.from) + ' – ' + dShort(r.to) + ' ' + r.to.slice(0, 4))}${s.back ? ' <button type="button" class="dh-link" data-d="back">↩ вернуться к периоду</button>' : ''}${chips ? ' · только: ' + chips + ' <button type="button" class="dh-link" data-unf="*">сбросить</button>' : ''}</p>
    </div>`;
  }

  // ---------- 📊 Обзор ----------
  const KPIS = [['people', 'Люди', v => n(v)], ['avgSec', 'Время на сайте', mmss], ['views', 'Просмотры', v => n(v)], ['birds', 'Новые птички', v => n(v)]];
  function overview() {
    const s = st(), k = D.kpi, p = D.kpiPrev, ser = D.series || [], sp = D.seriesPrev || null;
    const key = s.kpi === 'avgSec' ? 'sec' : s.kpi;
    const unit = { people: 'чел.', views: 'просм.', sec: '', birds: 'птичек' }[key];
    const evBy = {}; for (const e of D.events || []) (evBy[e.day] = evBy[e.day] || []).push(e);
    const pts = ser.map((x, i) => ({ day: x.day, v: key === 'sec' ? x.sec : x[key] || 0, pv: sp && sp[i] ? (key === 'sec' ? sp[i].sec : sp[i][key] || 0) : null, pday: sp && sp[i] ? sp[i].day : null, ev: evBy[x.day] || [] }));
    const kpiH = KPIS.map(([id, l, f]) => {
      const v = k[id], pv = p ? p[id] : null;
      const d = id === 'avgSec' ? (v != null && pv != null ? `<span class="${v >= pv ? 'dh-up' : 'dh-dn'}">${v >= pv ? '▲' : '▼'} ${mmss(Math.abs(v - pv))}</span>` : '') : delta(v || 0, pv);
      const filt = Object.keys(s.f).length && id === 'birds'; // птички — по всему сайту, фильтры к ним не применяются
      const sub = v == null && id === 'avgSec' && D.stayFirst ? `<small>считаем с ${esc(dShort(D.stayFirst))}</small>` : filt ? '<small>по всему сайту</small>' : d;
      return `<button type="button" class="dh-kpi${s.kpi === id ? ' on' : ''}" data-kpi="${id}"><small>${l}</small><b>${v == null ? '—' : f(v)}</b>${sub}</button>`;
    }).join('');
    const timeNote = D.stayFirst && D.stayFirst > D.from ? `<p class="dh-note">⏱ Время на всех страницах сайт считает с ${esc(dShort(D.stayFirst))} — до этого дня его нет.</p>` : '';
    // сейчас на сайте: 48 часов столбиками
    const now = D.now || { people: 0, hours: [], pages: [] }, hm = Object.fromEntries(now.hours.map(x => [x.h, x.n])), hs = Array.from({ length: 48 }, (_, i) => hm[now.h0 + i] || 0), hmax = Math.max(1, ...hs);
    const nowH = `<div class="dh-live"><span class="dh-dot"></span>${n(now.people)}</div><small class="dh-mut">человек за последние 30 минут</small>
      <div class="dh-mini" title="Люди по часам за 48 часов">${hs.map((v, i) => `<i style="height:${v ? Math.max(6, v * 100 / hmax) : 2}%" title="${v} чел."></i>`).join('')}</div>
      ${now.pages.length ? `<h4>Куда смотрят сейчас</h4><ul class="dh-list">${now.pages.map(x => `<li><span>${esc(x.label)}</span><b>${n(x.n)}</b></li>`).join('')}</ul>` : '<p class="dh-empty">Сейчас тихо.</p>'}`;
    const best = (D.best || []).slice(0, 6);
    const stay = (D.best || []).filter(x => x.avgSec != null && x.timed >= 3).sort((a, b) => b.avgSec - a.avgSec).slice(0, 6);
    const T = D.teaser || {}, nr = T.newRet || {}, mob = (T.devices || []).find(x => x.k === 'Телефон'), tot = (T.devices || []).reduce((a, x) => a + x.n, 0);
    const aud = [nr.known ? `${pct(nr.fresh, nr.known)}% новые` : '', ...(T.countries || []).map(c => `${flag(c.k)} ${pct(c.n, k.people)}%`), mob ? `📱 ${pct(mob.n, tot)}%` : ''].filter(Boolean).join(' · ');
    const peak = T.peak ? `Пик: ${WD[T.peak[0]]} ${T.peak[1]}:00–${(T.peak[1] + 1) % 24}:00` : '';
    const cont = [T.art ? `Больше всего читают «${esc(T.art.title)}» — ${n(T.art.people)} чел.` : '', T.artUp ? `Лучше обычного: «${esc(T.artUp.title)}» ▲ ${T.artUp.vs}×` : '', T.artDown ? `Хуже обычного: «${esc(T.artDown.title)}» ▼ ${T.artDown.vs}×` : ''].filter(Boolean).join('<br>');
    const fl = T.flow || {}, path = [fl.home && fl.next && fl.next.length ? `С главной: ${fl.next.map(x => `${pct(x.n, fl.home)}% → ${esc(x.name)}`).join(', ')}, ${pct(fl.left, fl.home)}% уходят` : '', T.campaign ? `Лучшая метка: ${esc(T.campaign.k)} — ${n(T.campaign.n)} чел.` : ''].filter(Boolean).join('<br>');
    return `<div class="dh-g2">
        <section class="dh-card dh-main"><div class="dh-kpis">${kpiH}</div>${bigChart(pts, { prev: !!sp, time: key === 'sec', unit, label: 'График за период' })}
          <p class="dh-note">Наведите на график (на телефоне — нажмите) — число за день; нажмите ещё раз — откроется этот день. ${sp ? 'Пунктир — ' + (D.cmp === 'year' ? 'год назад' : 'прошлый период') + '. ' : ''}Значки сверху — вышла статья 📰 или ссылка с меткой 🏷 (цифра — сколько в этот день).</p>${s.kpi === 'avgSec' ? timeNote : ''}</section>
        ${card('Сейчас на сайте', nowH, '', 'за 48 часов')}
      </div>
      <div class="dh-g3">
        ${card('Лучшее за период', bars(best.map(x => ({ k: x.k, n: x.people, t: x.avgSec, name: secLabel(x.k) })), { fk: 'sec', label: r => esc(r.name), val: r => n(r.n), extra: r => r.t != null ? mmss(r.t) : '' }), '', 'люди · время')}
        ${card('Откуда приходят', bars(D.sources, { fk: 'src', label: r => `${SRC_IC[r.k] || '🌐'} ${esc(r.k)}` }))}
        ${card('Дольше всего остаются', stay.length ? bars(stay.map(x => ({ k: x.k, n: x.avgSec, name: secLabel(x.k), p: x.timed })), { fk: 'sec', label: r => esc(r.name), val: r => mmss(r.n), extra: r => n(r.p) + ' чел.' }) : '<p class="dh-empty">Время на страницах появится в течение дня.</p>', '', 'в среднем на человека')}
      </div>
      <div class="dh-g3 dh-teasers">
        <button type="button" class="dh-card dh-teaser" data-tab="audience"><h3><span>👥 Аудитория</span><i>подробнее →</i></h3><p>${aud || 'Пока мало данных'}${peak ? '<br>' + peak : ''}</p></button>
        <button type="button" class="dh-card dh-teaser" data-tab="content"><h3><span>📰 Контент</span><i>подробнее →</i></h3><p>${cont || 'Пока мало данных'}</p></button>
        <button type="button" class="dh-card dh-teaser" data-tab="paths"><h3><span>🧭 Пути</span><i>подробнее →</i></h3><p>${path || 'Пока мало данных'}</p></button>
      </div>`;
  }

  // ---------- 👥 Аудитория ----------
  function audience() {
    const s = st(), nr = D.newRet || {}, tot = D.total || 0;
    const segs = [['', 'Все'], ['new', 'Новые'], ['ret', 'Вернувшиеся'], ['bird', 'Птички (вошли)']].map(([k, l]) => `<button type="button" class="dh-pill${(s.f.seg || '') === k ? ' on' : ''}" data-seg="${k}">${l}</button>`).join('');
    const ret = nr.known ? pct(nr.few + nr.many, nr.known) : null, prevRet = D.newRetPrev && D.newRetPrev.known ? pct(D.newRetPrev.ret, D.newRetPrev.known) : null;
    const dev = D.devices || [], devT = dev.reduce((a, x) => a + x.n, 0), mob = dev.find(x => x.k === 'Телефон');
    // подсказка словами: 2–3 главных наблюдения
    const hrs = D.hours || [], grid = {};
    for (const x of hrs) { const [w, h] = rigaWH(x.h); const k = w + ':' + h; grid[k] = (grid[k] || 0) + x.n; }
    const top = Object.entries(grid).sort((a, b) => b[1] - a[1])[0];
    const sn = (D.sourcesNew || [])[0], c0 = (D.countries || [])[0];
    const ins = [ret != null ? `${ret}% людей уже бывали на сайте раньше${prevRet != null ? ` (было ${prevRet}%)` : ''}.` : '', sn ? `Больше всего новых приходит из ${esc(sn.k)}.` : '', c0 ? `Чаще всего заходят из страны ${flag(c0.k)} ${esc(region(c0.k))} (${pct(c0.n, tot)}%).` : '',
      mob && devT ? `${pct(mob.n, devT)}% смотрят с телефона.` : '', top ? `Пик — ${WD[top[0].split(':')[0]]} ${top[0].split(':')[1]}:00 по Риге.` : ''].filter(Boolean).join(' ');
    const max = Math.max(1, ...Object.values(grid));
    let heat = '<span></span>' + Array.from({ length: 24 }, (_, i) => `<span>${i % 6 ? '' : i}</span>`).join('');
    WD.forEach((d, w) => { heat += `<span>${d}</span>`; for (let h = 0; h < 24; h++) { const v = grid[w + ':' + h] || 0; heat += `<i style="opacity:${v ? (0.15 + 0.85 * v / max).toFixed(2) : 0.06}" title="${d} ${h}:00 — ${v} чел."></i>`; } });
    const vkNote = !nr.known ? `<p class="dh-empty">Новых и вернувшихся сайт считает с ${esc(dShort(D.vkFirst || RIGA()))} — данные появятся за день-два.</p>` : (D.vkFirst && D.vkFirst > D.from ? `<p class="dh-note">Считаем с ${esc(dShort(D.vkFirst))}.</p>` : '');
    const half = Math.ceil((D.countries || []).length / 2);
    const cRow = rows => bars(rows, { fk: 'country', total: tot, max: 6, label: r => `${flag(r.k)} ${esc(region(r.k))}`, extra: r => r.avgSec != null ? mmss(r.avgSec) : '' });
    return `<div class="dh-segs">${segs}</div>
      ${ins ? `<p class="dh-insight">💡 ${ins}</p>` : ''}
      <div class="dh-g4">
        ${card('Новые и свои', nr.known ? `<div class="dh-dn-row">${donut([[pct(nr.fresh, nr.known), 'dh-d1']])}<ul class="dh-leg"><li><b class="dh-d1"></b>Новые ${pct(nr.fresh, nr.known)}%</li><li><b class="dh-d0"></b>Вернулись ${pct(nr.few + nr.many, nr.known)}%</li></ul></div>${vkNote}` : vkNote)}
        ${card('Устройство', devT ? `<div class="dh-dn-row">${donut(dev.slice(0, 3).map((x, i) => [pct(x.n, devT), 'dh-d' + (i + 1)]))}<ul class="dh-leg">${dev.slice(0, 3).map((x, i) => `<li class="dh-click" data-fk="device" data-fv="${esc(x.k)}" tabindex="0"><b class="dh-d${i + 1}"></b>${DEV_IC[x.k] || ''} ${esc(x.k)} ${pct(x.n, devT)}%</li>`).join('')}</ul></div>` : '<p class="dh-empty">Нет данных.</p>')}
        ${card('Язык сайта', bars(D.langs, { fk: 'lang' }))}
        ${card('Как часто приходят', nr.known ? `<ul class="dh-list"><li><span>1 день</span><b>${pct(nr.fresh, nr.known)}%</b></li><li><span>2–4 дня</span><b>${pct(nr.few, nr.known)}%</b></li><li><span>5 дней и больше</span><b>${pct(nr.many, nr.known)}%</b></li><li><span>🐦 вошли птичкой</span><b>${pct(nr.members, tot)}%</b></li></ul>` : vkNote)}
      </div>
      <div class="dh-g2">
        ${card('Страны', `<div class="dh-cols">${cRow((D.countries || []).slice(0, half))}${cRow((D.countries || []).slice(half))}</div>`, '', 'люди · время на сайте')}
        ${card('Когда приходят', `<div class="dh-heat">${heat}</div>`, '', 'по Риге')}
      </div>
      <div class="dh-g3">
        ${card('Откуда новые', bars(D.sourcesNew, { fk: 'src', label: r => `${SRC_IC[r.k] || '🌐'} ${esc(r.k)}` }))}
        ${card('Браузер и приложение', bars(D.browsers, { total: tot }))}
        ${card('Система', bars(D.os, { total: tot }))}
      </div>`;
  }

  // ---------- 📰 Контент ----------
  function content() {
    const s = st(), art = s.grp === 'art';
    const pills = GRP.map(([k, l]) => `<button type="button" class="dh-pill${s.grp === k ? ' on' : ''}" data-grp="${k}">${l}</button>`).join('');
    let list = '';
    if (art) {
      const a = D.articles || [];
      list = a.length ? `<table class="dh-tbl"><thead><tr><th>Статья</th><th>Люди</th><th>Время</th><th>Дочитали</th><th>♥ 💬</th><th title="Как статья идёт по сравнению с обычной за те же первые дни после выхода">Сравн.</th></tr></thead><tbody>
        ${a.map(x => `<tr class="dh-row${s.row === 'a:' + x.k ? ' on' : ''}" data-row="a:${esc(x.k)}" tabindex="0"><td><b>${esc(x.title)}</b><small>${x.published ? esc(dShort(x.published)) + ' · ' : ''}${Object.keys(x.langs).sort().join(' ')}</small></td><td>${n(x.people)}</td><td>${mmss(x.avgSec)}</td><td>${x.donePct == null ? '—' : x.donePct + '%'}</td><td>${n(x.likes)} · ${n(x.comments)}</td>
          <td>${x.vs == null ? '—' : x.vs >= 1.1 ? `<span class="dh-up">▲ ${x.vs}×</span>` : x.vs <= 0.9 ? `<span class="dh-dn">▼ ${x.vs}×</span>` : '≈'}</td></tr>`).join('')}</tbody></table>
        <p class="dh-note">«Сравн.» — люди за первые дни после выхода (до 7) против обычной статьи за те же дни. «Дочитали» — дошли до ¾ статьи.</p>` : '<p class="dh-empty">За период статьи не открывали.</p>';
    } else {
      const sc = D.sections || [];
      list = sc.length ? `<table class="dh-tbl"><thead><tr><th>Раздел</th><th>Люди</th><th>Просмотры</th><th>Время</th>${D.cmp !== 'none' ? '<th>Δ люди</th>' : ''}</tr></thead><tbody>
        ${sc.map(x => `<tr class="dh-row${s.row === 's:' + x.k ? ' on' : ''}" data-row="s:${esc(x.k)}" tabindex="0"><td><b>${esc(secLabel(x.k))}</b></td><td>${n(x.people)}</td><td>${n(x.views)}</td><td>${mmss(x.avgSec)}</td>${D.cmp !== 'none' ? `<td>${delta(x.people, x.prevPeople)}</td>` : ''}</tr>`).join('')}</tbody></table>` : '<p class="dh-empty">За период сюда не заходили.</p>';
    }
    return `<div class="dh-segs">${pills}<a class="dh-link dh-r" href="#antable">📋 Все страницы подробно (таблица)</a></div>
      <div class="dh-g2 dh-content"><section class="dh-card">${list}</section>${detail()}</div>`;
  }
  function detail() {
    const s = st(), d = D.detail;
    if (!s.row) return '<section class="dh-card dh-det"><p class="dh-empty">Нажмите на строку слева — здесь будет подробно: по дням, откуда пришли, куда пошли дальше.</p></section>';
    if (!d) return '<section class="dh-card dh-det"><p class="dh-empty">Загрузка…</p></section>';
    const isArt = s.row.startsWith('a:'), key = s.row.slice(2);
    const a = isArt ? (D.articles || []).find(x => x.k === key) : null, sc = !isArt ? (D.sections || []).find(x => x.k === key) : null;
    const name = a ? a.title : secLabel(key);
    const top = a ? [['Люди', n(a.people)], ['Время', mmss(a.avgSec)], ['Дочитали', a.donePct == null ? '—' : a.donePct + '%'], ['♥ / 💬', `${n(a.likes)} / ${n(a.comments)}`]]
      : sc ? [['Люди', n(sc.people)], ['Просмотры', n(sc.views)], ['Время', mmss(sc.avgSec)], ['Δ', delta(sc.people, sc.prevPeople) || '—']] : [];
    const ser = d.series || [], days = Object.fromEntries(ser.map(x => [x.day, x.n]));
    const all = []; for (let x = D.from; x <= D.to && all.length < 400; x = dAdd(x, 1)) all.push(days[x] || 0);
    const depth = d.depth ? `<h4>Докуда читают <i>% читателей на каждом месте статьи · ${n(d.readers)} чтений</i></h4>${lineSvg(d.depth, null, { h: 110, w: 400, tips: d.depth.map((v, i) => `${i * 10}% статьи — ${v}% читателей`), label: 'Докуда читают' })}
      <p class="dh-note">${depthNote(d.depth)}</p>` : (isArt ? '<p class="dh-empty">Чтений этой статьи за период пока нет.</p>' : '');
    const first = isArt && d.first ? `<h4>Первые 7 дней <i>${d.typical ? 'пунктир — обычная статья' : ''}</i></h4>${lineSvg(d.first, d.typical, { h: 80, w: 300, tips: d.first.map((v, i) => `день ${i + 1}: ${v} чел.${d.typical ? ` (обычно ${d.typical[i]})` : ''}`), label: 'Первые 7 дней' })}` : '';
    const nextRows = [...(d.next || []).slice(0, 6).map(x => ({ k: x.label, n: x.n })), { k: 'ушли с сайта', n: d.left, off: 1 }];
    return `<section class="dh-card dh-det"><h3><span>${esc(name)}</span>${isArt ? ` <a class="dh-link" href="/ru/blog/${esc(key)}/" target="_blank">открыть ↗</a>` : ''}</h3>
      <div class="dh-mstats">${top.map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join('')}</div>
      <h4>По дням</h4>${lineSvg(all, null, { h: 70, w: 400, label: 'Люди по дням' })}
      ${depth}
      <div class="dh-cols"><div><h4>Откуда пришли</h4>${bars(d.sources, { label: r => `${SRC_IC[r.k] || '🌐'} ${esc(r.k)}` })}${d.from && d.from.length ? `<h4>С какой страницы сайта</h4>${bars(d.from.map(x => ({ k: x.label, n: x.n })))}` : ''}</div>
        <div><h4>Куда пошли после</h4>${d.total ? bars(nextRows, { total: d.total, max: 7, label: r => r.off ? `<span class="dh-mut">${esc(r.k)}</span>` : esc(r.k) }) : '<p class="dh-empty">Нет данных.</p>'}</div></div>
      <div class="dh-cols"><div><h4>Язык</h4>${bars(d.langs)}</div><div>${first || `<h4>Устройство</h4>${bars(d.devices)}`}</div></div>
      ${!isArt && d.pages && d.pages.length > 1 ? `<h4>Страницы раздела</h4>${bars(d.pages.map(x => ({ k: x.label, n: x.n })), { val: r => n(r.n), max: 10 })}` : ''}
    </section>`;
  }
  function depthNote(dp) {
    let drop = 0, at = 0;
    for (let i = 1; i < dp.length; i++) if (dp[i - 1] - dp[i] > drop) { drop = dp[i - 1] - dp[i]; at = i * 10; }
    return `До конца доходят ${dp[10]}% читателей.${drop >= 10 ? ` Больше всего уходят около ${at}% статьи (−${drop}%) — посмотрите, что там.` : ''}`;
  }

  // ---------- 🧭 Пути ----------
  function paths() {
    const k = D.kpi || {}, p = D.kpiPrev, fl = D.flow || {}, sc = D.sections || [];
    const strip = [['Люди', n(k.people), delta(k.people, p && p.people)], ['Просмотры', n(k.views), delta(k.views, p && p.views)], ['Страниц за визит', k.people ? (k.views / k.people).toFixed(1).replace('.', ',') : '—', ''],
      ['Время', mmss(k.avgSec), ''], ['Ушли сразу', k.bounce == null ? '—' : k.bounce + '%', '']];
    const third = (fl.next || []).slice(0, 4).map(x => { const m = (D.moves || []).find(y => y.a === x.k && y.b !== ''); return m ? `<div class="dh-fn">${esc(m.bn)} <b>${m.pct}%</b><small>из «${esc(x.name)}»</small></div>` : `<div class="dh-fn dh-mut">из «${esc(x.name)}» дальше не шли</div>`; }).join('');
    const flow = fl.home ? `<div class="dh-flow"><div><div class="dh-fn">🏠 Главная <b>${n(fl.home)}</b></div></div>
      <div>${(fl.next || []).slice(0, 4).map(x => `<div class="dh-fn dh-click" data-fk="sec" data-fv="${esc(x.k)}" tabindex="0">→ ${esc(x.name)} <b>${pct(x.n, fl.home)}%</b></div>`).join('')}<div class="dh-fn dh-mut">ушли <b>${pct(fl.left, fl.home)}%</b></div></div>
      <div>${third}</div></div>` : '<p class="dh-empty">На главную за период не заходили.</p>';
    const links = D.links || [], campN = Object.fromEntries((D.campaigns || []).map(x => [x.k, x.n]));
    const utm = (pp, s, c) => `https://www.pigeonpolly.com${pp}${pp.includes('?') ? '&' : '?'}utm_source=${encodeURIComponent(s)}&utm_campaign=${encodeURIComponent(c)}`;
    const camp = `${(D.campaigns || []).length ? bars(D.campaigns, { fk: 'campaign', val: r => n(r.n), max: 8, label: r => '🏷 ' + esc(r.k) }) : '<p class="dh-empty">По ссылкам с метками за период не приходили.</p>'}
      <details class="dh-utm"><summary>＋ Создать ссылку с меткой · сохранено: ${links.length}</summary>
        <p class="dh-note">Ставьте такую ссылку в пин, пост или сторис — и здесь будет видно, сколько людей пришло именно по ней.</p>
        <div class="dh-utm-f"><input type="text" data-utm="p" value="/" aria-label="Страница"><select data-utm="s" aria-label="Где выложите">${['pinterest', 'instagram', 'facebook', 'tiktok', 'threads', 'telegram', 'linkedin', 'patreon', 'email'].map(x => `<option>${x}</option>`).join('')}</select>
          <input type="text" data-utm="c" placeholder="Название (pin-001)" aria-label="Название"><button type="button" class="dh-btn dh-fill" data-utm="go">Сохранить и скопировать</button></div><p class="dh-note" data-utm="out"></p>
        ${links.length ? `<ul class="dh-list">${links.map(l => `<li><span><b>${esc(l.campaign)}</b> <small>${esc(l.source)} → ${esc(l.path)}</small></span><b>${n(campN[l.campaign] || 0)}</b><button type="button" class="dh-link" data-copy="${esc(utm(l.path, l.source, l.campaign))}">📋</button><button type="button" class="dh-link" data-del="${l.id}" title="Удалить">🗑</button></li>`).join('')}</ul>` : ''}
      </details>`;
    return `<section class="dh-card dh-strip">${strip.map(([l, v, d]) => `<div><small>${l}</small><b>${v}</b>${d}</div>`).join('')}<div class="dh-spark">${lineSvg((D.series || []).map(x => x.n), null, { h: 56, w: 400, label: 'Люди по дням' })}</div></section>
      <div class="dh-g3">
        ${card('Разделы', bars(sc.map(x => ({ k: x.k, n: x.views, name: secLabel(x.k) })), { fk: 'sec', max: 8, label: r => esc(r.name), val: r => n(r.n) }), '', 'просмотры · нажмите — только эти люди')}
        ${card('Путь по сайту', flow, '', 'с главной → дальше')}
        ${card('Ссылки с метками', camp, '', 'кампании')}
      </div>
      <div class="dh-g3">
        ${card('Переходы между разделами', (D.moves || []).length ? `<ul class="dh-list">${D.moves.slice(0, 10).map(m => `<li><span>${esc(m.an)} → ${esc(m.bn)}</span><b>${n(m.n)}</b><small>${m.pct != null ? m.pct + '%' : ''}</small></li>`).join('')}</ul>` : '<p class="dh-empty">Нет данных.</p>', '', 'люди · доля раздела')}
        ${card('Первая страница', bars((D.entries || []).map(x => ({ k: x.label, n: x.n })), { val: r => n(r.n), max: 8 }), '', 'куда попадают извне')}
        ${card('Сайты-ссылки', bars(D.refs, { val: r => n(r.n), max: 8, label: r => '🌐 ' + esc(r.k) }))}
      </div>`;
  }

  // ---------- экран целиком ----------
  async function load() {
    const s = st(), my = ++busy;
    if (!main) return;
    if (!D) main.innerHTML = '<div class="dh">' + bar() + '<p class="dh-empty">Загрузка…</p></div>';
    else main.querySelector('.dh') && main.querySelector('.dh').classList.add('dh-busy');
    try { const d = await api(query()); if (my !== busy) return; D = d; }
    catch (e) { if (my !== busy) return; main.innerHTML = '<div class="dh">' + bar() + `<p class="dh-empty">${e.code === 'admin' || e.code === 403 ? 'Этот кабинет только для админа.' : e.code === 'login' || e.code === 401 ? 'Войдите, чтобы открыть кабинет.' : 'Не получилось загрузить: ' + esc(e.message)}</p></div>`; wire(); return; }
    render();
  }
  function render() {
    const s = st(); if (!main || !D) return;
    const body = D.tab !== s.tab ? '<p class="dh-empty">Загрузка…</p>' : s.tab === 'audience' ? audience() : s.tab === 'content' ? content() : s.tab === 'paths' ? paths() : overview();
    main.innerHTML = `<div class="dh">${bar()}${body}<p class="dh-foot">Свои цифры сайта, без cookie. Дни — по Риге, сегодня ещё идёт.${D.first ? ` Статистика — с ${esc(dShort(D.first))}` : ''}</p></div>`;
    wire();
  }
  const go = (fn) => { fn(st()); sync(); load(); };
  function wire() {
    const q = sel => main.querySelector(sel), qa = sel => main.querySelectorAll(sel);
    qa('[data-tab]').forEach(b => b.onclick = () => go(s => { s.tab = b.dataset.tab; s.row = ''; }));
    const pre = q('[data-d="preset"]'); if (pre) pre.onchange = () => { const s = st(); s.preset = pre.value; s.back = null; if (s.preset === 'custom') { q('.dh-custom').hidden = false; return; } go(x => { x.row = ''; }); };
    const ap = q('[data-d="apply"]'); if (ap) ap.onclick = () => { const f = q('[data-d="from"]').value, t = q('[data-d="to"]').value; if (f && t) go(s => { s.preset = 'custom'; s.from = f; s.to = t; }); };
    const cmp = q('[data-d="cmp"]'); if (cmp) cmp.onchange = () => go(s => { s.cmp = cmp.value; });
    const add = q('[data-d="add"]'); if (add) add.onchange = () => { const [k, ...v] = add.value.split('|'); if (k) go(s => { s.f[k] = v.join('|'); s.row = ''; }); };
    qa('[data-unf]').forEach(b => b.onclick = () => go(s => { if (b.dataset.unf === '*') s.f = {}; else delete s.f[b.dataset.unf]; s.row = ''; }));
    const pick = el => go(s => { const k = el.dataset.fk, v = el.dataset.fv; if (String(s.f[k] ?? '') === v) delete s.f[k]; else s.f[k] = k === 'sec' && v === '' ? 'home' : v; s.row = ''; });
    qa('.dh-click[data-fk]').forEach(el => { el.onclick = () => pick(el); el.onkeydown = e => { if (e.key === 'Enter') pick(el); }; });
    qa('[data-kpi]').forEach(b => b.onclick = () => { st().kpi = b.dataset.kpi; save(); render(); });
    qa('[data-seg]').forEach(b => b.onclick = () => go(s => { if (b.dataset.seg) s.f.seg = b.dataset.seg; else delete s.f.seg; }));
    qa('[data-grp]').forEach(b => b.onclick = () => go(s => { s.grp = b.dataset.grp; s.row = ''; }));
    qa('[data-row]').forEach(tr => { const open = () => go(s => { s.row = s.row === tr.dataset.row ? '' : tr.dataset.row; }); tr.onclick = e => { if (!e.target.closest('a')) open(); }; tr.onkeydown = e => { if (e.key === 'Enter') open(); }; });
    const csv = q('[data-d="csv"]'); if (csv) csv.onclick = exportCsv;
    const rep = q('[data-d="report"]'); if (rep) rep.onclick = reportDialog;
    utmWire(); chartWire();
    const bk = q('[data-d="back"]'); if (bk) bk.onclick = () => go(s => { Object.assign(s, s.back || { preset: '28' }); s.back = null; });
  }
  function utmWire() {
    const copy = (t, b) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { b.textContent = '✓'; setTimeout(() => b.textContent = '📋', 1400); }).catch(() => prompt('Скопируйте ссылку:', t));
    main.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy, b));
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      if (!confirm('Удалить эту ссылку из списка? Заходы по ней останутся в статистике.')) return;
      await fetch('/api/admin/links', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ delete: Number(b.dataset.del) }) }).catch(() => {});
      load();
    });
    const goB = main.querySelector('[data-utm="go"]'); if (!goB) return;
    const out = main.querySelector('[data-utm="out"]');
    goB.onclick = async () => {
      let p = main.querySelector('[data-utm="p"]').value.trim() || '/'; p = p.replace(/^https?:\/\/[^/]+/, '').split('#')[0]; if (!p.startsWith('/')) p = '/' + p; if (!/[?.]/.test(p) && !p.endsWith('/')) p += '/';
      const c = main.querySelector('[data-utm="c"]').value.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9а-яё_-]/gi, ''), src = main.querySelector('[data-utm="s"]').value;
      if (!c) { out.textContent = 'Напишите название, например pin-001.'; return; }
      const ok = await fetch(p.split('?')[0], { method: 'HEAD' }).then(r => r.ok).catch(() => true);
      if (!ok) { out.textContent = `Страницы ${p} на сайте нет — проверьте адрес.`; return; }
      const r = await fetch('/api/admin/links', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ path: p, source: src, campaign: c, note: '' }) });
      if (!r.ok) { out.textContent = 'Не получилось сохранить.'; return; }
      const link = `https://www.pigeonpolly.com${p}${p.includes('?') ? '&' : '?'}utm_source=${encodeURIComponent(src)}&utm_campaign=${encodeURIComponent(c)}`;
      navigator.clipboard && navigator.clipboard.writeText(link).catch(() => {});
      await load(); const o = main.querySelector('[data-utm="out"]'); if (o) { o.textContent = 'Сохранено и скопировано: ' + link; o.closest('details').open = true; }
    };
  }

  // ---------- CSV: цифры текущей вкладки ----------
  function exportCsv() {
    const s = st(), L = [], add = (title, head, rows) => { if (!rows || !rows.length) return; L.push([title], head, ...rows, []); };
    add('Период', ['с', 'по', 'фильтры'], [[D.from, D.to, Object.entries(s.f).map(([k, v]) => `${k}=${v}`).join(' ')]]);
    if (D.kpi) add('Главное', ['Люди', 'Просмотры', 'Заходы извне', 'Время на сайте, с', 'Ушли сразу, %', 'Новые птички'], [[D.kpi.people, D.kpi.views, D.kpi.entries, D.kpi.avgSec ?? '', D.kpi.bounce ?? '', D.kpi.birds ?? '']]);
    if (D.series && D.series[0] && 'people' in D.series[0]) add('По дням', ['День', 'Люди', 'Просмотры', 'Время, с', 'Новые птички'], D.series.map(x => [x.day, x.people, x.views, x.sec ?? '', x.birds]));
    const kn = (t, rows) => add(t, ['', 'Люди'], (rows || []).map(x => [x.k, x.n]));
    kn('Источники', D.sources); kn('Устройства', D.devices); kn('Язык', D.langs); kn('Браузеры', D.browsers); kn('Системы', D.os); kn('Метки', D.campaigns); kn('Сайты-ссылки', D.refs);
    if (D.countries) add('Страны', ['Страна', 'Люди', 'Время, с'], D.countries.map(x => [region(x.k), x.n, x.avgSec ?? '']));
    if (D.best || D.sections) add('Разделы', ['Раздел', 'Люди', 'Просмотры', 'Время, с'], (D.sections || D.best).map(x => [x.name, x.people, x.views, x.avgSec ?? '']));
    if (D.articles) add('Статьи', ['Статья', 'Вышла', 'Люди', 'Просмотры', 'Время, с', 'Дочитали, %', 'Лайки', 'Комментарии', 'К обычной, ×'], D.articles.map(x => [x.title, x.published || '', x.people, x.views, x.avgSec ?? '', x.donePct ?? '', x.likes, x.comments, x.vs ?? '']));
    if (D.moves) add('Переходы', ['Откуда', 'Куда', 'Люди'], D.moves.map(m => [m.an, m.bn, m.n]));
    const text = L.map(l => l.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' })); a.download = `pigeonpolly-${s.tab}-${D.from}-${D.to}.csv`; a.click();
  }

  // ---------- 📄 Отчёт партнёру: одна страница для печати в PDF (EN/LV/RU), без имён и ников ----------
  const RT = {
    en: { loc: 'en-GB', kit: 'MEDIA KIT', who: 'Alina Otkinska · artist, Riga', vis: 'Visitors', time: 'Avg. time on site', views: 'Page views', ret: 'Returning', vsPrev: 'vs previous period', min: 'min',
      aud: 'Audience', src: 'Where they come from', best: 'Most visited', trend: 'Visitors per day', foot: 'Own privacy-friendly analytics, no cookies', gen: 'generated', mob: 'Mobile', desk: 'Desktop', tab: 'Tablet', lang: 'Site language',
      srcN: { 'Напрямую': 'Direct', 'Другие сайты': 'Other sites', 'Почта': 'Email', 'Другие поисковики': 'Other search', 'ChatGPT и др. ИИ': 'ChatGPT & other AI' } },
    lv: { loc: 'lv-LV', kit: 'MEDIJU KOMPLEKTS', who: 'Alina Otkinska · māksliniece, Rīga', vis: 'Apmeklētāji', time: 'Vidējais laiks vietnē', views: 'Lapu skatījumi', ret: 'Atgriežas', vsPrev: 'pret iepriekšējo periodu', min: 'min',
      aud: 'Auditorija', src: 'No kurienes nāk', best: 'Apmeklētākais', trend: 'Apmeklētāji dienā', foot: 'Vietnes pašas statistika bez sīkdatnēm', gen: 'izveidots', mob: 'Telefons', desk: 'Dators', tab: 'Planšete', lang: 'Vietnes valoda',
      srcN: { 'Напрямую': 'Tieši', 'Другие сайты': 'Citas vietnes', 'Почта': 'E-pasts', 'Другие поисковики': 'Citas meklētājprogrammas', 'ChatGPT и др. ИИ': 'ChatGPT un citi MI' } },
    ru: { loc: 'ru-RU', kit: 'МЕДИАКИТ', who: 'Алина Откинская · художник, Рига', vis: 'Посетители', time: 'Среднее время на сайте', views: 'Просмотры', ret: 'Возвращаются', vsPrev: 'к прошлому периоду', min: 'мин',
      aud: 'Аудитория', src: 'Откуда приходят', best: 'Самое посещаемое', trend: 'Посетители по дням', foot: 'Своя статистика сайта, без cookie', gen: 'создано', mob: 'Телефон', desk: 'Компьютер', tab: 'Планшет', lang: 'Язык сайта', srcN: {} },
  };
  function reportDialog() {
    const old = document.getElementById('dh-rep'); if (old) old.remove();
    const box = document.createElement('div'); box.id = 'dh-rep'; box.className = 'dh-modal';
    const r = rangeOf();
    box.innerHTML = `<div class="dh-sheet" role="dialog" aria-label="Отчёт партнёру"><h3>📄 Отчёт партнёру</h3>
      <p class="dh-note">Одна страница с итогами за ${esc(dShort(r.from))} – ${esc(dShort(r.to))}: без имён, ников и почты. Откроется для печати — выберите «Сохранить как PDF».${Object.keys(st().f).length ? ' Фильтры сверху тоже учитываются.' : ''}</p>
      <label>Язык <select data-r="lang"><option value="en">English</option><option value="lv">Latviešu</option><option value="ru">Русский</option></select></label>
      <fieldset><legend>Что показать</legend>${[['kpi', 'Главные числа'], ['trend', 'График по дням'], ['aud', 'Аудитория: страны, устройства, язык'], ['src', 'Откуда приходят'], ['best', 'Самое посещаемое']].map(([k, l]) => `<label><input type="checkbox" data-r="${k}" checked> ${l}</label>`).join('')}</fieldset>
      <div class="dh-sheet-b"><button type="button" class="dh-btn" data-r="close">Отмена</button><button type="button" class="dh-btn" data-r="csv">⬇ CSV</button><button type="button" class="dh-btn dh-fill" data-r="go">Открыть и сохранить PDF</button></div></div>`;
    document.body.appendChild(box);
    const close = () => box.remove();
    box.onclick = e => { if (e.target === box) close(); };
    box.querySelector('[data-r="close"]').onclick = close;
    const get = async () => api(query('report'));
    box.querySelector('[data-r="csv"]').onclick = async () => { const keep = D; try { D = await get(); exportCsv(); } finally { D = keep; } };
    box.querySelector('[data-r="go"]').onclick = async () => {
      const w = window.open('', '_blank'); // открыть сразу, пока браузер считает нажатие нажатием
      const opt = Object.fromEntries([...box.querySelectorAll('input[data-r]')].map(i => [i.dataset.r, i.checked]));
      let d; try { d = await get(); } catch (e) { if (w) w.close(); alert('Не получилось: ' + e.message); return; }
      const html = reportHtml(d, box.querySelector('[data-r="lang"]').value, opt);
      if (!w) { const b = new Blob([html], { type: 'text/html' }); location.href = URL.createObjectURL(b); return; }
      w.document.open(); w.document.write(html); w.document.close(); close();
    };
  }
  function reportHtml(d, lang, opt) {
    const t = RT[lang], k = d.kpi || {}, p = d.kpiPrev, rg = regionIn(lang), loc = t.loc, num = v => Number(v || 0).toLocaleString(loc);
    const dd = day => new Date(day + 'T12:00').toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
    const nr = d.newRet || {}, devT = (d.devices || []).reduce((a, x) => a + x.n, 0), devN = { 'Телефон': t.mob, 'Компьютер': t.desk, 'Планшет': t.tab };
    const sec = key => { const s = (d.secs || {})[key]; return s ? (lang === 'en' ? s[3] : lang === 'lv' ? s[4] : s[0]) : '/' + key + '/'; };
    const row = (l, v, tot) => `<div class="r"><span class="b"><i style="width:${Math.max(2, pct(v, tot))}%"></i><span>${l}</span></span><b>${pct(v, tot)}%</b></div>`;
    const kp = [[t.vis, num(k.people), p && p.people ? `${k.people >= p.people ? '+' : '−'}${Math.abs(Math.round((k.people - p.people) * 100 / p.people))}% ${t.vsPrev}` : ''],
      [t.time, k.avgSec != null ? mmss(k.avgSec) : '—', k.avgSec != null ? t.min : ''], [t.views, num(k.views), ''], [t.ret, nr.known ? pct(nr.few + nr.many, nr.known) + '%' : '—', '']];
    const ser = (d.series || []).map(x => x.people);
    const best = (d.best || []).filter(x => x.k !== '').slice(0, 5);
    return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>Pigeon Polly Art Lab — ${esc(d.from)}–${esc(d.to)}</title><style>
      @page{size:A4;margin:14mm}*{box-sizing:border-box}body{margin:0;font:13px/1.45 Karla,system-ui,sans-serif;color:#2B1A51;background:#FBF6F1;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .pg{max-width:794px;margin:0 auto;padding:34px}h1{font:600 30px Georgia,serif;margin:2px 0}small,.m{color:#7a6c8c}.k4{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}
      .kk{background:#fff;border:1px solid #eadfd6;border-radius:10px;padding:12px}.kk b{display:block;font:700 24px Georgia,serif;color:#D85A30;margin:2px 0}
      .g2{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:6px}h2{font:700 14px Karla,sans-serif;margin:14px 0 6px}
      .r{display:flex;align-items:center;gap:10px;margin:5px 0}.b{position:relative;flex:1;height:22px;background:#f3ebe4;border-radius:6px;overflow:hidden}.b i{position:absolute;inset:0 auto 0 0;background:#F5C4B3}.b span{position:relative;padding:0 8px;line-height:22px}
      .r b{min-width:40px;text-align:right}svg{width:100%;height:90px;display:block}.foot{margin-top:18px;font-size:11px}.pb{position:fixed;top:12px;right:12px}@media print{.pb{display:none}}
      .pb button{font:700 14px Karla,sans-serif;background:#D85A30;color:#fff;border:0;border-radius:99px;padding:10px 18px;cursor:pointer}
    </style></head><body><div class="pb"><button onclick="print()">PDF / Print</button></div><div class="pg">
      <small>${t.kit} · pigeonpolly.com</small><h1>Pigeon Polly Art Lab</h1><small>${t.who} · ${esc(dd(d.from))} – ${esc(dd(d.to))}</small>
      ${opt.kpi ? `<div class="k4">${kp.map(([l, v, s]) => `<div class="kk"><small>${l}</small><b>${v}</b><small>${s}</small></div>`).join('')}</div>` : ''}
      <div class="g2">
        ${opt.aud ? `<div><h2>${t.aud}</h2>${(d.countries || []).slice(0, 5).map(c => row(`${flag(c.k)} ${esc(rg(c.k))}`, c.n, k.people)).join('')}
          ${(d.devices || []).slice(0, 2).map(x => row((x.k === 'Телефон' ? '📱 ' : '💻 ') + esc(devN[x.k] || x.k), x.n, devT)).join('')}
          <h2>${t.lang}</h2>${(d.langs || []).map(x => row(esc(x.k), x.n, (d.langs || []).reduce((a, y) => a + y.n, 0))).join('')}</div>` : ''}
        ${opt.src ? `<div><h2>${t.src}</h2>${(d.sources || []).slice(0, 7).map(x => row(esc(t.srcN[x.k] || x.k), x.n, (d.sources || []).reduce((a, y) => a + y.n, 0))).join('')}</div>` : ''}
      </div>
      ${opt.best && best.length ? `<h2>${t.best}</h2>${best.map(x => `<div class="r"><span class="b"><i style="width:${pct(x.people, best[0].people)}%"></i><span>${esc(sec(x.k))}</span></span><b>${num(x.people)}</b><small style="min-width:60px;text-align:right">${x.avgSec != null ? mmss(x.avgSec) + ' ' + t.min : ''}</small></div>`).join('')}` : ''}
      ${opt.trend && ser.length > 1 ? `<h2>${t.trend}</h2>${lineSvg(ser, null, { h: 90, w: 700, label: t.trend }).replace('class="dh-svg"', '').replace(/class="dh-grid"/g, 'stroke="#eadfd6"').replace('class="dh-area"', 'fill="#F5C4B3" opacity=".5"').replace('class="dh-line"', 'fill="none" stroke="#D85A30" stroke-width="2.5" vector-effect="non-scaling-stroke"')}` : ''}
      <p class="foot m">${t.foot} · ${t.gen} ${esc(new Date().toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' }))}</p>
    </div><script>setTimeout(function(){print()},400)<\/script></body></html>`;
  }

  window.PPDash = {
    mount(el, qs) { main = el; D = null; parse(qs); sync(); load(); },
    // старые адреса кабинета: #blogstats → «Контент», остальные → «Обзор»
    open(el, tab) { main = el; D = null; const s = st(); if (tab) { s.tab = tab; s.row = ''; } sync(); load(); },
  };
})();
