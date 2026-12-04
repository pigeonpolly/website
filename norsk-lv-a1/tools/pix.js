// Bildes vārdu kartītēm: emoji → Fluent Emoji Flat SVG (Microsoft, MIT licence), iebūvētas failā — vienādas visās ierīcēs, bez «taisnstūriem».
// npm i --prefix /tmp/pix @iconify-json/fluent-emoji-flat unicode-emoji-json && node tools/pix.js /tmp/pix/node_modules  → src/pix.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const NM = process.argv[2], R = path.join(__dirname, '..');
const ic = require(path.join(NM, '@iconify-json/fluent-emoji-flat/icons.json')), ue = require(path.join(NM, 'unicode-emoji-json/data-by-emoji.json'));
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext('window.LESSONS=[];function L(o){window.LESSONS.push(o);}', ctx);
for (const f of fs.readdirSync(path.join(R, 'lessons')).filter(f => /\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(R, 'lessons', f), 'utf8'), ctx);
// emoji, kuru Fluent kopā nav → aizstājējs no vairākām bildēm (engine.js PIXALT)
const ALT = JSON.parse(fs.readFileSync(path.join(R, 'src', 'pixalt.json'), 'utf8'));
const em = new Set(), seg = new Intl.Segmenter();
const add = e => { if (typeof e !== 'string' || !e || e.startsWith('t:') || !/\p{Extended_Pictographic}/u.test(e) || /[a-zāēīūšž]/i.test(e)) return; for (const s of seg.segment(ALT[e] || e)) em.add(s.segment); Object.keys(ALT).forEach(k => { if (e.includes(k)) for (const s of seg.segment(ALT[k])) em.add(s.segment); }); };
const walk = o => { if (Array.isArray(o)) { if (o.length >= 4 && typeof o[0] === 'string' && typeof o[3] === 'string') add(o[3]); o.forEach(walk); } else if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => { if (k === 'e' || k === 'pic') add(v); walk(v); }); };
ctx.window.LESSONS.forEach(walk); walk(ctx.window.EXTRA || {}); walk(ctx.window.MISSIONS || {});
const out = {}, miss = [];
const strip = s => s.replace(/️/g, '');
for (const e of em) {
  const d = ue[e] || ue[strip(e)] || ue[e + '️'];
  let n = d && d.slug.replace(/_/g, '-'); if (n && !ic.icons[n]) n = [n.replace('-s-', 's-'), n.replace('o-clock', 'oclock')].find(x => ic.icons[x]) || n; if (n && !ic.icons[n] && ic.aliases && ic.aliases[n]) n = ic.aliases[n].parent;
  if (!n || !ic.icons[n]) { miss.push(e + ' ' + (n || '?')); continue; }
  out[strip(e)] = ic.icons[n].body;
}
fs.writeFileSync(path.join(R, 'src', 'pix.js'), '// ģenerēts: node tools/pix.js — Fluent Emoji Flat © Microsoft, MIT licence\nwindow.PIX=' + JSON.stringify(out) + ';window.PIXALT=' + JSON.stringify(ALT) + ';\n');
console.log(Object.keys(out).length, 'bildes', miss.length ? 'NAV: ' + miss.join(', ') : '');
