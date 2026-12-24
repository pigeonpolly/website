// Слова уроков A2, потом A1 учебника /norsk/ → worker/norsk-words.js (новые слова для Telegram-бота, worker/tg-norsk.js). node tools/tg_words.js — после правки content/norsk/a1.js, a2.js.
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..'), units = [], seen = new Set();
const any = new Proxy(function () {}, { get: () => any, apply: () => any, set: () => true });
for (const f of ['a2', 'a1']) { const s = fs.readFileSync(`${R}/content/norsk/${f}.js`, 'utf8'); const w = new Proxy({ U: x => units.push(x) }, { has: (t, k) => k !== 'undefined' && !(k in globalThis), get: (t, k) => k === Symbol.unscopables ? undefined : k in t ? t[k] : any }); new Function('w', `with (w) {${s}\n}`)(w); }
const out = units.flatMap(u => (u.words || []).map(([w, tr, ex]) => [String(w).trim(), String(tr).trim(), String(ex || '').replace(/[*_]/g, '').trim()]))
  .filter(([w, tr]) => w && tr && !/[\/…()]/.test(w) && w.length <= 30 && tr.length <= 40 && !seen.has(w.toLowerCase()) && seen.add(w.toLowerCase()));
fs.writeFileSync(R + '/worker/norsk-words.js', '// Собрано tools/tg_words.js из content/norsk/a1.js, a2.js — руками не править. [слово, перевод, пример]\nexport const WORDS = ' + JSON.stringify(out) + ';\n');
console.log('уроков', units.length, 'слов', out.length);
