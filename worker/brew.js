// Кабинет зельевара — главная игра птички (docs/brew.md). Этап 0: таблицы, перенос старой Зельеварни, состояние, флаг brewOn.
// Ничего старого не меняет и не удаляет: potion_book, users.inv (сумка ингредиентов — общая с лабиринтом), gifts, badges, cats_alive — как были.
// Перенос — лениво, при первом GET /api/brew игрока: старые рецепты → brew_book (recipe 'old:<combo>'), за них стартовый опыт.
// Уровень без потолка: на переход L → L+1 нужно round(brewXpBase · L^brewXpPow) опыта; xp в brew_state — всего за всё время.
// API: GET /api/brew → { on, me: {level, xp, need, kinds, slots, brews, washEvery, dirt, cats, larisa}, shelf, inv, season, book, cfg }.
// POST /api/brew/brew | wash | drink | shelf | larisa — часть «Котёл» (внизу файла).

import { brewMapApi, BREW_MAP_TABLES } from './brew-map.js'; // часть В: карта ᚹ
export const BREW_TABLES = [
  // brews — варок с последней мойки котла; dirt — сколько грязи набралось (неудачи и редкие зелья — больше); shelves — купленные полки (+brewShelfSlots мест каждая)
  // larisa — до какого времени (с, как now()) крыса Лариса моет котёл сама; migrated — 1, когда старая Зельеварня перенесена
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
  ...BREW_MAP_TABLES, // карта ᚹ: brew_map — бонусы за открытые районы (worker/brew-map.js)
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
  // часть «Котёл»: варка, неудачи, грязь, полки, Лариса
  brewFailPct: 15, // базовый шанс, что рецепт «не выходит» (судьба рецепта, одна у всех); законы котла двигают его ±15 %
  brewPity: 2, // после стольких неудач подряд следующее зелье получается точно
  brewDirt: 1, brewDirtRare: 2, brewDirtFail: 3, // грязи за варку: обычное, редкое (эпическое и выше), неудача
  brewDrinkXp: 1, // опыта за выпитое зелье
  brewShelfPrice: 60, brewShelfMax: 5, // полка: цена × номер полки (1-я — 60, 2-я — 120…), больше max не купить
  brewLarisaLevel: 10, brewLarisaDays: 7, brewLarisaPrice: 40, // крыса Лариса: с какого уровня, на сколько дней, цена
  brewMapEvery: 3, brewMapBtn: 5, brewMapIng: 2, // карта ᚹ: новый район Воббленда каждые N уровней; разовый бонус за район — пуговки и ингредиенты сезона
  // часть «Биржа» (worker/brew-market.js): лотов у игрока, цена-подсказка = base · редкость^pow, диапазон цены (% подсказки)
  brewMarketLots: 6, brewMarketBase: 6, brewMarketPow: 1.7, brewMarketMinPct: 50, brewMarketMaxPct: 250,
  // жители: сколько ходит на биржу в день (пт–вс +1), покупок у одного в день, шанс (%) в час купить лот по подсказке (дешевле — выше, не больше 90)
  brewMarketBuyers: 5, brewMarketBuyerMax: 3, brewMarketBuyPct: 12,
  // наценки жителей (%): за стихию, которую житель ищет; за стихию сезона; за свой закон города; «LemonVale» — не дороже N пуговок
  brewMarketWishPct: 30, brewMarketSeasonPct: 15, brewMarketLawPct: 40, brewMarketCheapMax: 25,
};
export const BREW_RANGE = { brewOn: [0, 2], brewXpBase: [1, 10000], brewXpPow: [1, 3], brewKindsEvery: [1, 100], brewKindsMax: [2, 12], brewSlots: [1, 100], brewSlotsEvery: [1, 100],
  brewShelfSlots: [1, 100], brewWashEvery: [2, 100], brewOldXp: [0, 1000],
  brewDropGamePct: [0, 100], brewDropArtPct: [0, 100], brewDropTalkPct: [0, 100], brewDropFriendPct: [0, 100], brewDropDailyPct: [0, 100], brewDropDayMax: [0, 100], brewDropSweetPct: [0, 100],
  brewFailPct: [0, 80], brewPity: [1, 10], brewDirt: [0, 10], brewDirtRare: [0, 10], brewDirtFail: [0, 10], brewDrinkXp: [0, 100],
  brewShelfPrice: [1, 10000], brewShelfMax: [0, 50], brewLarisaLevel: [1, 200], brewLarisaDays: [1, 60], brewLarisaPrice: [1, 10000], brewMapEvery: [1, 50], brewMapBtn: [0, 1000], brewMapIng: [0, 20],
  brewMarketLots: [0, 50], brewMarketBase: [1, 1000], brewMarketPow: [1, 3], brewMarketMinPct: [1, 100], brewMarketMaxPct: [100, 1000], brewMarketBuyers: [0, 38], brewMarketBuyerMax: [1, 50],
  brewMarketBuyPct: [0, 90], brewMarketWishPct: [0, 500], brewMarketSeasonPct: [0, 500], brewMarketLawPct: [0, 500], brewMarketCheapMax: [1, 10000] };
export const BREW_INT = ['brewOn', 'brewXpBase', 'brewKindsEvery', 'brewKindsMax', 'brewSlots', 'brewSlotsEvery', 'brewShelfSlots', 'brewWashEvery', 'brewOldXp', 'brewDropDayMax',
  'brewFailPct', 'brewPity', 'brewDirt', 'brewDirtRare', 'brewDirtFail', 'brewDrinkXp', 'brewShelfPrice', 'brewShelfMax', 'brewLarisaLevel', 'brewLarisaDays', 'brewLarisaPrice', 'brewMapEvery', 'brewMapBtn', 'brewMapIng',
  'brewMarketLots', 'brewMarketBase', 'brewMarketMinPct', 'brewMarketMaxPct', 'brewMarketBuyers', 'brewMarketBuyerMax', 'brewMarketBuyPct', 'brewMarketWishPct', 'brewMarketSeasonPct', 'brewMarketLawPct', 'brewMarketCheapMax'];
// fails — неудач подряд (защита от серии, как pot_fails у старой Зельеварни); brew_market.day — сутки продажи по Риге (лимит покупок жителя в день)
export const BREW_ALTER = ['ALTER TABLE brew_state ADD COLUMN fails INTEGER DEFAULT 0', 'ALTER TABLE brew_market ADD COLUMN day TEXT'];
// достижения кабинета (пуговки — один раз, как за обычный бейдж); названия — sketch-wall.js, flock-news.js, admin.js
export const BREW_BADGES = { brewFirst: 5, brew10: 20, brewRare: 15, brewLegend: 50, brewWash: 5, brewLarisa: 10, brewMap1: 5, brewMapAll: 30, brewSell1: 5, brewSell10: 20 };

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


// ---------- варка (часть «Котёл», docs/brew.md «Механика») ----------
// стихия ингредиента: e — земля, w — вода, a — воздух, f — огонь. Порядок «подъёма» в котле: земля → вода → воздух → огонь
export const BREW_ELEM = Object.fromEntries(('amanita:e pumpkin:e web:a bat:a eye:w mandrake:e moon:a feather:a bone:e candle:f garlic:e pepper:f frog:w clover:e star:a apple:f candy:f choco:e milk:w honey:e cookie:f '
  + 'snow:w icicle:w pine:e mitten:e bell:a scarf:a snowman:w tea:w salt:e log:f tree:e ribbon:a deer:e owlw:a comet:f tangerine:f cupcake:f hotcoco:w lolly:a pie:f cake:a '
  + 'tulip:e daisy:e sakura:a sprout:e butterfly:a ladybug:e rainbow:a drop:w bee:a snail:w egg:e nest:e worm:e kite:a cloud:w strawberry:e cherry:f pancake:f waffle:f pudding:w croissant:a '
  + 'sun:f shell:w wave:w crab:w palm:e cactus:e sunflower:f fish:w coral:w sand:e compass:a strawhat:a shades:f spark:f dolphin:w watermelon:w icecream:w peach:e lemonade:w sherbet:a pineapple:f')
  .split(' ').map(x => x.split(':')));
const ELEM = BREW_ELEM, ORDER = { e: 0, w: 1, a: 2, f: 3 };
// ночные ингредиенты: ночью (по Риге) зелье с ними на ступень редче
const NIGHT = new Set(['moon', 'star', 'bat', 'owlw', 'feather', 'comet', 'eye', 'web', 'candle', 'cloud']);
const fnvB = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// закладки → канон: подряд одинаковые складываются; null — плохой рецепт
export function canonOf(steps, ingSeason) {
  if (!Array.isArray(steps) || !steps.length || steps.length > 12) return null;
  const out = [];
  for (const s of steps) {
    if (!Array.isArray(s)) return null;
    const id = String(s[0]), n = Math.floor(Number(s[1]));
    if (!ingSeason[id] || !(n >= 1 && n <= 3)) return null;
    const last = out[out.length - 1];
    if (last && last[0] === id) { last[1] += n; if (last[1] > 3) return null; } else out.push([id, n]);
  }
  return out;
}
export const canonStr = c => c.map(([id, n]) => id + '×' + n).join('>');
// полнолуние: фаза луны ±1 день от середины синодического месяца (от новолуния 06.01.2000 18:14 UTC)
export function fullMoon(t) { const syn = 29.530588853, d = ((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % syn; const ph = d < 0 ? d + syn : d; return Math.abs(ph - syn / 2) <= 1; }
// результат варки: одинаков для всех (хэш канона), сверху — законы котла и время (ночь, полнолуние, сезон)
// ctx: { season, night, moon, sweet: Set, ingSeason, fails, R }
export function brewResult(c, ctx) {
  const R = ctx.R, canon = canonStr(c), h = fnvB('pp-brew|' + canon), ids = c.map(x => x[0]), kinds = new Set(ids).size;
  const el = c.map(x => ORDER[ELEM[x[0]] || 'e']);
  const laws = [];
  // порядок стихий: всё по подъёму (и хотя бы две разные) — гармония; вода сразу после огня или огонь после воды — шипит
  const hiss = el.some((v, i) => i && ((v === 3 && el[i - 1] === 1) || (v === 1 && el[i - 1] === 3)));
  const harmony = !hiss && new Set(el).size >= 2 && el.every((v, i) => !i || v >= el[i - 1]);
  const sw = c.map(x => ctx.sweet.has(x[0])), firstSweet = sw.indexOf(true);
  const sweetEnd = firstSweet > 0 && sw.slice(firstSweet).every(Boolean); // сладкое — только в конце
  const sweetFirst = sw[0] && sw.some(v => !v); // сладкое в начале — пригорает
  const triple = c.some(x => x[1] === 3);
  if (harmony) laws.push('harmony'); if (hiss) laws.push('hiss'); if (sweetEnd) laws.push('sweetEnd'); if (sweetFirst) laws.push('sweetFirst'); if (triple) laws.push('triple');
  const failPct = Math.max(3, Math.min(85, R.brewFailPct + (hiss ? 15 : 0) + (sweetFirst ? 15 : 0) - (harmony ? 10 : 0) - (sweetEnd ? 5 : 0)));
  let fail = (h >>> 10) % 100 < failPct, pity = false;
  if (fail && (ctx.fails || 0) >= R.brewPity) { fail = false; pity = true; }
  const time = [];
  if (ctx.night && ids.some(x => NIGHT.has(x))) time.push('night');
  if (ctx.moon) time.push('moon');
  if (kinds >= 3 && ids.every(x => ctx.ingSeason[x] === ctx.season)) time.push('season');
  const cap = kinds >= 6 ? 5 : kinds >= 5 ? 4 : kinds >= 3 ? 3 : 2; // эпическое — от 5 видов, легендарное — от 6
  const raw = 1 + ((h >>> 4) % 3 === 0 ? 1 : 0) + (harmony ? 1 : 0) + (sweetEnd ? 1 : 0) + (triple ? 1 : 0) + time.length;
  return { canon, kinds, rarity: fail ? 0 : Math.min(cap, raw), laws, time, pity, hash: h };
}
const riga = t => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date(t)); return +(p.find(x => x.type === 'hour') || {}).value || 0; };
const BAD = (h, code, extra) => h.json(Object.assign({ error: code }, extra || {}), 409);

// h: json, fail, currentUser, needUser, isAdmin(u), rules, now, invOf(u), season(), ingSeason, sweet (Set), award, gameBadge, healthErr, rigaDay
export async function brewApi(req, env, url, h) {
  const p = url.pathname, m = req.method, { json } = h, R = h.rules();
  if (p === '/api/brew/map' || p.startsWith('/api/brew/map/')) return brewMapApi(req, env, url, h, { stateOf, levelOf, brewVisible }); // карта ᚹ (часть В)
  if (m === 'GET' && p === '/api/brew') {
    const u = await h.currentUser(req, env);
    if (!u || !u.nick || u.banned) return json({ on: false, me: null });
    if (!(await brewVisible(u, R, x => h.isAdmin(x)))) return json({ on: false, me: null });
    const s = await stateOf(env, u, R, h.now()), lv = levelOf(s.xp, R);
    const shelf = (await env.DB.prepare('SELECT recipe, rarity, n FROM brew_shelf WHERE user_id = ? ORDER BY updated_at DESC').bind(u.id).all()).results;
    const book = (await env.DB.prepare('SELECT recipe, rarity, n, created_at FROM brew_book WHERE user_id = ? ORDER BY created_at DESC').bind(u.id).all()).results;
    return json({ on: true, season: h.season(), inv: h.invOf(u), shelf, book,
      me: { id: u.id, nick: u.nick, level: lv.level, xp: lv.xp, need: lv.need, total: s.xp, kinds: kindsOf(lv.level, R), slots: slotsOf(lv.level, s.shelves, R),
        brews: s.brews, washEvery: R.brewWashEvery, dirt: s.dirt, cats: u.cats_alive || 0, larisa: s.larisa > h.now() ? s.larisa : 0, buttons: u.buttons || 0 },
      // для окон котла и шкафа: цена следующей полки, Лариса
      cfg: { shelves: s.shelves, shelfMax: R.brewShelfMax, shelfPrice: R.brewShelfPrice * (s.shelves + 1), shelfSlots: R.brewShelfSlots, larisaLevel: R.brewLarisaLevel, larisaDays: R.brewLarisaDays, larisaPrice: R.brewLarisaPrice } });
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
  if (m !== 'POST' || !p.startsWith('/api/brew/') || p.startsWith('/api/brew/market')) return null;
  const route = p.slice(10);
  if (!['brew', 'wash', 'drink', 'shelf', 'larisa'].includes(route)) return null;
  const u = await h.needUser(req, env);
  if (!u.nick || u.banned) h.fail(400, 'nick');
  if (!(await brewVisible(u, R, x => h.isAdmin(x)))) h.fail(403, 'off');
  const b = await req.json().catch(() => ({})), t = h.now();
  const s = await stateOf(env, u, R, t), lv = levelOf(s.xp, R), larisa = s.larisa > t;
  const badges = [], badge = async k => { try { if (await h.gameBadge(env, u, k)) badges.push(k); } catch (e) { await h.healthErr(env, 'brew-badge', e); } };
  // списать пуговки условно (как в магазине) и записать в журнал; false — не хватило
  const pay = async (price, ref) => {
    const r = await env.DB.prepare('UPDATE users SET buttons = COALESCE(buttons, 0) - ? WHERE id = ? AND COALESCE(buttons, 0) >= ?').bind(price, u.id, price).run();
    if (!r.meta.changes) return false;
    await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(u.id, 'buy', ref, -price, h.rigaDay(), t).run();
    return true;
  };
  const me = async () => { const x = await env.DB.prepare('SELECT * FROM brew_state WHERE user_id = ?').bind(u.id).first(), l = levelOf(x.xp, R);
    const bt = await env.DB.prepare('SELECT buttons FROM users WHERE id = ?').bind(u.id).first();
    return { level: l.level, xp: l.xp, need: l.need, total: x.xp, kinds: kindsOf(l.level, R), slots: slotsOf(l.level, x.shelves, R), brews: x.brews, dirt: x.dirt,
      washEvery: R.brewWashEvery, larisa: x.larisa > t ? x.larisa : 0, buttons: (bt && bt.buttons) || 0, levelUp: l.level > lv.level, level0: lv.level }; };

  if (route === 'brew') {
    if (!larisa && s.brews >= R.brewWashEvery) return BAD(h, 'wash');
    const c = canonOf(b.steps, h.ingSeason);
    if (!c) h.fail(400, 'bad');
    const kinds = new Set(c.map(x => x[0])).size;
    if (kinds < 2) return BAD(h, 'few');
    if (kinds > kindsOf(lv.level, R)) return BAD(h, 'kinds', { kinds: kindsOf(lv.level, R) });
    const inv = h.invOf(u), invRaw = u.inv, need = {};
    for (const [id, n] of c) need[id] = (need[id] || 0) + n;
    for (const [id, n] of Object.entries(need)) if ((inv[id] || 0) < n) return BAD(h, 'inv', { ing: id });
    const canon = canonStr(c);
    const was = await env.DB.prepare('SELECT rarity, n FROM brew_book WHERE user_id = ? AND recipe = ?').bind(u.id, canon).first();
    if (was && !b.confirm) return h.json({ known: true, recipe: canon, rarity: was.rarity, n: was.n });
    const res = brewResult(c, { R, season: h.season(), night: (x => x < 7 || x >= 20)(riga(Date.now())), moon: fullMoon(Date.now()), sweet: h.sweet, ingSeason: h.ingSeason, fails: s.fails || 0 });
    const ok = res.rarity > 0, fresh = ok && (!was || was.rarity === 0);
    // шкаф: новое место нужно, только если зелье вышло и такого ещё нет на полке
    if (ok) {
      const onShelf = await env.DB.prepare('SELECT n FROM brew_shelf WHERE user_id = ? AND recipe = ?').bind(u.id, canon).first();
      const used = (await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_shelf WHERE user_id = ?').bind(u.id).first()).n;
      if (!onShelf && used >= slotsOf(lv.level, s.shelves, R)) return BAD(h, 'full', { slots: slotsOf(lv.level, s.shelves, R) });
    }
    for (const [id, n] of Object.entries(need)) { inv[id] -= n; if (!inv[id]) delete inv[id]; }
    // ингредиенты списываются, только если сумка не изменилась с момента чтения (двойной клик не спишет дважды)
    const wr = await env.DB.prepare('UPDATE users SET inv = ? WHERE id = ? AND COALESCE(inv, \'\') = ?').bind(JSON.stringify(inv), u.id, invRaw || '').run();
    if (!wr.meta.changes) return BAD(h, 'busy');
    const xp = !ok ? 2 : fresh ? 10 * res.kinds * res.rarity : Math.max(1, Math.round(10 * res.kinds * res.rarity * .25));
    const dirt = !ok ? R.brewDirtFail : res.rarity >= 4 ? R.brewDirtRare : R.brewDirt;
    const st = [
      env.DB.prepare('INSERT INTO brew_book (user_id, recipe, rarity, n, created_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(user_id, recipe) DO UPDATE SET n = n + 1, rarity = MAX(rarity, excluded.rarity)').bind(u.id, canon, res.rarity, t),
      larisa ? env.DB.prepare('UPDATE brew_state SET xp = xp + ?, brews = 0, dirt = 0, fails = ? WHERE user_id = ?').bind(xp, ok ? 0 : (s.fails || 0) + 1, u.id)
        : env.DB.prepare('UPDATE brew_state SET xp = xp + ?, brews = brews + 1, dirt = dirt + ?, fails = ? WHERE user_id = ?').bind(xp, dirt, ok ? 0 : (s.fails || 0) + 1, u.id),
    ];
    if (ok) st.push(env.DB.prepare('INSERT INTO brew_shelf (user_id, recipe, rarity, n, updated_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(user_id, recipe) DO UPDATE SET n = n + 1, rarity = MAX(rarity, excluded.rarity), updated_at = excluded.updated_at').bind(u.id, canon, res.rarity, t));
    await env.DB.batch(st);
    if (ok) {
      await badge('brewFirst');
      if (res.rarity >= 3) await badge('brewRare');
      if (res.rarity >= 5) await badge('brewLegend');
      if (fresh) { const k = (await env.DB.prepare("SELECT COUNT(*) AS n FROM brew_book WHERE user_id = ? AND rarity > 0 AND recipe NOT LIKE 'old:%'").bind(u.id).first()).n; if (k >= 10) await badge('brew10'); }
    }
    return h.json({ ok: true, recipe: canon, rarity: res.rarity, kinds: res.kinds, laws: res.laws, time: res.time, pity: res.pity, fresh, again: !!was, xp, inv, badges, me: await me() });
  }
  if (route === 'wash') {
    if (b.done !== true) h.fail(400, 'bad');
    await env.DB.prepare('UPDATE brew_state SET brews = 0, dirt = 0 WHERE user_id = ?').bind(u.id).run();
    await badge('brewWash');
    return h.json({ ok: true, badges, me: await me() });
  }
  if (route === 'drink') {
    const recipe = String(b.recipe || '').slice(0, 300);
    const r = await env.DB.prepare('UPDATE brew_shelf SET n = n - 1, updated_at = ? WHERE user_id = ? AND recipe = ? AND n > 0').bind(t, u.id, recipe).run();
    if (!r.meta.changes) return BAD(h, 'none');
    await env.DB.batch([env.DB.prepare('DELETE FROM brew_shelf WHERE user_id = ? AND recipe = ? AND n <= 0').bind(u.id, recipe),
      env.DB.prepare('UPDATE brew_state SET xp = xp + ? WHERE user_id = ?').bind(R.brewDrinkXp, u.id)]);
    return h.json({ ok: true, xp: R.brewDrinkXp, me: await me() });
  }
  if (route === 'shelf') {
    if (s.shelves >= R.brewShelfMax) return BAD(h, 'max');
    const price = R.brewShelfPrice * (s.shelves + 1);
    if (b.price != null && Number(b.price) !== price) return BAD(h, 'price', { price });
    // сначала занять номер полки (двойной клик не купит две), потом списать пуговки; не хватило — вернуть
    const r = await env.DB.prepare('UPDATE brew_state SET shelves = shelves + 1 WHERE user_id = ? AND shelves = ?').bind(u.id, s.shelves).run();
    if (!r.meta.changes) return BAD(h, 'busy');
    if (!(await pay(price, 'brewshelf:' + (s.shelves + 1)))) { await env.DB.prepare('UPDATE brew_state SET shelves = shelves - 1 WHERE user_id = ? AND shelves = ?').bind(u.id, s.shelves + 1).run(); return h.json({ error: 'poor', price }, 402); }
    return h.json({ ok: true, price, me: await me() });
  }
  if (route === 'larisa') {
    if (lv.level < R.brewLarisaLevel) return BAD(h, 'level', { level: R.brewLarisaLevel });
    const price = R.brewLarisaPrice, until = Math.max(t, s.larisa || 0) + R.brewLarisaDays * 86400; // now() — в секундах
    const r = await env.DB.prepare('UPDATE brew_state SET larisa = ?, brews = 0, dirt = 0 WHERE user_id = ? AND larisa = ?').bind(until, u.id, s.larisa || 0).run();
    if (!r.meta.changes) return BAD(h, 'busy');
    if (!(await pay(price, 'larisa:' + t))) { await env.DB.prepare('UPDATE brew_state SET larisa = ? WHERE user_id = ? AND larisa = ?').bind(s.larisa || 0, u.id, until).run(); return h.json({ error: 'poor', price }, 402); }
    await badge('brewLarisa');
    return h.json({ ok: true, price, until, badges, me: await me() });
  }
  return null;
}
