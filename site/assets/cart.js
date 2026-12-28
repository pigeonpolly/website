// 🛒 Корзина: вещи откладываются, а не покупаются сразу. Хранится в браузере (localStorage `pp-cart`: [[kind, item, n]]).
// Пункт «Корзина · N» — в меню профиля (нажатие на аватарку), после «Птичьего рынка» → /shop/#cart. Из шапки корзина и счёт пуговок убраны (Алина, 28.12.2026).
// Окно корзины (сумма, количество, «Купить всё») рисует рынок (src/pages/shop.html). PPCart: list, add, set, clear, count, total
(() => {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  const KEY = 'pp-cart';
  const read = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(x => Array.isArray(x) && x[0] && x[1] && x[2] > 0) : []; } catch (e) { return []; } };
  const write = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* нет хранилища */ } draw(); dispatchEvent(new CustomEvent('pp-cart')); };
  const list = () => read().map(x => ({ kind: x[0], item: x[1], n: x[2] }));
  const count = () => read().reduce((s, x) => s + x[2], 0);
  const has = (k, v) => { const r = read().find(x => x[0] === k && x[1] === v); return r ? r[2] : 0; };
  // n = 0 — убрать из корзины
  function set(k, v, n) {
    const a = read(), i = a.findIndex(x => x[0] === k && x[1] === v);
    n = Math.max(0, Math.floor(n) || 0);
    if (i >= 0) { if (n) a[i][2] = n; else a.splice(i, 1); } else if (n) a.push([k, v, n]);
    write(a);
  }
  const add = (k, v, n) => set(k, v, has(k, v) + (n || 1));
  const clear = () => write([]);
  // сумма по ценам рынка: price(k, v) → число
  const total = price => list().reduce((s, x) => s + (price(x.kind, x.item) || 0) * x.n, 0);

  // меню аватарки перерисовывается при каждом открытии — дописываем пункт, как только оно появилось
  function draw() {
    const shop = document.querySelector('#acct .acct-pop a[href$="/shop/"]');
    if (!shop) return;
    let a = shop.parentNode.querySelector('[data-cart]');
    if (!a) {
      a = document.createElement('a'); a.dataset.cart = ''; a.setAttribute('role', 'menuitem'); a.href = shop.getAttribute('href') + '#cart';
      a.innerHTML = '<i aria-hidden="true">🛒</i><span></span>';
      shop.after(a);
    }
    const n = count(), txt = ['Cart', 'Корзина', 'Grozs'][L] + (n ? ` · ${n}` : ''), b = a.lastElementChild;
    if (b.textContent !== txt) b.textContent = txt;
  }
  function watch() {
    const box = document.getElementById('acct');
    if (box) new MutationObserver(draw).observe(box, { childList: true, subtree: true });
    draw();
  }
  // в другой вкладке поменяли корзину — число в меню тоже
  addEventListener('storage', e => { if (e.key === KEY) { draw(); dispatchEvent(new CustomEvent('pp-cart')); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  window.PPCart = { list, add, set, has, clear, count, total };
})();
