// Проверка личного Telegram-бота без сети: node tools/telegram_check.js (worker/telegram.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), { DatabaseSync } = require('node:sqlite');
const R = path.resolve(__dirname, '..');
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'tg-')); fs.writeFileSync(TMP + '/package.json', '{"type":"module"}'); for (const f of ['telegram', 'tg-norsk', 'norsk-words']) fs.copyFileSync(`${R}/worker/${f}.js`, `${TMP}/${f}.js`);
(async () => {
  const { tgApi, tgCron } = await import(TMP + '/telegram.js');
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE visits (day TEXT, ts INTEGER, vid TEXT, entry INTEGER, path TEXT, src TEXT); CREATE TABLE norsk_progress (user_id INTEGER PRIMARY KEY, state TEXT, updated_at INTEGER); CREATE TABLE users (id INTEGER, created_at INTEGER); CREATE TABLE blog_comments (id INTEGER, status TEXT, created_at INTEGER)');
  const real = Date.now, set = iso => { const t = Date.parse(iso); Date.now = () => t; }; set('2027-01-10T08:05:00Z');
  for (const v of ['a', 'b']) db.exec(`INSERT INTO visits VALUES ('2027-01-09', 1, '${v}', 1, '/<x>/', 'Pinterest'), ('2027-01-09', 1, '${v}', 0, '/ru/<x>/', ''), ('2027-01-07', 1, '${v}', 1, '/', 'substack')`);
  const calls = [], meta = {}; let mid = 100, fail = '', admin = true;
  global.fetch = async (u, o) => { const m = u.split('/').pop(), b = JSON.parse(o.body); calls.push([m, b]); if (m === fail) return Response.json({ ok: false, error_code: 400, description: 'bad' }, { status: 400 }); return Response.json({ ok: true, result: m === 'getMe' ? { username: 'pollyspost_bot' } : { message_id: ++mid } }); };
  const env = { TELEGRAM_BOT_TOKEN: ' 1:SECRET\n', DB: { prepare: sql => { const mk = a => ({ bind: (...x) => mk(x), first: async () => db.prepare(sql).get(...a), run: async () => db.prepare(sql).run(...a), all: async () => ({ results: db.prepare(sql).all(...a) }) }); return mk([]); } } };
  const errs = [], h = { ownerId: async () => null, avisA: async () => null, secName: p => p.replace(/^\/ru/, ''), json: (d, s = 200) => Response.json(d, { status: s }), fail: s => { throw new Error('fail ' + s); }, needUser: async () => ({}), isAdmin: async () => admin, getMeta: async k => meta[k] ?? null, setMeta: async (k, v) => { meta[k] = v; }, healthErr: (w, e) => errs.push(e.message) };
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
  // утро: до шести тихо, сбой — повтор через 15 минут, удачная сводка — один раз, не больше трёх попыток
  set('2027-01-10T03:50:00Z'); meta.tg_menu = 'старое'; calls.length = 0; await tgCron(env, h); assert.deepEqual(calls.map(c => c[0]), ['setWebhook', 'setMyCommands']); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0);
  set('2027-01-10T04:05:00Z'); fail = 'sendMessage'; await assert.rejects(tgCron(env, h), e => !/SECRET/.test(e.message)); fail = '';
  meta.health_log = JSON.stringify([{ at: Date.now(), w: 'тест', m: '<b>', n: 2 }]); meta.tg_err_at = '0';
  calls.length = 0; await tgCron(env, h); assert.deepEqual(calls.map(c => c[0]), ['sendMessage']); assert(calls[0][1].text.includes('тест (×2): &lt;b&gt;'));
  // темы для Substack: следующим запуском, один раз; сбой — третья попытка без Gemini
  const T = { posts: [{ t: 'A <b>', u: 'https://x.y/"a', likes: 5, talk: 1 }], searches: ['q'], topics: [{ t: 'T', a: 'a', q: 'q', w: 'w' }], keep: { seen: ['u'] } }; const asked = [];
  h.trends = async o => { asked.push(o.noAi); if (!o.noAi) throw new Error('ai'); return T; };
  const at = m => set(new Date(Date.parse('2027-01-10T04:20:00Z') + m * 60000).toISOString());
  at(0); calls.length = 0; await tgCron(env, h); assert.equal(asked.length, 0); // сами не приходят
  await msg('/trends'); assert.equal(calls.length, 1); assert.equal(errs.splice(0).length, 1); // сбой: ждём cron
  await msg('/trends'); assert(calls[0][1].text.startsWith('Уже')); calls.length = 0; await tgCron(env, h); assert.equal(asked.length, 1);
  at(15); await assert.rejects(tgCron(env, h)); at(30); await tgCron(env, h); at(45); await tgCron(env, h);
  assert.deepEqual(asked, [false, false, true]); assert.equal(calls.length, 1); assert(calls[0][1].text.includes('A &lt;b&gt;') && calls[0][1].text.includes('&quot;a')); assert(!meta.tg_want);
  h.trends = async () => T; await msg('/trends'); assert.equal(calls.length, 2); assert(!meta.tg_want);
  // недели: через Новый год, незаконченная помечена, понедельник — только целые
  const wk = async d => { set(d); await msg('/stats'); return calls[0][1].text; };
  let W = await wk('2027-01-05T10:00:00Z'); assert(W.includes('идёт') && W.includes('4–10 янв'), W); W = await wk('2027-01-04T10:00:00Z'); assert(!W.includes('идёт') && W.includes('28 дек–3 янв'), W);
  set('2027-01-11T07:05:00Z'); fail = 'sendMessage'; for (let i = 0; i < 3; i++) await assert.rejects(tgCron(env, h)); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0); fail = '';
  assert.equal(errs.length, 0, errs.join());
  // ---------- норвежский ----------
  const st = () => JSON.parse(db.prepare('SELECT state FROM norsk_progress').get().state), rows = () => calls.find(c => c[0] === 'sendMessage')[1].reply_markup.inline_keyboard, upd = { n: 1 };
  const press = async (data, from = 7) => { calls.length = 0; await call('/api/tg/hook', { update_id: ++upd.n, callback_query: { id: '1', data, message: { message_id: 5, chat: { id: from, type: 'private' } } } }, sec); return calls; };
  const D = Math.floor(Date.parse('2027-01-12') / 864e5), dict = { bil: { w: 'en bil', tr: 'машина', ex: 'Vi har en rød bil.', l: 1, due: D - 1, u: 0 }, 'å lese': { w: 'å lese', tr: 'читать', ex: '', l: 4, due: D + 9, u: 0 } };
  db.prepare('INSERT INTO norsk_progress VALUES (3, ?, 1)').run(JSON.stringify({ v: dict, d: { x: 5 }, rv: 9 }));
  h.ownerId = async () => 3; const item = (sec, n = 200) => ({ sec, title: 'T' + sec, text: 'Hun [[foreslår]] <noe>. ' + 'a'.repeat(n) + '\n\nTo.', words: [{ no: 'å foreslå', ru: 'предлагать' }], ru: 'кратко', q: 'Hva skjer?' });
  let issue = null; const builds = []; h.avisA = async (d, b) => { builds.push(b); return issue; }; h.avisRu = async t => t.map(x => 'ru:' + x);
  meta.tg_day = JSON.stringify({ day: '2027-01-12', tries: 1, stats: 1, trends: 1 });
  set('2027-01-12T04:35:00Z'); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0); // газета не готова
  issue = { items: [item('verden'), item('sladder')] }; await tgCron(env, h); assert.equal(calls.length, 1); assert(calls[0][1].text.includes('<b>foreslår</b> &lt;noe&gt;')); assert.equal(rows().length, 2); assert.deepEqual(builds, [true, true]);
  calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0);
  await press('nw:2027-01-12:0'); assert.equal(st().v['å foreslå'].tr, 'предлагать'); assert.equal(st().d.x, 5); await press('nw:2027-01-12:0'); assert(calls[0][1].text.includes('Уже'));
  await press('nt:2027-01-12'); assert(calls[1][1].text.includes('ru:Tverden') && !calls[1][1].text.includes('[['));
  await press('nw:2027-01-01:0'); assert.equal(calls.length, 1); await press('nw:2027-01-12:0', 8); assert.equal(calls.length, 0); // чужой
  // слова: верно — ступень и срок как в учебнике; второй раз не засчитывается; неотвеченное убирается
  meta.tg_words = '[]'; { const s0 = st(); delete s0.v['å foreslå']; db.prepare('UPDATE norsk_progress SET state = ?').run(JSON.stringify(s0)); }
  set('2027-01-12T08:05:00Z'); calls.length = 0; await tgCron(env, h); assert(calls[0][1].text.includes('en bil')); assert.equal(rows().length, 4); assert.equal(new Set(rows().map(r => r[0].text)).size, 4);
  const good = rows().find(r => r[0].text === 'машина')[0].callback_data; assert(Buffer.byteLength(good) <= 64);
  calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0);
  await press(good); assert.equal(st().v.bil.l, 2); assert.equal(st().v.bil.due, D + 2); await press(good); assert.equal(st().v.bil.l, 2);
  set('2027-01-12T09:05:00Z'); calls.length = 0; await tgCron(env, h); assert.equal(calls.length, 0); // 11:05 — слот прошёл, долгов нет
  set('2027-01-12T12:05:00Z'); await tgCron(env, h); assert(calls[0][1].text.includes('Новое слово')); const old = JSON.parse(meta.tg_words).at(-1);
  await msg('/ord'); assert(calls.some(c => c[0] === 'deleteMessage' && c[1].message_id === old.m)); const w = JSON.parse(meta.tg_words).at(-1); await press(`w:${w.id}:${(w.n + 1) % 4}`); assert.equal(st().v[w.k].l, 0); assert.equal(st().v[w.k].due, D);
  // сто слов подряд: четыре разных ответа, верный один
  for (let i = 0; i < 100; i++) { set(new Date(Date.parse('2027-01-12T12:10:00Z') + i * 1000).toISOString()); await msg('/ord'); const x = JSON.parse(meta.tg_words).at(-1), r = rows().map(y => y[0]); assert.equal(new Set(r.map(y => y.text.toLowerCase())).size, 4); assert([x.w, x.tr].includes(r[x.n].text), x.k); await press(r[x.n].callback_data); }
  // вопрос и проверка
  set('2027-01-12T18:05:00Z'); calls.length = 0; await tgCron(env, h); assert(calls[0][1].text.startsWith('💬')); const asked2 = JSON.parse(meta.tg_q).q;
  const P = []; h.quick = async (p, s, ok) => { P.push(p); const o = { fixed: 'Jeg spiste fisk.', notes: [{ was: 'spise', now: 'spiste', why: 'прошедшее <время>' }], good: 'Понятно', next: 'Hvilken fisk?' }; assert(ok(o)); return o; };
  await msg('Jeg spise fisk'); assert(P[0].includes(asked2) && calls.at(-1)[1].text.includes('&lt;время&gt;')); assert.equal(JSON.parse(meta.tg_q).q, 'Hvilken fisk?');
  await msg('Jeg spiste fisk'); assert(calls.at(-1)[1].text.includes('Всё верно')); h.quick = async () => null; await msg('Hei du'); assert(calls.at(-1)[1].text.includes('чуть позже'));
  await msg('привет'); assert(calls[0][1].text.includes('/prat')); const nP = P.length; h.quick = async () => { P.push(1); return null; }; for (let i = 0; i < 40; i++) await msg('Hei igjen'); assert(P.length - nP <= 30);
  // Telegram повторил то же сообщение — отвечаем один раз
  const same = { update_id: ++upd.n, message: { chat: { id: 7, type: 'private' }, text: '/prat' } }; calls.length = 0; await call('/api/tg/hook', same, sec); await call('/api/tg/hook', same, sec); assert.equal(calls.length, 1);
  calls.length = 0; await call('/api/tg/hook', { ...same, update_id: 1 }, sec); assert.equal(calls.length, 1); // после недели тишины Telegram начинает номера заново
  assert.equal(errs.length, 0, errs.join());
  Date.now = real; fs.rmSync(TMP, { recursive: true }); console.log('OK');
})().catch(e => { console.error('ОШИБКА', e); process.exit(1); });
