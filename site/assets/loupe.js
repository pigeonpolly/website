// Лупа на арте в начале страниц проектов (Алина 23.12.2026): .c27-post img (страницы магазина) и .pj-top-art img (/polly-2026/, /polly-2027/).
// Мышь — навести; телефон — кнопка, потом водить пальцем (без кнопки страница листается как обычно); клавиатура — кнопка и стрелки, Esc.
// Крупная картинка — data-zoom, иначе самая большая из srcset; грузится при первом включении.
(function () {
  var L = { en: 0, ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  var T = { on: ['Look closer', 'Рассмотреть', 'Apskatīt tuvāk'][L], off: ['Close', 'Закрыть', 'Aizvērt'][L] };
  var imgs = document.querySelectorAll('.c27-post img, .pj-top-art img'); if (!imgs.length) return;
  var css = document.createElement('style');
  css.textContent = '.lp{position:relative;display:block}.lp-g{position:absolute;left:0;top:0;border-radius:50%;border:5px solid #fff;box-shadow:0 0 0 2px rgba(30,24,20,.55),0 14px 34px rgba(0,0,0,.45);background-color:#fff;background-repeat:no-repeat;pointer-events:none;z-index:4}.lp-g[hidden]{display:none}' +
    '.lp-b{position:absolute;right:12px;bottom:12px;z-index:5;min-height:44px;padding:8px 16px;border:0;border-radius:99px;background:rgba(28,22,36,.86);color:#fff;font:700 14px Karla,"Nunito Sans",sans-serif;cursor:pointer}.lp-b:focus-visible{outline:3px solid #F6C65B;outline-offset:2px}' +
    '.lp.on{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}@media (hover:hover){.lp img{cursor:zoom-in}}';
  document.head.appendChild(css);
  function big(im) {
    if (im.getAttribute('data-zoom')) return im.getAttribute('data-zoom');
    var best = im.getAttribute('src'), w = 0;
    (im.getAttribute('srcset') || '').split(',').forEach(function (p) { var m = p.trim().match(/^(\S+)\s+(\d+)w$/); if (m && +m[2] > w) { w = +m[2]; best = m[1]; } });
    return best;
  }
  imgs.forEach(function (im) {
    var box = document.createElement('span'), g = document.createElement('span'), b = document.createElement('button');
    box.className = 'lp'; im.parentNode.insertBefore(box, im); box.appendChild(im);
    g.className = 'lp-g'; g.hidden = true; b.type = 'button'; b.className = 'lp-b';
    box.appendChild(g); box.appendChild(b);
    var on = false, x = 0, y = 0;
    function label() { b.textContent = on ? '✕ ' + T.off : '🔍 ' + T.on; b.setAttribute('aria-pressed', String(on)); box.classList.toggle('on', on); }
    function move(nx, ny, up) { // up — палец: лупа чуть выше, чтобы её не закрывало рукой
      var w = im.offsetWidth, h = im.offsetHeight, d = Math.round(Math.max(130, Math.min(260, w * .36))), z = w < 600 ? 2.8 : 2.2;
      x = Math.max(0, Math.min(w, nx)); y = Math.max(0, Math.min(h, ny));
      if (!g.style.backgroundImage) g.style.backgroundImage = 'url("' + big(im) + '")';
      g.style.width = g.style.height = d + 'px'; g.style.backgroundSize = w * z + 'px ' + h * z + 'px';
      var r = d / 2, bw = 5; // рамка входит в размер (border-box), фон считается от внутреннего края
      g.style.boxSizing = 'border-box'; g.style.backgroundPosition = (r - bw - x * z) + 'px ' + (r - bw - y * z) + 'px';
      g.style.transform = 'translate(' + (x - r) + 'px,' + (y - r - (up ? r + 24 : 0)) + 'px)'; g.hidden = false;
    }
    function off() { on = false; g.hidden = true; label(); }
    im.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || on) move(e.offsetX, e.offsetY, e.pointerType === 'touch'); });
    im.addEventListener('pointerdown', function (e) { if (on) { e.preventDefault(); move(e.offsetX, e.offsetY, e.pointerType === 'touch'); } });
    im.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !on) g.hidden = true; });
    im.addEventListener('dragstart', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () { if (on) { off(); return; } on = true; label(); move(im.offsetWidth / 2, im.offsetHeight / 2); });
    b.addEventListener('keydown', function (e) {
      if (!on) return; var k = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key];
      if (k) { e.preventDefault(); move(x + k[0], y + k[1]); } else if (e.key === 'Escape') off();
    });
    label();
  });
})();
