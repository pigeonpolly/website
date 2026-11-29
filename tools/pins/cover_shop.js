// Шапки профилей под новую стратегию (Алина 29.11.2026: фокус — репродукции её картин для печати, + бесплатные уроки и палитры; без календаря и без «weekly letter» — Алина 29.11).
// Стиль — как tools/pins/cover.js (зима v2), три размера:
//   pinterest 1920×1080 (16:9; важное — по центру высоты, правый верх свободен — там кнопки),
//   facebook 1640×624 (на телефоне видна середина x 265–1375; на компьютере низ слева закрывает фото профиля),
//   kofi 1500×500 (важное — в середине ~1100 px).
// node tools/pins/cover_shop.js → site/images/social/cover-shop-{pinterest,facebook,kofi}.jpg
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const U = p => 'file://' + path.join(ROOT, 'site/images', p);
const C = { bg: '#EEF1F3', sheet: '#F8FAFB', ink: '#1C2430', mut: '#5D6670', line: '#D3DAE0', acc: '#9E1B22' };
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;1,9..144,400&family=Karla:wght@400;700&family=Caveat:wght@700&display=swap">';
const line = (w, sw) => `<svg width="${w}" height="${sw * 6}" viewBox="0 0 420 40" preserveAspectRatio="none"><path d="M6 30 C120 8 280 6 412 22" stroke="${C.acc}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;

// s — масштаб текста, x/y — левый верх текстового блока, art — рамки картин
const L = {
  pinterest: { W: 1920, H: 1080, s: 1, x: 150, y: 170, sub: 760,
    arts: [{ src: 'v2/hero-winter.jpg', x: 1010, y: 200, w: 700, h: 560, r: 2, pos: 'center 40%' }, { src: 'v2/hero-autumn.jpg', x: 1560, y: 470, w: 250, h: 330, r: -4, pos: '22% center' }],
    badge: { x: 930, y: 700, w: 180 }, cap: { x: 1180, y: 830, t: 'every window painted by hand' } },
  facebook: { W: 1640, H: 624, s: .62, ss: 1.3, x: 300, y: 50, sub: 540,
    arts: [{ src: 'v2/hero-winter.jpg', x: 900, y: 70, w: 430, h: 340, r: 2, pos: 'center 40%' }, { src: 'v2/hero-autumn.jpg', x: 1250, y: 250, w: 170, h: 225, r: -4, pos: '22% center' }],
    badge: { x: 840, y: 400, w: 120 }, cap: { x: 990, y: 470, t: 'painted by hand' } },
  kofi: { W: 1500, H: 500, s: .5, ss: 1.4, x: 250, y: 44, sub: 500,
    arts: [{ src: 'v2/hero-winter.jpg', x: 820, y: 60, w: 360, h: 290, r: 2, pos: 'center 40%' }, { src: 'v2/hero-autumn.jpg', x: 1110, y: 200, w: 150, h: 200, r: -4, pos: '22% center' }],
    badge: { x: 770, y: 330, w: 100 }, cap: { x: 900, y: 400, t: 'painted by hand' } },
};

const page = (k) => { const o = L[k], s = o.s, px = v => Math.round(v * s) + 'px';
  return `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${o.W}px;height:${o.H}px;overflow:hidden}
body{background:${C.bg};color:${C.ink};font-family:Karla,sans-serif;position:relative}
body:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 72% 50%,rgba(120,160,200,.22),transparent 55%)}
.tx{position:absolute;left:${o.x}px;top:${o.y}px}
.ed{font:700 ${px(44)} Caveat;color:${C.acc};transform:rotate(-2deg);margin-bottom:${px(26)}}
.pill{display:inline-block;position:relative;border:2px solid ${C.line};background:${C.sheet};border-radius:40px;padding:${px(14)} ${px(30)} ${px(14)} ${px(54)};font:700 ${px(21)} Karla;letter-spacing:.24em;color:${C.mut}}
.pill:before{content:"";position:absolute;left:${px(28)};top:50%;width:${px(10)};height:${px(10)};margin-top:-${px(5)};border-radius:50%;background:${C.acc}}
h1{font:400 ${px(136)}/.98 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.035em;margin:${px(30)} 0 ${px(40)}}
h1 em{color:${C.acc};position:relative;font-style:italic}
h1 em svg{position:absolute;left:-4px;bottom:-${px(10)};width:100%}
.sub{width:${o.sub}px;font:400 ${px(32 * (o.ss || 1))}/1.4 Karla;color:${C.mut}}
.btn{display:inline-block;margin-top:${px(34)};background:${C.acc};color:#fff;border-radius:50px;padding:${px(20)} ${px(42)};font:700 ${px(30)} Karla;box-shadow:0 10px 24px rgba(28,36,48,.28)}
.art{position:absolute;border:${px(14)} solid #fff;box-shadow:0 3px 6px rgba(42,33,28,.12),0 34px 60px rgba(42,33,28,.25);overflow:hidden;background:#fff}
.art img{width:100%;height:100%;object-fit:cover}
.tape{position:absolute;width:${px(160)};height:${px(42)};background:rgba(158,27,34,.28);transform:rotate(-4deg)}
.badge{position:absolute;transform:rotate(-8deg);filter:drop-shadow(0 12px 18px rgba(42,33,28,.28))}
.cap{position:absolute;font:700 ${px(50)} Caveat;color:${C.acc};transform:rotate(-3deg);white-space:nowrap}
</style></head><body>
<div class="tx"><div class="ed">Pigeon Polly Art Lab</div>
<div class="pill">HAND-PAINTED ART PRINTS · INK &amp; WATERCOLOUR</div>
<h1>Paintings for<br><em>your walls${line(10, 1)}</em></h1>
<div class="sub">Reproductions of my paintings to print at home — plus free drawing lessons and colour palettes.</div>
<div class="btn">▶&nbsp; pigeonpolly.com/prints</div></div>
${o.arts.map((a, i) => `<div class="art" style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;transform:rotate(${a.r}deg)"><img src="${U(a.src)}" style="object-position:${a.pos}"></div>${i ? '' : `<div class="tape" style="left:${a.x + a.w / 2 - 80 * s}px;top:${a.y - 20 * s}px"></div>`}`).join('')}
<img class="badge" src="${U('logo/v3/pigeon-polly-color-winter-transparent-4000.png')}" style="left:${o.badge.x}px;top:${o.badge.y}px;width:${o.badge.w}px">
<div class="cap" style="left:${o.cap.x}px;top:${o.cap.y}px">${o.cap.t} ❄</div>
</body></html>`; };

(async () => {
  const only = process.argv.slice(2), b = await chromium.launch(), out = path.join(ROOT, 'site/images/social');
  for (const k of Object.keys(L)) {
    if (only.length && !only.includes(k)) continue;
    const o = L[k], tmp = path.join(out, '_cover.html'); fs.writeFileSync(tmp, page(k));
    const pg = await b.newPage({ viewport: { width: o.W, height: o.H } });
    await pg.goto('file://' + tmp, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, `cover-shop-${k}.jpg`), type: 'jpeg', quality: 90 });
    fs.unlinkSync(tmp); await pg.close();
  }
  await b.close();
})();
