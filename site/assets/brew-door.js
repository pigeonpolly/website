// Кабинет зельевара, часть Ж2 (docs/brew.md): дверь 🚪 — PPBrewUI.door(api, data).
// Птичка идёт к волшебной двери у окна, дверь открывается, тёплый свет — и плавный переход в комнату птички (вкладка «Птичка и игры», #bp-room).
// Над комнатой — полоска: «← В кабинет» (птичка выходит из той же двери), «Соседняя комната →» (по открытым комнатам дома — тот же план дома room.js),
// «В гости →» (случайная птичка, /api/birds?random=1 — как кнопка в стае). Нет этого файла — cabinet.js делает как раньше: show('bird').
// С brew-frame.js (02.01.2027) комната, «Соседняя комната» и «В гости» — внутри рамки сцены (PPBrewUI.roomIn), без вкладок; закрыли рамку — птичка выходит из двери.
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0, pre = ['', '/ru', '/lv'][L];
  const T = {
    back: ['← Back to the potion study', '← В кабинет', '← Atpakaļ uz kabinetu'],
    next: ['Next room →', 'Соседняя комната →', 'Blakus istaba →'],
    visit: ['Visit a bird →', 'В гости →', 'Ciemos →'],
    locked: ['The other rooms are still locked — the house plan shows how to open them.', 'Остальные комнаты пока закрыты — на плане дома видно, как их открыть.', 'Pārējās istabas vēl ir slēgtas — mājas plānā redzams, kā tās atvērt.'],
    bye: ['Off to my room!', 'Пойду к себе в комнату!', 'Eju uz savu istabu!'],
  };
  const t = k => T[k][L];
  const SW = 384, SH = 216, FLOOR = 168, DX = 350, DY = 104, DW = 28, DH = 64; // сцена brew-room.js и место двери (справа от окна)
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `.brd-ov{position:absolute;left:0;top:0;pointer-events:none;image-rendering:pixelated;image-rendering:crisp-edges}
.brw.brd-busy .brw-side{opacity:0;pointer-events:none;transition:opacity .2s}
.brd-flash{position:fixed;inset:0;z-index:60;pointer-events:none;background:radial-gradient(circle at 50% 55%,#FFF6DA 0,#FFD98A 35%,#E9A23B 70%,#6B2E4E 100%);opacity:0;transition:opacity .28s ease}
.brd-flash.on{opacity:1}
.brd-bar{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;font:700 14px/1.2 'Karla',system-ui,sans-serif}
.brd-bar button{border:0;cursor:pointer;padding:8px 12px;background:#F4E6C8;color:#2A1B2E;font:inherit;box-shadow:0 0 0 2px #2A1B2E,inset 0 -3px 0 #D9BE8E,inset 0 2px 0 #FFF6DA,3px 3px 0 2px rgba(42,27,46,.35)}
.brd-bar button:hover{transform:translateY(-1px)} .brd-bar button:active{transform:translateY(1px)}
.brd-bar button:focus-visible{outline:3px solid #E9C14A;outline-offset:3px}
.brd-bar .brd-back{background:#6B2E4E;color:#FFF6DA;box-shadow:0 0 0 2px #2A1B2E,inset 0 -3px 0 #4A1F36,inset 0 2px 0 #8E4A6B,3px 3px 0 2px rgba(42,27,46,.35)}
.brd-msg{flex-basis:100%;margin:2px 0 0;font-weight:400;font-size:13px}
.brd-in{animation:brdIn .5s ease both}
@keyframes brdIn{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
@media (max-width:760px){.brd-bar button{flex:1 1 auto;padding:9px 8px;font-size:13px}}`;
  let styled = false;
  const style = () => { if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };

  // ---------- рисунок двери (PPPix): каменная арка, дубовая дверь с железом и золотой ручкой, тёплый свет за ней ----------
  let art = null;
  function drawArt() {
    const X = window.PPPix; if (!X) return null;
    const arch = (x, y, w, h) => { const top = h - (w / 2); return y >= top ? Math.abs(x - w / 2 + .5) < w / 2 : (x - w / 2 + .5) ** 2 + (y - top) ** 2 * 1 < (w / 2) ** 2; };
    // рама
    const f = X.grid(DW + 8, DH + 4), st = X.ramp('#8E8597');
    for (let y = 0; y < DH + 4; y++) for (let x = 0; x < DW + 8; x++) {
      if (!arch(x, y, DW + 8, DH + 4 + 6) || arch(x - 4, y - 4, DW, DH + 6)) continue;
      const row = Math.floor((y + (x > (DW + 8) / 2 ? 2 : 0)) / 5), brick = (x + row * 3) % 7 === 0 || y % 5 === 0;
      f.put(x, y, brick ? st.sh : f.tone(st, .75 - y / (DH + 4) * .5 - x / (DW + 8) * .2, x, y));
    }
    f.outline(X.INK, '#5A4560');
    // дверь
    const d = X.grid(DW, DH), wd = X.ramp('#8C5A3C');
    for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) {
      if (!arch(x, y, DW, DH + 6)) continue;
      const seam = x % 7 === 0;
      d.put(x, y, seam ? wd.dk : d.tone(wd, .7 - (x % 7) / 14 - y / DH * .3 + (X.bayer(x, y * 3) - .5) * .3, x, y));
    }
    for (const yy of [14, DH - 14]) for (let x = 1; x < DW - 6; x++) { d.put(x, yy, '#3A3346'); d.put(x, yy + 1, '#5E5570'); if (x % 5 === 2) d.put(x, yy, '#B3AAB8'); } // петли
    d.blob(DW - 6, DH / 2 + 4, 2.2, 2.2, (tt, u, v, px, py) => d.tone(X.ramp('#E9C14A'), tt, px, py)); // ручка
    d.put(DW - 6, DH / 2 + 8, '#2A1B2E'); d.put(DW - 6, DH / 2 + 9, '#2A1B2E'); // скважина
    d.outline(X.INK, '#5A4560');
    // свет в проёме
    const o = X.grid(DW, DH);
    for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) { if (!arch(x, y, DW, DH + 6)) continue; const r = Math.hypot((x - DW / 2) / DW, (y - DH * .6) / DH); const s = 1 - r * 1.6 + (X.bayer(x, y) - .5) * .16; o.put(x, y, s > .75 ? '#FFF6DA' : s > .5 ? '#FFE9A8' : s > .25 ? '#FFD36B' : '#E9A23B'); }
    return { frame: f.canvas(), door: d.canvas(), light: o.canvas() };
  }
  // ---------- слой над сценой ----------
  function overlay(api) {
    const sc = api.el.querySelector('.brw-sc'), cv = sc && sc.querySelector('.brw-cv'); if (!cv) return null;
    let ov = sc.querySelector('.brd-ov');
    if (!ov) { ov = document.createElement('canvas'); ov.className = 'brd-ov'; ov.width = SW; ov.height = SH; ov.setAttribute('aria-hidden', 'true'); if (getComputedStyle(sc).position === 'static') sc.style.position = 'relative'; sc.appendChild(ov); }
    const fit = () => { ov.style.width = cv.offsetWidth + 'px'; ov.style.height = cv.offsetHeight + 'px'; };
    fit(); return { ov, fit };
  }
  // состояние двери: show 0…1 (появляется), open 0…1, glow 0…1; рисуется своим rAF, пока что-то видно
  function doorAnim(api) {
    const o = overlay(api); if (!o) return null;
    art = art || drawArt(); if (!art) return null;
    const c = o.ov.getContext('2d'); c.imageSmoothingEnabled = false;
    const s = { show: 0, open: 0, glow: 0, raf: 0 };
    const sparks = [...Array(14)].map((_, i) => [Math.random(), Math.random(), .5 + Math.random(), i]);
    function draw(now) {
      c.clearRect(0, 0, SW, SH); o.fit();
      if (s.show <= 0) { s.raf = 0; return; }
      c.globalAlpha = Math.min(1, s.show);
      c.drawImage(art.frame, DX - 4, DY - 4);
      c.drawImage(art.light, DX, DY);
      if (s.open > 0) { for (const [u, v, sp, i] of sparks) { const y = DY + DH - ((v * DH + now / 1000 * 18 * sp) % DH), x = DX + 3 + u * (DW - 6) + Math.sin(now / 300 + i) * 2; c.fillStyle = i % 3 ? '#FFFFFF' : '#FFF3A8'; c.fillRect(x | 0, y | 0, 1, 1); } }
      const w = Math.max(2, Math.round(DW * (1 - s.open * .86)));
      if (s.open < 1) { c.drawImage(art.door, 0, 0, DW, DH, DX, DY, w, DH); if (s.open > 0) { c.globalAlpha = Math.min(1, s.show) * s.open * .45; c.fillStyle = '#2A1B2E'; c.fillRect(DX, DY + 6, w, DH - 6); } }
      c.globalAlpha = 1;
      if (s.glow > 0) { const g = c.createRadialGradient(DX + DW / 2, DY + DH * .6, 2, DX + DW / 2, DY + DH * .6, 40 + s.glow * 420); g.addColorStop(0, 'rgba(255,246,218,' + (.85 * s.glow) + ')'); g.addColorStop(1, 'rgba(255,211,107,0)'); c.fillStyle = g; c.fillRect(0, 0, SW, SH); }
      if (s.show < 1) { c.fillStyle = '#FFF3A8'; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + now / 400; c.fillRect(DX + DW / 2 + Math.cos(a) * (DW * .7) | 0, DY + DH / 2 + Math.sin(a) * (DH * .55) | 0, 1, 1); } }
      s.raf = requestAnimationFrame(draw);
    }
    s.kick = () => { if (!s.raf) s.raf = requestAnimationFrame(draw); };
    s.tween = (k, to, ms) => new Promise(res => { const from = s[k], t0 = performance.now(); s.kick(); if (calm()) ms = 1; (function step(now) { const a = Math.min(1, (now - t0) / ms), e = a < .5 ? 2 * a * a : 1 - (-2 * a + 2) ** 2 / 2; s[k] = from + (to - from) * e; if (a < 1) requestAnimationFrame(step); else res(); })(t0); });
    return s;
  }
  const walk = (bird, x, dir) => new Promise(res => { if (!bird) return res(); bird.walkTo(x, res, dir); });
  const wait = ms => new Promise(r => setTimeout(r, calm() ? 0 : ms));

  // ---------- переход ----------
  let D = null, away = false, busy = false;
  function flash(on) { let f = document.querySelector('.brd-flash'); if (!f) { f = document.createElement('div'); f.className = 'brd-flash'; document.body.appendChild(f); } requestAnimationFrame(() => f.classList.toggle('on', on)); return wait(300); }
  const tab = k => { if (window.PPCab && window.PPCab.show) window.PPCab.show(k); else { const b = document.querySelector(`.cab-tabs [data-cab="${k}"]`); if (b) b.click(); } };
  function bar(api) {
    const rb = document.getElementById('bp-room'); if (!rb || !rb.parentNode) return;
    let b = document.querySelector('.brd-bar');
    if (!b) {
      b = document.createElement('div'); b.className = 'brd-bar';
      b.innerHTML = `<button type="button" class="brd-back">${t('back')}</button><button type="button" class="brd-next">${t('next')}</button><button type="button" class="brd-visit">${t('visit')}</button><p class="brd-msg" aria-live="polite" hidden></p>`;
      b.querySelector('.brd-back').onclick = () => back(api);
      b.querySelector('.brd-next').onclick = () => nextRoom(b);
      b.querySelector('.brd-visit').onclick = async e => { e.currentTarget.disabled = true; const d = await fetch('/api/birds?random=1&r=' + Date.now()).then(r => r.json()).catch(() => ({})); if (d && d.nick) location.href = pre + '/bird/?nick=' + encodeURIComponent(d.nick); else e.currentTarget.disabled = false; };
    }
    rb.parentNode.insertBefore(b, rb); b.hidden = false;
  }
  // соседняя комната дома: тот же план дома room.js (кнопка 🚪 в комнате) — следующая открытая после текущей
  function nextRoom(b) {
    const rb = document.getElementById('bp-room'), btn = rb && rb.querySelector('.room-door-btn'), msg = b.querySelector('.brd-msg'); if (!btn) return;
    const plan = rb.querySelector('.room-plan'); if (!plan || plan.hidden) btn.click();
    const hs = [...rb.querySelectorAll('.room-plan [data-home]')], cur = Math.max(0, hs.findIndex(x => x.classList.contains('on')));
    const open = hs.map((x, i) => [x, i]).filter(([x, i]) => i !== cur && !x.classList.contains('locked'));
    const nx = open.find(([, i]) => i > cur) || open[0];
    if (!nx) { msg.textContent = t('locked'); msg.hidden = false; return; } // план остаётся открытым: на нём замки и условия
    msg.hidden = true; nx[0].click();
    rb.classList.remove('brd-in'); void rb.offsetWidth; rb.classList.add('brd-in');
  }
  async function go(api) {
    if (busy) return; busy = true; style();
    D = D || doorAnim(api);
    const bird = api.bird;
    if (!D) { tab('bird'); busy = false; return; }
    api.el.classList.add('brd-busy');
    await D.tween('show', 1, 380);
    if (api.say) api.say(t('bye'), 1400);
    await walk(bird, DX - 8, 1);
    await D.tween('open', 1, 520);
    await walk(bird, DX + DW / 2, 1);
    if (bird) { bird.x = SW + 80; bird.target = null; }
    D.tween('glow', 1, 420); await flash(true);
    const inRoom = window.PPBrewUI && window.PPBrewUI.roomIn; // brew-frame.js: комната открывается внутри рамки сцены, вкладку не переключаем
    const rb = inRoom ? null : document.getElementById('bp-room');
    if (inRoom) inRoom(api, { onClose: () => { if (away && !busy) { busy = true; comeBack(api).finally(() => { busy = false; }); } } });
    else { tab('bird'); bar(api); }
    away = true;
    if (rb) { rb.classList.remove('brd-in'); void rb.offsetWidth; rb.classList.add('brd-in'); const top = (document.querySelector('.brd-bar') || rb).getBoundingClientRect().top + scrollY - 70; scrollTo({ top: Math.max(0, top), behavior: 'auto' }); }
    await flash(false);
    D.show = 0; D.open = 0; D.glow = 0; api.el.classList.remove('brd-busy');
    busy = false;
  }
  async function back(api) {
    if (busy) return; busy = true; style();
    await flash(true);
    tab('brew');
    const br = document.querySelector('.cab-brew'); if (br) scrollTo({ top: Math.max(0, br.getBoundingClientRect().top + scrollY - 70), behavior: 'auto' });
    await flash(false);
    await comeBack(api); busy = false;
  }
  // птичка выходит из двери (и когда в кабинет вернулись просто вкладкой)
  async function comeBack(api) {
    if (!away) return; away = false;
    const bird = api.bird; D = D || doorAnim(api);
    if (!D) { if (bird) bird.x = 300; return; }
    api.el.classList.add('brd-busy');
    D.show = 1; D.open = 1; D.glow = 0; D.kick();
    if (bird) { bird.x = DX + DW / 2; bird.target = null; }
    await wait(200);
    await walk(bird, DX - 40, -1);
    await D.tween('open', 0, 420);
    await D.tween('show', 0, 360);
    api.el.classList.remove('brd-busy');
    if (bird) bird.act && bird.act('happy', 700);
  }
  let watched = false;
  window.PPBrewUI = window.PPBrewUI || {};
  window.PPBrewUI.door = api => {
    if (!api || !api.el) { tab('bird'); return; }
    if (!watched && 'IntersectionObserver' in window) { watched = true; new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && away && !busy && !api.el.querySelector('.brf')) comeBack(api); })).observe(api.el); }
    go(api).catch(() => { busy = false; api.el.classList.remove('brd-busy'); tab('bird'); });
  };
})();
