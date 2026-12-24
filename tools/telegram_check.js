// Проверка личного Telegram-бота без сети: node tools/telegram_check.js (worker/telegram.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), { DatabaseSync } = require('node:sqlite');
const R = path.resolve(__dirname, '..');
(async () => {
  const { tgApi, tgCron } = await import('data:text/javascript;base64,' + fs.readFileSync(R + '/worker/telegram.js').toString('base64'));
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE visits (day TEXT, ts INTEGER, vid TEXT, entry INTEGER, path TEXT, src TEXT); CREATE TABLE users (id INTEGER, created_at INTEGER); CREATE TABLE blog_comments (id INTEGER, status TEXT, created_at INTEGER)');
  const real = Date.now, set = iso => { const t = Date.parse(iso); Date.now = () => t; }; set('2027-01-10T08:05:00Z');
  for (const v of ['a', 'b']) db.exec(`INSERT INTO visits VALUES ('2027-01-09', 1, '${v}', 1, '/<x>/', 'Pinterest'), ('2027-01-09', 1, '${v}', 0, '/ru/<x>/', ''), ('2027-01-07', 1, '${v}', 1, '/', 'substack')`);
  const calls = [], meta = {}; let fail = '', admin = true;
  global.fetch = async (u, o) => { const m = u.split('/').pop(), b = JSON.parse(o.body); calls.push([m, b]); if (m === fail) return Response.json({ ok: false, error_code: 400, description: 'bad' }, { status: 400 }); return Response.json({ ok: true, result: m === 'getMe' ? { username: 'pollyspost_bot' } : {} }); };
  const env = { TELEGRAM_BOT_TOKEN: ' 1:SECRET\n', DB: { prepare: sql => { const mk = a => ({ bind: (...x) => mk(x), first: async () => db.prepare(sql).get(...a), all: async () => ({ results: db.prepare(sql).all(...a) }) }); return mk([]); } } };
  const errs = [], h = { secName: p => p.replace(/^\/ru/, ''), json: (d, s = 200) => Response.json(d, { status: s }), fail: s => { throw new Error('fail ' + s); }, needUser: async () => ({}), isAdmin: async () => admin, getMeta: async k => meta[k] ?? null, setMeta: async (k, v) => { meta[k] = v; }, healthErr: (w, e) => errs.push(e.message) };
  const call = (p, body, hd) => tgApi(new Request('https://x' + p, body ? { method: 'POST', headers: hd, body: JSON.stringify(body) } : {}), env, new URL('https://x' + p), h);
  admin = false; await assert.rejects(call('/api/admin/tg', { on: 1 })); admin = true;
  const link = (await (await call('/api/admin/tg', { on: 1 })).json()).link, code = link.split('start=')[1], sec = { 'x-telegram-bot-api-secret-token': calls.find(c => c[0] === 'setWebhook')[1].secret_token };
  assert(!sec['x-telegram-bot-api-secret-token'].includes('SECRET'));
  const msg = (text, id = 7, s = sec) => { calls.length = 0; return call('/api/tg/hook', { message: { chat: { id, type: 'private' }, text } }, s); };
  assert.equal((await msg('/stats', 7, {})).status, 403);
  await msg('/start'); await msg('/stats'); await msg('/start ' + 'a'.repeat(32)); assert.equal(calls.length, 0); assert(!meta.tg_chat); // до привязки молчит
  await msg('/start ' + code); assert.equal(meta.tg_chat, '7'); assert.equal(calls.length, 1);
  await msg('/start ' + code, 8); assert.equal(meta.tg_chat, '7'); assert.equal(calls.length, 0); // код одноразовый
  await msg('/stats', 8); assert.equal(calls.length, 0); // чужой
  await msg('/stats'); assert(calls[0][1].text.includes('<b>2 посетителя</b>') && calls[0][1].text.includes('/&lt;x&gt;/ ') && calls[0][1].text.split('&lt;x&gt;').length === 2); console.log(calls[0][1].text);
  await msg('/errors'); assert(/нет/.test(calls[0][1].text));
  // утро: до девяти тихо, сбой — повтор через 15 минут, удачная сводка — один раз, не больше трёх попыток
  set('2027-01-10T06:50:00Z'); meta.tg_menu = 'старое'; calls.length = 0; await tgCron(env, h); assert.deepEqual(calls.map(c => c[0]), ['setMyCommands']); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0);
  set('2027-01-10T07:05:00Z'); fail = 'sendMessage'; await assert.rejects(tgCron(env, h), e => !/SECRET/.test(e.message)); fail = '';
  meta.health_log = JSON.stringify([{ at: Date.now(), w: 'тест', m: '<b>', n: 2 }]); meta.tg_err_at = '0';
  calls.length = 0; await tgCron(env, h); assert.deepEqual(calls.map(c => c[0]), ['sendMessage']); assert(calls[0][1].text.includes('тест (×2): &lt;b&gt;'));
  // темы для Substack: следующим запуском, один раз; сбой — третья попытка без Gemini
  const T = { posts: [{ t: 'A <b>', u: 'https://x.y/"a', likes: 5, talk: 1 }], searches: ['q'], topics: [{ t: 'T', a: 'a', q: 'q', w: 'w' }], keep: { seen: ['u'] } }; const asked = [];
  h.trends = async o => { asked.push(o.noAi); if (!o.noAi) throw new Error('ai'); return T; };
  calls.length = 0; for (let i = 0; i < 2; i++) await assert.rejects(tgCron(env, h)); await tgCron(env, h); await tgCron(env, h);
  assert.deepEqual(asked, [false, false, true]); assert.equal(calls.length, 1); assert(calls[0][1].text.includes('A &lt;b&gt;') && calls[0][1].text.includes('&quot;a')); assert.equal(meta.tg_trends, calls[0][1].text);
  await msg('/trends'); assert.equal(calls[0][1].text, meta.tg_trends);
  set('2027-01-11T07:05:00Z'); fail = 'sendMessage'; for (let i = 0; i < 6; i++) await assert.rejects(tgCron(env, h)); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0); fail = '';
  assert.equal(errs.length, 0, errs.join());
  Date.now = real; console.log('OK');
})().catch(e => { console.error('ОШИБКА', e); process.exit(1); });
