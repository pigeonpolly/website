// /prints/ — фильтр магазина: размер (выпадающий, data-sizes у карточки) и «только бесплатное» (data-free). Карточка «скоро» прячется при любом фильтре. docs/freebies.md
(function () {
  var sel = document.getElementById('pr-size'), fr = document.getElementById('pr-free'), none = document.querySelector('.pr-none');
  if (!sel || !fr) return;
  var cards = [].slice.call(document.querySelectorAll('.pr-g .pr-c'));
  function apply() {
    var sz = sel.value, free = fr.getAttribute('aria-pressed') === 'true', shown = 0;
    cards.forEach(function (c) {
      var soon = c.classList.contains('pr-soon');
      var ok = soon ? !sz && !free : (!sz || (' ' + (c.getAttribute('data-sizes') || '') + ' ').indexOf(' ' + sz + ' ') >= 0) && (!free || c.getAttribute('data-free') === '1');
      c.classList.toggle('pr-off', !ok);
      if (ok && !soon && getComputedStyle(c).display !== 'none') shown++;
    });
    if (none) none.hidden = shown > 0 || (!sz && !free);
  }
  sel.addEventListener('change', apply);
  fr.addEventListener('click', function () { fr.setAttribute('aria-pressed', fr.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); apply(); });
  var rs = document.getElementById('pr-reset');
  if (rs) rs.addEventListener('click', function (e) { e.preventDefault(); sel.value = ''; fr.setAttribute('aria-pressed', 'false'); apply(); });
})();
