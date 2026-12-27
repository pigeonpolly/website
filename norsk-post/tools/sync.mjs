/* Прогресс в профиле: два устройства одной птички через настоящий worker/norsk.js. node norsk-post/tools/sync.mjs */
import http from 'http'; import fs from 'fs'; import { createRequire } from 'module'; import { norskApi } from '../../worker/norsk.js';
const { chromium } = createRequire('/')('playwright'), rows = {}; let down = false;
const env = { DB: { prepare: q => ({ bind: (...a) => ({ first: async () => /norsk_post/.test(q) ? rows[a[0]] : null, run: async () => { rows[a[0]] = { state: a[1] }; } }) }) } };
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
console.log('картинки целы:', await b.evaluate(() => [...document.images].every(i => i.naturalWidth))); await br.close(); srv.close();
