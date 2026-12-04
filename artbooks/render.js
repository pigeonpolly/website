// node artbooks/render.js <file.html> <out.pdf> [--png first,last]
// Prints an HTML book (CSS @page sizes) to PDF with Chromium; fonts are embedded.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(src), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await b.close();
  console.log('ok', out);
})();
