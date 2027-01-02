// Пины к листам для ежедневника (docs/freebies.md → bujo): лист крупно на цветном фоне, заголовок сверху, лого. ID в «New Pinterest» — с START.
// node tools/pins/bujo-pins.js → site/images/social/np-0NNN.jpg + tools/pins/bujo-pins.json (для new_pins.py)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { S } = require('./bujo.js');
const ROOT = path.resolve(__dirname, '../..'), START = 847, CAMP = 'bujo';
const T = { // заголовок на пине (h: [обычное, курсив]), Pin Title, описание, alt
  'year-in-pixels': [['Year in', 'pixels'], 'Free Year in Pixels Mood Tracker Printable for Your Bullet Journal', 'Colour one square a day and watch your whole year appear. An undated year-in-pixels mood tracker with my painting on top, ready to print on A4 or US Letter. Free PDF download on my website.'],
  'habit-tracker': [['Habit', 'tracker'], 'Free Monthly Habit Tracker Printable – Undated Bujo Page', 'Twelve habits, thirty-one little circles, one cozy painting. This undated monthly habit tracker prints on A4 or US Letter and fits any month. Download the free PDF on my website.'],
  'reading-log': [['Reading', 'log'], 'Free Reading Log Printable for Book Lovers – Bullet Journal Page', 'A simple reading log for eighteen books: title, dates and a star rating, with Polly reading on top. Print it on A4 or US Letter and keep it in your journal. Free PDF on my website.'],
  'weekly-spread': [['Undated', 'weekly spread'], 'Free Undated Weekly Planner Printable with Watercolor Art', 'A calm weekly spread with a box for every day and a notes and to-do corner, under my painting of a snowy goat town. Undated, A4 and US Letter. Free PDF download on my website.'],
  'mood-month': [['Mood of the', 'month'], 'Free Monthly Mood Tracker Printable – Colour a Persimmon a Day', 'Colour one little persimmon a day to track your mood for a month. An undated bujo page with my persimmon sketchbook painting, in A4 and US Letter. Free PDF on my website.'],
  'daily-page': [['Daily', 'planner page'], 'Free Daily Planner Printable – Schedule, To-Do, Water Tracker', 'Hours from 7 to 18, a to-do list, a breakfast box, one small joy and a water tracker, with my breakfast painting on top. Undated, A4 and US Letter. Free PDF on my website.'],
  'swatch-chart': [['Watercolour', 'swatch chart'], 'Free Watercolor Swatch Chart Printable for Your Paint Set', 'Thirty-six swatch boxes with lines for paint names, so you finally know which colour is which. Print on watercolour paper, A4 or US Letter. Free PDF on my website.'],
  'love-prompts': [['30 things to draw', 'with love'], '30 Cute Love Drawing Prompts – Free Printable Checklist', 'Two snails holding hands, a cat hugging a mug, socks with little hearts: thirty sweet and cozy drawing ideas in pink, one for each day. Print the free checklist, A4 or US Letter.'],
  'monthly-calendar': [['Undated', 'monthly calendar'], 'Free Undated Monthly Calendar Printable with Cute Cat Art', 'Fill in the dates yourself and use it for any month of any year. A clean monthly calendar with my cat and fairy lights painting. A4 and US Letter, free PDF on my website.'],
  'gratitude-log': [['Gratitude', 'log'], 'Free Gratitude Journal Printable – One Line a Day for a Month', 'Thirty-one lines for thirty-one small good things. A gentle gratitude log with my watercolour birdhouse on top, undated, A4 and US Letter. Free PDF on my website.'],
  'sleep-water': [['Sleep &', 'water tracker'], 'Free Sleep and Water Tracker Printable for Your Bullet Journal', 'Shade the hours you slept and tick the glasses of water for a whole month, with Polly relaxing in a bubble bath on top. Undated, A4 and US Letter. Free PDF on my website.'],
  'future-log': [['Future', 'log'], 'Free Future Log Printable – Year at a Glance Bujo Page', 'Twelve months on one page for plans, trips and birthdays, under my painting of an old house in the grass. Works for any year, A4 and US Letter. Free PDF on my website.'],
  'sketch-a-day': [['A sketch', 'a day'], 'Free Sketch a Day Printable – 31 Frames for Daily Drawing', 'Thirty-one tiny frames for thirty-one tiny drawings, plus a big one for your favourite. A no-pressure daily drawing page, A4 and US Letter. Free PDF on my website.'],
  'books-to-read': [['Books to', 'read'], 'Free Bookshelf Reading Tracker Printable – Colour a Spine per Book', 'Write a title on a spine and colour it in when you finish the book. A bookshelf reading tracker with my painting of a little bookshop. A4 and US Letter, free PDF on my website.'],
  'cozy-self-care': [['Slow &', 'cozy week'], 'Free Cozy Self-Care Checklist Printable – Weekly Tracker', 'A warm drink, a page of a book, an early night: twelve small kindnesses to tick each day, with Polly on a cozy autumn train. Undated, A4 and US Letter. Free PDF on my website.'],
  'year-goals': [['Goals for', 'the year'], 'Free Yearly Goals Printable – Create, Explore, Feel, Share', 'Four boxes for the things you want this year and one for the very first small step. A goals page with my sketchbook painting, A4 and US Letter. Free PDF on my website.'],
};
const esc = s => String(s).replace(/&(?!amp;)/g, '&amp;').replace(/</g, '&lt;');
const logo = `file://${ROOT}/site/images/logo/v3/pigeon-polly-color-autumn-transparent-4000.png`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 1500 } }), pins = [];
  for (const [i, s] of S.entries()) {
    const id = START + i, t = T[s.id], f = `np-0${id}.jpg`;
    const html = `<!doctype html><html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Karla:wght@500;700&display=swap"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;background:${s.tint};font-family:Karla;position:relative}
.bg{position:absolute;inset:0;background:url('file://${ROOT}/site/images/${s.art}') ${s.pos}/cover;filter:blur(38px) saturate(1.1);opacity:.35;transform:scale(1.2)}
.k{position:absolute;top:70px;left:0;right:0;text-align:center;font:700 22px Karla;letter-spacing:.22em;text-transform:uppercase;color:${s.acc}}
h1{position:absolute;top:108px;left:60px;right:60px;text-align:center;font:600 ${t[0].join(' ').length > 22 ? 70 : 84}px/1.02 Fraunces;color:#2c2630;letter-spacing:-.01em}h1 i{font-weight:400;color:${s.acc};display:block}
.sh{position:absolute;left:50%;top:${t[0].join(' ').length > 22 ? 330 : 350}px;width:700px;transform:translateX(-50%) rotate(-2deg);box-shadow:0 30px 60px rgba(40,25,40,.28),0 4px 10px rgba(40,25,40,.15)}.sh img{display:block;width:100%}
.ft{position:absolute;bottom:34px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;font:700 20px Karla;color:${s.acc};letter-spacing:.08em}.ft img{height:74px}
</style></head><body><div class="bg"></div><div class="k">free printable · A4 &amp; US Letter</div><h1>${esc(t[0][0])} <i>${esc(t[0][1])}</i></h1><div class="sh"><img src="file://${ROOT}/site/images/freebies/bujo/${s.id}.jpg"></div><div class="ft"><img src="${logo}">pigeonpolly.com</div></body></html>`;
    const tmp = path.join(ROOT, 'site/images/social/_bp.html'); fs.writeFileSync(tmp, html); await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); fs.unlinkSync(tmp); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(ROOT, 'site/images/social', f), type: 'jpeg', quality: 86 });
    const link = `https://www.pigeonpolly.com/freebies/?f=bujo-${s.id}&utm_source=pinterest&utm_medium=social&utm_campaign=${CAMP}&utm_content=np-${id}`;
    pins.push([f, `Лист для ежедневника: ${s.t[1]}`, t[1], t[2], `Printable ${s.t[0].toLowerCase()} page with a painting by Pigeon Polly on top, lying on a soft coloured background.`, 'Круглый год', link]);
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'bujo-pins.json'), JSON.stringify({ board: 'Free Printables', link: '', pins }, null, 1));
  console.log(pins.length, 'пинов', START, '–', START + pins.length - 1);
})();
