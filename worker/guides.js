// Кабинет → «📘 Книги» (site/assets/guides-admin.js, docs/admin.md): Алина сама добавляет книги (ссылка + обложка). Список — meta.v2_guides (JSON, новое первым).
// Сайт: GET /api/v2/guides → полка /books/ и блок «Книги» на главной (site/assets/v2.js).
// Видеоуроки и шпаргалки (kind video / howto) убраны вместе с /learn/ (28.12.2026, docs/retired.md): старые записи остаются в meta, на сайт и в кабинет не отдаются.
// h: json, fail, needUser, isAdmin, getMeta, setMeta, imgPut, imgDrop(id), randomHex, now, translate(texts, from, langs)
const KEY = 'v2_guides', LANGS = ['en', 'ru', 'lv'], MAX = 200;
export const GUIDES_ALTER = ["ALTER TABLE users ADD COLUMN yt_seen TEXT DEFAULT ''"]; // «просмотрено» у видеоуроков: колонка осталась, не используется
const okUrl = s => /^https?:\/\/[^\s"'<>]+$/i.test(s) || /^\/[^\s"'<>]*$/.test(s);
const cut = (s, n) => String(s || '').trim().slice(0, n);
const isBook = x => x.kind === 'book';
const cover = x => x.img ? `/api/img/${x.img}?t=1` : x.pic || '';

async function guidesList(h) {
  try { const a = JSON.parse(await h.getMeta(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
const bookOut = x => ({ id: x.id, kind: 'book', soon: x.soon ? 1 : 0, free: x.free ? 1 : 0, t: x.t || {}, cover: cover(x), url: x.url, at: x.at });

export async function guidesApi(req, env, url, h) {
  const p = url.pathname, m = req.method;
  if (p === '/api/v2/guides' && m === 'GET') return h.json({ items: (await guidesList(h)).filter(x => isBook(x) && !x.hidden).map(bookOut) }, 200, { 'cache-control': 'no-store' });
  if (p !== '/api/admin/guides') return null;
  const u = await h.needUser(req, env); if (!(await h.isAdmin(u, env))) h.fail(403, 'admin');
  let list = await guidesList(h);
  const out = () => h.json({ items: list.filter(isBook).map(x => ({ ...x, cover: cover(x) })) });
  if (m === 'GET') return out();
  if (m !== 'POST') h.fail(405, 'method');
  const f = await req.formData().catch(() => null); if (!f) h.fail(400, 'form');
  const act = String(f.get('act') || ''), id = String(f.get('id') || '');
  const at = list.findIndex(x => isBook(x) && x.id === id);
  if (act === 'del') {
    if (at < 0) h.fail(404, 'none');
    const [x] = list.splice(at, 1);
    await h.setMeta(KEY, JSON.stringify(list));
    if (x.img) await h.imgDrop(x.img).catch(() => {});
    return out();
  }
  if (act === 'hide') { if (at < 0) h.fail(404, 'none'); list[at].hidden = list[at].hidden ? 0 : 1; await h.setMeta(KEY, JSON.stringify(list)); return out(); }
  if (act === 'up' || act === 'down') { // меняется местами с соседней книгой
    if (at < 0) h.fail(404, 'none');
    const step = act === 'up' ? -1 : 1;
    let to = at + step; while (list[to] && !isBook(list[to])) to += step;
    if (list[to]) { [list[at], list[to]] = [list[to], list[at]]; await h.setMeta(KEY, JSON.stringify(list)); }
    return out();
  }
  if (act !== 'save') h.fail(400, 'act');
  // новая или правка: ссылка, название (язык, на котором написано, + перевод на остальные), обложка
  const old = at >= 0 ? list[at] : null;
  const link = cut(f.get('url'), 500), x = { ...(old || { id: h.randomHex(6), kind: 'book', at: h.now() }) };
  x.soon = f.get('soon') === '1' ? 1 : 0; // «скоро»: книга ещё не вышла — ссылка не обязательна
  if (link ? !okUrl(link) : !x.soon) h.fail(400, 'url');
  x.url = link; x.free = f.get('free') === '1' ? 1 : 0;
  const t = {}; for (const l of LANGS) t[l] = cut(f.get('t_' + l), 120);
  const src = LANGS.find(l => t[l]) || '';
  if (!src) h.fail(400, 'title');
  const need = LANGS.filter(l => !t[l]);
  if (need.length) {
    const r = await h.translate([t[src]], src, need).catch(() => ({ tr: {} }));
    for (const l of need) t[l] = cut(((r.tr || {})[l] || [])[0], 120) || t[src];
  }
  x.t = t;
  const pic = f.get('cover');
  if (pic && typeof pic === 'object' && pic.size) {
    if (pic.size > 3e6) h.fail(400, 'img');
    const img = h.randomHex(12), buf = await pic.arrayBuffer();
    await h.imgPut(env, img, buf, buf);
    if (x.img) await h.imgDrop(x.img).catch(() => {});
    x.img = img;
  }
  if (!x.img) h.fail(400, 'cover');
  if (old) list[at] = x; else { list.unshift(x); list = list.slice(0, MAX); }
  await h.setMeta(KEY, JSON.stringify(list));
  return out();
}
