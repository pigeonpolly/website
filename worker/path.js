// «Путь Полли» — закрытая вики Алины: брендбук, план на полгода, дневник, деньги, упражнения (/polly-path/, docs/path.md).
// Страница не лежит в site/ (там всё публично): её отдаёт worker из path-page.js (собирает tools/path_page.py; текст бука там зашифрован).
// Открыта только админу. Дневник, финансы и упражнения — одна строка в path_state: GET /api/path → {state}, POST /api/path {state}.
import { PATH_HTML } from './path-page.js';

export const PATH_TABLES = [
  'CREATE TABLE IF NOT EXISTS path_state (user_id INTEGER PRIMARY KEY, state TEXT, updated_at INTEGER)',
];
const MAX = 800000, PARTS = ['diary', 'fin', 'cushion', 'done', 'wdone', 'mode', 'ex', 'sk', 't']; // MAX — символов JSON; PARTS — разделы состояния (content/path/shell.html blank())

const LOCKED = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Страница закрыта</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#E7E1D3;color:#2A1B1E;font:17px/1.6 system-ui,sans-serif;padding:16px;text-align:center}a{color:#2E6A70}</style></head>
<body><main><h1>Страница закрыта</h1><p>Это личная страница. Войдите на сайт под своим ником и откройте её снова.</p><p><a href="/">pigeonpolly.com</a></p></main></body></html>`;
const page = (html, status) => new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'same-origin' } });

// h: json, fail, currentUser, isAdmin
export async function pathApi(req, env, url, h) {
  const p = url.pathname, m = req.method;
  const u = await h.currentUser(req, env);
  const ok = !!(u && !u.banned && await h.isAdmin(u, env).catch(() => false));
  if (!p.startsWith('/api/path')) return m === 'GET' ? page(ok ? PATH_HTML : LOCKED, ok ? 200 : 403) : page(LOCKED, 405);
  if (!ok) h.fail(u ? 403 : 401, u ? 'forbidden' : 'login');
  const noStore = { 'cache-control': 'no-store' };
  if (m === 'GET') {
    const r = await env.DB.prepare('SELECT state FROM path_state WHERE user_id = ?').bind(u.id).first();
    let state = {}; try { state = JSON.parse((r && r.state) || '{}') || {}; } catch (e) { state = {}; }
    return h.json({ state }, 200, noStore);
  }
  if (m !== 'POST') return null;
  const b = await req.json().catch(() => ({}));
  const src = (b && typeof b.state === 'object' && b.state) || {}, state = {};
  for (const k of PARTS) if (src[k] !== undefined) state[k] = src[k];
  const s = JSON.stringify(state);
  if (s.length > MAX) h.fail(413, 'too big');
  await env.DB.prepare(`INSERT INTO path_state (user_id, state, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`).bind(u.id, s, Date.now()).run();
  return h.json({ ok: true }, 200, noStore);
}
