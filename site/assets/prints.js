// /prints/ — фильтр магазина: тип (выпадающий, data-type: painting|postcard|book|calendar), размер (выпадающий, data-sizes у карточки) и «только бесплатное» (data-free). Карточка «скоро» прячется при любом фильтре. docs/freebies.md
(function () {
  var sel = document.getElementById('pr-size'), ty = document.getElementById('pr-type'), fr = document.getElementById('pr-free'), none = document.querySelector('.pr-none');
  if (!sel || !fr) return;
  var cards = [].slice.call(document.querySelectorAll('.pr-g .pr-c'));
  function apply() {
    var sz = sel.value, t = ty ? ty.value : '', free = fr.getAttribute('aria-pressed') === 'true', shown = 0, any = sz || t || free;
    cards.forEach(function (c) {
      var soon = c.classList.contains('pr-soon');
      var ok = soon ? !any : (!sz || (' ' + (c.getAttribute('data-sizes') || '') + ' ').indexOf(' ' + sz + ' ') >= 0) && (!t || c.getAttribute('data-type') === t) && (!free || c.getAttribute('data-free') === '1');
      c.classList.toggle('pr-off', !ok);
      if (ok && !soon && getComputedStyle(c).display !== 'none') shown++;
    });
    if (none) none.hidden = shown > 0 || !any;
  }
  sel.addEventListener('change', apply);
  if (ty) ty.addEventListener('change', apply);
  fr.addEventListener('click', function () { fr.setAttribute('aria-pressed', fr.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); apply(); });
  var rs = document.getElementById('pr-reset');
  if (rs) rs.addEventListener('click', function (e) { e.preventDefault(); sel.value = ''; if (ty) ty.value = ''; fr.setAttribute('aria-pressed', 'false'); apply(); });
})();
