// Кабинет зельевара, часть Ж2 (docs/brew.md): стены, пол, виды за окном, шторы, легендарные и светящиеся вещи комнаты птички в стиле PPPix.
// Ключи, размеры и сигнатуры — как в site/assets/room.js; сам файл room.js не трогает. Рисунки регистрируются по договору
// window.PPRoomSkinParts (подмену делает хук PPRoomSkinApply из части Ж1, только тем, кому виден новый вид; остальным — всё как было):
//   wall/floor/view: {ключ: d} — d заменяет элемент [1] записи (WALL[k][1] и т. д.): стена d(g), пол d(g), вид d(g, x, y, t);
//   curtain: {ключ: d} — d(g, t) рисует шторы целиком (карниз, обе половины) в координатах комнаты: CURT[k].d = d, а drawCurtains зовёт его;
//   glow: {ключ: d} — легендарные и светящиеся вещи (FURN/DECO), d(p, t, i, c) — как .d вещи; d.dict — 'furn' или 'deco'. GLOW[k] (цвет, радиус) не меняется.
// Как рисуется: исходный рисунок room.js берётся как эскиз (тот же узор, те же цвета), поверх — свет сверху слева, тёплый свет из окна,
// сливовая тень, дизеринг Байера, селективный контур, фаска; у видов — ×2 (EPX), плавное небо, время суток и сезон Риги; шторы — заново, со складками.
(function () {
  const RW = 240, RH = 120, FY = 86, WX = 124, WY = 14, WW = 42, WH = 42; // как в room.js
  const INK = '#2A1B2E', HI = [255, 246, 218], LI = [255, 233, 192], SH = [74, 46, 99], DK = [46, 27, 69];
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
  const bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const css = c => c[3] == null || c[3] >= 255 ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${(c[3] / 255).toFixed(3)})`;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
  const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const parseCol = s => { if (!s) return null; if (s[0] === '#') return [...hex(s), 255]; const m = s.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] != null ? Math.round(+m[3] * 255) : 255] : null; };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ctx2 = c => c.getContext('2d', { willReadFrequently: true });
  // свет: amount > 0 — к тёплому свету, < 0 — в сливовую тень; ступенями по 1/3 с дизерингом (как ramp в PPPix)
  const lit = (c, L, x, y) => { const q = Math.floor(L * 3 + bay(x, y)) / 3; return q > 0 ? mix(c, LI, Math.min(.5, q * .16)) : q < 0 ? mix(c, DK, Math.min(.6, -q * .2)) : c; };
  const riga = () => window.PPRoomSkinEnv || ((window.PPPix && window.PPPix.riga) ? window.PPPix.riga() : { season: 'winter', night: false, dusk: false }); // PPRoomSkinEnv — подставить время для проверки

  // ---------- пиксели ----------
  // буфер цветов: col[i] = [r,g,b,a] | null
  function readBuf(c, w, h) {
    const d = ctx2(c).getImageData(0, 0, w, h).data, out = new Array(w * h);
    for (let i = 0; i < w * h; i++) { const a = d[i * 4 + 3]; out[i] = a < 8 ? null : [d[i * 4], d[i * 4 + 1], d[i * 4 + 2], a]; }
    return out;
  }
  function writeBuf(buf, w, h, c) {
    c = c || canvas(w, h); const x = ctx2(c), im = x.createImageData(w, h), d = im.data;
    for (let i = 0; i < w * h; i++) { const p = buf[i]; if (!p) continue; d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = p[3] == null ? 255 : p[3]; }
    x.putImageData(im, 0, 0); return c;
  }
  const same = (a, b) => a && b && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 6;
  const key = p => p ? (p[0] >> 2) + ',' + (p[1] >> 2) + ',' + (p[2] >> 2) : '';
  function baseOf(buf) { const n = new Map(); let best = null, bn = 0; for (const p of buf) { if (!p) continue; const k = key(p), v = (n.get(k) || 0) + 1; n.set(k, v); if (v > bn) { bn = v; best = p; } } return [best, bn / buf.length]; }
  // EPX ×2 на буфере
  function epx(buf, w, h) {
    const W = w * 2, out = new Array(W * h * 2), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? null : buf[y * w + x];
    const eq = (a, b) => a === b || (a && b && same(a, b));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
      out[(y * 2) * W + x * 2] = eq(C, A) && !eq(C, D) && !eq(A, B) ? A : P;
      out[(y * 2) * W + x * 2 + 1] = eq(A, B) && !eq(A, C) && !eq(B, D) ? B : P;
      out[(y * 2 + 1) * W + x * 2] = eq(D, C) && !eq(D, B) && !eq(C, A) ? C : P;
      out[(y * 2 + 1) * W + x * 2 + 1] = eq(B, D) && !eq(B, A) && !eq(D, C) ? D : P;
    }
    return out;
  }
  // фаска по яркости: светлое над тёмным — край к свету, тёмное снизу справа — тень
  function relief(buf, w, h, k = 1, skip) {
    const out = buf.slice(), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? null : buf[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = buf[y * w + x]; if (!p || (skip && skip(p, x, y))) continue;
      const l = lum(p), u = at(x, y - 1), le = at(x - 1, y), d = at(x, y + 1), r = at(x + 1, y);
      if ((u && lum(u) < l - 22) || (le && lum(le) < l - 22)) out[y * w + x] = [...mix(p, HI, .26 * k), p[3]];
      else if ((d && lum(d) < l - 22) || (r && lum(r) < l - 22)) out[y * w + x] = [...mix(p, SH, .24 * k), p[3]];
    }
    return out;
  }
  // печатный узор на однотонном фоне: рисунок со своей светотенью и тенью на фон
  function print(buf, w, h, base) {
    const out = buf.slice(), isB = (x, y) => x < 0 || y < 0 || x >= w || y >= h || same(buf[y * w + x], base);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = buf[y * w + x]; if (!p) continue;
      if (!isB(x, y)) {
        if (isB(x, y - 1) || isB(x - 1, y)) out[y * w + x] = [...mix(p, HI, .3), 255];
        else if (isB(x, y + 1) || isB(x + 1, y)) out[y * w + x] = [...mix(p, SH, .26), 255];
      } else if (!isB(x, y - 1) || !isB(x - 1, y - 1)) out[y * w + x] = [...mix(p, SH, .2), 255];
      else { const r = hash(x, y, 3); if (r < .045) out[y * w + x] = [...mix(p, HI, .12), 255]; else if (r > .955) out[y * w + x] = [...mix(p, SH, .12), 255]; }
    }
    return out;
  }
  const glint = (buf, w, h, x, y, c = [255, 250, 225]) => { [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h && buf[Y * w + X]) buf[Y * w + X] = [...(dx || dy ? mix(buf[Y * w + X], c, .6) : c), 255]; }); };

  // ---------- стены ----------
  const RELIEF_W = new Set(['_', 'bricks', 'wood', 'library', 'bamboo', 'mossbrick', 'kitchentiles', 'stainedglass', 'chevron', 'candycane', 'rainbow', 'tartan', 'navyplaid', 'gingham', 'stripes', 'chalk', 'arcade', 'snowforest', 'terrazzo', 'pancakewall', 'tickets']);
  const winLight = (x, y) => { const dx = (x - (WX + WW / 2)) / 62, dy = (y - (WY + WH / 2)) / 46; return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy)); };
  const edge = x => Math.max(0, 1 - Math.min(x, RW - 1 - x) / 34) ** 1.6;
  function wallLight(x, y) { return .5 * winLight(x, y) - .7 * (y / FY) ** 2.4 - .55 * edge(x) - (y < 7 ? (7 - y) / 7 * .7 : 0); }
  function makeWall(k, orig) {
    const c = canvas(RW, RH); orig(ctx2(c));
    let buf = readBuf(c, RW, FY); const [base, share] = baseOf(buf);
    buf = RELIEF_W.has(k) || share < .45 ? relief(buf, RW, FY) : print(buf, RW, FY, base);
    const dark = base && lum(base) < 70;
    for (let y = 0; y < FY; y++) for (let x = 0; x < RW; x++) {
      const i = y * RW + x, p = buf[i]; if (!p) continue;
      let q = lit(p, wallLight(x, y) * (dark ? .8 : 1), x, y);
      if (y > FY - 10) q = lit(q, -(y - (FY - 10)) / 10 * .55, x + 1, y); // у плинтуса — тень
      buf[i] = [...q, 255];
    }
    // карниз: тень потолка, светлая планка, тонкая тень под ней
    const cb = base || [200, 180, 150];
    for (let x = 0; x < RW; x++) { buf[x] = [...mix(cb, [42, 27, 46], .62), 255]; buf[RW + x] = [...mix(cb, HI, .4), 255]; buf[2 * RW + x] = [...mix(cb, [255, 255, 255], .18), 255]; buf[3 * RW + x] = [...mix(buf[3 * RW + x], SH, .3), 255]; }
    if (k === 'gold') { for (let y = 4; y < FY; y++) for (let x = 0; x < RW; x++) { const s = (x + y * .6) % 46; if (s < 3 || (s > 6 && s < 7.5)) buf[y * RW + x] = [...mix(buf[y * RW + x], HI, s < 3 ? .32 : .2), 255]; } for (let n = 0; n < 26; n++) glint(buf, RW, FY, hash(n, 1, 9) * RW | 0, 6 + hash(n, 2, 9) * (FY - 16) | 0); }
    if (k === 'stainedglass') { for (let y = 4; y < FY; y++) for (let x = 0; x < RW; x++) { const p = buf[y * RW + x]; if (lum(p) > 70) buf[y * RW + x] = [...mix(p, [255, 255, 240], .18 * winLight(x, y) + .06), 255]; } for (let n = 0; n < 14; n++) glint(buf, RW, FY, hash(n, 5, 9) * RW | 0, 6 + hash(n, 6, 9) * (FY - 16) | 0); }
    if (k === 'stars') for (let n = 0; n < 18; n++) glint(buf, RW, FY, hash(n, 7, 3) * RW | 0, 6 + hash(n, 8, 3) * (FY - 16) | 0, [255, 240, 190]);
    // всё, что исходник рисует ниже стены (обычно ничего), остаётся как было
    const out = canvas(RW, FY); writeBuf(buf, RW, FY, out); return out;
  }
  const wallD = (k, orig) => { let cv = null; return g => { if (!cv) cv = makeWall(k, orig); g.drawImage(cv, 0, 0); }; };

  // ---------- пол ----------
  const PRINT_F = new Set(['sand', 'snowfloor', 'grass', 'gravesoil', 'pinkcarpet', 'arcadefloor']);
  function floorLight(x, y) {
    const v = (y - FY) / (RH - FY), sx = 128 + v * 26, ex = 176 + v * 34; // пятно света из окна на полу
    const patch = x > sx && x < ex ? Math.min(1, (x - sx) / 8, (ex - x) / 8) * (.75 - v * .3) : 0;
    return .4 * patch - .5 * edge(x) - (v < .22 ? (.22 - v) / .22 * .8 : 0) + .12 * v;
  }
  function makeFloor(k, orig) {
    const c = canvas(RW, RH); orig(ctx2(c));
    const H = RH - FY, src = ctx2(c).getImageData(0, FY, RW, H).data, buf0 = new Array(RW * H);
    for (let i = 0; i < RW * H; i++) buf0[i] = src[i * 4 + 3] < 8 ? null : [src[i * 4], src[i * 4 + 1], src[i * 4 + 2], 255];
    const [base] = baseOf(buf0);
    let buf = PRINT_F.has(k) ? print(buf0, RW, H, base) : relief(buf0, RW, H, 1.1);
    for (let y = 0; y < H; y++) for (let x = 0; x < RW; x++) { const i = y * RW + x; if (buf[i]) buf[i] = [...lit(buf[i], floorLight(x, y + FY), x, y), 255]; }
    if (k === 'marble' || k === 'goldtiles' || k === 'clouds') for (let n = 0; n < (k === 'clouds' ? 10 : 18); n++) glint(buf, RW, H, hash(n, 3, 11) * RW | 0, 3 + hash(n, 4, 11) * (H - 5) | 0);
    if (k === 'marble') for (let y = 2; y < H; y++) for (let x = 0; x < RW; x++) { const sx = 136 + y * .9; if (x > sx && x < sx + 22 && (x + y) % 3) buf[y * RW + x] = [...mix(buf[y * RW + x], [255, 255, 255], .14), 255]; } // отражение окна
    const out = canvas(RW, H); writeBuf(buf, RW, H, out); return out;
  }
  const floorD = (k, orig) => { let cv = null; return g => { if (!cv) cv = makeFloor(k, orig); g.drawImage(cv, 0, FY); }; };

  // ---------- вид за окном (×2) ----------
  const DAY_V = new Set(['_', 'city', 'forest', 'sea', 'mountains', 'autumn', 'sakura', 'riga', 'tulipfield', 'wheat', 'waterfall', 'desert', 'snow', 'rain', 'rainbow']);
  const SNOW_V = new Set(['_', 'city', 'forest', 'mountains', 'riga', 'night', 'lighthouse', 'castlemoon']);
  const LEG_V = new Set(['aurora', 'dragonsky']);
  function bands(buf, w, h) { // границы «полос» (небо, земля): строка почти однотонная и почти вся меняется на следующей
    const uni = y => { const n = new Map(); let b = 0, bc = null; for (let x = 0; x < w; x++) { const k = key(buf[y * w + x]), v = (n.get(k) || 0) + 1; n.set(k, v); if (v > b) { b = v; bc = buf[y * w + x]; } } return b / w > .7 ? bc : null; };
    const rows = [...Array(h)].map((_, y) => uni(y)), out = [];
    for (let y = 1; y < h; y++) if (rows[y] && rows[y - 1] && !same(rows[y], rows[y - 1])) out.push([y, rows[y - 1], rows[y]]);
    const sky = []; for (let y = 0; y < h * .6; y++) if (rows[y] && !sky.some(s => same(s, rows[y]))) sky.push(rows[y]);
    return [out, sky];
  }
  function makeView(k, orig, t, env) {
    const c = canvas(RW, RH), x0 = ctx2(c); orig(x0, 0, 0, t);
    const src = readBuf(c, WW, WH), [bs, sky] = bands(src, WW, WH), W = WW * 2, H = WH * 2;
    let buf = epx(src, WW, WH);
    for (const [r, A, B] of bs) for (let y = r * 2 - 3; y < r * 2 + 3; y++) { if (y < 0 || y >= H) continue; const f = (y - (r * 2 - 3) + .5) / 6; for (let x = 0; x < W; x++) { const p = buf[y * W + x]; if (same(p, A) || same(p, B)) buf[y * W + x] = bay(x, y) < f ? B : A; } }
    const isSky = p => p && sky.some(s => same(s, p));
    buf = relief(buf, W, H, .9, (p, x, y) => isSky(p) || y < 1);
    const day = DAY_V.has(k), night = day && env.night, dusk = day && !night && env.dusk, winter = env.season === 'winter' && SNOW_V.has(k);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; let p = buf[i]; if (!p) continue; const s = isSky(p);
      if (winter && !s && y > 0 && isSky(buf[i - W]) && lum(p) < 200) p = [236, 242, 250]; // снег на крышах и ёлках
      if (night) { const warm = p[0] > 200 && p[1] > 170 && p[2] < 170 && !s; p = warm ? mix(p, [255, 214, 120], .3) : mix(p, [27, 24, 56], s ? .72 : .58); if (s && hash(x, y, 21) < .012) p = [255, 246, 218]; }
      else if (dusk) p = s ? mix(p, y < H / 2 ? [90, 74, 138] : [242, 178, 122], .42) : mix(p, [90, 60, 110], .22);
      if (x < 3 || y < 3) p = mix(p, DK, x < 3 && y < 3 ? .35 : .22); // тень рамы
      const g1 = (x + y) - 34, g2 = (x + y) - 46; if ((g1 >= 0 && g1 < 7) || (g2 >= 0 && g2 < 2)) if (y < H * .72) p = mix(p, [255, 255, 255], .13); // блик на стекле
      buf[i] = [...p, 255];
    }
    if (LEG_V.has(k)) for (let n = 0; n < 6; n++) if (Math.sin(t / 380 + n * 2.1) > .55) glint(buf, W, H, 6 + hash(n, 1, 17) * (W - 12) | 0, 4 + hash(n, 2, 17) * (H * .5) | 0);
    return buf;
  }
  function viewD(k, orig) {
    let still = null; const cache = new Map(); let envAt = 0, env = null, envKey = '';
    return (g, x, y, t) => {
      const now = performance.now(); if (!env || now - envAt > 60000) { env = riga(); envAt = now; envKey = env.season + (env.night ? 'n' : env.dusk ? 'k' : 'd'); }
      if (still == null) { // неподвижный вид — один кадр на час суток
        const shot = tt => { const a = canvas(RW, RH); orig(ctx2(a), 0, 0, tt); return ctx2(a).getImageData(0, 0, WW, WH).data; };
        const da = shot(0), db = shot(2917), dc = shot(6131); still = da.every((v, i) => v === db[i] && v === dc[i]) && !LEG_V.has(k);
      }
      const tb = still ? 0 : Math.floor((t || 0) / 50), ck = envKey + ':' + tb;
      let cv = cache.get(ck);
      if (!cv) { cv = writeBuf(makeView(k, orig, still ? 0 : t || 0, env), WW * 2, WH * 2); if (cache.size > 3) cache.delete(cache.keys().next().value); cache.set(ck, cv); }
      g.drawImage(cv, x, y, WW, WH);
      if (env.season === 'winter' && SNOW_V.has(k) && k !== 'snow' && t) { g.fillStyle = '#F4F8FC'; for (let i = 0; i < 16; i++) { const s = (i * 7919) % 997, fx = (s * 13 + Math.sin(t / 700 + i) * 3 + t / 1000 * 2 * (i % 3)) % WW, fy = (s * 7 + t / 1000 * 7) % WH; g.fillRect(x + ((fx + WW) % WW), y + fy, .5, .5); } }
    };
  }

  // ---------- шторы (×2, рисуются заново по цветам записи CURT) ----------
  const CX0 = WX - 20, CY0 = WY - 10, CWU = WW + 40, CHU = WH + 26; // область штор в единицах комнаты
  const GOLD_ROD = new Set(['golden', 'velvet', 'crimson', 'starlight', 'sleeper', 'navy']);
  const VALANCE = new Set(['golden', 'velvet', 'crimson', 'starlight', 'sleeper']);
  const LEG_C = new Set(['starlight']);
  function rampA(c) { return { hi: mix(c, HI, .5), li: mix(c, LI, .24), base: c, sh: mix(c, SH, .3), dk: mix(c, DK, .55) }; }
  const toneOf = (r, t, x, y) => { const s = t + (bay(x, y) - .5) * .14; return s > .9 ? r.hi : s > .68 ? r.li : s > .4 ? r.base : s > .2 ? r.sh : r.dk; };
  function makeCurtain(k, data) {
    const W = CWU * 2, H = CHU * 2, buf = new Array(W * H).fill(null);
    const put = (X, Y, c) => { X = Math.round(X); Y = Math.round(Y); if (X >= 0 && Y >= 0 && X < W && Y < H && c) buf[Y * W + X] = c.length === 4 ? c : [...c, 255]; };
    const ca = parseCol(data[1][0]) || [200, 60, 60, 255], cb = parseCol(data[1][1]) || ca, dot = parseCol(data[2]), stripes = data[3] ? data[3].map(parseCol) : null;
    const alpha = ca[3] < 255 ? ca[3] : 255, lace = alpha < 255, ragged = k === 'ragged';
    const R0 = rampA(ca.slice(0, 3)), Rs = stripes ? stripes.map(s => rampA(s.slice(0, 3))) : null, Rb = rampA(cb.slice(0, 3));
    const top = (WY - 5 - CY0) * 2, len = (WH + 16) * 2, tie = (WH - 8) * 2;
    const sx = u => (u - CX0) * 2;
    for (const side of [0, 1]) for (let j = 0; j < len; j++) {
      const w = j < tie ? 28 - (j / tie) * 14 : 14 + (j - tie) / (len - tie) * 14;
      const outer = side ? sx(WX + WW + 14) : sx(WX - 14);
      for (let i = 0; i < w; i++) {
        const X = side ? outer - 1 - i : outer + i, Y = top + j, u = i / w; // u: 0 — внешний край, 1 — к окну
        if (ragged && j > len - 8 - Math.floor(hash(X >> 1, 7, 5) * 10)) continue;
        if (ragged && hash(X, Y, 8) < .012) continue; // дырочки
        const fold = Math.sin(u * Math.PI * 2 * 3.2 + (side ? 1.3 : 0));
        let tt = .52 + .3 * fold + .14 * u - .22 * (j / len) + (j < 6 ? .1 : 0);
        if (j > len - 4) tt -= .18; // подгиб
        let r = R0;
        if (Rs) r = Rs[Math.min(Rs.length - 1, Math.floor(u * Rs.length))];
        else if (!dot && i % 6 === 3) r = Rb;
        let col = toneOf(r, tt, X, Y);
        if (dot && !lace) { const du = Math.round(u * w / 5), dv = Math.round(j / 9); if ((du + dv) % 2 === 0 && Math.abs(u * w - du * 5) < .9 && Math.abs(j - dv * 9) < .9) col = k === 'starlight' ? [255, 240, 190] : mix(dot.slice(0, 3), toneOf(R0, tt, X, Y), .15); }
        if (lace) { const hole = ((X >> 1) + (Y >> 1)) % 3 === 0 && (Y >> 1) % 2 === 0; if (hole) continue; put(X, Y, [...col, alpha]); continue; }
        put(X, Y, col);
      }
    }
    // подхваты с кисточкой
    const gold = rampA([233, 193, 74]);
    for (const side of [0, 1]) {
      const y = top + tie, x0 = side ? sx(WX + WW + 6) : sx(WX - 14);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) put(x0 + i, y + j, toneOf(gold, .75 - j * .15 + (i < 2 ? .1 : 0), i, j));
      const tx = side ? x0 + 2 : x0 + 13; for (let j = 4; j < 11; j++) for (let i = -1 - (j > 7 ? 1 : 0); i <= 1 + (j > 7 ? 1 : 0); i++) put(tx + i, y + j, toneOf(gold, .7 - (j - 4) * .06 - i * .08, i, j));
    }
    // ламбрекен
    if (VALANCE.has(k)) {
      const y0 = (WY - 7 - CY0) * 2 + 3, x0 = sx(WX - 17), x1 = sx(WX + WW + 17);
      for (let X = x0; X < x1; X++) { const ph = ((X - x0) % 22) / 22, d = 10 + Math.round(Math.sin(ph * Math.PI) * 6); for (let j = 0; j < d; j++) put(X, y0 + j, toneOf(R0, .62 + .25 * Math.cos(ph * Math.PI * 2) * .5 - j / d * .3, X, j)); put(X, y0 + d, toneOf(gold, .7, X, d)); }
    }
    // контур (селективный: снизу и справа темнее)
    const ink = hex(INK), soft = [90, 69, 96];
    const add = [];
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) if (buf[Y * W + X] && buf[Y * W + X][3] === 255) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = X + dx, ny = Y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && !buf[ny * W + nx]) add.push([nx, ny, dx < 0 || dy < 0 ? soft : ink]); }
    if (!lace) for (const [x, y, c] of add) if (!buf[y * W + x]) buf[y * W + x] = [...c, 255];
    // карниз с кольцами и наконечниками
    const rod = GOLD_ROD.has(k) ? gold : rampA([107, 67, 48]), ry = (WY - 7 - CY0) * 2;
    for (let X = sx(WX - 16); X < sx(WX + WW + 16); X++) { put(X, ry - 1, ink); for (let j = 0; j < 4; j++) put(X, ry + j, toneOf(rod, [.95, .72, .5, .3][j], X, j)); put(X, ry + 4, ink); }
    for (let X = sx(WX - 14) + 2; X < sx(WX + WW + 14); X += 7) { if (X > sx(WX - 1) && X < sx(WX + WW + 1)) continue; for (const [dx, dy] of [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2], [0, 3]]) put(X + dx, ry + 2 + dy, toneOf(rod, .3, X, dy)); }
    for (const fx of [sx(WX - 18), sx(WX + WW + 18) - 6]) for (let j = -3; j < 7; j++) for (let i = 0; i < 6; i++) { const u = (i - 2.5) / 3, v = (j - 1.5) / 4.5; if (u * u + v * v > 1) continue; put(fx + i, ry + j, toneOf(rod, .55 - u * .4 - v * .35, i, j)); }
    const cv = writeBuf(buf, W, H);
    const tw = []; if (LEG_C.has(k)) for (let n = 0; n < 40 && tw.length < 14; n++) { const X = hash(n, 1, 31) * W | 0, Y = hash(n, 2, 31) * H | 0, p = buf[Y * W + X]; if (p && p[3] === 255 && lum(p) < 90) tw.push([X / 2, Y / 2, n]); }
    return { cv, tw };
  }
  const curtainD = (k, data) => { let m = null; return (g, t) => {
    if (!m) m = makeCurtain(k, data);
    g.drawImage(m.cv, CX0, CY0, CWU, CHU);
    if (m.tw.length && t) for (const [x, y, n] of m.tw) { const s = Math.sin(t / 260 + n * 1.9); if (s < .35) continue; g.fillStyle = s > .8 ? '#FFFFFF' : '#FFE9A8'; g.fillRect(CX0 + x, CY0 + y, .5, .5); if (s > .8) { g.fillRect(CX0 + x - .5, CY0 + y, 1.5, .5); g.fillRect(CX0 + x, CY0 + y - .5, .5, 1.5); } }
  }; };

  // ---------- легендарные и светящиеся вещи ----------
  const PAD = 4; // запас вокруг вещи (единицы комнаты): свет, кисточки, лучи
  // найти холст, на котором рисует p, и его сдвиг: p(0,0,0,0) зовёт fillRect(bx, by, 0, 0) — перехватываем один вызов
  function grab(p) {
    const ps = [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D].filter(Boolean).map(c => c.prototype), sv = ps.map(q => q.fillRect); let got = null;
    ps.forEach(q => { q.fillRect = function (x, y) { got = [this, x, y]; }; });
    try { p(0, 0, 0, 0, 'rgba(0,0,0,0)'); } catch (e) { got = null; } finally { ps.forEach((q, i) => { q.fillRect = sv[i]; }); }
    return got;
  }
  function makeItem(def, orig, t, i, c, legend) {
    const W = (def.w + PAD * 2) * 2, H = (def.h + PAD * 2) * 2, cv = canvas(W, H), x = ctx2(cv);
    x.setTransform(2, 0, 0, 2, PAD * 2, PAD * 2);
    const pf = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
    try { orig(pf, t, i, c || { has: () => false }); } catch (e) { /* вещь без своего мира — пусто */ }
    let buf = readBuf(cv, W, H);
    const solid = p => p && p[3] > 200;
    // контур уже есть? (тёмная кайма снаружи)
    let edgeN = 0, darkN = 0;
    for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const p = buf[y * W + X]; if (!solid(p)) continue; const out = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !solid(buf[(y + dy) * W + X + dx])); if (out) { edgeN++; if (lum(p) < 75) darkN++; } }
    buf = relief(buf, W, H, 1, p => !solid(p));
    const at = (X, y) => X < 0 || y < 0 || X >= W || y >= H ? null : buf[y * W + X];
    let y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) if (solid(buf[y * W + X])) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
      const p = buf[y * W + X]; if (!solid(p)) continue;
      const v = (y - y0) / Math.max(1, y1 - y0); let q = p;
      if (!solid(at(X, y - 1)) || !solid(at(X - 1, y))) q = mix(q, HI, .22); else if (!solid(at(X, y + 1)) || !solid(at(X + 1, y))) q = mix(q, SH, .22);
      q = lit(q, .35 - v * .75, X, y);
      buf[y * W + X] = [...q, p[3]];
    }
    if (darkN < edgeN * .5 && def.dict === 'furn') { // контура нет — PPPix: снаружи, снизу и справа темнее; тонкие линии (провода, лучи) — без контура
      const ink = hex(INK), soft = [90, 69, 96], add = [];
      const thick = (X, y) => { let n = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (solid(at(X + i, y + j))) n++; return n >= 5; };
      for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) if (solid(buf[y * W + X]) && thick(X, y)) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!at(X + dx, y + dy) && X + dx >= 0 && y + dy >= 0 && X + dx < W && y + dy < H) add.push([X + dx, y + dy, dx < 0 || dy < 0 ? soft : ink]);
      for (const [X, y, col] of add) if (!buf[y * W + X]) buf[y * W + X] = [...col, 255];
    }
    if (legend) { const pts = []; for (let n = 0; n < 60 && pts.length < 5; n++) { const X = hash(n, i, 41) * W | 0, y = y0 + hash(n, 3, 41) * (y1 - y0) * .6 | 0; if (solid(at(X, y))) pts.push([X, y, n]); } return { cv: writeBuf(buf, W, H, cv), buf, W, H, pts }; }
    return { cv: writeBuf(buf, W, H, cv), buf, W, H, pts: null };
  }
  // запасной путь, если холст не найден: построчные отрезки через p
  function runs(m) { if (m.runs) return m.runs; const r = []; for (let y = 0; y < m.H; y++) { let x = 0; while (x < m.W) { const p = m.buf[y * m.W + x]; if (!p) { x++; continue; } let e = x + 1; while (e < m.W && m.buf[y * m.W + e] && same(m.buf[y * m.W + e], p) && m.buf[y * m.W + e][3] === p[3]) e++; r.push([x / 2 - PAD, y / 2 - PAD, (e - x) / 2, css(p)]); x = e; } } return (m.runs = r); }
  function itemD(def, orig, legend) {
    let kind = null; const cache = new Map();
    const d = (p, t, i, c) => {
      i = i || 0;
      if (kind == null) { const r = [0, 1733, 4111].map(tt => { const m = makeItem(def, orig, tt, i, null, false); return m.cv.toDataURL(); }); kind = r[0] === r[1] && r[1] === r[2] ? 'still' : 'anim'; }
      const dep = orig.length >= 4; // вещь смотрит на комнату (4-й аргумент) — без кэша
      const ck = i + ':' + (kind === 'still' ? 0 : Math.floor((t || 0) / 50));
      let m = !dep && cache.get(i + '');
      if (!m || m.k !== ck) { m = makeItem(def, orig, kind === 'still' ? 0 : t || 0, i, c, legend); m.k = ck; if (!dep) cache.set(i + '', m); }
      const gr = grab(p);
      if (gr) { const [g, bx, by] = gr; g.drawImage(m.cv, bx - PAD, by - PAD, m.W / 2, m.H / 2); }
      else for (const [x, y, w, col] of runs(m)) p(x, y, w, .5, col);
      if (m.pts && t) for (const [X, y, n] of m.pts) { const s = Math.sin(t / 300 + n * 2.3); if (s < .6) continue; const x = X / 2 - PAD, yy = y / 2 - PAD, col = s > .9 ? '#FFFFFF' : '#FFF3C4'; p(x, yy, .5, .5, col); if (s > .85) { p(x - .5, yy, 1.5, .5, col); p(x, yy - .5, .5, 1.5, col); } }
    };
    d.dict = def.dict; return d;
  }

  // ---------- регистрация ----------
  function build() {
    const PR = window.PPRoom; if (!PR || !PR.ROOM_KINDS) return false;
    const K = PR.ROOM_KINDS, part = { wall: {}, floor: {}, view: {}, curtain: {}, glow: {} };
    for (const k in K.wall) part.wall[k] = wallD(k, K.wall[k][1]);
    for (const k in K.floor) part.floor[k] = floorD(k, K.floor[k][1]);
    for (const k in K.view) part.view[k] = viewD(k, K.view[k][1]);
    for (const k in K.curtain) part.curtain[k] = curtainD(k, K.curtain[k]);
    const B = window.PPBirds, leg = new Set();
    if (B && B.LEGEND) B.LEGEND.forEach(x => { const [kd, k] = String(x).split('|'); if (kd === 'furn' || kd === 'deco') leg.add(kd + '|' + k); });
    const keys = new Set([...leg].map(x => x.split('|')[1]).concat(Object.keys(PR.GLOW || {})));
    for (const k of keys) {
      const dict = leg.has('deco|' + k) ? 'deco' : leg.has('furn|' + k) ? 'furn' : PR.defOf('furn', k) ? 'furn' : PR.defOf('deco', k) ? 'deco' : null;
      const def = dict && PR.defOf(dict, k); if (!def || typeof def.d !== 'function') continue;
      part.glow[k] = itemD({ w: def.w, h: def.h, dict }, def.d, leg.has(dict + '|' + k));
    }
    window.PPRoomSkinParts = window.PPRoomSkinParts || [];
    window.PPRoomSkinParts.push(part);
    window.PPRoomSkin2 = part; // для проверки и листа «было/стало»
    if (window.PPRoomSkinApply) window.PPRoomSkinApply();
    return true;
  }
  // room.js в layout грузится раньше (defer по порядку); если нет — после загрузки страницы
  if (!build()) document.addEventListener('DOMContentLoaded', () => { build(); }, { once: true });
})();
