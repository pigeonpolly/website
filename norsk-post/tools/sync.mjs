/* Прогресс в профиле: два устройства одной птички через настоящий worker/norsk.js. node norsk-post/tools/sync.mjs */
import http from 'http'; import fs from 'fs'; import { createRequire } from 'module'; import { norskApi } from '../../worker/norsk.js';
const { chromium } = createRequire('/')('playwright'), rows = {}; let down = false, asked = '';
const real = globalThis.fetch; globalThis.fetch = async (u, o) => /generativelanguage/.test(u) ? (asked = JSON.parse(o.body).contents[0].parts[0].text, new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ fixed: 'Om morgenen drikker jeg kaffe.', praise: 'Утро получилось живым!', notes: ['jeg drikker → drikker jeg: после «om morgenen» сразу глагол.'] }) }] } }] }))) : real(u, o);
const env = { GEMINI_KEY: 'test', DB: { prepare: q => ({ bind: (...a) => ({ first: async () => /norsk_post/.test(q) ? rows[a[0]] : null, run: async () => { if (/json_set/.test(q)) rows[a[1]].state = JSON.stringify({ ...JSON.parse(rows[a[1]].state), ai: JSON.parse(a[0]) }); else rows[a[0]] = { state: a[1] }; } }) }) } };
const h = { json: d => new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json' } }), fail: s => { throw s; }, currentUser: async () => ({ id: 7 }), isAdmin: async () => true, adminIdentity: async () => true };
const srv = http.createServer(async (q, r) => {
  if (/^\/images/.test(q.url)) return fs.readFile(new URL('../../site' + q.url, import.meta.url), (e, b) => { r.writeHead(e ? 404 : 200); r.end(b); });
  if (down && q.url.startsWith('/api')) { r.writeHead(503); return r.end(); }
  let body = ''; for await (const c of q) body += c;
  const x = await norskApi({ method: q.method, json: async () => JSON.parse(body) }, env, new URL('http://x' + q.url), h).catch(s => new Response('', { status: 500 }));
  r.writeHead(x.status, { 'content-type': x.headers.get('content-type') || '' }); r.end(await x.text());
}).listen(0);
const br = await chromium.launch(), url = `http://localhost:${srv.address().port}/norsk/post/`, dev = async () => { const p = await (await br.newContext({ viewport: { width: 390, height: 780 } })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => console.log('ОШИБКА', e.message)); await p.goto(url); await p.waitForSelector('#go'); return p; };
const a = await dev(); await a.click('#go'); await a.click('#n'); await a.waitForTimeout(900);
const b = await dev(); console.log('второе устройство:', await b.textContent('#go'), '|', await b.textContent('.now p'));
await b.click('#go'); down = true; await b.locator('#b .o').first().click(); await b.waitForTimeout(900); await b.click('#n'); await b.waitForTimeout(900); const was = JSON.parse(rows[7].state).cur.i;
down = false; await b.click('#q'); await b.evaluate(() => dispatchEvent(new Event('online'))); await b.waitForTimeout(900); console.log('без сети', was, '→ связь вернулась', JSON.parse(rows[7].state).cur.i);
// своё письмо: разбор от Gemini (подменён), счётчик на сервере, голосовое файлом
const free = await b.evaluate(() => { const i = BAGS.findIndex((x, n) => n > 6 && x.tasks.some(t => t.k === 'free')); return [i, BAGS[i].tasks.findIndex(t => t.k === 'free')]; }), aud = await b.evaluate(() => BAGS.flatMap(x => x.tasks).find(t => t.f).f);
const st = JSON.parse(rows[7].state); rows[7].state = JSON.stringify({ ...st, done: free[0], at: Date.now() + 1e6, cur: { b: free[0], q: [free], i: 0, extra: [], gull: [], miss: 0, right: 0 } });
await b.goto(url); await b.click('#go'); await b.fill('#fr', 'Om morgenen jeg drikker kaffe.'); await b.click('#ck'); await b.waitForSelector('.ai'); if (process.argv[2]) await b.waitForTimeout(700), await b.screenshot({ path: process.argv[2] }); console.log('разбор:', (await b.textContent('.ai')).slice(0, 160), '| в запросе есть текст:', /jeg drikker kaffe/.test(asked)); await b.waitForTimeout(900); await b.click('#n'); await b.waitForTimeout(900);
const now = JSON.parse(rows[7].state); console.log('пройдено', now.done, 'проверок за день', now.ai && now.ai.n, 'голосовое', (await b.request.get(url.replace('/norsk/post/', '/images/norsk-post/audio/' + aud + '.mp3'))).status());
console.log('картинки целы:', await b.evaluate(() => [...document.images].every(i => i.naturalWidth))); await br.close(); srv.close();
