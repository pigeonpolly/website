const { chromium } = require('playwright');
(async () => {
  const dir = '/tmp/claude-0/s/125358087111/mock3/';
  const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1720, height: 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + dir + 'book.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1500);
  const rep = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.spread[data-new="1"]').forEach(s => {
      const sb = s.getBoundingClientRect();
      const R = e => { const r = e.getBoundingClientRect(); return { l: r.left - sb.left, t: r.top - sb.top, r: r.right - sb.left, b: r.bottom - sb.top }; };
      const imgs = [...s.querySelectorAll('.art,.photo')].map(R);
      const txts = [...s.querySelectorAll('.story,.hand,.serif,.small')].filter(e => !e.closest('.photo')).map(e => [e, R(e)]);
      for (const [e, t] of txts) {
        if (t.r > 1632 || t.b > 790 || t.l < 0) out.push(s.id + ' OUT ' + e.textContent.slice(0, 40) + JSON.stringify(t));
        if (t.l < 856 && t.r > 776) out.push(s.id + ' GUTTER ' + e.textContent.slice(0, 40));
        for (const i of imgs) {
          const ox = Math.min(t.r, i.r) - Math.max(t.l, i.l), oy = Math.min(t.b, i.b) - Math.max(t.t, i.t);
          if (ox > 4 && oy > 4) out.push(s.id + ' OVER ' + e.textContent.slice(0, 30) + ' T' + [t.l,t.t,t.r,t.b].map(Math.round) + ' I' + [i.l,i.t,i.r,i.b].map(Math.round));
        }
      }
    });
    return out;
  });
  console.log(rep.join('\n'));
  const n = await p.$$eval('.spread', e => e.length);
  for (let i = 1; i <= n; i++) {
    if (only && !only.includes(i)) continue;
    await (await p.$('#s' + i)).screenshot({ path: dir + 's' + i + '.png' });
  }
  await b.close();
  console.log('ok', n);
})();
