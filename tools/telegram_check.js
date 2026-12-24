// Проверка личного Telegram-бота без сети: node tools/telegram_check.js (worker/telegram.js, очередь site/assets/tg-pins/)
const fs = require('fs'), path = require('path'), assert = require('assert'), { DatabaseSync } = require('node:sqlite');
const R = path.resolve(__dirname, '..');
(async () => {
  const { tgApi, tgCron, pickPin } = await import('data:text/javascript;base64,' + fs.readFileSync(R + '/worker/telegram.js').toString('base64'));
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE visits (day TEXT, ts INTEGER, vid TEXT, entry INTEGER, path TEXT, src TEXT); CREATE TABLE users (id INTEGER, created_at INTEGER); CREATE TABLE blog_comments (id INTEGER, status TEXT, created_at INTEGER)');
  const real = Date.now, set = iso => { const t = Date.parse(iso); Date.now = () => t; }; set('2027-01-10T08:05:00Z');
  for (const v of ['a', 'b']) db.exec(`INSERT INTO visits VALUES ('2027-01-09', 1, '${v}', 1, '/<x>/', 'Pinterest')`);
  const calls = [], meta = {}; let fail = '', admin = true;
  global.fetch = async (u, o) => { const m = u.split('/').pop(), b = o.body instanceof FormData ? Object.fromEntries(o.body) : JSON.parse(o.body); calls.push([m, b]); if (m === fail) return Response.json({ ok: false, error_code: 400, description: 'bad' }, { status: 400 }); return Response.json({ ok: true, result: m === 'getMe' ? { username: 'pollyspost_bot' } : {} }); };
  const env = { TELEGRAM_BOT_TOKEN: ' 1:SECRET\n', ASSETS: { fetch: async r => new Response(fs.readFileSync(R + '/site' + new URL(r.url).pathname)) },
    DB: { prepare: sql => { const mk = a => ({ bind: (...x) => mk(x), first: async () => db.prepare(sql).get(...a), all: async () => ({ results: db.prepare(sql).all(...a) }) }); return mk([]); } } };
  const errs = [], h = { json: (d, s = 200) => Response.json(d, { status: s }), fail: s => { throw new Error('fail ' + s); }, needUser: async () => ({}), isAdmin: async () => admin, getMeta: async k => meta[k] ?? null, setMeta: async (k, v) => { meta[k] = v; }, healthErr: (w, e) => errs.push(e.message) };
  const call = (p, body, hd) => tgApi(new Request('https://x' + p, body ? { method: 'POST', headers: hd, body: JSON.stringify(body) } : {}), env, new URL('https://x' + p), h);
  admin = false; await assert.rejects(call('/api/admin/tg', { on: 1 })); admin = true;
  const link = (await (await call('/api/admin/tg', { on: 1 })).json()).link, code = link.split('start=')[1], sec = { 'x-telegram-bot-api-secret-token': calls.find(c => c[0] === 'setWebhook')[1].secret_token };
  assert(!sec['x-telegram-bot-api-secret-token'].includes('SECRET'));
  const msg = (text, id = 7, s = sec) => { calls.length = 0; return call('/api/tg/hook', { message: { chat: { id, type: 'private' }, text } }, s); };
  assert.equal((await msg('/pin', 7, {})).status, 403);
  await msg('/start'); await msg('/pin'); await msg('/start ' + 'a'.repeat(32)); assert.equal(calls.length, 0); assert(!meta.tg_chat); // до привязки молчит
  await msg('/start ' + code); assert.equal(meta.tg_chat, '7'); assert.equal(calls.length, 1);
  await msg('/start ' + code, 8); assert.equal(meta.tg_chat, '7'); assert.equal(calls.length, 0); // код одноразовый
  await msg('/stats', 8); assert.equal(calls.length, 0); // чужой
  await msg('/stats'); assert(calls[0][1].text.includes('<b>2</b>') && calls[0][1].text.includes('&lt;x&gt;')); console.log(calls[0][1].text);
  await msg('/errors'); assert(/нет/.test(calls[0][1].text));
  // утро: сбой пина — сводка не повторяется
  set('2027-01-10T06:50:00Z'); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0); // 8:50 — рано
  set('2027-01-10T07:05:00Z'); fail = 'sendPhoto'; await assert.rejects(tgCron(env, h), e => !/SECRET/.test(e.message)); fail = '';
  calls.length = 0; await tgCron(env, h); assert.deepEqual(calls.map(c => c[0]), ['sendPhoto', 'sendMessage']); console.log(calls[0][1].caption + '\n' + calls[1][1].text);
  calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0);
  const data = async (d) => { calls.length = 0; await call('/api/tg/hook', { callback_query: { id: '1', data: d, message: { message_id: 5, chat: { id: 7, type: 'private' } } } }, sec); return calls.map(c => c[0]); };
  const key = () => JSON.parse(JSON.stringify(calls[1][1].reply_markup.inline_keyboard[0][0].callback_data)).split(':')[1];
  await msg('/pin'); const k1 = key(); assert((await data('skip:' + k1)).includes('sendPhoto')); assert(!(await data('skip:' + k1)).includes('sendPhoto')); await msg('/pin'); const k2 = key(); assert.notEqual(k1, k2);
  assert(!(await data('done:' + k2)).includes('sendPhoto')); assert(JSON.parse(meta.tg_pins_done).includes(k2));
  assert.equal(errs.length, 0, errs.join());
  // год вперёд: каждый день есть пин, без повторов и не в чужой сезон; все данные и картинки на месте
  const list = JSON.parse(fs.readFileSync(R + '/site/assets/tg-pins/index.json')), done = new Set(), SEA = { Зима: [12, 1, 2], Весна: [3, 4, 5], Лето: [6, 7, 8], Осень: [9, 10, 11] };
  for (let i = 0; i < 365; i++) { const day = new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10), x = pickPin(list, done, day); assert(x, day); assert(!done.has(x[0])); done.add(x[0]);
    if (SEA[x[1]] && x[2] === 'Без привязки к празднику' && !x[3]) assert(SEA[x[1]].includes(Number(day.slice(5, 7))), day + x); if (x[3]) assert(x[3] >= day); }
  let long = 0; for (const [k] of list) { const p = JSON.parse(cache(k))[k]; assert(p && fs.existsSync(`${R}/site/images/${p.f}`), k); if ((p.t + p.d + p.l + p.a).length > 3600) long++; } assert.equal(long, 0);
  Date.now = real; console.log('OK: пинов', list.length);
})().catch(e => { console.error('ОШИБКА', e); process.exit(1); });
const C = {}; const cache = k => { const f = (k[0] === 'P' ? 'p' : '') + Math.floor(Number(k.replace('P', '')) / 100); return C[f] ||= fs.readFileSync(`${R}/site/assets/tg-pins/${f}.json`, 'utf8'); };
