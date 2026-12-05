const { chromium } = require('playwright');
(async () => {
  const dir = '/tmp/claude-0/s/125358087111/mock3/';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1720, height: 900 }, deviceScaleFactor: 1.25 });
  await p.goto('file://' + dir + 'book.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1500);
  const n = await p.$$eval('.spread', e => e.length);
  for (let i = 1; i <= n; i++) await (await p.$('#s' + i)).screenshot({ path: dir + 'pdf/p' + String(i).padStart(3,'0') + '.jpg', type: 'jpeg', quality: 80 });
  await b.close(); console.log('ok', n);
})();
