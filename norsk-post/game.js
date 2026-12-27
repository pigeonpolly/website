{
const app = document.getElementById('app'), tip = document.getElementById('tip');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L = s => esc(s).replace(/&#39;/g, '’').replace(/(&\w+;)|(?![A-C][12]\b)[A-Za-zÆØÅæøå]+(?:[ ,]+[A-Za-zÆØÅæøå]+)*/g, (m, e) => e ? m : `<span class="n">${m}</span>`);
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const UID = window.PP_UID || '', KEY = 'pp-post-v1' + (UID ? '-' + UID : ''), BLANK = {done:0, runs:0, cur:null, weak:[], back:0, days:[], stamps:[], combo:0, name:'', seen:{}, n:{}, at:0};
const S = Object.assign({}, BLANK, (() => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch { return {}; } })());
let net = '', timer, dirty = false;
const keep = () => { try { localStorage[KEY] = JSON.stringify(S); } catch {} };
const save = () => { S.at = Date.now(); keep(); if (UID) { dirty = true; clearTimeout(timer); timer = setTimeout(push, 700); } };
const push = () => { if (!UID || !dirty) return; dirty = false; clearTimeout(timer); return fetch('/api/norsk/post', {method:'POST', keepalive:true, credentials:'same-origin', headers:{'content-type':'application/json'}, body:JSON.stringify({state:S})}).then(r => { if (!r.ok) throw r.status; net = ''; }).catch(() => { dirty = true; net = 'Нет связи. Прогресс сохранится в профиль, когда она появится'; }); };
/* новее то, что сохранено позже; пройденное, марки и дни не теряются никогда */
const merge = o => { if (!o || !o.at) return; const u = (a, b) => [...new Set([...(a || []), ...(b || [])])], m = {done:Math.max(S.done, o.done || 0), runs:Math.max(S.runs, o.runs || 0), days:u(S.days, o.days), stamps:u(S.stamps, o.stamps), seen:{...o.seen, ...S.seen}, n:Object.fromEntries([...new Set([...Object.keys(S.n), ...Object.keys(o.n || {})])].map(k => [k, Math.max(S.n[k] || 0, (o.n || {})[k] || 0)]))}; Object.assign(S, o.at > S.at ? {...BLANK, ...o} : {}, m); if (S.cur && S.cur.b >= 0 && S.cur.b < S.done) S.cur = null; keep(); };
const pull = () => fetch('/api/norsk/post', {credentials:'same-origin'}).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(d => { const o = d.state || {}, mine = S.at; merge(o); net = ''; if (mine > (o.at || 0)) { dirty = true; push(); } }).catch(() => { net = 'Нет связи. Играть можно, прогресс сохранится позже'; });
const day = (o = 0) => { const d = new Date(); d.setDate(d.getDate() - o); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };
/* серия: до двух пропусков за 7 дней Полли держит зонт */
function streak() { let n = 0, miss = []; for (let i = 0; i < 400; i++) { if (S.days.includes(day(i))) n++; else if (i) { miss = miss.filter(m => i - m < 7); miss.push(i); if (miss.length > 2) break; } } return n; }
const POSE = {stand:[0,0], letter:[0,240], letter2:[104,240], yay:[416,240], yay2:[520,240], point:[416,0], coffee:[624,0], wave:[624,240], oops:[104,360], sleep:[624,360], guitar:[312,360]};
const polly = p => `<div class="polly" style="background-position:-${POSE[p][0]}px -${POSE[p][1]}px"></div>`;
const plur = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c);
const words = s => s.split(/(\s+)/).map(w => { const k = w.toLowerCase().replace(/[^a-zæøå]/g, ''); return D[k] ? `<button class="w" data-w="${k}">${esc(w)}</button>` : L(w); }).join('');
let tt; const say = x => { tip.innerHTML = L(x); tip.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tip.classList.remove('on'), 2200); };
app.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) { e.stopPropagation(); add('tap'); check(); keep(); say(w.textContent.replace(/[.,!?…]/g, '') + ' — ' + D[w.dataset.w]); } });
const ALL = Object.values(STAMPS).flat(), fresh = [], have = x => Math.min(x[5], x[6](S) || 0), add = (k, v = 1) => { S.n[k] = (S.n[k] || 0) + v; };
const check = () => { ALL.forEach(x => { if (!S.stamps.includes(x[0]) && have(x) >= x[5]) { S.stamps.push(x[0]); fresh.push(x); } }); };
const mark = (x, got) => `<span class="mk ${got ? '' : 'no'}" style="--c:${x[4]}"><img src="art/${x[3]}.png" alt=""></span>`;
const show = h => { app.innerHTML = h; scrollTo(0, 0); };
const on = (q, f) => app.querySelectorAll(q).forEach((b, i) => b.onclick = e => f(b, i, e));

/* уровень — 121 сумка подряд: 20 улиц по 6 остановок и экзамен */
const PER = 121, NL = Math.floor(BAGS.length / PER), lvOf = b => Math.min(NL - 1, b / PER | 0), code = l => LEVELS[l][0];
const street = b => lvOf(b) * 20 + (b % PER / 6 | 0), cake = (l, trial) => Cake.open(app, {level:code(l), name:S.name, trial, rename:n => { S.name = n; save(); }, done:home});

/* ---------- маршрут ---------- */
const HC = ['#c8402f', '#e0a33a', '#f1e9da', '#4f8a78', '#d9775b'];
const house = (i, lit) => `<svg viewBox="3 4 46 44" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3b4a63" d="M4 20h2v-3h3v-3h4v-3h4V8h4V5h10v3h4v3h4v3h4v3h3v3h2v3H4z"/><path fill="${HC[i]}" d="M7 22h38v24H7zM12 17h28v5H12zM18 12h16v5H18z"/><path fill="#0002" d="M36 22h9v24h-9z"/><path fill="${lit ? '#ffe08f' : '#7f9aa4'}" d="M23 14h6v6h-6zM12 28h7v7h-7zM33 28h7v7h-7z"/><path fill="#7a4f38" d="M22 31h8v15h-8z"/></svg>`;
const bridge = `<img src="art/troll.png" alt="">`;
const lines = () => { const d = S.done, b = BAGS[Math.min(d, BAGS.length - 1)]; return S.cur ? 'Письма ждут там, где мы остановились!' : d === 0 ? 'Hei! Я тут на стажировке. По‑норвежски пока ни слова. Поможете?' : d >= BAGS.length ? 'Дипломы висят над кассой. Повторим что-нибудь?' : b.exam ? 'Последний шаг: экзамен! Выберите минут десять, я с вами.' : b.bridge ? 'Впереди мост. Тролль проверит, чему мы научились.' : d === 3 ? 'Овца обещала больше не есть адреса…' : d === 6 ? 'Мост открыт! А то письмо без адреса всё ещё у меня…' : d % PER === 0 ? LEVELS[lvOf(d)][3] : d % PER % 30 === 0 ? `Новый район! Говорят, здесь ${AREAS[lvOf(d) * 4 + (d % PER / 30 | 0)][1]}.` : d % PER % 6 === 0 ? 'Новая улица! Кажется, тут пахнет вафлями.' : ['Сумка собрана. Пойдём?', `Следующий адрес: ${WHO[b.who]}. Идём?`, 'Я выспалась и готова нести письма.', 'Пять минут, и сумка пуста. Проверено.'][d % 4]; };
function home() {
  const s = streak(), fin = S.done >= BAGS.length, b = BAGS[Math.min(S.done, BAGS.length - 1)];
  const V = lvOf(S.done), V0 = V * PER, at = S.done - V0, D0 = Math.min(3, at / 30 | 0), stopAt = i => { const x = BAGS[i], here = i === S.done; return `<button class="stop ${i < S.done ? 'ok' : here ? 'here' : ''}" data-t="${esc(x.t + ' — ' + x.ru)}" aria-label="${esc(x.t + ', ' + x.ru)}${i < S.done ? ', пройдено' : here ? ', вы здесь' : ''}">${i % PER % 6 === 5 ? bridge : house(i % PER % 6, i <= S.done)}${here ? `<span class="who">${polly('letter')}</span>` : ''}</button>`; };
  const past = l => `<div class="lv old"><b>${code(l)}</b><div><strong>${LEVELS[l][1]}: пройдено</strong></div><button class="lnk ck" data-l="${l}">Диплом</button></div>`;
  show(`<div class="home"><div class="side"><header class="sky"><svg viewBox="0 0 140 68" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff1cf" d="M112 8h10v2h2v10h-2v2h-10v-2h-2V10h2z"/><path fill="#b98a9c" d="M0 46h6v-6h6v-7h6v-6h6v-6h6v6h6v7h8v5h8v-7h8v-9h6v-7h6v7h6v8h8v7h10v-6h8v-6h8v5h8v7h14v30H0z"/><path fill="#fffaf0" d="M24 21h6v6h4v4h-4v-2h-4v3h-4v-5h2zM66 16h6v7h5v5h-4v-2h-4v4h-4v-7h1z"/><path fill="#5f6f8c" d="M0 56h12v-5h14v-4h16v5h20v4h22v-6h16v-4h18v5h22v18H0z"/><path fill="#1f5f74" d="M0 62h140v6H0z"/><path fill="#8fc0c6" d="M80 64h14v1H80zM104 63h20v1h-20z"/></svg><h1>Почта Полли</h1><p>${lines()}</p>${polly(S.cur ? 'letter2' : fin ? 'yay' : 'letter')}</header>
  <div class="bar"><span>${s ? 'В пути ' + plur(s, 'день', 'дня', 'дней') : 'Первый день'}</span><button id="alb">Марки: ${S.stamps.length}</button></div>
  <section class="now"><div><h2>${fin ? 'Сумка вперемешку' : S.cur && (BAGS[S.cur.b] || {}).exam || b.exam ? 'Экзамен ' + code(V) : L(b.t)}</h2><p>${S.cur ? `Осталось ${plur(S.cur.q.length - S.cur.i, 'письмо', 'письма', 'писем')}` : fin ? 'Повторение всех уровней' : b.ru}</p></div><button class="btn" id="go">${S.cur ? 'Продолжить' : fin ? 'Повторить' : 'Взять сумку'}</button></section></div>
  <section class="road">${LEVELS.slice(0, V).map((x, l) => past(l)).join('')}${fin ? past(V) : `<h2>Уровень ${code(V)}</h2><div class="all" role="img" aria-label="Пройдено ${at} из ${PER}"><i style="width:${at / PER * 100}%"></i></div>${AREAS.slice(V * 4, V * 4 + 4).map((a, d) => `<details class="area" ${d === D0 ? 'open' : ''}><summary><b>${a[0]}</b><span>${at >= (d + 1) * 30 ? 'пройден' : d === D0 ? `${Math.min(30, at - d * 30)} из 30` : 'впереди'}</span><em>${a[1]}</em></summary>${STREETS.slice(V * 20 + d * 5, V * 20 + d * 5 + 5).map((x, k) => { const n = d * 5 + k, from = V0 + n * 6, st = S.done >= from + 6 ? 'пройдена' : S.done >= from ? `${S.done - from} из 6` : ''; return `<div class="str ${S.done >= from ? '' : 'soon'}"><h3>${n + 1}. ${x[0]} <span>${st}</span></h3><p>${x[1]}</p><div class="stops">${[0, 1, 2, 3, 4, 5].map(k => stopAt(from + k)).join('')}</div></div>`; }).join('')}</details>`).join('')}
  <div class="goal"><img src="art/tort.png" alt=""><div><h3>Экзамен, торт ${code(V)} и диплом</h3><button class="lnk ck" data-l="${V}" data-try="1">Заглянуть заранее</button>${at < 120 ? `<button class="lnk" id="jump">Уже знаю ${code(V)}: сразу на экзамен</button>` : ''}</div></div>`}
  <div class="next">${LEVELS.slice(V + 1).map(l => `<div class="lv"><b>${l[0]}</b><div><strong>${l[1]}</strong> ${l[2]}</div></div>`).join('')}</div>
  ${UID ? `<p class="net">${net || 'Прогресс сохраняется в вашем профиле'}</p><a class="lnk" href="/norsk/">Учебник норвежского</a>` : '<p class="net">Это проба: прогресс хранится только в этом браузере</p>'}</section></div>`);
  on('.stop', x => say(x.dataset.t)); const cur = app.querySelector('.here .who'); if (cur && (V || at % 30 > 5)) cur.scrollIntoView({block:innerWidth < 1000 ? 'center' : 'nearest'});
  on('#go', () => S.cur ? step() : start()); on('#alb', album);
  on('.ck', x => cake(+x.dataset.l, !!x.dataset.try));
  on('#jump', x => { if (!x.dataset.ok) { x.dataset.ok = 1; x.textContent = `Начать экзамен ${code(V)}? Нужно 80 %`; return; } start(V0 + PER - 1); });
}
function album() {
  show(`<div class="alb"><div class="top"><button id="b" aria-label="Назад">←</button><span>${S.stamps.filter(i => ALL.some(x => x[0] === i)).length} из ${ALL.length}</span></div><h1>Альбом марок</h1>${Object.entries(STAMPS).map(([h, l]) => `<h3>${h}</h3><div class="sts">${l.map(x => { const g = S.stamps.includes(x[0]); return `<button class="mb" data-id="${x[0]}" aria-label="${g || h !== 'Секретные' ? esc(x[1]) : 'Секретная марка'}${g ? '' : ', ещё не получена'}">${mark(x, g)}</button>`; }).join('')}</div>`).join('')}</div><div id="det" role="status"></div>`);
  on('#b', home);
  on('.mb', b => { const x = ALL.find(y => y[0] === b.dataset.id), g = S.stamps.includes(x[0]), sec = !g && STAMPS['Секретные'].includes(x), d = app.querySelector('#det'), was = b.classList.contains('sel'); app.querySelectorAll('.mb.sel').forEach(y => y.classList.remove('sel')); if (was) { d.innerHTML = ''; return; } b.classList.add('sel');
    d.innerHTML = `<div class="det pop">${mark(x, g)}<div><b>${sec ? 'Секретная марка' : esc(x[1])}</b><p>${sec ? 'За что её дают, Полли не признаётся.' : esc(x[2])}</p>${g || sec || x[5] < 2 ? '' : `<div class="pr"><i style="width:${have(x) / x[5] * 100}%"></i></div><small>${have(x)} из ${x[5]}</small>`}</div></div>`; });
}

/* ---------- клавиатура: 1–9 и 0 — вариант или слово, Backspace — убрать слово, Enter — проверить/дальше, пробел — послушать ---------- */
addEventListener('keydown', e => {
  const f = document.activeElement, q = x => app.querySelector(x); if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || q('.cake') || /INPUT|TEXTAREA/.test(f.tagName)) return;
  const press = b => { if (b && !b.disabled) { e.preventDefault(); b.click(); } }, onBtn = f.tagName === 'BUTTON' || f.tagName === 'SUMMARY' || f.tagName === 'A';
  if (/^\d$/.test(e.key) && q('.play')) press([...app.querySelectorAll('#b .opts .o,#b .row:not(.line) .o,#b .bin')][(+e.key + 9) % 10]);
  else if (e.key === 'Backspace' && q('#ln .o:last-child')) press(q('#ln .o:last-child'));
  else if (e.key === 'Enter' && !onBtn) press(q('#n') || q('#ck') || q('#go'));
  else if (e.key === ' ' && !onBtn && q('#v button')) press(q('#v button'));
});

/* ---------- сумка ---------- */
const get = r => r[0] === 't' ? (TW[r[1]] || [])[r[2]] : (BAGS[r[0]] || {tasks:[]}).tasks[r[1]];
const DRILL = ['gap', 'build', 'type', 'fix', 'pick'], some = (b, ks, n = 1) => BAGS[b] ? shuf(BAGS[b].tasks.map((t, i) => [t, [b, i]]).filter(x => ks.includes(x[0].k) && (x[0].r || !ks.includes('pick')))).slice(0, n).map(x => x[1]) : [];
/* экзамен уровня: чтение, слух, слова и правила, переписка, своё письмо — каждый раз заново, со всех улиц */
const examQ = e => { const E = BAGS[e].exam, z = x => x[0] % PER / 30 | 0; const part = (a, n) => { a = shuf(a); const out = [], st = new Set(); for (const x of a) if (!st.has(z(x)) || out.length + 4 - st.size <= n) { if (out.length < n) { out.push(x); st.add(z(x)); } } return out; }; return [...part(E.say, 7), ...part(E.listen, 4), ...part(E.text, 2), ...part(E.chat, 2), [e - 2, BAGS[e - 2].tasks.length - 1]]; };
const ref = (b, i) => [b, i];
/* знакомство со словами стоит на месте, задания между ними перемешиваются; текст и переписка — в конце */
function mix(b) { const out = []; let seg = []; const flush = () => { out.push(...shuf(seg)); seg = []; }; BAGS[b].tasks.forEach((t, i) => { if (['word', 'text', 'chat', 'order', 'name'].includes(t.k)) { flush(); out.push(ref(b, i)); } else seg.push(ref(b, i)); }); flush(); return out; }
/* похожее задание на то же правило, но только с уже пройденных улиц; '#сумка.номер' — само задание */
const twin = (r, not) => { if (r[0] === '#') { const x = r.slice(1).split('.').map(Number); return get(x) ? x : null; } const l = (TW[r] || []).map((x, i) => ['t', r, i, x.u || 0]).filter(x => x[3] <= S.done).map(x => x.slice(0, 3)).filter(x => !not.some(n => '' + n === '' + x)); return l.length ? shuf(l)[0] : null; };
function start(exam) {
  let q, b = exam || S.done;
  if (b >= BAGS.length) { b = -1; const all = BAGS.flatMap((x, i) => x.tasks.map((t, j) => [i, j]).filter(r => !['word', 'name'].includes(get(r).k))), seen = {}; q = shuf(all).filter(r => { const k = get(r).k; seen[k] = (seen[k] || 0) + 1; return seen[k] < 2; }).slice(0, 8); }
  else if (BAGS[b].exam) q = examQ(b);
  else { q = mix(b); /* старое возвращается через сумку, через улицу и через район */
    if (b > 6 && !BAGS[b].bridge) [b - 2, b - 7, b - 31].filter(x => x >= 0).slice(b % 2, b % 2 + 2).forEach((x, i) => q.splice(Math.min(4 + i * 3, q.length), 0, ...some(x, DRILL))); }
  /* старые ошибки приносит Чайка: не чаще, чем через урок, и не больше двух */
  let gull = [];
  if (S.weak.length && S.runs - S.back >= 2 && b !== 0 && !(BAGS[b] || {}).exam) { gull = S.weak.slice(0, 2).map(r => twin(r, []) || null).filter(Boolean); S.back = S.runs; const at = Math.min(3, q.length); q.splice(at, 0, ...gull); }
  S.cur = {b, q, i:0, extra:[], gull:gull.map(String), mute:false, miss:0, right:0}; save(); step();
}
function step() {
  const C = S.cur; if (C.i >= C.q.length) return finish();
  const r = C.q[C.i]; let t = get(r); if (!t) { S.cur = null; save(); return home(); } /* уроки обновились, пока сумка ждала */ if (t.say && C.mute) t = t.alt;
  const again = C.extra.includes(C.i), gull = C.gull.includes('' + r) && !again, hint = S.seen[t.k] ? '' : HINT[t.k];
  show(`<div class="play"><div class="top"><button id="q" aria-label="Выйти, прогресс сохранится">×</button><div class="env" role="img" aria-label="Письмо ${C.i + 1} из ${C.q.length}">${C.q.map((_, i) => `<i class="${i < C.i ? 'on' : ''}"></i>`).join('')}</div></div><div class="letter pop" id="l">${gull ? '<p class="rule">Чайка вернула письмо с прошлой улицы. Вспомним?</p>' : again ? '<p class="rule">Письмо вернулось на почту. Похожее задание:</p>' : ''}<div class="ask">${t.from && t.from !== 'polly' ? `<img src="art/${t.from}.png" alt="${WHO[t.from]}">` : polly({pairs:'letter2', gap:'oops', build:'letter', type:'point', sort:'coffee', name:'wave'}[t.k] || 'stand')}<div><h2>${L(t.c || CMD[t.k])}</h2>${t.q ? `<p>${L(t.q)}</p>` : ''}</div></div>${hint ? `<p class="hint1">${L(hint)}</p>` : ''}<div id="b" style="display:contents"></div></div><div id="f"></div></div>`);
  on('#q', home); T[t.k](t, app.querySelector('#b'), (ok, o = {}) => answer(t, ok, o));
}
const foot = h => { app.querySelector('#f').innerHTML = h; };
const next = () => { S.cur.i++; save(); step(); };
function record(t, ok) {
  const C = S.cur, at = C.q[C.i], exam = (BAGS[C.b] || {}).exam, r = t.r || (at[0] === 't' ? at[1] : ['text', 'ltext', 'chat', 'pairs'].includes(t.k) ? null : '#' + at[0] + '.' + at[1]), again = C.extra.includes(C.i);
  if (ok) { C.right++; S.combo++; S.n.best = Math.max(S.n.best || 0, S.combo); if (again) add('fix'); if (t.say) add('voice'); if (['chat', 'text', 'type'].includes(t.k)) add(t.k); if (t.k === 'ltext') add('text'); if (t.k === 'ltype') add('type'); if (C.gull.includes('' + C.q[C.i])) { S.weak = S.weak.filter(x => x !== r); add('gull'); } }
  else { C.miss++; S.combo = 0; if (r && !S.weak.includes(r)) S.weak.push(r); if (r && !again && !exam) { const n = twin(r, C.q) || C.q[C.i]; C.extra.push(C.q.length); C.q.push(n); } }
  check(); save();
}
const PRAISE = ['Доставлено!', 'Точно в ящик!', 'Bra! Хорошо!', 'Flott! Отлично!'];
function answer(t, ok, o) {
  S.seen[t.k] = 1; record(t, ok); app.querySelectorAll('#b button:not(.w),#b input').forEach(x => x.disabled = true);
  const rule = RULES[t.r], party = ok && S.combo && S.combo % 5 === 0;
  foot(`<div class="fb pop ${ok ? '' : 'no2'}" role="status"><div class="hd"><h3>${ok ? (party ? `${S.combo} подряд!` : PRAISE[S.combo % 4]) : 'Письмо ушло не туда'}</h3>${polly(ok ? (party ? 'yay' : 'wave') : 'oops')}</div>${o.fix ? `<p class="fix">${L(o.fix)}</p>` : ''}${o.note || !ok ? `<p>${L(o.note || t.y || (rule ? rule.t : ''))}</p>` : ''}<p id="ex" hidden></p>${ok || !rule ? `<button class="btn" id="n">${ok ? 'Дальше' : 'Понятно'}</button>` : `<div class="bt"><button class="lnk" id="e">Ещё пример</button><button class="btn" id="n">Понятно</button></div>`}</div>`);
  const same = [t.no, o.fix, t.a, t.say].filter(Boolean).map(x => String(x).replace(/ ([?.,!])/g, '$1')), ex = rule ? rule.ex.filter(x => !same.includes(x[0])) : [];
  let k = 0; on('#e', () => { const p = app.querySelector('#ex'), x = ex[k++ % ex.length]; p.hidden = false; p.innerHTML = `<b>${L(x[0])}</b> — ${L(x[1])}`; app.querySelector('#f').scrollIntoView({block:'end'}); });
  on('#n', next); app.querySelector('#n').focus({preventScroll:true}); app.querySelector('#f').scrollIntoView({block:'end'});
}
const opts = (o, cls = '') => `<div class="opts ${cls}">${o.map(x => `<button class="o" data-v="${esc(x)}">${L(x)}</button>`).join('')}</div>`;
function choose(t, el, html, good, done) { el.innerHTML = html + opts(shuf(t.o)); on('#b .o', b => { const v = b.dataset.v, ok = v === good; b.classList.add(ok ? 'good' : 'bad'); if (!ok) [...app.querySelectorAll('#b .o')].find(x => x.dataset.v === good).classList.add('good'); done(ok, {note:ok ? '' : (t.w || {})[v]}); }); }
const join = a => a.join(' ').replace(/ ([?.,!])/g, '$1');
const voice = t => `<div class="voice" id="v"><button class="pl" aria-label="Послушать голосовое"><svg width="24" height="26" viewBox="0 0 12 13" shape-rendering="crispEdges"><path fill="#fff" d="M2 0h2v1h2v2h2v2h2v3H8v2H6v2H4v1H2z"/></svg></button><div class="wv">${Array.from({length:22}, (_, i) => `<i style="height:${20 + (i * 47) % 80}%;animation-delay:${i * 37 % 300}ms"></i>`).join('')}</div></div><button class="lnk" id="mute">Сейчас не могу слушать</button>`;
let au; function sound(t) {
  const v = app.querySelector('#v'); v.querySelector('button').onclick = () => { if (au) au.pause(); au = new Audio(t.f ? 'audio/' + t.f + '.mp3' : 'data:audio/mpeg;base64,' + VOICE[t.from + '|' + t.say]); v.classList.add('on'); au.onended = au.onpause = () => v.classList.remove('on'); au.play().catch(() => { v.classList.remove('on'); say(navigator.onLine === false ? 'Нет сети. Нажмите «Сейчас не могу слушать»' : 'Звук не включился, нажмите ещё раз'); }); };
  on('#mute', () => { if (au) au.pause(); S.cur.mute = true; save(); step(); say('Голосовые вернутся в следующей сумке'); });
}
function build(t, el, done, top) {
  const good = t.a.split(' '), pun = /^[?.,!]$/, tiles = shuf([...good.filter(x => !pun.test(x)), ...(t.x || [])]), pick = [], strip = s => s.split(' ').filter(x => !pun.test(x)).join(' ');
  el.innerHTML = `${top}<div class="row line" id="ln"></div><div class="row" id="tl"></div><div class="opts"><button class="btn" id="ck">Проверить</button></div>`;
  const cap = (x, i) => i ? x : x[0].toUpperCase() + x.slice(1), NM = /^(Polly|Pelle|Kari|Elg|Sau|Nisse|Troll|Måke|Olav|Karis|Nisses|Norge|Latvia|Bergen|Riga|Oslo|Bodø|Tromsø|Lofoten|TV)$/, low = x => NM.test(x) ? x : x.toLowerCase();
  const draw = () => { el.querySelector('#ln').innerHTML = pick.map((p, i) => `<button class="o" data-i="${i}">${cap(low(tiles[p]), i)}</button>`).join(''); el.querySelector('#tl').innerHTML = tiles.map((x, i) => `<button class="o ${pick.includes(i) ? 'off' : ''}" data-i="${i}">${low(x)}</button>`).join(''); el.querySelector('#ck').disabled = !pick.length;
    on('#ln .o', b => { pick.splice(+b.dataset.i, 1); draw(); }); on('#tl .o', b => { pick.push(+b.dataset.i); draw(); }); };
  draw(); on('#ck', () => { const v = pick.map(p => tiles[p]).join(' '), also = (t.also || []).some(a => strip(a).toLowerCase() === v.toLowerCase()), ok = v.toLowerCase() === strip(t.a).toLowerCase() || also; done(ok, {fix:join(good), note:also ? t.alsoNote : ok && t.say ? t.ru : ''}); });
}
/* слово из словаря вместо другого — ошибка; лишняя или пропавшая буква — опечатка */
const norm = s => s.toLowerCase().replace(/[^a-zæøå\s]/g, ' ').trim().split(/\s+/);
const lev = (a, b) => { let p = Array.from({length:b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
const fem = w => w === 'ei' ? 'en' : w.length > 4 ? w.replace(/en$/, 'a') : w; /* boken = boka, ei = en */
const typed = (v, a, no = []) => { v = norm(v).map(fem); a = norm(a).map(fem); no = no.map(x => fem(x.toLowerCase())); if (v.length !== a.length) return 0; let r = 2; for (let i = 0; i < a.length; i++) if (v[i] !== a[i]) { if (D[v[i]] || no.includes(v[i]) || a[i].length < 3 || lev(v[i], a[i]) > 1) return 0; r = 1; } return r; };
const C0 = () => S.cur.b;
const T = {
  word(t, el) {
    const R = RULES[t.rule]; el.innerHTML = `<div>${t.it.map(x => `<div class="wd"><b>${L(x[0])}</b><em>${L(x[2])}</em><span>${x[1] ? '[' + L(x[1]) + ']' : ''}</span></div>`).join('')}</div>${R || t.note ? `<div class="rule"><p>${L(R ? R.t : t.note)}</p>${R ? '<button class="lnk" id="mo">Подробнее</button>' : ''}</div>` : ''}`;
    on('#mo', b => { b.outerHTML = `<p>${L(R.more)}</p>`; }); foot('<button class="btn" id="n">Понятно</button>'); on('#n', () => { if (C0() >= 0) add('words', t.it.length); next(); });
  },
  pick(t, el, d) { choose(t, el, t.no ? `<p class="no">${words(t.no)}</p>` : '', t.o[0], d); },
  odd(t, el, d) { choose(t, el, '', t.o[0], (ok, o) => d(ok, {...o, note:t.y})); },
  pic(t, el, d) { choose(t, el, `<img class="pic" src="art/${t.img}.png" alt="Картинка-загадка">`, t.o[0], d); },
  gap(t, el, d) { const g = t.o[0]; choose(t, el, `<p class="no">${t.no.split('___').map(words).join('<span class="blank" id="bl"></span>')}</p><p class="ru">${L(t.ru)}</p>`, g, (ok, o) => { app.querySelector('#bl').outerHTML = `<u>${L(g)}</u>`; d(ok, o); }); },
  lpick(t, el, d) { choose(t, el, voice(t), t.o[0], (ok, o) => d(ok, {...o, fix:t.say})); sound(t); },
  lbuild(t, el, d) { build(t, el, d, voice(t)); sound(t); },
  build(t, el, d) { build(t, el, d, `<p class="no">${L(t.ru)}</p>`); },
  pairs(t, el, d) {
    const A = shuf(t.p), Q = shuf(t.p); let a = null, n = 0, bad = 0; el.innerHTML = `<div class="opts two">${A.map((x, i) => `<button class="o" data-s="0" data-k="${esc(x[0])}">${L(x[0])}</button><button class="o" data-s="1" data-k="${esc(Q[i][0])}">${L(Q[i][1])}</button>`).join('')}</div>`;
    on('#b .o', b => { if (!a || a.dataset.s === b.dataset.s) { a && a.classList.remove('sel'); a = b; b.classList.add('sel'); return; } a.classList.remove('sel'); if (a.dataset.k === b.dataset.k) { [a, b].forEach(x => x.classList.add('off', 'good')); if (++n === t.p.length) d(bad < 2, {note:bad < 2 ? '' : 'Несколько конвертов перепутаны, скоро повторим.'}); } else { bad++; const p = t.p.find(x => x[0] === (a.dataset.s === '0' ? a : b).dataset.k); say(p[0] + ' — ' + p[1]); } a = null; });
  },
  sort(t, el, d) {
    const q = shuf(t.it); let i = 0, bad = []; const draw = () => { el.innerHTML = `<div class="parcel pop n">${q[i][0]}</div><p class="ru" style="text-align:center">${D[q[i][0]]}</p><div class="bins">${t.bins.map(b => `<button class="bin" data-v="${b}">${b}<small>${q.slice(0, i).filter(x => x[1] === b).map(x => x[0]).join(', ') || 'пусто'}</small></button>`).join('')}</div>`;
      on('.bin', b => { if (b.dataset.v !== q[i][1]) { bad.push(q[i]); say(`${q[i][1]} ${q[i][0]}`); } if (++i < q.length) draw(); else d(!bad.length, {fix:bad.map(x => x[1] + ' ' + x[0]).join(', '), note:bad.length ? RULES.art.t : ''}); }); }; draw();
  },
  who(t, el, d) { el.innerHTML = `<p class="no">${words(t.no)}</p><div class="opts">${shuf(t.o).map(x => `<button class="o" data-v="${x[0]}"><img src="art/${x[0]}.png" alt=""><span><b>${WHO[x[0]]}</b><br>${x[1]}</span></button>`).join('')}</div>`; on('#b .o', b => { const ok = b.dataset.v === t.o[0][0]; b.classList.add(ok ? 'good' : 'bad'); d(ok, {fix:ok ? '' : WHO[t.o[0][0]] + ' ' + t.o[0][1]}); }); },
  tf(t, el, d) { el.innerHTML = `<p class="no">${words(t.no)}</p><p class="rule">${L(t.s)}</p><div class="opts two"><button class="o" data-v="1">Верно</button><button class="o" data-v="0">Неверно</button></div>`; on('#b .o', b => { const ok = !!+b.dataset.v === t.ok; b.classList.add(ok ? 'good' : 'bad'); d(ok, {note:t.y}); }); },
  fix(t, el, d) { const w = t.no.split(' '); el.innerHTML = `<p class="ru">${L(t.ru)}</p><div class="row">${w.map((x, i) => `<button class="o" data-i="${i}">${L(x)}</button>`).join('')}</div>`; const g = join(w.map((x, i) => i === t.bad ? t.good + (/[.?!]$/.exec(x) || '') : x)); on('#b .o', b => { const ok = +b.dataset.i === t.bad; b.classList.add(ok ? 'good' : 'bad'); d(ok, {fix:g, note:t.y}); }); },
  order(t, el, d) { const p = [], q = shuf(t.o), draw = () => { el.innerHTML = `<div class="chat">${p.map((x, i) => `<div class="m ${i % 2 ? 'me' : ''}">${L(x)}</div>`).join('')}</div><div class="opts">${q.map(x => `<button class="o ${p.includes(x) ? 'off' : ''}">${L(x)}</button>`).join('')}</div>`; on('#b .o', (b, i) => { p.push(q[i]); if (p.length === q.length) { draw(); const ok = p.every((x, j) => x === t.o[j]); d(ok, {fix:ok ? '' : t.o.join(' → ')}); } else draw(); }); }; draw(); },
  text(t, el, d) {
    let i = 0, k = 0, bad = null; const draw = () => { const more = i < t.p.length - 1; el.innerHTML = `<div class="no" style="display:grid;gap:10px">${t.p.slice(0, i + 1).map(x => `<p>${words(x)}</p>`).join('')}</div>`;
      if (more) { foot('<button class="btn" id="n">Читать дальше</button>'); on('#n', () => { i++; draw(); }); return; }
      foot(''); const z = t.qs[k]; el.insertAdjacentHTML('beforeend', `<p class="rule">${L(z.q)}</p>` + opts(shuf(z.o))); on('#b .o', b => { const ok = b.dataset.v === z.o[0]; if (!ok) bad = bad || z; if (++k < t.qs.length) { if (!ok) say(z.y); draw(); } else { b.classList.add(ok ? 'good' : 'bad'); d(!bad, {note:(bad || z).y}); } }); }; draw();
  },
  name(t, el) { el.innerHTML = `<p class="no">Jeg heter</p><input class="t" id="nm" autocomplete="off" maxlength="30" placeholder="ваше имя" aria-label="Ваше имя" value="${esc(S.name)}"><p class="ru">Это имя попадёт в диплом.</p>`; foot('<button class="btn" id="n">Подписать бланк</button>'); on('#n', () => { const v = app.querySelector('#nm').value.trim(); if (!v) return say('Впишите имя, любое'); S.name = v; next(); say('Hei, ' + v + '!'); }); },
  ltype(t, el, d) { T.type(t, el, (ok, o) => d(ok, {...o, note:o.note || t.ru}), voice(t)); sound(t); },
  ltext(t, el, d) {
    let k = 0, bad = null; const draw = () => { const z = t.qs[k]; el.innerHTML = voice(t) + `<p class="rule">${L(z.q)}</p>` + opts(shuf(z.o)); sound(t);
      on('#b .o', b => { const ok = b.dataset.v === z.o[0]; if (!ok) bad = bad || z; if (++k < t.qs.length) { if (!ok) say(z.y); return draw(); } b.classList.add(ok ? 'good' : 'bad'); el.insertAdjacentHTML('beforeend', `<div class="no lt">${t.p.map(x => `<p>${words(x)}</p>`).join('')}</div>`); d(!bad, {note:(bad || z).y}); }); }; draw();
  },
  /* своя фраза: на сайте проверяет Gemini (/api/norsk/post/check), без него — сравнение с образцом. Ошибкой не считается никогда */
  free(t, el) {
    el.innerHTML = `<textarea class="t fr" id="fr" maxlength="600" rows="5" autocapitalize="sentences" spellcheck="false" placeholder="по-норвежски, как получится" aria-label="Ваш текст по-норвежски"></textarea><div class="keys">${['æ', 'ø', 'å'].map(x => `<button class="o">${x}</button>`).join('')}</div><div id="rs" role="status"></div>`;
    const I = app.querySelector('#fr'), RS = app.querySelector('#rs'); on('.keys .o', b => { I.setRangeText(b.textContent, I.selectionStart, I.selectionEnd, 'end'); I.focus(); });
    const end = () => { S.seen.free = 1; S.cur.right++; add('free'); check(); foot('<button class="btn" id="n">Отправить письмо</button>'); on('#n', next); app.querySelector('#f').scrollIntoView({block:'end'}); };
    const model = h => { RS.innerHTML = `${h}<div class="rule"><p>Можно было так:</p><p><b>${L(t.a)}</b></p></div>`; end(); };
    foot('<button class="btn" id="ck">Проверить</button>');
    on('#ck', async b => { const v = I.value.trim(); if (norm(v).filter(Boolean).length < 3) return say('Напишите хотя бы одну фразу'); I.readOnly = true; b.disabled = true; b.textContent = 'Полли читает…';
      const was = S.cur.i, r = UID ? await fetch('/api/norsk/post/check', {method:'POST', credentials:'same-origin', headers:{'content-type':'application/json'}, body:JSON.stringify({task:t.q, text:v})}).then(r => r.ok ? r.json() : null).catch(() => null) : null;
      if (!app.contains(I) || S.cur.i !== was) return;
      if (!r || !r.fixed) return model('<p>Сравните со своим: глагол на втором месте? После «я» есть глагол?</p>');
      model(`<div class="ai"><p><b>${L(r.praise)}</b></p>${r.notes.length ? `<p>Поправленный текст:</p><p class="no2t">${words(r.fixed)}</p>${r.notes.map(x => `<p>${L(x)}</p>`).join('')}` : '<p>Ошибок нет!</p>'}</div>`); });
  },
  type(t, el, d, top) {
    el.innerHTML = `${top || `<p class="no">${L(t.ru)}</p>`}<input class="t" id="ty" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="по-норвежски" aria-label="Ответ по-норвежски"><div class="keys">${['æ', 'ø', 'å'].map(x => `<button class="o">${x}</button>`).join('')}</div><div class="opts"><button class="btn" id="ck">Проверить</button></div>`;
    const I = app.querySelector('#ty'); on('.keys .o', b => { I.setRangeText(b.textContent, I.selectionStart, I.selectionEnd, 'end'); I.focus(); });
    const go = () => { if (!I.value.trim()) return say('Напишите ответ'); const r = Math.max(...t.a.map(a => typed(I.value, a, t.no))); d(r > 0, {fix:r === 2 ? '' : t.a[0], note:r === 1 ? 'Опечатка, не ошибка. Засчитано!' : ''}); }; on('#ck', go); I.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  },
  chat(t, el, d) {
    let i = 0, bad = null; el.innerHTML = '<div class="chat" id="c"></div><div class="opts" id="a"></div>'; const c = el.querySelector('#c'), a = el.querySelector('#a');
    const run = () => { const m = t.m[i]; if (!m) return d(!bad, {note:bad ? 'Разбор — в самой переписке, жёлтым.' : ''});
      if (Array.isArray(m)) { c.insertAdjacentHTML('beforeend', `<div class="m pop">${m[2] ? `<img src="art/${m[2]}.png" alt="Фото">` : ''}${words(m[0])}${m[1] ? `<small>${L(m[1])}</small>` : ''}</div>`); i++; return run(); }
      a.innerHTML = shuf(m.o).map(x => `<button class="o" data-v="${esc(x)}">${L(x)}</button>`).join(''); a.scrollIntoView({block:'end'});
      on('#a .o', b => { const ok = b.dataset.v === m.o[0]; c.insertAdjacentHTML('beforeend', `<div class="m me">${L(b.dataset.v)}</div>${ok ? '' : `<div class="m r"><b>Mener du «${L(m.o[0])}»?</b><br>${L(m.y)}</div>`}`); if (!ok) bad = bad || m; a.innerHTML = ''; i++; run(); }); }; run();
  }
};
function finish() {
  const C = S.cur, b = C.b, B = BAGS[b] || {}, first = b >= 0, all = C.right + C.miss, pass = !B.exam || C.right / all >= .8;
  if (S.days.length && !S.days.includes(day()) && !S.days.includes(day(1))) S.n.back = 1; if (!S.days.includes(day())) S.days.push(day()); S.runs++; if (first && pass) S.done = Math.max(S.done, b + 1); S.cur = null; if (B.exam && pass) S.n.level = Math.max(S.n.level || 0, lvOf(b) + 1);
  const h = new Date().getHours(); if (!C.miss) add('clean'); if (h === 23 || h === 0) S.n.night = 1; if (h >= 4 && h < 7) S.n.early = 1; check(); save();
  const got = fresh.splice(0), bridge = first && !B.exam && b % PER % 6 === 5, st = first ? street(b) : 0, story = STORY[b], area = bridge && st % 5 === 4 ? AREAS[st / 5 | 0] : null, clue = bridge && CLUES[st];
  const title = B.exam ? (pass ? 'Экзамен сдан!' : 'Почти!') : area ? `${area[0]} пройден!` : bridge ? 'Мост открыт!' : 'Сумка пуста!';
  const sum = B.exam ? (pass ? `Верно ${C.right} из ${all}. Осталось самое главное.` : `Верно ${C.right} из ${all}, а нужно 80 %. Полли уже знает, что повторить. Экзамен каждый раз новый, приходите ещё.`) : C.miss ? `${plur(C.miss, 'письмо', 'письма', 'писем')} пришлось нести дважды. Мы к ним ещё вернёмся.` : 'Все письма с первого раза!';
  show(`<div class="end"><h1>${title}</h1>${polly(!pass ? 'coffee' : bridge ? 'guitar' : 'yay')}<p>${sum}</p>${bridge ? `<p><b>Теперь вы можете ${esc(STREETS[st][1])}.</b></p>` : ''}${story ? `<p><b>${story}</b></p>` : ''}${clue ? `<div class="letter"><p>${clue[0]}</p>${clue[1] ? `<p class="no">${words(clue[1])}</p>` : ''}<p>${clue[2]}</p></div>` : ''}${got.length ? `<div class="got">${got.map(x => `<div>${mark(x, 1)}<b>${esc(x[1])}</b></div>`).join('')}</div>` : ''}<div class="btns"><button class="btn" id="n">${B.exam && pass ? 'К торту!' : 'На маршрут'}</button></div></div>`);
  on('#n', () => B.exam && pass ? cake(lvOf(b)) : home());
}
if (UID) { app.innerHTML = '<div class="end"><p>Полли достаёт вашу сумку…</p></div>'; pull().then(home);
  addEventListener('pagehide', push); addEventListener('online', push);
  /* играли на другом устройстве — подхватить при возвращении на вкладку, но не посреди задания */
  document.addEventListener('visibilitychange', () => { if (document.hidden) push(); else if (app.querySelector('#go')) pull().then(() => app.querySelector('#go') && home()); });
} else home();
}
