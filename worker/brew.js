// Кабинет зельевара — главная игра птички (docs/brew.md). Этап 0: таблицы, перенос старой Зельеварни, состояние, флаг brewOn.
// Ничего старого не меняет и не удаляет: potion_book, users.inv (сумка ингредиентов — общая с лабиринтом), gifts, badges, cats_alive — как были.
// Перенос — лениво, при первом GET /api/brew игрока: старые рецепты → brew_book (recipe 'old:<combo>'), за них стартовый опыт.
// Уровень без потолка: на переход L → L+1 нужно round(brewXpBase · L^brewXpPow) опыта; xp в brew_state — всего за всё время.
// API: GET /api/brew → { on, me: {level, xp, need, kinds, slots, brews, washEvery, dirt, cats, larisa}, shelf, inv, season, book }.

export const BREW_TABLES = [
  // brews — варок с последней мойки котла; dirt — сколько грязи набралось (неудачи и редкие зелья — больше); shelves — купленные полки (+brewShelfSlots мест каждая)
  // larisa — до какого времени (мс) крыса Лариса моет котёл сама; migrated — 1, когда старая Зельеварня перенесена
  'CREATE TABLE IF NOT EXISTS brew_state (user_id INTEGER PRIMARY KEY, xp INTEGER DEFAULT 0, brews INTEGER DEFAULT 0, dirt INTEGER DEFAULT 0, shelves INTEGER DEFAULT 0, larisa INTEGER DEFAULT 0, migrated INTEGER DEFAULT 0, created_at INTEGER)',
  // книга: recipe — канонический рецепт «ing×n>ing×n» (порядок важен) или 'old:<combo>' из старой Зельеварни; rarity 0 — не получилось, 1…5 — обычное…легендарное
  'CREATE TABLE IF NOT EXISTS brew_book (user_id INTEGER NOT NULL, recipe TEXT NOT NULL, rarity INTEGER NOT NULL, n INTEGER DEFAULT 1, created_at INTEGER, PRIMARY KEY (user_id, recipe))',
  // шкаф: сколько бутылочек этого рецепта стоит (одна ячейка — один рецепт, число — сколько)
  'CREATE TABLE IF NOT EXISTS brew_shelf (user_id INTEGER NOT NULL, recipe TEXT NOT NULL, rarity INTEGER NOT NULL, n INTEGER DEFAULT 1, updated_at INTEGER, PRIMARY KEY (user_id, recipe))',
  // биржа зелий (этап Д): лоты игроков, покупают жители Воббленда
  'CREATE TABLE IF NOT EXISTS brew_market (id INTEGER PRIMARY KEY AUTOINCREMENT, seller_id INTEGER NOT NULL, recipe TEXT NOT NULL, rarity INTEGER NOT NULL, price INTEGER NOT NULL, created_at INTEGER, sold_at INTEGER, buyer TEXT)',
  'CREATE INDEX IF NOT EXISTS brew_market_open ON brew_market (sold_at, rarity)',
  // ингредиенты за всё (этап Г): ref = «вид пуговок:ref пуговок» — повторный award ничего не выдаст; day — сутки по Риге (лимит brewDropDayMax)
  'CREATE TABLE IF NOT EXISTS brew_drop (user_id INTEGER NOT NULL, ref TEXT NOT NULL, ing TEXT NOT NULL, day TEXT, created_at INTEGER, PRIMARY KEY (user_id, ref))',
];
export const BREW_RULES = {
  brewOn: 1, // 0 — выключено, 1 — видит только админ (проверка Алиной), 2 — все
  brewXpBase: 50, brewXpPow: 1.4, // опыт на уровень: base · L^pow
  brewKindsEvery: 5, brewKindsMax: 8, // разных ингредиентов за варку: 2 на 1–4 ур., +1 каждые N уровней, не больше max
  brewSlots: 6, brewSlotsEvery: 3, brewShelfSlots: 4, // мест в шкафу на старте, +1 каждые N уровней, полка за пуговки — +N мест
  brewWashEvery: 10, // мыть котёл каждые N варок
  brewOldXp: 15, // опыта за каждый рецепт старой Зельеварни при переносе (× уровень зелья)
  // ингредиенты за всё: шанс (%) выпасть ингредиенту текущего сезона при начислении пуговок — по виду пуговок (DROP_GROUP); не больше brewDropDayMax в сутки
  brewDropGamePct: 25, brewDropArtPct: 50, brewDropTalkPct: 20, brewDropFriendPct: 100, brewDropDailyPct: 50, brewDropDayMax: 8, brewDropSweetPct: 15,
};
export const BREW_RANGE = { brewOn: [0, 2], brewXpBase: [1, 10000], brewXpPow: [1, 3], brewKindsEvery: [1, 100], brewKindsMax: [2, 12], brewSlots: [1, 100], brewSlotsEvery: [1, 100],
  brewShelfSlots: [1, 100], brewWashEvery: [2, 100], brewOldXp: [0, 1000],
  brewDropGamePct: [0, 100], brewDropArtPct: [0, 100], brewDropTalkPct: [0, 100], brewDropFriendPct: [0, 100], brewDropDailyPct: [0, 100], brewDropDayMax: [0, 100], brewDropSweetPct: [0, 100] };
export const BREW_INT = ['brewOn', 'brewXpBase', 'brewKindsEvery', 'brewKindsMax', 'brewSlots', 'brewSlotsEvery', 'brewShelfSlots', 'brewWashEvery', 'brewOldXp', 'brewDropDayMax'];

// уровень по всему опыту: { level, xp — опыт внутри уровня, need — сколько нужно на следующий }
export function levelOf(total, R) {
  let L = 1, left = Math.max(0, Math.floor(total || 0));
  for (;;) { const need = Math.round(R.brewXpBase * L ** R.brewXpPow); if (left < need) return { level: L, xp: left, need }; left -= need; L++; }
}
export const kindsOf = (L, R) => Math.min(R.brewKindsMax, 2 + Math.floor(L / R.brewKindsEvery));
export const slotsOf = (L, shelves, R) => R.brewSlots + Math.floor((L - 1) / R.brewSlotsEvery) + shelves * R.brewShelfSlots;

// видно ли игру этому игроку (флаг brewOn)
export async function brewVisible(u, R, isAdmin) { return !!u && (R.brewOn === 2 || (R.brewOn === 1 && await isAdmin(u))); }

// состояние игрока; при первом заходе — перенос старой Зельеварни (идемпотентно: INSERT OR IGNORE + метка migrated)
async function stateOf(env, u, R, now) {
  let s = await env.DB.prepare('SELECT * FROM brew_state WHERE user_id = ?').bind(u.id).first();
  if (s && s.migrated) return s;
  await env.DB.prepare('INSERT OR IGNORE INTO brew_state (user_id, created_at) VALUES (?, ?)').bind(u.id, now).run();
  const old = (await env.DB.prepare('SELECT combo, tier, n, created_at FROM potion_book WHERE user_id = ? AND tier > 0').bind(u.id).all()).results;
  const st = [], xp = old.reduce((a, r) => a + R.brewOldXp * Math.max(1, r.tier), 0);
  for (const r of old) st.push(env.DB.prepare('INSERT OR IGNORE INTO brew_book (user_id, recipe, rarity, n, created_at) VALUES (?, ?, ?, ?, ?)').bind(u.id, 'old:' + r.combo, r.tier, r.n || 1, r.created_at || now));
  // опыт начисляется вместе с меткой — только если метки ещё не было (повторный заход ничего не удвоит)
  st.push(env.DB.prepare('UPDATE brew_state SET xp = xp + ?, migrated = 1 WHERE user_id = ? AND migrated = 0').bind(xp, u.id));
  for (let i = 0; i < st.length; i += 50) await env.DB.batch(st.slice(i, i + 50));
  return env.DB.prepare('SELECT * FROM brew_state WHERE user_id = ?').bind(u.id).first();
}

// ---------- ингредиенты за всё (этап Г) ----------
// вид пуговок (button_log.kind) → группа шанса в Правилах. Рекорды, бейджи, продажи, огород — без ингредиентов.
export const DROP_GROUP = { game: 'Game', pan: 'Game', train: 'Game', titos: 'Game', shift: 'Game', potion: 'Game',
  upload: 'Art', pick: 'Art', sketch: 'Art', comment: 'Talk', forum: 'Talk', friend: 'Friend', daily: 'Daily', daybonus: 'Daily' };
// Вызывается из award() только для нового начисления (повтор award выходит раньше). Ещё раз защищает PK (user_id, ref).
// h: isAdmin(u), season(), pool(season) → [ингредиенты, сладкие], day(), now(). Возвращает id ингредиента или null.
export async function brewDrop(env, uid, kind, ref, R, h) {
  const g = DROP_GROUP[kind], pct = g ? R['brewDrop' + g + 'Pct'] : 0;
  if (!pct || !(R.brewOn > 0) || !(R.brewDropDayMax > 0) || Math.random() * 100 >= pct) return null;
  const u = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(uid).first();
  if (!u || !u.nick || u.banned || !(await brewVisible(u, R, h.isAdmin))) return null;
  const day = h.day();
  if ((await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_drop WHERE user_id = ? AND day = ?').bind(uid, day).first()).n >= R.brewDropDayMax) return null;
  const [all, sweet] = h.pool(h.season()), sw = Math.random() * 100 < R.brewDropSweetPct;
  const list = all.filter(x => sweet.has(x) === sw);
  const ing = list[Math.floor(Math.random() * list.length)];
  if (!ing) return null;
  const ins = await env.DB.prepare('INSERT OR IGNORE INTO brew_drop (user_id, ref, ing, day, created_at) VALUES (?, ?, ?, ?, ?)').bind(uid, kind + ':' + ref, ing, day, h.now()).run();
  if (!ins.meta.changes) return null;
  // сумка users.inv общая с лабиринтом: +1, не больше 99; правка одним UPDATE (json_set), испорченный inv — как пустой
  await env.DB.prepare("UPDATE users SET inv = json_set(CASE WHEN json_valid(inv) THEN inv ELSE '{}' END, '$.' || ?, MIN(99, COALESCE(json_extract(CASE WHEN json_valid(inv) THEN inv ELSE '{}' END, '$.' || ?), 0) + 1)) WHERE id = ?")
    .bind(ing, ing, uid).run();
  return ing;
}
export const dropOf = async (env, uid, kind, ref) => ((await env.DB.prepare('SELECT ing FROM brew_drop WHERE user_id = ? AND ref = ?').bind(uid, kind + ':' + ref).first()) || {}).ing || null;

// h: json, fail, currentUser, needUser, isAdmin(u), rules, now, invOf(u), season()
export async function brewApi(req, env, url, h) {
  const p = url.pathname, m = req.method, { json } = h, R = h.rules();
  if (m === 'GET' && p === '/api/brew') {
    const u = await h.currentUser(req, env);
    if (!u || !u.nick || u.banned) return json({ on: false, me: null });
    if (!(await brewVisible(u, R, x => h.isAdmin(x)))) return json({ on: false, me: null });
    const s = await stateOf(env, u, R, h.now()), lv = levelOf(s.xp, R);
    const shelf = (await env.DB.prepare('SELECT recipe, rarity, n FROM brew_shelf WHERE user_id = ? ORDER BY updated_at DESC').bind(u.id).all()).results;
    const book = (await env.DB.prepare('SELECT recipe, rarity, n, created_at FROM brew_book WHERE user_id = ? ORDER BY created_at DESC').bind(u.id).all()).results;
    return json({ on: true, season: h.season(), inv: h.invOf(u), shelf, book,
      me: { id: u.id, nick: u.nick, level: lv.level, xp: lv.xp, need: lv.need, total: s.xp, kinds: kindsOf(lv.level, R), slots: slotsOf(lv.level, s.shelves, R),
        brews: s.brews, washEvery: R.brewWashEvery, dirt: s.dirt, cats: u.cats_alive || 0, larisa: s.larisa > h.now() ? s.larisa : 0, buttons: u.buttons || 0 } });
  }
  // последние найденные ингредиенты (доска игр в кабинете)
  if (m === 'GET' && p === '/api/brew/drops') {
    const u = await h.currentUser(req, env);
    if (!u || !u.nick || u.banned || !(await brewVisible(u, R, x => h.isAdmin(x)))) return json({ drops: [] });
    const day = h.day ? h.day() : '';
    const drops = (await env.DB.prepare('SELECT ref, ing, day, created_at FROM brew_drop WHERE user_id = ? ORDER BY created_at DESC LIMIT 12').bind(u.id).all()).results
      .map(r => ({ kind: r.ref.split(':')[0], ing: r.ing, day: r.day, at: r.created_at }));
    const today = (await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_drop WHERE user_id = ? AND day = ?').bind(u.id, day).first()).n;
    const pct = Object.fromEntries(['Game', 'Art', 'Talk', 'Friend', 'Daily'].map(g => [g.toLowerCase(), R['brewDrop' + g + 'Pct']]));
    return json({ drops, today, max: R.brewDropDayMax, pct });
  }
  return null;
}
