// Izvelk visus norvēģu tekstus no nodarbībām (pareizrakstības pārbaudei): node tools/dump.js > /tmp/no.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext('window.LESSONS=[];function L(o){window.LESSONS.push(o);}', ctx);
for (const f of fs.readdirSync(path.join(R, 'lessons')).filter(f => /^(\d\d|plan|cheat|exam|extra|missions)\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(R, 'lessons', f), 'utf8'), ctx, { filename: f });
const out = []; // [lesson, kur, teksts]
const marked = (n, where, s) => { if (typeof s !== 'string') return; for (const m of s.matchAll(/(?<!\*)\*([^*]+)\*(?!\*)/g)) out.push([n, where, m[1]]); for (const m of s.matchAll(/<i class="no">(.*?)<\/i>/g)) out.push([n, where, m[1].replace(/<br>/g, ' ').replace(/<[^>]+>/g, '')]); };
const walk = (n, where, o) => { if (typeof o === 'string') marked(n, where, o); else if (Array.isArray(o)) o.forEach(x => walk(n, where, x)); else if (o && typeof o === 'object') Object.values(o).forEach(x => walk(n, where, x)); };
for (const L of ctx.window.LESSONS) {
  const n = L.n;
  (L.words || []).forEach(w => out.push([n, 'words', w[0]]));
  walk(n, 'text', [L.th, L.goals, L.pelle]);
  for (const e of (L.ex || []).concat(L.story && L.story.q ? [L.story.q] : [])) {
    walk(n, 'ex', e);
    (e.items || []).forEach(it => {
      if (e.type === 'order') [it.w].concat(it.alt || []).forEach(s => out.push([n, 'order', s]));
      if (e.type === 'gap') { if (!e.lvq) out.push([n, 'gap', it.q.replace('___', [].concat(it.a)[0])]); [].concat(it.a).forEach(s => out.push([n, 'gap-a', s])); }
      if (e.type === 'sort' && !e.lvItems) out.push([n, 'sort', it[0]]);
    });
    if (e.type === 'match' && !e.lvLeft) e.pairs.forEach(p => out.push([n, 'match', p[0]]));
  }
  (L.read || []).forEach(r => out.push([n, 'read', r[0]]));
  if (L.story) { L.story.p.forEach(p => out.push([n, 'story', p[0]])); (L.story.gl || []).forEach(g => out.push([n, 'gloss', g[0]])); }
}
for (const s of ctx.window.CHEAT || []) walk(0, 'cheat', s);
for (const [n, list] of Object.entries(ctx.window.MISSIONS || {})) for (const e of list) {
  walk(+n, 'mission', e);
  (e.items || []).forEach(it => {
    if (e.type === 'order') out.push([+n, 'mission-order', it.w]);
    if (e.type === 'gap') { if (!it.lvq) out.push([+n, 'mission-gap', it.q.replace('___', [].concat(it.a)[0])]); else [].concat(it.a).forEach(x => out.push([+n, 'mission-gap-a', x])); }
  });
}
const EXM = ctx.window.EXAM;
if (EXM) {
  marked(99, 'exam', EXM.text);
  EXM.items.forEach(it => {
    walk(99, 'exam', it);
    if (it.type === 'order') out.push([99, 'exam-order', it.w]);
    if (it.type === 'gap') { if (!it.lvq) out.push([99, 'exam-gap', it.q.replace('___', [].concat(it.a)[0])]); [].concat(it.a).forEach(x => out.push([99, 'exam-gap-a', x])); }
  });
}
// dzimtes šķirošana (cats sākas ar en/ei/et) un kartītes teorijā — arī uz dzimtes pārbaudi
const gw = []; for (const L of ctx.window.LESSONS) {
  (L.words || []).forEach(w => gw.push([L.n, w[0]]));
  (L.th || []).forEach(s => (s.cols || []).concat(s.cards || []).forEach(w => { gw.push([L.n, w[0]]); out.push([L.n, 'cards', w[0]]); }));
  (L.ex || []).forEach(e => { if (e.type === 'sort' && e.cats.every(c => /^(en|ei|et)\b/.test(c))) e.items.forEach(it => gw.push([L.n, e.cats[it[1]].slice(0, 2) + ' ' + it[0]])); });
}
process.stdout.write(JSON.stringify({ fake: ctx.window.LESSONS.flatMap(L => L.fake || []), texts: out, words: gw }));
