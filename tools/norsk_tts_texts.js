// Тексты заданий НА СЛУХ учебника /norsk/ (engine.js listenItems и тест уровня: 'ls' — запишите услышанное, 'lc' — что значит слово)
// — для tools/norsk_tts.py. Остальные 🔊 (слова в словаре, тексты) звучат как раньше через /api/norsk/tts — так решила Алина 07.12.2026.
// Печатает JSON [[текст, вид]]: w — слово, s — фраза. Имя по умолчанию «Alina» (другое имя — запасной путь, /api/norsk/tts).
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = path.join(__dirname, '..', 'content/norsk');
const files = ['extra.js', ...fs.readdirSync(D).filter(f => /^[abc][12].*\.js$/.test(f)).sort()];
const ctx = { UNITS: [] }; ctx.window = ctx; ctx.U = u => ctx.UNITS.push(u);
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), ctx, { filename: f });
const out = new Map(), add = (t, k) => { if (typeof t === 'string' && t && !out.has(t)) out.set(t, k); };
for (const u of ctx.UNITS) {
  // те же правила отбора, что в engine.js listenItems() и testPage()
  for (const x of [...(u.exm || []).map(x => x[0]), ...(u.words || []).map(w => w[2]).filter(Boolean)]) if (x.split(' ').length <= 12) add(x, 's');
  for (const w of u.words || []) if (!/[\/…]/.test(w[0])) add(w[0], 'w');
}
process.stdout.write(JSON.stringify([...out]));
