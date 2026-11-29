// страницы работ магазина (/calendar-2027/, /rolleicord/): увеличение фото процесса и кнопка Ko-fi (docs/freebies.md «Магазин артов»)
(function () {
  // страница работы из магазина /prints/ (календарь 2027, Rolleicord…): ссылка на товар Ko-fi — в data-kofi у кнопки .c27-kofi; пусто — кнопка серая и «скоро»
  var b = document.querySelector('.c27-kofi'), KOFI = b ? b.getAttribute('data-kofi') : '';
  if (b) {
    if (KOFI) b.href = KOFI;
    else if (b.getAttribute('href').charAt(0) !== '#') { /* нет Ko-fi, но есть запасная ссылка (раскраска — PDF в Drive) */ }
    else { b.setAttribute('aria-disabled', 'true'); b.removeAttribute('target'); var s = document.querySelector('.c27-soon'); if (s) s.hidden = false; }
  }
  var z = document.getElementById('c27-z'); if (!z) return;
  var im = z.querySelector('img');
  function close() { z.hidden = true; im.removeAttribute('src'); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-c27z]');
    if (a) { e.preventDefault(); im.src = a.getAttribute('href'); im.alt = (a.querySelector('img') || {}).alt || ''; z.hidden = false; return; }
    if (!z.hidden && (e.target === z || e.target.closest('.c27-zx') || e.target === im)) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !z.hidden) close(); });
})();
