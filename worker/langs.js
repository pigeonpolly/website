// Закрытые языки сайта (docs/admin.md «Закрытые языки»). Какие языки закрыты и кому открыты — только в базе
// (meta lang_closed, таблица lang_ok), в коде и в репозитории этого нет. Настройка — кабинет → «🐦 Все птицы».
// Закрытый язык: ссылок на него нет (переключатель, hreflang, sitemap), его адреса отдают 404.
// Открыт: админу (всегда) и птичкам с галочкой этого языка.
export const LANG_TABLES = [
  'CREATE TABLE IF NOT EXISTS lang_ok (user_id INTEGER, lang TEXT, PRIMARY KEY (user_id, lang))',
];
const LANGS = ['ru', 'lv']; // EN — основа сайта, его не закрыть
let cache = { at: 0, closed: [] };
export async function closedLangs(env, force) {
  if (!force && Date.now() - cache.at < 20000) return cache.closed;
  let v = []; try { v = JSON.parse((await env.DB.prepare("SELECT value FROM meta WHERE key = 'lang_closed'").first())?.value || '[]'); } catch (e) { v = []; }
  cache = { at: Date.now(), closed: (Array.isArray(v) ? v : []).filter(l => LANGS.includes(l)) };
  return cache.closed;
}
// какие из закрытых языков открыты этому посетителю
async function openFor(req, env, closed, h) {
  if (!/(?:^|;\s*)pp_s=/.test(req.headers.get('cookie') || '')) return new Set();
  const u = await h.currentUser(req, env).catch(() => null);
  if (!u || u.banned) return new Set();
  if (await h.isAdmin(u, env).catch(() => false)) return new Set(closed);
  const r = await env.DB.prepare('SELECT lang FROM lang_ok WHERE user_id = ?').bind(u.id).all().catch(() => ({ results: [] }));
  return new Set(r.results.map(x => x.lang));
}
// обёртка над страницами: run() — обычная отдача страницы
export async function langGate(req, env, url, h, run) {
  let shut = [];
  try {
    const closed = env.DB ? await closedLangs(env) : [];
    if (closed.length) { const ok = await openFor(req, env, closed, h); shut = closed.filter(l => !ok.has(l)); }
  } catch (e) { shut = []; }
  if (!shut.length) return run();
  const p = url.pathname, m = p.match(/^\/([a-z]{2})(?:\/|$)/);
  const res = m && shut.includes(m[1]) ? await h.errorPage(env, new URL('/' + p.slice(3).replace(/^\//, ''), url.origin), 404) : await run();
  const type = res.headers.get('content-type') || '';
  if (/^\/sitemap[\w-]*\.xml$/.test(p) && type.includes('xml')) {
    let t = await res.text();
    for (const l of shut) t = t.replace(new RegExp(`<url>(?:(?!</url>).)*?<loc>[^<]*?\\.com/${l}/(?:(?!</url>).)*</url>`, 'gs'), '')
      .replace(new RegExp(`<xhtml:link[^>]*hreflang="${l}"[^>]*/>`, 'g'), '');
    const hd = new Headers(res.headers); hd.delete('content-length');
    return new Response(t, { status: res.status, headers: hd });
  }
  if (!type.includes('text/html')) return res;
  const rw = new HTMLRewriter(), drop = { element(el) { el.remove(); } };
  for (const l of shut) rw.on(`link[hreflang="${l}"]`, drop).on(`a[hreflang="${l}"]`, drop).on(`.lang-switch a[lang="${l}"]`, drop);
  const out = rw.transform(res), hd = new Headers(out.headers);
  hd.set('cache-control', 'private, no-cache');
  return new Response(out.body, { status: out.status, headers: hd });
}
// кабинет: GET — закрытые языки и у кого галочки; POST {closed:[...]} — какие закрыть; POST {uid, lang, on} — галочка птичке
export async function langAdminApi(req, env, h) {
  const u = await h.needUser(req, env);
  if (!(await h.isAdmin(u, env))) h.fail(403, 'admin');
  if (req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    if (Array.isArray(b.closed)) {
      const c = [...new Set(b.closed.map(String))].filter(l => LANGS.includes(l));
      await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('lang_closed', ?)").bind(JSON.stringify(c)).run();
      await closedLangs(env, true);
    } else {
      const uid = Number(b.uid), lang = String(b.lang || '');
      if (!uid || !LANGS.includes(lang)) h.fail(400, 'bad');
      if (b.on) await env.DB.prepare('INSERT OR IGNORE INTO lang_ok (user_id, lang) VALUES (?, ?)').bind(uid, lang).run();
      else await env.DB.prepare('DELETE FROM lang_ok WHERE user_id = ? AND lang = ?').bind(uid, lang).run();
    }
  }
  const ok = {};
  for (const r of (await env.DB.prepare('SELECT user_id, lang FROM lang_ok').all()).results) (ok[r.user_id] = ok[r.user_id] || []).push(r.lang);
  return h.json({ langs: LANGS, closed: await closedLangs(env), ok });
}
