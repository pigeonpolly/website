// Bujo printables /freebies/ (Алина 2.01.2027): недатированные листы для ежедневника с артами Алины, A4 и US Letter.
// Виды — по спросу (Etsy/Pinterest, январь 2027): год в пикселях, трекер привычек, читательский дневник, неделя, настроение месяца, день, выкраски, 30 тем.
// node tools/pins/bujo.js [id…] → site/files/bujo/<id>-a4.pdf, <id>-letter.pdf, site/images/freebies/bujo/<id>.jpg (+ t/), строка bujo в site/assets/freebies.json
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const img = f => `file://${path.join(ROOT, 'site/images', f)}`;
const MO = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const WD = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// 30 тем «любовь и милота» — без дат и праздника (Алина 2.01.2027)
const LOVE = ['two snails holding hands', 'a heart-shaped cloud', 'a cat hugging a mug', 'a love letter with a stamp', 'a strawberry with a face', 'two birds on one branch', 'a pink teapot and cups', 'a bouquet for yourself', 'socks with little hearts', 'a cupcake with a cherry', 'a bear carrying a balloon', 'a postcard to a friend', 'a frog with a crown', 'two mugs clinking', 'a bunny in a scarf', 'a pink umbrella in the rain', 'a box of chocolates', 'your pet asleep', 'a heart made of leaves', 'a tiny house with a pink door', 'a rose in a jar', 'a picnic for two', 'a dog with a flower', 'a kiss on a cheek', 'a garland of hearts', 'a pink bicycle with a basket', 'holding hands in mittens', 'a cake slice for two', 'a love note in a bottle', 'the person you love most'];
const S = [
  { id: 'year-in-pixels', t: ['Year in pixels: mood tracker', 'Год в пикселях: трекер настроения', 'Gads pikseļos: noskaņojuma dienasgrāmata'], art: 'polly-2027/art.jpg', pos: '50% 40%', acc: '#8b5a9e', tint: '#f3ecf6',
    title: 'Year in <i>pixels</i>', sub: 'colour one square a day',
    body: () => `<div class="yp"><div class="yh"><span></span>${MO.map(m => `<b>${m}</b>`).join('')}</div>${rep(31, d => `<div class="yr"><span>${d + 1}</span>${rep(12, () => '<i></i>')}</div>`)}</div>
<div class="key">${['amazing', 'good', 'okay', 'tired', 'sad', 'stressed'].map(k => `<span><i></i>${k}</span>`).join('')}</div>` },
  { id: 'habit-tracker', t: ['Monthly habit tracker', 'Трекер привычек на месяц', 'Ieradumu dienasgrāmata mēnesim'], art: 'autumn-leaves/print.jpg', pos: '50% 45%', acc: '#c0672f', tint: '#fbefe6',
    title: 'Habit <i>tracker</i>', sub: 'month: ____________',
    body: () => `<div class="ht"><div class="hh"><span>habit</span>${rep(31, d => `<b>${d + 1}</b>`)}</div>${rep(12, () => `<div class="hr"><span></span>${rep(31, () => '<i></i>')}</div>`)}</div>` },
  { id: 'reading-log', t: ['Reading log', 'Читательский дневник', 'Lasīšanas dienasgrāmata'], art: 'photos2/myth_read.jpg', pos: '50% 50%', acc: '#2f6f8f', tint: '#e8f1f5',
    title: 'Reading <i>log</i>', sub: 'books I read, and how they felt',
    body: () => `<div class="rl"><div class="rh"><span>#</span><span>title &amp; author</span><span>started</span><span>finished</span><span>rating</span></div>${rep(18, i => `<div class="rr"><span>${i + 1}</span><span></span><span></span><span></span><span class="st">☆☆☆☆☆</span></div>`)}</div>` },
  { id: 'weekly-spread', t: ['Undated weekly spread', 'Неделя без дат', 'Nedēļa bez datumiem'], art: 'calendar-2027/11.jpg', pos: '50% 20%', acc: '#a2532e', tint: '#f7ede4', wide: 1,
    title: 'This <i>week</i>', sub: 'week of ____________',
    body: () => `<div class="wk">${WD.map(d => `<div class="wd"><b>${d}</b></div>`).join('')}<div class="wd nt"><b>notes &amp; to-do</b>${rep(7, () => '<p>☐</p>')}</div></div>` },
  { id: 'mood-month', t: ['Monthly mood tracker', 'Трекер настроения на месяц', 'Mēneša noskaņojuma dienasgrāmata'], art: 'sketchbook/sketchbook-17.jpg', pos: '50% 50%', acc: '#d9682b', tint: '#fdf0e6',
    title: 'Mood of the <i>month</i>', sub: 'month: ____________ · colour a persimmon a day',
    body: () => `<div class="mm">${rep(31, d => `<div><svg viewBox="0 0 40 40"><path d="M20 8c9 0 15 6 15 14s-7 13-15 13S5 30 5 22 11 8 20 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M14 9c2-3 4-3 6-1 2-2 4-2 6 1-3 1-4 2-6 2s-3-1-6-2z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span>${d + 1}</span></div>`)}</div>
<div class="key">${['happy', 'calm', 'busy', 'tired', 'low', 'grumpy'].map(k => `<span><i></i>${k}</span>`).join('')}</div>` },
  { id: 'daily-page', t: ['Daily planner page', 'Страница на день', 'Dienas plānotāja lapa'], art: 'world-breakfasts/01.jpg', pos: '50% 55%', acc: '#2f7a78', tint: '#e7f3f1',
    title: 'Good <i>morning</i>', sub: 'date: ____________',
    body: () => `<div class="dp"><div class="c1"><h4>today's plan</h4>${rep(12, i => `<p><small>${String(7 + i).padStart(2, '0')}:00</small></p>`)}</div><div class="c2"><h4>to-do</h4>${rep(7, () => '<p>☐</p>')}<h4>breakfast</h4><div class="bx"></div><h4>one small joy</h4><div class="bx"></div><h4>water</h4><div class="wt">${rep(8, () => '<i></i>')}</div></div></div>` },
  { id: 'swatch-chart', t: ['Watercolour swatch chart', 'Таблица выкрасок акварели', 'Akvareļa krāsu paraugu tabula'], art: 'sketchbook/sketchbook-22.jpg', pos: '50% 60%', acc: '#b8372e', tint: '#fbeceb',
    title: 'My <i>paint</i> swatches', sub: 'paint brand: ____________',
    body: () => `<div class="sw">${rep(36, () => `<div><i></i><span></span></div>`)}</div>` },
  { id: 'love-prompts', t: ['30 love & cute drawing prompts', '30 тем про любовь и милоту', '30 zīmēšanas tēmas par mīlestību'], art: 'photos2/impasto_flowers.jpg', pos: '50% 45%', acc: '#c94f7c', tint: '#fcebf1', pink: 1,
    title: '30 things to draw <i>with love</i>', sub: 'one a day · tick it when it’s done',
    body: () => `<div class="lp">${LOVE.map((q, i) => `<div><b>${i + 1}</b><span>${esc(q)}</span><i>♡</i></div>`).join('')}</div>` },
];
const CSS = s => `*{box-sizing:border-box;margin:0;padding:0}html,body{width:100%;height:100%}body{font-family:Karla;color:#2c2630;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{height:100vh;display:flex;flex-direction:column;padding:10mm 11mm 8mm}
.top{display:flex;gap:6mm;align-items:stretch;height:${s.wide ? 62 : 58}mm}.ar{flex:none;width:${s.wide ? 112 : 86}mm;border-radius:4mm;background:url('${img(s.art)}') ${s.pos}/cover no-repeat;border:1.4mm solid #fff;box-shadow:0 0 0 .3mm ${s.acc}55}
.hd{flex:1;display:flex;flex-direction:column;justify-content:center;border-radius:4mm;background:${s.tint};padding:4mm 6mm}.hd h1{font:600 ${s.title.length > 30 ? 21 : 27}pt/1.05 Fraunces;letter-spacing:-.01em}.hd h1 i{font-weight:400;color:${s.acc}}.hd p{font:italic 400 11pt Fraunces;color:#6b6070;margin-top:2.5mm}
.bd{flex:1;display:flex;flex-direction:column;margin-top:5mm;min-height:0}
.ft{display:flex;justify-content:space-between;font:500 7.5pt Karla;color:#9a8f9c;margin-top:3mm}
/* год в пикселях */ .yp{flex:1;display:flex;flex-direction:column}.yh,.yr{display:grid;grid-template-columns:7mm repeat(12,1fr);gap:.8mm}.yh b{font:700 8pt Karla;text-align:center;color:${s.acc}}.yr{flex:1;margin-top:.8mm}.yr span{font:500 7pt Karla;color:#8a7f8c;align-self:center}.yr i{border:.25mm solid ${s.acc}88;border-radius:.6mm}
.key{display:flex;gap:4mm;flex-wrap:wrap;margin-top:3mm;font:500 8.5pt Karla}.key span{display:flex;align-items:center;gap:1.5mm}.key i{width:5mm;height:5mm;border:.3mm solid ${s.acc};border-radius:1mm}
/* привычки */ .ht{flex:1;display:flex;flex-direction:column}.hh,.hr{display:grid;grid-template-columns:38mm repeat(31,1fr);gap:.6mm}.hh span{font:700 8pt Karla;color:${s.acc};text-transform:uppercase;letter-spacing:.1em}.hh b{font:500 6.5pt Karla;text-align:center;color:#8a7f8c}.hr{flex:1;margin-top:.9mm}.hr span{border-bottom:.3mm solid ${s.acc}88}.hr i{border:.25mm solid ${s.acc}77;border-radius:50%;aspect-ratio:1;align-self:center}
/* чтение */ .rl{flex:1;display:flex;flex-direction:column}.rh,.rr{display:grid;grid-template-columns:7mm 1fr 20mm 20mm 24mm;gap:2mm}.rh span{font:700 8pt Karla;color:${s.acc};text-transform:uppercase;letter-spacing:.08em}.rr{flex:1;border-bottom:.3mm solid ${s.acc}66;align-items:end;padding-bottom:1mm}.rr span:first-child{font:500 8pt Karla;color:#8a7f8c}.rr .st{font-size:12pt;color:${s.acc}aa;letter-spacing:.5mm}
/* неделя */ .wk{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);gap:3mm}.wd{border:.3mm solid ${s.acc}77;border-radius:3mm;padding:2.5mm 3.5mm;background:repeating-linear-gradient(180deg,transparent 0 6.6mm,${s.acc}22 6.6mm 6.9mm)}.wd b{font:600 11pt Fraunces;color:${s.acc};background:#fff;padding-right:2mm}.wd.nt{background:${s.tint}}.wd.nt p{font-size:10pt;margin-top:1.6mm;color:${s.acc}}
/* настроение */ .mm{flex:1;display:grid;grid-template-columns:repeat(7,1fr);gap:2mm 3mm;align-content:space-evenly;color:${s.acc}}.mm div{text-align:center}.mm svg{width:80%;display:block;margin:0 auto}.mm span{font:500 8pt Karla;color:#8a7f8c}
/* день */ .dp{flex:1;display:grid;grid-template-columns:1.1fr 1fr;gap:6mm}.dp h4{font:600 12pt Fraunces;color:${s.acc};margin:1mm 0 1.5mm}.c1,.c2{display:flex;flex-direction:column}.c1 p{flex:1;border-bottom:.3mm solid ${s.acc}55;display:flex;align-items:end}.c1 small{font:500 8pt Karla;color:#8a7f8c}.c2 p{border-bottom:.3mm solid ${s.acc}55;height:8mm;display:flex;align-items:end;color:${s.acc}}.c2 .bx{flex:1;border:.3mm solid ${s.acc}66;border-radius:3mm;min-height:18mm}.wt{display:flex;gap:2mm}.wt i{flex:1;height:11mm;border:.3mm solid ${s.acc};border-radius:1mm 1mm 3mm 3mm}
/* выкраски */ .sw{flex:1;display:grid;grid-template-columns:repeat(6,1fr);gap:3mm;align-content:stretch}.sw div{display:flex;flex-direction:column}.sw i{flex:1;border:.3mm solid ${s.acc}88;border-radius:2mm}.sw span{height:6mm;border-bottom:.3mm solid ${s.acc}66}
/* 30 тем */ .lp{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(15,1fr);gap:0 7mm}.lp div{display:flex;align-items:center;gap:3mm;border-bottom:.3mm solid ${s.acc}44;font:500 10.5pt Karla;padding:0 2mm}.lp div:nth-child(odd){background:${s.tint}88}.lp b{flex:none;width:7mm;height:7mm;border-radius:50%;background:${s.tint};color:${s.acc};font:700 8pt Karla;display:flex;align-items:center;justify-content:center}.lp span{flex:1}.lp i{font-style:normal;font-size:13pt;color:${s.acc}}`;
const page = s => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&display=swap"><style>${CSS(s)}</style></head><body><div class="pg">
<div class="top"><div class="ar"></div><div class="hd"><h1>${s.title}</h1><p>${s.sub}</p></div></div><div class="bd">${s.body()}</div>
<div class="ft"><span>art by Pigeon Polly · free for personal use</span><span>pigeonpolly.com</span></div></div></body></html>`;
(async () => {
  const only = process.argv.slice(2), b = await chromium.launch();
  const fo = path.join(ROOT, 'site/files/bujo'), io = path.join(ROOT, 'site/images/freebies/bujo'); fs.mkdirSync(fo, { recursive: true }); fs.mkdirSync(path.join(io, 't'), { recursive: true });
  const tmp = path.join(io, '_b.html');
  for (const s of S) {
    if (only.length && !only.includes(s.id)) continue;
    fs.writeFileSync(tmp, page(s));
    for (const [fmt, w, h] of [['a4', 794, 1123], ['letter', 816, 1056]]) {
      const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
      await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      await p.pdf({ path: path.join(fo, `${s.id}-${fmt}.pdf`), format: fmt === 'a4' ? 'A4' : 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
      if (fmt === 'a4') { await p.screenshot({ path: path.join(io, s.id + '.jpg'), type: 'jpeg', quality: 88 });
        execFileSync('python3', ['-c', `from PIL import Image;i=Image.open('${path.join(io, s.id + '.jpg')}');i.thumbnail((480,680));i.save('${path.join(io, 't', s.id + '.jpg')}',quality=85)`]); }
      await p.close();
    }
  }
  fs.unlinkSync(tmp); await b.close();
  const fj = path.join(ROOT, 'site/assets/freebies.json'), FJ = JSON.parse(fs.readFileSync(fj, 'utf8'));
  FJ.bujo = S.map(s => ({ id: 'bujo-' + s.id, t: s.t, full: `/images/freebies/bujo/${s.id}.jpg`, th: `/images/freebies/bujo/t/${s.id}.jpg`, a4: `/files/bujo/${s.id}-a4.pdf`, letter: `/files/bujo/${s.id}-letter.pdf` }));
  fs.writeFileSync(fj, JSON.stringify(FJ));
})();
module.exports = { S, LOVE };
