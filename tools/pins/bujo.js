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
  // дизайн 2 «Арт на всю ширину» (Алина 2.01.2027: «с другими рисунками, чтобы очень красиво»): арт сверху под обрез, тает в белом, заголовок — ярлык на краю арта
  { id: 'monthly-calendar', v: 2, t: ['Undated monthly calendar', 'Календарь на месяц без дат', 'Mēneša kalendārs bez datumiem'], art: 'photos2/cat_lights.jpg', pos: '50% 62%', acc: '#2d3a5c', tint: '#eef0f6',
    title: 'My <i>month</i>', sub: 'month: ____________  ·  fill in the dates',
    body: () => `<div class="mc">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<b>${d}</b>`).join('')}${rep(35, () => '<i><u></u></i>')}</div><div class="mn"><span>notes</span><p></p><p></p></div>` },
  { id: 'gratitude-log', v: 2, t: ['Gratitude log', 'Дневник благодарности', 'Pateicības dienasgrāmata'], art: 'photos2/birdhouse.jpg', pos: '50% 28%', acc: '#a8344a', tint: '#fbeef0',
    title: 'Little things I’m <i>grateful</i> for', sub: 'one line a day, for a whole month',
    body: () => `<div class="gl">${rep(31, d => `<div><b>${d + 1}</b><span></span></div>`)}</div>` },
  { id: 'sleep-water', v: 2, t: ['Sleep & water tracker', 'Трекер сна и воды', 'Miega un ūdens dienasgrāmata'], art: 'bird/2024-pigeon-polly-bath-relax.jpg', pos: '50% 55%', acc: '#2b6e97', tint: '#e9f3f9',
    title: 'Sleep &amp; <i>water</i>', sub: 'month: ____________  ·  hours slept, glasses of water',
    body: () => `<div class="sl"><div class="sh"><span></span>${rep(12, h => `<b>${[20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6, 7][h]}</b>`)}<em>water</em></div>${rep(31, d => `<div class="sr"><span>${d + 1}</span>${rep(12, () => '<i></i>')}<em>${rep(8, () => '<u></u>')}</em></div>`)}</div>` },
  { id: 'future-log', v: 2, t: ['Future log: year at a glance', 'Планы на год по месяцам', 'Gada plāns pa mēnešiem'], art: 'photos2/old_house.jpg', pos: '50% 50%', acc: '#a23b2c', tint: '#fbefea',
    title: 'Future <i>log</i>', sub: 'year: ________  ·  plans, trips, birthdays',
    body: () => `<div class="fl">${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => `<div><b>${m}</b></div>`).join('')}</div>` },
  { id: 'sketch-a-day', v: 2, t: ['Sketch a day: 31 frames', 'Рисунок в день: 31 рамка', 'Zīmējums dienā: 31 rāmis'], art: 'photos2/espresso_palette.jpg', pos: '50% 78%', acc: '#7a4a8c', tint: '#f3edf6',
    title: 'A sketch a <i>day</i>', sub: 'month: ____________  ·  tiny drawings, no pressure',
    body: () => `<div class="sk">${rep(31, d => `<div><i></i><span>${d + 1}</span></div>`)}<div class="me"><i></i><span>favourite</span></div></div>` },
  { id: 'books-to-read', v: 2, t: ['Bookshelf: books to read', 'Книжная полка: что прочитать', 'Grāmatu plaukts: ko izlasīt'], art: 'photos2/bookshop.jpg', pos: '50% 18%', acc: '#8a5a2b', tint: '#f7efe5',
    title: 'Books to <i>read</i>', sub: 'write a title on a spine, colour it in when it’s read',
    body: () => `<div class="bs">${rep(4, r => `<div class="sh">${rep(13, i => `<i style="height:${[92, 80, 97, 74, 88, 100, 83, 70, 95, 86, 78, 99, 90][(i + r * 5) % 13]}%;${i % 4 === 2 ? 'transform:rotate(-6deg);transform-origin:bottom left;margin-left:1.5mm;' : ''}"></i>`)}</div>`)}</div>` },
  { id: 'cozy-self-care', v: 2, t: ['Cozy self-care checklist', 'Уютная забота о себе', 'Rūpes par sevi: mājīgs saraksts'], art: 'bird/2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes.jpg', pos: '50% 38%', acc: '#9a5a2a', tint: '#f8efe4',
    title: 'Slow &amp; <i>cozy</i> week', sub: 'tick a little kindness for yourself each day',
    body: () => `<div class="cz"><div class="ch"><span></span>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<b>${d}</b>`).join('')}</div>${['a warm drink, slowly', 'ten minutes outside', 'a page of a book', 'a small drawing', 'stretch', 'message a friend', 'tidy one corner', 'cook something nice', 'no phone in bed', 'look out of a window', 'music I love', 'early night'].map(k => `<div class="cr"><span>${k}</span>${rep(7, () => '<i></i>')}</div>`).join('')}</div>` },
  { id: 'year-goals', v: 2, t: ['Goals for the year', 'Цели на год', 'Gada mērķi'], art: 'photos2/park_pond.jpg', pos: '50% 62%', acc: '#4f6b34', tint: '#eff4e8',
    title: 'This year I <i>want to</i>…', sub: 'big dreams, small steps',
    body: () => `<div class="yg">${[['create', 'make, draw, learn'], ['explore', 'places &amp; trips'], ['feel', 'health &amp; rest'], ['share', 'people &amp; love']].map(([h, p]) => `<div><b>${h}</b><small>${p}</small>${rep(4, () => '<p>☐</p>')}</div>`).join('')}<div class="w2"><b>first small step</b><small>this week I will…</small><p></p><p></p></div></div>` },

];
const CSS = s => `*{box-sizing:border-box;margin:0;padding:0}html,body{width:100%;height:100%}body{font-family:Karla;color:#2c2630;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{height:100vh;display:flex;flex-direction:column;padding:10mm 11mm 8mm}
.top{display:flex;gap:6mm;align-items:stretch;height:${s.wide ? 62 : 58}mm}.ar{flex:none;position:relative;width:${s.wide ? 112 : 86}mm;border-radius:4mm;background:url('${img(s.art)}') ${s.pos}/cover no-repeat;border:1.4mm solid #fff;box-shadow:0 0 0 .3mm ${s.acc}55}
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
/* 30 тем */ .lp{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(15,1fr);gap:0 7mm}.lp div{display:flex;align-items:center;gap:3mm;border-bottom:.3mm solid ${s.acc}44;font:500 10.5pt Karla;padding:0 2mm}.lp div:nth-child(odd){background:${s.tint}88}.lp b{flex:none;width:7mm;height:7mm;border-radius:50%;background:${s.tint};color:${s.acc};font:700 8pt Karla;display:flex;align-items:center;justify-content:center}.lp span{flex:1}.lp i{font-style:normal;font-size:13pt;color:${s.acc}}
/* дизайн 2 */ .v2 .pg{padding:0 11mm 8mm}.v2 .top{display:block;position:relative;height:108mm;margin:0 -11mm}.v2 .ar{width:100%;height:100%;border:0;border-radius:0;box-shadow:none}.v2 .ar:after{content:'';position:absolute;inset:auto 0 0;height:30mm;background:linear-gradient(transparent,#fff)}
.v2 .hd{position:absolute;left:11mm;right:11mm;bottom:-2mm;background:#fff;border-radius:5mm;box-shadow:0 1.5mm 5mm rgba(40,30,40,.12);padding:4mm 7mm;border-left:2.5mm solid ${s.acc}}.v2 .bd{margin-top:8mm}
.mc{flex:1;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:auto repeat(5,1fr);gap:1.6mm}.mc b{font:700 8pt Karla;text-transform:uppercase;letter-spacing:.1em;color:${s.acc};text-align:center}.mc i{border:.3mm solid ${s.acc}66;border-radius:2mm;position:relative}.mc i u{position:absolute;left:1.5mm;top:1.5mm;width:6mm;height:6mm;border-radius:50%;background:${s.tint}}.mc i:nth-child(7n+6),.mc i:nth-child(7n+7){background:${s.tint}66}.mn{display:grid;grid-template-columns:18mm 1fr 1fr;gap:3mm;margin-top:3mm;font:600 11pt Fraunces;color:${s.acc}}.mn p{border-bottom:.3mm solid ${s.acc}55}
.gl{flex:1;display:flex;flex-direction:column}.gl div{flex:1;display:flex;align-items:end;gap:3mm;border-bottom:.3mm solid ${s.acc}44}.gl b{width:6mm;font:600 9pt Fraunces;color:${s.acc};text-align:right}.gl div:nth-child(7n){border-bottom-color:${s.acc}aa}
.sl{flex:1;display:flex;flex-direction:column}.sh,.sr{display:grid;grid-template-columns:7mm repeat(12,1fr) 44mm;gap:.6mm;align-items:center}.sh b{font:600 7pt Karla;color:${s.acc};text-align:left}.sh em,.sr em{font:italic 600 9pt Fraunces;color:${s.acc};padding-left:3mm;display:flex;gap:1mm}.sr{flex:1;margin-top:.5mm}.sr span{font:500 7pt Karla;color:#8a7f8c}.sr i{height:100%;border:.25mm solid ${s.acc}66;border-radius:.6mm}.sr em u{flex:1;height:3.6mm;border:.25mm solid ${s.acc};border-radius:.5mm .5mm 1.4mm 1.4mm}
.fl{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);gap:3mm}.fl div{border:.3mm solid ${s.acc}66;border-radius:3mm;padding:2mm 3mm;background:repeating-linear-gradient(180deg,transparent 0 6.4mm,${s.acc}22 6.4mm 6.7mm)}.fl b{font:600 11pt Fraunces;color:${s.acc};background:#fff;padding-right:2mm}
.sk{flex:1;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(6,1fr);gap:2.5mm}.sk div{display:flex;flex-direction:column}.sk i{flex:1;border:.3mm solid ${s.acc}77;border-radius:1.5mm;background:#fff;box-shadow:.8mm .8mm 0 ${s.tint}}.sk span{font:500 7.5pt Karla;color:#8a7f8c;margin-top:.8mm}.sk .me{grid-column:span 5}.sk .me i{border:.5mm dashed ${s.acc};background:${s.tint}55}.sk .me span{font:italic 600 9pt Fraunces;color:${s.acc}}
.bs{flex:1;display:flex;flex-direction:column;gap:5mm}.bs .sh{flex:1;display:flex;align-items:end;gap:1.6mm;border-bottom:1.6mm solid ${s.acc}bb;padding:0 2mm}.bs i{flex:1;border:.35mm solid ${s.acc}99;border-bottom:0;border-radius:1mm 1mm 0 0;background:linear-gradient(180deg,transparent 12%,${s.acc}33 12% 14%,transparent 14% 84%,${s.acc}33 84% 86%,transparent 86%)}
.cz{flex:1;display:flex;flex-direction:column}.ch,.cr{display:grid;grid-template-columns:1fr repeat(7,11mm);gap:2mm;align-items:center}.ch b{font:700 9pt Karla;color:${s.acc};text-align:center}.cr{flex:1;border-bottom:.3mm solid ${s.acc}33}.cr span{font:500 11pt Karla}.cr i{width:7mm;height:7mm;justify-self:center;border:.35mm solid ${s.acc}99;border-radius:50%}.cr:nth-child(odd){background:${s.tint}77}
.yg{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr auto;gap:4mm}.yg div{border:.3mm solid ${s.acc}66;border-radius:4mm;padding:3mm 4mm;display:flex;flex-direction:column}.yg b{font:600 16pt Fraunces;color:${s.acc}}.yg small{font:italic 400 9pt Fraunces;color:#8a7f8c;margin-bottom:1mm}.yg p{flex:1;border-bottom:.3mm solid ${s.acc}44;display:flex;align-items:end;color:${s.acc}}.yg .w2{grid-column:span 2;background:${s.tint};border:0}.yg .w2 p{height:9mm;flex:none}`;
const page = s => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&display=swap"><style>${CSS(s)}</style></head><body class="${s.v === 2 ? 'v2' : ''}"><div class="pg">
<div class="top"><div class="ar"></div><div class="hd"><h1>${s.title}</h1><p>${s.sub}</p></div></div><div class="bd">${s.body()}</div>
<div class="ft"><span>art by Pigeon Polly · free for personal use</span><span>pigeonpolly.com</span></div></div></body></html>`;
if (require.main === module) (async () => {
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
