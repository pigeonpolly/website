/* Автопрогон: проходит всю улицу, иногда ошибаясь. node norsk-post/tools/play.js [папка для снимков] [доля ошибок] */
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.dirname(__dirname), out = process.argv[2] === '-' ? '' : process.argv[2], from = +(process.env.FROM || 0), runs = +(process.env.RUNS || 8), err = +(process.argv[3] ?? .2);
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(root, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, {'content-type': {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png'}[path.extname(f)] || 'text/plain'}); r.end(b || ''); }); }).listen(0);
  const br = await chromium.launch(), p = await br.newPage({viewport:{width:390, height:780}, deviceScaleFactor:out ? 2 : 1}); const bad = [], seen = {};
  p.on('pageerror', e => bad.push(e.message)); p.on('console', m => m.type() === 'error' && !/fonts|ERR_/.test(m.text()) && bad.push(m.text()));
  await p.goto('http://localhost:' + srv.address().port); await p.waitForTimeout(400);
  const shot = async n => { if (out) { await p.waitForTimeout(280); await p.screenshot({path:`${out}/${n}.png`}); } };
  if (from) { await p.evaluate(n => { localStorage['pp-post-v1'] = JSON.stringify({done:n, runs:n, days:[], stamps:[], weak:['pres', '#7.3'], seen:{}, n:{}, at:1, name:'Polly'}); }, from); await p.reload(); }
  await shot('home');
  const st = () => p.evaluate(() => { const s = JSON.parse(localStorage['pp-post-v1']), C = s.cur; if (!C || C.i >= C.q.length) return {s, t:null}; const r = C.q[C.i]; let t = r[0] === 't' ? TW[r[1]][r[2]] : BAGS[r[0]].tasks[r[1]]; if (t.say && C.mute) t = t.alt; return {s, t, gull:C.gull}; });
  if (process.argv[4] === 'cake') { await p.setViewportSize({width:1440, height:900}); await p.reload(); await p.click('#ck1'); let k = 0; for (; k < 40 && !/тикает/.test(await p.textContent('#ht')); k++) { await p.mouse.click(700, 500); await p.waitForTimeout(700); } await p.waitForTimeout(3000); await shot('pc-cake'); await p.mouse.move(5, 40); await p.mouse.down(); for (let y = 40, i = 1; y < 900 && await p.$('#sm'); y += 90, i++) await p.mouse.move(i % 2 ? 1435 : 5, y, {steps:20}); await p.mouse.up(); await p.waitForTimeout(800); console.log('тапов', k, 'вытерто', !(await p.$('#sm')), bad); await shot('pc-dip'); await p.click('#dipok'); await shot('pc-home'); await p.click('#go'); await p.click('#n'); await shot('pc-task'); await br.close(); srv.close(); return; }
  const c = q => p.click(q, {timeout:2500}), val = v => `#b .o[data-v="${v}"]`;
  let n = 0, gulls = 0, wrongs = 0;
  for (let run = 0; run < runs; run++) {
    await c('#go');
    for (let k = 0; k < 60; k++) {
      const {t, gull} = await st(); if (!t) break; n++;
      if (gull.length) gulls++;
      const w = Math.random() < err && !['word','name','sort','pairs','free'].includes(t.k); if (w) wrongs++;
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) bad.push('шире экрана: ' + t.k);
      if (!seen[t.k]) { seen[t.k] = 1; await shot(t.k); }
      if (t.say && Math.random() < .3) { await c('#mute'); continue; }
      if (['pick','odd','pic','gap','lpick'].includes(t.k)) await c(val(t.o[w ? 1 : 0]));
      else if (t.k === 'who') await c(val(t.o[w ? 1 : 0][0]));
      else if (t.k === 'tf') await c(`#b .o[data-v="${+(w ? !t.ok : t.ok)}"]`);
      else if (t.k === 'fix') await c(`#b .o[data-i="${w ? 0 : t.bad}"]`);
      else if (t.k === 'free') { await p.fill('#fr', 'jeg er glad i dag'); await c('#ck'); }
      else if (t.k === 'ltext') { for (const q of t.qs) await c(val(q.o[w ? 1 : 0])); }
      else if (t.k === 'type' || t.k === 'ltype') { await p.fill('#ty', w ? 'hei du' : t.a[0].toLowerCase()); await c('#ck'); }
      else if (t.k === 'name') await p.fill('#nm', 'Polly');
      else if (t.k === 'build' || t.k === 'lbuild') { const ws = t.a.split(' ').filter(x => !/^[?.,!]$/.test(x)); for (const x of w ? ws.slice().reverse() : ws) await p.evaluate(x => [...document.querySelectorAll('#tl .o:not(.off)')].find(b => b.textContent.toLowerCase() === x.toLowerCase()).click(), x); await c('#ck'); }
      else if (t.k === 'pairs') for (const x of t.p) { await c(`.o[data-s="0"][data-k="${x[0]}"]`); await c(`.o[data-s="1"][data-k="${x[0]}"]`); }
      else if (t.k === 'sort') for (let i = 0; i < t.it.length; i++) { const x = await p.textContent('.parcel'); await c(`.bin[data-v="${t.it.find(y => y[0] === x)[1]}"]`); }
      else if (t.k === 'order') for (const x of w ? t.o.slice().reverse() : t.o) await p.evaluate(x => [...document.querySelectorAll('#b .opts .o')].find(b => b.textContent === x.replace(/'/g, '’')).click(), x);
      else if (t.k === 'text') { for (let i = 1; i < t.p.length; i++) await c('#n'); for (const q of t.qs) await c(val(q.o[w ? 1 : 0])); }
      else if (t.k === 'chat') for (const m of t.m) if (!Array.isArray(m)) await c(`#a .o[data-v="${m.o[w ? 1 : 0]}"]`);
      if (w && await p.$('#e')) { await c('#e'); if (!seen['w' + t.k]) { seen['w' + t.k] = 1; await shot('w-' + t.k); } }
      await c('#n');
    }
    await shot('end' + run); await c('#n'); if (await p.$('#cx')) { seen.tort = 1; await c('#cx'); }
  }
  if (from) { const {s} = await st(); console.log({с:from, заданий:n, пройдено:s.done, уровень:s.n.level, виды:Object.keys(seen).join(' '), сбои:[...new Set(bad)]}); await br.close(); return srv.close(); }
  await p.evaluate(() => scrollTo(0, 0)); await shot('home2'); if (out) { await p.screenshot({path:out + '/homefull.png', fullPage:true}); await c('#alb'); await c('.mb[data-id="fix10"]'); await shot('album'); await c('#b'); }
  await c('#ck1'); await p.waitForTimeout(300); await shot('cake1');
  for (let i = 0; i < 25 && !/тикает/.test(await p.textContent('#ht')); i++) { await p.mouse.click(195, 400); await p.waitForTimeout(110); if (i === 9) await shot('cake2'); }
  await p.waitForTimeout(3200); await shot('cake3');
  await p.mouse.move(10, 60); await p.mouse.down(); for (let y = 60; y < 780 && await p.$('#sm'); y += 40) { await p.mouse.move((y - 60) / 40 % 2 ? 380 : 10, y, {steps:14}); if (y === 340) await shot('cake4'); }
  await p.mouse.up(); await p.waitForTimeout(900); if (await p.$('#sm')) bad.push('крем не вытерся'); await shot('cake5'); await c('#dipok');
  const {s} = await st(); console.log({заданий:n, ошибок:wrongs, возвратыЧайки:gulls, пройдено:s.done, марки:s.stamps, виды:Object.keys(seen).filter(x => x[0] !== 'w' || x === 'word' || x === 'who').length, сбои:[...new Set(bad)]});
  await br.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
