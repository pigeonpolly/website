// Кабинет зельевара, часть В (docs/brew.md → Карта ᚹ): кнопка ᚹ в комнате → PPBrewUI.map(api, data) — карта Воббленда поверх комнаты.
// Рисунок — PPPix: пергамент, остров по маске настоящей карты (brew-map-data.js из tools/wobbleland/brew_map.py, грузится при первом открытии),
// городки-домики, тропинки, печать с руной ᚹ. Районы открываются по уровню кабинета (GET /api/brew/map, порог — brewMapEvery в 📜 Правилах);
// закрытые — в тумане с замочком. Клик по открытому району — карточка: герб, девиз, факты, жители, разовый подарок (POST /api/brew/map/claim).
// Нет этого файла или данных — cabinet.js ведёт на /wobbleland/, как раньше. Телефон: карта шире экрана, листается пальцем, кнопки +/−.
(function () {
  const X = window.PPPix;
  const L = { en: 0, ru: 1, lv: 2 }[document.documentElement.lang] ?? 0, pre = ['', '/ru', '/lv'][L];
  const T = {
    title: ['Map of Wobbleland', 'Карта Воббленда', 'Vobblendas karte'],
    sub: ['A new district every {n} levels', 'Новый район — каждые {n} ур.', 'Jauns rajons ik pēc {n} līm.'],
    close: ['Close', 'Закрыть', 'Aizvērt'], zin: ['Zoom in', 'Крупнее', 'Tuvāk'], zout: ['Zoom out', 'Мельче', 'Tālāk'],
    lvl: ['level', 'уровень', 'līmenis'], at: ['opens at level {n}', 'откроется на {n} уровне', 'atvērsies {n}. līmenī'],
    fog: ['This district is still in the fog.', 'Этот район пока в тумане.', 'Šis rajons vēl ir miglā.'],
    brew: ['Brew potions to level up — the fog will lift.', 'Вари зелья, расти в уровне — туман рассеется.', 'Vāri dziras, audz līmenī — migla izklīdīs.'],
    opened: ['Districts open', 'Открыто районов', 'Atvērti rajoni'], next: ['next at level {n}', 'следующий — на {n} уровне', 'nākamais — {n}. līmenī'],
    all: ['Open all of Wobbleland', 'Открыть весь Wobbleland', 'Atvērt visu Wobbleland'],
    facts: ['Did you know', 'Знаешь ли ты', 'Vai zini'], res: ['Who lives here', 'Кто здесь живёт', 'Kas te dzīvo'],
    gift: ['District gift', 'Подарок района', 'Rajona dāvana'], take: ['Take the gift', 'Забрать подарок', 'Paņemt dāvanu'],
    taken: ['Gift received', 'Подарок получен', 'Dāvana saņemta'], walk: ['Walk around the town', 'Прогуляться по городу', 'Pastaigāties pa pilsētu'],
    btn: ['buttons', 'пуговок', 'pogas'], err: ['Could not take the gift. Try again.', 'Не получилось забрать подарок. Попробуй ещё раз.', 'Neizdevās paņemt dāvanu. Mēģini vēlreiz.'],
    badge: ['New badge', 'Новый бейдж', 'Jauna nozīmīte'], all11: ['All of Wobbleland is open!', 'Весь Воббленд открыт!', 'Visa Vobblenda atvērta!'],
    hint: ['Tap a town', 'Нажми на город', 'Pieskaries pilsētai'], wait: ['Unrolling the map…', 'Карта разворачивается…', 'Karte attinās…'],
  };
  const t = (k, n) => T[k][L].replace('{n}', n);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hdr = () => Object.assign({ 'content-type': 'application/json' }, window.PPDevH ? window.PPDevH() : {});
  const get = u => fetch(u, { credentials: 'same-origin', headers: hdr() }).then(r => r.ok ? r.json() : null).catch(() => null);
  const post = (u, b) => fetch(u, { method: 'POST', credentials: 'same-origin', headers: hdr(), body: JSON.stringify(b || {}) }).then(r => r.json().catch(() => ({ error: 'http' }))).catch(() => ({ error: 'net' }));
  const fallback = () => { location.href = pre + '/wobbleland/'; };

  // данные карты — отдельным файлом, только когда карту открыли
  let dataP = null;
  const loadData = () => dataP || (dataP = new Promise(res => {
    if (window.PPBrewMapData) return res(window.PPBrewMapData);
    const s = document.createElement('script'); s.src = '/assets/brew-map-data.js'; s.async = true;
    s.onload = () => res(window.PPBrewMapData || null); s.onerror = () => { dataP = null; res(null); };
    document.head.append(s);
  }));

  // ---------- пиксельные мелочи (PPPix) ----------
  const tone = (g, c) => (tt, u, v, x, y) => g.tone(X.ramp(c), tt, x, y);
  const sprite = (w, h, f, soft) => { const g = X.grid(w, h); f(g); g.outline(X.INK, soft); return g; };
  const cv = (g, px) => { const c = g.canvas(); if (px) { c.style.width = px + 'px'; c.style.height = (px * g.h / g.w) + 'px'; } return c; };
  const LOCK = g => { g.rect(2, 0, 4, 1, '#9A93A8'); g.rect(1, 1, 1, 3, '#9A93A8'); g.rect(6, 1, 1, 3, '#7A7388'); g.rect(0, 4, 8, 6, '#E9C14A'); g.rect(0, 4, 8, 1, '#FFF3A8'); g.rect(0, 9, 8, 1, '#B8902A'); g.rect(3, 6, 2, 2, '#6B4330'); };
  const COIN = g => { g.blob(5, 5, 4.2, 4.2, tone(g, '#E9C14A')); [[4, 4], [6, 4], [4, 6], [6, 6]].forEach(([x, y]) => g.put(x, y, '#8A6A1E')); };
  const XIC = g => { for (let k = 1; k < 8; k++) { g.put(k, k, '#6B2E4E'); g.put(8 - k, k, '#6B2E4E'); g.put(k + 1, k, '#8E3B6E'); g.put(9 - k, k, '#8E3B6E'); } };
  const PLUS = minus => { const g = X.grid(9, 9); g.rect(1, 3, 7, 3, '#6B2E4E'); g.rect(1, 3, 7, 1, '#8E3B6E'); if (!minus) { g.rect(3, 1, 3, 7, '#6B2E4E'); g.rect(3, 1, 3, 1, '#8E3B6E'); } return g; };
  // руна ᚹ (вунь) 5×9
  const WYNN = ['#....', '##...', '#.#..', '#..#.', '#.#..', '##...', '#....', '#....', '#....'];
  const ingIcon = (id, px) => { const I = window.PPBrewIcons; try { if (I && I.icon) { const c = I.icon(id, 2); c.style.width = (px || 24) + 'px'; if (I.name) c.title = I.name(id); return c; } } catch (e) { /* заглушка */ } return cv(sprite(10, 10, g => g.blob(5, 5, 4, 4, tone(g, '#8FD06A'))), px || 24); };
  const ingName = id => { const I = window.PPBrewIcons; try { return (I && I.name && I.name(id)) || id; } catch (e) { return id; } };

  // ---------- рисунок карты ----------
  const MW = 320, MH = 232; // холст; маска суши 160×116 → ×2
  const ROOF = ['#C8343A', '#E9C14A', '#6FA14E', '#B87A4A', '#F2C230', '#8E7BE0', '#D8463E', '#EE7DB0', '#F08A24', '#4A7BD8', '#6B5A70'];
  function landMask(d) {
    const m = new Uint8Array(d.w * d.h); let i = 0, v = 0;
    for (const s of d.land.split('.')) { const n = parseInt(s, 36); m.fill(v, i, i + n); i += n; v ^= 1; }
    return (x, y) => { const a = x >> 1, b = y >> 1; return a >= 0 && b >= 0 && a < d.w && b < d.h ? m[b * d.w + a] : 0; };
  }
  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function drawMap(c, d, zs) {
    const ctx = c.getContext('2d'), img = ctx.createImageData(MW, MH), P = img.data, land = landMask(d);
    const hx = h => X.hex(h);
    const put = (x, y, h) => { if (x < 0 || y < 0 || x >= MW || y >= MH) return; const [r, g, b] = typeof h === 'string' ? hx(h) : h, i = (y * MW + x) * 4; P[i] = r; P[i + 1] = g; P[i + 2] = b; P[i + 3] = 255; };
    const PAR = ['#F4E6C8', '#EEDDB8', '#E4CFA2', '#D9BE8E', '#C9A878'].map(hx), SEA = ['#DCE0CF', '#CFD6C8', '#B9C6C0', '#9FB2B4'].map(hx), LND = ['#F0DCA8', '#E6CD94', '#D8BC80'].map(hx);
    const R0 = rnd(7);
    const stains = Array.from({ length: 9 }, () => [R0() * MW, R0() * MH, 10 + R0() * 26]);
    // расстояние до берега (по воде) — для полосы у берега и волн
    const near = (x, y, r) => { for (let j = -r; j <= r; j += 2) for (let i = -r; i <= r; i += 2) if (land(x + i, y + j)) return true; return false; };
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const e = Math.min(x, y, MW - 1 - x, MH - 1 - y), b = X.bayer(x, y);
      // рваный обгорелый край пергамента
      const tear = 2 + Math.round(Math.sin(x * .37) * 1.2 + Math.sin(y * .53 + 1) * 1.2 + Math.sin((x + y) * .11) * .8);
      if (e < tear - 1) continue;
      if (e < tear) { put(x, y, '#6B4330'); continue; }
      let stain = 0; for (const [sx, sy, sr] of stains) { const q = ((x - sx) ** 2 + (y - sy) ** 2) / (sr * sr); if (q < 1) stain += (1 - q) * .5; }
      const edge = Math.max(0, 1 - e / 22) + stain * .6;
      if (land(x, y)) {
        const k = Math.min(2, Math.floor(edge * 2.2 + b * .9));
        put(x, y, LND[k]);
        // береговая линия: чернилами, снизу и справа — темнее (как селективный контур)
        if (!land(x + 1, y) || !land(x, y + 1)) put(x, y, '#6B4330'); else if (!land(x - 1, y) || !land(x, y - 1)) put(x, y, '#8A5A3C');
      } else {
        const coast = near(x, y, 2), k = Math.min(4, Math.floor(edge * 3 + b * .9));
        let col = coast ? SEA[1] : PAR[k];
        if (!coast && land(x, y - 1) === 0 && land(x, y - 2) && (x & 1)) col = PAR[3]; // тень острова на воде
        // волны-штрихи
        const wv = (y % 9 === 0) && ((x + (y * 7)) % 23 < 6) && !near(x, y, 4);
        if (wv) col = SEA[3]; else if (!coast && (y % 9 === 1) && ((x + (y * 7)) % 23 < 6) && !near(x, y, 4)) col = SEA[0];
        if (coast && b > .55) col = SEA[2];
        put(x, y, col);
      }
    }
    ctx.putImageData(img, 0, 0);
    // деревца на суше (детерминированно, вдали от городов)
    const R1 = rnd(42), city = zs.map(z => [z.x / 100 * MW, z.y / 100 * MH]);
    const tree = sprite(5, 7, g => { g.blob(2.5, 2.6, 2.4, 2.6, tone(g, '#6FA14E')); g.rect(2, 5, 1, 2, '#6B4330'); }, '#4E6B3E');
    for (let i = 0; i < 170; i++) {
      const x = 4 + R1() * (MW - 8) | 0, y = 4 + R1() * (MH - 10) | 0;
      if (!land(x, y) || !land(x + 4, y + 6) || !land(x, y + 6) || !land(x + 4, y)) continue;
      if (city.some(([cx, cy]) => Math.abs(cx - x - 2) < 15 && Math.abs(cy - y - 3) < 13)) continue;
      tree.paint(ctx, x, y);
    }
    // тропинки между районами по порядку открытия: открытые — пунктир чернилами, закрытые — бледный
    for (let i = 1; i < zs.length; i++) {
      const a = city[i - 1], b = city[i], on = zs[i].open, n = Math.hypot(b[0] - a[0], b[1] - a[1]) | 0;
      const bend = (i % 2 ? 1 : -1) * Math.min(10, n * .12);
      for (let k = 6; k < n - 6; k++) {
        if ((k >> 1) % 3 === 2) continue;
        const s = k / n, nx = -(b[1] - a[1]) / n, ny = (b[0] - a[0]) / n, w = Math.sin(s * Math.PI) * bend;
        const x = Math.round(a[0] + (b[0] - a[0]) * s + nx * w), y = Math.round(a[1] + (b[1] - a[1]) * s + ny * w);
        ctx.fillStyle = on ? '#8A4A3A' : '#C9B08A'; ctx.fillRect(x, y, 1, 1);
      }
    }
    // городки: 3 домика с крышей цвета района; закрытые — в тумане с замочком
    zs.forEach((z, i) => {
      const [cx, cy] = city[i], roof = ROOF[i % ROOF.length];
      const g = sprite(24, 18, gg => {
        const house = (x, y, w, h) => { gg.rect(x, y + 3, w, h, '#F4E6C8'); gg.rect(x + w - 1, y + 3, 1, h, '#D9BE8E'); gg.rect(x + 1, y + 4, 1, 1, z.open ? '#FFE27A' : '#9A93A8'); gg.rect(x + (w >> 1), y + h, 2, 2, '#8C5A3C');
          for (let k = 0; k < 3; k++) gg.rect(x - 1 + k, y + 2 - k, w + 2 - k * 2, 1, k ? X.ramp(roof).li : X.ramp(roof).base); gg.rect(x - 1, y + 3, w + 2, 1, X.ramp(roof).sh); };
        house(2, 5, 6, 6); house(14, 6, 6, 5); house(8, 1, 7, 8);
        if (i === 0) { gg.rect(11, 0, 1, 2, '#6B4330'); gg.put(12, 0, '#E9C14A'); }
      }, '#4A2E3E');
      g.paint(ctx, Math.round(cx - 12), Math.round(cy - 13));
      if (!z.open) {
        // туман: дизеринг по Байеру, гуще к центру
        const r = 17;
        for (let y = -r; y <= r; y++) for (let x = -r - 4; x <= r + 4; x++) {
          const q = (x * x) / ((r + 4) * (r + 4)) + (y * y) / (r * r); if (q > 1) continue;
          const px = Math.round(cx + x), py = Math.round(cy - 4 + y), b = X.bayer(px, py);
          if (1 - q > b * .9) { ctx.fillStyle = (1 - q) > .55 + b * .3 ? '#E8E2F0' : '#C9C3D6'; ctx.fillRect(px, py, 1, 1); }
        }
        sprite(8, 10, LOCK).paint(ctx, Math.round(cx - 4), Math.round(cy - 10));
      }
    });
    // печать с руной ᚹ и роза ветров — в нижнем левом углу
    const sx = 18, sy = MH - 34;
    sprite(26, 26, g => { g.blob(13, 13, 11.5, 11.5, tone(g, '#B8452E')); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.put(13 + Math.cos(a) * 12, 13 + Math.sin(a) * 12, '#9A3424'); }
    }, '#5E2218').paint(ctx, sx, sy);
    for (const [o, col] of [[1, '#5E2218'], [0, '#F2D060']]) { ctx.fillStyle = col; WYNN.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') ctx.fillRect(sx + 11 + i + o, sy + 8 + j + o, 1, 1); })); }
    const rx = MW - 26, ry = MH - 30;
    sprite(19, 19, g => { g.line(9, 1, 9, 17, '#6B4330'); g.line(1, 9, 17, 9, '#6B4330'); g.blob(9, 9, 2.4, 2.4, tone(g, '#E9C14A')); g.rect(8, 0, 3, 3, '#C8343A'); }, null).paint(ctx, rx, ry);
  }

  // ---------- стили ----------
  function css() {
    if (document.getElementById('brwm-css')) return;
    const s = document.createElement('style'); s.id = 'brwm-css';
    s.textContent = `
.brwm { position: absolute; inset: 0; z-index: 6; display: flex; align-items: center; justify-content: center; padding: 2%; background: rgba(42, 27, 46, .62); font-family: 'Karla', system-ui, sans-serif; color: #2A1B2E; }
.brwm-box { position: relative; width: min(100%, 900px); max-height: 100%; min-height: 0; display: flex; flex-direction: column; background: #6B4330;
  box-shadow: 0 0 0 3px #2A1B2E, inset 0 3px 0 #8C5A3C, inset 0 -4px 0 #4A2E22, 5px 5px 0 3px rgba(42, 27, 46, .45); }
.brwm-top { flex: none; display: flex; align-items: center; gap: 8px; padding: 7px 8px 7px 12px; border-bottom: 3px solid #2A1B2E; background: repeating-linear-gradient(90deg, #6B4330 0 12px, #74482F 12px 24px); }
.brwm-h { flex: 1; min-width: 0; }
.brwm-h b { display: block; font: 800 20px/1.05 'Fredoka', 'Karla', sans-serif; color: #FFF3A8; text-shadow: 2px 2px 0 #2A1B2E; }
.brwm-h small { display: block; font: 700 12px/1.25 'Karla', sans-serif; color: #F4E6C8; }
.brwm-ib { width: 32px; height: 32px; flex: none; border: 0; padding: 0; cursor: pointer; display: grid; place-items: center; background: #F4E6C8; box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #D9BE8E, inset 0 2px 0 #FFF6DA; }
.brwm-ib:disabled { opacity: .45; cursor: default; }
.brwm-ib canvas { width: 18px; height: 18px; }
.brwm canvas { image-rendering: pixelated; image-rendering: crisp-edges; }
.brwm-ib:focus-visible, .brwm-pin:focus-visible, .brwm-take:focus-visible, .brwm a:focus-visible { outline: 3px solid #E9C14A; outline-offset: 2px; }
.brwm-sc { position: relative; flex: 1 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain; background: #3A2430; scrollbar-width: thin; cursor: grab; touch-action: pan-x pan-y; }
.brwm-sc.drag { cursor: grabbing; }
.brwm-in { position: relative; width: 100%; aspect-ratio: 320 / 232; margin: 0 auto; }
.brwm-in > canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.brwm-pin { position: absolute; transform: translate(-50%, -78%); display: flex; flex-direction: column; align-items: center; gap: 1px; width: 9%; min-width: 64px; padding: 0; border: 0; background: none; cursor: pointer; font: inherit; color: inherit; }
.brwm-pin i { display: block; width: 100%; aspect-ratio: 1.4; }
.brwm-pin.up { flex-direction: column-reverse; transform: translate(-50%, -100%); }
.brwm-pin.up i { aspect-ratio: 2.2; }
.brwm-pin span { font: 800 11px/1.1 'Karla', sans-serif; padding: 1px 4px; background: #F4E6C8; box-shadow: 0 0 0 1.5px #2A1B2E; white-space: nowrap; }
.brwm-pin.off span { background: #D8D2E4; color: #5A5068; }
.brwm-pin.new span { background: #E9C14A; animation: brwm-p 1s steps(2) infinite; }
.brwm-pin:hover span { background: #FFF6DA; }
@keyframes brwm-p { 50% { background: #FFF3A8; transform: translateY(-1px); } }
.brwm-bot { flex: none; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; padding: 7px 12px; border-top: 3px solid #2A1B2E; color: #F4E6C8; font: 700 12px/1.3 'Karla', sans-serif; }
.brwm-bot b { color: #FFF3A8; }
.brwm-all { margin-left: auto; color: #FFF3A8; }
.brwm-card { position: absolute; right: 10px; top: 58px; bottom: 44px; width: min(330px, 46%); z-index: 2; display: flex; flex-direction: column; background: #F4E6C8;
  box-shadow: 0 0 0 3px #2A1B2E, inset 0 -4px 0 #D9BE8E, inset 0 3px 0 #FFF6DA, 5px 5px 0 2px rgba(42, 27, 46, .4); animation: brwm-in .18s steps(3); }
@keyframes brwm-in { from { transform: translateY(8px); opacity: .3; } }
.brwm-ch { flex: none; display: flex; gap: 8px; align-items: center; padding: 8px 6px 8px 10px; background: #6B2E4E; color: #FFF3A8; box-shadow: inset 0 -3px 0 #4A1E36; }
.brwm-ch img { width: 40px; height: 46px; image-rendering: pixelated; flex: none; }
.brwm-ch div { flex: 1; min-width: 0; }
.brwm-ch b { display: block; font: 800 17px/1.1 'Fredoka', 'Karla', sans-serif; text-shadow: 2px 2px 0 #2A1B2E; }
.brwm-ch small { display: block; font: italic 700 12px/1.25 'Karla', sans-serif; color: #F4E6C8; }
.brwm-cb { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 10px 12px; display: flex; flex-direction: column; gap: 9px; font: 500 13px/1.35 'Karla', sans-serif; }
.brwm-cb h4 { margin: 0; font: 800 13px/1.2 'Fredoka', 'Karla', sans-serif; color: #6B2E4E; text-transform: uppercase; letter-spacing: .04em; }
.brwm-cb ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; }
.brwm-facts li { padding-left: 12px; position: relative; } .brwm-facts li::before { content: ''; position: absolute; left: 0; top: .5em; width: 5px; height: 5px; background: #B8452E; box-shadow: 0 0 0 1px #2A1B2E; }
.brwm-res li { display: grid; grid-template-columns: 26px 1fr; gap: 0 7px; align-items: center; }
.brwm-res img, .brwm-res i { grid-row: span 2; width: 26px; height: 26px; image-rendering: pixelated; background: #E8D6AE; box-shadow: 0 0 0 1px #2A1B2E; }
.brwm-res b { font: 800 13px/1.15 'Karla', sans-serif; } .brwm-res small { font-size: 11.5px; opacity: .78; line-height: 1.2; }
.brwm-gift { display: flex; flex-direction: column; gap: 7px; padding: 8px; background: #FFF6DA; box-shadow: 0 0 0 2px #2A1B2E, inset 0 -3px 0 #E8D6AE; }
.brwm-gv { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font: 800 13px/1 'Karla', sans-serif; }
.brwm-gv span { display: inline-flex; align-items: center; gap: 4px; }
.brwm-gv canvas { width: 20px; height: 20px; }
.brwm-take { align-self: flex-start; border: 0; cursor: pointer; padding: 8px 14px; font: 800 14px/1 'Karla', sans-serif; color: #fff; text-shadow: 1px 1px 0 #2A1B2E; background: #6FB04A;
  box-shadow: 0 0 0 2px #2A1B2E, inset 0 -4px 0 #4A8A36, inset 0 3px 0 #9BD27A, 3px 3px 0 1px rgba(42, 27, 46, .35); }
.brwm-take:active { transform: translateY(2px); } .brwm-take:disabled { opacity: .5; cursor: default; transform: none; }
.brwm-ok { font: 800 13px/1.2 'Karla', sans-serif; color: #4A8A36; }
.brwm-lock { display: flex; gap: 10px; align-items: center; } .brwm-lock canvas { width: 32px; height: 40px; flex: none; }
.brwm-walk { font: 800 13px 'Karla', sans-serif; color: #6B2E4E; }
@media (max-width: 760px) {
  .brwm { position: fixed; z-index: 9990; padding: 0; } /* телефон: карта на весь экран, а не в комнате высотой 400 px */
  .brwm-box { width: 100%; height: 100%; box-shadow: none; }
  .brwm-top { padding: 6px 6px 6px 8px; gap: 5px; } .brwm-h b { font-size: 16px; } .brwm-h small { font-size: 10.5px; }
  .brwm-ib { width: 30px; height: 30px; }
  .brwm-pin { min-width: 56px; } .brwm-pin span { font-size: 10px; }
  .brwm-card { left: 6px; right: 6px; top: auto; bottom: 6px; width: auto; max-height: 68%; }
  .brwm-bot { padding: 6px 8px; font-size: 11px; }
}`;
    document.head.append(s);
  }

  // ---------- окно карты ----------
  async function open(api) {
    if (!X || !api || !api.el) return fallback();
    const host = api.el, was = host.querySelector('.brwm'); if (was) { was.remove(); return; }
    css();
    const ov = document.createElement('div'); ov.className = 'brwm'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t('title'));
    ov.innerHTML = `<div class="brwm-box"><div class="brwm-top"><div class="brwm-h"><b>${t('title')}</b><small>${t('wait')}</small></div>
      <button type="button" class="brwm-ib" data-z="-1" aria-label="${t('zout')}" title="${t('zout')}"></button><button type="button" class="brwm-ib" data-z="1" aria-label="${t('zin')}" title="${t('zin')}"></button>
      <button type="button" class="brwm-ib brwm-x" aria-label="${t('close')}" title="${t('close')}"></button></div>
      <div class="brwm-sc"><div class="brwm-in"><canvas width="${MW}" height="${MH}" aria-hidden="true"></canvas></div></div>
      <div class="brwm-bot"><span class="brwm-prog"></span><a class="brwm-all" href="${pre}/wobbleland/">${t('all')} →</a></div></div>`;
    host.append(ov);
    const sc = ov.querySelector('.brwm-sc');
    const say = host.querySelector('.brw-say'); if (say) say.hidden = true;
    ov.querySelector('.brwm-x').append(cv(sprite(10, 10, XIC)));
    ov.querySelector('[data-z="1"]').append(cv(PLUS(false)));
    ov.querySelector('[data-z="-1"]').append(cv(PLUS(true)));
    const close = () => { ov.remove(); document.removeEventListener('keydown', key); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); if (rs) window.removeEventListener('resize', rs); };
    let rs = null;
    let drag = null;
    const move = e => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) > 4) sc.classList.add('drag'); sc.scrollLeft = drag[2] - dx; sc.scrollTop = drag[3] - dy; };
    const up = () => { drag = null; sc.classList.remove('drag'); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    const key = e => { if (e.key === 'Escape') { const c = ov.querySelector('.brwm-card'); if (c) c.remove(); else close(); } };
    document.addEventListener('keydown', key);
    ov.querySelector('.brwm-x').onclick = close;
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    // «Прогуляться по городу», «Открыть весь Wobbleland» — страница в рамке внутри комнаты (brew-frame.js); нет его — обычный переход
    ov.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a.brwm-all, a.brwm-walk'), F = window.PPBrewUI && window.PPBrewUI.frame; if (!a || !F || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); close(); F(api, { title: a.textContent.replace(/\s*→\s*$/, ''), url: a.href }); });
    ov.querySelector('.brwm-x').focus({ preventScroll: true });

    const [d, st] = await Promise.all([loadData(), get('/api/brew/map')]);
    if (!ov.isConnected) return;
    if (!d || !st || !st.on) { close(); return fallback(); }
    let S = st;
    const byKey = Object.fromEntries(d.zones.map(z => [z.key, z]));
    const zs = () => S.zones.filter(z => byKey[z.key]).map(z => Object.assign({}, byKey[z.key], z));
    const inner = ov.querySelector('.brwm-in'), canvas = inner.querySelector('canvas');
    const phone = () => host.clientWidth < 600;
    const ZOOM = [1, 1.5, 2, 3];
    const fit = () => Math.max(200, Math.min(sc.clientWidth, sc.clientHeight * MW / MH)); // масштаб 1 — карта видна целиком
    let zi = 0;
    const setZoom = (k, fx, fy) => {
      const cx = fx == null ? (sc.scrollLeft + sc.clientWidth / 2) / inner.clientWidth : fx, cy = fy == null ? (sc.scrollTop + sc.clientHeight / 2) / inner.clientHeight : fy;
      zi = Math.max(0, Math.min(ZOOM.length - 1, k)); inner.style.width = Math.round(fit() * ZOOM[zi]) + 'px';
      sc.scrollLeft = cx * inner.clientWidth - sc.clientWidth / 2; sc.scrollTop = cy * inner.clientHeight - sc.clientHeight / 2;
      ov.querySelector('[data-z="1"]').disabled = zi === ZOOM.length - 1; ov.querySelector('[data-z="-1"]').disabled = zi === 0;
    };
    ov.querySelectorAll('[data-z]').forEach(b => b.onclick = () => setZoom(zi + +b.dataset.z));
    rs = () => setZoom(zi); window.addEventListener('resize', rs);
    // перетаскивание мышью (на телефоне — обычная прокрутка пальцем)
    sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || e.target.closest('.brwm-pin')) return; drag = [e.clientX, e.clientY, sc.scrollLeft, sc.scrollTop]; });

    const render = () => {
      const list = zs(), open = list.filter(z => z.open).length, nxt = list.find(z => !z.open);
      ov.querySelector('.brwm-h small').textContent = `${t('sub', S.every)} · ${t('lvl')} ${S.level}`;
      ov.querySelector('.brwm-prog').innerHTML = `${t('opened')}: <b>${open}/${list.length}</b>${nxt ? ' · ' + esc(t('next', nxt.at)) : ''}`;
      drawMap(canvas, d, list);
      inner.querySelectorAll('.brwm-pin').forEach(p => p.remove());
      for (const z of list) {
        const b = document.createElement('button'); b.type = 'button'; b.dataset.k = z.key;
        // подпись соседа слишком близко (Buttonspire и Департамент) — эту поднять над домиками
        const up = list.some(o => o !== z && list.indexOf(o) < list.indexOf(z) && Math.abs(o.x - z.x) < 13 && Math.abs(o.y - z.y) < 6);
        b.className = 'brwm-pin' + (z.open ? (z.claimed ? '' : ' new') : ' off') + (up ? ' up' : '');
        b.style.left = z.x + '%'; b.style.top = z.y + '%';
        const nm = z.short[L] || z.name[L];
        b.innerHTML = `<i></i><span>${esc(nm)}${z.open ? '' : ' · ' + z.at}</span>`;
        b.setAttribute('aria-label', z.open ? nm : `${nm}: ${t('at', z.at)}`);
        b.onclick = () => card(z.key);
        inner.append(b);
      }
    };

    const card = k => {
      const z = zs().find(x => x.key === k); if (!z) return;
      ov.querySelectorAll('.brwm-card').forEach(c => c.remove());
      const c = document.createElement('div'); c.className = 'brwm-card'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', z.name[L]);
      c.innerHTML = `<div class="brwm-ch"><img src="/images/wobbleland/crest-${esc(z.key)}.png" alt="" width="40" height="46"><div><b>${esc(z.name[L])}</b><small>${esc(z.motto[L])}</small></div>
        <button type="button" class="brwm-ib brwm-cx" aria-label="${t('close')}" title="${t('close')}"></button></div><div class="brwm-cb"></div>`;
      c.querySelector('.brwm-cx').append(cv(sprite(10, 10, XIC)));
      c.querySelector('.brwm-cx').onclick = () => c.remove();
      const body = c.querySelector('.brwm-cb');
      if (!z.open) {
        body.innerHTML = `<div class="brwm-lock"><span></span><p><b>${t('fog')}</b><br>${esc(t('at', z.at))}. ${t('brew')}</p></div>`;
        body.querySelector('.brwm-lock span').append(cv(sprite(8, 10, LOCK)));
      } else {
        const gift = document.createElement('div'); gift.className = 'brwm-gift';
        const giftRow = () => {
          const n = z.claimed && z.got ? z.got.n : S.ingN, btn = z.claimed && z.got ? z.got.btn : S.btn;
          const gv = document.createElement('div'); gv.className = 'brwm-gv';
          if (btn > 0) { const s = document.createElement('span'); s.append(cv(sprite(10, 10, COIN)), `+${btn} ${t('btn')}`); gv.append(s); }
          if (z.ing && n > 0) { const s = document.createElement('span'); s.append(ingIcon(z.ing, 20), `+${n} ${ingName(z.ing)}`); gv.append(s); }
          return gv;
        };
        const fill = () => {
          gift.innerHTML = `<h4>${t('gift')}</h4>`; gift.append(giftRow());
          if (z.claimed) gift.insertAdjacentHTML('beforeend', `<span class="brwm-ok">${t('taken')}</span>`);
          else { const b = document.createElement('button'); b.type = 'button'; b.className = 'brwm-take'; b.textContent = t('take'); b.onclick = () => take(z, b); gift.append(b); }
        };
        fill(); z._fill = fill;
        body.append(gift);
        if (z.facts && z.facts.length) body.insertAdjacentHTML('beforeend', `<h4>${t('facts')}</h4><ul class="brwm-facts">${z.facts.map(f => `<li>${esc(f[L])}</li>`).join('')}</ul>`);
        if (z.res && z.res.length) body.insertAdjacentHTML('beforeend', `<h4>${t('res')}</h4><ul class="brwm-res">${z.res.map(r => `<li>${r.ch ? `<img src="/images/wobbleland/ch-${esc(r.ch)}.png" alt="" width="26" height="26" loading="lazy">` : '<i></i>'}<b>${esc(r.n[L])}</b><small>${esc(r.j ? r.j[L] : '')}</small></li>`).join('')}</ul>`);
        body.insertAdjacentHTML('beforeend', `<a class="brwm-walk" href="${pre}/wobbleland/#walk-${esc(z.key)}">${t('walk')} →</a>`);
      }
      ov.querySelector('.brwm-box').append(c);
      c.querySelector('.brwm-cx').focus({ preventScroll: true });
    };

    const take = async (z, b) => {
      b.disabled = true;
      const r = await post('/api/brew/map/claim', { zone: z.key });
      if (!r || r.error || !r.zones) { b.disabled = false; if (api.say) api.say(t('err')); return; }
      S = r; render();
      const nz = zs().find(x => x.key === z.key); card(z.key);
      if (!r.again) {
        if (window.PPBrewMusic && PPBrewMusic.sfx) PPBrewMusic.sfx('rare');
        if (api.bird && api.bird.act) api.bird.act('happy', 1200, 'happy');
        if (window.PPBrew && window.PPBrew.reload) window.PPBrew.reload();
        if (r.badges && r.badges.includes('brewMapAll') && api.say) api.say(t('all11'), 3500);
        else if (r.badges && r.badges.length && api.say) api.say(t('badge') + '!', 2600);
      }
      return nz;
    };

    render();
    if (phone()) { zi = ZOOM.findIndex(z => fit() * z * MH / MW >= sc.clientHeight - 4); if (zi < 0) zi = ZOOM.length - 1; } // телефон: карта на всю высоту, листается вбок
    setZoom(zi, ...(() => { const l = zs(), f = l.find(z => z.open && !z.claimed) || l.filter(z => z.open).pop() || l[0]; return f ? [f.x / 100, f.y / 100] : [.5, .5]; })());
    if (api.bird && api.bird.act) api.bird.act('think', 900);
  }

  window.PPBrewUI = window.PPBrewUI || {};
  window.PPBrewUI.map = open;
})();
