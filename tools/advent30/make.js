// Окно адвента 30 (Алина 30.11.2026): «2026, looking back» — PDF для печати, A4, EN. Подводим итоги года перед воркбуком целей 2027 (окно 1).
// node tools/advent30/make.js → tools/advent30/out/2026-looking-back.pdf + превью page-N.png (out/ в .gitignore). Арт: «Полли красит снег».
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(__dirname, 'out');
const ART = 'file://' + path.join(ROOT, 'site/images/social/src/w26-polly-snow.jpg');
const LOGO = 'file://' + path.join(ROOT, 'site/images/logo/v3/pigeon-polly-white-only-transparent-4000.png');
const C = { bg: '#FBF7EF', ink: '#33283F', mut: '#6E6478', gold: '#D9962B', line: '#D8CFC2', card: '#F2EBDF', red: '#B4473D', green: '#3E6B5A', blue: '#5B7FA3', plum: '#33283F' };
const lines = (n, h = 34) => `<div style="display:flex;flex-direction:column">${Array.from({ length: n }, () => `<div style="height:${h}px;border-bottom:1.5px solid ${C.line}"></div>`).join('')}</div>`;
const foot = n => `<div class="ft"><span>Pigeon Polly Art Lab · 2026, looking back</span><span>pigeonpolly.com · ${n}</span></div>`;
const head = (k, h) => `<div class="kick">${k}</div><h2>${h}</h2>`;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const QS = [['The best day of the year', 'Where was I, who was there?'], ['Something I made that I’m proud of', 'A drawing, a meal, a page, a decision.'], ['Something new I learned', 'A skill, a word, a fact about myself.'], ['Someone who helped me', 'And maybe I should tell them.'], ['Something that surprised me', 'Good or strange, it still counts.'], ['Something hard that I got through', 'I’m still here, and that’s worth writing down.']];
const pages = [
  `<div class="cover">
    <div style="padding:16mm 16mm 0">${head('Pigeon Polly Art Lab · year review', '2026, <em>looking back</em>')}</div>
    <div class="art"><img src="${ART}"></div>
    <div style="padding:0 16mm">
      <p class="lead">Before you plan a new year, close the old one. Make some tea, look back gently, and write down what you want to keep. No grades, no “should have”. Just your year, on paper.</p>
      <div class="chips"><span>12 months, 12 moments</span><span>6 questions</span><span>small wins</span><span>keep &amp; leave</span></div>
    </div>
    <div class="cf"><img src="${LOGO}"><span>Art by Alina Otkinska</span><b>pigeonpolly.com</b></div>
  </div>`,
  `${head('Page 1', 'Twelve months, <em>twelve moments</em>')}
    <p class="sub">One small moment from each month. Look at your photos or your calendar if you don’t remember.</p>
    <div class="grid12">${MONTHS.map((m, i) => `<div class="mo" style="border-top-color:${[C.red, C.gold, C.green, C.blue][i % 4]}"><b>${m}</b>${lines(5, 27)}</div>`).join('')}</div>${foot(2)}`,
  `${head('Page 2', 'What 2026 <em>gave me</em>')}
    <div class="qs">${QS.map(([q, h], i) => `<div class="q"><div class="qn">${i + 1}</div><div style="flex:1"><b>${q}</b><i>${h}</i>${lines(3, 30)}</div></div>`).join('')}</div>${foot(3)}`,
  `${head('Page 3', 'Small <em>wins</em>')}
    <p class="sub">Ten things that went right this year. Tiny ones count the most: a walk, a finished sketchbook, a call you finally made.</p>
    <div class="wins">${Array.from({ length: 10 }, (_, i) => `<div class="w"><span>${i + 1}</span><div></div></div>`).join('')}</div>
    <div class="kick" style="margin-top:9mm">My 2026 in three words</div>
    <div class="three">${[C.red, C.green, C.blue].map(c => `<div style="border-color:${c}"></div>`).join('')}</div>${foot(4)}`,
  `${head('Page 4', 'Keep <em>&amp;</em> leave')}
    <p class="sub">What comes with you into 2027, and what stays here, in the old year.</p>
    <div class="kl"><div class="col" style="--c:${C.green}"><b>Take into 2027</b>${lines(8, 30)}</div><div class="col" style="--c:${C.red}"><b>Leave in 2026</b>${lines(8, 30)}</div></div>
    <div class="note"><b>A note to myself, to read at the end of 2027</b>${lines(5, 30)}</div>
    <div class="next">Ready for the new year? Your <b>Goal Workbook 2027</b> is waiting in advent window 1.</div>${foot(5)}`,
];
const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Karla,sans-serif;color:${C.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;background:${C.bg};padding:16mm 16mm 0;page-break-after:always}
.pg.c{padding:0;background:${C.plum};color:#fff}
.kick{font:700 9.5pt Karla;letter-spacing:.22em;text-transform:uppercase;color:${C.gold}}
h2{font:600 30pt/1.05 Fraunces;margin-top:3mm;letter-spacing:-.01em}h2 em{font-style:italic;font-weight:400;color:${C.gold}}
.cover h2{font-size:40pt}.sub{font:500 11pt/1.4 Karla;color:${C.mut};margin:4mm 0 6mm;max-width:150mm}
.art{margin:8mm 12mm 0;height:122mm;border-radius:4mm;overflow:hidden;box-shadow:0 3mm 8mm rgba(0,0,0,.35);transform:rotate(-1.2deg)}.art img{width:100%;height:100%;object-fit:cover;object-position:40% 50%}
.lead{font:500 12pt/1.5 Karla;color:#EDE6F2;margin-top:9mm;max-width:165mm}
.chips{display:flex;flex-wrap:wrap;gap:2.5mm;margin-top:6mm}.chips span{background:rgba(255,255,255,.1);border-radius:10mm;padding:2mm 4.5mm;font:700 9.5pt Karla;color:#fff}
.cf{position:absolute;left:16mm;right:16mm;bottom:12mm;display:flex;align-items:center;gap:4mm;font:600 9pt Karla;color:#BFB4CC;letter-spacing:.08em;text-transform:uppercase}.cf img{width:15mm;height:15mm}.cf b{margin-left:auto;font:600 13pt Fraunces;color:#fff;text-transform:none;letter-spacing:0}
.ft{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;font:600 7.5pt Karla;letter-spacing:.1em;text-transform:uppercase;color:${C.mut}}
.grid12{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.mo{background:${C.card};border-radius:2.5mm;border-top:2mm solid;padding:3mm 4mm 2mm}.mo b{font:600 12pt Fraunces}
.qs{display:flex;flex-direction:column;gap:4.5mm;margin-top:6mm}.q{display:flex;gap:4mm}.qn{flex:none;width:9mm;height:9mm;border-radius:50%;background:${C.gold};color:#fff;font:600 12pt Fraunces;display:flex;align-items:center;justify-content:center}
.q b{font:600 13pt Fraunces;display:block}.q i{font:italic 400 9.5pt Karla;color:${C.mut}}
.wins{display:flex;flex-direction:column;gap:1mm}.w{display:flex;align-items:flex-end;gap:4mm;height:11mm}.w span{font:600 13pt Fraunces;color:${C.gold};width:7mm}.w div{flex:1;border-bottom:1.5px solid ${C.line};height:100%}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:4mm}.three div{height:20mm;border:2px dashed;border-radius:3mm}
.kl{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.col{background:${C.card};border-radius:3mm;padding:4mm 5mm;border-left:2mm solid var(--c)}.col b,.note b{font:600 13pt Fraunces}
.note{margin-top:7mm;border:1.5px solid ${C.line};border-radius:3mm;padding:4mm 5mm}
.next{margin-top:7mm;font:700 15pt/1.2 Caveat;font-size:17pt;color:${C.red};text-align:center}.next b{font-weight:700}`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:ital,wght@0,400;0,500;0,700;1,400&family=Caveat:wght@700&display=block">';
  const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS}</style></head><body>${pages.map((p, i) => `<div class="pg${i ? '' : ' c'}">${p}</div>`).join('')}</body></html>`;
  const f = path.join(OUT, 'book.html'); fs.writeFileSync(f, html);
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(OUT, '2026-looking-back.pdf'), format: 'A4', printBackground: true });
  await b.close(); console.log(path.join(OUT, '2026-looking-back.pdf'));
})();
