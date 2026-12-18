// Проекты (docs/site.md «Проекты»): фильтры сетки проектов (/new-home/) и игра «найди отсылки» на странице проекта (/polly-2027/).
// Отсылки — кнопки .pj-rf[data-i] на картине, тексты — скрытые .pj-rt[data-i] в странице (переводы — content/i18n); найденные — localStorage pj-refs-<проект>.
(function () {
  // фильтры: кнопка data-f (all, buy, free, game, polly) ↔ data-tags у карточки
  var fl = document.querySelector('.pj-fl');
  if (fl) fl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f'), n = 0;
    fl.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    document.querySelectorAll('.pj-grid .pj-c').forEach(function (c) {
      var on = f === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') >= 0;
      c.hidden = !on; if (on) n++;
    });
    var em = document.querySelector('.pj-grid .pj-empty'); if (em) em.hidden = n > 0;
  });

  var game = document.querySelector('.pj-game'); if (!game) return;
  var KEY = 'pj-refs-' + game.getAttribute('data-p');
  var dots = game.querySelectorAll('.pj-rf'), total = dots.length;
  var list = game.querySelector('.pj-found'), cnt = game.querySelector('.pj-n'), bar = game.querySelector('.pj-bar i');
  var left = game.querySelector('.pj-left'), win = game.querySelector('.pj-win');
  var got = [];
  try { got = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { got = []; }
  function card(i, top) {
    var t = game.querySelector('.pj-rt[data-i="' + i + '"]'); if (!t) return;
    var d = document.createElement('div'); d.className = 'pj-card'; d.innerHTML = t.innerHTML;
    if (top) list.insertBefore(d, list.firstChild); else list.appendChild(d);
  }
  function draw() {
    cnt.textContent = got.length;
    bar.style.width = (100 * got.length / total) + '%';
    left.querySelector('b').textContent = total - got.length;
    left.hidden = got.length >= total; win.hidden = got.length < total;
    dots.forEach(function (b) { var ok = got.indexOf(b.getAttribute('data-i')) >= 0; b.classList.toggle('ok', ok); b.textContent = ok ? '✓' : '?'; });
  }
  game.querySelector('.pj-tot').textContent = total;
  got.slice().reverse().forEach(function (i) { card(i, false); });
  draw();
  game.addEventListener('click', function (e) {
    var b = e.target.closest('.pj-rf'); if (!b) return;
    var i = b.getAttribute('data-i');
    if (got.indexOf(i) < 0) { got.push(i); try { localStorage.setItem(KEY, JSON.stringify(got)); } catch (x) {} card(i, true); draw(); }
    else { // уже найдена — подсветить её карточку
      var t = game.querySelector('.pj-rt[data-i="' + i + '"] h4'), h = t ? t.textContent : '';
      list.querySelectorAll('.pj-card').forEach(function (c) { if (c.querySelector('h4').textContent === h) { c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); c.animate && c.animate([{ background: '#FFF1D6' }, { background: '' }], 900); } });
    }
  });
})();
