// /calendar-2027/ — увеличение фото процесса и кнопка Ko-fi (src/pages/calendar-2027.html, docs/freebies.md)
(function () {
  // ссылка на товар Ko-fi (файл календаря для печати): вставить, когда Алина создаст товар; пусто — кнопка серая и «скоро»
  var KOFI = 'https://ko-fi.com/s/24813f78ea';
  var b = document.querySelector('.c27-kofi');
  if (b) {
    if (KOFI) b.href = KOFI;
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
