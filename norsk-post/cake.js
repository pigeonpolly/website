/* Торт уровня: задуть свечку-цифру тапами → взрыв → протереть экран → диплом. Cake.open(host, {level, name, trial, done}) */
const Cake = {open(host, opt) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  host.innerHTML = `<div class="cake"><div class="dip" id="dip" inert><p>Pigeon Polly · Postkontoret</p><h1>Diplom</h1><div class="big">${opt.level}</div>
    <input id="dipname" aria-label="Имя в дипломе" maxlength="30"><p><b>har bestått nivå ${opt.level}</b><br>уровень ${opt.level} пройден</p><div class="polly" style="background-position:-416px -240px"></div>
    <p>${new Date().toLocaleDateString('ru', {day:'numeric', month:'long', year:'numeric'})}</p>${opt.trial ? '<p class="ru">Это образец. Настоящий ждёт в конце уровня.</p>' : ''}<button class="btn" id="dipok">Готово</button></div>
    <canvas id="ck"></canvas><canvas id="sm"></canvas><div class="hint" id="ht">Задуйте свечку!<br>Тапайте быстро</div><button class="x" id="cx">Закрыть</button></div>`;
  const $ = i => host.querySelector('#' + i), box = host.firstElementChild, ck = $('ck'), sm = $('sm'), c = ck.getContext('2d'), s = sm.getContext('2d', {willReadFrequently: true});
  const K = 4, W = Math.ceil(innerWidth / K), H = Math.ceil(innerHeight / K);
  ck.width = sm.width = W; ck.height = sm.height = H; $('dip').style.visibility = 'hidden'; $('dipname').value = opt.name || '';
  $('dipname').onchange = e => opt.rename && opt.rename(e.target.value.trim());
  let fire = 1, phase = 'blow', t = 0, puff = 0, smoke = [], raf, timer, alive = true, blown = 0;
  const end = () => { alive = false; cancelAnimationFrame(raf); clearInterval(timer); removeEventListener('keydown', key); opt.done(); };
  $('cx').onclick = end; $('dipok').onclick = end;
  const G = {A:['01110','11011','11011','11111','11011','11011','11011'], B:['11110','11011','11011','11110','11011','11011','11110'], C:['01111','11000','11000','11000','11000','11000','01111'], 1:['00110','01110','00110','00110','00110','00110','01111'], 2:['01110','11011','00011','00110','01100','11000','11111']};
  const R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const cx = Math.round(W / 2), by = Math.round(H * .8);
  function draw() {
    c.clearRect(0, 0, W, H); R(0, 0, W, H, '#6e2f45'); R(0, by - 4, W, H, '#4d2236');
    for (let i = 0; i < 26; i++) R((i * 53) % W, (i * 37) % (by - 10), 2, 2, i % 3 ? '#8c4259' : '#f0a24c');
    R(cx - 44, by + 6, 88, 4, '#fff'); R(cx - 36, by + 10, 72, 3, '#cfc6d6');
    const tier = (x, y, w, h, a, b) => { R(x, y, w, h, a); R(x + w * .72, y, w * .28, h, b); R(x, y + h * .5, w, 4, '#fff3dc'); R(x, y, w, 5, '#fffaf0'); for (let i = 0; i < w - 3; i += 7) R(x + i, y + 5, 4, 2 + (i * 5) % 7, '#fffaf0'); };
    tier(cx - 38, by - 26, 76, 32, '#e58a86', '#cf6d70'); tier(cx - 26, by - 50, 52, 25, '#f3b0a2', '#df9189');
    for (let i = 0; i < 6; i++) { R(cx - 35 + i * 13, by - 30, 5, 5, '#c8402f'); R(cx - 34 + i * 13, by - 30, 1, 1, '#fff'); R(cx - 33 + i * 13, by - 32, 2, 2, '#4f8a57'); }
    [...opt.level].forEach((l, n) => {
      const x = cx - 22 + n * 24, y = by - 79; G[l].forEach((r, j) => [...r].forEach((b, i) => { if (+b) { R(x + i * 4, y + j * 4, 4, 4, (i + j) % 3 ? '#ffd166' : '#fff3c4'); R(x + i * 4 + 3, y + j * 4, 1, 4, '#d99a2b'); } }));
      R(x + 9, y - 4, 2, 4, '#1d1a33');
      if (fire > 0 && phase === 'blow') { const f = fire * (1 + .12 * Math.sin(t / 4 + n)), lean = puff * 7, h = 20 * f + 2; for (let k = 0; k < h; k++) { const q = k / h, w = (1 - q) * 9 * f * (q < .25 ? .6 + q * 1.6 : 1); R(x + 10 - w / 2 + lean * q * q, y - 5 - k, Math.max(1, w), 1, q < .35 ? '#fff3c4' : q < .7 ? '#ffb02e' : '#f0642f'); } }
    });
    smoke = smoke.filter(p => p.l > 0); smoke.forEach(p => { p.y -= .5; p.x += Math.sin(p.l / 6) * .4; p.l--; R(p.x, p.y, 3, 3, '#d8c8d2'); });
  }
  function loop() { if (!alive) return; t++; puff *= .88; if (phase === 'blow' && fire < 1) fire = Math.min(1, fire + .0022); draw(); raf = requestAnimationFrame(loop); }
  function blow() {
    if (phase !== 'blow') return; blown++; puff = 1; fire -= .062;
    if (fire > .06) { $('ht').textContent = fire > .65 ? 'Ещё! Дуйте сильнее' : fire > .3 ? 'Почти! Не останавливайтесь' : 'Ещё чуть-чуть!'; return; }
    fire = 0; phase = 'wait'; for (let i = 0; i < 40; i++) smoke.push({x: cx - 14 + (i % 2) * 24, y: by - 84 - i % 9, l: 25 + i}); $('ht').textContent = 'Ура! …а что это тикает?';
    setTimeout(boom, 1300);
  }
  const COL = ['#fffaf0', '#fffaf0', '#fff0d2', '#f3b0a2', '#e58a86', '#c8402f', '#ffd166'];
  function splat(x, y, r, f) {
    s.fillStyle = f; const n = 9 + r / 3;
    const disc = (a, b, q) => { for (let j = -q; j <= q; j++) { const w = Math.sqrt(q * q - j * j); s.fillRect(Math.round(a - w), Math.round(b + j), Math.round(2 * w), 1); } };
    disc(x, y, r); for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, d = r * (.8 + Math.random() * .7); disc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * (.12 + Math.random() * .3)); }
    for (let i = 0; i < 2; i++) { const a = x - r * .6 + Math.random() * r * 1.2, l = r * (.8 + Math.random() * 1.2); s.fillRect(Math.round(a), Math.round(y), 3, Math.round(l)); disc(a + 1.5, y + l, 2.5); }
    if (f === '#fffaf0') { s.fillStyle = '#eadfce'; s.fillRect(Math.round(x - r * .4), Math.round(y + r * .55), Math.round(r * .9), 2); }
  }
  function boom() {
    if (!alive) return; phase = 'boom'; if (!calm) box.classList.add('shake'); let n = 0; const all = 46, big = Math.max(W, H) / 7;
    timer = setInterval(() => {
      for (let k = 0; k < 3 && n < all; k++, n++) { const g = 6, q = n % (g * 7), x = ((q % g) + Math.random()) / g * W, y = (Math.floor(q / g) + Math.random()) / 7 * H; splat(x, y, big * (.65 + Math.random() * .4), COL[Math.floor(Math.random() * (n < 26 ? 4 : 7))]); }
      if (n >= all) { clearInterval(timer);
        const d = s.getImageData(0, 0, W, H), a = d.data; for (let i = 0; i < a.length; i += 4) if (!a[i + 3]) { a[i] = 255; a[i + 1] = 240; a[i + 2] = 210; a[i + 3] = 255; } s.putImageData(d, 0, 0);
        alive = true; cancelAnimationFrame(raf); ck.remove(); phase = 'wipe'; $('dip').style.visibility = ''; $('ht').classList.add('wp'); $('ht').textContent = 'Ой! Протрите экран пальцем'; $('cx').textContent = 'Взять салфетку'; $('cx').onclick = clean; }
    }, 45);
  }
  let last = null, moves = 0;
  const clean = () => { if (phase !== 'wipe') return; phase = 'done'; $('ht').remove(); sm.style.transition = 'opacity .6s'; sm.style.opacity = 0; sm.style.pointerEvents = 'none'; $('dip').inert = false; $('cx').remove(); setTimeout(() => sm.remove(), 650); };
  function wipe(e) {
    const p = {x: e.clientX / K, y: e.clientY / K}; if (!last) last = p; const dx = p.x - last.x, dy = p.y - last.y, L = Math.hypot(dx, dy) || 1, st = Math.ceil(L / 2);
    s.globalCompositeOperation = 'destination-out';
    for (let i = 0; i <= st; i++) for (let o = -13; o <= 13; o++) { s.fillStyle = `rgba(0,0,0,${(o + 40) % 5 === 0 ? .1 : .55})`; const px = last.x + dx * i / st - dy / L * o, py = last.y + dy * i / st + (L > 1 ? dx / L : 1) * o; s.fillRect(Math.round(px) - 1, Math.round(py) - 1, 3, 3); }
    s.globalCompositeOperation = 'source-over'; last = p;
    if (++moves % 12 === 0) { const a = s.getImageData(0, 0, W, H).data; let z = 0, m = 0; for (let i = 3; i < a.length; i += 28) { m++; if (a[i] < 110) z++; } if (moves > 30) $('ht').style.opacity = 0; if (z / m > .6) clean(); }
  }
  box.addEventListener('pointerdown', e => { if (e.target.closest('button,input')) return; if (phase === 'blow') blow(); else if (phase === 'wipe') { last = null; wipe(e); } });
  box.addEventListener('pointermove', e => { if (phase === 'wipe' && (e.buttons || e.pointerType === 'mouse')) wipe(e); });
  const key = e => { if (e.key === ' ' && phase === 'blow' && e.target.tagName !== 'BUTTON') { e.preventDefault(); blow(); } }; addEventListener('keydown', key);
  loop();
}};
