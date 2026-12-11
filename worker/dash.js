// 📊 Аналитика кабинета — 4 вкладки, как в YouTube Studio (11.12.2026, docs/admin.md «Аналитика: 4 вкладки»):
// Обзор · Аудитория · Контент · Пути. Период, сравнение и фильтры общие; фильтр — по людям: «только те, кто…».
// GET /api/admin/dash?tab=overview|audience|content|paths|report&from=&to=&cmp=prev|year|none
//   &src=&device=&country=&lang=&sec=&campaign=&seg=new|ret|bird &grp=art|games|free|learn|shop|all &row=<ключ>
// Данные: visits (просмотры), stays (время на странице), reads (докуда дочитали статью), users (новые птички).

// разделы сайта: ключ — первая часть адреса без /ru/ и /lv/; [название, группа во вкладке «Контент», значок, EN, LV — для отчёта партнёру]
export const DASH_SECS = {
  '': ['Главная', 'other', '🏠', 'Home', 'Sākums'], blog: ['Блог', 'art', '📰', 'Blog', 'Blogs'], 'art-portfolio': ['Галерея', 'art', '🖼', 'Gallery', 'Galerija'], sketchbook: ['Скетчбук', 'art', '📓', 'Sketchbook', 'Skiču burtnīca'], 'on-walls-and-pages': ['На стенах и страницах', 'art', '🖼', 'On walls and pages', 'Uz sienām un lapām'],
  projects: ['Проекты', 'art', '🗂', 'Projects', 'Projekti'], 'about-me': ['Обо мне', 'other', '👩‍🎨', 'About me', 'Par mani'], 'work-with-me': ['Работать со мной', 'other', '🤝', 'Work with me', 'Sadarbība'], how: ['Как всё устроено', 'other', '❓', 'How it works', 'Kā tas strādā'],
  games: ['Игры', 'games', '🎮', 'Games', 'Spēles'], titos: ['Детектив Титос', 'games', '🕵️', 'Detective Titos', 'Detektīvs Titoss'], wobbleland: ['Воббленд', 'games', '🫧', 'Wobbleland', 'Wobbleland'], potions: ['Зелья', 'games', '🧪', 'Potions', 'Dziras'], pancakes: ['Блинная', 'games', '🥞', 'Pancake shop', 'Pankūku namiņš'],
  train: ['Поезд Полли', 'games', '🚂', "Polly's train", 'Pollija vilciens'], shift: ['Смена', 'games', '⏱', 'Shift', 'Maiņa'], rain: ['Дождик', 'games', '🌧', 'Rain', 'Lietus'], garden: ['Огород', 'games', '🌱', 'Garden', 'Dārzs'], 'ask-polly': ['Спроси Полли', 'games', '🔮', 'Ask Polly', 'Pajautā Pollijam'],
  bird: ['Птичка и кабинет', 'games', '🐦', 'Bird & room', 'Putniņš un istaba'], flock: ['Стая', 'games', '🐦', 'Flock', 'Bars'], 'polly-office': ['Офис Полли', 'games', '🏢', "Polly's office", 'Pollija birojs'], 'polly-helps': ['Полли помогает', 'games', '🦜', 'Polly helps', 'Pollijs palīdz'], norway: ['Room 811', 'games', '🚪', 'Room 811', 'Room 811'],
  challenge: ['Челлендж', 'learn', '🎨', 'Challenge', 'Izaicinājums'], prompts: ['Темы для рисования', 'learn', '✏️', 'Drawing prompts', 'Zīmēšanas tēmas'], palettes: ['Палитры', 'learn', '🎨', 'Palettes', 'Paletes'], 'palette-book': ['Книга палитр', 'learn', '📘', 'Palette book', 'Palešu grāmata'], 'color-mixing': ['Смешивание цветов', 'learn', '🎨', 'Color mixing', 'Krāsu jaukšana'],
  ink: ['Курс туши', 'learn', '🖋', 'Ink course', 'Tušas kurss'], learn: ['Уроки', 'learn', '📚', 'Lessons', 'Nodarbības'], draw: ['Нарисуй', 'learn', '✏️', 'Draw', 'Zīmē'], norsk: ['Норвежский', 'learn', '🇳🇴', 'Norwegian', 'Norvēģu valoda'], 'norsk-lv': ['Norsk A1 latviski', 'learn', '🇳🇴', 'Norsk A1 latviski', 'Norsk A1 latviski'],
  english: ['Английский', 'learn', '🇬🇧', 'English', 'Angļu valoda'], nederlands: ['Нидерландский', 'learn', '🇳🇱', 'Dutch', 'Nīderlandiešu valoda'], 'art-pill': ['ArtPill', 'learn', '💊', 'ArtPill', 'ArtPill'], artpill: ['ArtPill', 'learn', '💊', 'ArtPill', 'ArtPill'], requests: ['Нарисуй мне', 'learn', '🙋', 'Draw me', 'Uzzīmē man'],
  freebies: ['Бесплатное', 'free', '🎁', 'Freebies', 'Bezmaksas'], 'calendar-2027': ['Календарь 2027', 'free', '📅', 'Calendar 2027', 'Kalendārs 2027'], advent: ['Адвент', 'free', '🎄', 'Advent', 'Advente'], postcards: ['Открытки', 'free', '💌', 'Postcards', 'Pastkartes'], 'world-breakfasts': ['Завтраки мира', 'free', '🍳', 'World breakfasts', 'Pasaules brokastis'],
  'autumn-leaves': ['Осенние листья', 'shop', '🍂', 'Autumn leaves', 'Rudens lapas'], rolleicord: ['Rolleicord', 'shop', '📷', 'Rolleicord', 'Rolleicord'], persimmon: ['Хурма', 'shop', '🍊', 'Persimmon', 'Hurma'], shop: ['Магазин', 'shop', '🛍', 'Shop', 'Veikals'], prints: ['Принты', 'shop', '🖼', 'Prints', 'Izdrukas'],
  books: ['Книги', 'shop', '📚', 'Books', 'Grāmatas'], 'e-books': ['Электронные книги', 'shop', '📖', 'E-books', 'E-grāmatas'], privacy: ['Конфиденциальность', 'other', '🔒', 'Privacy', 'Privātums'],
};
const secKey = k => (k === 'ru' || k === 'lv' ? '' : k || '');
// раздел прямо в SQL: /ru/blog/x/ → blog, / → '' (и /ru, /lv — тоже главная)
const P2 = c => `(CASE WHEN ${c} LIKE '/ru/%' OR ${c} LIKE '/lv/%' THEN substr(${c}, 4) ELSE ${c} END)`;
const SECX = c => `(CASE WHEN instr(substr(${P2(c)}, 2), '/') > 0 THEN substr(${P2(c)}, 2, instr(substr(${P2(c)}, 2), '/') - 1) ELSE substr(${P2(c)}, 2) END)`;
const HOME = "('/', '/ru/', '/lv/', '/ru', '/lv')";
const ART = /^\/(?:(?:ru|lv)\/)?blog\/([^/?#]+)\/?$/;

const dDay = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : null;
const shift = (day, n) => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const rigaDay = ts => new Date(ts * 1000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
const span = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000) + 1;
const daysOf = (from, to) => { const out = []; for (let d = from; d <= to && out.length < 401; d = shift(d, 1)) out.push(d); return out; };

function range(url) {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
  let to = dDay(url.searchParams.get('to')) || today, from = dDay(url.searchParams.get('from')) || shift(to, -27);
  if (from > to) [from, to] = [to, from];
  if (from < shift(to, -399)) from = shift(to, -399);
  return { from, to, days: span(from, to) };
}
// фильтры — по людям (суточный vid): «показать только тех, кто пришёл из Pinterest / смотрел Игры / новых…»
const F_SQL = {
  src: ['src = ?'], device: ['device = ?'], country: ['country = ?'], lang: ['lang = ?'], campaign: ['campaign = ?'],
  sec: [v => v === '' || v === 'home' ? `path IN ${HOME}` : `${SECX('path')} = ?`, v => v === '' || v === 'home' ? [] : [v]],
  seg: [v => v === 'new' ? 'vk = 1' : v === 'ret' ? 'vk > 1' : 'member = 1', () => []],
};
function filtersOf(url) {
  const f = {};
  for (const k of Object.keys(F_SQL)) { const v = url.searchParams.get(k); if (v != null && v !== '') f[k] = String(v).slice(0, 120); }
  if (f.seg && !['new', 'ret', 'bird'].includes(f.seg)) delete f.seg;
  return f;
}
// WITH v AS (просмотры периода нужных людей с колонкой sec), p AS (люди: day, vid)
function base(r, f) {
  let sql = `SELECT *, ${SECX('path')} AS sec FROM visits WHERE day >= ? AND day <= ?`; const args = [r.from, r.to];
  for (const [k, v] of Object.entries(f)) {
    const [c, a] = F_SQL[k], cond = typeof c === 'function' ? c(v) : c;
    sql += ` AND (day || '|' || vid) IN (SELECT day || '|' || vid FROM visits WHERE day >= ? AND day <= ? AND ${cond})`;
    args.push(r.from, r.to, ...(a ? a(v) : [v]));
  }
  return { cte: `WITH v AS (${sql}), p AS (SELECT DISTINCT day, vid FROM v)`, args };
}

export async function dashApi(req, env, url, h) {
  if (url.pathname !== '/api/admin/dash' || req.method !== 'GET') return null;
  const u = await h.needUser(req, env);
  if (!(await h.isAdmin(u, env))) h.fail(403, 'admin');
  const all = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results || [];
  const one = async (sql, ...a) => (await all(sql, ...a))[0] || {};
  const R = range(url), f = filtersOf(url);
  const cmp = ['prev', 'year', 'none'].includes(url.searchParams.get('cmp')) ? url.searchParams.get('cmp') : 'prev';
  const P = cmp === 'none' ? null : cmp === 'year'
    ? { from: (Number(R.from.slice(0, 4)) - 1) + R.from.slice(4), to: (Number(R.to.slice(0, 4)) - 1) + R.to.slice(4) }
    : { from: shift(R.from, -R.days), to: shift(R.from, -1) };
  const tab = ['overview', 'audience', 'content', 'paths', 'report'].includes(url.searchParams.get('tab')) ? url.searchParams.get('tab') : 'overview';
  const B = base(R, f), Q = (sql, ...a) => all(`${B.cte} ${sql}`, ...B.args, ...a);
  const BP = P && base(P, f), QP = (sql, ...a) => all(`${BP.cte} ${sql}`, ...BP.args, ...a);

  // названия статей и подписи страниц
  const posts = await all("SELECT id, slug, t_ru, t_en, t_lv, likes, published_at, (SELECT COUNT(*) FROM blog_comments c WHERE c.post_id = blog_posts.id AND c.status = 'ok') AS comments FROM blog_posts WHERE status = 'published'").catch(() => []);
  const bySlug = Object.fromEntries(posts.map(p => [p.slug, p]));
  const ptitle = p => p.t_ru || p.t_en || p.t_lv || p.slug;
  const secName = k => (DASH_SECS[k] || [k ? '/' + k + '/' : 'Главная'])[0];
  const label = path => {
    const m = ART.exec(path || '');
    if (m) return '📰 ' + (bySlug[m[1]] ? ptitle(bySlug[m[1]]) : m[1]);
    const p2 = String(path || '/').replace(/^\/(ru|lv)(\/|$)/, '/'), parts = p2.split('/').filter(Boolean), k = secKey(parts[0] || '');
    const s = DASH_SECS[k];
    return (s ? s[2] + ' ' + s[0] : (k ? '/' + k + '/' : '🏠 Главная')) + (parts.length > 1 ? ' · ' + parts.slice(1).join('/') : '');
  };
  // одинаковые подписи (/titos/ и /ru/titos/) — одной строкой
  const byLabel = rows => { const m = new Map(); for (const r of rows) { const l = label(r.k), o = m.get(l) || { k: r.k, label: l, n: 0 }; o.n += r.n || 0; m.set(l, o); } return [...m.values()].sort((a, b) => b.n - a.n); };
  // сложить строки разделов /ru, /lv в главную
  const bySec = rows => { const m = new Map(); for (const r of rows) { const k = secKey(r.k); const o = m.get(k) || { k, n: 0, v: 0, s: 0, t: 0 }; o.n += r.n || 0; o.v += r.v || 0; o.s += r.s || 0; o.t += r.t || 0; m.set(k, o); } return [...m.values()]; };

  // ---- общие куски ----
  const totals = async (Qx) => {
    const t = (await Qx('SELECT COUNT(*) AS views, COUNT(DISTINCT day || vid) AS people, SUM(entry) AS entries FROM v'))[0] || {};
    const s = (await Qx('SELECT COUNT(*) AS n, SUM(t) AS t FROM (SELECT SUM(s.sec) AS t FROM stays s JOIN p USING (day, vid) GROUP BY s.day, s.vid)'))[0] || {};
    const one1 = (await Qx('SELECT COUNT(*) AS n FROM (SELECT day, vid FROM v GROUP BY day, vid HAVING COUNT(*) = 1)'))[0] || {};
    return { people: t.people || 0, views: t.views || 0, entries: t.entries || 0, timed: s.n || 0, avgSec: s.n ? Math.round(s.t / s.n) : null, bounce: t.people ? Math.round((one1.n || 0) * 100 / t.people) : null };
  };
  const birds = async (r) => {
    const lo = Date.parse(r.from + 'T00:00:00Z') / 1000 - 4 * 3600, hi = Date.parse(r.to + 'T23:59:59Z') / 1000 + 4 * 3600;
    const rows = await all('SELECT created_at FROM users WHERE created_at >= ? AND created_at <= ?', lo, hi).catch(() => []);
    const by = {}; let n = 0;
    for (const x of rows) { const d = rigaDay(x.created_at); if (d >= r.from && d <= r.to) { by[d] = (by[d] || 0) + 1; n++; } }
    return { n, by };
  };
  const series = async (Qx, r, b) => {
    const pv = Object.fromEntries((await Qx('SELECT day, COUNT(DISTINCT vid) AS people, COUNT(*) AS views FROM v GROUP BY day')).map(x => [x.day, x]));
    const st = Object.fromEntries((await Qx('SELECT day, AVG(t) AS a FROM (SELECT s.day, SUM(s.sec) AS t FROM stays s JOIN p USING (day, vid) GROUP BY s.day, s.vid) GROUP BY day')).map(x => [x.day, x.a]));
    return daysOf(r.from, r.to).map(d => ({ day: d, people: (pv[d] || {}).people || 0, views: (pv[d] || {}).views || 0, sec: st[d] != null ? Math.round(st[d]) : null, birds: (b.by || {})[d] || 0 }));
  };
  const sources = async () => (await Q('SELECT src AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 1 AND src IS NOT NULL GROUP BY src ORDER BY n DESC LIMIT 10'));
  const secStats = async (Qx) => {
    const a = bySec(await Qx('SELECT sec AS k, COUNT(DISTINCT day || vid) AS n, COUNT(*) AS v FROM v GROUP BY sec'));
    const t = bySec(await Qx(`SELECT ${SECX('s.path')} AS k, COUNT(DISTINCT s.day || s.vid) AS t, SUM(s.sec) AS s FROM stays s JOIN p USING (day, vid) GROUP BY k`));
    const tm = Object.fromEntries(t.map(x => [x.k, x]));
    return a.map(x => ({ k: x.k, name: secName(x.k), ic: (DASH_SECS[x.k] || [])[2] || '📄', grp: (DASH_SECS[x.k] || [])[1] || 'other', people: x.n, views: x.v, avgSec: tm[x.k] && tm[x.k].t ? Math.round(tm[x.k].s / tm[x.k].t) : null, timed: tm[x.k] ? tm[x.k].t : 0 }))
      .sort((x, y) => y.people - x.people);
  };
  const people1 = async (col, extra = '') => (await Q(`SELECT ${col} AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE ${col} IS NOT NULL ${extra} GROUP BY ${col} ORDER BY n DESC LIMIT 12`));
  const newRet = async () => {
    const r = (await Q('SELECT SUM(m = 1) AS n1, SUM(m BETWEEN 2 AND 4) AS n2, SUM(m >= 5) AS n5, COUNT(*) AS known FROM (SELECT MAX(vk) AS m FROM v WHERE vk IS NOT NULL GROUP BY day, vid)'))[0] || {};
    const mem = (await Q('SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE member = 1'))[0] || {};
    return { known: r.known || 0, fresh: r.n1 || 0, few: r.n2 || 0, many: r.n5 || 0, members: mem.n || 0 };
  };
  const countries = async () => {
    const c = await people1('country');
    const t = Object.fromEntries((await Q(`SELECT c.country AS k, AVG(t.t) AS a FROM (SELECT s.day, s.vid, SUM(s.sec) AS t FROM stays s JOIN p USING (day, vid) GROUP BY s.day, s.vid) t
      JOIN (SELECT DISTINCT day, vid, country FROM v) c ON c.day = t.day AND c.vid = t.vid GROUP BY c.country`)).map(x => [x.k, x.a]));
    return c.map(x => ({ ...x, avgSec: t[x.k] != null ? Math.round(t[x.k]) : null }));
  };
  const events = async () => {
    const inR = ts => { if (!ts) return null; const d = rigaDay(ts); return d >= R.from && d <= R.to ? d : null; };
    const ev = [];
    for (const p of posts) { const d = inR(p.published_at); if (d) ev.push({ day: d, ic: '📰', t: 'вышла статья «' + ptitle(p) + '»' }); }
    for (const l of await all('SELECT campaign, created_at FROM utm_links').catch(() => [])) { const d = inR(l.created_at); if (d) ev.push({ day: d, ic: '🏷', t: 'ссылка ' + l.campaign }); }
    const pa = Number((await one("SELECT value FROM meta WHERE key = 'site_pause_at'").catch(() => ({}))).value || 0), d = inR(pa);
    if (d) ev.push({ day: d, ic: '⏸', t: 'сайт на паузе' });
    return ev.sort((a, b) => a.day < b.day ? -1 : 1);
  };
  const facets = async () => {
    const fc = c => all(`SELECT ${c} AS k, COUNT(*) AS n FROM visits WHERE day >= ? AND day <= ? AND ${c} IS NOT NULL GROUP BY ${c} ORDER BY n DESC LIMIT 40`, R.from, R.to);
    return { src: await fc('src'), device: await fc('device'), country: await fc('country'), lang: await fc('lang'), campaign: await fc('campaign') };
  };
  const out = { tab, from: R.from, to: R.to, days: R.days, cmp, prev: P, f, secs: DASH_SECS,
    first: (await one('SELECT MIN(day) AS d FROM visits')).d || null, stayFirst: (await one('SELECT MIN(day) AS d FROM stays').catch(() => ({}))).d || null,
    vkFirst: (await one('SELECT MIN(day) AS d FROM visits WHERE vk IS NOT NULL').catch(() => ({}))).d || null };

  // ================= Обзор =================
  if (tab === 'overview' || tab === 'report') {
    const b = await birds(R), bp = P ? await birds(P) : null;
    out.kpi = { ...(await totals(Q)), birds: b.n };
    if (P) out.kpiPrev = { ...(await totals(QP)), birds: bp.n };
    out.series = await series(Q, R, b);
    if (P) out.seriesPrev = await series(QP, P, bp);
    out.events = await events();
    out.sources = await sources();
    out.best = (await secStats(Q)).slice(0, 12);
    if (tab === 'overview') {
      const t = Math.floor(Date.now() / 1000);
      out.now = {
        people: (await one('SELECT COUNT(DISTINCT vid) AS n FROM visits WHERE ts >= ?', t - 1800)).n || 0,
        hours: (await all('SELECT ts / 3600 AS h, COUNT(DISTINCT day || vid) AS n FROM visits WHERE ts >= ? GROUP BY h', t - 48 * 3600)),
        pages: byLabel(await all('SELECT path AS k, COUNT(DISTINCT vid) AS n FROM visits WHERE ts >= ? GROUP BY path ORDER BY n DESC LIMIT 20', t - 1800)).slice(0, 5),
        h0: Math.floor(t / 3600) - 47,
      };
      // три карточки «подробнее →»: по одной главной мысли из каждой вкладки
      const nr = await newRet(), dev = await people1('device'), ctry = await people1('country');
      const hrs = await Q('SELECT ts / 3600 AS h, COUNT(DISTINCT day || vid) AS n FROM v GROUP BY h');
      out.teaser = { newRet: nr, devices: dev.slice(0, 3), countries: ctry.slice(0, 2), peak: peakOf(hrs) };
      const arts = await articleRows(), best = arts.slice().sort((a, b) => b.people - a.people)[0];
      const vs = arts.filter(a => a.vs != null).sort((a, b) => b.vs - a.vs);
      out.teaser.art = best ? { title: best.title, people: best.people, vs: best.vs } : null;
      out.teaser.artUp = vs[0] && vs[0].vs > 1.1 ? { title: vs[0].title, vs: vs[0].vs } : null;
      out.teaser.artDown = vs.length > 1 && vs[vs.length - 1].vs < 0.9 ? { title: vs[vs.length - 1].title, vs: vs[vs.length - 1].vs } : null;
      const fl = await homeFlow(); out.teaser.flow = { home: fl.home, next: fl.next.slice(0, 2), left: fl.left };
      const camp = await Q("SELECT campaign AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE campaign IS NOT NULL AND campaign != '' GROUP BY campaign ORDER BY n DESC LIMIT 1");
      out.teaser.campaign = camp[0] || null;
    }
  }
  // ================= Аудитория =================
  if (tab === 'audience' || tab === 'report') {
    out.newRet = await newRet();
    out.devices = await people1('device');
    out.langs = await people1('lang');
    out.countries = await countries();
    if (tab === 'audience') {
      out.total = (await Q('SELECT COUNT(DISTINCT day || vid) AS n FROM v'))[0].n || 0;
      out.browsers = await people1('browser');
      out.os = await people1('os');
      out.sourcesNew = await Q('SELECT src AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 1 AND vk = 1 AND src IS NOT NULL GROUP BY src ORDER BY n DESC LIMIT 5');
      out.hours = await Q('SELECT ts / 3600 AS h, COUNT(DISTINCT day || vid) AS n FROM v GROUP BY h');
      if (P) out.newRetPrev = (await QP('SELECT SUM(m > 1) AS ret, COUNT(*) AS known FROM (SELECT MAX(vk) AS m FROM v WHERE vk IS NOT NULL GROUP BY day, vid)'))[0] || null;
    }
  }
  // ================= Контент =================
  async function articleRows() {
    const cur = await Q("SELECT path AS k, COUNT(DISTINCT day || vid) AS n, COUNT(*) AS v FROM v WHERE sec = 'blog' GROUP BY path");
    const rd = await Q('SELECT r.path AS k, COUNT(*) AS n, SUM(r.sec) AS s, SUM(r.depth >= 75) AS done FROM reads r JOIN p USING (day, vid) GROUP BY r.path');
    const prev = P ? await QP("SELECT path AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE sec = 'blog' GROUP BY path") : [];
    const m = new Map(), slug = k => (ART.exec(k || '') || [])[1];
    const get = s => { if (!m.has(s)) m.set(s, { k: s, people: 0, views: 0, reads: 0, sec: 0, done: 0, prevPeople: P ? 0 : null, langs: {} }); return m.get(s); };
    for (const r of cur) { const s = slug(r.k); if (!s || !bySlug[s]) continue; const o = get(s); o.people += r.n; o.views += r.v; const l = /^\/ru\//.test(r.k) ? 'RU' : /^\/lv\//.test(r.k) ? 'LV' : 'EN'; o.langs[l] = (o.langs[l] || 0) + r.n; }
    for (const r of rd) { const s = slug(r.k); if (!s || !m.has(s)) continue; const o = m.get(s); o.reads += r.n; o.sec += r.s || 0; o.done += r.done || 0; }
    for (const r of prev) { const s = slug(r.k); if (s && m.has(s)) m.get(s).prevPeople += r.n; }
    // «как обычная статья»: люди за первые дни после выхода (до 7) против медианы других статей за те же дни
    const life = await all("SELECT path, day, COUNT(DISTINCT vid) AS n FROM visits WHERE path LIKE '%/blog/%' GROUP BY path, day");
    const daily = {};
    for (const r of life) { const s = slug(r.path); if (!s || !bySlug[s] || !bySlug[s].published_at) continue; const i = span(rigaDay(bySlug[s].published_at), r.day) - 1; if (i < 0 || i > 6) continue; (daily[s] = daily[s] || [0, 0, 0, 0, 0, 0, 0])[i] += r.n; }
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
    const ageOf = s => bySlug[s].published_at ? Math.min(7, span(rigaDay(bySlug[s].published_at), today)) : 0;
    const typical = age => { const xs = Object.keys(daily).filter(s => ageOf(s) >= 7).map(s => daily[s].slice(0, age).reduce((a, b) => a + b, 0)).sort((a, b) => a - b); return xs.length >= 3 ? xs[Math.floor(xs.length / 2)] : null; };
    return [...m.values()].map(o => {
      const p = bySlug[o.k], age = ageOf(o.k), mine = (daily[o.k] || []).slice(0, age).reduce((a, b) => a + b, 0), typ = age ? typical(age) : null;
      return { ...o, title: ptitle(p), id: p.id, published: p.published_at ? rigaDay(p.published_at) : null, likes: p.likes || 0, comments: p.comments || 0,
        avgSec: o.reads ? Math.round(o.sec / o.reads) : null, donePct: o.reads ? Math.round(o.done * 100 / o.reads) : null,
        vs: typ ? Math.round(mine / typ * 10) / 10 : null, first: daily[o.k] || null };
    }).sort((a, b) => b.people - a.people);
  }
  if (tab === 'content') {
    const grp = ['art', 'games', 'free', 'learn', 'shop', 'all'].includes(url.searchParams.get('grp')) ? url.searchParams.get('grp') : 'art';
    out.grp = grp;
    const secs = await secStats(Q), prevSecs = P ? Object.fromEntries((await secStats(QP)).map(x => [x.k, x.people])) : {};
    out.sections = secs.filter(x => grp === 'all' || x.grp === grp).map(x => ({ ...x, prevPeople: P ? prevSecs[x.k] || 0 : null }));
    if (grp === 'art') out.articles = await articleRows();
    const row = url.searchParams.get('row');
    if (row != null && row !== '') {
      const isArt = row.startsWith('a:'), key = row.slice(2);
      const cond = isArt ? "sec = 'blog' AND (path = ? OR path = ? OR path = ? OR path = ? OR path = ? OR path = ?)" : (key === '' || key === 'home' ? `path IN ${HOME}` : 'sec = ?');
      const ca = isArt ? [`/blog/${key}/`, `/ru/blog/${key}/`, `/lv/blog/${key}/`, `/blog/${key}`, `/ru/blog/${key}`, `/lv/blog/${key}`] : (key === '' || key === 'home' ? [] : [key]);
      const rc = (sql, ...a) => Q(sql.replace('%C', cond), ...ca, ...a);
      const det = { key: row,
        series: await rc('SELECT day, COUNT(DISTINCT vid) AS n FROM v WHERE %C GROUP BY day ORDER BY day'),
        sources: await rc('SELECT src AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE %C AND entry = 1 AND src IS NOT NULL GROUP BY src ORDER BY n DESC LIMIT 6'),
        from: byLabel(await rc('SELECT rpath AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE %C AND entry = 0 AND rpath IS NOT NULL GROUP BY rpath ORDER BY n DESC LIMIT 20')).slice(0, 6),
        langs: await rc('SELECT lang AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE %C GROUP BY lang ORDER BY n DESC'),
        devices: await rc('SELECT device AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE %C GROUP BY device ORDER BY n DESC'),
      };
      // куда пошли после: переходы с этих страниц (rpath) — и сколько ушло с сайта
      const paths = isArt ? ca : null;
      const nx = isArt
        ? await Q(`SELECT path AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE rpath IN (${ca.map(() => '?').join(', ')}) GROUP BY path ORDER BY n DESC LIMIT 8`, ...paths)
        : await Q(`SELECT path AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE rpath IS NOT NULL AND ${key === '' || key === 'home' ? `rpath IN ${HOME}` : `${SECX('rpath')} = ?`} AND sec != ? GROUP BY path ORDER BY n DESC LIMIT 8`, ...(key === '' || key === 'home' ? [] : [key]), key);
      det.next = byLabel(nx).slice(0, 7);
      const tot = (await rc('SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE %C'))[0].n || 0;
      const went = isArt
        ? (await Q(`SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE rpath IN (${ca.map(() => '?').join(', ')})`, ...paths))[0].n || 0
        : (await Q(`SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE rpath IS NOT NULL AND ${key === '' || key === 'home' ? `rpath IN ${HOME}` : `${SECX('rpath')} = ?`} AND sec != ?`, ...(key === '' || key === 'home' ? [] : [key]), key))[0].n || 0;
      det.total = tot; det.left = Math.max(0, tot - went);
      if (isArt) { // докуда читают: доля читателей, дошедших до каждого места статьи
        const d = await Q(`SELECT r.depth AS d FROM reads r JOIN p USING (day, vid) WHERE r.path IN (${ca.map(() => '?').join(', ')})`, ...ca);
        det.depth = d.length ? Array.from({ length: 11 }, (_, i) => Math.round(d.filter(x => (x.d || 0) >= Math.min(i * 10, 95)).length * 100 / d.length)) : null; // конец статьи — от 95 %
        det.readers = d.length;
        const a = (out.articles || []).find(x => x.k === key);
        if (a) { det.first = a.first; det.vs = a.vs; }
        // обычная статья по дням 1–7 (медиана)
        const life = await all("SELECT path, day, COUNT(DISTINCT vid) AS n FROM visits WHERE path LIKE '%/blog/%' GROUP BY path, day");
        const per = {};
        for (const r of life) { const s = (ART.exec(r.path) || [])[1]; const p = s && bySlug[s]; if (!p || !p.published_at || s === key) continue; const i = span(rigaDay(p.published_at), r.day) - 1; if (i < 0 || i > 6) continue; (per[s] = per[s] || [0, 0, 0, 0, 0, 0, 0])[i] += r.n; }
        const old = Object.keys(per).filter(s => span(rigaDay(bySlug[s].published_at), new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' })) >= 7);
        det.typical = old.length >= 3 ? Array.from({ length: 7 }, (_, i) => { const xs = old.map(s => per[s][i]).sort((a, b) => a - b); return xs[Math.floor(xs.length / 2)]; }) : null;
      } else {
        det.pages = byLabel(await rc('SELECT path AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE %C GROUP BY path ORDER BY n DESC LIMIT 30')).slice(0, 10);
      }
      out.detail = det;
    }
  }
  // ================= Пути =================
  async function homeFlow() {
    const home = (await Q(`SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE path IN ${HOME}`))[0].n || 0;
    const nx = bySec(await Q(`SELECT sec AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 0 AND rpath IN ${HOME} AND path NOT IN ${HOME} GROUP BY sec`)).sort((a, b) => b.n - a.n);
    const went = (await Q(`SELECT COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 0 AND rpath IN ${HOME} AND path NOT IN ${HOME}`))[0].n || 0;
    return { home, next: nx.map(x => ({ k: x.k, name: secName(x.k), n: x.n })), left: Math.max(0, home - went) };
  }
  if (tab === 'paths') {
    out.kpi = await totals(Q);
    if (P) out.kpiPrev = await totals(QP);
    out.series = (await Q('SELECT day, COUNT(DISTINCT vid) AS n FROM v GROUP BY day ORDER BY day'));
    out.sections = await secStats(Q);
    out.flow = await homeFlow();
    // переходы между разделами: откуда → куда (без переходов внутри раздела)
    const tr = await Q(`SELECT ${SECX('rpath')} AS a, sec AS b, COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 0 AND rpath IS NOT NULL GROUP BY a, b ORDER BY n DESC LIMIT 200`);
    const m = new Map();
    for (const r of tr) { const a = secKey(r.a), b = secKey(r.b); if (a === b) continue; const k = a + '>' + b; m.set(k, (m.get(k) || 0) + r.n); }
    const secPeople = Object.fromEntries(out.sections.map(x => [x.k, x.people]));
    out.moves = [...m.entries()].map(([k, n]) => { const [a, b] = k.split('>'); return { a, b, an: secName(a), bn: secName(b), n, pct: secPeople[a] ? Math.round(n * 100 / secPeople[a]) : null }; }).sort((x, y) => y.n - x.n).slice(0, 40);
    out.entries = byLabel(await Q('SELECT path AS k, COUNT(*) AS n FROM v WHERE entry = 1 GROUP BY path ORDER BY n DESC LIMIT 40')).slice(0, 10);
    out.refs = await Q('SELECT ref AS k, COUNT(DISTINCT day || vid) AS n FROM v WHERE entry = 1 AND ref IS NOT NULL GROUP BY ref ORDER BY n DESC LIMIT 10');
    out.campaigns = await Q("SELECT campaign AS k, COUNT(DISTINCT day || vid) AS n, SUM(entry) AS e FROM v WHERE campaign IS NOT NULL AND campaign != '' GROUP BY campaign ORDER BY n DESC LIMIT 30");
    out.links = await all('SELECT * FROM utm_links ORDER BY id DESC').catch(() => []);
  }
  out.facets = await facets();
  return h.json(out);
}
// пик: самый людный час недели по Риге — [день недели 0=пн, час]
function peakOf(hrs) {
  const grid = {};
  for (const x of hrs) {
    const d = new Date(x.h * 3600000), p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d);
    const wd = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf((p.find(t => t.type === 'weekday') || {}).value), hr = Number((p.find(t => t.type === 'hour') || {}).value);
    const k = wd + ':' + hr; grid[k] = (grid[k] || 0) + x.n;
  }
  const best = Object.entries(grid).sort((a, b) => b[1] - a[1])[0];
  return best ? best[0].split(':').map(Number) : null;
}
