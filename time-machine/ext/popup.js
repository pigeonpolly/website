const $ = id => document.getElementById(id);

// One true little thing per year
const MEMORY = {
  2005: 'The first YouTube video goes up. It is a man at the zoo.',
  2006: 'Twitter opens. Everyone reports what they had for lunch.',
  2007: 'The first iPhone. Phones still have buttons, mostly.',
  2008: 'The App Store opens. Someone sells an app that is just a red gem.',
  2009: 'Your aunt is growing strawberries on FarmVille.',
  2010: 'Instagram arrives, and every lunch turns sepia.',
  2011: 'Nyan Cat flies past. The song is still in your head.',
  2012: 'Gangnam Style reaches a billion views.',
  2013: '"Selfie" is the word of the year.',
  2014: 'People pour buckets of ice water on their own heads.',
  2015: 'The dress. Blue and black, or white and gold?',
  2016: 'Grown adults run through parks after Pokémon.',
  2017: 'Fidget spinners. In every pocket, in every shop.',
  2018: 'Do you hear Yanny or Laurel?',
  2019: 'A photo of an egg becomes the most liked post on Instagram.',
  2020: 'Everyone is home, feeding a sourdough starter.',
  2021: 'One ship gets stuck in the Suez Canal. We all watch.',
  2022: 'We stop on 29 November, the day before ChatGPT.'
};

let s;

function gear() {
  // the scalloped edge of the Pigeon Polly badge, one tooth per 10 degrees
  const pts = [];
  for (let i = 0; i <= 360; i += 2) {
    const r = 102 + 5 * Math.cos(i * 36 * Math.PI / 180), a = i * Math.PI / 180;
    pts.push((r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1));
  }
  const ns = 'http://www.w3.org/2000/svg';
  const add = (tag, at) => { const e = document.createElementNS(ns, tag); for (const k in at) e.setAttribute(k, at[k]); $('gear').append(e); };
  add('polygon', { points: pts.join(' '), fill: '#2A2140' });
  for (let i = 0; i < 18; i++) add('line', { x1: 0, y1: -98, x2: 0, y2: -92, stroke: i ? '#8D7CAE' : '#F6C453', 'stroke-width': i ? 2 : 5, 'stroke-linecap': 'round', transform: `rotate(${i * 20})` });
}

function draw() {
  document.body.classList.toggle('off', !s.on);
  $('on').checked = s.on;
  $('powerText').textContent = s.on ? 'On' : 'Off';
  $('dial').value = s.year;
  $('year').textContent = s.on ? s.year : 'Today';
  $('memory').textContent = s.on ? MEMORY[s.year] : 'The machine is resting. Searches work as usual.';
  $('untilText').textContent = `Up to ${s.year}`;
  $('onlyText').textContent = `Only ${s.year}`;
  document.querySelector(`[name=mode][value=${s.mode}]`).checked = true;
  $('gear').style.transform = `rotate(${(s.year - PTM.MIN) * 20}deg)`;
}
const save = () => chrome.storage.local.set(s);

(async () => {
  s = await PTM.load();
  const d = $('dial');
  d.min = PTM.MIN; d.max = PTM.MAX;
  $('min').textContent = PTM.MIN; $('max').textContent = PTM.MAX;
  gear();
  draw();

  // moving the dial or picking a mode also switches the machine on
  d.addEventListener('input', () => { s.year = +d.value; s.on = true; draw(); });
  d.addEventListener('change', save); // saved on release, so an open search reloads once
  $('on').addEventListener('change', e => { s.on = e.target.checked; draw(); save(); });
  document.querySelectorAll('[name=mode]').forEach(r => r.addEventListener('change', () => { s.mode = r.value; s.on = true; draw(); save(); }));

  $('search').addEventListener('submit', async e => {
    e.preventDefault();
    const q = $('q').value.trim();
    if (!q) return $('q').focus();
    await save();
    chrome.tabs.create({ url: PTM.link(e.submitter ? e.submitter.value : 'web', q, s) });
  });
})();
