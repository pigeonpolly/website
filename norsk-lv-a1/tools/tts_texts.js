// Visi norvēģu teksti, kurus ierunā (vārdi, «Izlasi pats», Pelles stāsti, piemēri likumos un špikerī).
// node tools/tts_texts.js > /tmp/tts.json  → [[teksts, 'w'|'s'], …]  (w — vārds/īsa frāze, s — teikums)
// Atslēga lapā un failā — sayKey(): bez «», pēdiņām un liekām atstarpēm (tāda pati funkcija ir engine.js).
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext('window.LESSONS=[];function L(o){window.LESSONS.push(o);}', ctx);
for (const f of fs.readdirSync(path.join(R, 'lessons')).filter(f => /^(\d\d|cheat)\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(R, 'lessons', f), 'utf8'), ctx, { filename: f });
const sayKey = s => String(s).replace(/<[^>]+>/g, '').replace(/[«»"“”„]/g, '').replace(/\s+/g, ' ').trim();
const ok = s => s && s.length <= 400 && !/[_\[\]…+→=|()]|\.\.\.|^-|-$|\(å /.test(s) && /[a-zæøå]/i.test(s);
const out = new Map(); // key → kind
const add = (s, kind) => { s = sayKey(s); if (!ok(s)) return; if (!out.has(s) || kind === 's') out.set(s, out.get(s) === 's' ? 's' : kind); };
// vārdi var būt «min, mi, mitt, mine» — ierunā kā vienu
const inline = h => { if (typeof h !== 'string') return; for (const m of h.matchAll(/<i class="no">(.*?)<\/i>/g)) { const t = m[1].replace(/<br>/g, ' ').replace(/<[^>]+>/g, ''); t.split(/\s*[\/;]\s*/).forEach(x => add(x, x.split(' ').length > 3 ? 's' : 'w')); } for (const m of h.matchAll(/(?<!\*)\*([^*]+)\*(?!\*)/g)) add(m[1], m[1].split(' ').length > 3 ? 's' : 'w'); };
const walk = o => { if (typeof o === 'string') inline(o); else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
for (const L of ctx.window.LESSONS) {
  (L.words || []).forEach(w => add(w[0].replace(/ \(å .*\)$/, ''), 'w'));
  (L.th || []).forEach(s => { inline(s.html); inline(s.after); (s.cards || []).concat(s.cols || []).forEach(w => add(w[0], 'w')); });
  (L.read || []).forEach(r => add(r[0], 's'));
  if (L.story) { L.story.p.forEach(p => add(p[0], 's')); (L.story.gl || []).forEach(g => add(g[0], 'w')); }
  (L.listen || []).forEach(x => add(x.say || x, 's'));
}
(ctx.window.CHEAT || []).forEach(s => inline(s.html));
process.stdout.write(JSON.stringify([...out.entries()], null, 0));
if (require.main === module) process.stderr.write(out.size + ' teksti, ' + [...out.keys()].join('').length + ' zīmes\n');
