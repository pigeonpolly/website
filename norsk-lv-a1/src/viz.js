// Vizualizācijas kursa teorijā. Teorijas HTML ieliek tukšu <div class="viz" data-viz="…" …></div>, dzinējs izsauc VIZ.mount(el).
// mouth — mutes griezums (sāni) + lūpas (priekšā), animēta pāreja A → B (SMIL, strādā arī Safari);
// vowels — patskaņu karte; diph — divskaņu kustība kartē; len — garums laika joslā; flow — «burts → skaņa» shēma;
// ghost — mēmie burti; stress — uzsvars zilbēs; tone — divi toņi.
(function () {
  'use strict';
  // Izruna latviešu burtiem. Datos — precīzās zīmes (ç ʉ ø y æ ə ŋ, «:» garums), lapā — latviešu burti:
  // ç → hj, ŋ → ng (viena skaņa), ə → pelēks e; ø y æ un norvēģu u — iekrāsoti norvēģu burti, garumu rāda dubults burts.
  const SP = t => `<b class="sp">${t}</b>`;
  window.LVT = t => t.replace(/ŋk|ŋ|ç|ʉ:|ʉ|ø:|ø|y:|y|æ:|æ|ə|([āēīōū]):/g, (m, v) => v ? v : ({ 'ŋk': SP('n') + 'k', 'ŋ': SP('ng'), 'ç': SP('hj'), 'ʉ:': SP('uu'), 'ʉ': SP('u'), 'ø:': SP('øø'), 'ø': SP('ø'), 'y:': SP('yy'), 'y': SP('y'), 'æ:': SP('ææ'), 'æ': SP('æ'), 'ə': '<span class="w">e</span>' })[m]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- mute sānskatā (zīmējums kā mācību grāmatā: seja pa labi, tumša mutes dobums, sarkana mēle, balti zobi) ----------
  // mēle: gals (tx, ty) un mugura — augstākais punkts (hx, hy). Visām formām viena komandu struktūra — tāpēc var morfēt.
  const T = {
    rest: [150, 90, 108, 72], i: [152, 89, 126, 59], e: [152, 90, 124, 65], ae: [150, 94, 118, 77], a: [149, 96, 100, 82],
    u: [148, 92, 86, 59], uu: [151, 90, 110, 59], o: [148, 93, 88, 66], schwa: [150, 90, 106, 70],
    c: [151, 89, 122, 55], j: [151, 89, 122, 57], sh: [146, 59, 116, 72], s: [150, 66, 120, 70], n: [151, 57, 114, 72],
    ng: [150, 92, 80, 52], k: [150, 92, 82, 51], r: [147, 57, 112, 72], rt: [141, 53, 106, 74]
  };
  const tongue = k => { const [tx, ty, hx, hy] = T[k], bx = Math.min(70, hx - 22); return `M${tx} ${ty}C${tx - 2} ${ty - 7} ${hx + 26} ${hy} ${hx} ${hy}C${hx - 20} ${hy} ${bx} ${hy + 6} ${bx} ${hy + 24}C${bx - 1} 116 70 132 72 152L90 152C90 130 102 114 124 ${Math.max(hy + 30, 104)}C136 ${Math.max(hy + 28, 100)} ${tx + 3} ${ty + 7} ${tx} ${ty}Z`; };
  const tongueHi = k => { const [tx, ty, hx, hy] = T[k]; return `M${hx - 10} ${hy + 9}C${hx - 2} ${hy + 5} ${hx + 12} ${hy + 5} ${hx + 22} ${hy + 10}`; };
  const LIPS = { // [augšlūpa, apakšlūpa] sānskatā; priekšskats: [ārējais rx, ry, iekšējais rx, ry]
    spread: ['M163 50C172 47 179 51 180 57C177 61 170 62 162 61Z', 'M162 66C171 65 178 68 179 73C176 79 169 81 162 79Z', [30, 15, 26, 3.5]],
    round: ['M163 49C175 45 186 50 187 57C183 62 172 63 162 61Z', 'M162 66C174 64 185 67 186 73C182 79 171 82 162 79Z', [17, 17, 7, 7]],
    tight: ['M163 49C176 44 189 50 190 57C186 62 173 62 162 60Z', 'M162 67C175 65 188 67 189 73C185 79 172 81 162 79Z', [15, 16, 4, 4]],
    open: ['M163 50C172 47 179 51 180 57C177 61 170 62 162 61Z', 'M162 72C171 71 178 74 179 79C176 85 169 87 162 85Z', [27, 21, 21, 14]],
    neutral: ['M163 50C171 48 178 51 179 57C176 61 170 62 162 61Z', 'M162 66C170 65 177 68 178 73C175 78 169 80 162 79Z', [27, 16, 20, 6]]
  };
  const VEL = { up: 'M80 44C70 46 64 52 62 60C61 66 64 68 67 64C69 58 73 54 82 50Z', down: 'M80 44C75 50 72 58 72 68C72 73 75 74 77 70C78 62 80 56 84 50Z' };
  const AIR = { mouth: 'M52 160C50 110 54 72 80 58C110 48 150 56 196 60', nose: 'M52 160C48 110 46 70 56 46C70 28 120 22 160 26C176 28 186 34 196 40' };
  // ≈ 2 stāvokļi: A → B → A
  const MOUTH = {
    y: { a: ['ī', 'i', 'spread'], b: ['y', 'i', 'round'], say: 'Saki garu «ī», mēli nekustini, tikai savelc lūpas uz priekšu.' },
    oe: { a: ['ē', 'e', 'spread'], b: ['ø', 'e', 'round'], say: 'Saki «ē» un noapaļo lūpas. Mēle paliek tur pat.' },
    uu: { a: ['latviešu ū', 'u', 'round'], b: ['norvēģu u', 'uu', 'tight'], say: 'Lūpas kā «ū», bet mēli pabīdi uz priekšu — skaņa kļūst gaišāka.' },
    ae: { a: ['e', 'e', 'spread'], b: ['æ', 'ae', 'open'], say: 'No «e» nolaid apakšžokli un mēli — iznāk platais [æ].' },
    aa: { a: ['o → ū: bok', 'u', 'round'], b: ['å → ō: gå', 'o', 'round'], say: 'Abiem lūpas apaļas. Norvēģu o [ū] — mēle augstāk, å [ō] — zemāk.' },
    schwa: { a: ['skaidrs e', 'e', 'spread'], b: ['vājš e', 'schwa', 'neutral'], say: 'Vājais e: mēle mierā mutes vidū, lūpas atslābinātas, ļoti īsi.' },
    c: { a: ['j — ar balsi', 'j', 'spread'], b: ['hj (kj) — bez balss, šņāc', 'c', 'spread', 'mouth'], say: 'Mēles vidus gandrīz pie cietajām aukslējām — tāpat kā «j». Tikai balss nav: gaiss spiežas caur šauru spraugu un šņāc.' },
    sh: { a: ['hj — kino', 'c', 'spread', 'mouth'], b: ['š — ski', 'sh', 'round', 'mouth'], say: '«hj» (kj): šņāc mēles vidus. «š» (sj, sk): mēles gals pacelts aiz zobiem, lūpas mazliet uz priekšu.' },
    ng: { a: ['n — mēles gals', 'n', 'spread', 'nose', 'down'], b: ['ng — mēles aizmugure', 'ng', 'spread', 'nose', 'down'], say: 'Abiem gaiss iet caur degunu. «ng»: mēles aizmugure pieskaras mīkstajām aukslējām — kā n vārdā «banka». g atsevišķi nav dzirdams.' },
    rt: { a: ['r + t atsevišķi', 'r', 'spread'], b: ['rt — saplūst', 'rt', 'spread'], say: 'Mēles gals atliecas atpakaļ aiz zobu vaļņa un tur arī izrunā t (d, n, l).' }
  };
  const spl = '0 0 1 1;.45 0 .2 1;0 0 1 1;.45 0 .2 1', kt = '0;0.3;0.45;0.85;1';
  const anim = (attr, A, B, dur) => A === B ? '' : `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl}" keyTimes="${kt}" values="${A};${A};${B};${B};${A}"/>`;
  const show = (inA, inB, dur) => `<animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" keyTimes="${kt}" values="${+inA};${+inA};${+inB};${+inB};${+inA}"/>`;
  let mouthN = 0;
  function mouth(el) {
    const m = MOUTH[el.dataset.k]; if (!m) return;
    const [la, ta, pa, aa, va] = m.a, [lb, tb, pb, ab, vb] = m.b, d = 5, id = 'vzm' + (++mouthN);
    const LA = LIPS[pa], LB = LIPS[pb];
    const air = k => `<path d="${AIR[k]}" class="vz-air" opacity="0">${show(aa === k, ab === k, d)}</path>`;
    // apakšlūpa un zobi kopā ar žokli: «open» nolaiž žokli
    const jawA = pa === 'open' ? 6 : 0, jawB = pb === 'open' ? 6 : 0;
    const side = `<svg class="vz-side" viewBox="20 0 180 160" role="img" aria-label="Mutes griezums: ${esc(la)} → ${esc(lb)}">
      <defs><radialGradient id="${id}t" cx=".55" cy=".3" r=".75"><stop offset="0" stop-color="#ff8b86"/><stop offset=".55" stop-color="#e8434f"/><stop offset="1" stop-color="#c22f3f"/></radialGradient>
      <clipPath id="${id}c"><rect x="20" y="0" width="180" height="160" rx="14"/></clipPath></defs>
      <g clip-path="url(#${id}c)">
      <rect x="20" y="0" width="180" height="160" class="vz-bg"/>
      <path class="vz-skin" d="M20 0L168 0C170 10 172 18 182 30C188 36 192 38 191 42C190 45 184 46 176 47L170 48L170 84C172 92 174 102 172 110C170 118 160 124 148 128C138 132 132 140 130 160L20 160Z"/>
      <path class="vz-cav" d="M162 58C158 50 152 46 140 44C120 40 96 40 76 44C62 46 52 52 48 64L46 160L96 160C96 136 104 122 124 116C138 112 150 104 156 94L160 82L162 64Z"/>
      <path class="vz-vel" d="${VEL[va || 'up']}">${anim('d', VEL[va || 'up'], VEL[vb || 'up'], d)}</path>
      <path class="vz-palate" d="M162 52C156 46 148 44 140 43C120 39 96 39 80 43"/>
      <path class="vz-tongue" fill="url(#${id}t)" d="${tongue(ta)}">${anim('d', tongue(ta), tongue(tb), d)}</path>
      <path class="vz-thi" d="${tongueHi(ta)}">${anim('d', tongueHi(ta), tongueHi(tb), d)}</path>
      <path class="vz-tooth" d="M154 46L163 47L162 60C160 63 157 63 155 61Z"/>
      <g transform="translate(0 ${jawA})">${jawA !== jawB ? `<animateTransform attributeName="transform" type="translate" dur="${d}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl}" keyTimes="${kt}" values="0 ${jawA};0 ${jawA};0 ${jawB};0 ${jawB};0 ${jawA}"/>` : ''}<path class="vz-tooth" d="M154 82L162 81L161 69C159 66 156 66 155 68Z"/></g>
      <path class="vz-lip" d="${LA[0]}">${anim('d', LA[0], LB[0], d)}</path>
      <path class="vz-lip" d="${LA[1]}">${anim('d', LA[1], LB[1], d)}</path>
      <path class="vz-prof" d="M168 0C170 10 172 18 182 30C188 36 192 38 191 42C190 45 184 46 176 47L166 48M164 82C170 92 174 102 172 110C170 118 160 124 148 128C138 132 132 140 130 160"/>
      ${air('mouth')}${air('nose')}
      <text x="104" y="36" class="vz-tag">aukslējas</text><text x="100" y="${Math.max(T[ta][3], T[tb][3]) + 18}" class="vz-tag w">mēle</text><text x="55" y="140" class="vz-tag w" text-anchor="middle">rīkle</text></g>
    </svg>`;
    const fr = (k, n) => LIPS[k][2][n];
    const front = `<svg class="vz-front" viewBox="0 0 80 60" role="img" aria-label="Lūpas no priekšas">
      <ellipse cx="40" cy="30" rx="${fr(pa, 0)}" ry="${fr(pa, 1)}" class="vz-lipf">${anim('rx', fr(pa, 0), fr(pb, 0), d)}${anim('ry', fr(pa, 1), fr(pb, 1), d)}</ellipse>
      <ellipse cx="40" cy="30" rx="${fr(pa, 2)}" ry="${fr(pa, 3)}" class="vz-in">${anim('rx', fr(pa, 2), fr(pb, 2), d)}${anim('ry', fr(pa, 3), fr(pb, 3), d)}</ellipse>
    </svg>`;
    el.innerHTML = `<div class="vz-mouth"><div class="vz-pics">${side}<div class="vz-fr">${front}<span>lūpas no priekšas</span></div></div>
      <div class="vz-lab"><b class="vz-a">${esc(la)}</b><span>→</span><b class="vz-b">${esc(lb)}</b></div>
      <svg class="vz-state" viewBox="0 0 200 22" aria-hidden="true"><text x="100" y="16" text-anchor="middle" class="vz-now">${esc(la)}${show(1, 0, d)}</text><text x="100" y="16" text-anchor="middle" class="vz-now b" opacity="0">${esc(lb)}${show(0, 1, d)}</text></svg>
      <p class="vz-say">${esc(m.say)}</p><button type="button" class="btn small vz-pause">⏸ Apturēt</button></div>`;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $$svg(el).forEach(s => s.pauseAnimations && s.pauseAnimations()); el.querySelector('.vz-pause').textContent = '▶ Rādīt kustību'; el.classList.add('paused'); }
  }
  const $$svg = el => [...el.querySelectorAll('svg')];
  document.addEventListener('click', e => {
    const b = e.target.closest('.vz-pause'); if (!b) return;
    const box = b.closest('.viz'), p = box.classList.toggle('paused');
    $$svg(box).forEach(s => { if (!s.pauseAnimations) return; p ? s.pauseAnimations() : s.unpauseAnimations(); });
    b.textContent = p ? '▶ Rādīt kustību' : '⏸ Apturēt';
  });

  // ---------- patskaņu karte ----------
  // x: mēle priekšā (pa kreisi) → aizmugurē; y: mēle augšā → apakšā. r: lūpas apaļas.
  const V = { i: [46, 34, 'i', 0], y: [76, 34, 'y', 1], uu: [150, 34, 'u', 1], u: [252, 34, 'o (ū)', 1], e: [62, 88, 'e', 0], oe: [92, 88, 'ø', 1],
    o: [240, 98, 'å (ō)', 1], ae: [84, 140, 'æ', 0], a: [228, 186, 'a', 0], schwa: [150, 108, 'vājš e', 0] };
  const LV = { i: [46, 34, 'ī'], e: [62, 88, 'ē'], u: [252, 34, 'ū'], a: [150, 186, 'ā'] };
  function vmap(hl, extra = '') {
    const dot = k => { const [x, y, t, r] = V[k], on = !hl || hl.includes(k); return `<g class="vz-v${on ? '' : ' dim'}">${r ? `<circle cx="${x}" cy="${y}" r="13" class="vz-round"/>` : ''}<circle cx="${x}" cy="${y}" r="5" class="vz-dot"/><text x="${x}" y="${y - 10 - (r ? 6 : 0)}" text-anchor="middle">${t}</text></g>`; };
    const lv = k => { const [x, y, t] = LV[k]; return `<text x="${x + 2}" y="${y + 22}" class="vz-lv" text-anchor="middle">(${t})</text>`; };
    return `<svg class="vz-map" viewBox="-40 0 340 226" role="img" aria-label="Norvēģu patskaņu karte">
      <path d="M28 18H284L270 206H128Z" class="vz-trap"/>
      <text x="28" y="222" class="vz-ax">← mēle priekšā</text><text x="284" y="222" class="vz-ax" text-anchor="end">mēle aizmugurē →</text>
      <text x="-36" y="30" class="vz-ax">↑ augšā</text><text x="-36" y="200" class="vz-ax">↓ apakšā</text>
      ${Object.keys(LV).map(lv).join('')}${Object.keys(V).map(dot).join('')}${extra}</svg>`;
  }
  function vowels(el) {
    const hl = el.dataset.k ? el.dataset.k.split(',') : null;
    el.innerHTML = `<div class="vz-card">${vmap(hl)}<p class="vz-say">Kur mutē atrodas mēle, izrunājot katru patskani. <b>Aplis</b> — lūpas apaļas. Pelēkie burti iekavās — latviešu patskaņi salīdzinājumam: norvēģu <b>o</b> ir tur, kur latviešu <b>ū</b>, bet norvēģu <b>u</b> — mutes vidū, starp ū un ī.</p></div>`;
  }
  function diph(el) {
    const D = [['ei', 'ae', 'i', '#c4521f'], ['øy', 'oe', 'y', '#534ab7'], ['au', 'ae', 'uu', '#1d7a4e']];
    const arrows = D.map(([t, a, b, c], k) => { const [x1, y1] = V[a], [x2, y2] = V[b], dx = k === 2 ? 18 : 0; const p = `M${x1 + dx} ${y1}Q${(x1 + x2) / 2 + 30 - k * 14} ${(y1 + y2) / 2 + 6} ${x2} ${y2 + 8}`;
      return `<path d="${p}" class="vz-arr" style="stroke:${c}" marker-end="url(#vz-ah${k})"/><marker id="vz-ah${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>
        <circle r="6" fill="${c}"><animateMotion dur="2.4s" begin="${k * 0.8}s" repeatCount="indefinite" path="${p}" keyPoints="0;0;1;1" keyTimes="0;0.25;0.7;1" calcMode="linear"/></circle>`; }).join('');
    el.innerHTML = `<div class="vz-card">${vmap(['ae', 'i', 'oe', 'y', 'uu'], arrows)}<div class="vz-leg">${D.map(([t, a, b, c]) => `<span><i style="background:${c}"></i><b>${t}</b> — no ${V[a][2]} uz ${V[b][2]}</span>`).join('')}</div><p class="vz-say">Divskanis ir kustība: mēle «aizslīd» no viena patskaņa uz otru vienā zilbē.</p></div>`;
  }

  // ---------- garums ----------
  function len(el) {
    // rinda: vārds | [skaņa, ilgums] …
    const rows = el.dataset.rows.split(';').map(r => { const [w, tr, ...s] = r.split('|'); return { w, tr, s: s.map(x => { const [t, u, c] = x.split(':'); return [t, +u, c]; }) }; });
    const max = Math.max(...rows.map(r => r.s.reduce((a, x) => a + x[1], 0)));
    el.innerHTML = `<div class="vz-card vz-len">${rows.map(r => `<div class="vz-lr"><div class="vz-lw"><b>${esc(r.w)}</b><span>${esc(r.tr)}</span></div><div class="vz-lt">${r.s.map(([t, u, c]) => `<span class="vz-seg${c ? ' ' + c : ''}" style="flex:${u} 0 0">${esc(t)}</span>`).join('')}<span style="flex:${max - r.s.reduce((a, x) => a + x[1], 0)} 0 0"></span><i class="vz-head"></i></div></div>`).join('')}<p class="vz-say">Josla — cik ilgi skan katra skaņa. <span class="vz-key v">patskanis</span> <span class="vz-key c">līdzskanis</span> Garš patskanis — pēc tā viens īss līdzskanis; īss patskanis — pēc tā līdzskanis «paturas» ilgāk.</p></div>`;
  }
  // ---------- shēma «ja nākamais burts…» ----------
  function flow(el) {
    const F = {
      k: ['k', [['i, y, ei, øy', '«hj»', 'kino, kirke'], ['citi', '[k]', 'kake, kort']]],
      sk: ['sk', [['i, y, ei, øy', '[š]', 'ski, sky'], ['citi', '[sk]', 'skole, skal']]],
      g: ['g', [['i, y, ei, øy', '[j]', 'gi, geit'], ['citi', '[g]', 'god, gå']]],
      o: ['o', [['1 līdzskanis vai vārda beigas (garš)', 'parasti [ū]', 'bok, sol, to'], ['2 līdzskaņi (īss)', 'bieži [o]', 'sokk, godt']]]
    }[el.dataset.k];
    el.innerHTML = `<div class="vz-card vz-flow"><div class="vz-fl"><span class="vz-big">${esc(F[0])}</span><span class="vz-q">un pēc tā…</span></div><div class="vz-br">${F[1].map(([c, s, ex]) => `<div class="vz-bn"><span class="vz-if">${esc(c)}</span><span class="vz-to">→</span><b>${esc(s)}</b><i>${esc(ex)}</i></div>`).join('')}</div></div>`;
  }
  // ---------- mēmie burti: data-w="go(d)=gū;kal(d)=kal" ----------
  function ghost(el) {
    el.innerHTML = `<div class="vz-card vz-ghost">${el.dataset.w.split(';').map(x => { const [w, tr] = x.split('='); return `<div class="vz-gw"><span class="vz-gl">${esc(w).replace(/\(([^)]+)\)/g, '<s>$1</s>')}</span><span class="vz-gt">[${esc(tr)}]</span></div>`; }).join('')}<p class="vz-say">Nosvītrotie burti ir rakstā, bet nav dzirdami.</p></div>`;
  }
  // ---------- uzsvars: data-w="jen·te:0;ka·fé:1" ----------
  function stress(el) {
    el.innerHTML = `<div class="vz-card vz-stress">${el.dataset.w.split(';').map(x => { const [w, k] = x.split(':'), s = w.split('·'); return `<div class="vz-sw">${s.map((y, i) => `<span class="${i === +k ? 'on' : ''}"><i></i>${esc(y)}</span>`).join('')}</div>`; }).join('')}<p class="vz-say">Lielais punkts — uzsvērtā zilbe: to izrunā skaļāk un garāk.</p></div>`;
  }
  // ---------- toņi ----------
  function tone(el) {
    const c1 = 'M10 70C40 70 60 66 80 50C100 34 120 28 150 26', c2 = 'M10 30C30 34 50 58 76 64C100 68 120 40 150 26';
    const curve = (d, t, ex) => `<div class="vz-tn"><svg viewBox="0 0 160 90" role="img" aria-label="${esc(t)}"><path d="M10 84H150" class="vz-base"/><path d="${d}" class="vz-curve" pathLength="1"/></svg><b>${esc(t)}</b><span>${ex}</span></div>`;
    el.innerHTML = `<div class="vz-card"><div class="vz-tones">${curve(c1, '1. tonis', '<i class="no">bønder</i> — zemnieki')}${curve(c2, '2. tonis', '<i class="no">bønner</i> — pupas')}</div><p class="vz-say">Līnija — balss augstums vārda laikā (austrumnorvēģu izruna, vienkāršoti).</p></div>`;
  }

  // ---------- vārda «būvēšana»: data-w="lese+r=leser|lasīt → lasa;jent(e)+a=jenta" (iekavās — burti, kas pazūd) ----------
  function build(el) {
    el.innerHTML = `<div class="vz-card vz-build">${el.dataset.w.split(';').map((x, i) => {
      const [f, lv] = x.split('|'), [lhs, res] = f.split('='), [stem, suf] = lhs.split('+');
      const st = esc(stem).replace(/\(([^)]+)\)/g, '<s>$1</s>'), n = suf ? suf.length : 0;
      return `<div class="vz-bw" style="--d:${i * 0.35}s"><span class="vz-stem">${st}</span>${suf ? `<span class="vz-plus">+</span><span class="vz-suf">${esc(suf)}</span>` : ''}<span class="vz-eq">→</span><span class="vz-res">${esc(res.slice(0, res.length - n))}<b>${esc(res.slice(res.length - n))}</b></span>${lv ? `<span class="vz-blv">${esc(lv)}</span>` : ''}</div>`; }).join('')}</div>`;
  }
  // ---------- dialogs: data-a="Pelle" data-b="Ola" data-c="A|Hei!|Čau!;B|…" ----------
  function chat(el) {
    const who = { A: el.dataset.a || 'A', B: el.dataset.b || 'B' };
    el.innerHTML = `<div class="vz-card vz-chat">${el.dataset.c.split(';').map((x, i) => { const [w, no, lv] = x.split('|'); return `<div class="vz-msg ${w === 'B' ? 'r' : ''}" style="--d:${i * 0.6}s"><span class="vz-who">${esc(who[w])}</span><span class="vz-bub"><span class="vz-mno">${esc(no)}</span><span class="vz-mlv">${esc(lv || '')}</span></span></div>`; }).join('')}</div>`;
  }
  // ---------- diennakts josla sveicieniem ----------
  function day(el) {
    const D = [['🌅', 'God morgen!', 'labrīt (līdz ~10)'], ['☀️', 'God dag!', 'labdien (oficiāli)'], ['🌇', 'God kveld!', 'labvakar'], ['🌙', 'God natt!', 'ar labu nakti (atvadoties)']];
    el.innerHTML = `<div class="vz-card"><div class="vz-day">${D.map(([e, no, lv]) => `<div><span class="vz-de">${e}</span><b>${no}</b><span>${lv}</span></div>`).join('')}</div><p class="vz-say">Visu dienu der vienkāršais <b>Hei!</b> — tas ir kā latviešu «sveiki» un «čau» reizē.</p></div>`;
  }

  // ---------- vārdu kārtība: data-rows="Jeg|spiser|fisk i dag;I dag|spiser|jeg fisk" (1. vieta | 2. — darbības vārds | pārējais); «?» pirmajā laukā = tukšs ----------
  function v2(el) {
    const H = (el.dataset.h || '1. vieta|2. vieta — darbības vārds|pārējais').split('|');
    const rows = el.dataset.rows.split(';').map(r => r.split('|'));
    const cell = (t, k) => `<span class="vz-slot s${k}${t === '' ? ' empty' : ''}">${t === '' ? '—' : esc(t).replace(/\b(ikke|aldri)\b/g, '<em>$1</em>')}</span>`;
    el.innerHTML = `<div class="vz-card vz-v2"><div class="vz-v2h">${H.map((h, k) => `<span class="s${k}">${esc(h)}</span>`).join('')}</div>${rows.map((r, i) => `<div class="vz-v2r" style="--d:${i * 0.25}s">${r.slice(0, 3).map(cell).join('')}${r[3] ? `<span class="vz-v2lv">${esc(r[3])}</span>` : ''}</div>`).join('')}</div>`;
  }
  // ---------- ģimenes koks: data-k="bestefar|bestemor;far|mor;jeg|bror|søster" (emoji pēc vārda) ----------
  const FAM = { bestefar: ['👴', 'vectēvs'], bestemor: ['👵', 'vecmāmiņa'], far: ['👨', 'tēvs'], mor: ['👩', 'māte'], jeg: ['🙋', 'es'], bror: ['👦', 'brālis'], søster: ['👧', 'māsa'], onkel: ['🧔', 'tēvocis'], tante: ['👩‍🦰', 'tante'], fetter: ['🧒', 'brālēns'], kusine: ['👧', 'māsīca'], sønn: ['👶', 'dēls'], datter: ['👶', 'meita'] };
  function tree(el) {
    const rows = el.dataset.k.split(';').map(r => r.split('|'));
    const lab = el.dataset.l ? el.dataset.l.split(';') : [];
    el.innerHTML = `<div class="vz-card vz-tree">${rows.map((r, i) => `${lab[i] ? `<div class="vz-tl">${esc(lab[i])}</div>` : ''}<div class="vz-tr">${r.map(w => { const [e, lv] = FAM[w] || ['🙂', '']; return `<div class="vz-tp${w === 'jeg' ? ' me' : ''}"><span class="e">${e}</span><b>${esc(w)}</b><span>${esc(lv)}</span></div>`; }).join('')}</div>`).join('<div class="vz-tline"></div>')}</div>`;
  }

  // ---------- pulkstenis: data-t="3:00|klokka tre;3:30|halv fire" ----------
  function clock(el) {
    const face = (h, m) => { const a = (m / 60) * 360, b = ((h % 12) + m / 60) * 30;
      const tick = [...Array(12)].map((_, i) => { const r = i * 30 * Math.PI / 180; return `<line x1="${50 + 38 * Math.sin(r)}" y1="${50 - 38 * Math.cos(r)}" x2="${50 + 43 * Math.sin(r)}" y2="${50 - 43 * Math.cos(r)}" class="${i % 3 ? 'tk' : 'tk b'}"/>`; }).join('');
      return `<svg viewBox="0 0 100 100" class="vz-clk" aria-hidden="true"><circle cx="50" cy="50" r="47" class="fc"/>${tick}<line x1="50" y1="50" x2="50" y2="24" class="hh" transform="rotate(${b} 50 50)"/><line x1="50" y1="50" x2="50" y2="12" class="mh" transform="rotate(${a} 50 50)"/><circle cx="50" cy="50" r="3.5" class="ct"/></svg>`; };
    el.innerHTML = `<div class="vz-card vz-clocks">${el.dataset.t.split(';').map(x => { const [t, no, lv] = x.split('|'), [h, m] = t.split(':').map(Number);
      return `<div class="vz-ck">${face(h, m)}<b>${esc(no)}</b><span>${esc(t)}${lv ? ' · ' + esc(lv) : ''}</span></div>`; }).join('')}</div>`;
  }
  // ---------- prievārdi: kaķis un kaste. data-k="i|kastē;på|uz kastes" ----------
  function prep(el) {
    el.innerHTML = `<div class="vz-card vz-preps">${el.dataset.k.split(';').map(x => { const [k, lv] = x.split('|');
      return `<div class="vz-pp"><span class="vz-sc ${k.replace(/\s/g, '')}"><i class="bx">📦</i>${k === 'mellom' ? '<i class="bx b2">📦</i>' : ''}<i class="ct">🐱</i></span><b>${esc(k)}</b><span>${esc(lv)}</span></div>`; }).join('')}</div>`;
  }

  const ALL = { mouth, vowels, diph, len, flow, ghost, stress, tone, build, chat, day, v2, tree, clock, prep };
  window.VIZ = { mount(root) { root.querySelectorAll('.viz[data-viz]').forEach(el => { const f = ALL[el.dataset.viz]; if (f) try { f(el); } catch (e) { el.textContent = ''; } }); } };
})();
