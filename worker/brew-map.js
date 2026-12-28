// Кабинет зельевара, часть В — карта ᚹ (docs/brew.md → Карта ᚹ). Районы Воббленда открываются по уровню кабинета:
// район № i (порядок ORDER) — с уровня 1 + i · brewMapEvery. За каждый открытый район — разовый бонус: brewMapBtn пуговок (award, kind 'brewmap',
// ref 'brewmap:<район>') и brewMapIng штук одного ингредиента текущего сезона в users.inv (сумка общая с лабиринтом, не больше 99).
// Идемпотентно: сначала INSERT OR IGNORE в brew_map (PK user_id, zone) — повторный claim ничего не даёт; award тоже защищён UNIQUE button_log.
// Достижения brewMap1 (первый район), brewMapAll (все районы) — BREW_BADGES в worker/brew.js.
// Вызывается из brewApi (worker/brew.js) одной строкой: GET /api/brew/map, POST /api/brew/map/claim {zone}.

export const BREW_MAP_TABLES = [
  // бонус за район получен (одна строка на район): ing — какой ингредиент выдан, n — сколько, btn — сколько пуговок
  'CREATE TABLE IF NOT EXISTS brew_map (user_id INTEGER NOT NULL, zone TEXT NOT NULL, ing TEXT, n INTEGER DEFAULT 0, btn INTEGER DEFAULT 0, created_at INTEGER, PRIMARY KEY (user_id, zone))',
];
// порядок открытия: столица → соседи по кругу острова → Департамент последним (ключи — content/wobbleland.json)
export const MAP_ORDER = ['newwobbleton', 'lemonvale', 'snailhollow', 'jamshire', 'cheddarford', 'pinecrust', 'kettleford', 'noodleford', 'maplewink', 'buttonspire', 'department'];
export const mapAt = (i, R) => 1 + i * R.brewMapEvery;

// ингредиент района в этом сезоне: один и тот же для всех (хэш района), только не сладкий
function zoneIng(zone, season, h) {
  const pool = Object.keys(h.ingSeason).filter(k => h.ingSeason[k] === season && !(h.sweet && h.sweet.has(k)));
  if (!pool.length) return null;
  let x = 0; for (const ch of zone) x = (x * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[x % pool.length];
}

// x: { stateOf, levelOf, brewVisible } из worker/brew.js (без циклического импорта)
export async function brewMapApi(req, env, url, h, x) {
  const p = url.pathname, m = req.method, { json } = h, R = h.rules();
  const isGet = m === 'GET' && p === '/api/brew/map', isClaim = m === 'POST' && p === '/api/brew/map/claim';
  if (!isGet && !isClaim) return null;
  const u = isGet ? await h.currentUser(req, env) : await h.needUser(req, env);
  if (!u || !u.nick || u.banned) return isGet ? json({ on: false }) : h.fail(400, 'nick');
  if (!(await x.brewVisible(u, R, v => h.isAdmin(v)))) return isGet ? json({ on: false }) : h.fail(403, 'off');
  const t = h.now(), s = await x.stateOf(env, u, R, t), level = x.levelOf(s.xp, R).level, season = h.season();
  const got = async () => Object.fromEntries((await env.DB.prepare('SELECT zone, ing, n, btn, created_at FROM brew_map WHERE user_id = ?').bind(u.id).all()).results.map(r => [r.zone, r]));
  const view = g => ({ on: true, level, every: R.brewMapEvery, btn: R.brewMapBtn, ingN: R.brewMapIng, season,
    zones: MAP_ORDER.map((k, i) => ({ key: k, at: mapAt(i, R), open: level >= mapAt(i, R), claimed: !!g[k], ing: g[k] ? g[k].ing : zoneIng(k, season, h), got: g[k] ? { n: g[k].n, btn: g[k].btn } : null })) });
  if (isGet) return json(view(await got()));

  const b = await req.json().catch(() => ({})), zone = String(b.zone || ''), i = MAP_ORDER.indexOf(zone);
  if (i < 0) h.fail(400, 'zone');
  if (level < mapAt(i, R)) return json({ error: 'locked', at: mapAt(i, R) }, 409);
  const ing = R.brewMapIng > 0 ? zoneIng(zone, season, h) : null, n = ing ? R.brewMapIng : 0;
  const ins = await env.DB.prepare('INSERT OR IGNORE INTO brew_map (user_id, zone, ing, n, btn, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(u.id, zone, ing, n, R.brewMapBtn, t).run();
  if (!ins.meta.changes) return json(Object.assign(view(await got()), { again: true }));
  let btn = 0;
  if (R.brewMapBtn > 0) btn = await h.award(env, u.id, 'brewmap', 'brewmap:' + zone, R.brewMapBtn);
  if (n) await env.DB.prepare("UPDATE users SET inv = json_set(CASE WHEN json_valid(inv) THEN inv ELSE '{}' END, '$.' || ?, MIN(99, COALESCE(json_extract(CASE WHEN json_valid(inv) THEN inv ELSE '{}' END, '$.' || ?), 0) + ?)) WHERE id = ?")
    .bind(ing, ing, n, u.id).run();
  const g = await got(), badges = [];
  const badge = async k => { try { if (await h.gameBadge(env, u, k)) badges.push(k); } catch (e) { await h.healthErr(env, 'brew-map-badge', e); } };
  await badge('brewMap1');
  if (MAP_ORDER.every(k => g[k])) await badge('brewMapAll');
  const nu = await env.DB.prepare('SELECT buttons, inv FROM users WHERE id = ?').bind(u.id).first();
  return json(Object.assign(view(g), { claimed: zone, gift: { ing, n, btn }, badges, buttons: (nu && nu.buttons) || 0, inv: h.invOf(nu || {}) }));
}
