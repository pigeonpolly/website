// /prints/ — фильтр магазина: тип (выпадающий, data-type: painting|postcard|book|calendar), размер (выпадающий, data-sizes у карточки) и «только бесплатное» (data-free); «✕ Сбросить фильтры» (#pr-clear) первым в строке, неактивна без фильтров. Сортировка #pr-sort: новые сверху (по умолчанию) / старые сверху. Карточка «скоро» прячется при любом фильтре. docs/freebies.md
(function () {
  var sel = document.getElementById('pr-size'), ty = document.getElementById('pr-type'), fr = document.getElementById('pr-free'), none = document.querySelector('.pr-none'), clr = document.getElementById('pr-clear');
  if (!sel || !fr) return;
  var cards = [].slice.call(document.querySelectorAll('.pr-g .pr-c')), grid = document.querySelector('.pr-g'), so = document.getElementById('pr-sort');
  // порядок: новые сверху (data-added; при равной дате — порядок в HTML, новая карточка стоит первой); «скоро» — всегда последняя
  cards.forEach(function (c, i) { c._i = i; });
  function sort() {
    var old = so && so.value === 'old';
    cards.slice().sort(function (a, b) {
      var sa = a.classList.contains('pr-soon'), sb = b.classList.contains('pr-soon');
      if (sa !== sb) return sa ? 1 : -1;
      var da = a.getAttribute('data-added') || '', db = b.getAttribute('data-added') || '';
      var r = da === db ? b._i - a._i : (da < db ? -1 : 1);
      return old ? r : -r;
    }).forEach(function (c) { grid.appendChild(c); });
  }
  if (so) so.addEventListener('change', function () { sort(); apply(); });
  function apply() {
    var sz = sel.value, t = ty ? ty.value : '', free = fr.getAttribute('aria-pressed') === 'true', shown = 0, any = sz || t || free;
    cards.forEach(function (c) {
      var soon = c.classList.contains('pr-soon');
      var ok = soon ? !any : (!sz || (' ' + (c.getAttribute('data-sizes') || '') + ' ').indexOf(' ' + sz + ' ') >= 0) && (!t || c.getAttribute('data-type') === t) && (!free || c.getAttribute('data-free') === '1');
      c.classList.toggle('pr-off', !ok);
      if (ok && !soon && getComputedStyle(c).display !== 'none') shown++;
    });
    if (none) none.hidden = shown > 0 || !any;
    if (clr) clr.disabled = !any && (!so || so.value === 'new');
  }
  sel.addEventListener('change', apply);
  if (ty) ty.addEventListener('change', apply);
  fr.addEventListener('click', function () { fr.setAttribute('aria-pressed', fr.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); apply(); });
  function reset(e) { e.preventDefault(); sel.value = ''; if (ty) ty.value = ''; if (so && so.value !== 'new') { so.value = 'new'; sort(); } fr.setAttribute('aria-pressed', 'false'); apply(); }
  var rs = document.getElementById('pr-reset');
  if (rs) rs.addEventListener('click', reset);
  if (clr) clr.addEventListener('click', reset);
  sort();
  apply();
})();
