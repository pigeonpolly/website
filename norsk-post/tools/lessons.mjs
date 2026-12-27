/* a1|a2|b1/*.txt + pron.txt + words.txt + forms.json → lessons.js, lessons-a2.js, lessons-b1.js (улицы, мосты, экзамены). node norsk-post/tools/lessons.mjs
   Уровень — 121 сумка подряд: 20 улиц по 5 сумок и мосту, последним экзамен. */
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
const P = path.dirname(path.dirname(fileURLToPath(import.meta.url))), rd = f => fs.readFileSync(path.join(P, f), 'utf8'), ctx = {}; vm.createContext(ctx);
vm.runInContext(rd('data.js') + ';this.o={RULES,BAGS,D}', ctx); const base = ctx.o, warn = [], LV = ['a1', 'a2', 'b1'].filter(d => fs.existsSync(path.join(P, d, '1.txt')));
const read = f => LV.map(d => fs.existsSync(path.join(P, d, f)) ? rd(d + '/' + f) : '').join('\n');
const NAME = {kari:'Кари', elg:'Лось', sau:'Овца', nisse:'Ниссе', maake:'Чайка', troll:'Тролль', pelle:'Пелле', polly:'Улав'}; // письмо «от polly» — письмо Улава без подписи
const cut = (s, d) => s.split(d).map(x => x.trim()).filter(Boolean), eq = s => { const i = s.indexOf(' = '); if (i < 0) warn.push('нет « = »: ' + s); return [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };
const PRON = Object.fromEntries(cut(read('pron.txt'), /[;\n]/).map(x => x.split('='))), FORMS = JSON.parse(rd('forms.json')), bare = w => w.replace(/^(en|ei|et) (?=[^,]+$)/, '');
/* та же фраза с другим порядком слов («I går spiste jeg» = «Jeg spiste i går») тоже верна */
const SUB = 'jeg|du|han|hun|vi|dere|de|det|den|man', TIME = 'i går|i dag|i morgen|i kveld|i natt|i fjor|nå|ofte|hver dag|hver kveld|om vinteren|om sommeren|om kvelden|om morgenen|(?:på|i|om|for) (?:en|ett|to|tre|fem|ti|\\d+) (?:uker?|timer?|dager?|år|minutter)(?: siden)?|på [a-zæøå]+dag|i \\d{4}|den [a-zæøå]+ [a-zæøå]+', up = x => x[0].toUpperCase() + x.slice(1), low = x => x[0].toLowerCase() + x.slice(1);
const swap = f => {
  if (!/\.$/.test(f)) return []; const t = f.slice(0, -1); let m;
  if ((m = new RegExp(`^(${TIME}|(?:da|når|hvis|selv om|mens|så snart|etter at|hver gang|idet) [^,]+),? ([a-zæøå]+) (${SUB}) (.+)$`, 'i').exec(t))) return [`${up(m[3])} ${m[2]} ${m[4]} ${low(m[1])}.`];
  if (!t.includes(',') && (m = new RegExp(`^(${SUB}) ([a-zæøå]+) (.+) (${TIME})$`, 'i').exec(t))) return [`${up(m[4])} ${m[2]} ${m[1] === 'I' ? m[1] : low(m[1])} ${m[3]}.`];
  return [];
};
/* чем тролль встречает у моста: у каждого уровня свои реплики, по кругу */
const GATE = [
  ['Stopp! Snakker du norsk? = Стой! По-норвежски говоришь? | Ja, litt! | Nei, et! | «Немного» — litt.', 'Hvem er du? = Ты кто? | Jeg er Polly. | Jeg heter er Polly. | Одного глагола хватит: jeg er.', 'Hva har du i sekken? = Что у тебя в мешке? | Jeg har mange brev. | Jeg har mye brev. | Письма считаем поштучно: mange.', 'Du igjen! = Опять ты! | Ja, jeg kommer hver dag. | Ja, jeg komme hver dag. | Настоящее время: kommer.', 'Hvor skal du? = Куда ты? | Jeg skal over brua. | Jeg skal går over brua. | После skal голый глагол, а «пойти» можно и пропустить.'],
  ['Hei, Polly. Har du brev til meg? = Привет, Полли. Есть письмо для меня? | Ikke i dag, dessverre. | Ingen i dag, dessverre ikke. | «Не сегодня» — ikke i dag.', 'Hysj! Jeg prøver å lese. = Тсс! Я пытаюсь читать. | Kan jeg hjelpe deg? | Kan jeg hjelper deg? | После kan — hjelpe.', 'Det regner. Hvorfor er du ute? = Дождь идёт. Почему ты на улице? | Fordi posten må fram. | Fordi må posten fram. | После fordi порядок прямой.', 'Har du sett et frimerke? = Ты не видела марку? | Ja, jeg har sett mange. | Ja, jeg har så mange. | После har — sett.', 'Du er sen i dag. = Ты сегодня поздно. | Ja, jeg måtte vente på bussen. | Ja, jeg måtte ventet på bussen. | После måtte — vente.'],
  ['Hvor tung er sekken i dag? = Насколько тяжёлый сегодня мешок? | Tyngre enn i går. | Tung enn i går. | Сравниваем: tyngre enn.', 'Jeg har skrevet en setning. Vil du høre? = Я написал предложение. Хочешь послушать? | Gjerne! Les den høyt. | Gjerne! Les det høyt. | Setning — слово с en: den.', 'Hva ville du ha gjort uten meg? = Что бы ты без меня делала? | Da ville jeg ha gått meg vill. | Da jeg ville ha gått meg vill. | Глагол второй: da ville jeg.', 'Før tok jeg betalt for brua. = Раньше я брал плату за мост. | Og nå tar du imot brev. | Og nå du tar imot brev. | После nå сразу глагол: tar du.', 'De sier at en drone er raskere. = Говорят, дрон быстрее. | Ja, men den kan ikke hilse. | Ja, men den ikke kan hilse. | В главной фразе ikke после глагола.']];
const gate = st => { const g = GATE[st / 20 | 0], [m, good, bad, y] = g[st % g.length].split(' | '), [no, ru] = m.split(' = '); return [[no, ru], {o:[good, bad], y}]; };
const RULES = {}, STREETS = [['']], raw = [], HAND = Object.fromEntries(cut(read('words.txt'), /[;\n]/).map(x => x.split('=')));
let st, bag; const rl = {};
for (const [lv, dir] of LV.entries()) for (const f of [1, 2, 3, 4]) if (fs.existsSync(path.join(P, dir, f + '.txt'))) for (const line of rd(`${dir}/${f}.txt`).split('\n')) {
  const l = line.trim(); if (!l) continue; const sp = l.indexOf(' '), k = l.slice(0, sp), v = l.slice(sp + 1).trim();
  if (k === '#') { const [a, b] = cut(v, '|'); st = STREETS.push([a, b]) - 1; }
  else if (k === 'R') { const m = /^(\S+) \| (.*)$/.exec(v), [t, ex, more] = cut(m[2], '|'); if ((lv && base.RULES[m[1]]) || RULES[m[1]]) warn.push('правило уже есть: ' + m[1]); rl[m[1]] = lv; RULES[m[1]] = {t, ex:cut(ex, ';').map(eq), more}; }
  else if (k === '@') { const [t, ru, r, who] = cut(v, '|'); raw.push(bag = {lv, st, t, ru, r, who, w:[], s:[], m:[], p:null, qs:[], o:null}); }
  else if (k === 'w') bag.w = cut(v, ' ; ').map(eq);
  else if (k === 's' || k === 's!') {
    const g = / #([\w-]+)$/.exec(v), b = g ? v.slice(0, g.index) : v, [no0, rest] = eq(b), [ru, ...also] = cut(rest, '~'), m = /\[([^\]]+)\]/.exec(no0);
    if (!m) { warn.push('нет []: ' + l); continue; } const o = m[1].split('|'), full = no0.replace(m[0], o[0]);
    if (new Set(o).size !== 3) warn.push('не три варианта: ' + l);
    swap(full).forEach(x => { if (!also.includes(x)) also.push(x); }); bag.s.push({no:no0.replace(m[0], '___'), full, o, ru, also, type:k === 's!', r:(r => r === 'prep' && !/^(i|på|under)$/.test(o[0]) ? '' : r)(g ? (g[1] === '-' ? '' : g[1]) : bag.r)});
  }
  else if (k === 'c') bag.m.push(eq(v));
  else if (k === '+') { const o = v.split(' | '); if (o.length !== 3) warn.push('+: ' + l); bag.m.push({o:[o[0], o[1]], y:o[2]}); }
  else if (k === 't') { const [who, t] = cut(v, ' | '); bag.p = cut(t, ' / '); bag.pw = who; }
  else if (k === 'q') { const [q, ...o] = cut(v, ' | '); if (o.length !== 3) warn.push('q: ' + l); bag.qs.push({q, o}); }
  else if (k === 'o') { const [q, a] = cut(v, ' | '); bag.o = {q, a}; }
  else warn.push('? ' + l);
}
const ALLR = {...base.RULES, ...RULES}, D = {}, add = (k, v) => { k = k.toLowerCase(); if (!base.D[k] && !D[k]) D[k] = v; };
/* перевод по нажатию: слова уроков, их формы из словаря, остальное — a1/words.txt */
Object.entries(HAND).forEach(([k, v]) => add(k, v));
const lem = {}; raw.forEach(b => b.w.forEach(([n, ru]) => { const w = bare(n).replace(/^å /, ''); if (/^[a-zæøå]+$/i.test(w)) { add(w, ru); lem[w.toLowerCase()] ??= ru; } }));
Object.entries({...base.D}).forEach(([k, v]) => { lem[k] ??= v; }); Object.entries(HAND).forEach(([k, v]) => { lem[k] ??= v; });
Object.entries(FORMS).forEach(([f, ls]) => { if (D[f] || base.D[f]) return; const l = ls.find(x => lem[x]); if (l) add(f, lem[l].includes('(форма') ? lem[l] : (l === f ? lem[l] : lem[l] + ' (форма слова ' + l + ')')); });
const seenR = new Set(Object.keys(base.RULES)), hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10), spaced = s => s.replace(/([?.,!])(?= |$)/g, ' $1').replace(/\s+/g, ' ').trim();
const ruOf = x => { const k = x.toLowerCase(); return /^\S+$/.test(x) ? (base.D[k] || D[k]) : null; }, say = (who, t) => ({say:t, f:hash(who + '|' + t)});
const audio = [], RR = s => s.r || undefined;
const why = s => Object.fromEntries(s.o.slice(1).map(x => { const a = ruOf(x), b = ruOf(s.o[0]), rule = s.r && ALLR[s.r]; return [x, !s.r || (['hva', 'pers', 'prep', 'far', 'meg'].includes(s.r) && a && b && a !== b && !/форма/.test(a + b)) ? (a && b && a !== b && !/форма слова/.test(a + b) ? `${x} — ${a}, а здесь ${s.o[0]} — ${b}.` : `Правильно так: ${s.full}`) : rule.t]; }));
const yy = s => s.r ? ALLR[s.r].t : ruOf(s.o[0]) ? `${s.o[0]} — ${ruOf(s.o[0])}.` : `Правильно так: ${s.full}`;
const T = {
  gap: s => ({k:'gap', no:s.no, ru:s.ru, o:s.o, w:why(s), y:yy(s), r:RR(s)}),
  build: s => ({k:'build', ru:s.ru, a:spaced(s.full), x:s.o.slice(1).filter(x => !/ /.test(x) && !s.full.toLowerCase().split(/[ ?.,!]+/).includes(x.toLowerCase())).slice(0, 1), also:s.also.map(spaced), alsoNote:'Так тоже верно!', y:yy(s), r:RR(s)}),
  type: s => ({k:'type', ru:s.ru, a:[s.full, ...s.also], no:s.o.slice(1).filter(x => !/ /.test(x)), y:yy(s), r:RR(s)}),
  pick: s => ({k:'pick', q:`Как сказать «${s.ru.replace(/\.$/, '')}»?`, o:s.o.map(x => s.no.replace('___', x)), w:Object.fromEntries(Object.entries(why(s)).map(([x, y]) => [s.no.replace('___', x), y])), y:'', r:RR(s)}),
  fix: s => { const i = s.no.split(' ').findIndex(x => x.includes('___')), bad = s.o[1]; return / /.test(bad) || / /.test(s.o[0]) ? T.gap(s) : {k:'fix', from:'sau', q:'Овца опять всё перепутала', no:s.no.replace('___', bad), bad:i, good:s.o[0], ru:s.ru, y:why(s)[bad], r:RR(s)}; }
};
const listen = (s, who, n, all) => {
  const v = say(who, s.full), c = {from:who, ...v, r:RR(s), alt:T.gap(s), y:s.ru}; audio.push([v.f, who, s.full]);
  if (n % 3 === 0) return {k:'lpick', ...c, q:'Что вы услышали?', o:[s.ru, ...all.filter(x => x !== s).slice(0, 2).map(x => x.ru)]};
  if (n % 3 === 1) return {k:'lbuild', ...c, q:`Говорит ${NAME[who]}`, a:spaced(s.full), x:T.build(s).x, also:s.also.map(spaced), alsoNote:'Смысл верный, но сказано чуть иначе.', ru:s.ru};
  return {k:'ltype', ...c, q:`Говорит ${NAME[who]}`, ru:s.ru, a:[s.full], no:T.type(s).no};
};
const ORD = [['gap', 'build', 'fix'], ['build', 'pick', 'gap'], ['fix', 'gap', 'build'], ['gap', 'fix', 'build'], ['build', 'gap', 'pick']], BAGS = [], TWS = LV.map(() => ({})), EX = LV.map(() => ({text:[], listen:[], say:[], chat:[]}));
const gend = {}, first = new Map();
raw.forEach((b, n) => {
  const i = n % 5, k = b.st - b.lv * 20, id = b.lv * 121 + k * 6 + i, EXAM = EX[b.lv], TW = TWS[b.lv], who = b.who, tasks = [], it = b.w.map(([no, ru]) => { const p = PRON[no] || PRON[bare(no)]; if (!p && !b.lv) warn.push('нет произношения: ' + no); return [no, p ? (no !== bare(no) && !PRON[no] ? (/^en /.test(no) ? 'эн ' : /^ei /.test(no) ? 'эй ' : 'этт ') : '') + p : '', ru]; });
  if (b.w.length < 6 || b.s.length !== 5) warn.push(`${b.t}: слов ${b.w.length}, фраз ${b.s.length}`); if (!b.m.length && !b.p) warn.push(b.t + ': нет ни чата, ни письма');
  const nr = [b.r, ...b.s.map(s => s.r)].find(r => r && !seenR.has(r)), rule = nr || (first.has(b.st) ? undefined : b.r); if (nr) seenR.add(nr); first.set(b.st, 1);
  [b.r, ...b.s.map(s => s.r)].forEach(r => { if (r && !ALLR[r]) warn.push(b.t + ': нет правила ' + r); });
  tasks.push({k:'word', from:who, q:b.ru, it:it.slice(0, 3)});
  const v0 = it[0], ow = it.slice(1, 3); tasks.push(i % 2 ? {k:'pick', q:`Как по-норвежски «${v0[2]}»?`, o:[v0[0], ow[0][0], ow[1][0]], w:Object.fromEntries(ow.map(x => [x[0], `${x[0]} — ${x[2]}.`])), y:''} : {k:'pick', from:who, no:v0[0], q:'Что это значит?', o:[v0[2], ow[0][2], ow[1][2]], w:Object.fromEntries(ow.map(x => [x[2], `${x[2]} — ${x[0]}.`])), y:`${v0[0]} — ${v0[2]}.`});
  tasks.push({k:'word', from:who, q:b.ru, it:it.slice(3), rule});
  const aud = b.s.filter(s => !s.type).pop(); let j = 0;
  b.s.forEach(s => tasks.push(s.type ? T.type(s) : s === aud ? listen(s, who, n, b.s) : T[ORD[i][j++]](s)));
  const pr = [], sn = new Set(), sr = new Set(); it.forEach(x => { if (!sn.has(x[0]) && !sr.has(x[2])) { sn.add(x[0]); sr.add(x[2]); pr.push([x[0], x[2]]); } }); tasks.push({k:'pairs', p:pr.slice(0, 5)});
  (gend[b.st] ??= []).push(...b.w.map(x => x[0].match(/^(en|et) ([a-zæøå]+)$/)).filter(Boolean).map(m => [m[2], m[1]]).filter(([w]) => ruOf(w)));
  if (i === 1 || i === 3) { const g = gend[b.st], a = g.filter(x => x[1] === 'en').slice(-3), c = g.filter(x => x[1] === 'et').slice(-3); if (a.length > 1 && c.length) { tasks.push({k:'sort', bins:['en', 'et'], it:[...a, ...c].slice(0, 5), r:'art'}); gend[b.st] = []; } }
  if (b.m.length) { const t = {k:'chat', from:who, r:b.r, m:b.m}; tasks.push(t); EXAM.chat.push([id, tasks.length - 1]); }
  if (b.p) {
    if (b.qs.length < 1) warn.push(b.t + ': нет вопросов'); const qs = b.qs.map(q => ({...q, y:`Верный ответ: ${q.o[0].toLowerCase()}.`})), full = b.p.join(' '), w = b.pw === 'polly' ? 'elg' : b.pw;
    const t = {k:'text', from:b.pw, q:`Пишет ${NAME[b.pw]}`, p:b.p, qs, r:b.r};
    if (b.st > 2 && !(b.st % 2) && !raw.slice(n - i, n).some(x => x.lt)) { b.lt = 1; const v = say(w, full); audio.push([v.f, w, full]); tasks.push({k:'ltext', from:b.pw, ...v, q:`Голосовое письмо: ${NAME[b.pw]}`, p:b.p, qs, r:b.r, alt:t}); EXAM.listen.push([id, tasks.length - 1]); }
    else { tasks.push(t); EXAM.text.push([id, tasks.length - 1]); }
  }
  if (b.o) tasks.push({k:'free', from:who, q:b.o.q, a:b.o.a});
  tasks.forEach((t, x) => { if (t.say && t.k !== 'ltext') EXAM.listen.push([id, x]); if (t.k === 'type' || t.k === 'build') EXAM.say.push([id, x]); });
  b.s.forEach((s, x) => { if (!s.r) return; const t = (x + n) % 2 ? T.gap(s) : T.build(s); (TW[s.r] ??= []).push({...t, u:id}); });
  BAGS[id] = {t:b.t, ru:b.ru, who, tasks};
  if (i === 4) { /* мост: вся улица вперемешку, без подсказок новых слов */
    const L = raw.slice(n - 4, n + 1), ws = L.map(x => x.w[4]).map(x => [x[0], x[1]]), pick = L.map((x, z) => x.s[(z + 1) % 4]), ls = L[1].s[0], v = say('troll', ls.full); audio.push([v.f, 'troll', ls.full]);
    BAGS[id + 1] = {t:'Troll', ru:'Мост: ' + STREETS[b.st][1], who:'troll', bridge:1, tasks:[{k:'pairs', p:ws.filter((x, z) => ws.findIndex(y => y[1] === x[1] || y[0] === x[0]) === z)}, ...pick.map((s, z) => T[['type', 'build', 'fix', 'type', 'build'][z]](s)), {k:'ltype', from:'troll', ...v, q:'Тролль бурчит себе под нос', ru:ls.ru, a:[ls.full, ...ls.also], no:T.type(ls).no, y:ls.ru, r:RR(ls), alt:T.build(ls)}, T.pick(L[3].s[2]), {k:'chat', from:'troll', r:L[0].r, m:[...gate(b.st), ...(L.find(x => x.m.length && x.st === b.st)?.m.slice(0, 4) || [])]}]};
  }
});
/* итоговая проверка уровня: набирается заново из всех его улиц (game.js: examQ) */
LV.forEach((d, l) => { const c = d.toUpperCase(); BAGS[l * 121 + 120] = {t:'Eksamen ' + c, ru:'Проверка: чтение, слух, слова и свои фразы', who:'kari', exam:EX[l], tasks:[]}; });
for (let x = 6; x < BAGS.length; x++) if (!BAGS[x]) { warn.push('нет сумки ' + x); BAGS[x] = {t:'', ru:'', who:'kari', tasks:[]}; }
const need = new Set(), scan = s => String(s).toLowerCase().match(/[a-zæøå]+/g)?.forEach(w => { if (!base.D[w] && !D[w]) need.add(w); });
raw.forEach(b => { b.p?.forEach(scan); b.m.forEach(m => Array.isArray(m) && scan(m[0])); b.s.forEach(s => scan(s.no.replace('___', ''))); });
const dl = {}; raw.forEach(b => { const go = s => String(s).toLowerCase().match(/[a-zæøå]+/g)?.forEach(w => { dl[w] = Math.min(dl[w] ?? 9, b.lv); }); b.p?.forEach(go); b.m.forEach(m => go(Array.isArray(m) ? m[0] : m.o.join(' '))); b.s.forEach(x => go(x.full + ' ' + x.o.join(' '))); b.w.forEach(x => go(x[0])); });
const kb = LV.map((d, l) => {
  const f = l ? `lessons-${d}.js` : 'lessons.js', only = (o, t) => Object.fromEntries(Object.entries(o).filter(([k]) => t(k)));
  const dd = only(D, k => dl[k] === l || (!dl[k] && !l));
  fs.writeFileSync(path.join(P, f), `/* собрано tools/lessons.mjs из ${d}/ — руками не править */\n` + `Object.assign(RULES, ${JSON.stringify(only(RULES, k => rl[k] === l))});\nObject.assign(D, ${JSON.stringify(dd)});\nBAGS.push(...${JSON.stringify(BAGS.slice(l ? l * 121 : 6, l * 121 + 121))});\nSTREETS.push(...${JSON.stringify(STREETS.slice(l * 20 || 1, l * 20 + 20))});\n((x) => { for (const r in x) (TW[r] ||= []).push(...x[r]); })(${JSON.stringify(TWS[l])});\n`);
  return f + ' ' + (fs.statSync(path.join(P, f)).size >> 10) + ' КБ';
});
fs.writeFileSync(path.join(P, 'audio.json'), JSON.stringify([...new Map(audio.map(x => [x[0], x])).values()]));
console.log(`улиц ${STREETS.length}, сумок ${BAGS.length}, заданий ${BAGS.reduce((n, b) => n + (b ? b.tasks.length : 0), 0)}, слов ${new Set(raw.flatMap(b => b.w.map(x => x[0]))).size}, правил ${Object.keys(ALLR).length}, записей ${audio.length}; ${kb.join(', ')}`);
if (need.size) console.log('без перевода ' + need.size + ':', [...need].join(' ')); if (warn.length) { console.log(warn.length + ' замечаний:\n' + warn.slice(0, 60).join('\n')); process.exitCode = 1; }
