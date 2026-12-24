// Проекты (docs/site.md «Проекты»): фильтры сетки проектов (/new-home/) и игра «найди отсылки» на странице проекта (/polly-2027/).
// Отсылки — кнопки .pj-rf[data-i] на картине; к каждой в скрытом .pj-rt[data-i]: 3 варианта .pj-q (верный — data-ok) и история h4+p (переводы — content/i18n). Ответы — localStorage pj-quiz-<проект>.
(function () {
  // фильтры: кнопка data-f (all, buy, free, game, polly) ↔ data-tags у карточки. Видно 4 карточки, остальные — на /prints/, туда ведёт кнопка-ссылка (Алина 23.12)
  var fl = document.querySelector('.pj-fl'), f = 'all', SHOW = 4;
  function grid() {
    var n = 0;
    document.querySelectorAll('.pj-grid .pj-c').forEach(function (c) {
      var on = f === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') >= 0;
      if (on) n++;
      c.hidden = !on || n > SHOW;
    });
    var em = document.querySelector('.pj-grid .pj-empty'); if (em) em.hidden = n > 0;
  }
  if (fl) fl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    f = b.getAttribute('data-f');
    fl.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    grid();
  });
  if (fl) grid();

  var game = document.querySelector('.pj-game'); if (!game) return;
  // игра: точка → 3 варианта (.pj-q, верный — li[data-ok]) → история (h4+p из .pj-rt). Справа одно окно .pj-stage: подсказка / вопрос / история —
  // переключаются, страница не удлиняется (Алина 18.12). Счёт — сколько угадано с первого раза.
  var KEY = 'pj-quiz-' + game.getAttribute('data-p');
  var dots = game.querySelectorAll('.pj-rf'), total = dots.length, bar = game.querySelector('.pj-bar i');
  var hint = game.querySelector('.pj-hint'), ask = game.querySelector('.pj-ask'), opts = ask.querySelector('.pj-opts');
  var show = game.querySelector('.pj-show'), win = game.querySelector('.pj-win'), again = game.querySelector('.pj-again');
  var got = {}, cur = null, busy = null;
  // подарок (data-gift = сколько верных нужно; 2027 — 7 из 13, половина): открывается сразу, как набрано, и остаётся после «Пройти снова» (Алина 24.12)
  var need = +game.getAttribute('data-gift') || 0, prize = false;
  try { prize = localStorage.getItem(KEY + '-gift') === '1'; } catch (e) {}
  try { got = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { got = {}; }
  if (Array.isArray(got)) got = {};
  function rt(i) { return game.querySelector('.pj-rt[data-i="' + i + '"]'); }
  function view(v) { hint.hidden = v !== 'hint'; ask.hidden = v !== 'ask'; show.hidden = v !== 'show'; }
  function story(i) {
    show.innerHTML = rt(i).innerHTML; var q = show.querySelector('.pj-q'); if (q) q.remove();
    show.classList.toggle('miss', !got[i]); view('show');
  }
  function draw() {
    var ids = Object.keys(got), ok = ids.filter(function (k) { return got[k] === 1; }).length;
    game.querySelectorAll('.pj-n').forEach(function (e) { e.textContent = ids.length; });
    game.querySelectorAll('.pj-ok').forEach(function (e) { e.textContent = ok; });
    bar.style.width = (100 * ids.length / total) + '%';
    var all = ids.length >= total;
    if (need && !prize && ok >= need) { prize = true; try { localStorage.setItem(KEY + '-gift', '1'); } catch (x) {} }
    win.hidden = !all && !prize;
    if (need) {
      win.querySelector('.pj-all').hidden = !all;
      win.querySelector('.pj-half').hidden = all;
      win.querySelector('.pj-few').hidden = prize;
      win.querySelector('.pj-prize').hidden = !prize;
      game.querySelector('.pj-goal').hidden = prize || all;
    }
    if (again) again.hidden = !ids.length;
    dots.forEach(function (b) {
      var i = b.getAttribute('data-i'), done = i in got;
      b.classList.toggle('ok', done && !!got[i]); b.classList.toggle('miss', done && !got[i]); b.classList.toggle('cur', i === cur);
      b.textContent = !done ? '?' : got[i] === 2 ? '♡' : got[i] ? '✓' : '✗';
    });
  }
  function openDot(i) {
    clearTimeout(busy); cur = i;
    // точка без вариантов (.pj-q) — тихая: сразу история, без угадывания и счёта (got = 2)
    if (!(i in got) && !rt(i).querySelector('.pj-q')) { got[i] = 2; try { localStorage.setItem(KEY, JSON.stringify(got)); } catch (x) {} }
    if (i in got) { story(i); draw(); return; }
    opts.innerHTML = '';
    Array.prototype.slice.call(rt(i).querySelectorAll('.pj-q li')).sort(function () { return Math.random() - .5; }).forEach(function (li) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pj-o'; b.innerHTML = li.innerHTML;
      if (li.hasAttribute('data-ok')) b.setAttribute('data-ok', '');
      opts.appendChild(b);
    });
    view('ask'); draw();
  }
  function answer(b) {
    if (cur === null || cur in got) return;
    var right = b.hasAttribute('data-ok'), i = cur;
    opts.querySelectorAll('.pj-o').forEach(function (x) { x.disabled = true; if (x.hasAttribute('data-ok')) x.classList.add('yes'); });
    if (!right) b.classList.add('no');
    got[i] = right ? 1 : 0;
    try { localStorage.setItem(KEY, JSON.stringify(got)); } catch (x) {}
    draw();
    busy = setTimeout(function () { if (cur === i) story(i); }, right ? 700 : 1400);
  }
  // «Пройти снова» — видна, как только открыта хоть одна точка: ответы стираются, игра с начала (Алина 23.12)
  if (again) again.addEventListener('click', function () {
    clearTimeout(busy); got = {}; cur = null;
    try { localStorage.removeItem(KEY); } catch (x) {}
    view('hint'); draw(); dots[0].focus({ preventScroll: true });
    var pic = game.querySelector('.pj-pic'); if (pic.getBoundingClientRect().top < 0) pic.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  game.querySelector('.pj-tot').textContent = total;
  view('hint'); draw();
  game.addEventListener('click', function (e) {
    var o = e.target.closest('.pj-o'); if (o) { answer(o); return; }
    var b = e.target.closest('.pj-rf'); if (b) openDot(b.getAttribute('data-i'));
  });
})();
