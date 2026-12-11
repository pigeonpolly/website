// Контент-завод №376–475 (Алина 11.12.2026): 50 тем для рисования, 25 палитр, 25 трендов/артов (Wing Woman → Pigeon Aesthetic, Pixiedusted, Royalberry, Palazzo Pop).
// node tools/pins/scf2612w.js [номер…] → site/images/social/card-NNNN.jpg + tools/pins/scf2612y.json (utm_campaign=scf2612y: scf2612w уже было у №141–150)
// Данные — scf2612w-data.js, арты — scf2612w-arts.js, цвета — палитра сайта (site/assets/palettes.json) или scf2612w-cols.json (scf2612w_cols.py).
// Арт — герой: показываем целиком, рамка по пропорциям картинки.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const D = require('./scf2612w-data.js'), A = require('./scf2612w-arts.js'), COLS = require('./scf2612w-cols.json');
const PALS = (j => Array.isArray(j) ? j : j.palettes)(require(path.join(ROOT, 'site/assets/palettes.json')));
const CAMP = 'scf2612y';
const file = k => k.startsWith('s/') ? path.join(ROOT, 'site/images/social/src', k.slice(2)) : path.join(ROOT, 'site/images', k);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const dims = k => { const b = fs.readFileSync(file(k)); if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; let i = 2; while (i < b.length) { const m = b[i + 1], l = b.readUInt16BE(i + 2); if (m >= 0xC0 && m <= 0xC2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l; } };
function art(key, mw, mh) {
  const a = A[key]; if (!a) throw new Error('нет арта ' + key);
  const [W, H] = dims(a[0]), r = W / H; let w = mw, h = w / r; if (h > mh) { h = mh; w = h * r; }
  return { w: Math.round(w), h: Math.round(h), r, bg: `background:url('file://${file(a[0])}') center/cover no-repeat`, url: `file://${file(a[0])}` };
}
// палитра сайта для арта (тогда ссылка /palettes/#ключ) или 6 цветов из картинки
const palOf = key => PALS.find(p => p.img === 'images/' + A[key][0]);
function cols(key, n = 6) {
  const p = palOf(key); if (p) return p.colors.map(c => [c.hex, c.en]);
  const c = COLS[key]; if (!c || c.length < n) throw new Error('мало цветов у ' + key);
  const out = []; for (let i = 0; i < n; i++) out.push(c[Math.round(i * (c.length - 1) / (n - 1))]); return out;
}
const ARCH = a => Math.min(Math.round(a.w / 2), 110);
const lum = h => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
const foot = (n, fg, mut, logo) => `<div class="ft" style="color:${fg}"><div class="no">${n}</div><div class="ad" style="color:${mut}">pigeonpolly.com</div><img class="lg" src="file://${ROOT}/site/images/logo/v3/pigeon-polly-${logo}-transparent-4000.png"></div>`;
const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1000px;height:1500px;overflow:hidden}body{position:relative;font-family:Karla,sans-serif}
.ft{position:absolute;left:40px;right:40px;bottom:24px;height:70px;display:flex;align-items:center;z-index:9}.ft .no{font:500 19px Karla;opacity:.35}.ft .ad{margin-left:auto;font:500 19px Karla;opacity:.85;margin-right:12px}.ft .lg{width:70px;height:70px;opacity:.92}
.pg{position:absolute;left:0;right:0;top:0;bottom:110px;display:flex;flex-direction:column;align-items:center}`;
// размер шрифта списка под оставшееся место: rows строк в высоту avail
const fit = (avail, rows, max = 36, min = 24) => Math.max(min, Math.min(max, Math.floor(avail / rows / 2.45)));
const TH = { // фоны списков
  ink: { bg: '#1f2a44', fg: '#f6efe2', acc: '#f0a24a', mut: '#b9c2d6', logo: 'color-winter' },
  cream: { bg: '#f4ecdf', fg: '#2c2433', acc: '#c2553a', mut: '#7a6a5c', logo: 'color-autumn' },
  sage: { bg: '#e3e8da', fg: '#25332a', acc: '#4f7a3e', mut: '#5f6f5a', logo: 'color-summer' },
  plum: { bg: '#2d1f33', fg: '#f6e9f0', acc: '#f2b84b', mut: '#c9b3cf', logo: 'white-only' },
  blush: { bg: '#f6e3dc', fg: '#3a2228', acc: '#b4405a', mut: '#8a6066', logo: 'color-spring' },
  teal: { bg: '#163f44', fg: '#eef5ef', acc: '#f2c14e', mut: '#a9c9c6', logo: 'color-winter' },
  sky: { bg: '#e2ebf3', fg: '#1d2b45', acc: '#2f5fb0', mut: '#5e6b80', logo: 'color-winter' },
  mustard: { bg: '#f2e2b8', fg: '#2f2416', acc: '#9c3b23', mut: '#7a6340', logo: 'color-autumn' },
};
const T = {
  // темы для рисования: арт сверху во всю ширину, плотный список в 2 колонки
  plist(p, n) {
    const t = TH[p.th || 'cream'], rows = Math.ceil(p.items.length / 2), maxH = p.items.length > 8 ? 700 : 780;
    const a = art(p.art, 920, maxH), titleH = p.h.length > 30 ? 160 : 100, avail = 1390 - 40 - a.h - 28 - 60 - titleH - 40;
    const fs_ = fit(avail, rows, 34, 24);
    return { fg: t.fg, mut: t.mut, logo: t.logo, css: `body{background:${t.bg};color:${t.fg}}
.ar{margin-top:40px;padding:12px;background:#fff;box-shadow:0 10px 28px rgba(0,0,0,.25)}.k{margin-top:30px;font:700 21px Karla;letter-spacing:.35em;color:${t.acc}}
.h{font:600 ${p.h.length > 30 ? 54 : 62}px/1.05 Fraunces;text-align:center;padding:0 60px;margin-top:10px}
.ls{flex:1;width:900px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;column-gap:34px;margin:22px 0 6px}
.ls div{display:flex;align-items:center;gap:14px;border-bottom:1.5px solid ${t.mut}55;font:500 ${fs_}px/1.15 Karla}
.ls b{flex:none;width:${fs_ + 14}px;height:${fs_ + 14}px;border-radius:50%;background:${t.acc};color:${t.bg};font:700 ${Math.round(fs_ * .6)}px Karla;display:flex;align-items:center;justify-content:center}`,
      html: `<div class="pg"><div class="ar"><div style="width:${a.w - 24}px;height:${Math.round((a.w - 24) / a.r)}px;${a.bg}"></div></div>
<div class="k">${esc(p.k || 'DRAWING PROMPTS')}</div><div class="h">${esc(p.h)}</div>
<div class="ls">${p.items.map((s, i) => `<div><b>${i + 1}</b><span>${esc(s)}</span></div>`).join('')}</div></div>` };
  },
  // темы на размытом фоне того же арта (для вертикальных артов)
  frost(p, n) {
    const rows = Math.ceil(p.items.length / 2), a = art(p.art, 900, 800), avail = 1390 - 46 - a.h - 40 - 210;
    const fs_ = fit(avail, rows, 34, 24);
    return { fg: '#fff', mut: '#f1ece4', logo: 'white-only', css: `body{background:#222}.bl{position:absolute;inset:-60px;background:url('${a.url}') center/cover;filter:blur(34px) brightness(.55) saturate(1.2)}
.ar{margin-top:46px;border:10px solid #fff;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.pn{flex:1;width:920px;margin:30px 0 8px;padding:24px 34px 14px;border-radius:26px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.35);backdrop-filter:blur(8px);display:flex;flex-direction:column;color:#fff}
.k{font:700 20px Karla;letter-spacing:.35em;color:#ffd98a;text-align:center}.h{font:400 italic ${p.h.length > 30 ? 50 : 58}px/1.05 Fraunces;text-align:center;margin:8px 0 10px}
.ls{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;column-gap:30px}.ls div{display:flex;align-items:center;gap:12px;border-top:1px solid rgba(255,255,255,.28);font:500 ${fs_}px/1.15 Karla}.ls b{color:#ffd98a;font:700 ${fs_}px Fraunces;min-width:${fs_ + 6}px}`,
      html: `<div class="bl"></div><div class="pg"><div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="pn"><div class="k">${esc(p.k || 'DRAWING PROMPTS')}</div><div class="h">${esc(p.h)}</div><div class="ls">${p.items.map((s, i) => `<div><b>${i + 1}</b><span>${esc(s)}</span></div>`).join('')}</div></div></div>` };
  },
  // лёгкая акварель: бумага, скотч, «краски» из арта, список с пятнами-пулями
  wc(p, n) {
    const c = cols(p.art).filter(x => lum(x[0]) < .86 && lum(x[0]) > .12).slice(0, 4), rows = Math.ceil(p.items.length / 2);
    const a = art(p.art, 900, p.items.length > 6 ? 720 : 800), avail = 1390 - 56 - a.h - 330;
    const fs_ = fit(avail, rows, 34, 24), blob = i => ['58% 42% 55% 45%/48% 60% 40% 52%', '45% 55% 40% 60%/55% 45% 58% 42%', '52% 48% 62% 38%/42% 55% 45% 58%', '40% 60% 50% 50%/60% 40% 55% 45%'][i % 4];
    return { fg: '#2b2a33', mut: '#6d665e', logo: 'color-spring', css: `body{background:#fbf8f2 radial-gradient(circle at 15% 20%,rgba(140,180,220,.10),transparent 40%) ,radial-gradient(circle at 85% 80%,rgba(240,160,140,.10),transparent 40%)}
.ar{margin-top:56px;position:relative;box-shadow:0 8px 22px rgba(60,50,40,.18)}.tp{position:absolute;width:130px;height:38px;background:rgba(236,222,180,.8);top:-18px}.tp.l{left:-30px;transform:rotate(-24deg)}.tp.r{right:-30px;transform:rotate(22deg)}
.k{margin-top:26px;font:700 44px Caveat;color:#c2553a}.h{font:600 ${p.h.length > 30 ? 50 : 58}px/1.05 Fraunces;text-align:center;padding:0 60px;margin-top:2px}
.pt{display:flex;gap:26px;margin-top:20px;align-items:center}.pt>i{font:700 30px Caveat;color:#6d665e}.pt div{display:flex;flex-direction:column;align-items:center}.pt span{width:70px;height:56px}.pt small{font:700 15px Karla;color:#6d665e;margin-top:4px}
.ls{flex:1;width:900px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;column-gap:34px;margin:14px 0 6px}.ls div{display:flex;align-items:center;gap:14px;font:500 ${fs_}px/1.15 Karla;border-bottom:1.5px dashed rgba(0,0,0,.12)}.ls b{flex:none;width:30px;height:26px}`,
      html: `<div class="pg"><div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"><i class="tp l"></i><i class="tp r"></i></div>
<div class="k">${esc(p.k || 'easy watercolor idea')}</div><div class="h">${esc(p.h)}</div>
<div class="pt"><i>colours:</i>${c.map(([h], i) => `<div><span style="background:${h};border-radius:${blob(i)}"></span><small>${h}</small></div>`).join('')}</div>
<div class="ls">${p.items.map((s, i) => `<div><b style="background:${c[i % c.length][0]};border-radius:${blob(i)}"></b><span>${esc(s)}</span></div>`).join('')}</div></div>` };
  },
  // арт-витрина: арт крупно, подпись и 6 цветов
  show(p, n) {
    const c = cols(p.art), a = art(p.art, 920, 960), dark = p.dark;
    return { fg: dark ? '#f3eee6' : '#2b2730', mut: dark ? '#bdb6c8' : '#756d68', logo: dark ? 'white-only' : 'color-autumn', css: `body{background:${dark ? '#1d1b24' : '#efe9df'};color:${dark ? '#f3eee6' : '#2b2730'}}
.ar{margin-top:${Math.max(44, (1000 - a.h) / 2 - 10)}px;box-shadow:0 18px 40px rgba(0,0,0,.35)}.k{margin-top:34px;font:700 20px Karla;letter-spacing:.35em;color:${dark ? '#e9b65a' : '#b5523a'}}
.h{font:600 ${p.h.length > 30 ? 52 : 60}px/1.05 Fraunces;text-align:center;padding:0 60px;margin-top:10px}.s{font:400 italic 30px/1.25 Fraunces;text-align:center;padding:0 90px;margin-top:12px;opacity:.85}
.dt{display:flex;gap:16px;margin-top:auto;margin-bottom:22px}.dt span{width:64px;height:64px;border-radius:50%;border:3px solid ${dark ? '#ffffff33' : '#ffffffaa'}}`,
      html: `<div class="pg"><div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="k">${esc(p.k || 'WATERCOLOR INSPIRATION')}</div><div class="h">${esc(p.h)}</div><div class="s">${esc(p.sub)}</div>
<div class="dt">${c.map(([h]) => `<span style="background:${h}"></span>`).join('')}</div></div>` };
  },
  // палитра: арт сверху, 6 плашек с именем и HEX
  pal(p, n) {
    const t = TH[p.th || 'cream'], c = cols(p.art), a = art(p.art, 920, 740);
    return { fg: t.fg, mut: t.mut, logo: t.logo, css: `body{background:${t.bg};color:${t.fg}}.ar{margin-top:40px;box-shadow:0 12px 30px rgba(0,0,0,.28)}
.k{margin-top:28px;font:700 21px Karla;letter-spacing:.35em;color:${t.acc}}.h{font:600 ${p.h.length > 28 ? 54 : 62}px/1.05 Fraunces;text-align:center;padding:0 60px;margin-top:8px}
.sw{flex:1;width:920px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:18px;margin:24px 0 8px}.sw div{display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.12)}
.sw span{flex:1}.sw p{padding:8px 14px 10px;color:#2b2730;font:600 24px/1.1 Fraunces}.sw small{display:block;font:700 18px Karla;letter-spacing:.05em;color:#7a716a;margin-top:2px}`,
      html: `<div class="pg"><div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="k">${esc(p.k || 'COLOR PALETTE · 6 HEX CODES')}</div><div class="h">${esc(p.h)}</div>
<div class="sw">${c.map(([h, nm]) => `<div><span style="background:${h}"></span><p>${esc(nm)}<small>${h}</small></p></div>`).join('')}</div></div>` };
  },
  // Royalberry: фиолетово-красный бархат, ягоды-цвета
  royal(p, n) {
    const c = cols(p.art), a = art(p.art, 920, 760);
    return { fg: '#f7e6ee', mut: '#e7b9cc', logo: 'white-only', css: `body{background:linear-gradient(165deg,#4a1650,#7a1838 75%,#5a1230);color:#f7e6ee}
.k{margin-top:40px;font:700 21px Karla;letter-spacing:.45em;color:#f3b6c9}.h{font:400 italic ${p.h.length > 26 ? 60 : 70}px/1 'Bodoni Moda';text-align:center;padding:0 60px;margin-top:8px}
.ar{margin-top:24px;border:3px solid #e9b96e;box-shadow:0 18px 44px rgba(0,0,0,.45)}
.sw{flex:1;width:920px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:16px;margin:26px 0 8px}.sw div{display:flex;flex-direction:column;border-radius:18px;overflow:hidden;border:2px solid rgba(255,255,255,.25)}
.sw span{flex:1}.sw p{background:rgba(30,6,24,.55);padding:8px 14px 10px;font:400 italic 26px/1.1 'Bodoni Moda'}.sw small{display:block;font:700 18px Karla;font-style:normal;letter-spacing:.06em;color:#f3b6c9;margin-top:3px}`,
      html: `<div class="pg"><div class="k">ROYALBERRY PALETTE</div><div class="h">${esc(p.h)}</div>
<div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="sw">${c.map(([hx, nm]) => `<div><span style="background:${hx}"></span><p>${esc(nm)}<small>${hx}</small></p></div>`).join('')}</div></div>` };
  },
  // Palazzo Pop: витраж — свинцовые переплёты, цвета-стёкла
  glass(p, n) {
    const c = cols(p.art), a = art(p.art, 840, 680);
    return { fg: '#f3ead8', mut: '#d9c9a6', logo: 'white-only', css: `body{background:#17151f;color:#f3ead8}
.k{margin-top:44px;font:700 21px Karla;letter-spacing:.45em;color:#e8c46a}.h{font:400 ${p.h.length > 26 ? 60 : 70}px/1.02 Limelight;text-align:center;padding:0 50px;margin-top:10px;color:#f3ead8}
.ar{margin-top:28px;padding:16px;background:#0c0b10;border-radius:${ARCH(a) + 16}px ${ARCH(a) + 16}px 10px 10px;box-shadow:0 0 0 4px #e8c46a55,0 0 60px rgba(232,196,106,.25)}.ar div{border-radius:${ARCH(a)}px ${ARCH(a)}px 4px 4px}
.sw{flex:1;width:900px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:0;margin:26px 0 6px;border:9px solid #0c0b10;background:#0c0b10}
.sw div{position:relative;border:6px solid #0c0b10;display:flex;flex-direction:column;justify-content:flex-end}.sw div:before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.38),transparent 45%,rgba(0,0,0,.25))}
.sw p{position:relative;background:#0c0b10;padding:6px 12px 8px;font:400 22px/1.1 Limelight;color:#f3ead8}.sw small{font:700 17px Karla;letter-spacing:.06em;color:#e8c46a;margin-left:8px}`,
      html: `<div class="pg"><div class="k">PALAZZO POP · JEWEL TONES</div><div class="h">${esc(p.h)}</div>
<div class="ar"><div style="width:${a.w}px;height:${a.h}px;${a.bg}"></div></div>
<div class="sw">${c.map(([hx, nm]) => `<div style="background:${hx}"><p>${esc(nm)}<small>${hx}</small></p></div>`).join('')}</div></div>` };
  },
  // Pigeon Aesthetic (Wing Woman): кремовая бумага, перья, подпись и 3 идеи
  wing(p, n) {
    const a = art(p.art, 940, 900);
    const fe = (x, y, r, s, col) => `<svg class="fe" style="left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${s})" width="60" height="230" viewBox="0 0 60 230"><path d="M30 4C52 40 56 110 36 196L30 226 24 196C4 110 8 40 30 4Z" fill="${col}"/><path d="M30 20V226" stroke="#4b4652" stroke-width="2"/>${[50, 80, 110, 140].map(y => `<path d="M30 ${y}L${y % 60 ? 50 : 10} ${y - 18}" stroke="#f1ebe0" stroke-width="3"/>`).join('')}</svg>`;
    return { fg: '#2f2b36', mut: '#6f6878', logo: 'color-purple', css: `body{background:#f1ebe0;color:#2f2b36}.fe{position:absolute;opacity:.9}
.pg{justify-content:space-evenly}.k{font:700 22px Karla;letter-spacing:.5em;color:#6b7f8e}.ar{padding:14px;background:#fff;box-shadow:0 14px 34px rgba(60,50,70,.22)}
.h{font:500 italic ${p.h.length > 28 ? 58 : 68}px/1.02 'Cormorant Garamond';text-align:center;padding:0 70px}.s{font:500 30px/1.3 Karla;color:#5d5866;text-align:center;padding:0 90px}
.dr{width:880px;border-top:1.5px solid #b9b0c4;padding-top:14px;display:flex;justify-content:space-between;gap:20px}.dr b{font:700 18px Karla;letter-spacing:.3em;color:#8a6f9e;white-space:nowrap;padding-top:6px}.dr span{font:500 italic 36px/1.1 'Cormorant Garamond';text-align:center;flex:1}`,
      html: `${fe(22, 40, -18, 1, '#9fa8b6')}${fe(905, 30, 16, .85, '#8a9e94')}${fe(930, 1210, 200, .7, '#a493b4')}
<div class="pg"><div class="k">PIGEON AESTHETIC</div><div class="ar"><div style="width:${a.w - 28}px;height:${Math.round((a.w - 28) / a.r)}px;${a.bg}"></div></div>
<div class="h">${esc(p.h)}</div><div class="s">${esc(p.sub)}</div>
<div class="dr"><b>DRAW YOUR OWN</b>${p.items.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>` };
  },
  // Pixiedusted: ночная сказка, золотая арка, искры
  fairy(p, n) {
    const rows = Math.ceil(p.items.length / 2), a = art(p.art, 820, 720), avail = 1390 - 140 - a.h - 160;
    const fs_ = fit(avail, rows, 34, 24);
    let sp = ''; for (let i = 0; i < 46; i++) { const x = (i * 197) % 1000, y = (i * 331) % 1380, s = 3 + (i % 4) * 2; sp += `<i style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${.35 + (i % 5) * .13}"></i>`; }
    return { fg: '#f6ecd2', mut: '#d8c48f', logo: 'white-only', css: `body{background:radial-gradient(circle at 50% 30%,#3a3470,transparent 65%),linear-gradient(180deg,#141a3a,#251d4a);color:#f6ecd2}
.sp i{position:absolute;border-radius:50%;background:#ffe9a8;box-shadow:0 0 10px #ffd86b}
.k{margin-top:44px;font:400 26px 'IM Fell English';letter-spacing:.3em;color:#e6c46e}.h{font:400 ${p.h.length > 28 ? 56 : 66}px/1.02 'IM Fell English';text-align:center;padding:0 60px;margin-top:6px;color:#fff3d2}
.ar{margin-top:22px;padding:10px;border:3px solid #e6c46e;border-radius:${ARCH(a) + 10}px ${ARCH(a) + 10}px 14px 14px;box-shadow:0 0 50px rgba(255,216,107,.3)}.ar div{border-radius:${ARCH(a)}px ${ARCH(a)}px 6px 6px}
.ls{flex:1;width:880px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;column-gap:34px;margin:20px 0 6px}.ls div{display:flex;align-items:center;gap:12px;font:400 italic ${fs_ + 2}px/1.12 'IM Fell English';border-bottom:1px solid rgba(230,196,110,.3)}.ls b{color:#e6c46e;font-style:normal}`,
      html: `<div class="sp">${sp}</div><div class="pg"><div class="k">✦ ${esc(p.k || 'ONCE UPON A SKETCHBOOK')} ✦</div><div class="h">${esc(p.h)}</div>
<div class="ar"><div style="width:${a.w}px;height:${a.h}px;${a.bg}"></div></div>
<div class="ls">${p.items.map(s => `<div><b>✦</b><span>${esc(s)}</span></div>`).join('')}</div></div>` };
  },
};

// палитры — любимый стиль Алины (как pins12: арт сверху во всю ширину уходит в тёмный фон, крупное имя, 6 плашек)
const CLS_BG = { royal: '#2E1426', glass: '#1E1A2A', pal: '#2A1B1E' };
const CLS_K = { royal: 'ROYALBERRY PALETTE', glass: 'PALAZZO POP PALETTE', pal: 'COLOR PALETTE' };
function cls(p, n) {
  const bg = CLS_BG[p.t], c = cols(p.art), file_ = art(p.art, 1000, 1000).url, k = p.t === 'pal' ? (p.k && /PIGEON|BIRD/.test(p.k) ? 'PIGEON PALETTE' : 'COLOR PALETTE') : CLS_K[p.t];
  return { fg: '#F6ECDF', mut: '#BFAEA6', logo: 'white-only', css: `body{background:${bg};color:#F6ECDF}
.ptop{position:absolute;left:0;right:0;top:0;height:780px}.ptop div{width:100%;height:100%;background:url('${file_}') ${p.pos || '50% 50%'}/cover no-repeat}
.ptop:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,${bg}00 52%,${bg}bf 80%,${bg})}
.pl{position:absolute;left:70px;right:70px;top:680px}.ptag{font:700 26px Karla;letter-spacing:.24em;color:#E0A13A}
h1{font:600 ${p.h.length > 18 ? 68 : 80}px/1.02 Fraunces;letter-spacing:-.03em;margin-top:12px}
.sw{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 22px;margin-top:40px}.sw .c div{height:118px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.sw b{display:block;font:700 26px Karla;margin-top:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sw span{display:block;font:500 21px Karla;color:#BFAEA6;letter-spacing:.06em;margin-top:6px}
.by{position:absolute;left:70px;bottom:128px;font:italic 400 30px Fraunces;color:#BFAEA6}`,
    html: `<div class="ptop"><div></div></div><div class="pl"><div class="ptag">${k}</div><h1>${esc(p.h)}</h1>
<div class="sw">${c.map(([hx, nm]) => `<div class="c"><div style="background:${hx}"></div><b>${esc(nm)}</b><span>${hx}</span></div>`).join('')}</div></div>
<div class="by">${esc(p.by || (A[p.art][0].startsWith('sketchbook/') ? 'sketchbook by Pigeon Polly' : 'art by Pigeon Polly'))}</div>` };
}
T.pal = T.royal = T.glass = cls;
// открытый список на месяц / 30 тем (как №190 «Cozy November», «31 winter evening things to draw» — лучше всего набирают)
const GT = { ink: ['#1E2638', '#2A3449', '#9FB4D9'], brown: ['#2B1F1C', '#3A2B26', '#E6B04A'], plum: ['#2A1A2C', '#3A2840', '#F2A7C3'], teal: ['#14302F', '#1F4240', '#F2C14E'] };
T.popen = (p, n) => {
  const [bg, card, acc] = GT[p.th || 'brown'], N = p.items.length, rows = Math.ceil(N / 5), top = 640, ch = Math.floor((1390 - top - 20 - (rows - 1) * 10) / rows);
  const a = art(p.art, 1000, 1000);
  return { fg: '#F6ECDF', mut: '#BFAEA6', logo: 'white-only', css: `body{background:${bg};color:#F6ECDF}
.tp{position:absolute;left:0;right:0;top:0;height:470px;background:url('${a.url}') ${p.pos || '50% 50%'}/cover no-repeat}.tp:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,${bg}00 35%,${bg})}
.hd{position:absolute;left:56px;right:56px;top:395px}.pill{display:inline-block;background:#F6ECDF;color:${bg};font:700 22px Karla;letter-spacing:.24em;padding:12px 24px;border-radius:30px}
h1{font:600 ${p.h.join('').length > 34 ? 62 : 70}px/1.02 Fraunces;letter-spacing:-.02em;margin-top:18px}h1 i{font-style:italic;font-weight:400;color:${acc}}
.gr{position:absolute;left:44px;right:44px;top:${top}px;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:${ch}px;gap:10px}
.gr div{background:${card};border-radius:10px;padding:8px 11px;overflow:hidden}.gr b{display:block;font:italic 400 ${ch > 118 ? 30 : 25}px/1 Fraunces;color:${acc}}.gr span{display:block;font:500 ${ch > 118 ? 23 : 21}px/1.12 Karla;margin-top:${ch > 118 ? 8 : 5}px}`,
    html: `<div class="tp"></div><div class="hd"><span class="pill">${esc(p.kick)}</span><h1>${esc(p.h[0])}<i>${esc(p.h[1])}</i>${esc(p.h[2])}</h1></div>
<div class="gr">${p.items.map((q, i) => `<div><b>${i + 1}</b><span>${esc(q)}</span></div>`).join('')}</div>` };
};
// история на 30 дней: как popen, но «day N»; на пине 5 дней под блюром (HIDE), полная версия (p.full) — без блюра, для /freebies/
const HIDE = [5, 11, 17, 23, 29];
T.pstory = (p, n) => {
  const [bg, card, acc] = GT[p.th || 'brown'], top = 652, ch = Math.floor((1390 - top - 20 - 50) / 6);
  const a = art(p.art, 1000, 1000);
  return { fg: '#F6ECDF', mut: '#BFAEA6', logo: 'white-only', css: `body{background:${bg};color:#F6ECDF}
.tp{position:absolute;left:0;right:0;top:0;height:470px;background:url('${a.url}') ${p.pos || '50% 50%'}/cover no-repeat}.tp:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,${bg}00 35%,${bg})}
.hd{position:absolute;left:56px;right:56px;top:395px}.pill{display:inline-block;background:#F6ECDF;color:${bg};font:700 22px Karla;letter-spacing:.24em;padding:12px 24px;border-radius:30px}
h1{font:600 ${p.h.join('').length > 30 ? 60 : 68}px/1.02 Fraunces;letter-spacing:-.02em;margin-top:18px}h1 i{font-style:italic;font-weight:400;color:${acc}}
.hint{position:absolute;left:56px;right:56px;top:${top - 44}px;font:italic 400 25px Fraunces;color:${acc}}
.gr{position:absolute;left:44px;right:44px;top:${top}px;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:${ch}px;gap:10px}
.gr div{background:${card};border-radius:10px;padding:8px 11px;overflow:hidden;position:relative}.gr b{display:block;font:italic 400 23px/1 Fraunces;color:${acc}}.gr span{display:block;font:500 21px/1.12 Karla;margin-top:5px}
.gr .hz span{filter:blur(7px);opacity:.8}.gr .hz:after{content:'?';position:absolute;right:12px;bottom:6px;font:italic 400 34px Fraunces;color:${acc};opacity:.9}`,
    html: `<div class="tp"></div><div class="hd"><span class="pill">${esc(p.kick)}</span><h1>${esc(p.h[0])}<i>${esc(p.h[1])}</i>${esc(p.h[2])}</h1></div>
<p class="hint">${p.full ? 'one scene a day · draw it your way' : '5 days are hidden · full list free on pigeonpolly.com'}</p>
<div class="gr">${p.items.map((q, i) => `<div${!p.full && HIDE.includes(i) ? ' class="hz"' : ''}><b>day ${i + 1}</b><span>${esc(q)}</span></div>`).join('')}</div>` };
};
const BOARDS = [...D.BOARDS, 'Pigeon Aesthetic'];
const PAL = new Set(['pal', 'royal', 'glass']);
const CARDS = D.cards.map((p, i) => {
  const n = D.START + i; if (!T[p.t]) throw new Error(`card ${n}: нет шаблона ${p.t}`);
  if (p.title.length > 100) throw new Error(`card ${n}: заголовок ${p.title.length}`);
  if (!BOARDS.includes(p.board)) throw new Error(`card ${n}: нет доски ${p.board}`);
  let path_ = p.path; if (!path_ && PAL.has(p.t)) { const k = palOf(p.art); path_ = k ? '/palettes/#' + k.key : '/palettes/'; }
  if (!path_) throw new Error(`card ${n}: нет ссылки`);
  const [pp, hash] = path_.split('#');
  const link = `https://www.pigeonpolly.com${pp}${pp.includes('?') ? '&' : '?'}utm_source=pinterest&utm_medium=social&utm_campaign=${CAMP}&utm_content=card-${n}${hash ? '#' + hash : ''}`;
  return { n, p, file: `card-${String(n).padStart(4, '0')}.jpg`, ru: p.ru, type: p.ntype, season: p.season || 'Круглый год', hol: p.hol || 'Без привязки к празднику', title: p.title, desc: p.desc, alt: p.alt || `${A[p.art][2]} by Pigeon Polly`, board: p.board, link, tpl: p.t, art: p.art };
});
if (require.main === module) (async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1000, height: 1500 } });
  const out = path.join(ROOT, 'site/images/social'); const tmp = path.join(out, '_w.html'), only = process.argv.slice(2).map(Number);
  const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&family=Caveat:wght@700&family=IM+Fell+English:ital@0;1&family=Limelight&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap">';
  for (const c of CARDS) {
    if (only.length && !only.includes(c.n)) continue;
    const r = T[c.p.t](c.p, c.n);
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE}${r.css}</style></head><body>${r.html}${foot(c.n, r.fg, r.mut, r.logo)}</body></html>`);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
    const chk = await page.evaluate(() => { const ft = document.querySelector('.ft').getBoundingClientRect().top; let m = 0; document.querySelectorAll('.pg > *').forEach(e => { m = Math.max(m, e.getBoundingClientRect().bottom); }); let ov = 0; document.querySelectorAll('.ls div, .sw p, .dr span, .gr div').forEach(e => { if (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2) ov++; }); return [m - ft, ov]; });
    if (chk[0] > 2) console.log('⚠ card', c.n, c.p.t, 'наезжает на подвал на', Math.round(chk[0]));
    if (chk[1]) console.log('⚠ card', c.n, c.p.t, 'текст не влез в', chk[1]);
    await page.screenshot({ path: path.join(out, c.file), type: 'jpeg', quality: 86 });
  }
  fs.unlinkSync(tmp);
  // полные версии историй (без блюра) → /freebies/ «Drawing lists»: 1600×2400 + превью 480×720, список в freebies.json (cal.js его сохраняет)
  const ST = CARDS.filter(c => c.p.t === 'pstory');
  if (ST.length) {
    const big = await b.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1.6 }), sm = await b.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 0.48 });
    const fo = path.join(ROOT, 'site/images/freebies/list'); fs.mkdirSync(path.join(fo, 't'), { recursive: true });
    for (const c of ST) {
      if (only.length && !only.includes(c.n)) continue;
      const r = T.pstory({ ...c.p, full: 1 }, c.n);
      fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE}${r.css}</style></head><body>${r.html}${foot('', r.fg, r.mut, r.logo)}</body></html>`);
      for (const [pg, f] of [[big, path.join(fo, c.p.id + '.jpg')], [sm, path.join(fo, 't', c.p.id + '.jpg')]]) {
        await pg.goto('file://' + tmp, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
        await pg.screenshot({ path: f, type: 'jpeg', quality: 88 }); }
    }
    fs.unlinkSync(tmp);
    const fj = path.join(ROOT, 'site/assets/freebies.json'), FJ = JSON.parse(fs.readFileSync(fj, 'utf8'));
    FJ.list = ST.map(c => ({ id: 'list-' + c.p.id, t: Array(3).fill(c.p.h.join('').trim()), full: `/images/freebies/list/${c.p.id}.jpg`, th: `/images/freebies/list/t/${c.p.id}.jpg` }));
    fs.writeFileSync(fj, JSON.stringify(FJ));
  }
  if (!only.length) fs.writeFileSync(path.join(__dirname, CAMP + '.json'), JSON.stringify(CARDS.map(({ p, ...x }) => x), null, 1));
  await b.close();
})();
module.exports = { CARDS };
