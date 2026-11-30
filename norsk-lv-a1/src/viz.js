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

  // ---------- mute ----------
  // mēle: gals (tx, ty) un augstākais punkts (hx, hy). Visām formām viena komandu struktūra — tāpēc var morfēt.
  const T = { // vienkāršots attēls, ne anatomijas atlants
    rest: [50, 86, 100, 74], i: [48, 84, 80, 55], e: [48, 85, 82, 64], ae: [50, 90, 90, 77], a: [51, 92, 112, 82],
    u: [50, 88, 120, 58], uu: [48, 86, 100, 55], o: [50, 89, 118, 67], schwa: [50, 86, 100, 72],
    c: [49, 84, 88, 49.5], j: [49, 84, 88, 52.5], sh: [57, 58, 92, 64], s: [50, 66, 86, 66], n: [50, 58, 90, 64],
    ng: [50, 88, 134, 58], k: [50, 88, 132, 54], r: [56, 56, 92, 66], rt: [63, 52, 96, 66]
  };
  // mēle sānskatā: noapaļots gals, izliekta mugura, sakne aiziet rīklē; apakšā — mēles saitīte un mutes grīda
  const tongue = k => { const [tx, ty, hx, hy] = T[k], bx = Math.max(130, hx + 6); return `M${tx} ${ty}C${tx + 2} ${ty - 7} ${hx - 28} ${hy} ${hx} ${hy}C${hx + 16} ${hy} ${bx - 2} ${hy + 8} ${bx} ${hy + 24}C${bx + 3} 102 ${bx + 2} 113 126 121C116 127 98 122 82 116C74 112 ${tx - 2} ${ty + 7} ${tx} ${ty}Z`; };
  const tongueHi = k => { const [tx, ty, hx, hy] = T[k], bx = Math.max(130, hx + 6); return `M${tx + 5} ${ty + 1}C${tx + 9} ${ty - 3} ${hx - 26} ${hy + 5} ${hx} ${hy + 5}C${hx + 12} ${hy + 5} ${bx - 8} ${hy + 10} ${bx - 6} ${hy + 20}`; };
  const tongueMid = k => { const [tx, ty, hx, hy] = T[k]; return `M${tx + 10} ${ty + 8}C${hx - 30} ${hy + 18} ${hx} ${hy + 16} 122 ${hy + 34}`; };
  const LIPS = { // [augšlūpa, apakšlūpa] sānskatā; priekšskats: [ārējais rx, ry, iekšējais rx, ry]
    spread: ['M44 57C38 57 31 59 30 63C31 66 38 67 44 66Z', 'M44 80C38 79 31 80 30 84C32 89 39 90 45 89Z', [30, 15, 26, 3.5]],
    round: ['M44 57C35 57 25 60 23 66C26 69 35 70 44 69Z', 'M44 79C35 78 25 76 23 73C26 81 37 88 45 89Z', [17, 17, 7, 7]],
    tight: ['M44 57C34 57 22 61 21 67C24 70 34 70 44 69Z', 'M44 79C34 78 23 75 21 72C24 80 36 88 45 89Z', [15, 16, 4, 4]],
    open: ['M44 57C38 57 31 59 30 63C31 66 38 67 44 66Z', 'M44 86C38 86 31 88 30 92C32 97 39 98 45 97Z', [27, 21, 21, 14]],
    neutral: ['M44 57C38 57 32 59 31 63C32 66 38 67 44 66Z', 'M44 81C38 80 32 81 31 85C33 89 39 90 45 89Z', [27, 16, 20, 6]]
  };
  const VEL = { up: 'M128 47C142 47 152 50 159 56', down: 'M128 47C138 53 143 63 145 75' };
  const AIR = { mouth: 'M150 128C152 96 140 70 112 62C86 56 62 62 14 66', nose: 'M150 128C154 92 158 60 146 44C122 32 82 30 34 34' };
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
  function mouth(el) {
    const m = MOUTH[el.dataset.k]; if (!m) return;
    const [la, ta, pa, aa, va] = m.a, [lb, tb, pb, ab, vb] = m.b, d = 5;
    const LA = LIPS[pa], LB = LIPS[pb];
    const air = k => `<path d="${AIR[k]}" class="vz-air" opacity="0">${show(aa === k, ab === k, d)}</path>`;
    const side = `<svg class="vz-side" viewBox="0 0 175 150" role="img" aria-label="Mutes griezums: ${esc(la)} → ${esc(lb)}">
      <path class="vz-skin" d="M74 0C66 10 60 18 56 24L34 40C29 44 31 49 37 50L44 52L44 57L44 89C42 100 40 110 48 120C60 132 70 140 74 150L175 150L175 0Z"/>
      <path class="vz-oral" d="M44 60C50 50 58 47 70 46C90 42 110 42 128 47C142 47 152 50 159 56C163 62 164 70 164 80L165 150L140 150C138 140 134 130 128 122C112 128 92 122 72 114C58 108 49 100 45 89Z"/>
      <path class="vz-nas" d="M54 27C90 24 128 26 150 36C158 42 160 48 159 56C150 50 140 47 128 47C110 42 90 42 70 46C62 47 57 44 54 38Z"/>
      <path class="vz-face" d="M74 0C66 10 60 18 56 24L34 40C29 44 31 49 37 50L44 52L44 57M45 89C42 100 40 110 48 120C60 132 70 140 74 150"/>
      <path class="vz-cav" d="M54 27C90 24 128 26 150 36C160 44 163 54 162 64L164 150"/>
      <path class="vz-pal" d="M44 60C50 50 58 47 70 46C90 42 110 42 128 47"/>
      <path class="vz-vel" d="${VEL[va || 'up']}">${anim('d', VEL[va || 'up'], VEL[vb || 'up'], d)}</path>
      <path class="vz-teeth" d="M41 58h6v9h-6zM41 80h6v9h-6z"/>
      <path class="vz-tongue" d="${tongue(ta)}">${anim('d', tongue(ta), tongue(tb), d)}</path>
      <path class="vz-tmid" d="${tongueMid(ta)}">${anim('d', tongueMid(ta), tongueMid(tb), d)}</path>
      <path class="vz-thi" d="${tongueHi(ta)}">${anim('d', tongueHi(ta), tongueHi(tb), d)}</path>
      <path class="vz-lip" d="${LA[0]}">${anim('d', LA[0], LB[0], d)}</path>
      <path class="vz-lip" d="${LA[1]}">${anim('d', LA[1], LB[1], d)}</path>
      ${air('mouth')}${air('nose')}
      <text x="86" y="38" class="vz-tag">aukslējas</text><text x="92" y="100" class="vz-tag">mēle</text><text x="150" y="140" class="vz-tag" text-anchor="middle">rīkle</text><text x="104" y="20" class="vz-tag" text-anchor="middle">deguna dobums</text>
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
