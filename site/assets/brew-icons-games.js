// ВРЕМЕННЫЕ иконки ингредиентов 16×16 для доски игр кабинета зельевара (часть Г, docs/brew.md).
// Настоящие иконки рисует часть «brew-icons.js» (window.PPBrewIcons); пока её нет — brew-games.js берёт эти: (window.PPBrewIcons || window.PPBrewIconsTmp).
// Простые формы на PPPix (объём blob+tone, контур INK), по форме и цвету на ингредиент. Когда brew-icons.js появится — этот файл убрать (и строку в bird.html).
(function () {
  const X = window.PPPix; if (!X) return;
  // id → [форма, цвет, акцент]
  const M = {
    amanita: ['shroom', '#D8563E', '#FFF6DA'], pumpkin: ['orb', '#F08A24', '#5E8A3A'], web: ['star', '#C9C3D6', '#9A93A8'], bat: ['wing', '#5B4A6B', '#8E7BA8'], eye: ['orb', '#E8E2D0', '#4A9A6A'],
    mandrake: ['root', '#B8875A', '#6FAF4A'], moon: ['dust', '#C9C3F0', '#FFF3A8'], feather: ['feather', '#B89A78', '#E8D8B8'], bone: ['stick', '#EDE3C8', '#C9B994'], candle: ['candle', '#F4E6C8', '#F2C230'],
    garlic: ['orb', '#F2ECDD', '#C9B9A0'], pepper: ['drop', '#D8402E', '#5E8A3A'], frog: ['orb', '#7FBF5A', '#2E5A3A'], clover: ['leaf', '#4FA65A', '#2E6A3A'], star: ['star', '#F2C230', '#FFF3A8'],
    apple: ['orb', '#C8343A', '#6B4330'], candy: ['sweet', '#EE7DB0', '#FFF6DA'], choco: ['bar', '#7A4A30', '#B88A5A'], milk: ['cup', '#F4F4F0', '#9AC8E8'], honey: ['cup', '#E9A83A', '#FFE08A'], cookie: ['orb', '#C8904A', '#6B4330'],
    snow: ['star', '#E8F4FF', '#9AC8E8'], icicle: ['drop', '#BFE6F5', '#FFFFFF'], pine: ['leaf', '#3E7A4E', '#6FAF4A'], mitten: ['orb', '#C8343A', '#F4E6C8'], bell: ['bell', '#E9C14A', '#FFF3A8'],
    scarf: ['stick', '#D8563E', '#F4E6C8'], snowman: ['drop', '#F08A24', '#FFF6DA'], tea: ['cup', '#8FB06A', '#F4E6C8'], salt: ['dust', '#F4F4F0', '#C9C3D6'], log: ['stick', '#8C5A3C', '#D9A06A'],
    tree: ['leaf', '#2E7A4E', '#F2C230'], ribbon: ['sweet', '#C8343A', '#F2C230'], deer: ['root', '#A8784A', '#E8D8B8'], owlw: ['feather', '#E8E2D0', '#C9B994'], comet: ['star', '#9BE0F0', '#FFF3A8'],
    tangerine: ['orb', '#F08A24', '#4FA65A'], cupcake: ['cake', '#EE7DB0', '#C8904A'], hotcoco: ['cup', '#8C5A3C', '#FFF6DA'], lolly: ['sweet', '#E07BD0', '#8FD06A'], pie: ['cake', '#D9A06A', '#C8343A'], cake: ['cake', '#FFF6DA', '#EE7DB0'],
    tulip: ['flower', '#E0506A', '#4FA65A'], daisy: ['flower', '#FFFDF6', '#F2C230'], sakura: ['flower', '#F4A8C0', '#FFF6DA'], sprout: ['leaf', '#8FD06A', '#4FA65A'], butterfly: ['wing', '#7FA3E8', '#F2C230'],
    ladybug: ['orb', '#D8402E', '#2A1B2E'], rainbow: ['dust', '#E07BD0', '#8FD06A'], drop: ['drop', '#6FB0E8', '#C8F0FF'], bee: ['orb', '#F2C230', '#2A1B2E'], snail: ['orb', '#C8904A', '#E8D8B8'],
    egg: ['drop', '#9AD8C8', '#F4A8C0'], nest: ['stick', '#A8784A', '#D9A06A'], worm: ['root', '#E89AA0', '#F4C8C8'], kite: ['star', '#E07B5A', '#7FA3E8'], cloud: ['dust', '#F4F4FA', '#C9C3D6'],
    strawberry: ['drop', '#D8402E', '#4FA65A'], cherry: ['orb', '#B8203A', '#4FA65A'], pancake: ['cake', '#E9B86A', '#F2C230'], waffle: ['bar', '#E9B86A', '#C8904A'], pudding: ['cake', '#F2C230', '#8C5A3C'], croissant: ['root', '#E0A050', '#FFF3A8'],
    sun: ['star', '#F2C230', '#FFF3A8'], shell: ['orb', '#F4C8B0', '#E89A80'], wave: ['drop', '#4A9AD8', '#E8F4FF'], crab: ['wing', '#E05A3A', '#FFC8A0'], palm: ['leaf', '#4FA65A', '#A8784A'],
    cactus: ['root', '#5FA65A', '#FFF6DA'], sunflower: ['flower', '#F2C230', '#6B4330'], fish: ['wing', '#6FB0E8', '#C8F0FF'], coral: ['root', '#F07A80', '#FFC8C8'], sand: ['dust', '#E9C88A', '#C8A060'],
    compass: ['orb', '#C9C3D6', '#D8402E'], strawhat: ['bell', '#E9C88A', '#D8563E'], shades: ['bar', '#2A2A3A', '#6FB0E8'], spark: ['drop', '#F08A24', '#F2C230'], dolphin: ['wing', '#7FA3C8', '#E8F4FF'],
    watermelon: ['orb', '#4FA65A', '#E0506A'], icecream: ['cake', '#F4C8D8', '#C8904A'], peach: ['orb', '#F4A880', '#4FA65A'], lemonade: ['cup', '#F2E05A', '#FFF6DA'], sherbet: ['sweet', '#F4A8C0', '#FFF3A8'], pineapple: ['drop', '#F2C230', '#4FA65A'],
  };
  const tone = (g, c) => (tt, u, v, x, y) => g.tone(X.ramp(c), tt, x, y);
  const F = {
    orb(g, c, a) { g.blob(8, 9, 5.5, 5.2, tone(g, c)); g.rect(7, 2, 2, 2, a); },
    shroom(g, c, a) { g.rect(6, 9, 4, 5, '#F4E6C8'); g.rect(9, 9, 1, 5, '#D9BE8E'); g.blob(8, 7, 6.5, 4, (t, u, v, x, y) => v > .5 ? null : g.tone(X.ramp(c), t, x, y)); g.put(5, 5, a); g.put(10, 4, a); g.put(8, 6, a); },
    star(g, c, a) { const P = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 2.6 : 6.4, an = -Math.PI / 2 + i * Math.PI / 5; P.push([8 + r * Math.cos(an), 8.5 + r * Math.sin(an)]); }
      for (let y = 1; y < 16; y++) for (let x = 1; x < 16; x++) { let ins = false; for (let i = 0, j = 9; i < 10; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; }
        if (ins) g.put(x, y, x + y < 14 ? a : x + y > 18 ? X.ramp(c).sh : c); } },
    drop(g, c, a) { g.blob(8, 10, 5, 4.6, tone(g, c)); for (let k = 0; k < 4; k++) g.rect(8 - (3 - k) * .5 - .5, 2 + k, 1 + (3 - k > 1 ? 1 : 0) + k * .5, 1, c); g.rect(7, 2, 2, 1, a); g.put(6, 8, '#FFFDF6'); },
    leaf(g, c, a) { g.blob(8, 8, 3.6, 6.4, tone(g, c)); g.line(8, 2, 8, 15, a); g.line(8, 8, 5, 6, a); g.line(8, 10, 11, 8, a); },
    dust(g, c, a) { g.blob(8, 10, 5, 4.5, tone(g, '#C9A07A')); g.rect(6, 4, 4, 2, '#8C5A3C'); g.rect(5, 6, 6, 1, '#6B4330'); g.put(4, 2, a); g.put(12, 3, c); g.put(10, 1, a); g.put(7, 10, c); g.put(10, 12, a); },
    feather(g, c, a) { for (let k = 0; k < 11; k++) { const x = 4 + k * .8, y = 13 - k; g.rect(x - 2, y, 4, 1, k % 3 ? c : a); } g.line(3, 15, 12, 2, X.ramp(c).dk); },
    stick(g, c, a) { g.blob(8, 8, 6.5, 2.6, tone(g, c)); g.put(2, 8, a); g.put(14, 8, a); g.rect(5, 7, 1, 1, a); g.rect(10, 9, 1, 1, a); },
    candle(g, c, a) { g.rect(5, 6, 6, 9, c); g.rect(9, 6, 2, 9, X.ramp(c).sh); g.rect(5, 6, 1, 9, X.ramp(c).hi); g.put(8, 5, '#2A1B2E'); g.blob(8, 3, 1.6, 2.4, () => a); },
    sweet(g, c, a) { g.blob(8, 8, 3.6, 3.6, tone(g, c)); g.rect(1, 6, 3, 4, a); g.rect(12, 6, 3, 4, a); g.put(7, 7, '#FFFDF6'); },
    bar(g, c, a) { g.rect(3, 4, 10, 9, c); for (let x = 3; x < 13; x += 3) g.rect(x, 4, 1, 9, X.ramp(c).sh); for (let y = 4; y < 13; y += 3) g.rect(3, y, 10, 1, X.ramp(c).sh); g.rect(3, 4, 10, 1, a); },
    cup(g, c, a) { g.rect(3, 6, 8, 8, '#F4E6C8'); g.rect(9, 6, 2, 8, '#D9BE8E'); g.rect(11, 8, 2, 1, '#F4E6C8'); g.rect(12, 8, 1, 4, '#F4E6C8'); g.rect(11, 11, 2, 1, '#F4E6C8'); g.rect(4, 6, 6, 2, c); g.put(5, 6, a); g.put(6, 3, a); g.put(7, 2, a); g.put(8, 4, a); },
    cake(g, c, a) { g.rect(3, 9, 10, 5, a); g.rect(3, 9, 10, 1, X.ramp(a).hi); g.blob(8, 8, 5, 3, tone(g, c)); g.put(8, 3, '#C8343A'); g.put(8, 4, '#C8343A'); },
    flower(g, c, a) { for (const [dx, dy] of [[0, -3], [3, 0], [0, 3], [-3, 0]]) g.blob(8 + dx, 7 + dy, 2.4, 2.4, tone(g, c)); g.rect(7, 6, 2, 2, a === '#4FA65A' ? '#F2C230' : a); g.line(8, 11, 8, 15, '#4FA65A'); },
    wing(g, c, a) { g.blob(8, 9, 6, 3.6, tone(g, c)); g.put(4, 8, '#2A1B2E'); g.line(9, 7, 13, 10, a); g.put(14, 6, c); g.put(15, 5, c); g.put(14, 12, c); g.put(15, 13, c); },
    bell(g, c, a) { g.blob(8, 9, 5, 5, (t, u, v, x, y) => v < -.9 ? null : g.tone(X.ramp(c), t, x, y)); g.rect(2, 12, 12, 2, X.ramp(c).sh); g.rect(7, 3, 2, 1, a); g.put(8, 14, '#2A1B2E'); },
    root(g, c, a) { g.blob(8, 9, 3.4, 5, tone(g, c)); g.line(6, 13, 4, 15, c); g.line(10, 13, 12, 15, c); g.rect(6, 2, 1, 3, a); g.rect(9, 2, 1, 3, a); g.put(8, 3, a); },
  };
  const cache = new Map();
  // canvas 16×16 (масштабировать CSS-ом, image-rendering: pixelated)
  function icon(id) {
    if (cache.has(id)) return clone(cache.get(id));
    const [f, c, a] = M[id] || ['orb', '#9A93A8', '#F4F0FA'], g = X.grid(16, 16);
    F[f](g, c, a); g.outline(X.INK, X.ramp(c).ol);
    const cv = g.canvas(); cache.set(id, cv); return clone(cv);
  }
  const clone = cv => { const c = document.createElement('canvas'); c.width = c.height = 16; c.getContext('2d').drawImage(cv, 0, 0); return c; };
  window.PPBrewIconsTmp = { icon, has: id => !!M[id], tmp: true };
})();
