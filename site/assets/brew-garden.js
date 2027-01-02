// Огород в пиксельном стиле кабинета зельевара (docs/brew.md «Огород в новом стиле»): небо, забор, домик, грядки, все растения во всех стадиях,
// деревья по сезонам, жуки, кучи листьев/сугробы, капля полива, иконки семян и все вещи для огорода (garden-items.js).
// Видят только те, кому виден кабинет (html.brw-skin из brew-skin.js); остальным — старые рисунки пиксель в пиксель.
// Подключение: garden.js берёт рисунки через GSK(имя, старый) из window.PPGardenSkin = { bg, bed, plant, tree, bug, chore, drop, icon } (те же аргументы);
// вещи огорода — подмена PPGardenItems.ITEMS[v].d (оригинал хранится, при выключенном виде — возвращается). Логику огорода не трогает.
// Рисунки — на PPPix с удвоенной детализацией: 1 пиксель огорода = 2×2 пикселя рисунка (как вещи комнат, часть Ж1); кэш по кадру.
(function () {
  const X = window.PPPix; if (!X) return;
  const INK = X.INK, SOFT = '#5A4560', html = document.documentElement;
  const kit = () => (window.PPGardenPlants && window.PPGardenPlants.kit) || null;
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const RP = {}, rp = c => RP[c] || (RP[c] = X.ramp(c));
  // ---------- кэш спрайтов: ключ → холст (сетка ×2) ----------
  const CACHE = new Map();
  function spr(key, w, h, fn, ol = true) {
    let c = CACHE.get(key); if (c) return c;
    if (CACHE.size > 1500) CACHE.clear();
    const g = X.grid(w, h); fn(g); if (ol) g.outline(INK, typeof ol === 'string' ? ol : SOFT);
    c = g.canvas(); CACHE.set(key, c); return c;
  }
  const blit = (ctx, c, x, y) => { ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x, y, c.width / 2, c.height / 2); };
  const hp = (ctx, x, y, c, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, w / 2, h / 2); }; // полпикселя огорода
  const spark = (ctx, x, y, c = '#FFFFFF') => { hp(ctx, x, y, c); hp(ctx, x - .5, y, c); hp(ctx, x + .5, y, c); hp(ctx, x, y - .5, c); hp(ctx, x, y + .5, c); }; // искорка-крестик
  // ---------- помощники на сетке ----------
  const ball = (g, cx, cy, rx, ry, c, L) => g.blob(cx, cy, rx, ry, (t, u, v, x, y) => g.tone(rp(c), t, x, y), L);
  // брусок: верх светлый, левый край — свет, правый и низ — тень
  function slab(g, x, y, w, h, c, L) { const r = rp(c); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g.put(x + i, y + j, j === 0 ? r.hi : j === h - 1 ? r.sh : i === 0 ? r.li : i === w - 1 ? r.sh : r.base, L); }
  // столбик (цилиндр стоя): тон по столбцам
  function post(g, x, y, w, h, c, L) { const r = rp(c); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) g.put(x + i, y + j, g.tone(r, w < 2 ? .6 : .9 - .7 * i / (w - 1), x + i, y + j), L); }
  // бревно (цилиндр лёжа): тон по строкам
  function log(g, x, y, w, h, c, L) { const r = rp(c); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g.put(x + i, y + j, g.tone(r, h < 2 ? .6 : .95 - .75 * j / (h - 1), x + i, y + j), L); }
  function specks(g, x, y, w, h, n, c, seed, only) { for (let i = 0; i < n; i++) { const q = fnv(seed + ':' + i), px = x + q % w, py = y + (q >>> 9) % h; if (!only || g.has(px, py)) g.put(px, py, c); } }
  // лист от основания к кончику: светлая сторона — сверху слева, жилка — тенью
  function leaf(g, x0, y0, x1, y1, wd, c, L) {
    const r = rp(c), dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, ls = (nx * -.6 + ny * -.8) > 0 ? 1 : -1, n = Math.ceil(len * 2);
    for (let s = 0; s <= n; s++) {
      const t = s / n, hw = wd * Math.sin(Math.PI * Math.min(1, .12 + t * .88));
      for (let o = -hw; o <= hw + .01; o += .5) {
        const side = o * ls, col = wd >= 1.4 && Math.abs(o) < .3 && t > .1 && t < .85 ? r.sh : side > hw * .45 ? r.li : side < -hw * .5 ? r.sh : r.base;
        g.put(x0 + dx * t + nx * o, y0 + dy * t + ny * o, col, L);
      }
    }
  }
  // снежные шапки на всём, что смотрит вверх (горизонтальные куски шире minRun)
  function snowCap(g, minRun = 3) {
    const top = [];
    for (const key of g.px.keys()) { const [x, y] = key.split(',').map(Number); if (!g.has(x, y - 1)) top.push([x, y]); }
    const set = new Set(top.map(([x, y]) => x + ',' + y));
    for (const [x, y] of top) {
      let a = x, b = x; while (set.has((a - 1) + ',' + y)) a--; while (set.has((b + 1) + ',' + y)) b++;
      if (b - a + 1 < minRun) continue;
      g.put(x, y - 1, '#FFFFFF'); g.put(x, y, (x + y) % 5 ? '#EEF3FA' : '#D6E0F0');
    }
  }
  const STAR = (g, x, y, c, c2) => { g.put(x, y, c2 || '#FFFFFF', 'nol'); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.put(x + dx, y + dy, c, 'nol'); };

  // ======================= растения (сетка 36×60, низ растения — строка 54, середина — столбец 18) =======================
  const M = 18, B = 54, PW = 36, PH = 60;
  const GR = '#5E9E3C', GR2 = '#7DBB4A', GRD = '#3F7A2E', STEM = '#4A8A34';
  const BUSHY = ['pumpkin', 'cabbage', 'lettuce', 'strawberry', 'goldpumpkin', 'starberry', 'mandrake'];
  function mound(g, w = 7) { for (let i = -w; i <= w; i++) { const hgt = Math.round(2.2 * Math.sqrt(1 - (i / (w + 1)) ** 2)); for (let j = 0; j < hgt; j++) g.put(M + i, B - j, j === hgt - 1 ? '#8A6446' : '#6B4A30'); } }
  function seedSpr(g) { mound(g, 6); ball(g, M + .5, B - 3, 2.2, 1.6, '#E8D39A'); g.put(M - 1, B - 4, '#FFF6D8'); }
  function sproutSpr(g, sw) { g.line(M, B, M, B - 6, STEM); leaf(g, M, B - 6, M - 5 + sw, B - 9, 1.6, GR2); leaf(g, M, B - 6, M + 5 + sw, B - 9, 1.6, GR2); g.put(M, B - 7, GRD); mound(g, 4); }
  function growSpr(g, p, kq, sw, t) {
    const tk = kit(), TALL = tk ? tk.TALL : ['sunflower', 'moonflower'];
    if (BUSHY.includes(p)) {
      const s = .6 + kq * .5;
      leaf(g, M, B - 1, M - 8 * s, B - 5 * s, 2.2 * s, GR); leaf(g, M, B - 1, M + 8 * s, B - 5 * s, 2.2 * s, GR);
      leaf(g, M, B - 1, M - 3 * s + sw, B - 10 * s, 2.2 * s, GR2); leaf(g, M, B - 1, M + 4 * s + sw, B - 9 * s, 2 * s, GR2);
      if ((p === 'pumpkin' || p === 'goldpumpkin') && kq > .6) ball(g, M + 1, B - 3, 3, 2.4, p === 'goldpumpkin' ? '#D8C060' : '#9BC24A');
      if (p === 'strawberry' && kq > .6) { ball(g, M - 4, B - 3, 1.5, 1.5, '#F2F0E0'); g.put(M - 4, B - 3, '#F2C531'); }
      if (p === 'cabbage') ball(g, M, B - 4, 3.5 * s, 3 * s, '#A8D88E');
      return;
    }
    const tall = TALL.includes(p) ? 12 : p === 'tulip' || p === 'bluerose' ? 8 : 5, hgt = Math.round(tall * (.5 + kq / 2)) * 2;
    g.line(M, B, M, B - hgt, STEM); g.line(M + 1, B, M + 1, B - hgt + 2, GRD);
    for (let y = 4, s = 1; y < hgt - 2; y += 5, s = -s) leaf(g, M, B - y, M + s * (5 + hgt / 8) + sw, B - y - 3, 1.6, y % 2 ? GR : GR2);
    const bud = p === 'tulip' ? '#E8445A' : p === 'sunflower' ? '#F6C531' : p === 'bluerose' ? '#4A7BD8' : p === 'moonflower' ? '#DDE6FA' : null;
    ball(g, M + sw / 2, B - hgt - 1, 2.2, 2.6, kq > .7 && bud ? X.mix(GR2, bud, .5) : GR2);
    if (p === 'carrot' || p === 'rainbowcarrot') { leaf(g, M, B - hgt + 3, M - 4 + sw, B - hgt - 1, 1, GR2); leaf(g, M, B - hgt + 3, M + 4 + sw, B - hgt - 2, 1, GR2); }
  }
  // выросшее: по растению
  const TULIPS = ['#E8445A', '#F6C531', '#B57BE0', '#FFFFFF', '#F29BBA'];
  function ripeSpr(g, p, sw, i, f) {
    const tops = (c1, c2, n = 3, hgt = 14) => { for (let j = 0; j < n; j++) { const a = (j - (n - 1) / 2) * 3.2; leaf(g, M, B - 5, M + a * 1.4 + sw, B - hgt + Math.abs(a) * .8, 1.7, j % 2 ? c1 : c2); } };
    const feathers = hgt => { for (let j = -2; j <= 2; j++) { const tx = M + j * 2.4 + sw, ty = B - hgt + Math.abs(j) * 2; g.line(M, B - 4, tx, ty, GRD); for (let s = 1; s < 4; s++) { const x = M + (tx - M) * s / 4, y = B - 4 + (ty - B + 4) * s / 4; g.put(x - 1, y, GR2); g.put(x + 1, y - 1, GR); } } };
    const stemUp = (hgt, lv) => { g.line(M, B, M, B - hgt, STEM); g.line(M + 1, B, M + 1, B - hgt + 3, GRD); (lv || []).forEach(([y, s, len]) => leaf(g, M, B - y, M + s * len + sw * .5, B - y - len * .55, 1.9, s > 0 ? GR : GR2)); };
    switch (p) {
      case 'radish': tops(GR, GR2, 3, 15); ball(g, M, B - 4, 4.2, 3.8, '#D8405E'); g.line(M, B - 1, M + 1, B + 2, '#F4E6D8'); g.put(M - 2, B - 6, '#FFB8C4'); g.put(M - 1, B - 6, '#F48AA0'); break;
      case 'rainbowcarrot': case 'carrot': {
        feathers(18);
        if (p === 'carrot') { ball(g, M, B - 3, 4, 3.2, '#EE8A2A'); g.put(M - 2, B - 4, '#FFD08A'); g.line(M - 2, B - 2, M + 1, B - 2, '#C86A1E'); }
        else { const C = ['#B57BE0', '#E8445A', '#F6C531', '#4CC38A']; for (let j = 0; j < 4; j++) for (let x = -4 + Math.abs(j - 1.5) * .5; x <= 4 - Math.abs(j - 1.5) * .5; x++) g.put(M + x, B - 6 + j + 1, x < -2 ? rp(C[j]).li : x > 2 ? rp(C[j]).sh : C[j]); g.put(M - 2, B - 5, '#FFFFFF'); }
        break;
      }
      case 'lettuce': {
        for (const [dx, dy, r, c] of [[-6, -3, 3.4, '#5FA83A'], [6, -3, 3.4, '#5FA83A'], [-3, -6, 3.6, '#7CC24A'], [3, -6, 3.6, '#7CC24A'], [0, -4, 4.4, '#8FD25A'], [0, -8, 3, '#B5E87A']]) ball(g, M + dx, B + dy, r, r * .85, c);
        for (const x of [-5, -1, 3]) g.line(M + x, B - 2, M + x + 1, B - 6, '#4F9A3A'); g.put(M - 1, B - 10, '#E0F6B0'); break;
      }
      case 'tulip': { const c = TULIPS[i % TULIPS.length]; stemUp(18, [[6, -1, 6], [10, 1, 5]]); const x = M + sw; ball(g, x, B - 22, 4, 4.4, c); for (const d of [-3, 0, 3]) { g.put(x + d, B - 27, c); g.put(x + d, B - 26, c); } g.line(x - 1, B - 24, x - 1, B - 20, rp(c).hi); g.line(x + 1, B - 26, x + 1, B - 20, rp(c).sh); break; }
      case 'strawberry': {
        for (const [dx, dy, c] of [[-6, -7, '#4F9A3A'], [6, -7, '#4F9A3A'], [0, -10, '#69B44E'], [-3, -8, '#5FAE48'], [3, -8, '#5FAE48']]) ball(g, M + dx, B + dy, 3.8, 3, c);
        for (const [dx, dy] of [[-5, -2], [5, -2], [0, -3]]) { ball(g, M + dx, B + dy, 2.8, 3, '#E0393E'); g.put(M + dx - 1, B + dy - 1, '#FF9A8A'); g.put(M + dx + 1, B + dy, '#F7D774'); g.put(M + dx - 1, B + dy + 1, '#F7D774'); g.put(M + dx, B + dy - 3, '#3F7A2E'); }
        ball(g, M + 7, B - 10, 1.6, 1.6, '#FFFFFF'); g.put(M + 7, B - 10, '#F2C531'); break;
      }
      case 'sunflower': case 'moonflower': {
        const moon = p === 'moonflower', hgt = moon ? 34 : 38; stemUp(hgt, [[10, -1, 7], [16, 1, 7], [24, -1, 6]]);
        const x = M + sw, y = B - hgt - 4, pet = moon ? '#EAF2FF' : '#F5C431', disc = moon ? '#B9CCF4' : '#7A4A1E';
        for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2; ball(g, x + Math.cos(an) * 5, y + Math.sin(an) * 5, 2.2, 2.2, pet); }
        ball(g, x, y, 3.8, 3.8, disc); if (!moon) { for (let j = 0; j < 7; j++) { const q = fnv('sf' + j); g.put(x - 2 + q % 5, y - 2 + (q >>> 5) % 5, (q >>> 3) % 2 ? '#9C6A34' : '#5A3214'); } } else g.put(x - 1, y - 1, '#F7F1D0');
        break;
      }
      case 'cabbage': { for (const d of [-1, 1]) leaf(g, M, B - 2, M + d * 11, B - 5, 3, '#6FAE5C'); ball(g, M, B - 6, 7, 5.8, '#9BD08A'); ball(g, M - 1, B - 7, 4, 3.4, '#C5E8B5'); g.line(M, B - 11, M, B - 2, '#7FBF6E'); g.line(M - 4, B - 5, M - 1, B - 8, '#7FBF6E'); g.line(M + 4, B - 5, M + 1, B - 8, '#7FBF6E'); break; }
      case 'pumpkin': case 'goldpumpkin': {
        const c = p === 'goldpumpkin' ? '#E9C14A' : '#E8771C'; leaf(g, M - 2, B - 2, M - 13, B - 5, 3, GRD); leaf(g, M + 2, B - 1, M + 13, B - 3, 2.6, GR);
        g.line(M + 8, B - 8, M + 11, B - 10, GR2); g.put(M + 12, B - 9, GR2);
        ball(g, M - 4, B - 5, 4.6, 5, c); ball(g, M + 4, B - 5, 4.6, 5, c); ball(g, M, B - 5.5, 5, 5.4, c);
        g.line(M - 2, B - 9, M - 2, B - 2, rp(c).sh); g.line(M + 2, B - 9, M + 2, B - 2, rp(c).sh); post(g, M - 1, B - 13, 2, 3, '#6B4A1E'); g.put(M - 4, B - 8, rp(c).hi); break;
      }
      case 'bluerose': {
        stemUp(22, [[7, -1, 6], [13, 1, 6]]); g.put(M - 1, B - 10, '#C8DCA0'); g.put(M + 2, B - 16, '#C8DCA0');
        const x = M + sw, y = B - 26; ball(g, x, y, 4.6, 4, '#4A7BD8'); ball(g, x, y - 1, 2.8, 2.2, '#7FB3E8'); g.put(x, y - 1, '#2E4FA0'); g.put(x + 1, y, '#2E4FA0'); g.put(x - 1, y + 1, '#2E4FA0'); g.put(x - 2, y - 2, '#D8ECFF'); break;
      }
      case 'starberry': {
        for (const [dx, dy] of [[-6, -6], [0, -9], [6, -6], [-3, -4], [4, -3]]) ball(g, M + dx, B + dy, 3.6, 2.8, dx % 2 ? '#3F6F5A' : '#4F8A6A');
        [[-5, -5], [4, -7], [0, -2]].forEach(([dx, dy], j) => { const on = (f + j) % 3; g.put(M + dx, B + dy, '#FFF2B0', 'nol'); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.put(M + dx + ax, B + dy + ay, on ? '#F7D774' : '#FFF2B0', 'nol'); if (!on) for (const [ax, ay] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) g.put(M + dx + ax, B + dy + ay, '#F7D774', 'nol'); });
        break;
      }
      case 'mandrake': {
        tops(GR, GR2, 4, 16);
        ball(g, M, B - 7, 5.6, 5.4, '#C9A27A'); g.line(M - 5, B - 6, M - 8, B - 3, '#B08A62'); g.line(M + 5, B - 6, M + 8, B - 3, '#B08A62');
        if (f) { g.line(M - 3, B - 8, M - 2, B - 8, '#2B1A51'); g.line(M + 2, B - 8, M + 3, B - 8, '#2B1A51'); } else { g.put(M - 2, B - 9, '#2B1A51'); g.put(M - 2, B - 8, '#2B1A51'); g.put(M + 2, B - 9, '#2B1A51'); g.put(M + 2, B - 8, '#2B1A51'); g.put(M - 2, B - 9, '#FFFFFF'); g.put(M + 2, B - 9, '#FFFFFF'); }
        g.line(M - 1, B - 5, M + 1, B - 5, '#7A4A3A'); g.put(M - 4, B - 6, '#E8A09A'); g.put(M + 4, B - 6, '#E8A09A'); break;
      }
      default: ball(g, M, B - 5, 5, 4, GR);
    }
    mound(g, 5);
  }
  function plant(ctx, p, k, cx, by, now, i, started) {
    cx = Math.round(cx);
    const sw = Math.sin(now / 900 + cx) > .6 ? 1 : 0;
    let key, fn;
    if (!started) { key = 'ps'; fn = seedSpr; }
    else if (k < .25) { key = 'pp' + sw; fn = g => sproutSpr(g, sw); }
    else if (k < 1) { const kq = Math.round(k * 6) / 6; key = `pg|${p}|${kq}|${sw}`; fn = g => growSpr(g, p, kq, sw); }
    else {
      const f = p === 'starberry' ? Math.floor(now / 350 + i) % 3 : p === 'mandrake' ? (Math.floor(now / 1800 + i) % 6 === 0 ? 1 : 0) : 0;
      key = `pr|${p}|${sw}|${p === 'tulip' ? i % 5 : 0}|${f}`; fn = g => ripeSpr(g, p, sw, i, f);
    }
    blit(ctx, spr(key, PW, PH, fn), cx - M / 2, by - B / 2);
    // поверх: мерцание (волшебное, золотое), свечение лунного цветка ночью, блик «готово»
    const tk = kit();
    if (started && k >= .25 && k < 1 && tk && tk.TIER_OF[p] === 'magic' && Math.floor(now / 300 + i) % 9 === 0) spark(ctx, cx + 2.5, by - 6, '#E6D8FF');
    if (k >= 1 && started) {
      if (p === 'moonflower' && tk && tk.night()) { ctx.globalAlpha = .22; ctx.fillStyle = '#E6F0FF'; ctx.fillRect(cx - 5, by - 24, 10, 9); ctx.globalAlpha = 1; }
      if (p === 'goldpumpkin' && Math.floor(now / 250 + i) % 5 === 0) spark(ctx, cx + 3, by - 6);
      if (Math.floor(now / 400 + i) % 7 === 0) spark(ctx, cx + 3.5, by - 10);
    }
  }

  // ======================= деревья (сетка 72×100, низ — строка 94, середина — 36) =======================
  const TM = 36, TB = 94, TW = 72, TH = 100;
  function treeSpr(g, p, s, season, ready, sapling) {
    const d = (kit() && kit().TREES[p]) || { leaf: ['#4F9A3A', '#69B44E'], fruit: '#E03A3A' }, snow = season === 'winter', BRK = d.trunk || '#7A5230';
    const grass = () => { for (let i = -6; i <= 6; i++) g.put(TM + i, TB, snow ? '#EEF3FA' : '#6B4A30'); };
    if (sapling) { // саженец с колышком и подвязкой
      post(g, TM + 4, TB - 14, 2, 14, '#B5895A'); g.line(TM, TB, TM, TB - 10, '#7A5230'); g.line(TM + 1, TB - 6, TM + 3, TB - 6, '#E8C25A');
      leaf(g, TM, TB - 10, TM - 5, TB - 13, 1.6, GR2); leaf(g, TM, TB - 9, TM + 4, TB - 12, 1.4, GR); grass(); return;
    }
    const Ht = Math.round((7 + 25 * s) * (d.tall || 1)) * 2, r = Math.max(2, Math.round(2 + 8 * s)) * 2, tw = s < .35 ? 2 : s < .7 ? 3 : 4;
    const top = TB - Ht, fruitAt = (n, fx) => { for (let j = 0; j < n; j++) fx(fnv(p + ':f' + j)); };
    const fruit = (x, y, big) => { if (p === 'rowan') { for (const [a, b] of [[0, 0], [1, 1], [-1, 1], [0, 2]]) ball(g, x + a, y + b, .9, .9, d.fruit); return; } ball(g, x, y, big ? 2.3 : 1.8, big ? 2.3 : 1.8, d.fruit); g.put(x - (big ? 1 : 0), y - (big ? 1 : 0), rp(d.fruit).hi); };
    if (d.cone) { // ель: ярусы с тенью справа, снег на ярусах
      post(g, TM - 1, TB - 6, 3, 6, '#6B4A2E'); const bot = TB - 5, rr = Math.round(r * 1.05), ledges = [], tiers = Math.max(2, Math.round(Ht / 12));
      for (let k = 0; k < tiers; k++) {
        const y0 = top + (bot - top) * k / tiers * .85, y1 = top + (bot - top) * (k + 1) / tiers, w0 = rr * (k * .55 + .3) / tiers, w1 = rr * (k + 1) / tiers; ledges.push([Math.round(y1), w1]);
        for (let y = Math.floor(y0); y <= y1; y++) { const hw = w0 + (w1 - w0) * (y - y0) / Math.max(1, y1 - y0); for (let x = -hw; x <= hw; x++) { const t = .95 - (x + hw) / (2 * hw + .01) * .7 - (y - y0) / Math.max(1, y1 - y0) * .2; g.put(TM + x, y, g.tone(rp(d.leaf[0]), t, TM + x, y)); } }
      }
      if (snow) ledges.forEach(([y1, w1], k) => { for (let x = -w1 + 1; x <= w1 - 1; x++) { g.put(TM + x, y1 - 1, '#FFFFFF'); if ((x + k) % 3) g.put(TM + x, y1 - 2, '#EEF3FA'); } });
      if (snow) { g.put(TM, top, '#FFFFFF'); g.put(TM, top + 1, '#FFFFFF'); }
      if (ready) fruitAt(6, h => { const y = top + 8 + h % Math.max(1, bot - top - 10), hw = Math.max(1, Math.round((y - top) / (bot - top) * rr) - 3); post(g, TM - hw + (h >>> 8) % (hw * 2), y, 2, 3, d.fruit); });
      grass(); return;
    }
    if (d.pine) { // сосна: высокий рыжий ствол, плоские шапки хвои
      const cy = top + Math.round(r * .6), rx = r, ry = Math.max(3, Math.round(r * .55));
      post(g, TM - tw / 2, cy, tw, TB - cy, d.trunk || '#A0582C');
      if (s > .5) { g.line(TM + 1, cy + ry + 6, TM + Math.round(r * .6), cy + ry + 3, '#A0582C'); ball(g, TM + Math.round(r * .7), cy + ry + 2, r * .45, 3, d.leaf[0]); }
      ball(g, TM - rx * .35, cy + 1, rx * .7, ry, d.leaf[0]); ball(g, TM + rx * .35, cy + 1, rx * .7, ry, d.leaf[0]); ball(g, TM, cy - ry * .4, rx * .6, ry * .9, d.leaf[1]);
      specks(g, TM - rx, cy - ry * 1.4, rx * 2, ry * 2.4, 30, rp(d.leaf[0]).dk, p + 'n', true);
      if (snow) for (let x = -rx + 2; x < rx - 2; x++) { const y = [...Array(30).keys()].map(j => cy - ry * 1.5 + j).find(yy => g.has(TM + x, yy)); if (y != null) { g.put(TM + x, y, '#FFFFFF'); g.put(TM + x, y + 1, '#EEF3FA'); } }
      if (ready) fruitAt(5, h => post(g, TM - rx + 3 + h % Math.max(1, rx * 2 - 6), cy - ry + 2 + (h >>> 8) % Math.max(1, ry * 2 - 3), 2, 3, d.fruit));
      grass(); return;
    }
    // лиственное: ствол с корнями, крона из нескольких шаров; зимой — голые ветки в снегу
    const rx = Math.round(r * (d.wide || 1)), ry = r, cy = top + ry;
    post(g, TM - Math.floor(tw / 2), cy - 2, tw, TB - cy + 2, BRK);
    if (s > .4) { g.put(TM - Math.floor(tw / 2) - 1, TB, BRK); g.put(TM + Math.ceil(tw / 2), TB, BRK); g.put(TM - Math.floor(tw / 2) - 2, TB, rp(BRK).sh); }
    if (d.trunk) for (let y = cy + 2; y < TB - 1; y += 4) { g.put(TM - 1 + (y % 3 ? 0 : 1), y, '#2B2B33'); if (tw > 2) g.put(TM + 1, y + 2, '#4A4A52'); } // берёза
    const branches = () => { const br = [[-.9, -.2], [-.6, -.8], [0, -1], [.6, -.75], [.95, -.25]]; br.forEach(([bx, by2]) => { if (s < .3 && Math.abs(bx) > .7) return; g.line(TM, cy + 2, TM + bx * rx * .85, cy + by2 * ry * .85, BRK); g.line(TM + bx * rx * .5, cy + by2 * ry * .5, TM + bx * rx * .5 + (bx < 0 ? -3 : 3), cy + by2 * ry * .5 - 3, BRK); }); };
    if (snow) {
      branches(); snowCap(g, 2);
      if (ready) fruitAt(3, h => fruit(TM - rx + 4 + h % Math.max(1, rx * 2 - 8), cy - 2 + (h >>> 8) % 5, false));
      for (let i = -5; i <= 5; i++) g.put(TM + i, TB, '#FFFFFF'); return;
    }
    const lf = season === 'autumn' && d.aut ? d.aut : d.leaf;
    if (s > .3) branches();
    const blobs = [[-.45, .15, .62], [.45, .15, .62], [0, -.25, .72], [-.2, -.55, .45], [.3, -.5, .42]];
    blobs.forEach(([bx, by2, br], j) => ball(g, TM + bx * rx, cy + by2 * ry, rx * br, ry * br * .95, j < 2 ? lf[0] : lf[1]));
    specks(g, TM - rx, cy - ry, rx * 2, ry * 2, Math.round(rx * ry / 4), rp(lf[0]).sh, p + 'l', true); // листва пятнышками
    specks(g, TM - rx, cy - ry, rx, ry, Math.round(rx * ry / 10), rp(lf[1]).hi, p + 'h', true);
    if (season === 'spring' && s > .5 && d.bloom) fruitAt(22, h => { const x = TM - rx + 2 + h % Math.max(1, rx * 2 - 4), y = cy - ry + 2 + (h >>> 8) % Math.max(1, ry * 2 - 4); if (g.has(x, y)) { g.put(x, y, d.bloom); g.put(x + 1, y, d.bloom); g.put(x, y + 1, d.bloom); g.put(x + 1, y + 1, rp(d.bloom).sh); g.put(x, y, '#FFFFFF'); } });
    if (ready) fruitAt(p === 'rowan' ? 5 : 7, h => { const x = TM - rx + 4 + h % Math.max(1, rx * 2 - 8), y = cy - ry + 4 + (h >>> 8) % Math.max(1, ry * 2 - 7); fruit(x, y, !!d.big); });
    grass();
  }
  function tree(ctx, p, k, cx, by, now, season, started, ready, mature) {
    cx = Math.round(cx); by = Math.round(by);
    const sapling = !started && !mature, s = mature ? 1 : Math.max(.08, Math.min(1, k)), sq = sapling ? 0 : Math.round(s * 12) / 12;
    blit(ctx, spr(`t|${p}|${sq}|${season}|${ready ? 1 : 0}|${sapling ? 1 : 0}`, TW, TH, g => treeSpr(g, p, sq, season, ready, sapling)), cx - TM / 2, by - TB / 2);
    if (sapling) return;
    const d = (kit() && kit().TREES[p]) || {}, r = Math.max(2, Math.round(2 + 8 * s)), Ht = Math.round((7 + 25 * s) * (d.tall || 1)), rx = Math.round(r * (d.wide || 1)), cy = by - Ht + r;
    if (season === 'autumn' && !d.cone && !d.pine && Math.floor(now / 700 + cx) % 5 === 0) { const lf = (d.aut || d.leaf || ['#E8771C'])[0]; hp(ctx, cx - rx + (now / 90 | 0) % (rx * 2), cy + r + ((now / 120 | 0) % Math.max(1, by - cy - r)), lf, 2, 1); }
    if (season === 'winter' && d.cone && Math.floor(now / 500) % 6 === 0) spark(ctx, cx + .25, by - Ht, '#F7D774');
    if (ready && Math.floor(now / 400 + cx) % 7 === 0) spark(ctx, cx + rx - 2, cy - r + 1);
  }

  // ======================= грядки =======================
  function bedSpr(g, f, w, h, wet, has, season) {
    const tk = kit(), spans = (ww, hh, y) => tk.bedSpans(f, ww, hh, y), ox = 4, oy = 6; // сетка ×2; клумба — с (ox, oy)
    const rect = !f || f === 'rect' || f === 'long' || f === 'square';
    const inB = (x, y) => { const yy = Math.floor(y / 2), xx = Math.floor(x / 2); return yy >= 0 && yy < h && spans(w, h, yy).some(([a, b]) => xx >= a && xx < b); };
    const soil = rp(wet ? '#5A3A26' : '#8E6A4A');
    // земля: борозды, комочки, у сухой — трещинки, у мокрой — блики воды
    for (let y = 0; y < h * 2; y++) for (let x = 0; x < w * 2; x++) if (inB(x, y)) {
      const fur = (y + 2) % 6, q = fnv(f + w + ':' + x + ',' + y) % 100;
      let c = fur === 0 ? soil.sh : fur === 1 || fur === 2 ? soil.li : soil.base; if (fur === 0 && q < 30) c = soil.base; if (q < 3) c = soil.dk; else if (q > 97 && fur) c = soil.hi;
      g.put(ox + x, oy + y, c);
    }
    if (has && !wet) for (let i = 0; i < Math.max(2, w / 6); i++) { const q = fnv('cr' + w + i), x = 3 + q % Math.max(1, w * 2 - 8), y = 2 + (q >>> 7) % Math.max(1, h * 2 - 4); if (inB(x, y) && inB(x + 3, y)) { g.put(ox + x, oy + y, soil.dk); g.put(ox + x + 1, oy + y + 1, soil.dk); g.put(ox + x + 2, oy + y + 1, soil.dk); g.put(ox + x + 3, oy + y, soil.dk); } }
    if (wet) for (let i = 0; i < w / 3; i++) { const q = fnv('wt' + w + i), x = 2 + q % Math.max(1, w * 2 - 4), y = 1 + (q >>> 7) % Math.max(1, h * 2 - 2); if (inB(x, y) && inB(x + 1, y)) { g.put(ox + x, oy + y, '#8FB8D8'); g.put(ox + x + 1, oy + y, '#6A8EB0'); } }
    if (rect) { // деревянный бортик: доски по периметру, спереди — широкая доска с волокнами и столбики по углам
      const wood = rp('#A8774A');
      for (let x = -2; x < w * 2 + 2; x++) { g.put(ox + x, oy - 2, wood.hi); g.put(ox + x, oy - 1, wood.base); }
      for (let y = -2; y < h * 2; y++) { g.put(ox - 2, oy + y, wood.li); g.put(ox - 1, oy + y, wood.base); g.put(ox + w * 2, oy + y, wood.base); g.put(ox + w * 2 + 1, oy + y, wood.sh); }
      for (let x = -2; x < w * 2 + 2; x++) for (let j = 0; j < 4; j++) g.put(ox + x, oy + h * 2 + j, j === 0 ? wood.li : j === 3 ? wood.dk : (fnv('wg' + x) % 7 === 0 && j === 2) ? wood.sh : wood.base);
      for (let x = 6; x < w * 2 - 4; x += 14) g.put(ox + x, oy + h * 2 + 2, wood.dk); // сучки
      for (const x of [-3, w * 2 + 1]) { post(g, ox + x, oy - 3, 2, h * 2 + 7, '#8A5A34'); g.put(ox + x, oy - 4, rp('#8A5A34').hi); }
    } else { // круглая/сердце: бортик из камушков
      const stone = ['#A8A0B0', '#9A90A6', '#B8B0C0'];
      for (let y = -2; y < h * 2 + 3; y++) for (let x = -2; x < w * 2 + 2; x++) {
        if (inB(x, y)) continue; let near = false; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, 1]]) if (inB(x + a, y + b)) near = true;
        if (!near) continue; const q = fnv('st' + Math.floor((x + 40) / 3) + ',' + Math.floor((y + 40) / 3)); const c = rp(stone[q % 3]);
        g.put(ox + x, oy + y, (x + 40) % 3 === 0 || (y + 40) % 3 === 0 ? c.sh : y < h ? c.li : c.base);
      }
    }
    if (season === 'winter') { // снег на бортике и на пустой земле
      snowCap(g, 2);
      if (!has) for (let i = 0; i < 6; i++) { const q = fnv('sn' + w + i), x = 3 + q % Math.max(1, w * 2 - 10), y = 2 + (q >>> 7) % Math.max(1, h * 2 - 5); if (inB(x, y) && inB(x + 6, y + 2)) { ball(g, ox + x + 3, oy + y + 1.5, 3.6, 1.8, '#F4F8FC'); } }
    }
  }
  function bed(ctx, r, b, season, sel) {
    const wet = !!(b && b.wet), has = !!b, rect = !r.f || r.f === 'rect' || r.f === 'long' || r.f === 'square';
    blit(ctx, spr(`b|${r.f}|${r.w}|${r.h}|${wet ? 1 : 0}|${has ? 1 : 0}|${season}`, r.w * 2 + 10, r.h * 2 + 14, g => bedSpr(g, r.f, r.w, r.h, wet, has, season)), r.x - 2, r.y - 3);
    const by2 = r.y + r.h + (rect ? 2 : 2.5);
    if (b) { // полоска роста: тёмная ложбинка, зелёная (поспело — золотая) заливка с бликом
      const w = r.w - 4, fill = Math.round(w * b.k * 2) / 2, c = rp(b.ready ? '#F2C531' : '#7CC85A');
      ctx.fillStyle = '#3A2416'; ctx.fillRect(r.x + 1.5, by2 - .5, w + 1, 2);
      if (fill > 0) { ctx.fillStyle = c.base; ctx.fillRect(r.x + 2, by2, fill, 1); ctx.fillStyle = c.hi; ctx.fillRect(r.x + 2, by2, fill, .5); }
    }
    if (sel) { // выбранная: уголки-скобки
      const x0 = r.x - 3, y0 = r.y - 4, x1 = r.x + r.w + 2, y1 = r.y + r.h + 3.5, L = 3;
      for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
        ctx.fillStyle = INK; ctx.fillRect(dx > 0 ? x - .5 : x - L, dy > 0 ? y - .5 : y - .5, L + 1, 1.5); ctx.fillRect(dx > 0 ? x - .5 : x - .5, dy > 0 ? y - .5 : y - L, 1.5, L + 1);
        ctx.fillStyle = '#F0A987'; ctx.fillRect(dx > 0 ? x : x - L + .5, y, L, .5); ctx.fillRect(x, dy > 0 ? y : y - L + .5, .5, L);
      }
    }
  }

  // ======================= жуки, кучи, капля =======================
  function bug(ctx, x, y, now, i) {
    const wig = Math.floor(now / 160 + i) % 2, red = i % 3 !== 2;
    blit(ctx, spr(`bug|${red ? 1 : 0}|${wig}`, 14, 12, g => {
      const c = red ? '#D83A3A' : '#3A9A72';
      g.line(3 + wig, 9, 4 + wig, 10, INK, 'nol'); g.line(7 - wig, 9, 8 - wig, 10, INK, 'nol'); g.line(10 + wig, 8, 11 + wig, 9, INK, 'nol');
      ball(g, 6.5, 6, 4.6, 3.8, c); ball(g, 11.2, 6.2, 2, 1.9, '#2B1A51');
      g.line(6, 2.5, 6, 9, rp(c).dk);
      if (red) { g.put(4, 5, INK); g.put(8, 7, INK); g.put(4, 8, INK); g.put(8, 4, INK); } else { g.put(4, 4, '#9AF0C8'); g.put(8, 4, '#C8A0F0'); }
      g.put(4, 4, red ? '#FFB0A0' : '#C8FFE0'); g.put(12, 5, '#FFFFFF');
      g.put(13, 4, INK, 'nol'); g.put(13, 8, INK, 'nol');
    }), x - 3.5, y - 4);
  }
  function chore(ctx, c, now) {
    const y = c.y + Math.round(Math.sin(now / 600 + c.i) * 1) / 2, snow = c.kind === 'snow';
    blit(ctx, spr(`ch|${snow ? 1 : 0}|${c.i % 3}`, 32, 18, g => {
      if (snow) { const sn = (cx, cy, rx, ry) => g.blob(cx, cy, rx, ry, (t, u, v, x, y) => t > .55 ? '#FFFFFF' : t > .3 ? (X.bayer(x, y) > .5 ? '#FFFFFF' : '#E6ECF8') : '#CCD6EC'); sn(16, 12, 13, 5); sn(13, 8, 8, 5); sn(20, 9, 6, 4); specks(g, 4, 6, 24, 10, 4, '#DCE4F4', 'sd' + c.i, true); return; }
      const C = ['#D2502A', '#E8771C', '#F2A93B', '#B5652A', '#C8A030'];
      ball(g, 16, 13, 13, 4.2, '#8A4A22');
      for (let j = 0; j < 22; j++) { const q = fnv('lp' + (c.i % 3) + j), a = q % 24 - 12, b = (q >>> 6) % 8; const yy = 13 - b + Math.abs(a) * .35; if (yy > 14) continue; leaf(g, 16 + a, yy, 16 + a + ((q >>> 3) % 2 ? 2.5 : -2.5), yy - 1.5, 1.1, C[(q >>> 9) % 5]); }
      g.line(22, 4, 23, 7, '#5A3A20');
    }, snow ? '#8A90B8' : SOFT), c.x - 8, y - 5.5);
  }
  function drop(ctx, x, y) {
    blit(ctx, spr('drop', 10, 12, g => { ball(g, 5, 7, 3.4, 3.4, '#5FB8F0'); g.put(5, 2, '#5FB8F0'); g.put(5, 3, '#5FB8F0'); g.put(4, 3, '#5FB8F0'); g.put(6, 3, '#5FB8F0'); g.put(4, 4, '#5FB8F0'); g.put(6, 4, '#5FB8F0'); g.put(4, 6, '#FFFFFF'); g.put(4, 7, '#DDF2FF'); }), x - 1.5, y - 1.5);
  }
  // иконка растения (лавка семян, рынок, корзинка, кулинарная книга) — выросшее, летом
  function icon(p) {
    const tk = kit(), isT = tk && tk.TIER_OF[p] === 'tree', c = document.createElement('canvas'), x = c.getContext('2d');
    const s = isT ? spr(`t|${p}|1|summer|1|0`, TW, TH, g => treeSpr(g, p, 1, 'summer', true, false)) : spr(`pr|${p}|0|0|0`, PW, PH, g => ripeSpr(g, p, 0, 0, 0));
    c.width = 96; c.height = 108; // показывается 24×27 (как старая), чётче на телефонах
    // по содержимому спрайта: крупно, целым масштабом, по центру и снизу
    const d = s.getContext('2d').getImageData(0, 0, s.width, s.height).data; let x0 = s.width, y0 = s.height, x1 = -1, y1 = -1;
    for (let j = 0; j < s.height; j++) for (let i = 0; i < s.width; i++) if (d[(j * s.width + i) * 4 + 3]) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); }
    if (x1 < 0) return c.toDataURL();
    const w = x1 - x0 + 1, h = y1 - y0 + 1, fit = Math.min((c.width - 2) / w, (c.height - 2) / h), k = fit >= 2 ? Math.floor(fit) : fit;
    x.imageSmoothingEnabled = false; x.drawImage(s, x0, y0, w, h, Math.round((c.width - w * k) / 2), Math.round(c.height - 1 - h * k), Math.round(w * k), Math.round(h * k));
    return c.toDataURL();
  }

  // ======================= фон: небо, дальний лес, деревья за забором, земля, тропинка, забор, домик =======================
  const SKY2 = { autumn: ['#EFA886', '#F6C89A', '#FBE3BC'], winter: ['#A9C2E2', '#C6D8EE', '#EAF0F8'], spring: ['#9CD2EE', '#C0E6F6', '#EAF7F0'], summer: ['#6CBCEB', '#94D3F4', '#D2EEF6'] };
  const NIGHT2 = ['#1E1440', '#2E1F5C', '#4A3486'];
  const GROUND2 = { autumn: '#8C8A3E', winter: '#EEF3FA', spring: '#7CC45A', summer: '#6DB548' };
  const CROWN = { autumn: ['#E8771C', '#D2502A', '#F2A93B'], spring: ['#F2A8C4', '#8ED26A', '#F8D2E2'], summer: ['#4F9A3A', '#3F8530', '#69B44E'] };
  function bg(season, night, wx) {
    const tk = kit(), W = tk ? tk.W : 240, H = tk ? tk.H : 150, K = tk ? tk.K : 4;
    const c = document.createElement('canvas'); c.width = W * K; c.height = H * K;
    const x = c.getContext('2d'); x.setTransform(K / 2, 0, 0, K / 2, 0, 0); x.imageSmoothingEnabled = false;
    const SW = W * 2, SH = H * 2, F = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, P = (a, b, col) => F(a, b, 1, 1, col);
    const rnd = (() => { let s = 7; return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff); })();
    const winter = season === 'winter', put = (cv, a, b) => x.drawImage(cv, a, b);
    // небо: три тона сверху вниз, переходы дизерингом
    const sk = night ? NIGHT2 : SKY2[season], gray = wx === 'rain' || wx === 'snow' || wx === 'fog';
    const skc = sk.map(v => gray ? X.mix(v, '#B8B4C8', .35) : v);
    for (let y = 0; y < 92; y++) { const t = y / 91 * 2, i = Math.min(1, Math.floor(t)), f = t - i; for (let a = 0; a < SW; a++) P(a, y, f + (X.bayer(a, y) - .5) * .5 > .5 ? skc[i + 1] : skc[i]); }
    if (night) { for (let i = 0; i < 40; i++) { const q = fnv('st' + i), a = q % SW, b = (q >>> 9) % 70; if (i % 7 === 0) { P(a, b, '#FFF6DA'); P(a - 1, b, '#B8A8E8'); P(a + 1, b, '#B8A8E8'); P(a, b - 1, '#B8A8E8'); P(a, b + 1, '#B8A8E8'); } else P(a, b, i % 3 ? '#E8E0FF' : '#F0A987'); } }
    // солнце или луна
    if (night) put(spr('moon', 26, 26, g => { ball(g, 13, 13, 10, 10, '#F7F1D0'); for (let yy = 0; yy < 26; yy++) for (let xx = 0; xx < 26; xx++) if ((xx - 18) ** 2 + (yy - 9) ** 2 < 70) g.del(xx, yy); g.put(9, 12, '#D8CFA0'); g.put(10, 12, '#D8CFA0'); g.put(8, 17, '#D8CFA0'); }, '#8A80B0'), SW - 74, 8);
    else if (season === 'summer' || wx === 'sun' || wx === 'frost' || season === 'spring' || season === 'autumn') {
      const sx = SW - 60, sy = 24; for (let yy = -20; yy <= 20; yy++) for (let xx = -20; xx <= 20; xx++) { const d = Math.hypot(xx, yy); if (d > 12 && d < 20 && X.bayer(xx + 40, yy + 40) > (d - 12) / 8 + .35) P(sx + xx, sy + yy, X.mix(skc[0], '#FFF1B0', .55)); }
      put(spr('sun', 26, 26, g => { ball(g, 13, 13, 11, 11, '#FFD96A'); ball(g, 10, 10, 5, 5, '#FFF0A8'); }, '#E8A040'), sx - 13, sy - 13);
    }
    // облака
    if (!night && wx !== 'sun') for (const [cx, cy, s] of [[44, 20, 1], [190, 12, .8], [262, 30, 1.1], [360, 18, .7]]) {
      const cc = gray ? '#DCD6E8' : '#FFFFFF';
      put(spr(`cl|${s}|${cc}`, 70, 30, g => { ball(g, 20, 20, 14 * s, 7 * s, cc); ball(g, 34, 14, 14 * s, 10 * s, cc); ball(g, 50, 20, 13 * s, 7 * s, cc); for (let xx = 4; xx < 66; xx++) for (let yy = 22; yy < 30; yy++) if (g.has(xx, yy) && yy > 24) g.put(xx, yy, X.mix(cc, '#B8A8D8', .45)); }, X.mix(cc, '#8A7AB0', .6)), cx - 35, cy - 15);
    }
    // дальний лес-холмы (глубина), дизеринг к небу
    const hill = night ? '#3A2A68' : winter ? '#B8C8E0' : season === 'autumn' ? '#C89A6A' : '#7AAE8A';
    for (let a = 0; a < SW; a++) { const top = 52 + Math.round(Math.sin(a / 23) * 4 + Math.sin(a / 9 + 1) * 2 + (fnv('h' + (a >> 2)) % 3)); for (let y = top; y < 92; y++) P(a, y, y === top ? X.mix(hill, skc[2], .3) : X.bayer(a, y) > .85 ? X.mix(hill, '#4A2E63', .15) : hill); }
    // деревья за забором
    const tc = CROWN[season];
    for (const [tx, s] of [[40, 1], [70, .8], [118, 1.1], [150, .9], [178, 1], [206, .85], [232, 1.05]]) {
      const w = 22 * s, h = 18 * s, top = 44 - h - 4, ev = fnv('ev' + tx) % 3 === 0; // каждое третье — ёлка (зимой тоже зелёная)
      put(spr(`bt|${tx}|${season}|${night ? 1 : 0}`, 70, 70, g => {
        const cx = 35, by = 66, tt = 58 - h; // центр кроны (как у старого рисунка)
        if (ev) { post(g, cx - 1, by - 8, 3, 8, '#6B4A2E'); for (let k = 0; k < 4; k++) { const y0 = by - 8 - (3 - k) * 10 - 12, hw = 6 + k * 4 * s; for (let y = 0; y < 14; y++) { const ww = hw * (y / 14) + 2; for (let xx = -ww; xx <= ww; xx++) g.put(cx + xx, y0 + y, g.tone(rp(night ? '#2A4A48' : '#2F6B45'), .9 - (xx + ww) / (2 * ww) * .7, cx + xx, y0 + y)); } if (winter) for (let xx = -hw; xx <= hw; xx++) { g.put(cx + xx, y0 + 13, '#FFFFFF'); } } return; }
        post(g, cx - 2, tt, 4, by - tt, '#6B4A2E');
        if (winter) { for (const [bx, b2] of [[-1, -.6], [-.6, -1], [.2, -1.1], [.8, -.7], [1, -.2]]) g.line(cx, tt + 6, cx + bx * w * .9, tt + b2 * h * .9, '#6B4A2E'); snowCap(g, 2); return; }
        const r = w * 1.15; ball(g, cx - w * .55, tt + 2, r * .6, h * .72, tc[1]); ball(g, cx + w * .55, tt + 2, r * .6, h * .72, tc[1]); ball(g, cx, tt - h * .4, r * .72, h * .85, tc[0]); ball(g, cx - w * .25, tt - h * .75, r * .38, h * .45, tc[2]);
        specks(g, 0, 0, 70, 70, 50, rp(tc[0]).sh, 'bt' + tx, true);
      }), tx * 2 - 35, 92 - 66 - 4);
    }
    // земля: тон, крапинки, травинки, по сезону — листья, цветы, снег с искрами
    const gr = rp(GROUND2[season]);
    F(0, 92, SW, SH - 92, gr.base);
    for (let i = 0; i < 2600; i++) { const a = rnd() * SW | 0, b = 92 + (rnd() * (SH - 92) | 0), q = rnd(); P(a, b, q < .45 ? gr.li : q < .9 ? gr.sh : gr.hi); }
    for (let i = 0; i < (winter ? 0 : 14); i++) { const q = fnv('gp' + i), px0 = q % SW, py0 = 104 + (q >>> 9) % (SH - 110), rr = 10 + q % 14, col = i % 2 ? gr.li : gr.sh; for (let yy = -rr / 2; yy < rr / 2; yy++) for (let a = -rr; a < rr; a++) if ((a / rr) ** 2 + (yy / (rr / 2)) ** 2 < 1 && X.bayer(px0 + a, py0 + yy) > .55 + ((a / rr) ** 2 + (yy / (rr / 2)) ** 2) * .4) P(px0 + a, py0 + yy, col); } // пятна светлее/темнее
    if (!winter) for (let i = 0; i < 180; i++) { const a = rnd() * SW | 0, b = 96 + (rnd() * (SH - 98) | 0); P(a, b, gr.dk); P(a - 1, b - 1, gr.sh); P(a + 1, b - 1, gr.li); P(a, b - 2, gr.hi); } // травинки «V»
    else for (let i = 0; i < 90; i++) { const a = rnd() * SW | 0, b = 96 + (rnd() * (SH - 98) | 0); P(a, b, i % 3 ? '#C9D6EE' : '#FFFFFF'); if (i % 9 === 0) { P(a - 1, b, '#FFFFFF'); P(a + 1, b, '#FFFFFF'); P(a, b - 1, '#FFFFFF'); P(a, b + 1, '#FFFFFF'); } }
    if (season === 'autumn') for (let i = 0; i < 90; i++) { const a = rnd() * SW | 0, b = 100 + (rnd() * (SH - 104) | 0), col = ['#E8771C', '#D2502A', '#F2A93B', '#B5652A'][i % 4]; F(a, b, 3, 1, col); P(a + 1, b - 1, col); P(a + 2, b + 1, rp(col).sh); }
    if (season === 'spring' || season === 'summer') for (let i = 0; i < (season === 'spring' ? 60 : 30); i++) { const a = rnd() * SW | 0, b = 100 + (rnd() * (SH - 104) | 0), col = ['#FFFFFF', '#F6E36A', '#F29BBA', '#B9A0F0'][i % 4]; P(a, b - 1, col); P(a - 1, b, col); P(a + 1, b, col); P(a, b + 1, col); P(a, b, '#F2C531'); }
    // тропинка от двери вдоль забора и вниз — по ней ходит птичка
    const path = winter ? ['#E8EDF6', '#E2E8F2', '#EEF3FA'] : ['#B8956A', '#A38058', '#CDAA7E'];
    for (let y = 112; y < 122; y++) for (let a = 40; a < SW; a++) { if ((y === 112 || y === 121) && fnv('pe' + a) % 3) continue; P(a, y, path[(X.bayer(a, y) * 3 | 0)]); }
    for (let y = 112; y < SH; y++) for (let a = 60; a < 72; a++) { if ((a === 60 || a === 71) && fnv('pv' + y) % 3) continue; P(a, y, path[(X.bayer(a, y) * 3 | 0)]); }
    if (!winter) for (let i = 0; i < 26; i++) { const q = fnv('ps' + i), a = i < 14 ? 76 + q % (SW - 80) : 61 + q % 9, b = i < 14 ? 113 + (q >>> 8) % 7 : 124 + (q >>> 8) % (SH - 128); put(spr('pst' + (q % 3), 8, 6, g => ball(g, 4, 3, 2.6 + q % 3 * .4, 1.8, '#A8A0B0'), '#6A5A70'), a - 4, b - 3); }
    // тень от забора
    for (let y = 92; y < 97; y++) for (let a = 0; a < SW; a++) if (X.bayer(a, y) > (y - 92) / 5) P(a, y, X.mix(gr.base, '#4A2E63', .22));
    // забор: штакетник со светом слева, заострённые верхушки, перекладины с гвоздиками, снежные шапки
    const fc = winter ? '#B89A78' : '#D9B98E', fence = spr(`fence|${season}`, 18, 34, g => {
      for (let y = 4; y < 30; y++) for (let a = 2; a < 12; a++) g.put(a, y, g.tone(rp(fc), .95 - (a - 2) / 9 * .7, a, y));
      for (let a = 3; a < 11; a++) for (let y = 4 - Math.min(a - 2, 11 - a) * .6; y < 4; y++) g.put(a, Math.round(y), g.tone(rp(fc), .9 - (a - 2) / 9 * .6, a, y));
      g.put(5, 10, rp(fc).sh); g.put(8, 20, rp(fc).sh); g.put(6, 24, rp(fc).sh);
      if (winter) snowCap(g, 2);
    });
    const CX = { put: (a, b, col) => P(a, b, col), tone: X.grid(1, 1).tone }; for (const ry of [74, 86]) log(CX, 0, ry, SW, 4, '#9C7650');
    for (let a = 4; a < SW; a += 14) { put(fence, a - 2, 62); P(a + 5, 75, '#5A4050'); P(a + 5, 87, '#5A4050'); }
    if (winter) for (let a = 0; a < SW; a += 3) { P(a, 73, '#FFFFFF'); P(a + 1, 85, '#FFFFFF'); }
    // домик: бревенчатая стена, крыша черепицей, окно (ночью — тёплый свет), дверь с фонарём
    put(spr(`house|${season}|${night ? 1 : 0}`, 78, 124, g => {
      const ox = 2, oy = 6; // сетка = (x + ox, y + oy) в полупикселях огорода
      for (let j = 0; j < 9; j++) log(g, ox, oy + 24 + j * 10, 58, 10, j % 2 ? '#C98A5E' : '#BD7E54');
      for (let j = 0; j < 9; j++) { const q = fnv('kn' + j); g.put(ox + 4 + q % 40, oy + 28 + j * 10, '#8A5436'); g.put(ox + 5 + q % 40, oy + 28 + j * 10, '#8A5436'); }
      post(g, ox + 56, oy + 20, 5, 92, '#8A5634'); // угловой столб
      // крыша
      for (let j = 0; j < 8; j++) { const y = oy + 8 + j * 2.4; for (let a = 0; a < 66 - j * .5; a++) g.put(ox + a, Math.round(y), (a + j * 3) % 7 === 0 ? '#5E2E3C' : g.tone(rp('#8E4C58'), .85 - j / 10, ox + a, y)); for (let a = 0; a < 66 - j * .5; a++) g.put(ox + a, Math.round(y) + 1, g.tone(rp('#8E4C58'), .7 - j / 14, ox + a, y + 1)); }
      log(g, ox, oy + 26, 68, 3, '#5E3A2E'); // карниз
      post(g, ox + 40, oy, 8, 10, '#A8603E'); g.rect(ox + 39, oy - 1, 10, 2, '#6E3A2A'); // труба
      if (winter) snowCap(g, 2);
      // окно
      slab(g, ox + 10, oy + 34, 28, 24, '#5B3A26');
      const glass = night ? '#F7D774' : '#BFE3F2';
      for (let yy = 0; yy < 18; yy++) for (let a = 0; a < 22; a++) g.put(ox + 13 + a, oy + 37 + yy, night ? (X.bayer(a, yy) > .7 ? '#FFE9A0' : glass) : ((a + yy) % 11 < 2 ? '#E8F6FC' : yy < 6 ? '#D4EEF8' : glass));
      g.rect(ox + 23, oy + 37, 2, 18, '#5B3A26'); g.rect(ox + 13, oy + 45, 22, 2, '#5B3A26');
      if (night) { g.rect(ox + 13, oy + 37, 4, 18, '#C8483A'); g.rect(ox + 31, oy + 37, 4, 18, '#C8483A'); }
      // ящик с цветами под окном
      slab(g, ox + 8, oy + 58, 32, 5, '#8A5634');
      if (!winter) for (let a = 0; a < 7; a++) { const col = season === 'autumn' ? ['#E8771C', '#B57BE0', '#F2A93B'][a % 3] : ['#E8445A', '#F6C531', '#F29BBA', '#FFFFFF'][a % 4]; g.put(ox + 11 + a * 4, oy + 56, GR); g.put(ox + 11 + a * 4, oy + 55, col); g.put(ox + 12 + a * 4, oy + 55, col); g.put(ox + 11 + a * 4, oy + 54, rp(col).hi); g.put(ox + 12 + a * 4, oy + 57, GR2); }
      else for (let a = 0; a < 30; a++) g.put(ox + 9 + a, oy + 57, a % 4 ? '#FFFFFF' : '#2F6B45');
      // дверь: доски, петли, ручка, зимой — венок
      slab(g, ox + 36, oy + 68, 22, 42, '#5B3A26');
      for (let a = 0; a < 18; a++) for (let yy = 0; yy < 38; yy++) g.put(ox + 38 + a, oy + 70 + yy, a % 6 === 5 ? '#6E4226' : g.tone(rp('#9C6640'), .8 - a / 30, ox + 38 + a, yy));
      for (const yy of [76, 100]) { g.rect(ox + 38, oy + yy, 8, 2, '#3A3346'); g.put(ox + 45, oy + yy - 1, '#3A3346'); }
      ball(g, ox + 53, oy + 91, 1.6, 1.6, '#F2C531');
      if (winter) { for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; ball(g, ox + 47 + Math.cos(an) * 4.5, oy + 82 + Math.sin(an) * 4.5, 1.6, 1.6, '#2F6B45'); } g.put(ox + 47, oy + 87, '#D2302A'); g.put(ox + 46, oy + 88, '#D2302A'); g.put(ox + 48, oy + 88, '#D2302A'); }
      slab(g, ox + 32, oy + 110, 30, 4, '#9A8F9E'); // ступенька
    }), -2, -6);
    // фонарь у двери (ночью горит), уют по сезону
    if (night) { x.globalAlpha = .22; F(50, 52, 24, 22, '#F7D774'); x.globalAlpha = 1; }
    put(spr(`lan|${night ? 1 : 0}`, 12, 18, g => { g.line(6, 0, 6, 3, '#3A3346'); slab(g, 2, 3, 8, 2, '#3A3346'); g.rect(3, 5, 6, 7, night ? '#FFE27A' : '#F2E2B0'); g.put(4, 6, '#FFFFFF'); g.rect(5, 5, 2, 7, '#3A3346'); slab(g, 2, 12, 8, 2, '#3A3346'); }), 58, 56);
    if (season === 'autumn') for (const [a, b, s] of [[8, 112, 1], [22, 114, .8]]) put(spr('pk' + s, 20, 16, g => { const c = '#E8771C'; ball(g, 7, 9, 4.5 * s, 5 * s, c); ball(g, 13, 9, 4.5 * s, 5 * s, c); ball(g, 10, 9, 5 * s, 5.5 * s, c); post(g, 9, 2, 2, 3, '#6B4A1E'); g.put(8, 7, rp(c).hi); }), a, b - 16);
    if (winter) put(spr('sm', 22, 32, g => { ball(g, 11, 24, 8, 6.5, '#F4F8FC'); ball(g, 11, 13, 6, 5.5, '#F8FBFF'); g.put(9, 11, INK); g.put(13, 11, INK); g.line(11, 13, 14, 14, '#F08A24'); g.rect(5, 17, 12, 2, '#D2502A'); g.rect(13, 19, 2, 4, '#D2502A'); slab(g, 6, 3, 10, 5, '#2B2B33'); g.rect(4, 8, 14, 1, '#2B2B33'); g.line(4, 20, 0, 16, '#6B4A2E'); g.line(18, 20, 21, 16, '#6B4A2E'); }), 8, 84);
    if (season === 'spring' || season === 'summer') put(spr('wc0', 22, 14, g => { post(g, 4, 4, 11, 9, '#5FA8D8'); g.line(15, 9, 20, 4, '#5FA8D8'); g.rect(19, 3, 3, 2, '#4A90C0'); g.line(5, 4, 7, 1, '#4A90C0'); g.line(7, 1, 12, 1, '#4A90C0'); g.line(12, 1, 14, 4, '#4A90C0'); }), 8, 102);
    if (wx === 'fog') { x.globalAlpha = .25; F(0, 40, SW, 80, '#FFFFFF'); x.globalAlpha = 1; }
    return c;
  }

  // ======================= вещи для огорода (garden-items.js): те же размеры, рисунок ×2 =======================
  function sub(g, ox, oy) {
    return { put: (a, b, c, l) => g.put(a + ox, b + oy, c, l), has: (a, b) => g.has(a + ox, b + oy), get: (a, b) => g.get(a + ox, b + oy), del: (a, b) => g.del(a + ox, b + oy), tone: g.tone, px: g.px,
      rect: (a, b, w, h, c, l) => g.rect(a + ox, b + oy, w, h, c, l), line: (a, b, c2, d, c, l) => g.line(a + ox, b + oy, c2 + ox, d + oy, c, l),
      blob: (cx, cy, rx, ry, col, l, li) => g.blob(cx + ox, cy + oy, rx, ry, (t, u, v, a, b) => col(t, u, v, a - ox, b - oy), l, li) };
  }
  const tw = (t, ms, n) => Math.floor(t / ms) % n;
  const WOOD = '#A0673C', IRON = '#3A3346', RED = '#C8483A', GOLD = '#E9C14A', GLASS = '#BFE3F2', STONE = '#ADA4B4';
  // каждая вещь: k(t, o) — ключ кадра, d(g, k, o) — рисунок в полупикселях от левого верха, top(ctx, x, y, t, o) — живое поверх
  const ART = {
    wcan: { d(g) { post(g, 4, 5, 12, 11, '#4F9A6A'); g.rect(4, 5, 12, 1, '#8FD0A8'); g.line(16, 11, 20, 5, '#4F9A6A'); g.line(16, 12, 20, 6, '#3E7A54'); slab(g, 19, 3, 3, 3, '#3E7A54'); g.line(5, 5, 6, 1, '#3E7A54'); g.line(6, 1, 13, 1, '#3E7A54'); g.line(13, 1, 15, 5, '#3E7A54'); g.put(6, 7, '#CFF0DC'); g.put(6, 8, '#CFF0DC'); } },
    scarecrow: { k: t => tw(t, 2400, 3) === 0 ? 1 : 0, d(g, k) {
      post(g, 12, 18, 4, 30, '#7A5634'); log(g, 0, 21, 28, 3, '#7A5634');
      slab(g, 5, 18, 18, 16, '#D2502A'); for (const y of [22, 28]) g.rect(5, y, 18, 1, '#F2A93B'); for (const a of [9, 17]) g.rect(a, 18, 1, 16, '#9C3A1E'); slab(g, 15, 29, 5, 4, '#4A7BD8');
      for (const [a, b] of [[0, 23], [1, 26], [26, 23], [25, 26], [7, 34], [10, 35], [17, 34], [20, 35]]) { g.put(a, b, '#F2D06A'); g.put(a + 1, b + 1, '#E0B848'); g.put(a, b + 2, '#F2D06A'); }
      ball(g, 14, 12, 6, 6, '#F2D9A0'); g.line(10, 10, 12, 12, INK); g.line(12, 10, 10, 12, INK); g.line(16, 10, 18, 12, INK); g.line(18, 10, 16, 12, INK); g.line(11, 15, 17, 15, '#B5652A'); g.put(13, 16, '#B5652A'); g.put(15, 16, '#B5652A');
      log(g, 2, 5, 24, 3, '#E8C25A'); slab(g, 8, 0, 12, 6, '#E8C25A'); g.rect(8, 3, 12, 2, '#C8483A');
      if (k) { ball(g, 25, 16, 3, 2.4, '#2B1A51'); ball(g, 27, 13.5, 1.8, 1.8, '#2B1A51'); g.put(28, 13, '#FFFFFF'); g.put(29, 14, '#F2A93B'); g.put(30, 14, '#F2A93B'); }
    } },
    greenhouse: { d(g) {
      for (let y = 0; y < 14; y++) { const hw = 2 + y * 24 / 13; for (let a = -hw; a <= hw; a++) g.put(26 + a, 1 + y, (a + y) % 9 < 2 ? '#E6F6FC' : GLASS); }
      for (let y = 14; y < 36; y++) for (let a = 2; a < 50; a++) g.put(a, y, (a - y) % 13 < 2 ? '#E6F6FC' : GLASS);
      for (let i = 0; i < 8; i++) { ball(g, 7 + i * 5.5, 31, 3, 4, i % 2 ? '#5FAE48' : '#4F9A3A'); if (i % 3 === 1) ball(g, 7 + i * 5.5, 29, 1.3, 1.3, '#E03A3A'); }
      const fr = '#F4F8FC'; g.line(26, 0, 0, 14, fr); g.line(26, 0, 52, 14, fr); g.rect(0, 14, 52, 2, fr); g.rect(0, 34, 52, 2, fr); for (let i = 0; i < 6; i++) g.rect(1 + i * 10, 14, 2, 22, fr); g.line(26, 0, 26, 14, fr);
      slab(g, 21, 20, 10, 16, '#D8ECF6'); g.put(29, 28, GOLD);
    } },
    barrow: { d(g) {
      g.line(0, 9, 8, 11, '#7A5634'); g.line(0, 10, 8, 12, '#5A3E26'); for (let y = 0; y < 9; y++) for (let a = 4 + y; a < 27 - y * .5; a++) g.put(a, 4 + y, g.tone(rp(RED), .9 - y / 10 - (a - 4) / 60, a, y));
      ball(g, 10, 3, 4, 3.4, '#E8771C'); post(g, 9, -1, 2, 2, '#6B4A1E'); leaf(g, 16, 4, 22, 0, 1.6, GR2); g.put(19, 3, '#F2C531');
      post(g, 11, 13, 2, 7, '#5A3E26'); ball(g, 23, 15.5, 4, 4, IRON); g.put(23, 15, '#9A8F9E'); g.put(22, 14, '#5E5570');
    } },
    gnome: { d(g) {
      for (let y = 0; y < 9; y++) { const hw = y * .6; for (let a = -hw; a <= hw + .5; a++) g.put(7 + a, y, g.tone(rp('#D2302A'), .9 - (a + hw) / (2 * hw + 1) * .6, 7 + a, y)); } g.rect(2, 8, 11, 2, '#B82820');
      ball(g, 7, 12, 3.2, 2.6, '#F2C9A0'); g.put(5, 11, INK); g.put(9, 11, INK); ball(g, 7, 13, 1.3, 1.1, '#E88A7A');
      ball(g, 7, 16.5, 4.4, 3.6, '#F8F4EE'); slab(g, 2, 17, 11, 5, '#3F6FC9'); g.rect(2, 19, 11, 1, '#5A3E26'); g.put(7, 19, GOLD); ball(g, 7, 16, 3.2, 2.4, '#FFFFFF');
      slab(g, 2, 22, 4, 4, '#5A3E26'); slab(g, 8, 22, 4, 4, '#5A3E26');
    } },
    birdbath: { k: (t, o) => o.season === 'winter' ? 1 : 0, d(g, k) {
      ball(g, 13, 5, 13, 3.5, STONE); for (let a = 3; a < 23; a++) for (let y = 3; y < 7; y++) if (((a - 13) / 10) ** 2 + ((y - 4.6) / 1.9) ** 2 < 1) g.put(a, y, k ? ((a + y) % 5 ? '#D8ECF6' : '#FFFFFF') : y < 4 ? '#9CD6F4' : '#5FA8E0');
      post(g, 10, 9, 6, 11, STONE); slab(g, 6, 20, 14, 4, '#9A8F9E');
    }, top(ctx, x, y, t, o) { if (o.season !== 'winter') hp(ctx, x + 2.5 + tw(t, 500, 8), y + 2, '#E8F6FF', 2, 1); } },
    beehive: { d(g) {
      slab(g, 0, 0, 22, 4, '#9C7650'); slab(g, 1, 4, 20, 6, '#F2C14E'); slab(g, 1, 10, 20, 6, '#E8B23A'); g.rect(1, 9, 20, 1, '#C8902A'); slab(g, 7, 14, 8, 2, '#5A3E26');
      post(g, 3, 17, 2, 9, '#7A5634'); post(g, 17, 17, 2, 9, '#7A5634'); g.put(4, 6, '#FFE8A0'); g.put(5, 6, '#FFE8A0');
    }, top(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const a = t / 300 + i * 2.1, bx = x + 5.5 + Math.round(Math.cos(a) * 10) / 2, by = y + 4 + Math.round(Math.sin(a * 1.3) * 8) / 2; hp(ctx, bx, by, '#F7D774', 2, 1); hp(ctx, bx + .5, by, INK); hp(ctx, bx + .25, by - .5, '#FFFFFF'); } } },
    lamp: { k: (t, o) => o.night ? 1 : 0, d(g, k) {
      post(g, 6, 14, 2, 20, IRON); slab(g, 2, 33, 10, 3, IRON); g.line(7, 0, 7, 2, IRON); for (let y = 2; y < 5; y++) g.rect(7 - (y - 1) * 2, y, (y - 1) * 4 + 1, 1, IRON);
      slab(g, 2, 5, 10, 8, IRON); g.rect(3, 6, 8, 6, k ? '#FFE27A' : '#F2E2B0'); g.rect(6, 6, 2, 6, IRON); g.put(4, 7, '#FFFFFF'); slab(g, 1, 12, 12, 2, IRON);
    }, top(ctx, x, y, t, o) { if (o.night) { ctx.globalAlpha = .22; ctx.fillStyle = '#F7D774'; ctx.fillRect(x - 3, y - 1, 13, 10); ctx.globalAlpha = 1; } } },
    sign: { d(g) {
      post(g, 12, 12, 4, 14, '#7A5634'); slab(g, 0, 0, 28, 13, '#D9B98E'); g.rect(1, 6, 26, 1, '#B8956A'); g.put(2, 2, '#8A6446'); g.put(25, 2, '#8A6446'); g.put(2, 10, '#8A6446'); g.put(25, 10, '#8A6446');
      for (let y = 0; y < 5; y++) g.rect(6 - y * .4, 4 + y, Math.max(1, 4 - y * .8), 1, '#F08A24'); leaf(g, 6, 4, 4, 1, 1, GR2); leaf(g, 7, 4, 9, 1, 1, GR);
      g.rect(13, 3, 10, 1, '#7A5634'); g.rect(13, 6, 8, 1, '#7A5634'); g.rect(13, 9, 10, 1, '#7A5634');
    } },
    bench: { d(g) {
      log(g, 2, 0, 36, 3, WOOD); log(g, 2, 5, 36, 3, WOOD); log(g, 0, 10, 40, 4, '#B5784A'); g.rect(0, 14, 40, 1, '#7A4A2A');
      for (const a of [4, 34]) { post(g, a, 2, 2, 18, IRON); g.put(a - 1, 19, IRON); g.put(a + 2, 19, IRON); g.put(a + 2, 8, IRON); g.put(a - 1, 8, IRON); }
    } },
    pinwheel: { k: t => tw(t, 180, 2), d(g, k) {
      post(g, 8, 8, 2, 22, '#7A5634'); const C = ['#E5484D', '#F6C531', '#4A7BD8', '#4CC38A'];
      if (k) { for (const [c, pts] of [[0, [[9, 8], [9, 0], [13, 4]]], [1, [[9, 8], [17, 8], [13, 12]]], [2, [[9, 8], [9, 16], [5, 12]]], [3, [[9, 8], [1, 8], [5, 4]]]]) tri(g, pts, C[c]); }
      else { for (const [c, pts] of [[0, [[9, 8], [3, 2], [9, 2]]], [1, [[9, 8], [15, 2], [15, 8]]], [2, [[9, 8], [15, 14], [9, 14]]], [3, [[9, 8], [3, 14], [3, 8]]]]) tri(g, pts, C[c]); }
      ball(g, 9, 8, 1.3, 1.3, '#FFFFFF');
    } },
    flamingo: { d(g) {
      g.line(8, 17, 8, 30, '#E27AA0'); g.line(10, 17, 12, 23, '#E27AA0'); g.line(12, 23, 9, 24, '#E27AA0');
      ball(g, 8, 13, 6.5, 3.8, '#F29BBA'); leaf(g, 5, 12, 12, 14, 1.6, '#E27AA0'); g.line(12, 11, 13, 7, '#F29BBA'); g.line(13, 7, 12, 4, '#F29BBA'); g.line(13, 11, 14, 7, '#E27AA0');
      ball(g, 13.5, 2.5, 2.4, 2.2, '#F29BBA'); g.put(14, 2, INK); g.rect(15, 3, 2, 1, '#F4E6D8'); g.put(17, 4, INK);
    } },
    pond: { k: (t, o) => o.season === 'winter' ? 'w' : tw(t, 2000, 4) ? 0 : 1, d(g, k) {
      ball(g, 24, 8, 24, 7.5, STONE); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; ball(g, 24 + Math.cos(an) * 21, 8 + Math.sin(an) * 6, 2.4, 1.6, i % 2 ? '#9A90A6' : '#B8B0C0'); }
      for (let a = 4; a < 44; a++) for (let y = 3; y < 14; y++) if (((a - 24) / 19) ** 2 + ((y - 8) / 5) ** 2 < 1) g.put(a, y, k === 'w' ? ((a * 3 + y) % 17 === 0 ? '#FFFFFF' : y < 7 ? '#E2F0F8' : '#CFE6F4') : y < 6 ? '#6FB0E0' : (X.bayer(a, y) > .8 ? '#3E86BE' : '#4E9AD0'));
      if (k === 'w') { g.line(12, 6, 18, 9, '#FFFFFF'); g.line(28, 10, 34, 8, '#FFFFFF'); return; }
      ball(g, 32, 7, 5, 2.4, '#5FAE48'); g.put(32, 7, '#3F8530'); g.put(33, 7, '#3F8530'); ball(g, 14, 10, 3.4, 1.6, '#5FAE48'); ball(g, 14, 9, 1.4, 1.2, '#F29BBA'); g.put(14, 8, '#FFFFFF');
      ball(g, 31, 5, 2.6, 2, '#6FBF4A'); g.put(30, 4, k ? '#6FBF4A' : INK); g.put(32, 4, k ? '#6FBF4A' : INK); g.put(29, 3, '#8FD06A'); g.put(33, 3, '#8FD06A');
    }, top(ctx, x, y, t, o) { if (o.season !== 'winter') hp(ctx, x + 6 + tw(t, 600, 10), y + 4.5, '#9CD6F4', 3, 1); } },
    sled: { d(g) {
      g.rect(0, 12, 24, 2, '#5A3E26'); g.line(24, 13, 27, 10, '#5A3E26'); g.line(27, 10, 26, 8, '#5A3E26'); for (const a of [4, 12, 20]) post(g, a, 8, 2, 4, '#5A3E26');
      log(g, 1, 4, 23, 4, RED); g.rect(2, 4, 21, 1, '#F08A74'); for (const a of [7, 13, 19]) g.rect(a, 4, 1, 4, '#9C3A2E'); g.line(24, 4, 27, 1, GOLD); g.put(27, 2, GOLD);
    } },
    woodpile: { d(g) {
      slab(g, 0, 0, 36, 4, '#7A5634'); post(g, 2, 4, 2, 18, '#5A3E26'); post(g, 32, 4, 2, 18, '#5A3E26');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const a = 7 + c * 6.5 + (r % 2) * 2, b = 7.5 + r * 5.5; ball(g, a, b, 3, 2.8, '#B5784A'); g.put(a, b, '#E8C49A'); g.put(a - 1, b, '#D8A878'); g.put(a + 1, b + 1, '#8A5634'); }
    } },
    feeder: { k: t => tw(t, 1300, 4), d(g, k) {
      post(g, 10, 16, 2, 20, '#7A5634'); for (let y = 0; y < 5; y++) g.rect(11 - y * 2.2, y, y * 4.4 + 1, 1, y ? RED : '#9C3A2E'); slab(g, 0, 4, 22, 3, RED);
      post(g, 2, 7, 2, 9, '#7A5634'); post(g, 18, 7, 2, 9, '#7A5634'); slab(g, 0, 16, 22, 2, '#9C7650'); for (let a = 4; a < 18; a += 2) g.put(a, 15, a % 4 ? '#E8C25A' : '#C89A3A');
      if (k < 3) { const bx = k === 2 ? 11 : 6, by = k === 1 ? 12 : 11; ball(g, bx, by, 2.6, 2, '#F2D040'); ball(g, bx + 3, by - 1.5, 1.6, 1.6, '#2B3A6A'); g.put(bx + 3, by - 1, '#FFFFFF'); g.put(bx - 2, by, '#4A7BD8'); g.put(bx - 3, by, '#4A7BD8'); g.put(bx + 5, by - 1, '#3A3346'); }
    } },
    snowman: { k: (t, o) => o.season === 'spring' || o.season === 'summer' ? 1 : 0, nosnow: 1, d(g, k) {
      if (k) { ball(g, 11, 33, 11, 2.6, '#9CD6F4'); g.put(6, 32, '#DDF2FF'); slab(g, 3, 26, 9, 5, '#2B2B33'); g.rect(1, 30, 13, 1, '#2B2B33'); g.line(15, 31, 19, 31, '#F08A24'); g.rect(6, 34, 6, 1, '#4A7BD8'); return; }
      ball(g, 11, 28.5, 10, 7, '#F4F8FC'); ball(g, 11, 18.5, 7, 5.5, '#F8FBFF'); ball(g, 11, 10, 5.5, 4.6, '#FFFFFF');
      g.put(9, 9, INK); g.put(13, 9, INK); g.line(11, 11, 15, 12, '#F08A24'); g.put(10, 13, INK); g.put(12, 13, INK); g.put(11, 18, INK); g.put(11, 22, INK);
      g.rect(5, 14, 12, 2, '#4A7BD8'); g.rect(14, 16, 2, 5, '#4A7BD8'); g.line(4, 18, 0, 14, '#6B4A2E'); g.line(18, 18, 21, 14, '#6B4A2E'); g.put(1, 13, '#6B4A2E');
      slab(g, 6, 0, 10, 5, '#2B2B33'); g.rect(6, 4, 10, 1, RED); g.rect(4, 6, 14, 1, '#2B2B33');
    } },
    barrel: { k: (t, o) => o.season === 'winter' ? 1 : 0, d(g, k) {
      for (let y = 1; y < 22; y++) { const bul = Math.round(Math.sin(y / 21 * Math.PI) * 1.5); for (let a = 1 - bul; a < 17 + bul; a++) g.put(a, y, (a + 1) % 5 === 0 ? '#7A4A2A' : g.tone(rp('#9C6640'), .9 - (a + bul) / (17 + bul * 2) * .7, a, y)); }
      for (const y of [4, 17]) g.rect(0, y, 18, 2, IRON); for (let a = 2; a < 16; a++) g.put(a, 1, k ? '#D8ECF6' : a % 5 ? '#4E9AD0' : '#9CD6F4'); g.put(2, 0, '#7A4A2A'); g.put(15, 0, '#7A4A2A');
    }, top(ctx, x, y, t, o) { if (o.season !== 'winter') hp(ctx, x + 2 + tw(t, 700, 5), y + .5, '#DDF2FF'); } },
    well: { k: t => tw(t, 1400, 2), d(g, k) {
      for (let y = 24; y < 40; y++) for (let a = 2; a < 30; a++) { const br = ((y - 24) % 5 === 4) || ((a + (Math.floor((y - 24) / 5) % 2) * 4) % 8 === 0); g.put(a, y, br ? '#7E746C' : g.tone(rp('#A8A0A8'), .9 - (a - 2) / 28 * .7, a, y)); }
      slab(g, 0, 22, 32, 3, '#B8B0A8'); post(g, 4, 6, 2, 17, '#7A5634'); post(g, 26, 6, 2, 17, '#7A5634');
      for (let y = 0; y < 8; y++) for (let a = -y * 2 - 2; a <= y * 2 + 2; a++) g.put(16 + a, y, g.tone(rp('#8E4C58'), .9 - y / 10 - (a + y * 2) / 80, 16 + a, y)); g.rect(0, 7, 32, 1, '#5E2E3C');
      log(g, 6, 11, 20, 2, '#5A3E26'); g.rect(26, 10, 2, 5, '#5A3E26'); g.line(16, 13, 16, 17 + k * 2, '#C9A050'); slab(g, 13, 18 + k * 2, 6, 4, '#6B7A88'); g.rect(13, 18 + k * 2, 6, 1, '#9AA8B8');
    } },
    swing: { k: t => Math.round(Math.sin(t / 600) * 2), d(g, k) {
      log(g, 0, 0, 36, 4, '#8A5634'); post(g, 2, 4, 3, 32, '#7A5634'); post(g, 31, 4, 3, 32, '#7A5634'); g.line(2, 35, 0, 36, '#7A5634'); g.line(34, 35, 36, 36, '#7A5634');
      for (const rx of [10, 24]) g.line(rx, 4, rx + k * 2, 26, '#C9A050');
      slab(g, 8 + k * 2, 26, 20, 4, RED); g.rect(9 + k * 2, 26, 18, 1, '#F08A74');
    } },
    hedgehog: { k: (t, o) => o.season === 'winter' ? 'w' : tw(t, 2000, 3) ? 1 : 0, d(g, k) {
      ball(g, 12, 10, 11.5, 7, '#B5652A'); specks(g, 0, 2, 24, 14, 26, '#E8771C', 'hh', true); specks(g, 0, 2, 24, 14, 14, '#D2502A', 'hh2', true); specks(g, 0, 2, 24, 14, 10, '#F2A93B', 'hh3', true);
      for (let a = 7; a < 17; a++) for (let y = 9; y < 16; y++) if (((a - 12) / 5) ** 2 + ((y - 15) / 6) ** 2 < 1) g.put(a, y, '#3A2416');
      if (k === 1) { ball(g, 12, 13, 3.2, 2.4, '#8A6A50'); g.put(10, 12, INK); g.put(14, 13, INK); g.put(15, 13, INK); g.put(11, 11, '#5A4030'); }
    }, top(ctx, x, y, t, o) { if (o.season === 'winter') { const z = tw(t, 700, 3); hp(ctx, x + 9 + z, y - 1 - z, '#FFFFFF', 2, 2); hp(ctx, x + 10.5 + z, y - 2.5 - z, '#FFFFFF'); } } },
    mailbox: { k: t => tw(t, 3000, 2), d(g, k) {
      post(g, 6, 12, 2, 16, '#7A5634'); for (let a = 0; a < 14; a++) for (let y = 0; y < 12; y++) { const top = Math.sqrt(Math.max(0, 1 - ((a - 7) / 7) ** 2)) * 3; if (y >= 3 - top) g.put(a, y, g.tone(rp(RED), .95 - y / 14 - a / 30, a, y)); }
      g.rect(2, 6, 8, 1, '#7A2A22'); g.put(12, 7, GOLD);
      if (k) { g.rect(14, 0, 1, 8, IRON); slab(g, 15, 0, 3, 3, '#F6C531'); } else { g.rect(14, 6, 4, 1, IRON); g.rect(17, 5, 1, 3, '#F6C531'); }
    } },
    bootpot: { k: (t, o) => o.season === 'winter' ? 1 : 0, d(g, k) {
      if (!k) { for (const [a, c] of [[3, '#F29BBA'], [7, '#F6C531'], [11, '#E5484D']]) { g.line(a + 1, 8, a + 1, 3, STEM); ball(g, a + 1, 2.5, 2, 2, c); g.put(a + 1, 2, '#FFFFFF'); } leaf(g, 5, 8, 2, 5, 1.2, GR2); leaf(g, 10, 8, 13, 5, 1.2, GR); }
      slab(g, 2, 8, 9, 11, '#6B4A2E'); slab(g, 2, 14, 14, 5, '#6B4A2E'); g.rect(2, 19, 14, 1, '#3A2416'); g.rect(3, 9, 7, 1, '#C9A050'); g.put(5, 12, '#C9A050'); g.put(7, 12, '#C9A050');
    } },
    goldcan: { d(g) {
      post(g, 4, 6, 13, 13, GOLD); g.rect(4, 6, 13, 1, '#FFF2B0'); g.rect(4, 12, 13, 2, '#C9A040'); ball(g, 10, 13, 1.6, 1.6, '#E8445A'); g.put(9, 12, '#FFFFFF');
      g.line(17, 13, 22, 6, GOLD); g.line(17, 14, 22, 7, '#C9A040'); slab(g, 21, 4, 3, 4, '#C9A040'); g.line(5, 6, 6, 2, '#C9A040'); g.line(6, 2, 14, 2, '#C9A040'); g.line(14, 2, 16, 6, '#C9A040'); g.put(6, 8, '#FFFFFF');
    }, top(ctx, x, y, t) { const s = tw(t, 350, 6); if (s < 3) spark(ctx, x + [1, 10, 6][s], y + [1, 0, 2][s]); } },
    orangery: { k: (t, o) => o.night ? 1 : 0, d(g, k) {
      const gl = k ? '#E8E0B8' : GLASS;
      for (let y = 0; y < 16; y++) { const hw = Math.sqrt(1 - ((16 - y) / 16) ** 2) * 28; for (let a = -hw; a <= hw; a++) g.put(32 + a, y + 2, (a + y) % 10 < 2 ? '#F2FAFE' : gl); }
      for (let y = 18; y < 52; y++) for (let a = 4; a < 60; a++) g.put(a, y, (a - y) % 14 < 2 ? '#F2FAFE' : gl);
      ball(g, 17, 36, 8, 7, '#4F9A3A'); ball(g, 15, 33, 5, 4, '#69B44E'); for (const [a, b] of [[13, 35], [19, 32], [21, 38], [15, 39]]) { ball(g, a, b, 1.6, 1.6, '#F2A93B'); g.put(a - 1, b - 1, '#FFE0A0'); } post(g, 16, 42, 3, 8, '#8A5634');
      ball(g, 45, 42, 7, 5, '#5FAE48'); for (const [a, b, c] of [[42, 39, '#E8445A'], [48, 40, '#F6C531'], [45, 37, '#FFFFFF']]) ball(g, a, b, 1.6, 1.6, c);
      slab(g, 28, 36, 8, 16, '#8A5634'); g.rect(29, 37, 6, 14, '#B5784A'); g.put(33, 44, GOLD);
      const fr = GOLD; for (let y = 0; y < 16; y++) { const hw = Math.round(Math.sqrt(1 - ((16 - y) / 16) ** 2) * 28); g.put(32 - hw, y + 2, fr); g.put(32 + hw, y + 2, fr); }
      g.rect(4, 18, 56, 2, fr); g.rect(4, 50, 56, 2, fr); for (let i = 0; i < 7; i++) g.rect(4 + i * 9, 18, 2, 34, fr); g.line(32, 2, 32, 18, fr); g.line(32, 2, 16, 18, fr); g.line(32, 2, 48, 18, fr);
      ball(g, 32, 1, 2, 2, fr);
    }, top(ctx, x, y, t, o) { if (o.night) { ctx.globalAlpha = .18; ctx.fillStyle = '#F7D774'; ctx.fillRect(x + 2, y + 8, 28, 18); ctx.globalAlpha = 1; } const s = tw(t, 300, 8); if (s < 4) spark(ctx, x + [5, 26, 12, 20][s], y + [10, 12, 4, 22][s]); } },
  };
  function tri(g, pts, c) { // треугольник с заливкой (лопасти вертушки)
    const [a, b, d] = pts, r = rp(c), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const sgn = (p, q, s) => (p[0] - s[0]) * (q[1] - s[1]) - (q[0] - s[0]) * (p[1] - s[1]);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) for (let x = Math.min(...xs); x <= Math.max(...xs); x++) {
      const p = [x + .5, y + .5], d1 = sgn(p, a, b), d2 = sgn(p, b, d), d3 = sgn(p, d, a);
      if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) g.put(x, y, x + y < a[0] + a[1] ? r.li : r.base);
    }
  }
  // рисунок вещи с той же сигнатурой, что у ITEMS[v].d: (ctx, x, y, t, o)
  function itemDraw(v, w, h) {
    const A = ART[v];
    const d = function (ctx, x, y, t, o) {
      o = o || {}; t = t || 0; const k = A.k ? A.k(t, o) : 0, win = o.season === 'winter' && !A.nosnow;
      blit(ctx, spr(`i|${v}|${k}|${win ? 1 : 0}`, w * 2 + 4, h * 2 + 4, g => { A.d(sub(g, 2, 2), k, o); if (win) snowCap(g, 3); }), x - 1, y - 1);
      if (A.top) A.top(ctx, x, y, t, o);
    };
    d._brew = 1; return d;
  }
  const ITEM_ORIG = new Map();
  function applyItems() {
    const GI = window.PPGardenItems; if (!GI) return;
    const on = html.classList.contains('brw-skin');
    Object.entries(GI.ITEMS).forEach(([v, it]) => {
      if (!ART[v]) return;
      if (!ITEM_ORIG.has(v)) ITEM_ORIG.set(v, { d: it.d, snow: it.snow });
      const o = ITEM_ORIG.get(v);
      if (on) { it.d = itemDraw(v, it.w, it.h); it.snow = undefined; } else { it.d = o.d; if (o.snow === undefined) delete it.snow; else it.snow = o.snow; }
    });
  }
  window.PPGardenSkin = { bg, bed, plant, tree, bug, chore, drop, icon, ART, applyItems, orig: v => ITEM_ORIG.has(v) ? ITEM_ORIG.get(v).d : null };
  const go = () => { applyItems(); if (window.PPSkin && window.PPSkin.ready) window.PPSkin.ready.then(applyItems); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
