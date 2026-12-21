// Карточки палитр 1080×1350 (Instagram 4:5) для склада постов «Путь Полли» — стиль pins12 (арт сверху уходит в тёмный, 6 цветов с HEX).
// node tools/path_sklad_cards.js [ключ палитры…] → site/images/sklad/pal-<ключ>.jpg. Цвета и названия — site/assets/palettes.json.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const PAL = (j => Array.isArray(j) ? j : j.palettes)(JSON.parse(fs.readFileSync(path.join(ROOT, 'site/assets/palettes.json'), 'utf8')));
const OUT = path.join(ROOT, 'site/images/sklad');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const KEYS = { // ключ → позиция арта
  'studio-cat_lights': '40% 50%', 'studio-impasto_flowers': '50% 50%', 'studio-blocks': '50% 45%',
  '2022-pigeon-polly-summer-lover': '50% 50%',
};
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#2A1B1E;color:#F6ECDF;font-family:Karla,sans-serif;position:relative}
.ptop{position:absolute;left:0;right:0;top:0;height:700px}
.ptop img{width:100%;height:100%;object-fit:cover;display:block}
.ptop:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(42,27,30,0) 50%,rgba(42,27,30,.75) 80%,#2A1B1E)}
.pl{position:absolute;left:72px;right:72px;top:600px}
.ptag{font:700 26px Karla;letter-spacing:.24em;color:#E0A13A}
h1{font:600 78px/1.02 Fraunces;letter-spacing:-.03em;margin-top:12px}
h1.s{font-size:66px}
.sw{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 24px;margin-top:38px}
.sw .c div{height:112px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.sw b{display:block;font:700 26px Karla;margin-top:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sw span{display:block;font:500 21px Karla;color:#BFAEA6;letter-spacing:.06em;margin-top:6px}
.foot{position:absolute;left:72px;right:72px;bottom:46px;display:flex;align-items:baseline}
.foot i{font:italic 400 30px Fraunces;color:#BFAEA6}
.foot b{margin-left:auto;font:700 30px Karla}
`;

(async () => {
  const want = process.argv.slice(2);
  const keys = want.length ? want : Object.keys(KEYS);
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const k of keys) {
    const p = PAL.find(x => x.key === k); if (!p) throw new Error('нет палитры ' + k);
    const art = 'file://' + path.join(ROOT, 'site', p.img);
    const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&display=swap"><style>${CSS}</style></head><body>
<div class="ptop"><img src="${art}" style="object-position:${KEYS[k] || '50% 50%'}"></div>
<div class="pl"><div class="ptag">COLOR PALETTE</div><h1 class="${p.title.en.length > 18 ? 's' : ''}">${esc(p.title.en)}</h1>
<div class="sw">${p.colors.map(c => `<div class="c"><div style="background:${c.hex}"></div><b>${esc(c.en)}</b><span>${c.hex}</span></div>`).join('')}</div></div>
<div class="foot"><i>art by Pigeon Polly</i><b>pigeonpolly.com</b></div></body></html>`;
    const f = path.join(OUT, '_card.html'); fs.writeFileSync(f, html);
    await page.goto('file://' + f, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const bot = await page.evaluate(() => document.querySelector('.sw').getBoundingClientRect().bottom);
    if (bot > 1270) console.log('⚠', k, 'цвета заходят на подвал', Math.round(bot));
    await page.screenshot({ path: path.join(OUT, `pal-${k}.jpg`), type: 'jpeg', quality: 88 });
    console.log('pal', k, p.title.en);
  }
  fs.unlinkSync(path.join(OUT, '_card.html'));
  await b.close();
})();
