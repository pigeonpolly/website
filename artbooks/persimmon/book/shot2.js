const { chromium } = require('playwright');
(async () => {
  const dir = '/tmp/claude-0/s/125358087111/mock3/', out = process.argv[2], ids = process.argv[3].split(',').map(Number);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1720, height: 900 }, deviceScaleFactor: 2 });
  await p.goto('file://' + dir + 'book.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  for (const i of ids) { const e = await p.$('#s' + i); await e.screenshot({ path: out + '/s' + i + '.png' }); }
  await b.close();
})();
