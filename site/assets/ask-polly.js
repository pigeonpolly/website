// /ask-polly/ — «Спроси Полли»: рандомайзер в ночной тайге. Держишь луну — светлячки сбегаются (чем дольше, тем увереннее Полли),
// отпускаешь — вихрь, вспышка, ответ. Режимы: ответ Полли (да / нет / попробуй ещё / смешные), только да-нет, свои варианты (крутятся в луне).
// Один и тот же вопрос в один день — тот же ответ (кроме «попробуй ещё»). История, звук — в localStorage браузера. Сервер не нужен.
(function () {
  var app = document.getElementById('ap-app');
  if (!app) return;
  var L = (document.documentElement.lang || 'en').slice(0, 2);
  var LI = { en: 0, ru: 1, lv: 2 }[L] || 0;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var T = [
    { tabs: ['Polly answers', 'Only yes or no', 'My options'], q: 'Your question — or just think of it', opts: 'One option per line: pizza, a cat, a lighthouse…',
      hold: 'Hold to ask', holding: 'Keep holding…', full: 'Let go!', wait: 'The forest is thinking…', again: 'Hold to ask again',
      idle: 'Hold me…', idleOpt: 'Hold — the forest chooses', hint: 'Hold the moon. The longer you hold, the surer Polly is.', hintHold: 'Fireflies are gathering…',
      already: 'The forest already answered this question today.', need2: 'Write at least two options.', without: 'Again without “{x}”',
      hist: 'Recent answers', clear: 'Clear', snd: 'Sound', sure: 'Polly is {n}% sure', of: '{i} of {n}',
      optSub: ['The spruces agree.', 'The owl nods.', 'The fireflies voted for this.', 'Polly would pick it too.'] },
    { tabs: ['Ответ Полли', 'Только да или нет', 'Мои варианты'], q: 'Твой вопрос — или просто задумай его', opts: 'По варианту на строку: пицца, кот, маяк…',
      hold: 'Держи, чтобы спросить', holding: 'Держи ещё…', full: 'Отпускай!', wait: 'Лес думает…', again: 'Держи, чтобы спросить ещё',
      idle: 'Подержи меня…', idleOpt: 'Держи — лес выберет', hint: 'Держи луну. Чем дольше держишь, тем увереннее Полли.', hintHold: 'Светлячки собираются…',
      already: 'Лес уже ответил на этот вопрос сегодня.', need2: 'Напиши хотя бы два варианта.', without: 'Ещё раз без «{x}»',
      hist: 'Последние ответы', clear: 'Очистить', snd: 'Звук', sure: 'Полли уверен на {n}%', of: '{i} из {n}',
      optSub: ['Ели согласны.', 'Сова кивает.', 'Светлячки проголосовали за это.', 'Полли выбрал бы то же.'] },
    { tabs: ['Pollija atbilde', 'Tikai jā vai nē', 'Mani varianti'], q: 'Tavs jautājums — vai vienkārši iedomājies to', opts: 'Pa vienam variantam rindā: pica, kaķis, bāka…',
      hold: 'Turi, lai jautātu', holding: 'Turi vēl…', full: 'Palaid!', wait: 'Mežs domā…', again: 'Turi, lai jautātu vēlreiz',
      idle: 'Paturi mani…', idleOpt: 'Turi — mežs izvēlēsies', hint: 'Turi mēnesi. Jo ilgāk turi, jo pārliecinātāks Pollijs.', hintHold: 'Jāņtārpiņi sapulcējas…',
      already: 'Mežs jau šodien atbildēja uz šo jautājumu.', need2: 'Uzraksti vismaz divus variantus.', without: 'Vēlreiz bez «{x}»',
      hist: 'Pēdējās atbildes', clear: 'Notīrīt', snd: 'Skaņa', sure: 'Pollijs ir pārliecināts par {n}%', of: '{i} no {n}',
      optSub: ['Egles piekrīt.', 'Pūce māj ar galvu.', 'Jāņtārpiņi nobalsoja par šo.', 'Pollijs izvēlētos to pašu.'] }
  ][LI];

  // id, настроение, вес, [en большое, en подпись], [ru…], [lv…]
  var A = [
    ['y1', 'yes', 10, ['Yes', 'Go for it — Polly approves.'], ['Да', 'Вперёд — Полли одобряет.'], ['Jā', 'Uz priekšu — Pollijs piekrīt.']],
    ['y2', 'yes', 7, ['Absolutely!', 'Not a single doubt in the whole forest.'], ['Конечно!', 'Во всём лесу ни одного сомнения.'], ['Noteikti!', 'Visā mežā nevienas šaubas.']],
    ['y3', 'yes', 6, ['Yes, yes, yes', 'Polly is hopping on the branch.'], ['Да-да-да', 'Полли прыгает на ветке.'], ['Jā, jā, jā', 'Pollijs lēkā pa zaru.']],
    ['y4', 'yes', 5, ['The spruces say yes', 'All of them. Even the little one.'], ['Ели говорят «да»', 'Все до одной. Даже самая маленькая.'], ['Egles saka «jā»', 'Visas līdz pēdējai. Pat mazākā.']],
    ['y5', 'yes', 4, ['Yes — and boldly', 'Bright colours only.'], ['Да — и смело', 'Только яркими красками.'], ['Jā — un drosmīgi', 'Tikai spilgtās krāsās.']],
    ['n1', 'no', 10, ['No', 'Not this time.'], ['Нет', 'Не в этот раз.'], ['Nē', 'Ne šoreiz.']],
    ['n2', 'no', 6, ['Nope', 'Polly shakes the snow off: no.'], ['Неа', 'Полли стряхивает снег: нет.'], ['Nē-ē', 'Pollijs nokrata sniegu: nē.']],
    ['n3', 'no', 6, ['Better not', 'Keep your buttons in your pocket.'], ['Лучше не надо', 'Пуговки лучше оставить в кармане.'], ['Labāk nē', 'Pogas labāk paturēt kabatā.']],
    ['n4', 'no', 5, ['Not today', 'Tomorrow the forest may think again.'], ['Не сегодня', 'Завтра лес может передумать.'], ['Ne šodien', 'Rīt mežs var pārdomāt.']],
    ['m1', 'more', 6, ['Try more', 'The fog has not lifted yet.'], ['Попробуй ещё', 'Туман ещё не рассеялся.'], ['Mēģini vēl', 'Migla vēl nav izklīdusi.']],
    ['m2', 'more', 4, ['Ask again', 'Polly blinked and missed it.'], ['Спроси ещё раз', 'Полли моргнул и всё пропустил.'], ['Pajautā vēlreiz', 'Pollijs samirkšķināja un palaida garām.']],
    ['m3', 'more', 3, ['Hold longer', 'The moon needs a stronger wish.'], ['Подержи подольше', 'Луне нужно желание посильнее.'], ['Turi ilgāk', 'Mēnesim vajag stiprāku vēlēšanos.']],
    ['f1', 'fun', 3, ['Ask the owl', 'Owls know these things.'], ['Спроси сову', 'Совы такое знают.'], ['Pajautā pūcei', 'Pūces tādas lietas zina.']],
    ['f2', 'fun', 3, ['After coffee', 'Nothing in the taiga is decided before coffee.'], ['После кофе', 'В тайге до кофе ничего не решают.'], ['Pēc kafijas', 'Taigā pirms kafijas neko neizlemj.']],
    ['f3', 'fun', 3, ['Draw it first', 'The answer will appear on the paper.'], ['Сначала нарисуй', 'Ответ проявится на бумаге.'], ['Vispirms uzzīmē', 'Atbilde parādīsies uz papīra.']],
    ['f4', 'fun', 2, ['Maybe on Tuesday', 'Tuesdays are lucky in the forest.'], ['Может, во вторник', 'Вторники в лесу везучие.'], ['Varbūt otrdien', 'Otrdienas mežā ir laimīgas.']],
    ['f5', 'fun', 2, ['Coo-coo?', 'Even Polly does not know this one.'], ['Курлы?', 'Этого не знает даже Полли.'], ['Kurrr?', 'To nezina pat Pollijs.']],
    ['f6', 'fun', 2, ['Go for a walk', 'The forest path will tell you.'], ['Сходи в лес', 'Тропинка подскажет.'], ['Ej pastaigā', 'Meža taciņa pateiks priekšā.']],
    ['f7', 'fun', 2, ['Yes, but quietly', 'Not a word to the bear.'], ['Да, но тихо', 'Медведю ни слова.'], ['Jā, bet klusi', 'Lācim ne vārda.']],
    ['f8', 'fun', 2, ['Ask Titos', 'This looks like a case for a detective.'], ['Спроси Титоса', 'Похоже на дело для детектива.'], ['Pajautā Titosam', 'Izskatās pēc lietas detektīvam.']],
    ['f9', 'fun', 2, ['The stars say: snack', 'First a snack, then the question.'], ['Звёзды говорят: перекус', 'Сначала перекус, потом вопрос.'], ['Zvaigznes saka: uzkoda', 'Vispirms uzkoda, tad jautājums.']]
  ];
  var MOOD = { // свечение луны, цвет текста, кольцо, точка в истории
    yes: ['rgba(244,196,81,.5)', 'rgba(244,196,81,.85)', '#F4C451'],
    no: ['rgba(124,176,224,.45)', 'rgba(124,176,224,.85)', '#7CB0E0'],
    more: ['rgba(215,230,224,.38)', 'rgba(215,230,224,.8)', '#D7E6E0'],
    fun: ['rgba(181,124,240,.48)', 'rgba(181,124,240,.9)', '#B57CF0'],
    opt: ['rgba(127,166,90,.5)', 'rgba(244,196,81,.85)', '#9BC46E']
  };

  // ---------- память браузера ----------
  var KEY = 'pp-ask-polly';
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var S = { day: today(), q: {}, h: [], m: 0, o: '', s: false };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw && typeof raw === 'object') for (var k in S) if (k in raw) S[k] = raw[k]; } catch (e) {}
  if (S.day !== today()) { S.day = today(); S.q = {}; }
  if (!(S.m >= 0 && S.m <= 2)) S.m = 0;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(s) { return (s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }

  // ---------- разметка ----------
  var POLLY = ['......ddd.....', '.....dbbbd....', '....dbbwwbd...', '....dbbwkbdoo.', '....dbbbbbdo..', '...dbbbbbbd...', '..dbbsbbbbd...', '.dbbssbbbbd...',
    'dbbssbbbbbd...', 'dbbbbbbbbd....', '.ddbbbbbdd....', '...ddddd......', '....o..o......', '...oo.oo......'];
  var PC = { d: '#1a1528', b: '#7f81bf', s: '#5e5a9c', w: '#ffffff', k: '#1a1528', o: '#f2a73b' };
  var pollySvg = '<svg viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true">' + POLLY.map(function (row, y) {
    return row.split('').map(function (ch, x) { return PC[ch] ? '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + PC[ch] + '"' + (ch === 'w' || ch === 'k' ? ' class="eye"' : '') + '/>' : ''; }).join('');
  }).join('') + '</svg>';

  app.innerHTML =
    '<div class="ap-tabs" role="tablist">' + T.tabs.map(function (t, i) { return '<button type="button" class="ap-tab" role="tab" data-m="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
    '<div class="ap-scene" id="ap-scene"><canvas class="ap-bg"></canvas>' +
      '<div class="ap-orb-w" tabindex="0" role="button" aria-label="' + esc(T.hold) + '"><canvas class="ap-orb"></canvas>' +
        '<svg class="ap-ring"><circle class="bg"/><circle class="fg"/></svg><div class="ap-chips"></div>' +
        '<div class="ap-ans" aria-live="polite"></div></div>' +
      '<div class="ap-polly">' + pollySvg + '</div><canvas class="ap-fx"></canvas><p class="ap-hint"></p></div>' +
    '<div class="ap-ctl"><input class="ap-q" id="ap-q" type="text" maxlength="140" autocomplete="off">' +
      '<textarea class="ap-q" id="ap-o" rows="4" maxlength="600" hidden></textarea>' +
      '<button type="button" class="ap-go" id="ap-go"><span>🌙</span><b></b></button>' +
      '<button type="button" class="ap-snd" id="ap-snd" aria-label="' + esc(T.snd) + '">🔈</button></div>' +
    '<p class="ap-msg" id="ap-msg" aria-live="polite"></p>' +
    '<div class="ap-hist" id="ap-hist"></div>';

  var scene = app.querySelector('.ap-scene'), bg = scene.querySelector('.ap-bg'), fxc = scene.querySelector('.ap-fx');
  var orbW = scene.querySelector('.ap-orb-w'), orbC = scene.querySelector('.ap-orb'), ring = scene.querySelector('.ap-ring'), chipsEl = scene.querySelector('.ap-chips');
  var ansEl = scene.querySelector('.ap-ans'), pollyEl = scene.querySelector('.ap-polly'), hintEl = scene.querySelector('.ap-hint');
  var qEl = document.getElementById('ap-q'), oEl = document.getElementById('ap-o'), go = document.getElementById('ap-go'), goTx = go.querySelector('b');
  var sndB = document.getElementById('ap-snd'), msgEl = document.getElementById('ap-msg'), histEl = document.getElementById('ap-hist');
  qEl.placeholder = T.q; oEl.placeholder = T.opts; oEl.value = S.o || '';
  var bx = bg.getContext('2d'), fx = fxc.getContext('2d'), ox = orbC.getContext('2d');

  // ---------- размеры ----------
  var W = 0, H = 0, D = 300, R = 150, CX = 0, CY = 0, DPR = 1, still = null;
  function layout() {
    W = scene.clientWidth; H = scene.clientHeight; DPR = Math.min(2, window.devicePixelRatio || 1);
    D = Math.round(Math.min(300, W - 70, H * 0.56)); R = D / 2; CX = W / 2; CY = H * 0.44;
    [bg, fxc].forEach(function (c) { c.width = W * DPR; c.height = H * DPR; });
    orbC.width = orbC.height = D * DPR;
    orbW.style.setProperty('--d', D + 'px');
    var rs = D + 24, rr = R + 6;
    ring.setAttribute('viewBox', '0 0 ' + rs + ' ' + rs);
    [].forEach.call(ring.querySelectorAll('circle'), function (c) { c.setAttribute('cx', rs / 2); c.setAttribute('cy', rs / 2); c.setAttribute('r', rr); });
    CIRC = 2 * Math.PI * rr; ringFg.style.strokeDasharray = CIRC;
    var ps = W < 640 ? 46 : 60, a = -2.2;
    pollyEl.style.left = (CX + Math.cos(a) * R * 0.98 - ps / 2) + 'px';
    pollyEl.style.top = (CY + Math.sin(a) * R * 0.98 - ps + 6) + 'px';
    drawStill();
  }
  var ringFg = ring.querySelector('.fg'), CIRC = 1;

  // ---------- неподвижная тайга (звёзды, хребты елей, берёзы, земля) ----------
  function spruce(c, x, by, h, col, r) {
    var w = h * 0.34, n = 9, tiers = [];
    for (var i = 1; i <= n; i++) { var t = i / n; tiers.push([by - h + h * t * 0.9, w * t * (0.85 + 0.3 * r())]); }
    c.fillStyle = col; c.beginPath(); c.moveTo(x, by - h - h * 0.03);
    tiers.forEach(function (tr) { c.lineTo(x + tr[1], tr[0]); c.lineTo(x + tr[1] * 0.42, tr[0] - h * 0.025); });
    c.lineTo(x + w * 0.06, by + 2); c.lineTo(x - w * 0.06, by + 2);
    for (var j = tiers.length - 1; j >= 0; j--) { c.lineTo(x - tiers[j][1] * 0.42, tiers[j][0] - h * 0.025); c.lineTo(x - tiers[j][1] * (0.96 + 0.08 * r()), tiers[j][0]); }
    c.closePath(); c.fill();
  }
  function birch(c, x, by, h, r) {
    c.fillStyle = '#B9B6A6'; c.fillRect(x, by - h, 3, h);
    c.fillStyle = '#1A1F1A'; for (var y = by - h + 6; y < by; y += 7 + r() * 12) c.fillRect(x + (r() < .5 ? 0 : 1), y, 2 + r() * 1.5, 1.5);
  }
  function drawStill() {
    var c = document.createElement('canvas'); c.width = W * DPR; c.height = H * DPR;
    var g = c.getContext('2d'), r = rng(811); g.scale(DPR, DPR);
    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#040C0B'); sky.addColorStop(.55, '#0A1C18'); sky.addColorStop(1, '#10261F');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    for (var i = 0; i < W * H / 2600; i++) { var s = r(); g.fillStyle = 'rgba(237,233,221,' + (0.2 + s * 0.6) + ')'; g.fillRect(r() * W, r() * H * 0.62, s > .93 ? 2 : 1, s > .93 ? 2 : 1); }
    var base = H * 0.86;
    for (var x = -20; x < W + 20; x += 11 + r() * 12) spruce(g, x, base - 30 + r() * 10, H * (0.2 + r() * 0.12), 'rgba(36,70,62,.9)', r);   // дальний хребет
    var fog = g.createLinearGradient(0, base - H * 0.3, 0, base); fog.addColorStop(0, 'rgba(215,230,224,0)'); fog.addColorStop(1, 'rgba(160,190,180,.22)');
    g.fillStyle = fog; g.fillRect(0, base - H * 0.3, W, H * 0.3);
    for (x = -10; x < W + 20; x += 16 + r() * 20) {                                                                            // средний ряд с берёзами
      if (Math.abs(x - CX) < R * 0.8 && r() < .7) continue;
      if (r() < .16 && Math.abs(x - CX) > R) birch(g, x, base + 8, H * (0.22 + r() * 0.12), r); else spruce(g, x, base + 10, H * (0.24 + r() * 0.16), '#14302A', r);
    }
    g.fillStyle = '#0A1A15'; g.fillRect(0, base + 6, W, H);
    var edge = Math.max(70, W * 0.16);                                                                                          // ближние ели по краям — рамка
    for (x = -30; x < edge; x += 26 + r() * 22) spruce(g, x, H + 6, H * (0.55 + r() * 0.3), '#06110D', r);
    for (x = W + 30; x > W - edge; x -= 26 + r() * 22) spruce(g, x, H + 6, H * (0.55 + r() * 0.3), '#06110D', r);
    g.fillStyle = 'rgba(201,216,176,.07)'; for (i = 0; i < 40; i++) g.fillRect(r() * W, base + 10 + r() * (H - base), 2 + r() * 6, 1);  // мох и лишайник
    still = c;
  }

  // ---------- частицы в луне ----------
  var GLOW = {};
  function glow(col) {
    if (GLOW[col]) return GLOW[col];
    var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, col); gr.addColorStop(.25, col.replace(/[\d.]+\)$/, '.55)')); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return (GLOW[col] = c);
  }
  var PCOL = ['rgba(244,196,81,1)', 'rgba(201,216,176,1)', 'rgba(127,166,90,1)', 'rgba(215,230,224,.35)'];
  var parts = [], pr = rng(42);
  for (var i = 0; i < 120; i++) {
    var kd = i < 46 ? 0 : i < 80 ? 1 : i < 108 ? 2 : 3;
    parts.push({ a: pr() * 6.283, r: Math.sqrt(pr()) * 0.95, w: (0.15 + pr() * 0.5) * (pr() < .5 ? 1 : 1), s: kd === 3 ? 22 + pr() * 26 : kd === 0 ? 3 + pr() * 4 : 1.5 + pr() * 2.5, k: kd, ph: pr() * 9 });
  }
  var mini = []; for (i = 0; i < 9; i++) mini.push([-0.85 + i * 0.21 + pr() * 0.06, 0.18 + pr() * 0.16]);   // ёлочки внутри луны

  // ---------- состояние ----------
  var state = 'idle', E = 0, t0 = 0, auto = false, autoTo = 0, spinT = 0, spinDur = 1, burstT = -9, flash = 0, vort = 0, rs = 1, aur = 0.18, mood = null, res = null;
  var chips = [], rot = 0, rot0 = 0, rotEnd = 0, fullT = 0, fxs = [], tm = 0;

  function setMood(m) {
    mood = m; var c = MOOD[m || 'opt'];
    orbW.style.setProperty('--glow', m ? c[0] : 'rgba(127,166,90,.35)');
    orbW.style.setProperty('--glow2', c[1]); ringFg.style.stroke = m ? c[2] : '';
  }

  function drawOrb(t, dt) {
    var g = ox; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, D, D);
    g.save(); g.beginPath(); g.arc(R, R, R, 0, 6.283); g.clip();
    var b = g.createRadialGradient(R * 0.7, R * 0.62, 0, R, R, R);
    b.addColorStop(0, mood === 'no' ? '#1E3A4A' : mood === 'fun' ? '#2E2546' : mood === 'yes' || mood === 'opt' ? '#3A3A1E' : '#22443A');
    b.addColorStop(.6, '#0E231D'); b.addColorStop(1, '#040B09'); g.fillStyle = b; g.fillRect(0, 0, D, D);
    var rr = rng(5);                                                                                                   // маленькая тайга внутри
    g.fillStyle = 'rgba(4,14,11,.9)';
    mini.forEach(function (m) { spruce(g, R + m[0] * R, R * 1.78, R * m[1] * 1.6, 'rgba(4,14,11,.92)', rr); });
    g.fillRect(0, R * 1.76, D, R);
    g.globalCompositeOperation = 'lighter';
    var sp = 1 + E * 7 + vort * 16, dim = state === 'show' ? 0.5 : 1;
    parts.forEach(function (p) {
      p.a += p.w * sp * dt * (p.k === 3 ? 0.5 : 1);
      var rad = p.r * R * (p.k === 3 ? Math.max(0.6, rs) : rs) * 0.92, x = R + Math.cos(p.a) * rad, y = R + Math.sin(p.a) * rad * 0.9 + Math.sin(t * 1.3 + p.ph) * 3;
      if (p.k === 2) {                                                                                                 // хвоинки
        g.strokeStyle = 'rgba(127,166,90,' + (0.35 + E * 0.4) + ')'; g.lineWidth = 1.2; g.beginPath();
        g.moveTo(x, y); g.lineTo(x - Math.sin(p.a) * (4 + sp), y + Math.cos(p.a) * (4 + sp)); g.stroke(); return;
      }
      var tw = p.k === 0 ? 0.45 + 0.55 * Math.max(0, Math.sin(t * 2.4 + p.ph * 3)) : 1, s = p.s * (p.k === 0 ? 1 + E * 0.8 : 1) * (p.k === 3 ? 3 : 2.6);
      g.globalAlpha = Math.min(1, tw * (p.k === 3 ? 0.22 : p.k === 1 ? 0.55 : 0.9) * dim);
      g.drawImage(glow(PCOL[p.k]), x - s / 2, y - s / 2, s, s);
    });
    g.globalAlpha = 1;
    if (state === 'show') { var sc = g.createRadialGradient(R, R, 0, R, R, R * 0.8); sc.addColorStop(0, 'rgba(4,12,10,.55)'); sc.addColorStop(1, 'rgba(4,12,10,0)'); g.fillStyle = sc; g.fillRect(0, 0, D, D); }
    if (flash > 0) { g.fillStyle = 'rgba(255,240,205,' + flash + ')'; g.fillRect(0, 0, D, D); }
    g.globalCompositeOperation = 'source-over';
    var sh = g.createRadialGradient(R, R, R * 0.72, R, R, R); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = sh; g.fillRect(0, 0, D, D);
    var hl = g.createRadialGradient(R * 0.62, R * 0.5, 0, R * 0.62, R * 0.5, R * 0.6); hl.addColorStop(0, 'rgba(237,233,221,.2)'); hl.addColorStop(1, 'rgba(237,233,221,0)');
    g.fillStyle = hl; g.beginPath(); g.ellipse(R * 0.66, R * 0.52, R * 0.5, R * 0.32, -0.6, 0, 6.283); g.fill();
    g.restore();
    g.strokeStyle = 'rgba(215,230,224,.35)'; g.lineWidth = 1.5; g.beginPath(); g.arc(R, R, R - 1, 0, 6.283); g.stroke();
  }

  // светлячки и туман вокруг, северное сияние
  var flies = []; for (i = 0; i < 26; i++) flies.push({ x: Math.random(), y: 0.45 + Math.random() * 0.5, ph: Math.random() * 9, sp: 0.2 + Math.random() * 0.5 });
  function drawBg(t) {
    var g = bx; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (still) g.drawImage(still, 0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    var cols = [[140, 242, 192], [124, 198, 230], [181, 124, 240]];
    for (var b = 0; b < 3; b++) {                                                                                      // сияние — три ленты
      var a = aur * (b === 2 ? 0.6 : 1);
      for (var x = 0; x < W; x += 6) {
        var y = H * (0.1 + b * 0.06) + Math.sin(x * 0.006 + t * 0.25 + b * 2) * H * 0.06 + Math.sin(x * 0.017 - t * 0.4) * 10;
        var hgt = H * (0.12 + 0.06 * Math.sin(x * 0.01 + t * 0.3 + b));
        var gr = g.createLinearGradient(0, y, 0, y + hgt), c = cols[b];
        gr.addColorStop(0, 'rgba(' + c + ',0)'); gr.addColorStop(.7, 'rgba(' + c + ',' + (a * 0.32) + ')'); gr.addColorStop(1, 'rgba(' + c + ',0)');
        g.fillStyle = gr; g.fillRect(x, y, 6, hgt);
      }
    }
    flies.forEach(function (f) {
      var x = (f.x * W + Math.sin(t * f.sp + f.ph) * 30 + t * 6 * f.sp) % (W + 20), y = f.y * H + Math.cos(t * f.sp * 1.3 + f.ph) * 18;
      var tw = Math.max(0, Math.sin(t * 1.7 + f.ph * 2)); g.globalAlpha = tw * (0.6 + E * 0.4);
      g.drawImage(glow(PCOL[0]), x - 7, y - 7, 14, 14);
    });
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    for (var m = 0; m < 2; m++) {                                                                                       // полосы тумана
      var mx = ((t * (8 + m * 5) + m * W * 0.5) % (W * 1.6)) - W * 0.3, my = H * (0.74 + m * 0.08);
      var mg = g.createRadialGradient(mx, my, 0, mx, my, W * 0.45); mg.addColorStop(0, 'rgba(215,230,224,' + (0.09 + (mood === 'more' ? 0.08 : 0)) + ')'); mg.addColorStop(1, 'rgba(215,230,224,0)');
      g.fillStyle = mg; g.beginPath(); g.ellipse(mx, my, W * 0.45, H * 0.08, 0, 0, 6.283); g.fill();
    }
  }

  // ---------- эффекты ответа ----------
  function burst(m) {
    var n = RM ? 0.3 : 1, i;
    fxs.push({ t: 'ring', x: CX, y: CY, r: R, l: 0, max: 1.1, c: MOOD[m][2] });
    if (m === 'yes' || m === 'opt') for (i = 0; i < 90 * n; i++) { var a = Math.random() * 6.283, v = 140 + Math.random() * 380; fxs.push({ t: 'fly', x: CX, y: CY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, max: 2 + Math.random() * 1.8, s: 8 + Math.random() * 12, ph: Math.random() * 9 }); }
    if (m === 'yes') for (i = 0; i < 26 * n; i++) fxs.push({ t: 'berry', x: Math.random() * W, y: -10 - Math.random() * 120, vx: 0, vy: 60 + Math.random() * 80, l: 0, max: 4, s: 3 + Math.random() * 3 });
    if (m === 'no') for (i = 0; i < 150 * n; i++) fxs.push({ t: 'snow', x: Math.random() * W, y: -Math.random() * H * 0.8, vx: 0, vy: 35 + Math.random() * 60, l: 0, max: 5.5, s: 1 + Math.random() * 2.4, ph: Math.random() * 9 });
    if (m === 'more') for (i = 0; i < 16 * n; i++) fxs.push({ t: 'fog', a: Math.random() * 6.283, d: R * (0.9 + Math.random() * 0.6), l: 0, max: 3.2, s: 50 + Math.random() * 70, w: (Math.random() < .5 ? -1 : 1) * (0.4 + Math.random() * 0.5) });
    if (m === 'fun') {
      aur = 1.2;
      var SC = ['#8CF2C0', '#B57CF0', '#F4C451', '#7CC6E6'];
      for (i = 0; i < 60 * n; i++) { var b = Math.random() * 6.283, u = 80 + Math.random() * 260; fxs.push({ t: 'star', x: CX, y: CY, vx: Math.cos(b) * u, vy: Math.sin(b) * u, l: 0, max: 1.6 + Math.random(), s: 3 + Math.random() * 5, c: SC[i % 4], rot: Math.random() * 6, vr: 3 }); }
      for (i = 0; i < 9 * n; i++) fxs.push({ t: 'cone', x: Math.random() * W, y: -20 - Math.random() * 100, vx: (Math.random() - .5) * 30, vy: 40, l: 0, max: 4, s: 6 + Math.random() * 3, rot: Math.random() * 6, vr: (Math.random() - .5) * 6 });
    }
  }
  function drawFx(dt) {
    var g = fx; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
    fxs = fxs.filter(function (p) { return (p.l += dt) < p.max && (p.y === undefined || p.y < H + 30); });
    fxs.forEach(function (p) {
      var k = p.l / p.max, al = Math.min(1, (1 - k) * 2.2);
      if (p.t === 'ring') { g.strokeStyle = p.c; g.globalAlpha = 1 - k; g.lineWidth = 3 * (1 - k) + 0.5; g.beginPath(); g.arc(p.x, p.y, p.r + k * R * 1.4, 0, 6.283); g.stroke(); }
      else if (p.t === 'fly') {
        var dr = Math.exp(-dt * 2.6); p.vx *= dr; p.vy = p.vy * dr - 18 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * (0.5 + 0.5 * Math.abs(Math.sin(p.l * 6 + p.ph)));
        g.drawImage(glow(PCOL[0]), p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); g.globalCompositeOperation = 'source-over';
      } else if (p.t === 'snow') {
        p.y += p.vy * dt; p.x += Math.sin(p.l * 1.5 + p.ph) * 18 * dt; g.globalAlpha = Math.min(1, p.l * 2) * Math.min(1, (p.max - p.l)) * 0.85;
        g.fillStyle = '#EDF3F6'; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 6.283); g.fill();
      } else if (p.t === 'berry') {
        p.vy += 120 * dt; p.y += p.vy * dt; g.globalAlpha = al; g.fillStyle = '#C2393F'; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 6.283); g.fill();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(p.x - p.s * 0.4, p.y - p.s * 0.5, 1.2, 1.2);
      } else if (p.t === 'fog') {
        p.a += p.w * dt; var fxp = CX + Math.cos(p.a) * p.d, fyp = CY + Math.sin(p.a) * p.d * 0.6, fa = Math.sin(k * Math.PI) * 0.22;
        var fg = g.createRadialGradient(fxp, fyp, 0, fxp, fyp, p.s); fg.addColorStop(0, 'rgba(215,230,224,' + fa + ')'); fg.addColorStop(1, 'rgba(215,230,224,0)');
        g.globalAlpha = 1; g.fillStyle = fg; g.fillRect(fxp - p.s, fyp - p.s, p.s * 2, p.s * 2);
      } else if (p.t === 'star') {
        var de = Math.exp(-dt * 2); p.vx *= de; p.vy *= de; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        g.globalAlpha = al; g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.beginPath();
        for (var j = 0; j < 8; j++) { var rr = j % 2 ? p.s * 0.3 : p.s, an = j * Math.PI / 4; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
        g.closePath(); g.fill(); g.restore();
      } else if (p.t === 'cone') {
        p.vy += 160 * dt; p.y += p.vy * dt; p.x += p.vx * dt; p.rot += p.vr * dt;
        g.globalAlpha = al; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = '#6B4A2E'; g.beginPath(); g.ellipse(0, 0, p.s * 0.55, p.s, 0, 0, 6.283); g.fill();
        g.strokeStyle = '#3E2A19'; g.lineWidth = 1; for (var q = -2; q <= 2; q++) { g.beginPath(); g.moveTo(-p.s * 0.5, q * p.s * 0.35); g.lineTo(p.s * 0.5, q * p.s * 0.35 + 2); g.stroke(); }
        g.restore();
      }
    });
    g.globalAlpha = 1;
  }

  // ---------- звук (по желанию) ----------
  var AC = null, hum = null;
  function ac() { if (!S.s) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
  function humOn() {
    var c = ac(); if (!c || hum) return;
    var o = c.createOscillator(), g = c.createGain(), o2 = c.createOscillator(); o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = 140; o2.frequency.value = 210;
    g.gain.value = 0; g.gain.linearRampToValueAtTime(0.035, c.currentTime + 0.3); o.connect(g); o2.connect(g); g.connect(c.destination); o.start(); o2.start(); hum = { o: o, o2: o2, g: g };
  }
  function humOff() { if (!hum || !AC) return; var h = hum; hum = null; h.g.gain.cancelScheduledValues(AC.currentTime); h.g.gain.linearRampToValueAtTime(0, AC.currentTime + 0.25); setTimeout(function () { try { h.o.stop(); h.o2.stop(); } catch (e) {} }, 400); }
  function chime(m) {
    var c = ac(); if (!c) return;
    var N = { yes: [523, 659, 784, 1047], no: [392, 330, 262], more: [440, 494, 440, 494], fun: [659, 880, 740, 988, 1175], opt: [587, 740, 880, 1175] }[m];
    N.forEach(function (f, i) {
      var o = c.createOscillator(), g = c.createGain(), at = c.currentTime + i * 0.1; o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.07, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, at + 1.1);
      o.connect(g); g.connect(c.destination); o.start(at); o.stop(at + 1.2);
    });
  }

  // ---------- выбор ответа ----------
  function weighted(pool, r) { var s = 0, v; pool.forEach(function (x) { s += x[2]; }); v = r * s; for (var i = 0; i < pool.length; i++) if ((v -= pool[i][2]) < 0) return pool[i]; return pool[pool.length - 1]; }
  function options() {
    var seen = {}; return oEl.value.split(/[\n,;]+/).map(function (s) { return s.trim().slice(0, 40); })
      .filter(function (s) { var k = s.toLowerCase(); if (!s || seen[k]) return false; seen[k] = 1; return true; }).slice(0, 12);
  }
  function pick() {
    if (S.m === 2) {
      var op = options(), w = Math.floor(Math.random() * op.length);
      return { m: 'opt', big: op[w], sub: T.optSub[Math.floor(Math.random() * T.optSub.length)], sure: T.of.replace('{i}', 1).replace('{n}', op.length), win: w };
    }
    var pool = A.filter(function (a) { return S.m === 1 ? (a[1] === 'yes' || a[1] === 'no') : !(a[0] === 'm3' && E >= 0.95); });
    if (S.m === 1) pool = pool.filter(function (a) { return a[0] === 'y1' || a[0] === 'y2' || a[0] === 'n1' || a[0] === 'n4'; }).map(function (a) { return [a[0], a[1], 10, a[3], a[4], a[5]]; });
    var q = norm(qEl.value), a, r, again = false, last = S.h[0] && S.h[0].id;
    if (q) {
      var key = S.m + '|' + q, rec = S.q[key];
      if (rec && rec.m !== 'more') { a = A.filter(function (x) { return x[0] === rec.id; })[0]; again = !!a; }
      if (!a) {
        r = rng(hash(S.day + '|' + key + '|' + (rec ? rec.n + 1 : 0)));
        a = weighted(pool, r()); S.q[key] = { id: a[0], m: a[1], n: rec ? rec.n + 1 : 0 };
        var ks = Object.keys(S.q); if (ks.length > 60) delete S.q[ks[0]];
      }
    } else {
      for (var tries = 0; tries < 6; tries++) { a = weighted(pool, Math.random()); if (a[0] !== last) break; }
    }
    var tx = a[3 + LI], sure = a[1] === 'more' ? 18 + Math.round(Math.random() * 25) : Math.min(99, Math.round(58 + E * 38 + Math.random() * 4));
    return { id: a[0], m: a[1], big: tx[0], sub: tx[1], sure: T.sure.replace('{n}', sure), again: again };
  }

  // ---------- показ ----------
  function bigHtml(s) {                                                                              // буквы по одной, слова не рвутся
    var i = 0; return s.split(' ').map(function (wd) { return '<em>' + Array.from(wd).map(function (ch) { return '<span style="--i:' + (i++) + '">' + esc(ch) + '</span>'; }).join('') + '</em>'; }).join(' ');
  }
  function showIdle() {
    ansEl.classList.remove('out');
    ansEl.innerHTML = S.m === 2 ? '' : '<span class="ap-idle">' + esc(T.idle) + '</span>';
    hintEl.textContent = S.m === 2 ? T.idleOpt : T.hint;
  }
  function showAnswer(x) {
    ansEl.classList.remove('out');
    ansEl.innerHTML = '<b class="ap-big' + (Array.from(x.big).length > 9 ? ' long' : '') + '">' + bigHtml(x.big) + '</b><span class="ap-sub">' + esc(x.sub) + '</span>' +
      '<small class="ap-sure">' + esc(x.sure) + '</small>';
    hintEl.textContent = '';
    msgEl.innerHTML = x.again ? esc(T.already) : '';
    if (x.m === 'opt' && options().length > 2) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = T.without.replace('{x}', x.big.length > 18 ? x.big.slice(0, 17) + '…' : x.big);
      b.onclick = function () { var lines = options().filter(function (o) { return o !== x.big; }); oEl.value = lines.join('\n'); S.o = oEl.value; save(); buildChips(); msgEl.innerHTML = ''; };
      msgEl.appendChild(b);
    }
    pollyEl.className = 'ap-polly ' + (x.m === 'opt' ? 'yes' : x.m);
    setTimeout(function () { if (state === 'show') pollyEl.className = 'ap-polly'; }, 2200);
    S.h.unshift({ id: x.id || '', m: x.m, t: x.big, q: (S.m === 2 ? '' : qEl.value.trim()).slice(0, 60) }); S.h = S.h.slice(0, 8); save(); renderHist();
    if (navigator.vibrate && !RM) try { navigator.vibrate(x.m === 'yes' ? [18, 40, 18] : 24); } catch (e) {}
  }
  function label() {
    goTx.textContent = state === 'charge' ? (E >= 1 ? T.full : T.holding) : state === 'spin' ? T.wait : state === 'show' ? T.again : T.hold;
    go.disabled = state === 'spin';
  }
  function renderHist() {
    if (!S.h.length) { histEl.innerHTML = ''; return; }
    histEl.innerHTML = '<h3><span>' + esc(T.hist) + '</span><button type="button">' + esc(T.clear) + '</button></h3><ul class="ap-hl">' + S.h.map(function (h) {
      return '<li style="--c:' + (MOOD[h.m] || MOOD.opt)[2] + '"><i></i><b>' + esc(h.t) + '</b>' + (h.q ? '<small>' + esc(h.q) + '</small>' : '') + '</li>';
    }).join('') + '</ul>';
    histEl.querySelector('button').onclick = function () { S.h = []; save(); renderHist(); };
  }

  // свои варианты — слова кружатся по эллипсу в луне
  function buildChips() {
    chipsEl.innerHTML = ''; chips = [];
    if (S.m !== 2) return;
    options().forEach(function (o) { var c = document.createElement('span'); c.className = 'ap-chip'; c.textContent = o; chipsEl.appendChild(c); chips.push(c); });
  }
  function placeChips(dt) {
    var n = chips.length; if (!n) return;
    if (state === 'idle' || state === 'charge' || state === 'show') rot += dt * (0.25 + E * 3);
    chips.forEach(function (c, i) {
      if (c.classList.contains('win') && state === 'show') return;
      var th = rot + i * 6.283 / n, x = Math.cos(th) * R * 0.56, y = Math.sin(th) * R * 0.5, dp = (1 - Math.sin(th)) / 2;
      c.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (0.78 + dp * 0.36).toFixed(3) + ')';
      c.style.zIndex = Math.round(dp * 10); c.style.opacity = c.classList.contains('lose') ? '0' : (0.5 + dp * 0.5).toFixed(2);
    });
  }

  // ---------- держать и отпустить ----------
  function down(e) {
    if (state === 'spin' || state === 'charge') return;
    if (e) e.preventDefault();
    if (S.m === 2 && options().length < 2) { msgEl.textContent = T.need2; oEl.focus(); return; }
    msgEl.innerHTML = '';
    if (state === 'show') { ansEl.classList.add('out'); chips.forEach(function (c) { c.classList.remove('win', 'lose'); }); setMood(null); setTimeout(function () { if (state === 'charge') showIdle(); }, 300); }
    if (S.m === 2 && !chips.length) buildChips();
    state = 'charge'; t0 = performance.now(); auto = false; fullT = 0; pollyEl.className = 'ap-polly charge';
    orbW.classList.add('ap-shake'); hintEl.textContent = T.hintHold; humOn(); label();
  }
  function up() {
    if (state !== 'charge' || auto) return;
    if (performance.now() - t0 < 260) { auto = true; autoTo = Math.max(E, 0.62); return; }   // короткое нажатие — лес сам «дозаряжает»
    release();
  }
  function release() {
    state = 'spin'; spinT = performance.now(); humOff(); orbW.classList.remove('ap-shake'); pollyEl.className = 'ap-polly';
    res = pick();
    if (res.m === 'opt') {
      var n = chips.length, turns = 2 + E * 3, base = -Math.PI / 2 - res.win * 6.283 / n;
      rot0 = rot; rotEnd = base; while (rotEnd < rot0 + turns * 6.283) rotEnd += 6.283;
      spinDur = RM ? 600 : 2400 + E * 1200;
    } else spinDur = RM ? 350 : 1000 + E * 900;
    hintEl.textContent = ''; label();
  }
  function reveal() {
    flash = RM ? 0.3 : 0.9; burstT = performance.now(); state = 'show'; setMood(res.m); burst(res.m); chime(res.m);
    if (res.m === 'opt') {
      chips.forEach(function (c, i) { c.classList.toggle('win', i === res.win); c.classList.toggle('lose', i !== res.win); });
      var w = chips[res.win]; if (w) { w.style.transition = 'transform .5s cubic-bezier(.3,1.4,.5,1), opacity .4s .5s'; w.style.transform = 'translate(-50%,-50%) scale(1.5)'; w.style.opacity = '0'; }
      setTimeout(function () { if (w) w.style.transition = ''; }, 1000);
    }
    showAnswer(res); label();
  }

  [orbW, go].forEach(function (el) {
    el.addEventListener('pointerdown', function (e) { if (e.button > 0) return; try { el.setPointerCapture(e.pointerId); } catch (x) {} down(e); });
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); });
    el.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
  });
  scene.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  qEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); down(); auto = true; autoTo = 0.62; } });
  var oT = 0;
  oEl.addEventListener('input', function () { S.o = oEl.value; clearTimeout(oT); oT = setTimeout(function () { save(); if (state === 'idle' || state === 'show') buildChips(); }, 250); });
  sndB.setAttribute('aria-pressed', S.s ? 'true' : 'false'); sndB.textContent = S.s ? '🔊' : '🔈';
  sndB.onclick = function () { S.s = !S.s; save(); sndB.setAttribute('aria-pressed', S.s ? 'true' : 'false'); sndB.textContent = S.s ? '🔊' : '🔈'; if (S.s) chime('opt'); };

  var tabs = app.querySelectorAll('.ap-tab');
  function setTab(m) {
    if (state === 'spin' || state === 'charge') return;
    S.m = m; save(); state = 'idle'; setMood(null); msgEl.innerHTML = '';
    [].forEach.call(tabs, function (t, i) { t.setAttribute('aria-selected', i === m ? 'true' : 'false'); });
    qEl.hidden = m === 2; oEl.hidden = m !== 2; buildChips(); showIdle(); label();
  }
  [].forEach.call(tabs, function (t, i) { t.onclick = function () { setTab(i); }; });

  // ---------- цикл кадров (стоит, когда сцены не видно) ----------
  var last = 0, on = true, raf = 0;
  function frame(now) {
    raf = 0; if (!on) return;
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; tm += dt;
    if (state === 'charge') {
      if (auto) { E = Math.min(autoTo, E + dt * 1.5); if (E >= autoTo) release(); }
      else { E = Math.min(1, (now - t0) / 1800); if (E >= 1) { fullT = fullT || now; label(); if (now - fullT > 2500) release(); } }
      if (hum && AC) { hum.o.frequency.setTargetAtTime(140 + E * 380, AC.currentTime, 0.05); hum.o2.frequency.setTargetAtTime(210 + E * 520, AC.currentTime, 0.05); }
      rs = 1 - E * 0.15; vort = 0;
    } else if (state === 'spin') {
      var k = Math.min(1, (now - spinT) / spinDur);
      vort = k; rs = res.m === 'opt' ? 1 - 0.45 * k * k : 1 - 0.88 * k * k * k;
      if (res.m === 'opt') rot = rot0 + (rotEnd - rot0) * (1 - Math.pow(1 - k, 3));
      if (k >= 1) reveal();
    } else {
      E *= Math.exp(-dt * 3); vort *= Math.exp(-dt * 4);
      var u = (now - burstT) / 1000; rs = u < 3 ? 1 - 0.88 * Math.exp(-5 * u) * Math.cos(9 * u) : 1;
    }
    flash *= Math.exp(-dt * 5); aur += (0.18 - aur) * dt * 0.6;
    orbW.style.setProperty('--e', E.toFixed(3)); go.style.setProperty('--e', state === 'charge' ? E.toFixed(3) : 0);
    ringFg.style.strokeDashoffset = (CIRC * (1 - (state === 'charge' ? E : state === 'spin' ? 1 : 0))).toFixed(1);
    if (state === 'charge' && !auto && E < 1 && Math.floor(E * 10) !== Math.floor((E - dt / 1.8) * 10)) label();
    drawBg(tm); drawOrb(tm, dt); placeChips(dt); drawFx(dt);
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting && !document.hidden; wake(); }).observe(scene);
  document.addEventListener('visibilitychange', function () { on = !document.hidden; wake(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { layout(); }).observe(scene); else window.addEventListener('resize', layout);

  layout(); setTab(S.m); renderHist(); wake();
})();
