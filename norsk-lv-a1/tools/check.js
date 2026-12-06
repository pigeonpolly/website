// Pārbaude: node tools/check.js [dist/norsk-a1-lv.html] [ekrānuzņēmumu mape]
// 1) datu formāts; 2) pārlūkā: nav JS kļūdu, katrā nodarbībā pareizās atbildes = 100 %, nepareizās ≠ 100 %, saglabājas pēc pārlādes; 3) 390 px bez horizontālā skrola.
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const file = path.resolve(process.argv[2] || path.join(__dirname, '..', 'dist', 'norsk-a1-lv.html'));
const shots = process.argv[3];
let fails = 0; const fail = m => { fails++; console.log('✗ ' + m); };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errs.push(m.text()); });
  await p.route(/fonts\.(googleapis|gstatic)|ytimg|youtube/, r => r.abort());
  await p.goto('file://' + file);
  const info = await p.evaluate(() => {
    const N = window.__NOLV, bad = [];
    N.LESSONS.forEach(L => {
      if (!L.t || !L.no || !L.th) bad.push(L.n + ': nav t/no/th');
      N.exList(L).forEach(([k, e]) => {
        const it = N.itemsOf(e);
        if (!it.length) bad.push(`${L.n}/${k}: tukšs`);
        it.forEach((x, i) => {
          const w = `${L.n}/${k}#${i + 1}`;
          if (e.type === 'choice' && !(x.o && x.o[x.a] != null)) bad.push(w + ': a ārpus o');
          if (e.type === 'choice' && new Set(x.o).size !== x.o.length) bad.push(w + ': atkārtoti varianti');
          if (e.type === 'tf' && typeof x.a !== 'boolean') bad.push(w + ': tf a');
          if (e.type === 'sort' && !(e.cats[x.a] != null)) bad.push(w + ': sort a');
          if (e.type === 'gap' && (!x.a || !String([].concat(x.a)[0]).trim())) bad.push(w + ': gap a');
          if (e.type === 'gap' && (x.q.match(/___/g) || []).length > 1) bad.push(w + ': vairāki ___');
          if (e.type === 'order' && x.w.split(' ').length < 2) bad.push(w + ': order īss');
        });
        if (e.type === 'match' && new Set(e.pairs.map(p => p[1])).size !== e.pairs.length) bad.push(`${L.n}/${k}: match dublikāti`);
      });
    });
    return { n: N.LESSONS.map(L => L.n), bad };
  });
  info.bad.forEach(fail);
  for (const n of info.n) {
    await p.goto('file://' + file + '#/l/' + n); await p.waitForSelector('section.ex');
    const keys = await p.$$eval('section.ex', s => s.filter(x => x.dataset.type !== 'free').map(x => x.dataset.key));
    // vispirms nepareizi (tukšs) → < 100
    for (const k of keys) {
      await p.click(`section.ex[data-key="${k}"] [data-act="check"]`);
      const sc = await p.textContent(`section.ex[data-key="${k}"] .score`);
      if (/100 %/.test(sc)) fail(`${n}/${k}: tukšas atbildes = 100 %`);
      await p.click(`section.ex[data-key="${k}"] [data-act="reset"]`);
    }
    // pareizās atbildes
    for (const k of keys) {
      await p.evaluate(({ n, k }) => {
        const N = window.__NOLV, L = N.LESSONS.find(x => x.n === n), e = N.exList(L).find(x => x[0] === k)[1];
        const sec = document.querySelector(`section.ex[data-key="${k}"]`);
        N.itemsOf(e).forEach((it, i) => {
          const li = sec.querySelector(`li[data-i="${i}"]`);
          if (e.type === 'gap') li.querySelector('input').value = [].concat(it.a)[0];
          else if (e.type === 'match') { li.querySelector('.cn-a').click(); [...sec.querySelectorAll('.cn-b')].find(b => b.dataset.v === it.a).click(); }
          else if (e.type === 'sort') { sec.querySelector(`.bk-c[data-i="${i}"]`).click(); sec.querySelector(`.bk-col[data-c="${it.a}"]`).click(); }
          else if (e.type === 'steps') { it.steps.forEach((x, k) => li.querySelector('[data-pool] .chip[data-k="' + k + '"]').click()); }
          else if (e.type === 'order') { const words = it.w.split(' '); const used = new Set(); words.forEach(w => { const c = [...li.querySelectorAll('[data-pool] .chip')].find(b => b.textContent === w && !used.has(b)); used.add(c); c.click(); }); }
          else { const v = String(it.a); [...li.querySelectorAll('.opt')].find(b => b.dataset.v === v).click(); }
        });
      }, { n, k });
      await p.click(`section.ex[data-key="${k}"] [data-act="check"]`);
      const sc = await p.textContent(`section.ex[data-key="${k}"] .score`);
      if (!/ 100 %/.test(sc)) fail(`${n}/${k}: pareizās atbildes → ${sc}`);
    }
    await p.reload(); await p.waitForSelector('section.ex');
    const pct = await p.textContent('.lhead .pct');
    if (pct.trim() !== '100 %') fail(`${n}: pēc pārlādes ${pct}`);
  }

  // eksāmens
  p.on('dialog', d => d.accept());
  const ei = await p.evaluate(() => { const E = window.__NOLV.EXAM, bad = []; if (!E) return { bad: ['nav EXAM'] };
    if (E.items.length !== 50) bad.push('eksāmenā ' + E.items.length + ' uzdevumi, vajag 50');
    E.items.forEach((x, i) => { if (!['choice', 'gap', 'order', 'tf'].includes(x.type)) bad.push(`eksāmens #${i + 1}: tips ${x.type} nav automātisks`);
      if (x.type === 'choice' && x.o[x.a] == null) bad.push(`eksāmens #${i + 1}: a`); });
    for (let n = 1; n <= 23; n++) if (!E.items.some(x => x.n === n)) bad.push('eksāmenā nav tēmas ' + n);
    if (E.items.some(x => x.p != null)) { E.parts.forEach((pt, k) => { if (!E.items.some(x => x.p === k)) bad.push('eksāmenā tukša daļa ' + pt.t); }); }
    const A = window.AUD || {}; if (Object.keys(A).length) E.items.filter(x => x.au).forEach(x => { if (!A[x.au]) bad.push('eksāmenam nav ieraksta: ' + x.au); });
    return { bad }; });
  ei.bad.forEach(fail);
  await p.goto('file://' + file + '#/eksamens'); await p.waitForSelector('[data-act="exam-start"]');
  if (await p.$('section.exam')) fail('eksāmens: jautājumi redzami pirms «Sākt»');
  if (await p.$('#exam-clock')) fail('eksāmens: taimeris pirms «Sākt»');
  await p.click('[data-act="exam-start"]'); await p.click('[data-act="exam-go"]'); await p.waitForSelector('section.exam');
  if (!(await p.$('#exam-clock'))) fail('eksāmens: pēc «Jā, sākt» nav taimera');
  await p.click('[data-act="exam-submit"]'); await p.waitForSelector('#exam-res');
  if (!/vēl nav nokārtots/.test(await p.textContent('#exam-res'))) fail('eksāmens: tukšs iesniegums nav «nenokārtots»');
  await p.click('[data-act="exam-retry"]'); await p.click('[data-act="exam-start"]'); await p.click('[data-act="exam-go"]'); await p.waitForSelector('[data-act="exam-submit"]');
  await p.evaluate(() => { const E = window.__NOLV.EXAM, root = document.querySelector('section.exam');
    E.items.forEach((it, i) => { const li = root.querySelector(`li[data-i="${i}"]`);
      if (it.type === 'gap') li.querySelector('input').value = [].concat(it.a)[0];
      else if (it.type === 'order') { const used = new Set(); it.w.split(' ').forEach(w => { const c = [...li.querySelectorAll('[data-pool] .chip')].find(b => b.textContent === w && !used.has(b)); used.add(c); c.click(); }); }
      else [...li.querySelectorAll('.opt')].find(b => b.dataset.v === String(it.a)).click(); }); });
  await p.click('[data-act="exam-submit"]'); await p.waitForSelector('#exam-res');
  const er = await p.textContent('#exam-res');
  if (!/100 %/.test(er) || !/nokārtots/.test(er) || /vēl nav/.test(er)) fail('eksāmens: pareizās atbildes → ' + er.trim().slice(0, 60));
  await p.reload(); await p.waitForSelector('#exam-res');
  if (!/100 %/.test(await p.textContent('#exam-res'))) fail('eksāmens: rezultāts nesaglabājas');
  // telefons
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.route(/fonts\.(googleapis|gstatic)|ytimg|youtube/, r => r.abort());
  for (const h of ['#/', '#/izruna', '#/vardnica', '#/eksamens'].concat(info.n.map(n => '#/l/' + n))) {
    await m.goto('file://' + file + h); await m.waitForTimeout(150);
    const w = await m.evaluate(() => document.documentElement.scrollWidth);
    if (w > 390) fail(`390 px: ${h} platums ${w}`);
  }
  if (shots) {
    fs.mkdirSync(shots, { recursive: true });
    for (const [h, name] of [['#/eksamens', 'exam'], ['#/', 'home'], ['#/l/' + info.n[info.n.length - 1], 'lesson']]) {
      await m.goto('file://' + file + h); await m.waitForTimeout(200); await m.screenshot({ path: path.join(shots, `m-${name}.png`), fullPage: false });
      await p.goto('file://' + file + h); await p.waitForTimeout(200); await p.screenshot({ path: path.join(shots, `d-${name}.png`), fullPage: false });
    }
  }
  errs.forEach(e => fail('JS: ' + e));
  console.log(`nodarbības: ${info.n.join(', ')} · kļūdas: ${fails}`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
