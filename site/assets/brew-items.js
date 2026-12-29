// Вещи комнат в новом стиле кабинета зельевара (docs/brew.md, часть Ж1): мебель (FURN) и украшения (DECO) room.js на PPPix.
// Видят только те, кому виден кабинет зельевара (room.js PPRoomSkinApply: html.brw-skin / PPSkin.ready); остальным — старые рисунки.
// Два слоя:
//  1) ВСЕ вещи — «перерисовка» оригинала: рисунок room.js снимается ×4, сводится в пиксели ×2 (полупиксели) и красится заново —
//     у каждого цветного куска свой объём (свет сверху слева, тёплый свет, сливовая тень, дизеринг PPPix.bayer), селективный контур INK.
//     Анимации, варианты цветов (i), перекраски и ctx (has, lid) — как у оригинала: снимок обновляется, когда оригинал меняется.
//  2) ART — вещи, нарисованные заново на PPPix (уютнее, больше деталей); размеры и «верх» (top) — прежние.
// Регистрация по договору: window.PPRoomSkinParts.push({ furn, deco }) + PPRoomSkinApply(); порядок загрузки с room.js — любой.
(function () {
  const X = window.PPPix; if (!X) return;
  const INK = X.INK, SOFT = '#5A4560';
  const K = () => window.PPRoom && window.PPRoom.skinKit;
  const rampC = new Map(); const RMP = c => { let r = rampC.get(c); if (!r) rampC.set(c, r = X.ramp(c)); return r; };
  const hex2 = v => v.toString(16).padStart(2, '0');
  const tone = (r, t, x, y) => { const s = t + (X.bayer(x, y) - .5) * .07; return s > .92 ? r.hi : s > .7 ? r.li : s > .42 ? r.base : s > .22 ? r.sh : r.dk; }; // как grid.tone

  // ================= 1) перерисовка оригинала =================
  const PAD = 2; // запас вокруг вещи (рисунки вылезают за край на ±1)
  function snap(orig, w, h, t, i, ctx) {
    const W = (w + PAD * 2) * 4, H = (h + PAD * 2) * 4;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; g.setTransform(4, 0, 0, 4, 0, 0);
    orig((x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(PAD + x, PAD + y, ww, hh); }, t, i, ctx || { has: () => false });
    return g.getImageData(0, 0, W, H);
  }
  function hashOf(d) { let a = 2166136261; for (let k = 0; k < d.length; k += 3) { a ^= d[k]; a = Math.imul(a, 16777619); } return a >>> 0; }
  // ×4 → ×2: в каждом квадрате 2×2 — самый частый непрозрачный цвет
  function restyle(img) {
    const W = img.width >> 1, H = img.height >> 1, s = img.data, N = W * H;
    const col = new Array(N).fill(null), alpha = new Uint8Array(N), key = new Int32Array(N).fill(-1);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const cnt = new Map(); let best = null, bn = 0, op = 0;
      for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
        const o = ((y * 2 + j) * img.width + x * 2 + k) * 4; if (s[o + 3] < 20) continue; op++;
        const kk = (s[o] << 24 | s[o + 1] << 16 | s[o + 2] << 8 | s[o + 3]) >>> 0; const n = (cnt.get(kk) || 0) + 1; cnt.set(kk, n); if (n > bn) { bn = n; best = o; }
      }
      if (op < 2) continue;
      const n = y * W + x; alpha[n] = s[best + 3]; key[n] = (s[best] << 16 | s[best + 1] << 8 | s[best + 2]);
      col[n] = '#' + hex2(s[best]) + hex2(s[best + 1]) + hex2(s[best + 2]);
    }
    const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
    const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? -1 : key[y * W + x];
    const luma = k => ((k >> 16 & 255) * 3 + (k >> 8 & 255) * 6 + (k & 255)) / 10;
    const run = (x, y, dx, dy) => { const k0 = at(x, y); let n = 0; while (n < 14 && at(x + dx * (n + 1), y + dy * (n + 1)) === k0) n++; return n; };
    // тёмные тонкие линии (свой контур оригинала, ≤ 1 точки толщиной) — в INK; крупные тёмные куски (пианино, ворона) красим объёмом
    const dark = new Uint8Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = y * W + x; if (key[n] >= 0 && luma(key[n]) < 62 && Math.min(run(x, y, 0, -1) + run(x, y, 0, 1), run(x, y, -1, 0) + run(x, y, 1, 0)) < 2) dark[n] = 1; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const n = y * W + x; if (key[n] < 0) continue;
      let c = col[n];
      if (alpha[n] < 250) { g.globalAlpha = alpha[n] / 255; g.fillStyle = c; g.fillRect(x, y, 1, 1); g.globalAlpha = 1; continue; } // стекло, блики — как есть
      if (dark[n]) c = X.mix(c, INK, .45); // свои контуры оригинала — в общий цвет INK
      else {
        const du = run(x, y, 0, -1), dd = run(x, y, 0, 1), dl = run(x, y, -1, 0), dr = run(x, y, 1, 0);
        if (du + dd >= 2 || dl + dr >= 2) { // мелкие точки (глаза, пуговки) не трогаем
          const fy = (du + .5) / (du + dd + 1), fx = (dl + .5) / (dl + dr + 1);
          let tn = .6 - (fy - .5) * .42 - (fx - .5) * .16;
          if (du === 0 && at(x, y - 1) !== key[n] && !(at(x, y - 1) >= 0 && dark[(y - 1) * W + x] === 0 && luma(at(x, y - 1)) > luma(key[n]))) tn += .3; // свет по верхней кромке
          if (dl === 0 && du + dd > 2) tn += .1;
          if (dd === 0 && du > 1) tn -= .2; // тень снизу
          if (dr === 0 && dl > 2) tn -= .08;
          c = tone(RMP(c), tn, x, y);
        }
      }
      g.fillStyle = c; g.fillRect(x, y, 1, 1);
    }
    // селективный контур: снаружи вещи, если у края нет своего тёмного контура; сверху и слева — мягче
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (key[y * W + x] >= 0) continue;
      let c = null;
      for (const [dx, dy, cc] of [[0, 1, SOFT], [1, 0, SOFT], [0, -1, INK], [-1, 0, INK]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const m = yy * W + xx; if (key[m] >= 0 && !dark[m] && alpha[m] >= 250) { c = c === INK ? INK : cc; } }
      if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); }
    }
    return out;
  }
  function auto(orig, w, h) {
    const cache = new Map();
    const f = (p, t, i, ctx) => {
      if (!p.img) return orig(p, t, i, ctx);
      const ck = (i || 0) + '|' + ((ctx && ctx.lid) || 0); let e = cache.get(ck);
      const b = Math.floor((t || 0) / 90);
      if (!e || (e.b !== b && (e.same < 40 || b - e.b > 11))) { // оригинал не меняется — проверяем реже (раз в ~1 с)
        const img = snap(orig, w, h, t || 0, i, ctx), hs = hashOf(img.data);
        if (!e || e.hs !== hs) { e = { hs, cv: restyle(img), b, same: 0 }; cache.set(ck, e); } else { e.b = b; e.same++; }
      }
      p.img(e.cv, -PAD, -PAD, w + PAD * 2, h + PAD * 2);
    };
    f._skin = true; f._auto = true; f._orig = orig; return f;
  }

  // ================= 2) нарисовано заново =================
  // art(w, h, draw, {frames, ms}) — рисунок в сетке PPPix ×2 (полупиксели): draw(g, i, f, k) — g уже сдвинута на PAD, k = skinKit.
  // Кэш: вариант × кадр. Кадры — f = floor(t / ms) % frames.
  function art(w, h, draw, o = {}) {
    const cache = new Map();
    const f = (p, t, i, ctx) => {
      const fr = o.frames ? Math.floor((t || 0) / (o.ms || 200)) % o.frames : 0, lid = ctx && ctx.lid ? Math.round(ctx.lid * 4) : 0;
      const ck = (i || 0) + '|' + fr + '|' + lid; let cv = cache.get(ck);
      if (!cv) {
        const G = X.grid((w + PAD * 2) * 2, (h + PAD * 2) * 2), o2 = PAD * 2;
        const g = Object.assign({}, G, {
          put: (x, y, c, l) => G.put(x + o2, y + o2, c, l), get: (x, y) => G.get(x + o2, y + o2), has: (x, y) => G.has(x + o2, y + o2), del: (x, y) => G.del(x + o2, y + o2),
        });
        g.rect = (x, y, rw, rh, c, l) => { for (let j = 0; j < rh; j++) for (let k = 0; k < rw; k++) g.put(x + k, y + j, c, l); };
        g.line = (x0, y0, x1, y1, c, l) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let k = 0; k <= n; k++) g.put(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, c, l); };
        g.blob = (cx, cy, rx, ry, col, l, light) => G.blob(cx + o2, cy + o2, rx, ry, (tt, u, v, x, y) => col(tt, u, v, x - o2, y - o2), l, light);
        g.tone = (r, tt, x, y) => G.tone(r, tt, x, y);
        g.outline = (c, s) => G.outline(c, s);
        draw(g, i || 0, fr, K() || {}, lid / 4);
        cv = G.canvas(); cache.set(ck, cv); if (cache.size > 120) cache.delete(cache.keys().next().value);
      }
      if (p.img) p.img(cv, -PAD, -PAD, w + PAD * 2, h + PAD * 2);
      else { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) { const o3 = (y * cv.width + x) * 4; if (d[o3 + 3] > 0) p(x / 2 - PAD, y / 2 - PAD, .5, .5, '#' + hex2(d[o3]) + hex2(d[o3 + 1]) + hex2(d[o3 + 2])); } }
    };
    f._skin = true; return f;
  }
  // ---- помощники рисования (координаты — полупиксели) ----
  // освещённый брусок: верх светлее, низ и правый край в тень, дизеринг на переходах
  function slab(g, x, y, w, h, base, o = {}) {
    const r = RMP(base);
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) {
      let tn = (o.flat ? .58 : .72 - j / Math.max(1, h - 1) * .34) - (k / Math.max(1, w - 1) - .5) * .1;
      if (j === 0 && !o.noTop) tn = .96; else if (j === 1 && !o.noTop && h > 4) tn += .14;
      if (k === 0 && h > 2) tn += .12; if (k === w - 1) tn -= .2; if (j === h - 1) tn -= .25;
      g.put(x + k, y + j, g.tone(r, tn, x + k, y + j), o.layer);
    }
  }
  // древесина: брусок + волокна
  function wood(g, x, y, w, h, base, o = {}) {
    slab(g, x, y, w, h, base, o); const r = RMP(base);
    for (let j = 2; j < h - 1; j += 3) for (let k = 1 + (j * 7) % 5; k < w - 2; k += 6 + (j % 4)) { g.put(x + k, y + j, r.sh); g.put(x + k + 1, y + j, r.sh); }
  }
  const ball = (g, cx, cy, rx, ry, base, l) => { const r = RMP(base); g.blob(cx, cy, rx, ry, (tt, u, v, x, y) => g.tone(r, tt, x, y), l); };
  const dot = (g, x, y, c) => g.put(x, y, c);
  const ART = { furn: {}, deco: {} };

  // ----- мебель -----
  // диван 48×22 (6 цветов SOFA_C), сиденье на высоте 10
  ART.furn.sofa = art(48, 22, (g, i, f, k) => {
    const [c] = (k.SOFA_C || [['#7F5FB8']])[i] || k.SOFA_C[0]; const r = RMP(c);
    // спинка — мягкая, со стёжкой-пуговками
    for (let x = 3; x < 93; x++) for (let y = 0; y < 24; y++) {
      const top = 2 - Math.round(Math.sin((x - 3) / 90 * Math.PI) * 2); if (y < top) continue;
      g.put(x, y, g.tone(r, .78 - y / 30 + (y === top ? .25 : 0) - (x > 88 ? .2 : 0), x, y));
    }
    for (const bx of [22, 46, 70]) for (let y = 4; y < 20; y++) g.put(bx, y, r.sh);
    for (const [bx, by] of [[12, 9], [34, 9], [58, 9], [80, 9], [22, 14], [46, 14], [70, 14]]) { g.put(bx, by, r.dk); g.put(bx - 1, by - 1, r.li); }
    // подушки сиденья
    for (const sx of [10, 48]) { for (let y = 20; y < 31; y++) for (let x = sx; x < sx + 38; x++) g.put(x, y, g.tone(r, y === 20 ? .95 : y < 23 ? .74 : .55 - (y - 23) / 22 - (x - sx > 35 ? .15 : 0), x, y)); g.rect(sx + 1, 30, 36, 1, r.sh); }
    g.rect(47, 21, 1, 10, r.dk);
    // подлокотники — валики
    for (const ax of [0, 82]) { for (let y = 10; y < 40; y++) for (let x = ax; x < ax + 14; x++) { const u = (x - ax - 7) / 7, tn = .72 - u * .35 - (y - 10) / 70 + (y < 13 ? .25 : 0); g.put(x, y, g.tone(r, tn, x, y)); } ball(g, ax + 7, 12, 7, 3.5, c); }
    // основание и ножки
    slab(g, 4, 31, 88, 8, RMP(c).sh, { flat: true });
    for (const lx of [8, 84]) { g.rect(lx, 39, 4, 5, '#6B4330'); g.rect(lx, 39, 1, 5, '#8C5B3F'); }
    // плед, закинутый на подлокотник, и маленькая подушка-сердце
    const pl = RMP('#E9C14A'); for (let y = 8; y < 30; y++) for (let x = 80; x < 88 + (y > 18 ? 4 : 0); x++) if ((x + y) % 7 !== 0) g.put(x, y, g.tone(pl, .7 - (y - 8) / 40 - (x > 85 ? .15 : 0), x, y)); else g.put(x, y, '#B8662E');
    for (let y = 29; y < 33; y++) for (let x = 82; x < 92; x += 2) g.put(x, y, pl.li);
    ball(g, 20, 16, 6, 5, i === 3 ? '#F4E6C8' : '#E9879A');
    g.outline(INK, SOFT);
  });
  // кресло 26×22 (перекраска RECOLOR.armchair: #4A9BA8)
  ART.furn.armchair = art(26, 22, (g, i, f, k) => {
    const c = k.rc ? k.rc('armchair', i, '#4A9BA8') : '#4A9BA8', r = RMP(c);
    for (let y = 0; y < 24; y++) for (let x = 6; x < 46; x++) { const top = Math.abs(x - 26) > 16 ? 2 : 0; if (y < top) continue; g.put(x, y, g.tone(r, .8 - y / 30 + (y === top ? .2 : 0) - (x > 42 ? .2 : 0), x, y)); }
    for (let y = 4; y < 20; y += 5) for (let x = 12; x < 42; x += 8) { g.put(x + (y % 2) * 4, y, r.dk); g.put(x + (y % 2) * 4 - 1, y - 1, r.li); }
    for (let y = 20; y < 31; y++) for (let x = 10; x < 42; x++) g.put(x, y, g.tone(r, y === 20 ? .95 : .62 - (y - 20) / 24, x, y));
    for (const ax of [0, 42]) { for (let y = 12; y < 40; y++) for (let x = ax; x < ax + 10; x++) g.put(x, y, g.tone(r, .7 - (x - ax - 5) / 12 - (y - 12) / 60 + (y < 14 ? .25 : 0), x, y)); ball(g, ax + 5, 13, 5, 2.5, c); }
    slab(g, 6, 31, 40, 7, r.sh, { flat: true });
    for (const lx of [8, 40]) { g.rect(lx, 38, 3, 6, '#6B4330'); g.rect(lx, 38, 1, 6, '#8C5B3F'); }
    // вязаная салфетка на спинке
    for (let x = 18; x < 34; x++) for (let y = 0; y < 4 + ((x % 4) < 2 ? 1 : 0); y++) g.put(x, y, (x + y) % 2 ? '#F4E6C8' : '#FFF6DA');
    g.outline(INK, SOFT);
  });
  // стол 32×18 (RECOLOR.table: #A0673C, #7A4A28)
  ART.furn.table = art(32, 18, (g, i, f, k) => {
    const c = k.rc ? k.rc('table', i, '#A0673C') : '#A0673C', d = k.rc ? k.rc('table', i, '#7A4A28') : '#7A4A28';
    wood(g, 0, 0, 64, 5, c);
    // скатерть-дорожка с вышивкой
    for (let x = 18; x < 46; x++) for (let y = 0; y < 9; y++) if (y < 4 || (x % 4 < 2 && y < 9 - (x % 2))) g.put(x, y, y === 0 ? '#FFF6DA' : (x + y) % 6 === 0 ? '#B85A68' : '#F4E6C8');
    slab(g, 2, 5, 60, 3, d, { noTop: true });
    for (const lx of [4, 56]) { for (let y = 8; y < 36; y++) { g.put(lx, y, RMP(d).li); g.put(lx + 1, y, d); g.put(lx + 2, y, d); g.put(lx + 3, y, RMP(d).sh); } g.rect(lx - 1, 34, 6, 2, RMP(d).dk); }
    g.rect(8, 26, 48, 2, d); g.rect(8, 26, 48, 1, RMP(d).li);
    g.outline(INK, SOFT);
  });
  // книжная полка 26×40 (RECOLOR.bookshelf: #7A4A30, #4E2F1F)
  ART.furn.bookshelf = art(26, 40, (g, i, f, k) => {
    const c = k.rc ? k.rc('bookshelf', i, '#7A4A30') : '#7A4A30', d = k.rc ? k.rc('bookshelf', i, '#4E2F1F') : '#4E2F1F', r = RMP(c);
    wood(g, 0, 0, 52, 80, c); g.rect(4, 4, 44, 74, RMP(d).dk);
    const BOOK = ['#B8423A', '#4A7BD8', '#E9C14A', '#6E9A4A', '#9D6DB0', '#E07B5A', '#3F8FC9', '#F4E6C8', '#8E3B4E'];
    for (let s = 0; s < 4; s++) {
      const y0 = 4 + s * 19; slab(g, 2, y0 + 15, 48, 3, c);
      let x = 6, n = s * 3;
      while (x < 44) {
        n++; const bw = 3 + (n * 5) % 3, bh = 10 + (n * 7) % 5, col = BOOK[n % BOOK.length], br = RMP(col);
        if (s === 1 && x > 30) { ball(g, 40, y0 + 10, 4, 4.5, '#C8643C'); g.rect(36, y0 + 5, 9, 1, '#A84E2C'); for (let q = 0; q < 6; q++) g.put(37 + q * 1.3, y0 + 3 - (q % 3), '#6E9A4A'); break; } // горшочек
        if (s === 3 && x > 28) { g.blob(38, y0 + 10, 5, 4, (tt, u, v, xx, yy) => g.tone(RMP('#D9B98F'), tt, xx, yy)); g.put(36, y0 + 9, INK); g.put(40, y0 + 9, INK); g.put(35, y0 + 6, '#D9B98F'); g.put(41, y0 + 6, '#D9B98F'); break; } // спящий котик-копилка
        const lean = s === 2 && x > 34;
        for (let yy = 0; yy < bh; yy++) for (let xx = 0; xx < bw; xx++) g.put(x + xx + (lean ? Math.floor((bh - yy) / 4) : 0), y0 + 15 - bh + yy, xx === 0 ? br.li : xx === bw - 1 ? br.sh : yy === 2 ? '#E9C14A' : col);
        x += bw + (n % 4 === 0 ? 1 : 0);
      }
    }
    for (const lx of [2, 46]) g.rect(lx, 78, 4, 2, RMP(d).dk);
    g.outline(INK, SOFT);
  });
  // торшер 12×38 (RECOLOR.lamp: #F6D04D абажур)
  ART.furn.lamp = art(12, 38, (g, i, f, k) => {
    const c = k.rc ? k.rc('lamp', i, '#F6D04D') : '#F6D04D', r = RMP(c);
    for (let y = 0; y < 18; y++) { const half = 6 + y / 3; for (let x = Math.round(12 - half); x < Math.round(12 + half); x++) g.put(x, y, g.tone(r, .95 - y / 30 - Math.abs(x - 12) / 40 + ((x * 3 + y) % 6 === 0 ? -.15 : 0), x, y)); }
    g.rect(5, 17, 14, 1, r.dk); for (let x = 5; x < 19; x += 3) g.put(x, 18, '#E9C14A'); // бахрома
    g.blob(12, 19, 3, 1.5, () => '#FFF3B0', 'nol');
    for (let y = 18; y < 72; y++) { g.put(11, y, '#8C6A50'); g.put(12, y, '#5E4030'); }
    for (const y of [36, 54]) g.rect(10, y, 4, 2, '#B8862E');
    g.blob(12, 73, 8, 2.5, (tt, u, v, x, y) => g.tone(RMP('#6B4330'), tt, x, y));
    g.outline(INK, SOFT);
  });
  // растение 16×28 (RECOLOR.plant: горшок #C66B4A)
  ART.furn.plant = art(16, 28, (g, i, f, k) => {
    const pot = k.rc ? k.rc('plant', i, '#C66B4A') : '#C66B4A';
    const L = [[16, 10, 7, 4, -.5], [8, 18, 6, 3.5, .6], [24, 16, 7, 4, -.6], [12, 6, 5, 3, .3], [21, 26, 6, 3, -.4], [9, 28, 5, 3, .5], [17, 21, 5, 3, 0]];
    for (let y = 18; y < 40; y++) g.put(16 + Math.round(Math.sin(y / 5)), y, '#4A6B33');
    L.forEach(([cx, cy, rx, ry, a], n) => { const r = RMP(n % 2 ? '#6E9A4A' : '#5E8A3E'); g.blob(cx, cy, rx, ry, (tt, u, v, x, y) => (Math.abs(u * Math.cos(a) + v * Math.sin(a)) < .12 ? r.li : g.tone(r, tt, x, y))); if (n % 3 === 0) { g.put(cx + 2, cy, null); } });
    for (let y = 38; y < 56; y++) { const half = 9 - (y - 38) / 6; for (let x = Math.round(16 - half); x < Math.round(16 + half); x++) g.put(x, y, g.tone(RMP(pot), .72 - (x - 16 + half) / (half * 4) - (y - 38) / 50 + (y < 41 ? .2 : 0), x, y)); }
    g.rect(6, 38, 20, 3, RMP(pot).li); g.rect(6, 41, 20, 1, RMP(pot).sh);
    g.put(12, 46, '#FFF6DA'); g.put(13, 46, '#FFF6DA'); g.put(12, 47, '#FFF6DA');
    g.outline(INK, SOFT);
  });
  // кружка какао 6×5 (RECOLOR.mug: #F4EBDD)
  ART.furn.mug = art(6, 5, (g, i, f, k) => {
    const c = k.rc ? k.rc('mug', i, '#F4EBDD') : '#F4EBDD';
    slab(g, 0, 1, 9, 9, c); g.rect(1, 1, 7, 2, '#7A4A28'); g.put(2, 1, '#A86F47'); g.put(3, 1, '#FFF6DA'); // какао и зефирка
    g.rect(9, 3, 2, 1, c); g.rect(9, 7, 2, 1, c); g.rect(10, 3, 2, 5, c); g.put(11, 5, RMP(c).sh);
    g.put(4, 5, '#E07B5A'); g.put(5, 5, '#E07B5A'); g.put(4, 6, '#E07B5A');
    g.outline(INK, SOFT);
    if (f) { g.put(3, -2, '#FFFFFF', 'nol'); g.put(4, -3, '#FFFFFF', 'nol'); } else { g.put(5, -2, '#FFFFFF', 'nol'); g.put(4, -3, '#FFFFFF', 'nol'); }
  }, { frames: 2, ms: 600 });
  // свеча 4×9 (огонёк дрожит)
  ART.furn.candle = art(4, 9, (g, i, f) => {
    slab(g, 1, 6, 6, 12, '#F4EBDD'); g.put(2, 7, '#FFFFFF'); g.put(5, 9, '#E2DCCF'); g.put(5, 10, '#E2DCCF'); g.put(5, 11, '#E2DCCF');
    g.rect(0, 17, 8, 1, '#B8862E');
    g.put(4, 5, INK); g.put(4, 4, INK);
    g.outline(INK, SOFT);
    const fl = f % 2 ? [[4, 0], [3, 1], [4, 1], [3, 2], [4, 2], [5, 2], [4, 3]] : [[3, 0], [4, 1], [3, 1], [3, 2], [4, 2], [5, 2], [4, 3]];
    fl.forEach(([x, y], n) => g.put(x, y, n > 3 ? '#F08A3B' : n > 1 ? '#F6C445' : '#FFF3B0', 'nol'));
  }, { frames: 2, ms: 140 });
  // книги 12×8
  ART.furn.books = art(12, 8, g => {
    [['#B8423A', 0, 10, 24], ['#4A7BD8', 2, 6, 20], ['#E9C14A', 1, 2, 22]].forEach(([c, x, y, w]) => { slab(g, x, y, w, 4, c); g.rect(x + w - 3, y + 1, 2, 2, '#F4E6C8'); });
    ball(g, 14, 0.5, 2, 1.5, '#6E9A4A'); g.outline(INK, SOFT);
  });
  // подарок 12×11 (GIFT_C)
  ART.furn.present = art(12, 11, (g, i, f, k) => {
    const [c, rb] = (k.GIFT_C || [['#E5484D', '#F6D04D']])[i] || ['#E5484D', '#F6D04D'];
    slab(g, 1, 7, 22, 15, c); slab(g, -1, 4, 26, 5, c);
    for (let y = 4; y < 22; y++) { g.put(10, y, RMP(rb).li); g.put(11, y, rb); g.put(12, y, rb); g.put(13, y, RMP(rb).sh); }
    for (let x = 1; x < 23; x++) { g.put(x, 13, rb); g.put(x, 14, RMP(rb).sh); }
    ball(g, 7, 2, 4, 2.5, rb); ball(g, 17, 2, 4, 2.5, rb); ball(g, 12, 3, 2, 2, RMP(rb).sh);
    for (let n = 0; n < 6; n++) g.put(3 + (n * 7) % 18, 10 + (n * 5) % 10, RMP(c).hi);
    g.outline(INK, SOFT);
  });
  // ковёр 44×3 (RUG_C, 6 вариантов): бахрома и орнамент
  ART.furn.rug = art(44, 3, (g, i, f, k) => {
    const [c, o] = (k.RUG_C || [['#C9463D', '#F4EBDD']])[i] || ['#C9463D', '#F4EBDD'], r = RMP(c);
    for (let y = 0; y < 6; y++) for (let x = 2; x < 86; x++) { const edge = y === 0 || y === 5 || x < 4 || x > 83; g.put(x, y, edge ? r.sh : ((x + y * 2) % 8 < 2 ? o : (x % 16 === 8 ? RMP(o).sh : g.tone(r, .62 - y / 20, x, y)))); }
    for (let y = 0; y < 6; y += 2) { g.put(0, y, o); g.put(1, y, o); g.put(86, y, o); g.put(87, y, o); }
  });
  // подушка 9×5 (CUSH_C)
  ART.furn.cushion = art(9, 5, (g, i, f, k) => {
    const [c, o] = (k.CUSH_C || [['#E5484D', '#F28AB2']])[i] || ['#E5484D', '#F28AB2'];
    g.blob(9, 5.5, 9, 4.8, (tt, u, v, x, y) => (Math.abs(u) < .15 && Math.abs(v) < .2) ? RMP(o).sh : (x + y) % 5 === 0 ? o : g.tone(RMP(c), tt, x, y));
    [[0, 1], [17, 1], [0, 9], [17, 9]].forEach(([x, y]) => g.put(x, y, o));
    g.outline(INK, SOFT);
  });
  // тумбочка 12×13 (RECOLOR.nightstand: #A0673C) с лампой-грибочком и книжкой
  ART.furn.nightstand = art(12, 13, (g, i, f, k) => {
    const c = k.rc ? k.rc('nightstand', i, '#A0673C') : '#A0673C', r = RMP(c);
    wood(g, 0, 6, 24, 18, c); g.rect(2, 14, 20, 1, r.dk); g.rect(2, 15, 20, 1, r.li);
    for (const y of [10, 19]) { g.rect(10, y, 4, 1, '#E9C14A'); g.put(10, y, '#FFF3A8'); }
    for (const lx of [1, 20]) g.rect(lx, 24, 3, 2, r.dk);
    slab(g, 14, 3, 8, 3, '#4A7BD8'); // книжка
    g.outline(INK, SOFT);
  });
  // кровать 46×20 (RECOLOR.bed: одеяло #7FB3E8, #9FCDEB)
  ART.furn.bed = art(46, 20, (g, i, f, k) => {
    const bl = k.rc ? k.rc('bed', i, '#7FB3E8') : '#7FB3E8', r = RMP(bl), w = '#8C5B3F';
    wood(g, 0, 0, 8, 40, w); wood(g, 84, 10, 8, 30, w); ball(g, 4, 0, 4, 2.5, '#A86F47'); ball(g, 88, 10, 4, 2.5, '#A86F47');
    slab(g, 6, 22, 80, 10, '#F4E6C8'); // матрас
    ball(g, 18, 18, 10, 5, '#FFF6DA'); for (let x = 10; x < 27; x += 4) g.put(x, 21, '#E3D3B0');
    for (let y = 16; y < 32; y++) for (let x = 28 - Math.max(0, 20 - y); x < 86; x++) g.put(x, y, (x + y) % 12 < 2 ? r.li : (x % 12 === 6 && y % 4 === 0) ? '#FFF6DA' : g.tone(r, .78 - (y - 16) / 26, x, y)); // одеяло в «ромбик»
    for (let x = 30; x < 86; x += 3) g.put(x, 32, r.sh);
    wood(g, 6, 32, 80, 4, w); for (const lx of [2, 86]) g.rect(lx, 38, 4, 2, '#4A2C22');
    g.outline(INK, SOFT);
  });
  // телевизор 26×20: если есть приставка (ctx.has console) — оригинал (там игра), иначе — ламповый ящик с котиком на экране
  { const tvArt = art(26, 20, (g, i, f) => {
      wood(g, 0, 0, 52, 34, '#8C5B3F'); g.rect(4, 4, 36, 26, '#1B1838');
      for (let y = 5; y < 29; y++) for (let x = 5; x < 39; x++) g.put(x, y, (y + f) % 3 === 0 ? '#3E3670' : '#2B2652');
      ball(g, 22, 20, 7, 5, '#D9A441'); ball(g, 22, 13, 5, 4, '#D9A441'); g.put(19, 9, '#D9A441'); g.put(25, 9, '#D9A441'); g.put(20, 13, INK); g.put(24, 13, INK);
      for (const y of [8, 14, 20]) { ball(g, 45, y, 2, 2, '#E9C14A'); } for (let y = 24; y < 30; y += 2) g.rect(42, y, 6, 1, '#4A2C22');
      g.line(18, 0, 12, -4, '#3A3346'); g.line(30, 0, 36, -4, '#3A3346');
      g.rect(18, 34, 16, 4, '#4A2C22'); g.outline(INK, SOFT);
    }, { frames: 3, ms: 160 });
    ART.furn.tv = (p, t, i, ctx) => (ctx && ctx.has && ctx.has('console') ? (FURN0().tv)(p, t, i, ctx) : tvArt(p, t, i, ctx)); ART.furn.tv._skin = true; }
  // ёлка 38×64 — пушистые ярусы, гирлянда-огоньки мигают
  ART.furn.xmastree = art(38, 64, (g, i, f) => {
    const r = RMP('#2E7D4F');
    [[4, 30, 12], [20, 50, 20], [40, 76, 30], [62, 100, 36]].forEach(([y0, y1, hw]) => { for (let y = y0; y < y1; y++) { const w = (y - y0) / (y1 - y0) * hw + 3; for (let x = Math.round(38 - w); x < Math.round(38 + w); x++) { const jag = (x * 7 + y * 3) % 5 === 0; g.put(x, y, g.tone(r, .78 - (x - 38 + w) / (w * 3.2) - (y - y0) / ((y1 - y0) * 3) + (jag ? .2 : 0), x, y)); } } });
    for (let y = 100; y < 112; y++) g.rect(34, y, 8, 1, y % 3 ? '#6B4330' : '#8C5B3F');
    slab(g, 26, 112, 24, 16, '#B8423A'); g.rect(26, 116, 24, 2, '#E9C14A');
    const C = ['#E5484D', '#E9C14A', '#4A7BD8', '#F4F1EA', '#C98AD8'];
    for (let n = 0; n < 22; n++) { const y = 14 + (n * 37) % 82, w = Math.max(2, (y % 26) * 1.1); const x = 38 + Math.round(((n * 53) % 100 / 50 - 1) * w); if (g.has(x, y)) ball(g, x, y, 2, 2, C[n % 5]); }
    for (let n = 0; n < 30; n++) { const y = 20 + n * 2.7, x = 38 + Math.round(Math.sin(n * .9) * (6 + y * .3)); if (g.has(x, y)) g.put(x, y, (n + f) % 3 === 0 ? '#FFF3B0' : '#E9A23B', 'nol'); }
    g.outline(INK, SOFT);
    [[38, 0], [37, 1], [39, 1], [36, 2], [40, 2], [38, 1], [38, 2], [38, 3], [37, 3], [39, 3], [36, 4], [40, 4]].forEach(([x, y]) => g.put(x, y, f % 2 ? '#FFF3A8' : '#E9C14A'));
  }, { frames: 3, ms: 420 });
  // камин 36×30: кирпич, огонь, носочки
  ART.furn.fireplace = art(36, 30, (g, i, f) => {
    for (let y = 6; y < 60; y++) for (let x = 2; x < 70; x++) { const row = Math.floor((y - 6) / 5), bx = (x + (row % 2) * 5) % 10; g.put(x, y, (y - 6) % 5 === 0 || bx === 0 ? '#7A3E30' : g.tone(RMP('#B5543C'), .7 - (y - 6) / 120 + ((x * 13 + y * 7) % 11 === 0 ? -.2 : 0), x, y)); }
    wood(g, 0, 0, 72, 7, '#6B4330');
    for (let y = 22; y < 60; y++) { const half = 20 - Math.max(0, 30 - y) * .5; for (let x = Math.round(36 - half); x < Math.round(36 + half); x++) g.put(x, y, y > 54 ? '#3A2A30' : '#1A1220'); }
    for (const lx of [24, 36]) slab(g, lx, 52, 14, 4, '#8C5B3F');
    const fl = [[0, 0], [1, 2], [2, 1]][f]; for (let n = 0; n < 5; n++) { const cx = 28 + n * 4, h = 10 + ((n * 5 + fl[0] * 3 + fl[1]) % 7); for (let y = 0; y < h; y++) { const w = Math.max(1, Math.round((h - y) / 3)); for (let x = -w; x <= w; x++) g.put(cx + x, 52 - y, y < h * .3 ? '#E9A23B' : y < h * .65 ? '#F6C445' : '#FFF3B0', 'nol'); } }
    // носочки на полке
    [[10, '#E5484D'], [56, '#4CC38A']].forEach(([x, c]) => { slab(g, x, 7, 6, 10, c); slab(g, x - 2, 14, 8, 4, c); g.rect(x, 7, 6, 2, '#F4F1EA'); });
    ball(g, 36, 2, 4, 3, '#C98AD8'); g.put(36, -2, '#E9C14A');
    g.outline(INK, SOFT);
  }, { frames: 3, ms: 150 });
  // котёл 14×12: бульканье
  ART.furn.cauldron = art(14, 12, (g, i, f) => {
    const ir = RMP('#3A3346');
    g.blob(14, 14, 13, 9.5, (tt, u, v, x, y) => v < -.55 ? null : g.tone(ir, tt * .9 + .05, x, y));
    g.rect(2, 4, 24, 3, ir.li); g.rect(2, 6, 24, 1, ir.dk);
    for (let x = 4; x < 24; x++) g.put(x, 5, (x + f) % 4 ? '#6FBF73' : '#B8E6A8');
    for (const lx of [5, 21]) g.rect(lx, 22, 3, 2, ir.dk);
    g.outline(INK, SOFT);
    const b = [[8, 2], [15, 0], [20, 3]][f]; g.blob(b[0], b[1], 2, 2, () => '#9BD88E', 'nol'); g.put(b[0] - 1, b[1] - 1, '#E8F8D8', 'nol');
  }, { frames: 3, ms: 260 });
  // ваза с цветами 10×15 (RECOLOR.vase: #7FB3E8)
  ART.furn.vase = art(10, 15, (g, i, f, k) => {
    const c = k.rc ? k.rc('vase', i, '#7FB3E8') : '#7FB3E8';
    for (let n = 0; n < 5; n++) g.line(10, 14, 3 + n * 3.5, 3 + (n % 2) * 3, '#4A6B33');
    [[3, 3, '#F08BC0'], [10, 1, '#E9C14A'], [17, 4, '#E5484D'], [7, 7, '#FFF6DA'], [14, 7, '#C98AD8']].forEach(([x, y, cc]) => { ball(g, x, y, 2.2, 2.2, cc); g.put(x, y, '#E9A23B'); });
    g.blob(10, 22, 6, 7.5, (tt, u, v, x, y) => (Math.abs(v) < .12 ? '#FFF6DA' : g.tone(RMP(c), tt, x, y))); g.rect(7, 13, 6, 2, RMP(c).li);
    g.outline(INK, SOFT);
  });
  // пуф 14×9 (RECOLOR.pouf: #E6D3B0) — вязаные «косы»
  ART.furn.pouf = art(14, 9, (g, i, f, k) => {
    const c = k.rc ? k.rc('pouf', i, '#E6D3B0') : '#E6D3B0', r = RMP(c);
    g.blob(14, 9.5, 14, 8.5, (tt, u, v, x, y) => { const s = (x % 6), br = s === 0 || s === 5; return br ? r.sh : ((y + (s < 3 ? 0 : 1)) % 3 === 0 ? r.li : g.tone(r, tt, x, y)); });
    g.outline(INK, SOFT);
  });
  // шкаф 24×40: резные дверцы, шляпная коробка сверху
  ART.furn.wardrobe = art(24, 40, g => {
    const c = '#8C5B3F', r = RMP(c);
    wood(g, 0, 6, 48, 72, c); slab(g, -1, 4, 50, 4, r.li);
    for (const dx of [4, 25]) { g.rect(dx, 12, 19, 52, r.sh); slab(g, dx + 1, 13, 17, 50, c); g.rect(dx + 4, 18, 11, 18, r.dk); g.rect(dx + 5, 19, 9, 16, r.base); g.rect(dx + 4, 42, 11, 16, r.dk); g.rect(dx + 5, 43, 9, 14, r.base); }
    g.rect(21, 34, 2, 4, '#E9C14A'); g.rect(26, 34, 2, 4, '#E9C14A');
    slab(g, 4, 66, 40, 8, c); g.rect(20, 69, 8, 2, '#E9C14A');
    for (const lx of [2, 42]) g.rect(lx, 78, 4, 2, r.dk);
    slab(g, 10, -4, 18, 8, '#C98AD8'); g.rect(10, -1, 18, 1, '#E9C14A');
    g.outline(INK, SOFT);
  });
  // комод 26×18: ящики с ручками, на нём шкатулка и фото
  ART.furn.dresser = art(26, 18, g => {
    const c = '#A86F47', r = RMP(c);
    wood(g, 0, 4, 52, 28, c); slab(g, -1, 2, 54, 4, r.li);
    for (let n = 0; n < 3; n++) { slab(g, 4, 8 + n * 8, 44, 7, c); ball(g, 16, 11 + n * 8, 1.5, 1.5, '#E9C14A'); ball(g, 36, 11 + n * 8, 1.5, 1.5, '#E9C14A'); }
    for (const lx of [2, 46]) g.rect(lx, 32, 4, 4, r.dk);
    slab(g, 6, -4, 10, 6, '#E9C14A'); g.rect(8, -3, 6, 4, '#9BD3E8'); // фото
    slab(g, 34, -2, 12, 4, '#8E3B4E'); g.put(40, -3, '#E9C14A');
    g.outline(INK, SOFT);
  });
  // напольные часы 12×38: маятник качается
  ART.furn.grandclock = art(12, 38, (g, i, f) => {
    const c = '#6B4330', r = RMP(c);
    wood(g, 2, 0, 20, 76, c); ball(g, 12, 1, 10, 3, r.li);
    g.blob(12, 13, 8, 8, (tt, u, v, x, y) => (u * u + v * v > .75 ? '#E9C14A' : '#F4E6C8'));
    for (let n = 0; n < 12; n++) g.put(12 + Math.round(Math.cos(n / 6 * Math.PI) * 6), 13 + Math.round(Math.sin(n / 6 * Math.PI) * 6), INK);
    g.line(12, 13, 12, 8, INK); g.line(12, 13, 15, 14, INK);
    g.rect(6, 26, 12, 40, '#2B1D24');
    const sw = [-3, 0, 3, 0][f]; g.line(12, 26, 12 + sw, 52, '#B8862E'); ball(g, 12 + sw, 55, 3, 3, '#E9C14A');
    slab(g, 0, 72, 24, 4, r.sh);
    g.outline(INK, SOFT);
  }, { frames: 4, ms: 500 });
  // сундук 16×12
  ART.furn.chest = art(16, 12, g => {
    const c = '#8C5B3F';
    wood(g, 0, 8, 32, 16, c); g.blob(16, 8, 16, 7, (tt, u, v, x, y) => v > 0 ? null : g.tone(RMP(c), tt, x, y));
    for (const x of [4, 26]) g.rect(x, 2, 3, 22, '#B8862E');
    g.rect(0, 9, 32, 2, '#6B4330'); slab(g, 13, 8, 6, 7, '#E9C14A'); g.put(16, 11, INK); g.put(16, 12, INK);
    g.outline(INK, SOFT);
  });
  // журнальный столик 30×9
  ART.furn.coffeetable = art(30, 9, g => {
    wood(g, 0, 0, 60, 5, '#A86F47'); slab(g, 3, 5, 54, 3, '#7A4A28', { noTop: true });
    for (const lx of [5, 51]) g.rect(lx, 8, 4, 10, '#6B4330');
    g.rect(8, 13, 44, 2, '#6B4330');
    slab(g, 12, 9, 12, 4, '#4A7BD8'); slab(g, 13, 7, 10, 2, '#E9C14A'); // журналы на нижней полке
    g.outline(INK, SOFT);
  });
  // письменный стол 36×20 с ящиками и лампой
  ART.furn.desk = art(36, 20, g => {
    const c = '#8C5B3F', r = RMP(c);
    wood(g, 0, 10, 72, 5, c); wood(g, 46, 15, 24, 25, c);
    for (let n = 0; n < 3; n++) { slab(g, 48, 17 + n * 7, 20, 6, c); g.rect(56, 19 + n * 7, 4, 1, '#E9C14A'); }
    g.rect(3, 15, 4, 25, r.sh); g.rect(3, 15, 1, 25, r.li);
    g.line(10, 10, 10, 2, '#3A3346'); g.line(10, 2, 16, 0, '#3A3346'); g.blob(18, 2, 4, 3, (tt, u, v, x, y) => v < 0 ? g.tone(RMP('#6E9A4A'), tt, x, y) : null); // лампа
    slab(g, 26, 6, 12, 4, '#F4E6C8'); g.line(40, 9, 46, 3, '#E5484D'); // тетрадь и карандаш
    g.outline(INK, SOFT);
  });
  // ----- украшения -----
  // часы 11×11 (стрелки идут)
  ART.deco.clock = art(11, 11, (g, i, f) => {
    g.blob(11, 11, 10.5, 10.5, (tt, u, v, x, y) => (u * u + v * v > .78 ? g.tone(RMP('#B8862E'), tt, x, y) : '#F4E6C8'));
    for (let n = 0; n < 12; n++) g.put(11 + Math.round(Math.cos(n / 6 * Math.PI) * 7), 11 + Math.round(Math.sin(n / 6 * Math.PI) * 7), n % 3 ? '#C9A479' : INK);
    const a = f / 8 * Math.PI * 2 - Math.PI / 2; g.line(11, 11, 11 + Math.round(Math.cos(a) * 6), 11 + Math.round(Math.sin(a) * 6), INK); g.line(11, 11, 14, 9, '#8E3B4E');
    g.outline(INK, SOFT);
  }, { frames: 8, ms: 1000 });
  // зеркало 12×14
  ART.deco.mirror = art(12, 14, g => {
    g.blob(12, 14, 11.5, 13.5, (tt, u, v, x, y) => (u * u + v * v > .72 ? g.tone(RMP('#E9C14A'), tt, x, y) : (x - y + 30) % 9 < 2 ? '#F4FBFF' : g.tone(RMP('#9BD3E8'), tt * .6 + .35, x, y)));
    ball(g, 12, 0, 3, 2, '#E9C14A'); g.outline(INK, SOFT);
  });
  // венок 13×13
  ART.deco.wreath = art(13, 13, g => {
    for (let n = 0; n < 26; n++) { const a = n / 26 * Math.PI * 2; ball(g, 13 + Math.cos(a) * 8.5, 13 + Math.sin(a) * 8.5, 3.4, 3, n % 2 ? '#2E7D4F' : '#3E8E5A'); }
    for (let n = 0; n < 7; n++) { const a = n / 7 * Math.PI * 2 + .3; ball(g, 13 + Math.cos(a) * 9, 13 + Math.sin(a) * 9, 1.4, 1.4, '#E5484D'); }
    ball(g, 9, 22, 3, 2, '#E5484D'); ball(g, 17, 22, 3, 2, '#E5484D'); ball(g, 13, 22, 1.6, 1.6, '#B8423A');
    g.outline(INK, SOFT);
  });
  // картина в раме 18×14 (PIC: 5 сюжетов)
  ART.deco.picture = art(18, 14, (g, i) => {
    slab(g, 0, 0, 36, 28, '#B8862E'); g.rect(3, 3, 30, 22, '#2B1D24');
    const sky = ['#9BD3E8', '#F4E6C8', '#E8DCC8', '#F4E6C8', '#BFE3F8'][i] || '#9BD3E8';
    g.rect(4, 4, 28, 20, sky);
    if (i === 0) { for (let x = 4; x < 32; x++) { const h = 8 - Math.abs((x % 14) - 7); for (let y = 24 - h - 6; y < 24; y++) g.put(x, y, y < 24 - h - 3 ? '#F4F6FA' : '#6E7A9A'); } ball(g, 27, 8, 2, 2, '#FFE27A'); }
    else if (i === 1) { ball(g, 18, 17, 7, 6, '#E9A23B'); ball(g, 18, 11, 5, 4, '#E9A23B'); g.put(15, 7, '#E9A23B'); g.put(21, 7, '#E9A23B'); g.put(16, 11, INK); g.put(20, 11, INK); g.put(18, 13, '#E07B5A'); }
    else if (i === 2) { for (let n = 0; n < 5; n++) { g.line(10 + n * 4, 24, 12 + n * 3, 12, '#4A6B33'); ball(g, 12 + n * 3, 11 + (n % 2) * 2, 2, 2, ['#E5484D', '#F08BC0', '#E9C14A', '#C98AD8', '#F4F1EA'][n]); } }
    else if (i === 3) { slab(g, 6, 6, 10, 10, '#E5484D'); ball(g, 23, 12, 5, 5, '#4A7BD8'); for (let x = 6; x < 30; x++) g.put(x, 20 + Math.round(Math.sin(x / 3)), '#E9C14A'); }
    else { for (let y = 14; y < 24; y++) for (let x = 4; x < 32; x++) g.put(x, y, (x + y * 3) % 7 === 0 ? '#BFE3F8' : y < 16 ? '#6FB5EE' : '#3F8FC9'); g.line(14, 13, 20, 13, '#F4F6FA'); ball(g, 9, 8, 2, 2, '#FFE27A'); }
    g.outline(INK, SOFT);
  });
  // висячее растение 12×18 — плети качаются
  ART.deco.hangplant = art(12, 18, (g, i, f) => {
    g.line(12, 0, 6, 10, '#C9A479'); g.line(12, 0, 18, 10, '#C9A479');
    g.blob(12, 13, 7, 4, (tt, u, v, x, y) => v < -.3 ? null : g.tone(RMP('#C8643C'), tt, x, y));
    for (const [x0, len, ph] of [[7, 16, 0], [12, 22, 1], [17, 14, 2], [9, 10, 1]]) for (let y = 0; y < len; y++) { const x = x0 + Math.round(Math.sin((y + f * 2 + ph * 3) / 4)); g.put(x, 11 + y, y % 3 ? '#5E8A3E' : '#9BC46A'); if (y % 4 === 1) { g.put(x - 1, 11 + y, '#6E9A4A'); g.put(x + 1, 12 + y, '#6E9A4A'); } }
    ball(g, 12, 10, 6, 2.5, '#6E9A4A');
    g.outline(INK, SOFT);
  }, { frames: 4, ms: 500 });

  // ================= регистрация =================
  let FURN0 = () => ({});
  function register() {
    const k = K(); if (!k || register.done) return !!register.done; register.done = true;
    const orig = { furn: {}, deco: {} };
    for (const [kind, D] of [['furn', k.FURN], ['deco', k.DECO]]) Object.entries(D).forEach(([key, d]) => { const o = k.origOf ? k.origOf(kind, key) : d.d; orig[kind][key] = o && o._skin && o._orig ? o._orig : o; }); // оригиналы, даже если подмена уже включена
    FURN0 = () => orig.furn;
    const part = { furn: {}, deco: {} };
    for (const [kind, D] of [['furn', k.FURN], ['deco', k.DECO]]) Object.entries(D).forEach(([key, d]) => {
      if (!orig[kind][key]) return;
      part[kind][key] = ART[kind][key] || auto(orig[kind][key], d.w, d.h);
    });
    window.PPRoomSkinParts = window.PPRoomSkinParts || []; window.PPRoomSkinParts.push(part);
    if (window.PPRoomSkinApply) window.PPRoomSkinApply();
    return true;
  }
  if (!register()) document.addEventListener('DOMContentLoaded', register); // room.js ещё не загрузился — подождём
  window.PPBrewItems = { ART, auto, art, register };
})();
