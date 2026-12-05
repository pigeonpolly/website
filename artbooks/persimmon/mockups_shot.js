const { chromium } = require('playwright');
(async () => {
  const dir = '/tmp/claude-0/s/125358087111/mock/';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1720, height: 900 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + dir + 'mock.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  const n = await p.$$eval('.spread', e => e.length);
  for (let i = 1; i <= n; i++) {
    const el = await p.$('#s' + i);
    await el.screenshot({ path: dir + 's' + i + '.png' });
  }
  await b.close();
  console.log('ok', n);
})();
