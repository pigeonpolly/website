// Музыка кабинета зельевара (docs/brew.md → «Музыка»): свой ретро-чиптюн на WebAudio, без файлов.
// Две петли — «Вечер у котла» (ля минор, с 17 до 7 по Риге) и «Утро у окна» (до мажор, днём) — и джинглы sfx(name).
// Звук — только после жеста; кнопка — маленький пиксельный динамик в HUD; вкл/выкл — localStorage; пауза, когда вкладка
// браузера скрыта или вкладка «Кабинет зельевара» не открыта. API: mount(roomApi), play(), stop(), sfx(name), toggle(), on().
(function () {
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  const T = { on: ['Music: on', 'Музыка: вкл', 'Mūzika: ieslēgta'], off: ['Music: off', 'Музыка: выкл', 'Mūzika: izslēgta'] };
  const KEY = 'pp-brew-sound', VOL = 0.22; // громкость по умолчанию — тихо
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const hz = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); const s = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); return 440 * Math.pow(2, (12 * (+m[3] + 1) + s - 69) / 12); };
  const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = { Am: [57, 0, 3, 7], F: [53, 0, 4, 7], C: [48, 0, 4, 7], G: [55, 0, 4, 7], Dm: [50, 0, 3, 7], E: [52, 0, 4, 7], Em: [52, 0, 3, 7] }; // корень (midi) и ступени

  // ===== Мелодии (свои). Такт — 8 восьмых: нота, «-» тянуть, «.» пауза =====
  const SONGS = {
    evening: { // «Вечер у котла»: колыбельная в ля миноре, лёгкий свинг, 86 ударов — 16 тактов ≈ 45 с
      bpm: 86, swing: .14, arpFrom: 4, drumFrom: 2, bass: 'slow', drum: 'soft',
      chords: 'Am F C G Am F Dm E F G Em Am Dm E Am Am'.split(' '),
      mel: ['E5 - - C5 A4 - B4 C5', 'D5 - C5 - A4 - - -', 'G4 - C5 - E5 - D5 C5', 'D5 - - - B4 - . .',
        'E5 - - A5 G5 - E5 -', 'F5 - E5 - C5 - A4 -', 'D5 - F5 - A5 - G5 F5', 'E5 - - - G#4 - B4 -',
        'C5 - A4 - C5 - F5 -', 'D5 - B4 - D5 - G5 -', 'E5 - G5 - B5 - A5 G5', 'A5 - - - E5 - . .',
        'F5 - E5 - D5 - A4 -', 'B4 - C5 - D5 - G#4 -', 'A4 - - - C5 - E5 -', 'A4 - - - - - . .'],
    },
    day: { // «Утро у окна»: до мажор, бодрее, 104 удара — 16 тактов ≈ 37 с
      bpm: 104, swing: .06, arpFrom: 0, drumFrom: 0, bass: 'bounce', drum: 'day',
      chords: 'C Am F G C Am Dm G F G Em Am F G C C'.split(' '),
      mel: ['G4 - C5 - E5 - G5 -', 'A5 - G5 - E5 - - -', 'F5 - A5 - G5 F5 E5 -', 'D5 - - - . . G4 -',
        'C5 - E5 G5 C6 - B5 -', 'A5 - E5 - C5 - - -', 'D5 E5 F5 - A5 - F5 -', 'G5 - - - D5 - B4 -',
        'A4 - C5 - F5 - E5 -', 'D5 - G5 - - - F5 -', 'E5 - G5 - B4 - E5 -', 'C5 - - - A4 - . .',
        'F5 - E5 - D5 - C5 -', 'D5 - - G5 F5 - D5 -', 'E5 - D5 - C5 - G4 -', 'C5 - - - - - . .'],
    },
  };
  // мелодия → события по шестнадцатым: {at, f, len}
  for (const s of Object.values(SONGS)) {
    const tok = s.mel.join(' ').split(/\s+/); s.steps = tok.length * 2; s.notes = [];
    tok.forEach((x, i) => { if (x === '-' || x === '.') return; let n = 1; while (tok[i + n] === '-') n++; s.notes.push({ at: i * 2, f: hz(x), len: n * 2 }); });
  }
  const songFor = () => { const r = window.PPPix ? window.PPPix.riga() : { hour: new Date().getHours() }; return r.hour >= 7 && r.hour < 17 ? 'day' : 'evening'; };

  // ===== Инструменты (работают и в OfflineAudioContext — для проверки) =====
  const cache = new WeakMap();
  function kit(ctx) {
    let k = cache.get(ctx); if (k) return k;
    const pulse = duty => { const n = 32, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * duty); return ctx.createPeriodicWave(re, im); };
    const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = nb.getChannelData(0); let seed = 7;
    for (let i = 0; i < d.length; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; d[i] = seed / 0x3fffffff - 1; }
    // общий путь: голоса → музыка/эффекты → мягкий фильтр → компрессор → громкость
    const master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .2;
    const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 5200; soft.Q.value = .5;
    const music = ctx.createGain(), sfx = ctx.createGain(); music.gain.value = .8; sfx.gain.value = 2.2;
    const echo = ctx.createDelay(1), fb = ctx.createGain(), eLp = ctx.createBiquadFilter(), eOut = ctx.createGain();
    fb.gain.value = .28; eLp.type = 'lowpass'; eLp.frequency.value = 2200; eOut.gain.value = .35;
    echo.connect(eLp); eLp.connect(fb); fb.connect(echo); eLp.connect(eOut); eOut.connect(soft);
    music.connect(soft); sfx.connect(soft); soft.connect(comp); comp.connect(master); master.connect(ctx.destination);
    k = { master, music, sfx, echo, noise: nb, w: { p12: pulse(.125), p25: pulse(.25), p50: pulse(.5) } };
    cache.set(ctx, k); return k;
  }
  // нота: волна (p12/p25/p50 или triangle/sine), частота, время, длительность, громкость; slide — куда съехать, vib — вибрато
  function tone(ctx, out, wave, f, t, dur, vol, o = {}) {
    const K = kit(ctx), osc = ctx.createOscillator(), g = ctx.createGain();
    if (K.w[wave]) osc.setPeriodicWave(K.w[wave]); else osc.type = wave;
    osc.frequency.setValueAtTime(f, t);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(o.slide, t + (o.slideT || dur));
    if (o.vib && dur > .3) { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + .25); lfo.connect(lg); lg.connect(osc.frequency); lfo.start(t); lfo.stop(t + dur + .1); }
    const a = o.a || .008, r = Math.min(o.r || .06, dur * .6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol * (o.sus || .75), t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0, t + dur);
    osc.connect(g); g.connect(out); if (o.send) g.connect(o.send);
    osc.start(t); osc.stop(t + dur + .02);
  }
  function hiss(ctx, out, t, dur, vol, type, f, q, f2) {
    const K = kit(ctx), s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = K.noise; s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q || 1;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
  }
  const kick = (ctx, out, t, vol) => tone(ctx, out, 'sine', 130, t, .16, vol, { slide: 42, slideT: .12, a: .002, r: .08, sus: .6 });

  // один шаг (шестнадцатая) песни — всё, что звучит на нём
  function step(ctx, s, i, t) {
    const K = kit(ctx), out = K.music, sd = 60 / s.bpm / 4, bar = Math.floor(i / 16), b = i % 16;
    const ch = CH[s.chords[bar]], root = ch[0], tri = [root + ch[1], root + ch[2], root + ch[3]];
    // мелодия: квадрат 25 % с эхом и вибрато
    for (const n of s.notes) if (n.at === i) tone(ctx, out, 'p25', n.f, t, n.len * sd * .96, .16, { send: K.echo, vib: 1, a: .01, r: .09 });
    // бас: треугольник
    const B = s.bass === 'slow' ? { 0: [0, 6], 6: [7, 2], 8: [12, 4], 12: [7, 4] } : { 0: [0, 2], 4: [12, 2], 8: [7, 2], 12: [12, 2] };
    if (B[b]) tone(ctx, out, 'triangle', midiHz(root - 12 + B[b][0]), t, B[b][1] * sd * .92, .3, { a: .005, r: .05, sus: .85 });
    // арпеджио: тихие искорки 12,5 %
    if (bar >= s.arpFrom) { const up = [0, 1, 2, 1][b % 4] + (b % 8 >= 4 ? 3 : 0), m = tri[up % 3] + 12 * (Math.floor(up / 3) + (s.bass === 'slow' ? 0 : 1)); tone(ctx, out, 'p12', midiHz(m), t, sd * .7, s.bass === 'slow' ? .035 : .04, { a: .003, r: .03 }); }
    // ударные из шума: мягко
    if (bar >= s.drumFrom) {
      if (s.drum === 'soft') {
        if (b === 0 || b === 10) kick(ctx, out, t, b ? .22 : .34);
        if (b === 8) hiss(ctx, out, t, .12, .08, 'bandpass', 1900, 1.2);
        if (b % 4 === 2) hiss(ctx, out, t, .035, .05, 'highpass', 7500);
        if (b % 4 === 0 && b) hiss(ctx, out, t, .02, .025, 'highpass', 9000);
      } else {
        if (b === 0 || b === 8 || b === 11) kick(ctx, out, t, b === 11 ? .2 : .32);
        if (b === 4 || b === 12) hiss(ctx, out, t, .1, .09, 'bandpass', 2200, 1.1);
        if (b % 2 === 0) hiss(ctx, out, t, .03, b % 4 === 2 ? .05 : .03, 'highpass', 8000);
      }
    }
  }
  const swing = (s, i) => i % 4 === 2 ? s.swing * 60 / s.bpm / 2 : 0; // свинг: слабые восьмые чуть позже

  // ===== Джинглы =====
  const JING = {
    click: (c, o, t) => tone(c, o, 'p50', 1250, t, .035, .1, { slide: 880, a: .002, r: .02 }),
    brew: (c, o, t) => { ['C5', 'E5', 'G5', 'C6'].forEach((n, i) => tone(c, o, 'p25', hz(n), t + i * .07, .09, .16, { a: .003 })); tone(c, o, 'p50', hz('E6'), t + .3, .25, .1, { vib: 1 }); tone(c, o, 'triangle', hz('G6'), t + .34, .4, .12); return .8; },
    rare: (c, o, t) => {
      const K = kit(c); ['C5', 'E5', 'G5', 'B5', 'C6', 'E6', 'G6', 'B6'].forEach((n, i) => tone(c, o, 'p25', hz(n), t + i * .06, .1, .13, { send: K.echo }));
      for (let i = 0; i < 8; i++) tone(c, o, 'triangle', hz(i % 2 ? 'E7' : 'C7'), t + .55 + i * .055, .05, .07);
      tone(c, o, 'p50', hz('C6'), t + 1, .7, .12, { vib: 1, send: K.echo }); tone(c, o, 'triangle', hz('C4'), t + 1, .7, .2); return 1.9;
    },
    fail: (c, o, t) => { [['G4', 0], ['F#4', .16], ['F4', .32]].forEach(([n, d]) => tone(c, o, 'p50', hz(n), t + d, .14, .11)); tone(c, o, 'p50', hz('E4'), t + .48, .5, .11, { slide: hz('B3'), slideT: .45 }); hiss(c, o, t + .5, .25, .05, 'lowpass', 900); return 1.1; },
    level: (c, o, t) => {
      [['G4', 0, .1], ['C5', .1, .1], ['E5', .2, .1], ['G5', .3, .22], ['E5', .55, .1], ['G5', .66, .6]].forEach(([n, d, l]) => tone(c, o, 'p25', hz(n), t + d, l, .16, { vib: 1 }));
      tone(c, o, 'triangle', hz('C3'), t, .3, .28); tone(c, o, 'triangle', hz('G3'), t + .3, .25, .28); tone(c, o, 'triangle', hz('C4'), t + .66, .6, .28);
      kick(c, o, t, .3); kick(c, o, t + .66, .3); hiss(c, o, t + .66, .4, .06, 'highpass', 6000); return 1.4;
    },
    wash: (c, o, t) => { hiss(c, o, t, .55, .12, 'bandpass', 500, 2, 3200); [0, .18, .33].forEach((d, i) => tone(c, o, 'sine', 380 + i * 90, t + .2 + d, .1, .14, { slide: 900 + i * 150, a: .004 })); return .7; },
  };

  // ===== Плеер =====
  let ctx = null, K = null, held = false, enabled = true, active = false, unlocked = false, playing = false, room = null, btn = null;
  let song = null, pos = 0, nextT = 0, timer = 0, suspendT = 0;
  try { enabled = localStorage.getItem(KEY) !== '0'; } catch (e) {}
  const want = () => !held && enabled && active && unlocked && !document.hidden;
  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); K = kit(ctx); return ctx;
  }
  function tick() {
    if (!playing || !ctx) return;
    while (nextT < ctx.currentTime + .3) {
      if (pos >= song.steps) { pos = 0; song = SONGS[songFor()]; }
      step(ctx, song, pos, nextT + swing(song, pos));
      const sd = 60 / song.bpm / 4; nextT += sd; pos++;
    }
  }
  function play() {
    if (!ensure()) return;
    unlocked = true;
    if (playing || !want()) return;
    clearTimeout(suspendT);
    ctx.resume().then(() => {
      if (playing || !want()) return;
      playing = true; if (!song) song = SONGS[songFor()];
      nextT = ctx.currentTime + .08;
      const g = K.master.gain; g.cancelScheduledValues(ctx.currentTime); g.setValueAtTime(g.value, ctx.currentTime); g.linearRampToValueAtTime(VOL, ctx.currentTime + 2.5);
      tick(); timer = setInterval(tick, 60);
    }).catch(() => {});
  }
  function stop() {
    if (!ctx || !playing) return;
    playing = false; clearInterval(timer);
    const g = K.master.gain; g.cancelScheduledValues(ctx.currentTime); g.setValueAtTime(g.value, ctx.currentTime); g.linearRampToValueAtTime(0, ctx.currentTime + .6);
    clearTimeout(suspendT); suspendT = setTimeout(() => { if (!playing && ctx) ctx.suspend().catch(() => {}); }, 800);
  }
  const sync = () => { if (want()) play(); else stop(); };
  function sfx(name) {
    const f = JING[name]; if (!f || !enabled || !unlocked || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + .01;
    if (!playing) { K.master.gain.cancelScheduledValues(t); K.master.gain.setValueAtTime(VOL, t); } // музыка на паузе — эффекты всё равно слышно
    const len = f(ctx, K.sfx, t) || .1;
    if (len > .3) { const m = K.music.gain; m.cancelScheduledValues(t); m.setValueAtTime(m.value, t); m.linearRampToValueAtTime(.3, t + .05); m.setValueAtTime(.3, t + len); m.linearRampToValueAtTime(.8, t + len + .6); } // музыка притихает под джингл
  }

  // ===== Пиксельная кнопка-динамик =====
  function icon(on) {
    const X = window.PPPix, c = document.createElement('canvas');
    const rows = on
      ? ['.....k......', '....kk...w..', '...kyk....w.', 'kkkyyk.w..w.', 'khyyyk..w..w', 'kyyyyk..w..w', 'kyyyyk..w..w', 'kddyyk.w..w.', 'kkkddk....w.', '...kdk...w..', '....kk......', '.....k......']
      : ['.....k......', '....kk......', '...kyk......', 'kkkyyk......', 'khyyyk.r...r', 'kyyyyk..r.r.', 'kyyyyk...r..', 'kddyyk..r.r.', 'kkkddk.r...r', '...kdk......', '....kk......', '.....k......'];
    if (!X) { c.width = 1; c.height = 1; return c; }
    const r = X.ramp('#E9C14A'), g = X.grid(12, 12);
    g.stamp(rows, 0, 0, { k: X.INK, y: r.base, h: r.hi, d: r.sh, w: '#6B2E4E', r: '#B8452E' });
    return g.canvas();
  }
  function paintBtn() {
    if (!btn) return;
    const lab = enabled ? T.on[L] : T.off[L];
    btn.title = lab; btn.setAttribute('aria-label', lab); btn.setAttribute('aria-pressed', String(enabled));
    btn.replaceChildren(icon(enabled));
  }
  function toggle() {
    enabled = !enabled;
    try { localStorage.setItem(KEY, enabled ? '1' : '0'); } catch (e) {}
    paintBtn();
    if (enabled) { held = false; ensure(); unlocked = true; sync(); setTimeout(() => sfx('click'), 120); } else stop();
  }
  function css() {
    if (document.getElementById('brw-snd-css')) return;
    const s = document.createElement('style'); s.id = 'brw-snd-css';
    s.textContent = '.brw-snd{position:absolute;right:1.4%;top:2.5%;width:34px;height:34px;display:grid;place-items:center;border:0;padding:0;cursor:pointer;background:#F4E6C8;'
      + 'box-shadow:0 0 0 2px #2A1B2E,inset 0 -3px 0 #D9BE8E,inset 0 2px 0 #FFF6DA,3px 3px 0 2px rgba(42,27,46,.4)}.brw-snd:hover{transform:translateY(-1px)}'
      + '.brw-snd:active{transform:translateY(1px)}.brw-snd:focus-visible{outline:3px solid #E9C14A;outline-offset:3px}.brw-snd[aria-pressed=false]{opacity:.8}'
      + '.brw-snd canvas{width:24px;height:24px;image-rendering:pixelated}@media(max-width:760px){.brw-snd{width:30px;height:30px;right:1%;top:2%}.brw-snd canvas{width:20px;height:20px}}';
    document.head.append(s);
  }
  let watch = 0;
  function mount(api) {
    if (!api || !api.el) return null;
    room = api; css();
    const hud = api.el.querySelector('.brw-hud') || api.el;
    if (btn) btn.remove();
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'brw-snd';
    btn.onclick = e => { e.stopPropagation(); toggle(); };
    hud.append(btn); paintBtn();
    // вкладка «Кабинет зельевара» открыта, если сцену видно (скрытая вкладка кабинета — hidden у панели)
    clearInterval(watch);
    const look = () => {
      if (!room.el.isConnected) { active = false; clearInterval(watch); sync(); return; }
      const a = room.el.getClientRects().length > 0; if (a !== active) { active = a; sync(); }
    };
    look(); watch = setInterval(look, 700);
    return { play, stop, sfx, toggle };
  }
  // первый жест на странице открывает звук (политика автоплея)
  const gesture = () => { if (!enabled || !active || unlocked) return; ensure(); unlocked = true; sync(); };
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => document.addEventListener(ev, gesture, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', sync);

  // проверка: отрендерить песню в OfflineAudioContext (tools / тесты)
  function render(c, name, sec) {
    const s = SONGS[name] || SONGS.evening, k = kit(c); k.master.gain.value = VOL;
    const sd = 60 / s.bpm / 4; let i = 0;
    for (let base = .05; base < sec; base += sd, i++) step(c, s, i % s.steps, base + swing(s, i % s.steps));
    return c.startRendering();
  }
  window.PPBrewMusic = { mount, play: () => { held = false; if (!enabled) toggle(); else { ensure(); unlocked = true; sync(); } }, stop: () => { held = true; stop(); }, sfx, toggle, on: () => enabled, songs: Object.keys(SONGS), _render: render, _jingles: Object.keys(JING), _sfxAt: (c, name, t) => { kit(c).master.gain.value = VOL; return JING[name](c, kit(c).sfx, t); } };
})();
