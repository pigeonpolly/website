{
const app = document.getElementById('app'), tip = document.getElementById('tip'), KEY = 'pp-post-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const S = Object.assign({done:0, runs:0, cur:null, weak:[], back:0, days:[], stamps:[], combo:0, name:''}, (() => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch { return {}; } })());
const save = () => { try { localStorage[KEY] = JSON.stringify(S); } catch {} };
const day = (o = 0) => { const d = new Date(); d.setDate(d.getDate() - o); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };
/* серия: до двух пропусков за 7 дней Полли держит зонт */
function streak() { let n = 0, miss = []; for (let i = 0; i < 400; i++) { if (S.days.includes(day(i))) n++; else if (i) { miss = miss.filter(m => i - m < 7); miss.push(i); if (miss.length > 2) break; } } return n; }
const POSE = {stand:[0,0], letter:[0,240], letter2:[104,240], yay:[416,240], yay2:[520,240], point:[416,0], coffee:[624,0], wave:[624,240], oops:[104,360], sleep:[624,360], guitar:[312,360]};
const polly = p => `<div class="polly" style="background-position:-${POSE[p][0]}px -${POSE[p][1]}px"></div>`;
const plur = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c);
const words = s => s.split(/(\s+)/).map(w => { const k = w.toLowerCase().replace(/[^a-zæøå]/g, ''); return D[k] ? `<button class="w" data-w="${k}">${esc(w)}</button>` : esc(w); }).join('');
let tt; const say = x => { tip.textContent = x; tip.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tip.classList.remove('on'), 2200); };
app.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) { e.stopPropagation(); say(w.textContent.replace(/[.,!?…]/g, '') + ' — ' + D[w.dataset.w]); } });
const stamp = id => { if (S.stamps.includes(id)) return; S.stamps.push(id); save(); say('Новая марка: ' + STAMPS.find(x => x[0] === id)[1]); };
const show = h => { app.innerHTML = h; scrollTo(0, 0); };
const on = (q, f) => app.querySelectorAll(q).forEach((b, i) => b.onclick = e => f(b, i, e));

/* ---------- маршрут ---------- */
const HC = ['#c8402f', '#e0a33a', '#f1e9da', '#4f8a78', '#d9775b'];
const house = (i, lit) => `<svg viewBox="0 0 52 48" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1d1a33" d="M4 20h2v-3h3v-3h4v-3h4V8h4V5h10v3h4v3h4v3h4v3h3v3h2v28H4z"/><path fill="${HC[i]}" d="M7 22h38v24H7zM12 17h28v5H12zM18 12h16v5H18z"/><path fill="#0003" d="M34 12h0v5h6v5h5v24H36V22h-2z"/><path fill="#fff" d="M22 14h8v7h-8zM11 27h9v9h-9zM32 27h9v9h-9zM21 30h9v16h-9z"/><path fill="${lit ? '#ffd166' : '#54707c'}" d="M23 15h6v5h-6zM12 28h7v7h-7zM33 28h7v7h-7z"/><path fill="#7a4f38" d="M22 31h7v15h-7z"/><path fill="#fff" d="M15 28h1v7h-1zM36 28h1v7h-1z"/></svg>`;
const bridge = `<div class="br"><img src="art/troll.png" alt="" style="height:96px"></div>`;
const lines = () => S.cur ? 'Письма ждут там, где мы остановились!' : S.done === 0 ? 'Hei! Я тут на стажировке. По-норвежски пока ни слова. Поможете?' : S.done >= BAGS.length ? 'Мост открыт! А то письмо без адреса всё ещё у меня…' : ['Кари уже выглядывает в окно.', 'Овца опять написала письмо. Страшно открывать.', 'Ниссе обещал не прятать слова. Врёт.', 'Чайка сегодня подозрительно вежливая.', 'Под мостом кто-то ворчит.'][S.done - 1];
function home() {
  const s = streak(), fin = S.done >= BAGS.length, b = BAGS[Math.min(S.done, BAGS.length - 1)];
  show(`<header class="sky"><svg viewBox="0 0 140 68" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff1cf" d="M112 8h10v2h2v10h-2v2h-10v-2h-2V10h2z"/><path fill="#b98a9c" d="M0 46h6v-6h6v-7h6v-6h6v-6h6v6h6v7h8v5h8v-7h8v-9h6v-7h6v7h6v8h8v7h10v-6h8v-6h8v5h8v7h14v30H0z"/><path fill="#fffaf0" d="M24 21h6v6h4v4h-4v-2h-4v3h-4v-5h2zM66 16h6v7h5v5h-4v-2h-4v4h-4v-7h1z"/><path fill="#5f6f8c" d="M0 56h12v-5h14v-4h16v5h20v4h22v-6h16v-4h18v5h22v18H0z"/><path fill="#1f5f74" d="M0 62h140v6H0z"/><path fill="#8fc0c6" d="M80 64h14v1H80zM104 63h20v1h-20z"/></svg>
    <h1>Почта Полли</h1>${polly(S.cur ? 'letter2' : fin ? 'yay' : 'letter')}<div class="say">${lines()}</div></header>
  <div class="bar"><span>${s ? 'В пути ' + plur(s, 'день', 'дня', 'дней') : 'Первый день'}</span><button id="alb">Марки ${S.stamps.length} из ${STAMPS.length}</button></div>
  <section class="go"><h2>${fin && !S.cur ? 'Сумка вперемешку' : esc(b.t)}</h2><p>${S.cur ? `Осталось ${plur(S.cur.q.length - S.cur.i, 'письмо', 'письма', 'писем')}` : fin ? 'Письма со всей улицы, пока строится следующая' : b.ru}</p><button class="btn" id="go">${S.cur ? 'Продолжить' : fin ? 'Разнести ещё' : 'Взять сумку'}</button></section>
  <section class="road">${BAGS.map((x, i) => `<div class="stop ${i > S.done ? 'lock' : ''}">${x.troll ? bridge : house(i, i <= S.done)}<div><b>${esc(x.t)}</b><small>${x.ru}</small><br>${i < S.done ? '<i class="d">Доставлено</i>' : i === S.done ? '<i>Вы здесь</i>' : ''}</div></div>`).join('')}</section>
  <section class="levels"><h2>Дорога до C2</h2><p>В конце каждого уровня торт и диплом.</p>${LEVELS.map((l, i) => `<div class="lv"><b>${l[0]}</b><div><strong>${l[1]}</strong>${l[2]}</div>${i ? '' : '<span>сейчас</span>'}</div>`).join('')}<button class="btn" id="ck1">Заглянуть: торт A1</button></section>`);
  on('#go', () => S.cur ? step() : start()); on('#alb', album);
  on('#ck1', () => Cake.open(app, {level:'A1', name:S.name, trial:true, rename:n => { S.name = n; save(); }, done:home}));
}
function album() {
  const im = ['kari','elg','hus','sau','maake','troll','katt','nisse'], c = ['#f3b79a','#ffd166','#bcd9c4','#a9cfd9','#d9d6f7','#f0a24c','#e9b8b0','#6f86a8'];
  show(`<div class="alb"><div class="top"><button id="b" aria-label="Назад">←</button></div><h1>Альбом марок</h1><div class="sts">${STAMPS.map((s, i) => { const h = S.stamps.includes(s[0]); return `<div class="st ${h ? '' : 'no'}" style="--c:${c[i]}"><div class="im"><img src="art/${im[i]}.png" alt=""></div><b>${s[1]}</b><small>${s[2]}</small></div>`; }).join('')}</div></div>`);
  on('#b', home);
}

/* ---------- сумка ---------- */
const get = r => r[0] === 't' ? TW[r[1]][r[2]] : BAGS[r[0]].tasks[r[1]];
const ref = (b, i) => [b, i];
/* знакомство со словами стоит на месте, задания между ними перемешиваются; текст и переписка — в конце */
function mix(b) { const out = []; let seg = []; const flush = () => { out.push(...shuf(seg)); seg = []; }; BAGS[b].tasks.forEach((t, i) => { if (['word', 'text', 'chat', 'order', 'name'].includes(t.k)) { flush(); out.push(ref(b, i)); } else seg.push(ref(b, i)); }); flush(); return out; }
const twin = (r, not) => { const l = (TW[r] || []).map((_, i) => ['t', r, i]).filter(x => !not.some(n => '' + n === '' + x)); return l.length ? shuf(l)[0] : null; };
function start() {
  let q, b = S.done;
  if (b >= BAGS.length) { b = -1; const all = BAGS.flatMap((x, i) => x.tasks.map((t, j) => [i, j]).filter(r => !['word', 'name'].includes(get(r).k))), seen = {}; q = shuf(all).filter(r => { const k = get(r).k; seen[k] = (seen[k] || 0) + 1; return seen[k] < 2; }).slice(0, 8); }
  else q = mix(b);
  /* старые ошибки приносит Чайка: не чаще, чем через урок, и не больше двух */
  let gull = [];
  if (S.weak.length && S.runs - S.back >= 2 && b !== 0) { gull = S.weak.slice(0, 2).map(r => twin(r, []) || null).filter(Boolean); S.back = S.runs; const at = Math.min(3, q.length); q.splice(at, 0, ...gull); }
  S.cur = {b, q, i:0, extra:[], gull:gull.map(String), mute:false, miss:0, right:0}; save(); step();
}
function step() {
  const C = S.cur; if (C.i >= C.q.length) return finish();
  const r = C.q[C.i]; let t = get(r); if (t.say && C.mute) t = t.alt;
  const again = C.extra.includes(C.i), gull = C.gull.includes('' + r) && !again;
  show(`<div class="play"><div class="top"><button id="q" aria-label="Выйти, прогресс сохранится">×</button><div class="env" role="img" aria-label="Письмо ${C.i + 1} из ${C.q.length}">${C.q.map((_, i) => `<i class="${i < C.i ? 'on' : ''}"></i>`).join('')}</div></div><div class="letter pop" id="l">${gull ? '<p class="rule">Чайка вернула письмо с прошлой улицы. Вспомним?</p>' : again ? '<p class="rule">Письмо вернулось на почту. Похожее задание:</p>' : ''}<div class="ask">${t.from ? `<img src="art/${t.from}.png" alt="${WHO[t.from]}">` : polly({pairs:'letter2', gap:'oops', build:'letter', type:'point', sort:'coffee', name:'wave'}[t.k] || 'stand')}<h2>${esc(t.q || WHO[t.from] + ' на связи')}</h2></div><div id="b" style="display:contents"></div></div><div id="f"></div></div>`);
  on('#q', home); T[t.k](t, app.querySelector('#b'), (ok, o = {}) => answer(t, ok, o));
}
const foot = h => { app.querySelector('#f').innerHTML = h; };
const next = () => { S.cur.i++; save(); step(); };
function record(t, ok) {
  const C = S.cur, r = t.r || (C.q[C.i][0] === 't' ? C.q[C.i][1] : null), again = C.extra.includes(C.i);
  if (ok) { C.right++; S.combo++; if (S.combo === 5) stamp('combo'); if (again) stamp('fix'); if (C.gull.includes('' + C.q[C.i])) { S.weak = S.weak.filter(x => x !== r); stamp('gull'); } }
  else { C.miss++; S.combo = 0; if (r && !S.weak.includes(r)) S.weak.push(r); if (r && !again) { const n = twin(r, C.q) || C.q[C.i]; C.extra.push(C.q.length); C.q.push(n); } }
  save();
}
const PRAISE = ['Доставлено!', 'Точно в ящик!', 'Bra! Хорошо!', 'Flott! Отлично!'];
function answer(t, ok, o) {
  record(t, ok); app.querySelectorAll('#b button:not(.w),#b input').forEach(x => x.disabled = true);
  const rule = RULES[t.r], party = ok && S.combo && S.combo % 5 === 0;
  foot(`<div class="fb pop ${ok ? '' : 'no2'}" role="status"><div class="hd"><h3>${ok ? (party ? `${S.combo} подряд!` : PRAISE[S.combo % 4]) : 'Письмо ушло не туда'}</h3>${polly(ok ? (party ? 'yay' : 'wave') : 'oops')}</div>${o.fix ? `<p class="fix">${esc(o.fix)}</p>` : ''}${o.note || !ok ? `<p>${esc(o.note || t.y || rule.t)}</p>` : ''}<p id="ex" hidden></p>${ok ? '<button class="btn" id="n">Дальше</button>' : `<div class="bt"><button class="o" id="e">Ещё пример</button><button class="btn" id="n">Понятно</button></div>`}</div>`);
  let k = 0; on('#e', () => { const p = app.querySelector('#ex'), x = rule.ex[k++ % rule.ex.length]; p.hidden = false; p.innerHTML = `<b>${esc(x[0])}</b> — ${esc(x[1])}`; app.querySelector('#f').scrollIntoView({block:'end'}); });
  on('#n', next); app.querySelector('#n').focus({preventScroll:true}); app.querySelector('#f').scrollIntoView({block:'end'});
}
const opts = (o, cls = '') => `<div class="opts ${cls}">${o.map(x => `<button class="o" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
function choose(t, el, html, good, done) { el.innerHTML = html + opts(shuf(t.o)); on('#b .o', b => { const v = b.dataset.v, ok = v === good; b.classList.add(ok ? 'good' : 'bad'); if (!ok) [...app.querySelectorAll('#b .o')].find(x => x.dataset.v === good).classList.add('good'); done(ok, {note:ok ? '' : (t.w || {})[v]}); }); }
const join = a => a.join(' ').replace(/ ([?.,!])/g, '$1');
const voice = t => `<div class="voice" id="v"><button class="pl" aria-label="Послушать голосовое"><svg width="24" height="26" viewBox="0 0 12 13" shape-rendering="crispEdges"><path fill="#fff" d="M2 0h2v1h2v2h2v2h2v3H8v2H6v2H4v1H2z"/></svg></button><div class="wv">${Array.from({length:22}, (_, i) => `<i style="height:${20 + (i * 47) % 80}%;animation-delay:${i * 37 % 300}ms"></i>`).join('')}</div></div><button class="lnk" id="mute">Сейчас не могу слушать</button>`;
let au; function sound(t) {
  const v = app.querySelector('#v'); v.querySelector('button').onclick = () => { if (au) au.pause(); au = new Audio('data:audio/mpeg;base64,' + VOICE[t.from + '|' + t.say]); v.classList.add('on'); au.onended = au.onpause = () => v.classList.remove('on'); au.play().catch(() => { v.classList.remove('on'); say('Звук не включился, нажмите ещё раз'); }); };
  on('#mute', () => { if (au) au.pause(); S.cur.mute = true; save(); step(); say('Голосовые вернутся в следующей сумке'); });
}
function build(t, el, done, top) {
  const good = t.a.split(' '), pun = /^[?.,!]$/, tiles = shuf([...good.filter(x => !pun.test(x)), ...(t.x || [])]), pick = [], strip = s => s.split(' ').filter(x => !pun.test(x)).join(' ');
  el.innerHTML = `${top}<div class="row line" id="ln"></div><div class="row" id="tl"></div><div class="opts"><button class="btn" id="ck">Проверить</button></div>`;
  const cap = (x, i) => i ? x : x[0].toUpperCase() + x.slice(1), low = x => ['Polly', 'Pelle', 'Kari'].includes(x) ? x : x.toLowerCase();
  const draw = () => { el.querySelector('#ln').innerHTML = pick.map((p, i) => `<button class="o" data-i="${i}">${cap(low(tiles[p]), i)}</button>`).join(''); el.querySelector('#tl').innerHTML = tiles.map((x, i) => `<button class="o ${pick.includes(i) ? 'off' : ''}" data-i="${i}">${low(x)}</button>`).join(''); el.querySelector('#ck').disabled = !pick.length;
    on('#ln .o', b => { pick.splice(+b.dataset.i, 1); draw(); }); on('#tl .o', b => { pick.push(+b.dataset.i); draw(); }); };
  draw(); on('#ck', () => { const v = pick.map(p => tiles[p]).join(' '), also = (t.also || []).some(a => strip(a).toLowerCase() === v.toLowerCase()), ok = v.toLowerCase() === strip(t.a).toLowerCase() || also; done(ok, {fix:join(good), note:also ? t.alsoNote : ok && t.say ? t.ru : ''}); });
}
/* слово из словаря вместо другого — ошибка; лишняя или пропавшая буква — опечатка */
const norm = s => s.toLowerCase().replace(/[^a-zæøå\s]/g, ' ').trim().split(/\s+/);
const lev = (a, b) => { let p = Array.from({length:b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
const typed = (v, a) => { v = norm(v); a = norm(a); if (v.length !== a.length) return 0; let r = 2; for (let i = 0; i < a.length; i++) if (v[i] !== a[i]) { if (D[v[i]] || a[i].length < 3 || lev(v[i], a[i]) > 1) return 0; r = 1; } return r; };
const T = {
  word(t, el) {
    const R = RULES[t.rule]; el.innerHTML = `<div>${t.it.map(x => `<div class="wd"><b>${esc(x[0])}</b><em>${esc(x[2])}</em><span>${x[1] ? '[' + esc(x[1]) + ']' : ''}</span></div>`).join('')}</div>${R || t.note ? `<div class="rule"><p>${esc(R ? R.t : t.note)}</p>${R ? '<button class="lnk" id="mo">Подробнее</button>' : ''}</div>` : ''}`;
    on('#mo', b => { b.outerHTML = `<p>${esc(R.more)}</p>`; }); foot('<button class="btn" id="n">Понятно</button>'); on('#n', next);
  },
  pick(t, el, d) { choose(t, el, t.no ? `<p class="no">${words(t.no)}</p>` : '', t.o[0], d); },
  odd(t, el, d) { choose(t, el, '', t.o[0], (ok, o) => d(ok, {...o, note:t.y})); },
  pic(t, el, d) { choose(t, el, `<img class="pic" src="art/${t.img}.png" alt="Картинка-загадка">`, t.o[0], d); },
  gap(t, el, d) { const g = t.o[0]; choose(t, el, `<p class="no">${t.no.split('___').map(words).join('<span class="blank" id="bl"></span>')}</p><p class="ru">${esc(t.ru)}</p>`, g, (ok, o) => { app.querySelector('#bl').outerHTML = `<u>${esc(g)}</u>`; d(ok, o); }); },
  lpick(t, el, d) { choose(t, el, voice(t), t.o[0], (ok, o) => d(ok, {...o, fix:t.say})); sound(t); },
  lbuild(t, el, d) { build(t, el, d, voice(t)); sound(t); },
  build(t, el, d) { build(t, el, d, `<p class="no">${esc(t.ru)}</p>`); },
  pairs(t, el, d) {
    const L = shuf(t.p), Q = shuf(t.p); let a = null, n = 0, bad = 0; el.innerHTML = `<div class="opts two">${L.map((x, i) => `<button class="o" data-s="0" data-k="${esc(x[0])}">${esc(x[0])}</button><button class="o" data-s="1" data-k="${esc(Q[i][0])}">${esc(Q[i][1])}</button>`).join('')}</div>`;
    on('#b .o', b => { if (!a || a.dataset.s === b.dataset.s) { a && a.classList.remove('sel'); a = b; b.classList.add('sel'); return; } a.classList.remove('sel'); if (a.dataset.k === b.dataset.k) { [a, b].forEach(x => x.classList.add('off', 'good')); if (++n === t.p.length) d(bad < 2, {note:bad < 2 ? '' : 'Несколько конвертов перепутаны, скоро повторим.'}); } else { bad++; const p = t.p.find(x => x[0] === (a.dataset.s === '0' ? a : b).dataset.k); say(p[0] + ' — ' + p[1]); } a = null; });
  },
  sort(t, el, d) {
    const q = shuf(t.it); let i = 0, bad = []; const draw = () => { el.innerHTML = `<div class="parcel pop">${q[i][0]}</div><p class="ru" style="text-align:center">${D[q[i][0]]}</p><div class="bins">${t.bins.map(b => `<button class="bin" data-v="${b}">${b}<small>${q.slice(0, i).filter(x => x[1] === b).map(x => x[0]).join(', ') || 'пусто'}</small></button>`).join('')}</div>`;
      on('.bin', b => { if (b.dataset.v !== q[i][1]) { bad.push(q[i]); say(`${q[i][1]} ${q[i][0]}`); } if (++i < q.length) draw(); else d(!bad.length, {fix:bad.map(x => x[1] + ' ' + x[0]).join(', '), note:bad.length ? RULES.art.t : ''}); }); }; draw();
  },
  who(t, el, d) { el.innerHTML = `<p class="no">${words(t.no)}</p><div class="opts">${shuf(t.o).map(x => `<button class="o" data-v="${x[0]}"><img src="art/${x[0]}.png" alt=""><span><b>${WHO[x[0]]}</b><br>${x[1]}</span></button>`).join('')}</div>`; on('#b .o', b => { const ok = b.dataset.v === t.o[0][0]; b.classList.add(ok ? 'good' : 'bad'); d(ok, {fix:ok ? '' : WHO[t.o[0][0]] + ' ' + t.o[0][1]}); }); },
  tf(t, el, d) { el.innerHTML = `<p class="no">${words(t.no)}</p><p class="rule">${esc(t.s)}</p><div class="opts two"><button class="o" data-v="1">Верно</button><button class="o" data-v="0">Неверно</button></div>`; on('#b .o', b => { const ok = !!+b.dataset.v === t.ok; b.classList.add(ok ? 'good' : 'bad'); d(ok, {note:t.y}); }); },
  fix(t, el, d) { const w = t.no.split(' '); el.innerHTML = `<p class="ru">${esc(t.ru)}</p><div class="row">${w.map((x, i) => `<button class="o" data-i="${i}">${esc(x)}</button>`).join('')}</div>`; const g = join(w.map((x, i) => i === t.bad ? t.good + (/[.?!]$/.exec(x) || '') : x)); on('#b .o', b => { const ok = +b.dataset.i === t.bad; b.classList.add(ok ? 'good' : 'bad'); d(ok, {fix:g, note:t.y}); }); },
  order(t, el, d) { const p = [], q = shuf(t.o), draw = () => { el.innerHTML = `<div class="chat">${p.map((x, i) => `<div class="m ${i % 2 ? 'me' : ''}">${esc(x)}</div>`).join('')}</div><div class="opts">${q.map(x => `<button class="o ${p.includes(x) ? 'off' : ''}">${esc(x)}</button>`).join('')}</div>`; on('#b .o', (b, i) => { p.push(q[i]); if (p.length === q.length) { draw(); const ok = p.every((x, j) => x === t.o[j]); d(ok, {fix:ok ? '' : t.o.join(' → ')}); } else draw(); }); }; draw(); },
  text(t, el, d) {
    let i = 0, k = 0, bad = null; const draw = () => { const more = i < t.p.length - 1; el.innerHTML = `<div class="no" style="display:grid;gap:10px">${t.p.slice(0, i + 1).map(x => `<p>${words(x)}</p>`).join('')}</div>`;
      if (more) { foot('<button class="btn" id="n">Читать дальше</button>'); on('#n', () => { i++; draw(); }); return; }
      foot(''); const z = t.qs[k]; el.insertAdjacentHTML('beforeend', `<p class="rule">${esc(z.q)}</p>` + opts(shuf(z.o))); on('#b .o', b => { const ok = b.dataset.v === z.o[0]; if (!ok) bad = bad || z; if (++k < t.qs.length) { if (!ok) say(z.y); draw(); } else { b.classList.add(ok ? 'good' : 'bad'); d(!bad, {note:(bad || z).y}); } }); }; draw();
  },
  name(t, el) { el.innerHTML = `<p class="no">Jeg heter</p><input class="t" id="nm" autocomplete="off" maxlength="30" placeholder="ваше имя" aria-label="Ваше имя" value="${esc(S.name)}"><p class="ru">Это имя попадёт в диплом.</p>`; foot('<button class="btn" id="n">Подписать бланк</button>'); on('#n', () => { const v = app.querySelector('#nm').value.trim(); if (!v) return say('Впишите имя, любое'); S.name = v; next(); say('Hei, ' + v + '!'); }); },
  type(t, el, d) {
    el.innerHTML = `<p class="no">${esc(t.ru)}</p><input class="t" id="ty" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="по-норвежски" aria-label="Ответ по-норвежски"><div class="keys">${['æ', 'ø', 'å'].map(x => `<button class="o">${x}</button>`).join('')}</div><div class="opts"><button class="btn" id="ck">Проверить</button></div>`;
    const I = app.querySelector('#ty'); on('.keys .o', b => { I.setRangeText(b.textContent, I.selectionStart, I.selectionEnd, 'end'); I.focus(); });
    const go = () => { if (!I.value.trim()) return say('Напишите ответ'); const r = Math.max(...t.a.map(a => typed(I.value, a))); d(r > 0, {fix:r === 2 ? '' : t.a[0], note:r === 1 ? 'Опечатка, не ошибка. Засчитано!' : ''}); }; on('#ck', go); I.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  },
  chat(t, el, d) {
    let i = 0, bad = null; el.innerHTML = '<div class="chat" id="c"></div><div class="opts" id="a"></div>'; const c = el.querySelector('#c'), a = el.querySelector('#a');
    const run = () => { const m = t.m[i]; if (!m) return d(!bad, {note:bad ? bad.y : '', fix:bad ? bad.o[0] : ''});
      if (Array.isArray(m)) { c.insertAdjacentHTML('beforeend', `<div class="m pop">${m[2] ? `<img src="art/${m[2]}.png" alt="Фото">` : ''}${words(m[0])}${m[1] ? `<small>${esc(m[1])}</small>` : ''}</div>`); i++; return run(); }
      a.innerHTML = shuf(m.o).map(x => `<button class="o" data-v="${esc(x)}">${esc(x)}</button>`).join(''); a.scrollIntoView({block:'end'});
      on('#a .o', b => { const ok = b.dataset.v === m.o[0]; c.insertAdjacentHTML('beforeend', `<div class="m me">${esc(b.dataset.v)}</div>${ok ? '' : `<div class="m r"><b>Mener du «${esc(m.o[0])}»?</b><br>${esc(m.y)}</div>`}`); if (!ok) bad = bad || m; a.innerHTML = ''; i++; run(); }); }; run();
  }
};
function finish() {
  const C = S.cur, b = C.b, first = b >= 0; if (!S.days.includes(day())) S.days.push(day()); S.runs++; if (first) S.done = Math.max(S.done, b + 1); S.cur = null; save();
  const h = new Date().getHours(); stamp('first'); if (b === 2) stamp('sheep'); if (b === 5) stamp('troll'); if (streak() >= 3) stamp('days'); if (h === 23 || h === 0) stamp('night');
  const story = {1:'Лось вышел проводить. Для Лося это почти праздник.', 2:'Овца теперь почётный почтальон. Удостоверение она съела.', 4:'На подоконнике нашлось белое перо…'}[b];
  show(`<div class="end"><h1>${b === 5 ? 'Мост открыт!' : 'Сумка пуста!'}</h1>${polly(b === 5 ? 'guitar' : 'yay')}<p>${C.miss ? `${plur(C.miss, 'письмо', 'письма', 'писем')} пришлось нести дважды. Мы к ним ещё вернёмся.` : 'Все письма с первого раза!'}</p>${story ? `<p><b>${story}</b></p>` : ''}${b === 5 ? `<div class="letter"><p>Тролль протягивает мокрый конверт: лежал под мостом. Внутри одна строчка:</p><p class="no">${words('Hei! Jeg er ikke her. Hvor er du?')}</p><p>Ни адреса, ни подписи. Кому оно?</p></div>` : ''}<div class="btns"><button class="btn" id="n">На маршрут</button></div></div>`); on('#n', home);
}
save(); home();
}
