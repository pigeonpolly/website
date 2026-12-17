// Пины №584–588 на первую заметку Substack «I Cried Over a Persimmon» (17.12.2026).
// node tools/pins/sub2612.js → site/images/social/card-0584…0588.jpg (1000×1500)
// Тексты заметки — content/substack/2026-12-i-cried-over-a-persimmon.md
const { chromium } = require('playwright');
const path = require('path');
const R = path.resolve(__dirname, '../..');
const P = n => 'file://' + R + '/artbooks/persimmon/prep/' + n;
const F = n => 'file://' + R + '/artbooks/fonts/' + n;

const css = `
@font-face{font-family:Fraunces;src:url(${F('fraunces.woff2')})}
@font-face{font-family:Fraunces;font-style:italic;src:url(${F('fraunces-italic.woff2')})}
@font-face{font-family:Karla;src:url(${F('karla-latin-400-normal.woff2')})}
@font-face{font-family:Karla;font-weight:700;src:url(${F('karla-latin-700-normal.woff2')})}
@font-face{font-family:Caveat;src:url(${F('caveat-latin-400-normal.woff2')})}
@font-face{font-family:Caveat;font-weight:700;src:url(${F('caveat-latin-700-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:Karla,sans-serif}
.num{position:absolute;left:44px;bottom:34px;font-size:20px;opacity:.55}
.site{position:absolute;right:44px;bottom:32px;font-size:22px;letter-spacing:.04em}
.k{font-family:Caveat;font-weight:700;font-size:44px}
h1{font-family:Fraunces;font-weight:600;letter-spacing:-.01em;line-height:1.02}
h1 em{font-style:italic;font-weight:400}
.cta{display:inline-block;border-radius:999px;padding:14px 28px;font-weight:700;font-size:26px}
`;

const PAL = [['#F3971E','Persimmon'],['#EF591D','Ripe Persimmon'],['#22A9C5','Pool Blue'],
  ['#63BBCB','Sky Wash'],['#A47842','Dry Leaf'],['#64503B','Ink Brown']];

const pins = {
// 584 — та самая хурма 2020
584: `<body style="background:#EEE9E1;color:#2A1B1E">
<img src="${P('persimmon_2020.jpg')}" style="position:absolute;left:0;top:0;width:1000px;height:1060px;object-fit:cover;object-position:55% 50%">
<div style="position:absolute;left:0;top:0;width:1000px;height:1060px;background:linear-gradient(180deg,rgba(238,233,225,.0) 70%,#EEE9E1 100%)"></div>
<div class="k" style="position:absolute;left:60px;top:1090px;color:#7a6a5c;transform:rotate(-2deg);font-size:38px">May 2020 · watercolour</div>
<div style="position:absolute;left:60px;top:1150px;width:880px">
 <h1 style="font-size:84px">I cried over<br>this <em style="color:#C9572C">persimmon.</em></h1>
 <p style="font-size:28px;margin-top:16px;color:#5a4a44;line-height:1.35">And then it became my favourite medium.<br>The whole story is in my notes.</p>
</div>
<div class="num">584</div><div class="site">pigeonpolly · Substack</div></body>`,

// 585 — 2020 и 2025
585: `<body style="background:#2A1B1E;color:#F5EEE2">
<div style="position:absolute;left:60px;top:60px;width:880px">
 <div class="k" style="color:#F3971E">same fruit, five years apart</div>
 <h1 style="font-size:78px;margin-top:6px">2020: tears.<br><em style="color:#63BBCB">2025: no tears.</em></h1>
</div>
<img src="${P('persimmon_2020.jpg')}" style="position:absolute;left:60px;top:330px;width:880px;height:500px;object-fit:cover;object-position:55% 55%;border-radius:14px">
<div class="k" style="position:absolute;left:84px;top:770px;color:#2A1B1E;background:#F5EEE2;padding:0 16px;border-radius:8px;font-size:38px">2020</div>
<img src="${P('cover_top.jpg')}" style="position:absolute;left:60px;top:850px;width:880px;height:480px;object-fit:cover;object-position:0% 50%;border-radius:14px">
<div class="k" style="position:absolute;left:84px;top:1270px;color:#2A1B1E;background:#F5EEE2;padding:0 16px;border-radius:8px;font-size:38px">2025</div>
<div style="position:absolute;left:60px;top:1372px;font-size:26px;color:#d9cbbd">What happened in between →</div>
<div class="num" style="bottom:28px;left:auto;right:44px">585</div></body>`,

// 586 — цитата
586: `<body style="background:#22A9C5">
<img src="${P('cover_left.jpg')}" style="position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover;object-position:50% 50%">
<div style="position:absolute;left:70px;right:70px;top:380px;background:#F5EEE2;border-radius:10px;padding:64px 60px;box-shadow:0 30px 60px rgba(0,0,0,.35);transform:rotate(-1.5deg)">
 <div style="position:absolute;left:50%;top:-22px;width:170px;height:46px;margin-left:-85px;background:rgba(240,225,190,.85);transform:rotate(3deg)"></div>
 <h1 style="font-size:64px;color:#2A1B1E;line-height:1.12">“Every watercolour ended with me, a wet page and the words <em style="color:#C9572C">never again.</em>”</h1>
 <p style="font-size:28px;margin-top:30px;color:#5a4a44">Five years later it’s the only thing I paint with.</p>
 <p class="k" style="margin-top:26px;color:#2A1B1E;font-size:40px">— Alina, Pigeon Polly</p>
</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(0deg,rgba(0,0,0,.45),transparent)"></div>
<div class="num" style="color:#fff">586</div><div class="site" style="color:#fff">read the story on my Substack</div></body>`,

// 587 — палитра в любимом стиле (pins12): арт уходит в тёмный фон, 3×2 плашки
587: `<body style="background:#2A1B1E;color:#F5EEE2">
<img src="${P('cover_top.jpg')}" style="position:absolute;left:0;top:0;width:1000px;height:800px;object-fit:cover;object-position:0% 50%">
<div style="position:absolute;left:0;top:0;width:1000px;height:800px;background:linear-gradient(180deg,rgba(42,27,30,0) 55%,#2A1B1E 100%)"></div>
<div style="position:absolute;left:60px;top:770px;width:880px">
 <div style="font-weight:700;letter-spacing:.22em;font-size:24px;color:#E3B04B">COLOR PALETTE</div>
 <h1 style="font-size:70px;margin-top:8px">Persimmons <em>on blue</em></h1>
</div>
<div style="position:absolute;left:60px;top:940px;width:880px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">
 ${PAL.map(([h,n]) => `<div style="border-radius:16px;overflow:hidden;background:#3a2a2d"><div style="height:120px;background:${h}"></div><div style="padding:12px 16px"><div style="font-size:24px;font-weight:700">${n}</div><div style="font-size:21px;opacity:.75">${h}</div></div></div>`).join('')}
</div>
<div style="position:absolute;left:60px;top:1420px;font-family:Fraunces;font-style:italic;font-size:26px;color:#d9cbbd">art by Pigeon Polly</div>
<div class="num" style="left:auto;right:44px;bottom:40px">587</div></body>`,

// 588 — путь: яйцо → хурма → хурма
588: `<body style="background:#F5EEE2;color:#2A1B1E">
<div style="position:absolute;left:60px;top:60px;width:880px">
 <div class="k" style="color:#C9572C">how I learned to paint</div>
 <h1 style="font-size:84px;margin-top:4px">It started<br>with an <em>egg.</em></h1>
</div>
${[[P('y19_egg.jpg'),'July 2019','a pencil egg, drawn out of spite','50% 45%'],
   [P('persimmon_2020.jpg'),'May 2020','a persimmon I cried over','55% 55%'],
   [P('cover_top.jpg'),'2025','the same fruit, no tears','20% 50%']].map(([src,d,t,pos],i)=>`
<div style="position:absolute;left:60px;top:${360+i*330}px;width:880px;height:300px;display:flex;gap:30px;align-items:center">
 <img src="${src}" style="width:380px;height:300px;object-fit:cover;object-position:${pos};border-radius:12px">
 <div><div class="k" style="color:#C9572C;font-size:46px">${d}</div><div style="font-family:Fraunces;font-size:38px;line-height:1.15;margin-top:6px">${t}</div></div>
</div>`).join('')}
<div style="position:absolute;left:250px;top:660px;width:4px;height:40px;background:repeating-linear-gradient(#C9572C 0 8px,transparent 8px 16px)"></div>
<div style="position:absolute;left:250px;top:990px;width:4px;height:40px;background:repeating-linear-gradient(#C9572C 0 8px,transparent 8px 16px)"></div>
<div style="position:absolute;left:60px;top:1385px;font-size:26px;color:#5a4a44">The full story — in my notes</div>
<div class="num" style="left:auto;right:44px;bottom:36px">588</div></body>`,
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 1500 } });
  const only = process.argv.slice(2).map(Number);
  for (const [n, body] of Object.entries(pins)) {
    if (only.length && !only.includes(+n)) continue;
    const tmp = require('os').tmpdir() + `/sub2612-${n}.html`;
    require('fs').writeFileSync(tmp, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head>${body}</html>`);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const out = `${R}/site/images/social/card-${String(n).padStart(4, '0')}.jpg`;
    await p.screenshot({ path: out, type: 'jpeg', quality: 88 });
    console.log(out);
  }
  await b.close();
})();
