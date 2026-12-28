// Кабинет зельевара, часть «Д · Биржа зелий» (docs/brew.md «Биржа»). Продают игроки, покупают жители Воббленда — у каждого города свой закон.
// Маршруты /api/brew/market* (brewApi их пропускает): GET — мои лоты, проданные, спрос сегодня, цены-подсказки; POST sell | cancel | tick (админ).
// Покупка — brewMarketCron (раз в час из scheduled в worker/index.js). Кто сегодня ходит на биржу и чего хочет — хэш дня по Риге, одно для всех;
// купит ли житель лот в этот час — хэш (день, час, лот, житель). Деньги — award(kind 'brewsell', ref 'market:<id>'): повтор ничего не удвоит.
import { BREW_ELEM, levelOf, slotsOf } from './brew.js';

// жители-покупатели: [ключ, город, en, ru, lv] — из content/wobbleland.json (+ i18n/wobbleland.{ru,lv}.json), медальон /images/wobbleland/ch-<ключ>.png
export const MARKET_BUYERS = [
  ["miss-peony", "newwobbleton", "Miss Peony", "Мисс Пиони", "Miss Peony"],
  ["professor-owlistair-tweed", "newwobbleton", "Professor Owlistair Tweed", "Профессор Совлистер Твид", "Profesors Owlistair Tweed"],
  ["mr-crisper", "newwobbleton", "Mr. Crisper", "Мистер Криспер", "Misters Krispers"],
  ["milka", "newwobbleton", "Milka", "Милка", "Milka"],
  ["buzzby-caramello", "maplewink", "Buzzby Caramello", "Баззби Карамелло", "Buzzby Caramello"],
  ["hedgewig-bramble", "maplewink", "Hedgewig Bramble", "Ежевига Брамбл", "Hedgewig Bramble"],
  ["leafy-lou", "maplewink", "Leafy Lou", "Листик Лу", "Lapiņš Lū"],
  ["tim-froggucion", "maplewink", "Tim Froggucion", "Тим Фроггуччино", "Tims Froggucion"],
  ["mr-dr-fisher-iii", "snailhollow", "Mr. Dr. Fisher III", "Мистер Доктор Фишер III", "Misters Dr. Fišers III"],
  ["lady-slugworth", "snailhollow", "Lady Slugworth", "Леди Слизуорт", "Lēdija Slugworth"],
  ["toad-mortimer", "snailhollow", "Toad Mortimer", "Жаб Мортимер", "Krupis Mortimers"],
  ["lord-croakstill", "snailhollow", "Lord Croakstill", "Лорд Кваксилл", "Lords Croakstill"],
  ["barnaby-burrows", "pinecrust", "Barnaby Burrows", "Барнаби Барроуз", "Barnabijs Burrows"],
  ["nutmeg-hazelton", "pinecrust", "Nutmeg Hazelton", "Натмег Хейзелтон", "Nutmeg Hazelton"],
  ["rusty-roamwell", "pinecrust", "Rusty Roamwell", "Расти Роумвелл", "Rusty Roamwell"],
  ["bramwell-bear", "pinecrust", "Bramwell Bear", "Медведь Брамвелл", "Lācis Bramvels"],
  ["dr-panicoli", "lemonvale", "Dr. Panicoli", "Доктор Паниколи", "Dr. Panikoli"],
  ["lady-puddle-dip", "lemonvale", "Lady Puddle-Dip", "Леди Лужемак", "Lēdija Puddle-Dip"],
  ["sir-puddlesworth", "lemonvale", "Sir Puddlesworth", "Сэр Лужуорт", "Sers Puddlesworth"],
  ["rowena-ghostclaw", "lemonvale", "Rowena Ghostclaw", "Ровена Гостклоу", "Rovena Ghostclaw"],
  ["sew-sew-patty", "buttonspire", "Sew-Sew Patty", "Шью-Шью Пэтти", "Šuj-Šuj Patija"],
  ["spool-ghoul", "buttonspire", "Spool Ghoul", "Катушка-Ворчушка", "Spole Kurnule"],
  ["bobby-bagster", "buttonspire", "Bobby Bagster", "Бобби Бэгстер", "Bobijs Bagsters"],
  ["mittens-mulligan", "buttonspire", "Mittens Mulligan", "Варежка Маллиган", "Dūrainīte Mulligan"],
  ["ghostina-gravy", "noodleford", "Ghostina Gravy", "Гостина Грейви", "Ghostina Gravy"],
  ["sir-pickleknot", "noodleford", "Sir Pickleknot", "Сэр Пиклнот", "Sers Pickleknot"],
  ["chestnut-charlie", "noodleford", "Chestnut Charlie", "Каштан Чарли", "Kastanis Čārlijs"],
  ["candice-creepleton", "jamshire", "Candice Creepleton", "Кэндис Криплтон", "Kendisa Creepleton"],
  ["madame-teabite", "jamshire", "Madame Teabite", "Мадам Тибайт", "Madāma Teabite"],
  ["count-hopula", "jamshire", "Count Hopula", "Граф Прыгула", "Grāfs Hopula"],
  ["baron-von-worms", "cheddarford", "Baron von Worms", "Барон фон Вормс", "Barons fon Vormss"],
  ["wren-windlow", "cheddarford", "Wren Windlow", "Рен Виндлоу", "Rena Windlow"],
  ["petunia-spookworth", "cheddarford", "Petunia Spookworth", "Петуния Спуквурт", "Petūnija Spookworth"],
  ["dr-dripsson", "kettleford", "Dr. Dripsson", "Доктор Дрипссон", "Dr. Dripsons"],
  ["miss-pumpkinella", "kettleford", "Miss Pumpkinella", "Мисс Тыквелла", "Mis Pumpkinella"],
  ["countfluffula", "kettleford", "Countfluffula", "Граф Пушистула", "Grāfs Pūkula"],
  ["sir-gourdon-squash", "kettleford", "Sir Gourdon Squash", "Сэр Гордон Сквош", "Sers Gourdons Squash"],
  ["moss-mccandle", "kettleford", "Moss McCandle", "Мосс Маккэндл", "Moss McCandle"]
];
// законы городов (тексты — site/assets/brew-market.js LAW):
// tax — «сиропный налог»: не платит больше цены-подсказки; sweet — берёт только со сладким, за него платит больше; slow — ходит на биржу только в сб и вс, платит больше;
// earth / water / fire / air — стихия города: за такое зелье больше; cheap — не дороже brewMarketCheapMax пуговок; legend — за эпическое и легендарное больше, простое — дешевле;
// season — за зелье из ингредиентов текущего сезона больше; aged — берёт только лоты, что пролежали сутки, и платит больше («выдержка»)
export const MARKET_LAWS = { newwobbleton: 'tax', maplewink: 'sweet', snailhollow: 'slow', pinecrust: 'earth', lemonvale: 'cheap', buttonspire: 'legend',
  noodleford: 'water', jamshire: 'season', cheddarford: 'aged', kettleford: 'fire' };
const LAW_ELEM = { earth: 'e', water: 'w', fire: 'f', air: 'a' };
// стихия, на которую спрос по сезону (Рига): зимой греются, весной сажают, летом пьют, осенью ветрено
const SEASON_ELEM = { winter: 'f', spring: 'e', summer: 'w', autumn: 'a' };
const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rigaParts = t => { const o = {}; for (const p of new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', hour: 'numeric', hourCycle: 'h23', weekday: 'short' }).formatToParts(new Date(t))) o[p.type] = p.value; return { hour: +o.hour || 0, wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday) }; };

// цена-подсказка и разрешённый диапазон для редкости
export const hintOf = (r, R) => Math.max(1, Math.round(R.brewMarketBase * Math.max(1, r) ** R.brewMarketPow));
export const rangeOf = (r, R) => { const h = hintOf(r, R); return { hint: h, min: Math.max(1, Math.floor(h * R.brewMarketMinPct / 100)), max: Math.max(1, Math.ceil(h * R.brewMarketMaxPct / 100)) }; };

// рецепт → { ings: [[id, n]], elem — главная стихия, elems — какие есть, sweet — есть сладкое, sweetEnd — сладкое последним, ses — сезоны ингредиентов }
export function traitsOf(recipe, h) {
  const ings = recipe.startsWith('old:') ? [...recipe.slice(4).split('+').reduce((m, id) => m.set(id, (m.get(id) || 0) + 1), new Map())]
    : recipe.split('>').map(x => { const [id, n] = x.split('×'); return [id, +n || 1]; });
  const sum = {}; for (const [id, n] of ings) { const e = BREW_ELEM[id]; if (e) sum[e] = (sum[e] || 0) + n; }
  const elem = Object.keys(sum).sort((a, b) => sum[b] - sum[a] || 'ewaf'.indexOf(a) - 'ewaf'.indexOf(b))[0] || null;
  return { ings, elem, elems: new Set(Object.keys(sum)), sweet: ings.some(([id]) => h.sweet.has(id)), sweetEnd: !!ings.length && h.sweet.has(ings[ings.length - 1][0]), ses: new Set(ings.map(([id]) => h.ingSeason[id])) };
}

// спрос дня: кто из жителей ходит на биржу сегодня и чего хочет. Детерминированно от дня (Рига) — одинаково для всех и при повторном расчёте.
export function demandOf(day, R, wd) {
  const weekend = wd === 0 || wd === 6, n = Math.max(0, R.brewMarketBuyers + (wd === 5 || weekend ? 1 : 0)); // пятница и выходные — ярмарка, на одного больше
  const pool = MARKET_BUYERS.filter(b => MARKET_LAWS[b[1]] && (MARKET_LAWS[b[1]] !== 'slow' || weekend));
  const pick = pool.map(b => [fnv('brewmarket|' + day + '|' + b[0]), b]).sort((a, b) => a[0] - b[0]).slice(0, n);
  return pick.map(([hs, b]) => {
    const w = fnv('wish|' + day + '|' + b[0]), law = MARKET_LAWS[b[1]], elem = w % 10 < 3 ? null : 'ewaf'[(w >>> 5) % 4]; // 30 % — «что угодно»
    const minR = law === 'legend' ? 3 : [1, 1, 1, 2, 2, 3][(w >>> 11) % 6]; // чаще берут и простые зелья
    return { key: b[0], city: b[1], n: [b[2], b[3], b[4]], law, elem, minR };
  });
}

// сколько житель готов заплатить за лот (0 — не купит), ctx: { R, season, wd, t, h }
export function willOf(buyer, lot, ctx) {
  const { R, season } = ctx, tr = traitsOf(lot.recipe, ctx.h), law = buyer.law;
  if (lot.rarity < buyer.minR) return 0;
  if (buyer.elem && !tr.elems.has(buyer.elem)) return 0;
  if (law === 'sweet' && !tr.sweet) return 0;
  if (law === 'aged' && ctx.t - (lot.created_at || ctx.t) < 86400) return 0;
  let pct = 100;
  if (buyer.elem && tr.elem === buyer.elem) pct += R.brewMarketWishPct;
  if (tr.elem && tr.elem === SEASON_ELEM[season]) pct += R.brewMarketSeasonPct;
  if (LAW_ELEM[law] && tr.elem === LAW_ELEM[law]) pct += R.brewMarketLawPct;
  if (law === 'sweet' || law === 'slow' || law === 'aged') pct += R.brewMarketLawPct;
  if (law === 'season' && tr.ses.size === 1 && tr.ses.has(season)) pct += R.brewMarketLawPct;
  if (law === 'legend') pct += lot.rarity >= 4 ? R.brewMarketLawPct * (lot.rarity - 3) : -20;
  let will = Math.round(hintOf(lot.rarity, R) * pct / 100);
  if (law === 'tax') will = Math.min(will, hintOf(lot.rarity, R));
  if (law === 'cheap') will = Math.min(will, R.brewMarketCheapMax);
  return Math.max(0, will);
}

// один проход биржи: жители дня смотрят открытые лоты. force — админская проверка: подходящий лот покупается без броска.
// h: rules, now (с), rigaDay, season, ingSeason, sweet, award, gameBadge, healthErr, isAdmin. Возвращает [{id, seller, price, buyer}]
export async function brewMarketCron(env, h, force) {
  const R = h.rules();
  if (!(R.brewOn > 0) || !(R.brewMarketBuyers > 0)) return [];
  const t = h.now(), day = h.rigaDay(), { hour, wd } = rigaParts(Date.now()), season = h.season();
  const buyers = demandOf(day, R, wd);
  if (!buyers.length) return [];
  const lots = (await env.DB.prepare('SELECT m.id, m.seller_id, m.recipe, m.rarity, m.price, m.created_at FROM brew_market m JOIN users u ON u.id = m.seller_id WHERE m.sold_at IS NULL AND COALESCE(u.banned, 0) = 0 ORDER BY m.id LIMIT 2000').all()).results;
  if (!lots.length) return [];
  const got = Object.fromEntries((await env.DB.prepare('SELECT buyer, COUNT(*) AS n FROM brew_market WHERE day = ? AND buyer IS NOT NULL GROUP BY buyer').bind(day).all()).results.map(r => [r.buyer, r.n]));
  const ctx = { R, season, wd, t, h }, sold = [], taken = new Set();
  for (const b of buyers) {
    // самые выгодные для жителя лоты — первыми (цена ниже готовности)
    const fit = lots.filter(l => !taken.has(l.id)).map(l => [l, willOf(b, l, ctx)]).filter(([l, w]) => w > 0 && l.price <= w).sort((x, y) => x[0].price / x[1] - y[0].price / y[1] || x[0].id - y[0].id);
    for (const [l, w] of fit) {
      if ((got[b.key] || 0) >= R.brewMarketBuyerMax) break;
      const chance = Math.min(90, R.brewMarketBuyPct * w / l.price); // дешевле готовности — охотнее
      if (!force && fnv(['buy', day, hour, l.id, b.key].join('|')) % 100 >= chance) continue;
      const r = await env.DB.prepare('UPDATE brew_market SET sold_at = ?, buyer = ?, day = ? WHERE id = ? AND sold_at IS NULL').bind(t, b.key, day, l.id).run();
      taken.add(l.id);
      if (!r.meta.changes) continue;
      got[b.key] = (got[b.key] || 0) + 1;
      await h.award(env, l.seller_id, 'brewsell', 'market:' + l.id, l.price);
      sold.push({ id: l.id, seller: l.seller_id, price: l.price, buyer: b.key });
    }
  }
  // достижения продавцов
  for (const uid of new Set(sold.map(s => s.seller))) {
    try {
      const u = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(uid).first(); if (!u) continue;
      const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_market WHERE seller_id = ? AND sold_at IS NOT NULL').bind(uid).first()).n;
      if (n >= 1) await h.gameBadge(env, u, 'brewSell1');
      if (n >= 10) await h.gameBadge(env, u, 'brewSell10');
    } catch (e) { await h.healthErr(env, 'brewMarket badge', e); }
  }
  return sold;
}

// h: json, fail, currentUser, needUser, isAdmin(u), rules, now, rigaDay, season, ingSeason, sweet, award, gameBadge, healthErr
export async function brewMarketApi(req, env, url, h) {
  const p = url.pathname, m = req.method, R = h.rules();
  if (!p.startsWith('/api/brew/market')) return null;
  const visible = async u => !!u && !!u.nick && !u.banned && (R.brewOn === 2 || (R.brewOn === 1 && await h.isAdmin(u)));
  const t = h.now();
  const range = Object.fromEntries([1, 2, 3, 4, 5].map(r => [r, rangeOf(r, R)]));
  if (m === 'GET' && p === '/api/brew/market') {
    const u = await h.currentUser(req, env);
    if (!(await visible(u))) return h.json({ on: false });
    const day = h.rigaDay(), { wd } = rigaParts(Date.now()), season = h.season();
    const lots = (await env.DB.prepare('SELECT id, recipe, rarity, price, created_at FROM brew_market WHERE seller_id = ? AND sold_at IS NULL ORDER BY id DESC').bind(u.id).all()).results;
    const sold = (await env.DB.prepare('SELECT id, recipe, rarity, price, created_at, sold_at, buyer FROM brew_market WHERE seller_id = ? AND sold_at IS NOT NULL ORDER BY sold_at DESC, id DESC LIMIT 30').bind(u.id).all()).results;
    const tot = await env.DB.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(price), 0) AS sum FROM brew_market WHERE seller_id = ? AND sold_at IS NOT NULL').bind(u.id).first();
    const got = Object.fromEntries((await env.DB.prepare('SELECT buyer, COUNT(*) AS n FROM brew_market WHERE day = ? AND buyer IS NOT NULL GROUP BY buyer').bind(day).all()).results.map(r => [r.buyer, r.n]));
    const shelf = (await env.DB.prepare('SELECT recipe, rarity, n FROM brew_shelf WHERE user_id = ? AND n > 0 ORDER BY updated_at DESC').bind(u.id).all()).results;
    const ctx = { R, season, wd, t, h };
    // для каждого моего лота — кто из сегодняшних жителей готов его купить и за сколько (подсказка игроку)
    const demand = demandOf(day, R, wd).map(b => Object.assign(b, { bought: got[b.key] || 0, max: R.brewMarketBuyerMax }));
    for (const l of lots) { const w = demand.map(b => [b.key, willOf(b, l, ctx)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); l.best = w[0] ? { key: w[0][0], will: w[0][1] } : null; }
    const names = Object.fromEntries(MARKET_BUYERS.map(b => [b[0], { n: [b[2], b[3], b[4]], city: b[1] }]));
    for (const s of sold) s.who = names[s.buyer] || null;
    const bt = await env.DB.prepare('SELECT buttons FROM users WHERE id = ?').bind(u.id).first();
    return h.json({ on: true, day, season, wd, seasonElem: SEASON_ELEM[season], lots, sold, total: { n: tot.n, sum: tot.sum }, demand, shelf, range,
      cfg: { lots: R.brewMarketLots, buyerMax: R.brewMarketBuyerMax, cheapMax: R.brewMarketCheapMax, lawPct: R.brewMarketLawPct }, buttons: (bt && bt.buttons) || 0, admin: R.brewOn > 0 && await h.isAdmin(u) });
  }
  if (m !== 'POST') return null;
  const route = p.slice('/api/brew/market/'.length);
  if (!['sell', 'cancel', 'tick'].includes(route)) return null;
  const u = await h.needUser(req, env);
  if (!(await visible(u))) h.fail(403, 'off');
  const b = await req.json().catch(() => ({}));
  const BAD = (code, extra) => h.json(Object.assign({ error: code }, extra || {}), 409);
  if (route === 'tick') {
    if (!(await h.isAdmin(u))) h.fail(403, 'admin');
    const sold = await brewMarketCron(env, h, b.force === true);
    return h.json({ ok: true, sold });
  }
  if (route === 'sell') {
    const recipe = String(b.recipe || '').slice(0, 300), price = Math.round(Number(b.price));
    const open = (await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_market WHERE seller_id = ? AND sold_at IS NULL').bind(u.id).first()).n;
    if (open >= R.brewMarketLots) return BAD('lots', { max: R.brewMarketLots });
    const row = await env.DB.prepare('SELECT rarity, n FROM brew_shelf WHERE user_id = ? AND recipe = ?').bind(u.id, recipe).first();
    if (!row || !(row.n > 0) || !(row.rarity > 0)) return BAD('none');
    const rg = rangeOf(row.rarity, R);
    if (!Number.isFinite(price) || price < rg.min || price > rg.max) return BAD('price', rg);
    // сначала −1 из шкафа (условно: двойной клик не выставит больше, чем стоит), потом лот
    const r = await env.DB.prepare('UPDATE brew_shelf SET n = n - 1, updated_at = ? WHERE user_id = ? AND recipe = ? AND n > 0').bind(t, u.id, recipe).run();
    if (!r.meta.changes) return BAD('none');
    const res = await env.DB.batch([env.DB.prepare('DELETE FROM brew_shelf WHERE user_id = ? AND recipe = ? AND n <= 0').bind(u.id, recipe),
      env.DB.prepare('INSERT INTO brew_market (seller_id, recipe, rarity, price, created_at) VALUES (?, ?, ?, ?, ?)').bind(u.id, recipe, row.rarity, price, t)]);
    return h.json({ ok: true, id: res[1].meta.last_row_id, price, rarity: row.rarity });
  }
  if (route === 'cancel') {
    const id = Math.floor(Number(b.id)) || 0;
    const lot = await env.DB.prepare('SELECT * FROM brew_market WHERE id = ? AND seller_id = ? AND sold_at IS NULL').bind(id, u.id).first();
    if (!lot) return BAD('none');
    // место в шкафу: такой рецепт уже стоит — встанет к нему; иначе нужно свободное место
    const s = await env.DB.prepare('SELECT xp, shelves FROM brew_state WHERE user_id = ?').bind(u.id).first() || { xp: 0, shelves: 0 };
    const on = await env.DB.prepare('SELECT n FROM brew_shelf WHERE user_id = ? AND recipe = ?').bind(u.id, lot.recipe).first();
    const used = (await env.DB.prepare('SELECT COUNT(*) AS n FROM brew_shelf WHERE user_id = ?').bind(u.id).first()).n, slots = slotsOf(levelOf(s.xp, R).level, s.shelves || 0, R);
    if (!on && used >= slots) return BAD('full', { slots });
    const d = await env.DB.prepare('DELETE FROM brew_market WHERE id = ? AND seller_id = ? AND sold_at IS NULL').bind(id, u.id).run();
    if (!d.meta.changes) return BAD('none');
    await env.DB.prepare('INSERT INTO brew_shelf (user_id, recipe, rarity, n, updated_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(user_id, recipe) DO UPDATE SET n = n + 1, rarity = MAX(rarity, excluded.rarity), updated_at = excluded.updated_at')
      .bind(u.id, lot.recipe, lot.rarity, t).run();
    return h.json({ ok: true });
  }
  return null;
}
