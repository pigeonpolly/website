// Контент-завод №151–345 (Алина 04.12.2026): 13 новых стилей пинов по Pinterest Predicts 2026 × 15 пинов.
// Стили — docs/growth.md («Стили 2027»): марка, атлас, поэт, афиша, карта, настолка, ар-деко, мармелад, космос, глитч, парфюм, семена, журнал 80-х.
// node tools/pins/scf2612t.js [номер…] → site/images/social/card-NNNN.jpg + tools/pins/scf2612t.json
// Данные — scf2612t-data.js, арты — scf2612t-arts.js, цвета артов — scf2612t-cols.json (scf2612t_cols.py).
// Арт не режем: рамка любой формы строится по пропорциям картинки (fit), обрезаются только углы формы.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const D = require('./scf2612t-data.js'), A = require('./scf2612t-arts.js'), COLS = require('./scf2612t-cols.json');
const CAMP = 'scf2612t';
const file = k => k.startsWith('s/') ? path.join(ROOT, 'site/images/social/src', k.slice(2)) : path.join(ROOT, 'site/images', k);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const dims = k => { const b = fs.readFileSync(file(k)); if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; let i = 2; while (i < b.length) { const m = b[i + 1], l = b.readUInt16BE(i + 2); if (m >= 0xC0 && m <= 0xC2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l; } };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
// арт: размер по пропорциям в пределах mw×mh, background — вся картинка
function art(key, mw, mh) {
  const a = A[key]; if (!a) throw new Error('нет арта ' + key);
  const [W, H] = dims(a[0]), r = W / H; let w = mw, h = w / r; if (h > mh) { h = mh; w = h * r; }
  return { w: Math.round(w), h: Math.round(h), bg: `background:url('file://${file(a[0])}') center/cover no-repeat`, alt: a[2] };
}
const lum = h => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
const cols = (key, n = 6, strict) => { const c = COLS[key]; if (!c || (strict && c.length < n)) throw new Error(`мало цветов у ${key}`); if (c.length < n) return Array.from({ length: n }, (_, i) => c[i % c.length]); if (c.length === n) return c; const out = []; for (let i = 0; i < n; i++) out.push(c[Math.round(i * (c.length - 1) / (n - 1))]); return out; };
const foot = (n, fg, mut, logo) => `<div class="ft" style="color:${fg}"><div class="no">${n}</div><div class="ad" style="color:${mut}">pigeonpolly.com</div><img class="lg" src="file://${ROOT}/site/images/logo/v3/pigeon-polly-${logo}-transparent-4000.png"></div>`;
const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1000px;height:1500px;overflow:hidden}body{position:relative;font-family:Karla,sans-serif}
.ft{position:absolute;left:40px;right:40px;bottom:24px;height:70px;display:flex;align-items:center;z-index:9}.ft .no{font:500 19px Karla;opacity:.35}.ft .ad{margin-left:auto;font:500 19px Karla;opacity:.85;margin-right:12px}.ft .lg{width:70px;height:70px;opacity:.92}
.pg{position:absolute;left:0;right:0;top:0;bottom:110px;display:flex;flex-direction:column;align-items:center}`;

// ── шаблоны: (p, n) → {css, html, fg, mut, logo}
const T = {
  // 1 Почтовая марка — темы для рисования
  stamp(p, n) {
    const [W0, H0] = dims(A[p.art][0]), a = art(p.art, W0 > H0 ? 800 : 500, 450), c = cols(p.art);
    return { fg: '#2b2a3a', mut: '#5a5560', logo: 'color-autumn', css: `body{background:#d8bf98 repeating-linear-gradient(115deg,rgba(255,255,255,.06) 0 4px,transparent 4px 12px)}
.env{position:absolute;inset:46px 40px 118px;background:#f4ead8;border-radius:8px;box-shadow:0 10px 30px rgba(60,40,10,.22);overflow:hidden}
.air{position:absolute;left:0;right:0;top:0;height:22px;background:repeating-linear-gradient(45deg,#b8372e 0 26px,#f4ead8 26px 52px,#2f4f8a 52px 78px,#f4ead8 78px 104px)}
.st{position:absolute;left:66px;top:84px;padding:20px;background:radial-gradient(circle,#f4ead8 0 7px,transparent 7.5px) -10px -10px/20px 20px,#fff;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25));transform:rotate(-2deg)}
.st .im{position:relative}.st .val{position:absolute;right:12px;bottom:8px;font:700 30px Fraunces;color:#fff;text-shadow:0 1px 4px #000}
.pm{position:absolute;width:250px;height:250px;border:5px solid rgba(40,40,80,.55);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-14deg);font:700 22px Karla;letter-spacing:.2em;color:rgba(40,40,80,.65);text-align:center;line-height:1.5}
.wav{position:absolute;height:90px;width:330px;background:repeating-linear-gradient(180deg,transparent 0 15px,rgba(40,40,80,.45) 15px 19px);-webkit-mask:linear-gradient(90deg,#000 60%,transparent)}
.tx{position:absolute;left:84px;right:76px}.dear{font:700 50px Caveat;color:#2f3b6b}.tt{font:600 58px/1.05 Fraunces;color:#2b2a3a;margin:6px 0 16px}
.li{font:700 46px/1.12 Caveat;color:#2f3b6b;display:flex;gap:14px;padding:8px 0;border-bottom:2px dashed rgba(47,59,107,.18)}.li b{min-width:34px;color:#b8372e}
.mini{position:absolute;left:84px;right:76px;bottom:28px;display:flex;justify-content:space-between}
.mini div{width:118px;background:radial-gradient(circle,#f4ead8 0 4px,transparent 4.5px) -5px -5px/10px 10px,#fff;padding:9px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))}.mini span{display:block;height:66px}.mini b{display:block;font:700 15px Karla;text-align:center;margin-top:6px;color:#444;letter-spacing:.04em}`,
      html: (() => { const right = 66 + a.w + 40 < 690; const ty = 84 + a.h + 50; return `<div class="env"><div class="air"></div>
<div class="st"><div class="im" style="width:${a.w}px;height:${a.h}px;${a.bg}"><div class="val">${p.val || '25'}</div></div></div>
<div class="pm" style="${right ? `left:${66 + a.w + 50}px;top:120px` : `right:24px;top:${ty - 190}px;width:200px;height:200px;font-size:18px`}">PIGEON<br>POST<br>· ${esc(p.place || 'RIGA')} ·</div>
${right ? `<div class="wav" style="left:${66 + a.w + 40}px;top:400px"></div>` : ''}
<div class="tx" style="top:${right ? 84 + a.h + 46 : ty}px"><div class="dear">Dear fellow artist, draw…</div><div class="tt">${esc(p.h)}</div>${p.items.map((s, i) => `<div class="li"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="mini">${c.map(([h]) => `<div><span style="background:${h}"></span><b>${h}</b></div>`).join('')}</div></div>`; })() };
  },
  // 2 Атлас-определитель — палитра
  atlas(p, n) {
    const a = art(p.art, 820, 660), c = cols(p.art, 6, 1);
    return { fg: '#3b2e22', mut: '#6e5a43', logo: 'brown-only', css: `body{background:#efe6d2}.bd{position:absolute;inset:26px 26px 108px;border:3px solid #6e5a43}.bd2{position:absolute;inset:36px 36px 118px;border:1.2px solid #6e5a43}
.k{font:700 20px Karla;letter-spacing:.4em;text-transform:uppercase;margin-top:74px;color:#6e5a43}.lat{font:400 italic 64px/1.05 Fraunces;text-align:center;margin-top:14px;padding:0 70px}.com{font:500 27px Karla;margin-top:12px;text-align:center;padding:0 90px;color:#5a4836}
.ov{margin-top:34px;border-radius:50%;border:3px solid #6e5a43;box-shadow:0 0 0 12px #efe6d2,0 0 0 14px #6e5a43}
.fig{font:400 italic 24px Fraunces;margin-top:28px;color:#5a4836}
.sp{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;width:880px;margin-top:auto;margin-bottom:auto}.sp div{text-align:center;position:relative}
.sp span{display:block;width:110px;height:110px;margin:18px auto 20px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:1.5px solid rgba(0,0,0,.18)}
.sp i{position:absolute;left:50%;top:4px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#b8372e;box-shadow:0 1px 2px #0006}
.sp b{display:block;font:400 italic 25px/1.1 Fraunces}.sp small{display:block;font:700 18px Karla;letter-spacing:.06em;margin-top:4px;color:#6e5a43}`,
      html: `<div class="bd"></div><div class="bd2"></div><div class="pg"><div class="k">Plate ${ROMAN[(n - 1) % 8] || 'I'} · ${esc(p.kick || 'Colour specimens')}</div><div class="lat">${esc(p.lat)}</div><div class="com">${esc(p.h)}</div>
<div class="ov" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="fig">${esc(p.fig)}</div>
<div class="sp">${c.map(([h, nm]) => `<div><i></i><span style="background:${h}"></span><b>${esc(nm)}</b><small>${h}</small></div>`).join('')}</div></div>` };
  },
  // 3 Страница поэта — темы
  poet(p, n) {
    const a = art(p.art, 640, 520);
    return { fg: '#222', mut: '#555', logo: 'black-only', css: `body{background:#f7f2e7;font-family:'Special Elite'}.lines{position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 68px,rgba(80,110,160,.2) 68px 70px)}.marg{position:absolute;top:0;bottom:0;left:96px;width:3px;background:rgba(190,60,60,.35)}
.ph{position:absolute;right:56px;top:60px;background:#fff;padding:16px 16px 54px;transform:rotate(3deg);box-shadow:0 8px 22px rgba(0,0,0,.22)}.ph .cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:700 30px Caveat;color:#444}
.tape{position:absolute;width:150px;height:44px;background:rgba(235,220,170,.78);top:-20px;left:50%;margin-left:-75px;transform:rotate(-5deg)}
.note{position:absolute;left:126px;width:${Math.max(180, 1000 - 56 - a.w - 32 - 150)}px;top:${80}px;font-size:24px;line-height:57px;color:#444}
.h{position:absolute;left:126px;right:56px;font:400 italic 70px/1.02 Fraunces}
.ol{position:absolute;left:126px;right:56px;font-size:40px;line-height:1.2}.ol div{padding:19px 0}.ol div{display:flex;gap:18px}.ol b{font-weight:400;min-width:62px;color:#8a2c2c}.ol .s{text-decoration:line-through;opacity:.5}
.blot{position:absolute;width:110px;height:90px;background:#1d2340;border-radius:48% 52% 40% 60%/55% 45% 55% 45%;opacity:.88}.blot:after{content:'';position:absolute;width:22px;height:22px;border-radius:50%;background:#1d2340;left:118px;top:20px}
.ring{position:absolute;width:250px;height:250px;border-radius:50%;border:12px solid rgba(150,100,50,.15);left:-70px;bottom:150px}`,
      html: (() => { const hy = 60 + a.h + 100; const ly = hy + (p.h.length > 24 ? 170 : 100); return `<div class="lines"></div><div class="marg"></div><div class="ring"></div>
<div class="ph"><div class="tape"></div><div style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="cap">${esc(p.cap || 'from my sketchbook')}</div></div>
${1000 - 56 - a.w - 32 > 300 ? `<div class="note">${esc(p.note || '')}</div>` : ''}
<div class="h" style="top:${hy}px">${esc(p.h)}</div>
<div class="ol" style="top:${ly}px">${p.items.map((s, i) => `<div${p.strike === i ? ' class="s"' : ''}><b>${ROMAN[i]}.</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="blot" style="right:120px;bottom:160px"></div>`; })() };
  },
  // 4 Афиша цирка/театра — темы как номера программы
  playbill(p, n) {
    const a = art(p.art, 640, 500);
    return { fg: '#2a1a14', mut: '#6b4a3a', logo: 'color-autumn', css: `body{background:#f1e4cc}.tent{position:absolute;top:0;left:0;right:0;height:150px;background:repeating-linear-gradient(90deg,#b3262b 0 62px,#f1e4cc 62px 124px);-webkit-mask:radial-gradient(circle at 31px 150px,transparent 30px,#000 31px) 0 0/62px 100%}
.k{margin-top:168px;font:700 22px Karla;letter-spacing:.44em}.t{font:400 ${p.h.length > 16 ? 92 : 112}px/.95 'Abril Fatface';color:#b3262b;text-align:center;margin-top:12px;padding:0 50px}.sub{font:400 italic 32px Fraunces;margin-top:12px;text-align:center;padding:0 80px}
.arch{margin-top:28px;border-radius:${a.w / 2}px ${a.w / 2}px 10px 10px;border:9px solid #2a1a14;box-shadow:0 0 0 9px #f1e4cc,0 0 0 15px #c9a14a}
.acts{width:880px;flex:1;margin:20px 0;display:grid;grid-template-columns:1fr 1fr;gap:0 34px;align-content:space-evenly}.acts div{font:500 32px/1.15 Karla;display:flex;gap:12px;padding:12px 0;border-bottom:2px dotted #c9a14a}.acts b{font:400 30px 'Abril Fatface';color:#b3262b;min-width:86px}
.tix{width:880px;height:84px;margin-bottom:8px;background:#b3262b;color:#f1e4cc;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font:700 22px Karla;letter-spacing:.24em;-webkit-mask:radial-gradient(circle at 0 50%,transparent 18px,#000 19px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 18px,#000 19px) right/51% 100% no-repeat}.tix i{font:400 34px 'Abril Fatface';font-style:normal;letter-spacing:0}
.star{position:absolute;font-size:44px;color:#c9a14a}`,
      html: `<div class="tent"></div><div class="pg"><div class="k">PIGEON POLLY PRESENTS</div><div class="t">${esc(p.h)}</div><div class="sub">${esc(p.sub)}</div>
<div class="arch" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="acts">${p.items.map((s, i) => `<div><b>Act ${ROMAN[i]}</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="tix"><span>ADMIT ONE</span><i>Nº ${n}</i><span>DRAW ALONG</span></div></div><div class="star" style="left:60px;top:560px">★</div><div class="star" style="right:60px;top:560px">★</div>` };
  },
  // 7 Сказочная карта — места для рисования
  map(p, n) {
    const a = art(p.art, 860, 620);
    return { fg: '#3a2c1c', mut: '#6a5438', logo: 'brown-only', css: `body{background:radial-gradient(ellipse at center,#efe3c6 40%,#d6c29a 100%)}
.t{font:400 70px/1 'IM Fell English';margin-top:66px;text-align:center;padding:0 60px}.s{font:400 italic 31px 'IM Fell English';margin-top:10px;color:#6a5438}
.vg{margin-top:26px;-webkit-mask:radial-gradient(ellipse 50% 50% at center,#000 72%,transparent 100%)}
.path{width:820px;height:40px;margin-top:6px;border-top:5px dashed #8a3b2a;border-radius:50%}
.pl{width:880px;flex:1;margin-bottom:10px;display:grid;grid-template-columns:1fr 1fr;gap:0 36px;align-content:space-evenly}.pl div{font:400 37px/1.15 'IM Fell English';display:flex;gap:14px;padding:12px 0;border-bottom:1px solid rgba(90,70,40,.3)}.pl b{font-weight:400;color:#8a3b2a;min-width:52px}
.rose{position:absolute;right:52px;top:46px;width:120px;height:120px;opacity:.55}`,
      html: `<svg class="rose" viewBox="0 0 100 100"><g fill="#5a4426"><polygon points="50,0 56,44 50,50 44,44"/><polygon points="50,100 56,56 50,50 44,56" opacity=".6"/><polygon points="0,50 44,44 50,50 44,56" opacity=".6"/><polygon points="100,50 56,44 50,50 56,56"/></g><circle cx="50" cy="50" r="30" fill="none" stroke="#5a4426" stroke-width="1.5"/><text x="50" y="16" font-size="12" text-anchor="middle" fill="#5a4426">N</text></svg>
<div class="pg"><div class="t">${esc(p.h)}</div><div class="s">${esc(p.sub || 'a map of drawing places')}</div>
<div class="vg" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="path"></div>
<div class="pl">${p.items.map((s, i) => `<div><b>${ROMAN[i]}.</b><span>${esc(s)}</span></div>`).join('')}</div></div>` };
  },
  // 8 Настольная игра 70-х — клетки-темы
  board(p, n) {
    const a = art(p.art, 640, 520), c = cols(p.art);
    return { fg: '#2a2320', mut: '#5b4c44', logo: 'color-summer', css: `body{background:#f6ecd6}.rb{position:absolute;left:-200px;top:-40px;width:1500px;height:120px;transform:rotate(-8deg);background:linear-gradient(180deg,#e2492f 0 20%,#f08a24 20% 40%,#f2c12e 40% 60%,#5aa469 60% 80%,#3d6fb6 80%)}
.t{font:400 96px/1 Shrikhand;color:#e2492f;text-shadow:5px 5px 0 #2a2320;margin-top:118px;text-align:center;padding:0 40px}.s{font:700 24px Karla;letter-spacing:.3em;text-transform:uppercase;margin-top:16px}
.bx{margin-top:26px;border:8px solid #2a2320;box-shadow:16px 16px 0 #2a2320;position:relative}
.badge{position:absolute;right:56px;top:178px;width:150px;height:150px;border-radius:50%;background:#f2c12e;border:5px solid #2a2320;display:flex;align-items:center;justify-content:center;text-align:center;font:400 28px/1 Shrikhand;transform:rotate(12deg)}
.sq{width:900px;flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:44px 0 18px}.sq div{border:4px solid #2a2320;border-radius:14px;padding:14px 18px;font:700 31px/1.15 Karla}.sq b{display:block;font:400 40px Shrikhand;margin-bottom:6px}
.how{font:700 22px Karla;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}`,
      html: `<div class="rb"></div><div class="badge">Ages<br>8–108</div><div class="pg"><div class="t">${esc(p.h)}</div><div class="s">${esc(p.sub || 'roll a die · draw the square')}</div>
<div class="bx" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="sq">${p.items.map((s, i) => { const bg = c[i][0]; const fg = lum(bg) > .55 ? '#2a2320' : '#fff'; return `<div style="background:${bg};color:${fg}"><b>${i + 1}</b>${esc(s)}</div>`; }).join('')}</div>
<div class="how">🎲 roll · draw · pass the pencil</div></div>` };
  },
  // 9 Ар-деко — палитра
  deco(p, n) {
    const a = art(p.art, 700, 640), c = cols(p.art, 6, 1);
    return { fg: '#d8b46a', mut: '#b39555', logo: 'white-only', css: `body{background:#111014}.fan{position:absolute;left:50%;top:-520px;width:1400px;height:1400px;margin-left:-700px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(216,180,106,.12) 0 3deg,transparent 3deg 9deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 62%)}
.k{margin-top:64px;font:700 20px Karla;letter-spacing:.5em;color:#d8b46a}.t{font:400 ${p.h.length > 18 ? 66 : 80}px/1.02 Limelight;color:#d8b46a;text-align:center;margin-top:14px;padding:0 70px}
.ar{margin-top:30px;padding:12px;border:3px solid #d8b46a;border-radius:${a.w / 2 + 24}px ${a.w / 2 + 24}px 6px 6px;box-shadow:0 0 0 8px #111014,0 0 0 10px #d8b46a}.ar div{border-radius:${a.w / 2}px ${a.w / 2}px 2px 2px}
.pal{width:880px;flex:1;margin-top:36px;margin-bottom:16px;align-content:stretch;padding:14px;border:2px solid #d8b46a;display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.pal span{display:block;height:calc(100% - 92px);min-height:120px}.pal b{display:block;font:400 24px/1.1 Fraunces;color:#e9d7a8;margin-top:10px;text-align:center}.pal small{display:block;font:700 18px Karla;letter-spacing:.08em;color:#b39555;text-align:center;margin-top:4px}
.chev{width:860px;height:26px;margin-bottom:14px;background:linear-gradient(135deg,#d8b46a 25%,transparent 25%) -13px 0/26px 26px,linear-gradient(225deg,#d8b46a 25%,transparent 25%) -13px 0/26px 26px;opacity:.6}`,
      html: `<div class="fan"></div><div class="pg"><div class="k">◆ COLOUR STUDY Nº ${n} ◆</div><div class="t">${esc(p.h)}</div>
<div class="ar"><div style="width:${a.w}px;height:${a.h}px;${a.bg}"></div></div>
<div class="pal">${c.map(([h, nm]) => `<div><span style="background:${h}"></span><b>${esc(nm)}</b><small>${h}</small></div>`).join('')}</div><div class="chev"></div></div>` };
  },
  // 10 Мармеладная палитра
  gummy(p, n) {
    const a = art(p.art, 760, 640), c = cols(p.art, 6, 1);
    return { fg: '#5a2a3a', mut: '#8a5464', logo: 'color-purple', css: `body{background:linear-gradient(165deg,#ffd9cf,#f9b9c8 55%,#f3c6e2)}
.t{font:700 84px/1 Fredoka;color:#e4577c;text-align:center;margin-top:70px;padding:0 60px;text-shadow:0 4px 0 #fff,0 10px 18px rgba(180,60,100,.25)}.s{font:500 30px Fredoka;margin-top:14px;color:#8a5464;text-align:center;padding:0 80px}
.bl{margin-top:34px;border-radius:42% 58% 46% 54%/50% 44% 56% 50%;border:14px solid #fff;box-shadow:0 18px 40px rgba(180,60,100,.3)}
.gm{width:900px;flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:0 22px;margin:30px 0 10px;align-content:space-evenly}.gm>div{display:flex;align-items:center;gap:16px}
.gm span{width:124px;height:124px;flex:none;border-radius:34px 34px 40px 40px/40px 40px 34px 34px;position:relative;box-shadow:inset 0 -12px 18px rgba(0,0,0,.18),0 8px 16px rgba(120,40,70,.2)}.gm span:after{content:'';position:absolute;left:18px;top:14px;width:40px;height:20px;border-radius:50%;background:rgba(255,255,255,.55)}
.gm b{display:block;font:600 28px/1.1 Fredoka}.gm small{display:block;font:700 19px Karla;letter-spacing:.06em;margin-top:4px;color:#8a5464}`,
      html: `<div class="pg"><div class="t">${esc(p.h)}</div><div class="s">${esc(p.sub || 'six colours from one painting')}</div>
<div class="bl" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="gm">${c.map(([h, nm]) => `<div><span style="background:${h}"></span><div><b>${esc(nm)}</b><small>${h}</small></div></div>`).join('')}</div></div>` };
  },
  // 12 Палитра с другой планеты
  space(p, n) {
    const a = art(p.art, 700, 600), c = cols(p.art, 6, 1);
    const stars = Array.from({ length: 70 }, (_, i) => { const x = (i * 137.5) % 1000, y = (i * 263.7) % 1500, s = 1 + (i % 3); return `radial-gradient(circle at ${x}px ${y}px,rgba(255,255,255,.${5 + i % 4}) ${s}px,transparent ${s + 1}px)`; }).join(',');
    return { fg: '#e9e3ff', mut: '#b6aee0', logo: 'white-only', css: `body{background:${stars},radial-gradient(ellipse at 50% 30%,#3a2766,#160f2e 70%)}
.k{margin-top:64px;font:400 20px 'Space Mono';letter-spacing:.3em;color:#b6aee0}.t{font:700 ${p.h.length > 18 ? 58 : 70}px/1.05 Orbitron;text-align:center;margin-top:14px;padding:0 60px;background:linear-gradient(90deg,#ffd6f5,#c9f3ff,#fff4c2,#e0d0ff);-webkit-background-clip:text;color:transparent}
.po{margin-top:34px;border-radius:50%;border:10px solid transparent;background-clip:padding-box;box-shadow:0 0 0 10px #c9b8ff55,0 0 60px 10px #9f8cff66,0 0 0 4px #fff inset}
.orb{position:relative;width:900px;height:400px;margin:auto 0}.orb:before{content:'';position:absolute;left:30px;right:30px;top:40px;height:320px;border:3px dashed rgba(200,190,255,.35);border-radius:50%}
.pl{position:absolute;text-align:center;width:170px;margin-left:-85px}.pl span{display:block;margin:0 auto;border-radius:50%;box-shadow:inset -10px -10px 18px rgba(0,0,0,.35),0 0 20px rgba(200,180,255,.35)}.pl b{display:block;font:700 21px/1.1 Orbitron;margin-top:8px}.pl small{display:block;font:400 19px 'Space Mono';color:#b6aee0;margin-top:2px}`,
      html: `<div class="pg"><div class="k">TRANSMISSION Nº ${n}</div><div class="t">${esc(p.h)}</div>
<div class="po" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div>
<div class="orb">${c.map(([h, nm], i) => { const xs = [90, 250, 370, 530, 650, 810], ys = [10, 170, 30, 190, 20, 160], sz = [100, 122, 90, 132, 96, 112]; return `<div class="pl" style="left:${xs[i]}px;top:${ys[i]}px"><span style="width:${sz[i]}px;height:${sz[i]}px;background:radial-gradient(circle at 35% 30%,#fff8 0,transparent 40%),${h}"></span><b>${esc(nm)}</b><small>${h}</small></div>`; }).join('')}</div></div>` };
  },
  // 13 Глитч — «нарисуй неправильно»
  glitch(p, n) {
    const a = art(p.art, 780, 480), c = cols(p.art), sl = 5, sh = a.h / sl;
    const shifts = [0, 12, -8, 14, -6], fx = ['', 'saturate(1.6)', '', 'grayscale(.6)', ''];
    return { fg: '#1a1a22', mut: '#555', logo: 'black-only', css: `body{background:#f4f1ec}
.t{font:400 118px/.9 'Bebas Neue';text-align:center;margin-top:60px;transform:rotate(-3deg);color:#ff3d7f;text-shadow:7px 5px 0 #1d4cff}.s{font:700 24px Karla;letter-spacing:.2em;text-transform:uppercase;margin-top:18px}
.gl{position:relative;margin-top:30px}.gl div{position:absolute;left:0;width:100%}
.rl{width:860px;margin-top:40px;display:flex;flex-direction:column;gap:14px}.rl div{font:700 33px/1.15 Karla;padding:14px 22px;background:#fff;border:3px solid #1a1a22;display:flex;gap:16px}.rl b{font:400 36px 'Bebas Neue';color:#1d4cff;min-width:46px}
.nl{display:flex;gap:18px;margin-top:auto;margin-bottom:8px;align-items:flex-end}.nl span{display:block;box-shadow:inset 0 6px 8px rgba(255,255,255,.35)}`,
      html: `<div class="pg"><div class="t">${esc(p.h)}</div><div class="s">${esc(p.sub || 'rules for drawing it wrong')}</div>
<div class="gl" style="width:${a.w}px;height:${a.h}px">${Array.from({ length: sl }, (_, i) => `<div style="top:${i * sh}px;height:${sh + 1}px;transform:translateX(${shifts[i]}px);filter:${fx[i]};background:url('file://${file(A[p.art][0])}') 0 ${-i * sh}px/${a.w}px ${a.h}px no-repeat"></div>`).join('')}</div>
<div class="rl">${p.items.map((s, i) => `<div style="transform:rotate(${[-1.2, 1, -.6, 1.4, -1, .8][i]}deg);margin-left:${[0, 30, 10, 40, 0, 20][i]}px"><b>#${i + 1}</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="nl">${c.map(([h], i) => `<span style="background:${h};width:${[44, 52, 40, 56, 46, 50][i]}px;height:${[70, 84, 64, 90, 74, 80][i]}px;border-radius:${['50% 50% 12px 12px', '22px 22px 10px 10px', '50%', '40% 40% 14px 14px', '18px', '50% 50% 20px 20px'][i]}"></span>`).join('')}</div></div>` };
  },
  // 14 Палитра как парфюм
  perfume(p, n) {
    const a = art(p.art, 560, 560), c = cols(p.art, 6, 1);
    const notes = [['TOP', c[0], c[1]], ['HEART', c[2], c[3]], ['BASE', c[4], c[5]]];
    return { fg: '#3a2e24', mut: '#7a6553', logo: 'brown-only', css: `body{background:linear-gradient(180deg,#f2e8da,#e6d6c0)}
.k{margin-top:64px;font:700 20px Karla;letter-spacing:.45em;color:#8a6a45}.t{font:400 italic ${p.h.length > 20 ? 72 : 88}px/1 'Bodoni Moda';text-align:center;margin-top:12px;padding:0 60px}.s{font:400 italic 28px 'Bodoni Moda';color:#7a6553;margin-top:10px}
.bt{margin-top:84px;position:relative;padding:22px;background:rgba(255,255,255,.35);border:3px solid rgba(160,130,80,.55);border-radius:60px 60px 40px 40px;box-shadow:0 24px 40px rgba(90,60,30,.25)}
.cap{position:absolute;left:50%;top:-74px;width:150px;height:62px;margin-left:-75px;background:linear-gradient(90deg,#9c7a3c,#e8cf8f,#9c7a3c);border-radius:10px 10px 4px 4px}.cap:after{content:'';position:absolute;left:50%;bottom:-16px;width:70px;height:16px;margin-left:-35px;background:#b89552}
.lab{position:absolute;left:50%;bottom:-24px;transform:translateX(-50%);background:#f7f0e4;border:1.5px solid #9c7a3c;padding:8px 26px;font:400 italic 22px 'Bodoni Moda';white-space:nowrap}
.nt{width:880px;flex:1;margin:40px 0 10px;display:flex;flex-direction:column;justify-content:space-evenly}.nt .r{display:flex;align-items:center;gap:20px;border-top:1px solid rgba(120,90,50,.35);padding-top:14px}.nt .r>b{font:700 21px Karla;letter-spacing:.3em;width:110px;color:#8a6a45}
.nt .c{display:flex;align-items:center;gap:14px;flex:1}.nt span{width:92px;height:92px;border-radius:50%;flex:none;border:2px solid rgba(255,255,255,.7);box-shadow:0 4px 10px rgba(0,0,0,.15)}.nt i{font:400 italic 31px/1.1 'Bodoni Moda'}.nt small{display:block;font:700 18px Karla;font-style:normal;letter-spacing:.06em;color:#7a6553;margin-top:3px}`,
      html: `<div class="pg"><div class="k">A PALETTE IN THREE NOTES</div><div class="t">${esc(p.h)}</div><div class="s">${esc(p.sub || '')}</div>
<div class="bt"><div class="cap"></div><div style="width:${a.w}px;height:${a.h}px;border-radius:44px 44px 26px 26px;${a.bg}"></div><div class="lab">Nº ${n} · watercolour</div></div>
<div class="nt">${notes.map(([k, x, y]) => `<div class="r"><b>${k}</b>${[x, y].map(([h, nm]) => `<div class="c"><span style="background:${h}"></span><i>${esc(nm)}<small>${h}</small></i></div>`).join('')}</div>`).join('')}</div></div>` };
  },
  // 15 Пакетик семян — темы
  seeds(p, n) {
    const a = art(p.art, 700, 540);
    return { fg: '#f3ead2', mut: '#dfe8cf', logo: 'white-only', css: `body{background:#4f7a3e}
.pk{position:absolute;left:56px;right:56px;top:50px;bottom:120px;background:#f3ead2;border-radius:6px;box-shadow:0 16px 36px rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;color:#2f3a22}
.pk:before{content:'';position:absolute;left:0;right:0;top:44px;border-top:4px dotted #6f8a52}
.co{margin-top:70px;font:700 20px Karla;letter-spacing:.45em;color:#6f8a52}.t{font:400 84px/1 Rye;color:#b5452f;margin-top:12px}.v{font:400 italic 38px/1.1 Fraunces;margin-top:8px;text-align:center;padding:0 40px}
.ar{margin-top:24px;border-radius:${a.w / 2}px ${a.w / 2}px 8px 8px;border:10px solid #6f8a52;box-shadow:0 0 0 4px #f3ead2,0 0 0 8px #2f3a22}
.how{margin-top:26px;font:700 22px Karla;letter-spacing:.35em;color:#6f8a52}.ls{width:800px;flex:1;margin-top:10px;display:flex;flex-direction:column;justify-content:space-evenly}.ls div{font:500 33px/1.15 Karla;display:flex;gap:14px;padding:10px 0;border-bottom:1.5px solid rgba(80,110,60,.3)}.ls b{font:400 28px Rye;color:#b5452f;min-width:96px}
.net{margin-bottom:26px;width:780px;display:flex;justify-content:space-between;font:700 18px Karla;letter-spacing:.2em;color:#6f8a52}`,
      html: `<div class="pk"><div class="co">🌱 PIGEON POLLY SEED CO. 🌱</div><div class="t">Idea Seeds</div><div class="v">${esc(p.h)}</div>
<div class="ar" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="how">HOW TO SOW · ONE A DAY</div>
<div class="ls">${p.items.map((s, i) => `<div><b>Day ${i + 1}</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="net"><span>NET WT. ${p.items.length} IDEAS</span><span>LOT Nº ${n}</span></div></div>` };
  },
  // 11a Обложка журнала 80-х — анонсы-темы
  mag(p, n) {
    const a = art(p.art, 1000, 1060), c = cols(p.art); const dark = c[c.length - 1][0];
    return { fg: '#fff', mut: '#ffe46b', logo: 'white-only', css: `body{background:${dark}}
.im{position:absolute;left:${(1000 - a.w) / 2}px;top:${Math.max(170, 1390 - a.h - 330)}px}
.mh{position:absolute;left:0;right:0;top:4px;text-align:center;font:900 250px/1 'Bodoni Moda';letter-spacing:-.02em;color:#fff;text-shadow:0 6px 24px rgba(0,0,0,.35)}
.is{position:absolute;right:46px;top:250px;font:700 19px Karla;letter-spacing:.2em;color:#fff;text-shadow:0 1px 6px #000}
.cl{position:absolute;left:44px;right:44px;bottom:120px;padding:26px 30px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.55) 18%,rgba(0,0,0,.72))}
.cl .big{font:400 78px/.95 'Bebas Neue';color:#ffe46b}.cl .sm{font:400 italic 26px Fraunces;color:#fff;margin:4px 0 14px}
.cl .ln{font:400 40px/1 'Bebas Neue';color:#ff7eb6;margin-top:10px}.cl .ln small{display:block;font:500 22px/1.2 Karla;color:#fff;margin-top:2px}
.sb{position:absolute;right:40px;top:330px;width:170px;height:170px;background:#ff3d7f;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);display:flex;align-items:center;justify-content:center;text-align:center;font:400 28px/1 'Bebas Neue';color:#fff;padding-top:12px}
.dots{position:absolute;right:56px;bottom:136px;display:flex;flex-direction:column;gap:8px}.dots span{width:30px;height:30px;border-radius:50%;border:2px solid #fff}
.bc{position:absolute;left:44px;top:300px;width:90px;height:50px;background:repeating-linear-gradient(90deg,#fff 0 3px,transparent 3px 5px,#fff 5px 6px,transparent 6px 9px);opacity:.85}`,
      html: `<div class="im" style="width:${a.w}px;height:${a.h}px;${a.bg}"></div><div class="mh">POLLY</div><div class="is">THE ART ISSUE · Nº ${n}</div>
<div class="sb">${esc(p.star || 'DRAW THIS!')}</div><div class="bc"></div>
<div class="cl"><div class="big">${esc(p.h)}</div><div class="sm">${esc(p.sub)}</div>${p.items.map(([x, y]) => `<div class="ln">${esc(x)}<small>${esc(y)}</small></div>`).join('')}</div>
<div class="dots">${c.slice(0, 5).map(([h]) => `<span style="background:${h}"></span>`).join('')}</div>` };
  },
};

const LINK = { stamp: '/prompts/', poet: '/ink/', playbill: '/prompts/', map: '/prompts/', board: '/prompts/', glitch: '/prompts/', seeds: '/prompts/', mag: '/prompts/', atlas: '/palettes/', deco: '/palettes/', gummy: '/palettes/', space: '/palettes/', perfume: '/palettes/' };
const CARDS = D.cards.map((p, i) => {
  const n = D.START + i; if (!T[p.t]) throw new Error(`card ${n}: нет шаблона ${p.t}`);
  if (p.title.length > 100) throw new Error(`card ${n}: заголовок ${p.title.length}`);
  if (!D.BOARDS.includes(p.board)) throw new Error(`card ${n}: нет доски ${p.board}`);
  const path_ = p.path || LINK[p.t];
  const link = `https://www.pigeonpolly.com${path_}?utm_source=pinterest&utm_medium=social&utm_campaign=${CAMP}&utm_content=card-${n}`;
  return { n, p, file: `card-${String(n).padStart(4, '0')}.jpg`, ru: p.ru, type: p.ntype, season: p.season, hol: p.hol, title: p.title, desc: p.desc, alt: p.alt, board: p.board, link, tpl: p.t, art: p.art };
});

(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1000, height: 1500 } });
  const out = path.join(ROOT, 'site/images/social'); const tmp = path.join(out, '_t.html'), only = process.argv.slice(2).map(Number);
  const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Karla:wght@400;500;700&family=Caveat:wght@700&family=Special+Elite&family=Abril+Fatface&family=IM+Fell+English:ital@0;1&family=Shrikhand&family=Limelight&family=Fredoka:wght@500;600;700&family=Orbitron:wght@700&family=Space+Mono&family=Bebas+Neue&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,900;1,6..96,400&family=Rye&display=swap">';
  for (const c of CARDS) {
    if (only.length && !only.includes(c.n)) continue;
    const r = T[c.p.t](c.p, c.n);
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE}${r.css}</style></head><body>${r.html}${foot(c.n, r.fg, r.mut, r.logo)}</body></html>`);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => { const ft = document.querySelector('.ft').getBoundingClientRect().top; let m = 0; document.querySelectorAll('.pg > *, .pk > *, .tx, .ol, .cl, .mini').forEach(e => { m = Math.max(m, e.getBoundingClientRect().bottom); }); return m - ft; });
    if (over > 2) console.log('⚠ card', c.n, c.p.t, 'наезжает на подвал на', Math.round(over));
    await page.screenshot({ path: path.join(out, c.file), type: 'jpeg', quality: 86 });
  }
  fs.unlinkSync(tmp);
  if (!only.length) fs.writeFileSync(path.join(__dirname, CAMP + '.json'), JSON.stringify(CARDS.map(({ p, ...x }) => x), null, 1));
  await b.close();
})();
