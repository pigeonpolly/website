// Norvēģu valoda A1 latviski — dzinējs. Dati: window.LESSONS (lessons/NN.js → L({...})), window.CHEAT (izrunas špikeris).
(function () {
  'use strict';
  const LESSONS = (window.LESSONS || []).slice().sort((a, b) => a.n - b.n);
  const BLOCKS = window.BLOCKS || [];
  const PLAN = window.PLAN || [];
  const LS = 'nolv-a1-v1';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { S = {}; }
  S.r = S.r || {}; // r[lessonN][blockKey] = {a: answers, ok, t}
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { /* bez atmiņas */ } };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // *norvēģiski* → izcelts, **trekns**, [izruna] atstāj kā ir
  // izruna [..] → latviešu burtiem (LVT — viz.js); jāsauc pēc esc()
  const trx = h => window.LVT ? h.replace(/\[([^\]<>]*)\]/g, (m, t) => '[' + window.LVT(t) + ']') : h;
  const trHTML = h => h.replace(/(^|>)([^<]*)/g, (m, a, t) => a + trx(t)); // tikai teksts starp tagiem
  const fmt = s => trx(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i class="no">$1</i>');
  const view = () => $('#view');

  // ---------- 🔊 ieraksti (neironu balss, iebūvēta failā: window.AUD = {teksts: mp3 base64}; tools/tts.py) ----------
  const AUD = window.AUD || {};
  const sayKey = t => String(t).replace(/<[^>]+>/g, '').replace(/[«»"“”„]/g, '').replace(/\s+/g, ' ').trim();
  const sayNo = no => String(no).replace(/ \(å .*\)$/, '');
  const hasAud = t => !!AUD[sayKey(t)];
  // atskaņotājs: otrreiz nospiežot — apstājas; gariem ierakstiem un visam stāstam — josla apakšā ar pauzi un slīdni
  let player = null, chain = null, curKey = null, dragging = false;
  const fmtT = x => { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
  function markPlaying(k) {
    $$('.say-b.on, .sayable.on, .sayable-c.on').forEach(x => { x.classList.remove('on'); if (x.dataset.o != null) { x.textContent = x.dataset.o; delete x.dataset.o; } });
    if (!k) return;
    $$('[data-say]').filter(x => x.dataset.say === k && x.matches('.say-b, .sayable, .sayable-c')).forEach(x => { x.classList.add('on'); if (x.matches('.say-b') && !x.dataset.slow1 && x.textContent.trim() === '🔊') { x.dataset.o = x.textContent; x.textContent = '⏹'; } });
  }
  function bar() {
    let b = $('#aubar'); if (b) return b;
    document.body.insertAdjacentHTML('beforeend', `<div id="aubar" class="aubar" hidden><button type="button" class="ab-pp" aria-label="Pauze">⏸</button><div class="ab-m"><div class="ab-t"></div><input type="range" class="ab-r" min="0" max="1000" step="1" value="0" aria-label="Pozīcija"></div><span class="ab-time">0:00</span><button type="button" class="ab-x" aria-label="Apturēt">✕</button></div>`);
    b = $('#aubar'); const r = $('.ab-r', b);
    $('.ab-pp', b).addEventListener('click', () => { if (!player) return; if (player.paused) { player.play(); } else player.pause(); updBar(); });
    $('.ab-x', b).addEventListener('click', stopAll);
    r.addEventListener('input', () => { dragging = true; });
    r.addEventListener('change', () => {
      dragging = false; const v = +r.value / 1000;
      if (chain) { const pos = Math.min(v * chain.n, chain.n - 0.001), idx = Math.floor(pos), frac = pos - idx; if (idx !== chain.i - 1) chain.jump(idx, frac); else if (player && player.duration) player.currentTime = frac * player.duration; }
      else if (player && player.duration) player.currentTime = v * player.duration;
    });
    return b;
  }
  function showBar() { const b = bar(); b.hidden = false; document.body.classList.add('has-aubar'); updBar(); }
  function hideBar() { const b = $('#aubar'); if (b) b.hidden = true; document.body.classList.remove('has-aubar'); }
  function updBar() {
    const b = $('#aubar'); if (!b || b.hidden || !player) return;
    const d = player.duration || 0, t = player.currentTime || 0;
    $('.ab-pp', b).textContent = player.paused ? '▶' : '⏸'; $('.ab-pp', b).setAttribute('aria-label', player.paused ? 'Atskaņot' : 'Pauze');
    $('.ab-t', b).textContent = chain ? `📖 ${chain.title} · ${chain.i}/${chain.n}` : (curKey || '');
    if (!dragging) $('.ab-r', b).value = Math.round(chain ? ((chain.i - 1) + (d ? t / d : 0)) / chain.n * 1000 : (d ? t / d * 1000 : 0));
    $('.ab-time', b).textContent = chain ? `${chain.i}/${chain.n}` : `${fmtT(t)} / ${fmtT(d)}`;
  }
  function play(t, slow, done) {
    const k = sayKey(t), b64 = AUD[k]; if (!b64) { if (done) done(); return; }
    if (player) { player.onended = null; player.ontimeupdate = null; player.pause(); }
    curKey = k; markPlaying(k);
    const a = player = new Audio('data:audio/mpeg;base64,' + b64);
    a.playbackRate = slow || S.slow ? 0.7 : 1; try { a.preservesPitch = true; } catch (e) { /* vecs pārlūks */ }
    a.onended = () => { if (player !== a) return; if (done) return done(); curKey = null; markPlaying(null); hideBar(); };
    a.ontimeupdate = updBar; a.onpause = updBar; a.onplay = updBar;
    a.onloadedmetadata = () => { if (player === a && (chain || a.duration / a.playbackRate > 2.5)) showBar(); };
    a.play().catch(() => { if (done) done(); });
  }
  function stopAll() {
    if (player) { player.onended = null; player.ontimeupdate = null; player.pause(); }
    player = null; chain = null; curKey = null; markPlaying(null); hideBar();
    $$('.s.playing').forEach(x => x.classList.remove('playing')); $$('[data-act="story-play"]').forEach(b => { b.textContent = '▶ Klausīties visu stāstu'; });
  }
  // atskaņo, vai aptur, ja tas pats jau skan
  function toggle(t, slow) { if (curKey === sayKey(t) && player && !chain) return stopAll(); if (chain) stopAll(); play(t, slow); }
  function storyPlay(btn) {
    const st = btn.closest('[data-story]'), ps = $$('p.s[data-say]', st);
    if (chain) return stopAll();
    const my = chain = { n: ps.length, i: 0, title: $('h3', st).textContent }; btn.textContent = '⏹ Apturēt';
    const go = (idx, frac) => {
      if (chain !== my) return; $$('.s.playing', st).forEach(x => x.classList.remove('playing'));
      if (idx >= ps.length) return stopAll();
      my.i = idx + 1; const el = ps[idx]; el.classList.add('playing'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      play(el.dataset.say, false, () => setTimeout(() => go(my.i, 0), 450));
      if (frac && player) player.addEventListener('loadedmetadata', () => { player.currentTime = frac * player.duration; }, { once: true });
      showBar();
    };
    my.jump = go; go(0, 0);
  }
  // teorijā un špikerī: norvēģu piemērus var noklausīties
  function voiceify(root) {
    if (!Object.keys(AUD).length) return;
    $$('i.no, .no:not(.ob-w)', root).forEach(el => { if (el.closest('button, [data-say], .ex, .fc')) return; const t = el.textContent; if (hasAud(t)) { el.dataset.say = sayKey(t); el.classList.add('sayable'); el.title = '🔊 Noklausīties'; } else { const parts = t.split(/\s*[\/;]\s*/); if (parts.length > 1 && parts.every(hasAud)) { el.innerHTML = parts.map(x => `<span class="sayable" data-say="${esc(sayKey(x))}" title="🔊 Noklausīties">${esc(x)}</span>`).join(' / '); } } });
  }
  const SAYB = (t, cls = '') => hasAud(t) ? `<span role="button" tabindex="0" class="say-b ${cls}" data-say="${esc(sayKey(t))}" title="Noklausīties" aria-label="Noklausīties">🔊</span>` : '';
  const SLOWB = () => Object.keys(AUD).length ? `<button type="button" class="btn small slow-t${S.slow ? ' on' : ''}" data-act="slow" title="Lēnāka runa">🐢 Lēnāk</button>` : '';

  // ---------- Pelle ----------
  const PELLE_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="30" cy="42" rx="16" ry="16" fill="#23202e"/><ellipse cx="31" cy="46" rx="10" ry="12" fill="#fff"/><circle cx="32" cy="22" r="13" fill="#23202e"/><ellipse cx="30" cy="23" rx="9" ry="8.5" fill="#f1eee8"/><path d="M38 15 Q52 17 54 26 Q50 32 39 30 Z" fill="#f05a28"/><path d="M38 15 Q41 22 39 30 L36 29 Q37 22 35 16 Z" fill="#7f8aa3"/><path d="M44 17 Q46 23 44 30" stroke="#f7b733" stroke-width="2" fill="none"/><path d="M49 20 Q50 25 48 30" stroke="#c9341a" stroke-width="1.6" fill="none"/><circle cx="31" cy="21" r="3" fill="#1d1a26"/><circle cx="32" cy="20" r="1" fill="#fff"/><path d="M28 18 L30 17.5 M33 18.5 L35 19.5" stroke="#c9341a" stroke-width="1.2" stroke-linecap="round"/><path d="M15 36 Q6 46 12 56 Q18 50 21 45 Z" fill="#35303f"/><path d="M24 57 Q22 62 18 62 L28 62 Z M35 57 Q37 62 41 62 L31 62 Z" fill="#f05a28"/></svg>`;
  const pelle = (txt, cls = '') => `<div class="crow ${cls}"><div class="crow-av" title="Tuklītis Pelle">${PELLE_SVG}</div><div class="crow-say"><b>Pelle:</b> ${fmt(txt)}</div></div>`;
  // Pelles repliku krājums (bez dzimtes formām par skolēnu: nevis «tu esi gudrs», bet «lieliski»)
  const SAY = {
    p100: ['100 %! *Helt topp!* — pilnīgi izcili. Šito es atzīmēšu ar kafiju.', 'Neviena kļūda! Pat mana vecmāmiņa būtu lepna.', 'Perfekti. Es aiz prieka gandrīz izkritu no klints.'],
    p80: ['*Bra jobba!* — labs darbs. Ieskaitīts.', 'Labi! Pāris lāses lietus, bet ceļš ir noiets.', 'Ieskaitīts. Kļūdas ir zivtiņas, kas aizpeldēja — nākamreiz noķersim.'],
    p50: ['Gandrīz. Kā norvēģu vasara: it kā ir, bet gribas vairāk. Paskaties paskaidrojumus un mēģini vēlreiz.', 'Puse ceļa jau ir noieta. Vēl viens mēģinājums!'],
    p0: ['Nekas, *det går bra* — viss būs labi. Izlasi likumu vēlreiz, un tad uz priekšu.', 'Tā bija migla virs fjorda. Otrajā reizē tā izklīdīs.']
  };
  const RDC = ['#ecebfb', '#fdf0e8', '#e6f5ed', '#e6f3fa', '#fbe2eb', '#f7eec4'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sayFor = p => pick(p >= 100 ? SAY.p100 : p >= 80 ? SAY.p80 : p >= 50 ? SAY.p50 : SAY.p0);

  // ---------- dzimtes mnemonika: en — ar ūsām, ei — ar bantīti, et — pārgriezts uz pusēm ----------
  const MARKS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="ob-stache" viewBox="0 0 100 36"><path d="M50 12C44 4 31 4 23 12C17 18 9 20 3 13C3 25 14 32 27 28C37 25 44 21 50 21C56 21 63 25 73 28C86 32 97 25 97 13C91 20 83 18 77 12C69 4 56 4 50 12Z" fill="#6b4426" stroke="#3f2614" stroke-width="2" stroke-linejoin="round"/><path d="M30 13C36 11 42 12 47 15M70 13C64 11 58 12 53 15" fill="none" stroke="#8b5e3a" stroke-width="1.5" stroke-linecap="round"/></symbol>
    <symbol id="ob-bow" viewBox="0 0 100 70"><path d="M48 30L36 62L44 60L50 66L52 34Z" fill="#e66f7c" stroke="#b9475a" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 30L64 62L56 60L50 66L48 34Z" fill="#e66f7c" stroke="#b9475a" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 28C38 8 10 4 8 20C6 38 34 42 50 32Z" fill="#f2848f" stroke="#b9475a" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 28C62 8 90 4 92 20C94 38 66 42 50 32Z" fill="#f2848f" stroke="#b9475a" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="50" cy="30" rx="8" ry="9" fill="#e66f7c" stroke="#b9475a" stroke-width="2.5"/></symbol></defs></svg>`;
  // emoji → iebūvēta Fluent bilde (src/pix.js); ja bildes nav — pats emoji
  const SEG = (() => { try { const g = new Intl.Segmenter(); return e => [...g.segment(e)].map(x => x.segment); } catch (x) { return e => [...e]; } })();
  const PX = e => SEG((window.PIXALT || {})[e] || e).map(c => { const b = (window.PIX || {})[c.replace(/️/g, '')]; return b ? `<svg class="px" viewBox="0 0 32 32" aria-hidden="true">${b}</svg>` : c.trim() ? `<span class="pxe">${esc(c)}</span>` : ''; }).join('');
  const PXSEL = '.ob-e, .rd-e, .vz-de, .pron .e, .vz-tp .e, .vz-sc i, .fc-e, .sc-e';
  const pxify = root => $$(PXSEL, root).forEach(el => { if (el.dataset.px || el.children.length) return; const t = el.textContent.trim(); if (t) { el.innerHTML = PX(t); el.dataset.px = 1; } });
  const glyphs = e => { try { return [...new Intl.Segmenter().segment(e)].length; } catch (x) { return e.length > 3 ? 2 : 1; } };
  function pic(e, art, y) {
    if (!e) return '';
    if (e.startsWith('t:')) return `<span class="ob-t">${esc(e.slice(2))}</span>`;
    const n = glyphs(e), emo = `<span class="ob-e${n > 1 ? ' m' + Math.min(n, 3) : ''}">${esc(e)}</span>`;
    if (art === 'et') return `<span class="ob-h l">${emo}</span><span class="ob-h r">${emo}</span>`;
    const mark = art === 'en' ? `<svg class="ob-st" style="top:${{ f: 66, b: 50 }[y] || 56}%" viewBox="0 0 100 36"><use href="#ob-stache"/></svg>` : art === 'ei' ? '<svg class="ob-bw" viewBox="0 0 100 70"><use href="#ob-bow"/></svg>' : '';
    return emo + mark;
  }
  const artOf = no => { const m = /^(en|ei|et) /.exec(no); return m ? m[1] : ''; };
  // vārds: [no, lv, izruna, emoji, y]
  function wordCard(w) {
    const [no, lv, tr, e, y] = w, art = artOf(no);
    const name = art ? `<i>${art}</i> ${esc(no.slice(art.length + 1))}` : esc(no);
    const au = hasAud(sayNo(no)) ? ` data-say="${esc(sayKey(sayNo(no)))}" title="🔊 Noklausīties"` : '';
    return `<div class="ob-c${art ? ' g-' + art : ''}${au ? ' sayable-c' : ''}"${au}>${au ? '<span class="say-ic" aria-hidden="true">🔊</span>' : ''}${e ? `<div class="ob-p">${pic(e, art, y)}</div>` : ''}<b class="ob-w">${name}</b>${tr ? `<span class="ob-tr">${trx('[' + esc(tr) + ']')}</span>` : ''}<span class="ob-lv">${esc(lv)}</span></div>`;
  }
  const wordGrid = ws => `<div class="ob-g">${ws.map(wordCard).join('')}</div>`;
  // vārdi pa grupām (Alina: ne visi kopā jūklī)
  const POS = {
    a: 'ny søt full ung høy god glad rød kald koselig hyggelig ferdig gammel stor liten fin varm tung lett dårlig grønn gul svart redd norsk latvisk engelsk',
    num: 'fem to åtte tjue tolv null tre fire seks sju ni ti elleve seksten tretti femti hundre halv kvart',
    p: 'jeg du han hun vi dere de den det hans hennes hva hvem hvor når hvorfor hvordan hvilken ingen ingenting',
    n: 'mat bilen boka huset sola månen havet øya vinden katten jenta eplet biler jenter epler hus barn menn bøker brødre føtter fugler foreldre mandag tirsdag onsdag torsdag fredag lørdag søndag',
    f: 'hei takk ja nei jo greit unnskyld'
  };
  const POSW = {}; Object.entries(POS).forEach(([k, v]) => v.split(' ').forEach(w => { POSW[w] = POSW[w] || k; }));
  const GRP = [['n', '🏷 Lietvārdi'], ['v', '🏃 Darbības vārdi'], ['a', '🎨 Īpašības vārdi'], ['num', '🔢 Skaitļi'], ['p', '👤 Vietniekvārdi un jautājumi'], ['f', '💬 Frāzes un sveicieni'], ['o', '🧩 Citi vārdi']];
  function posOf(w) {
    const no = w[0];
    if (w[5]) return w[5];
    if (artOf(no)) return 'n';
    if (/^å /.test(no) || /\(å /.test(no) || no === 'bør') return 'v';
    if (/^(min|din|vår|meg|oss)\b/.test(no)) return 'p';
    if (POSW[no]) return POSW[no];
    if (/ /.test(no) && !/^(i|om|hver) /.test(no)) return 'f';
    return 'o';
  }
  function wordGroups(ws) {
    const g = {}; ws.forEach(w => { const k = posOf(w); (g[k] = g[k] || []).push(w); });
    const order = { en: 0, ei: 1, et: 2 };
    if (g.n) g.n.sort((x, y) => (order[artOf(x[0])] ?? 3) - (order[artOf(y[0])] ?? 3));
    const used = GRP.filter(([k]) => g[k]);
    if (used.length < 2) return wordGrid(ws);
    return `<div class="wg">${used.map(([k, t]) => `<div class="wg-i${g[k].length > 5 ? ' big' : ''}"><h4 class="wg-h">${t} <span>${g[k].length}</span></h4>${wordGrid(g[k])}</div>`).join('')}</div>`;
  }
  function genderCols(ws) {
    const g = { en: [], ei: [], et: [] }; ws.forEach(w => { const a = artOf(w[0]); if (g[a]) g[a].push(w); });
    const hd = { en: 'en — ar ūsām', ei: 'ei — ar bantīti', et: 'et — pārgriezts' };
    return `<div class="ob-3">${['en', 'ei', 'et'].map(a => `<div class="g-${a}"><div class="ob-hd">${hd[a]}</div><div class="ob-g">${g[a].map(wordCard).join('')}</div></div>`).join('')}</div>`;
  }

  // «Kā lasīt vārdu kartītes» — sākumlapā un 1. nodarbībā
  const CARDKEY = (fold) => `${fold ? '<details class="box fold"><summary>🖍 Kā lasīt vārdu kartītes <span class="sub">— tas pats, kas sākumlapā; atver, ja vajag atgādināt</span></summary>' : '<div class="box"><h4>🖍 Kā lasīt vārdu kartītes</h4>'}
    <div class="cardkey">${[['en fisk', 'zivs', 'fisk', '🐟', '<b class="gl g-en">en</b> — vīriešu dzimte: bildei <b>ūsas</b>.'], ['ei bok', 'grāmata', 'būk', '📕', '<b class="gl g-ei">ei</b> — sieviešu dzimte: bildei <b>bantīte</b>.'], ['et hus', 'māja', 'hʉ:s', '🏠', '<b class="gl g-et">et</b> — nekatrā dzimte: bilde <b>pārgriezta uz pusēm</b>.']].map(w => wordCard(w).replace(/<\/div>$/, `<p>${w[4]}</p></div>`)).join('')}</div>
    <p><b>Kam vispār vajadzīga dzimte?</b> No lietvārda dzimtes atkarīgas citu vārdu formas blakus tam — tāpat kā latviski: «liel<b>s</b> galds», bet «liel<b>a</b> māja», «man<b>s</b>», bet «man<b>a</b>». Norvēģu valodā dzimte nosaka artikulu (<i class="no">en bil, ei bok, et hus</i>), galotni «tā, šī» (<i class="no">bilen, boka, huset</i>), īpašības vārdu (<i class="no">en stor bil</i>, bet <i class="no">et stort hus</i>), vārdu «mans» (<i class="no">bilen min</i>, bet <i class="no">huset mitt</i>) un to, vai teikt <i class="no">den</i> vai <i class="no">det</i>. Ja sajauksi dzimti, tevi sapratīs, bet tas skanēs kā latviski «liels māja».</p>
    <p><b>Kāpēc tieši tādas zīmes?</b> Norvēģu lietvārdiem ir trīs dzimtes. <b>Ūsas</b> — vīriešu dzimte, artikuls <i class="no">en</i>. <b>Bantīte</b> — sieviešu dzimte, artikuls <i class="no">ei</i>. Bet <i class="no">et</i> ir <b>nekatrā</b> dzimte — «ne viena, ne otra»: šie vārdi it kā nevarēja izlemt, pie kuras no divām lielajām dzimtēm piederēt, tāpēc bilde ir <b>pārgriezta uz pusēm</b>. To saka arī pats nosaukums: latīņu <i>neutrum</i> un latviešu «nekatrs» nozīmē «neviens no abiem».</p>
    <p>Ieraugi ūsas — saki <i class="no">en</i>, bantīti — <i class="no">ei</i>, pārgrieztu — <i class="no">et</i>. Vārdiem bez zīmes (darbības vārdiem, īpašības vārdiem u. c.) dzimtes nav. Sīkāk par dzimtēm — 10. nodarbībā.</p>
    <p><b>Kāpēc dzimtes nesakrīt ar latviešu?</b> Dzimte ir vārda, nevis lietas īpašība: māja pati par sevi nav ne «viņš», ne «viņa». Senajā pirmvalodā, no kuras cēlušās gan norvēģu, gan latviešu valoda, bija trīs dzimtes. Norvēģu valoda tās saglabāja, bet latviešu valoda nekatro dzimti zaudēja — tās vārdi pārgāja vīriešu vai sieviešu dzimtē. Abas valodas tūkstošiem gadu attīstījās atsevišķi, un vārdi nonāca dzimtēs pēc savas formas, nevis pēc nozīmes. Tāpēc «māja» latviski ir sieviešu dzimtē, bet norvēģiski — <i class="no">et hus</i>, nekatrā.</p>
    <p>Un vēl: ap 400 gadu Norvēģija bija vienā valstī ar Dāniju, un dāņu valodā vīriešu un sieviešu dzimte saplūda vienā. Bokmål izauga no dāņu rakstu valodas — tāpēc tajā <i class="no">ei</i> vārdus drīkst lietot arī ar <i class="no">en</i>: <i class="no">ei bok</i> un <i class="no">en bok</i> — abi pareizi.</p>
    <p><b>Zem vārda</b> — izruna latviešu burtiem, apakšā — tulkojums. Garumzīme — garš patskanis: ${trx('[būk]')}. Iekrāsotie burti ${trx('[ø] [y] [æ] [ʉ]')} — norvēģu skaņas, kuru latviešu valodā nav (1. nodarbība); dubults iekrāsots burts — garš: ${trx('[by:]')}. ${trx('[ç]')} — šņācoša skaņa kā vācu «ich» beigās, ${trx('[ŋ]')} — viena skaņa, kā n vārdā «banka», pelēks ${trx('[ə]')} — vājš, gandrīz neizrunāts e.</p>${fold ? '</details>' : '</div>'}`;

  // ---------- sajaukšana ar sēklu (lai secība nemainās starp apmeklējumiem) ----------
  function rng(seed) { let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function shuffle(a, seed) { const r = rng(seed), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  const norm = s => String(s || '').toLowerCase().replace(/[«»"“”„.,!?;:¿¡]/g, ' ').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();

  // ---------- vingrinājumi ----------
  // Tipi: choice {q,o,a,why} · gap {q:'… ___ …', a:'x'|[..], lv, why} · order {w, lv, alt:[..], why} · match {pairs:[[no,lv]]}
  // tf {q, a:true|false, why} · sort {cats:[..], items:[[vārds, kategorijas nr, why]]} · free {q, model} (bez vērtējuma)
  function itemsOf(ex) {
    if (ex.type === 'match') return ex.pairs.map(p => ({ q: p[0], a: p[1] }));
    if (ex.type === 'sort') return ex.items.map(it => ({ q: it[0], a: it[1], why: it[2] }));
    return ex.items || [];
  }
  function isRight(ex, it, ans) {
    if (ans == null || ans === '') return false;
    switch (ex.type) {
      case 'choice': case 'sort': return ans === it.a;
      case 'tf': return ans === it.a;
      case 'match': return ans === it.a;
      case 'gap': return [].concat(it.a).some(a => norm(a) === norm(ans));
      case 'order': return [it.w].concat(it.alt || []).some(a => norm(a) === norm(ans));
      case 'steps': return Array.isArray(ans) && ans.length === it.steps.length && ans.every((k, i) => k === i);
    }
    return false;
  }
  const rightText = (ex, it) => ex.type === 'steps' ? it.steps.map((x, i) => `${i + 1}) ${x}`).join(' · ') + (it.extra && it.extra.length ? ` — lieki: ${it.extra.join('; ')}` : '') : ex.type === 'choice' ? it.o[it.a] : ex.type === 'tf' ? (it.a ? 'Patiesi' : 'Nepatiesi') : ex.type === 'sort' ? ex.cats[it.a] : ex.type === 'gap' ? [].concat(it.a)[0] : ex.type === 'order' ? it.w : it.a;
  const KEYS = `<span class="keys">${['æ', 'ø', 'å'].map(k => `<button type="button" data-key="${k}" tabindex="-1">${k}</button>`).join('')}</span>`;

  function itemHTML(ex, it, i, key, a) {
    const name = `${key}-${i}`;
    if (it.au) return `<div class="au-row"><span role="button" tabindex="0" class="say-b big" data-say="${esc(sayKey(it.au))}">🔊 Klausīties</span><span role="button" tabindex="0" class="say-b big slow1" data-say="${esc(sayKey(it.au))}" data-slow1="1" title="Lēni">🐢</span></div>` + itemHTML(ex, Object.assign({}, it, { au: null }), i, key, a);
    switch (ex.type) {
      case 'choice': return `<div>${fmt(it.q)}</div><div class="opts" role="radiogroup">${it.o.map((o, k) => `<button type="button" class="opt${a === k ? ' sel' : ''}" data-v="${k}">${fmt(o)}</button>`).join('')}</div>`;
      case 'tf': return `<div>${fmt(it.q)}</div><div class="opts">${[[true, 'Patiesi'], [false, 'Nepatiesi']].map(([v, t]) => `<button type="button" class="opt${a === v ? ' sel' : ''}" data-v="${v}">${t}</button>`).join('')}</div>`;
      case 'sort': return `<div><i class="no">${esc(it.q)}</i></div><div class="opts">${ex.cats.map((c, k) => `<button type="button" class="opt${a === k ? ' sel' : ''}" data-v="${k}">${fmt(c)}</button>`).join('')}</div>`;
      case 'gap': {
        const inp = `<input class="gap${it.q.includes('___') ? '' : ' wide'}" name="${name}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(a || '')}" aria-label="atbilde">`;
        const q = it.q.includes('___') ? fmt(it.q).replace('___', inp) : fmt(it.q) + '<br>' + inp;
        return `<div>${q}${KEYS}</div>${it.lv ? `<div class="lvh">${fmt(it.lv)}</div>` : ''}`;
      }
      case 'order': {
        const words = it.w.split(' '), built = Array.isArray(a) ? a : [];
        const pool = shuffle(words.map((w, k) => k), key + i + it.w).filter(k => !built.includes(k));
        return `${it.lv ? `<div class="lvh">${fmt(it.lv)}</div>` : ''}<div class="chips built" data-built>${built.map(k => `<button type="button" class="chip" data-k="${k}">${esc(words[k])}</button>`).join('')}</div><div class="chips" data-pool>${pool.map(k => `<button type="button" class="chip" data-k="${k}">${esc(words[k])}</button>`).join('')}</div>`;
      }
      case 'steps': {
        const all = it.steps.concat(it.extra || []), built = Array.isArray(a) ? a : [];
        const pool = shuffle(all.map((w, k) => k), key + i + 'st').filter(k => !built.includes(k));
        return `${it.q ? `<div>${fmt(it.q)}</div>` : ''}<div class="st-h">Mana secība:</div><div class="chips built steps" data-built>${built.map(k => `<button type="button" class="chip" data-k="${k}">${fmt(all[k])}</button>`).join('')}</div><div class="st-h">Soļi (lieki paliek šeit):</div><div class="chips steps" data-pool>${pool.map(k => `<button type="button" class="chip" data-k="${k}">${fmt(all[k])}</button>`).join('')}</div>`;
      }
      case 'match': {
        const opts = shuffle(ex.pairs.map(p => p[1]), key);
        return `<div class="mrow"><i class="no">${esc(it.q)}</i><select class="m" name="${name}"><option value="">— izvēlies —</option>${opts.map(o => `<option${a === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
      }
    }
    return '';
  }
  // aina virs uzdevuma (lessons/missions.js): {pic: {bg, items: [{e, x, y, s, n}]}} vai {html: '…'}
  const SCBG = { room: 'linear-gradient(#f7efe4, #efe0cc)', sea: 'linear-gradient(#cfe8ff 55%, #5aa0d8 55%)', street: 'linear-gradient(#dcecff 60%, #c9c3b8 60%)', kitchen: 'linear-gradient(#fff6e6 65%, #e8d2b4 65%)', snow: 'linear-gradient(#dfeaf7 60%, #ffffff 60%)', night: 'linear-gradient(#1d2450 60%, #2f5f8f 60%)', park: 'linear-gradient(#d8f0ff 55%, #a9d98a 55%)', cafe: 'linear-gradient(#f6e9dc 62%, #b98a62 62%)' };
  function sceneHTML(sc) {
    if (!sc) return '';
    if (sc.html) return `<div class="scene-h">${trHTML(sc.html)}</div>`;
    const P = sc.pic; if (!P) return '';
    return `<div class="scene" style="background:${SCBG[P.bg] || SCBG.room}" role="img" aria-label="${esc(P.alt || 'Attēls')}">${P.items.map(it => `<span class="sc-it" style="left:${it.x}%;top:${it.y}%;--s:${it.s || 48}px">${String(it.e).startsWith('t:') ? `<span class="sc-t">${esc(it.e.slice(2))}</span>` : `<span class="sc-e">${esc(it.e)}</span>`}${it.n ? `<b class="sc-n">${it.n}</b>` : ''}</span>`).join('')}</div>`;
  }
  function exHTML(ex, key, title) {
    const R = (S.r[cur.n] || {})[key];
    const items = itemsOf(ex);
    if (ex.type === 'free') {
      return `<section class="ex" data-key="${key}" data-type="free"><h3>${fmt(title || ex.t || 'Raksti pats')}</h3>${ex.h ? `<p class="h">${fmt(ex.h)}</p>` : ''}${sceneHTML(ex.scene)}<ol>${items.map((it, i) => `<li>${fmt(it.q)}<textarea class="free" data-i="${i}">${esc((R && R.a && R.a[i]) || '')}</textarea>${KEYS}${it.kw ? `<div class="lvh">Izmanto vārdus: ${it.kw.map(k => `<i class="no">${esc(k)}</i>`).join(', ')}</div><div class="kw" hidden></div>` : ''}<div class="model" hidden>Paraugs: ${fmt(it.model)}</div></li>`).join('')}</ol><div class="foot"><button type="button" class="btn" data-act="model">${items.some(x => x.kw) ? 'Pārbaudīt un parādīt paraugu' : 'Parādīt paraugu'}</button><span class="score lvh">Šo uzdevumu nevērtē — salīdzini ar paraugu.</span></div></section>`;
    }
    const A = R && R.a ? R.a : [];
    const head = `<section class="ex" data-key="${key}" data-type="${ex.type}"><h3>${fmt(title || ex.t)}</h3>${ex.h ? `<p class="h">${fmt(ex.h)}</p>` : ''}${sceneHTML(ex.scene)}`;
    const foot = `<div class="foot"><button type="button" class="btn pri" data-act="check">Pārbaudīt</button><button type="button" class="btn" data-act="reset">Mēģināt vēlreiz</button><span class="score"></span></div></section>`;
    if (ex.type === 'match') return head + matchHTML(ex, key, A) + foot;
    if (ex.type === 'sort') return head + sortHTML(ex, key, A) + foot;
    return `<section class="ex" data-key="${key}" data-type="${ex.type}"><h3>${fmt(title || ex.t)}</h3>${ex.h ? `<p class="h">${fmt(ex.h)}</p>` : ''}${sceneHTML(ex.scene)}<ol>${items.map((it, i) => `<li data-i="${i}">${itemHTML(ex, it, i, key, R && R.a ? R.a[i] : undefined)}<div class="fb" hidden></div></li>`).join('')}</ol><div class="foot"><button type="button" class="btn pri" data-act="check">Pārbaudīt</button><button type="button" class="btn" data-act="reset">Mēģināt vēlreiz</button><span class="score"></span></div></section>`;
  }
  // 🔗 savieno pārus: pieskaries kreisajam, tad labajam (vai otrādi); pāri iekrāsojas vienā krāsā
  const isNo = (ex, side) => side === 'l' ? !ex.lvLeft : !!ex.noRight;
  const cell = (t, no) => no ? `<i class="no">${esc(t)}</i>` : fmt(t);
  function matchHTML(ex, key, A) {
    const right = shuffle(ex.pairs.map(p => p[1]), key + 'm');
    const pairOf = {}; ex.pairs.forEach((p, i) => { if (A[i]) pairOf[A[i]] = i; });
    return `<p class="cn-tip">👆 Pieskaries vārdam kreisajā pusē, tad tā pārim labajā. Lai atvienotu — pieskaries vēlreiz.</p><div class="cn"><ol class="cn-l">${ex.pairs.map((p, i) => `<li data-i="${i}"${A[i] ? ` data-ans="${esc(A[i])}"` : ''}><button type="button" class="cn-a${A[i] ? ' pc' + (i % 8) : ''}">${p[2] ? `<span class="fc-e">${esc(p[2])}</span>` : ''}${cell(p[0], isNo(ex, 'l'))}${A[i] ? `<b class="cn-n">${i + 1}</b>` : ''}</button><div class="fb" hidden></div></li>`).join('')}</ol><div class="cn-r">${right.map(r => { const i = pairOf[r]; return `<button type="button" class="cn-b${i != null ? ' pc' + (i % 8) : ''}" data-v="${esc(r)}"${i != null ? ` data-p="${i}"` : ''}>${cell(r, isNo(ex, 'r'))}${i != null ? `<b class="cn-n">${i + 1}</b>` : ''}</button>`; }).join('')}</div></div>`;
  }
  function cnUnpair(sec, li) { const v = li.dataset.ans; if (v == null) return; const b = $$('.cn-b', sec).find(x => x.dataset.v === v); if (b) { b.className = 'cn-b'; delete b.dataset.p; const n = $('.cn-n', b); if (n) n.remove(); } delete li.dataset.ans; const a = $('.cn-a', li); a.className = 'cn-a'; const n = $('.cn-n', a); if (n) n.remove(); }
  function cnPair(sec, li, b) {
    const i = +li.dataset.i; cnUnpair(sec, li);
    if (b.dataset.p != null) cnUnpair(sec, $(`li[data-i="${b.dataset.p}"]`, sec));
    li.dataset.ans = b.dataset.v; b.dataset.p = i;
    const a = $('.cn-a', li); a.className = 'cn-a pc' + (i % 8); a.insertAdjacentHTML('beforeend', `<b class="cn-n">${i + 1}</b>`);
    b.className = 'cn-b pc' + (i % 8); b.insertAdjacentHTML('beforeend', `<b class="cn-n">${i + 1}</b>`);
  }
  function cnClick(t, sec) {
    clearMarks(sec);
    const selA = $('.cn-a.pick', sec), selB = $('.cn-b.pick', sec);
    if (t.classList.contains('cn-a')) {
      const li = t.closest('li');
      if (li.dataset.ans != null && !selB) { cnUnpair(sec, li); return; }
      if (selB) { selB.classList.remove('pick'); cnPair(sec, li, selB); return; }
      $$('.cn-a.pick', sec).forEach(x => x.classList.remove('pick')); if (selA !== t) t.classList.add('pick'); return;
    }
    if (t.dataset.p != null && !selA) { cnUnpair(sec, $(`li[data-i="${t.dataset.p}"]`, sec)); return; }
    if (selA) { selA.classList.remove('pick'); cnPair(sec, selA.closest('li'), t); return; }
    $$('.cn-b.pick', sec).forEach(x => x.classList.remove('pick')); if (selB !== t) t.classList.add('pick');
  }
  // 🗂 sašķiro stabiņos: pieskaries vārdam, tad stabiņam (datorā var arī vilkt)
  function sortHTML(ex, key, A) {
    const items = itemsOf(ex), chip = i => `<button type="button" class="bk-c" data-i="${i}" draggable="true">${ex.lvItems ? fmt(items[i].q) : `<i class="no">${esc(items[i].q)}</i>`}</button>`;
    const order = shuffle(items.map((x, i) => i), key + 's');
    return `<p class="cn-tip">👆 Pieskaries vārdam, tad stabiņam, kurā tas jāieliek. Datorā vārdu var arī aizvilkt.</p><div class="bk"><div class="bk-pool" data-c="">${order.filter(i => A[i] == null).map(chip).join('')}</div><div class="bk-cols" style="--n:${ex.cats.length}">${ex.cats.map((c, k) => `<div class="bk-col" data-c="${k}"><div class="bk-h">${fmt(c)}</div><div class="bk-in">${order.filter(i => A[i] === k).map(chip).join('')}</div></div>`).join('')}</div><ol class="bk-fb" hidden></ol></div>`;
  }
  function bkMove(sec, chip, c) { const to = c === '' ? $('.bk-pool', sec) : $(`.bk-col[data-c="${c}"] .bk-in`, sec); to.appendChild(chip); chip.classList.remove('pick'); }
  function bkClick(t, sec) {
    clearMarks(sec);
    if (t.classList.contains('bk-c')) { const was = t.classList.contains('pick'); $$('.bk-c.pick', sec).forEach(x => x.classList.remove('pick')); if (!was) t.classList.add('pick'); return; }
    const sel = $('.bk-c.pick', sec), tgt = t.closest('.bk-col, .bk-pool'); if (sel && tgt) bkMove(sec, sel, tgt.dataset.c);
  }
  // nolasa atbildes no lapas
  function readAnswers(sec, ex) {
    return itemsOf(ex).map((it, i) => {
      const li = $(`li[data-i="${i}"]`, sec);
      if (ex.type === 'sort') { const ch = $(`.bk-c[data-i="${i}"]`, sec), col = ch && ch.closest('.bk-col'); return col ? +col.dataset.c : undefined; }
      if (ex.type === 'gap') return $('input', li).value;
      if (ex.type === 'match') return li.dataset.ans || '';
      if (ex.type === 'order' || ex.type === 'steps') return $$('[data-built] .chip', li).map(b => +b.dataset.k);
      const s = $('.opt.sel', li); if (!s) return undefined;
      const v = s.dataset.v; return ex.type === 'tf' ? v === 'true' : +v;
    });
  }
  function showResult(sec, ex, ans) {
    let ok = 0; const items = itemsOf(ex);
    if (ex.type === 'sort') {
      const fb = [];
      items.forEach((it, i) => { const r = isRight(ex, it, ans[i]); if (r) ok++; const ch = $(`.bk-c[data-i="${i}"]`, sec); if (ch) { ch.classList.toggle('ok', r); ch.classList.toggle('bad', !r); }
        if (!r || it.why) fb.push(`<li class="${r ? 'ok' : 'bad'}">${ex.lvItems ? fmt(it.q) : `<i class="no">${esc(it.q)}</i>`} → ${r ? '✓' : '✗ pareizi:'} <b>${fmt(ex.cats[it.a])}</b>${it.why ? '. ' + fmt(it.why) : ''}</li>`); });
      const ol = $('.bk-fb', sec); ol.innerHTML = fb.join(''); ol.hidden = !fb.length;
      const p = Math.round(ok / items.length * 100); $('.score', sec).innerHTML = `${ok} no ${items.length} · ${p} %`; return { ok, t: items.length, p };
    }
    items.forEach((it, i) => {
      const li = $(`li[data-i="${i}"]`, sec), fb = $('.fb', li);
      let a = ans[i]; if (ex.type === 'order') a = Array.isArray(a) ? a.map(k => it.w.split(' ')[k]).join(' ') : '';
      const r = isRight(ex, it, a); if (r) ok++;
      li.classList.toggle('ok', r); li.classList.toggle('bad', !r);
      $$('.opt', li).forEach(b => { b.classList.remove('right', 'wrong'); const v = ex.type === 'tf' ? b.dataset.v === 'true' : +b.dataset.v; if (v === it.a) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (r ? 'ok' : 'bad');
      const rt = rightText(ex, it); fb.innerHTML = (r ? '✓ Pareizi.' : `✗ Pareizi: <b>${fmt(rt)}</b>${/[.!?»]$/.test(String(rt).replace(/\*$/, '')) ? '' : '.'}`) + (it.why ? ' ' + fmt(it.why) : '');
    });
    const p = Math.round(ok / items.length * 100);
    $('.score', sec).innerHTML = `${ok} no ${items.length} · ${p} %`;
    return { ok, t: items.length, p };
  }
  function clearMarks(sec) { $$('.ok, .bad', sec).forEach(x => { if (!x.classList.contains('fb')) x.classList.remove('ok', 'bad'); }); $$('.fb', sec).forEach(f => { f.hidden = true; }); const o = $('.bk-fb', sec); if (o) o.hidden = true; }
  function clearResult(sec) { $$('li', sec).forEach(li => { li.classList.remove('ok', 'bad'); const fb = $('.fb', li); if (fb) fb.hidden = true; $$('.opt', li).forEach(b => b.classList.remove('right', 'wrong')); }); $('.score', sec).textContent = ''; const pf = $('.crow.after', sec); if (pf) pf.remove(); }

  // stāsts: pēc noklusējuma viss redzams; trīs pogas paslēpj/parāda
  const STTG = [['lv', 'tulkojumu'], ['tr', 'izrunu'], ['all', 'visu']].map(([k, t]) => `<button type="button" class="btn small" data-tg="${k}" data-t="${t}">Paslēpt ${t}</button>`).join('');
  function storyTg(st, k) {
    const has = c => st.classList.contains(c);
    if (k === 'all') { const hide = !(has('hide-lv') && has('hide-tr')); st.classList.toggle('hide-lv', hide); st.classList.toggle('hide-tr', hide); }
    else st.classList.toggle('hide-' + k);
    $$('[data-tg]', st).forEach(b => { const k2 = b.dataset.tg, hidden = k2 === 'all' ? has('hide-lv') && has('hide-tr') : has('hide-' + k2); b.textContent = (hidden ? 'Rādīt ' : 'Paslēpt ') + b.dataset.t; b.classList.toggle('on', hidden); });
  }

  // 🃏 kartītes atkārtošanai: vārdi (no words) un īsi likumi (EXTRA.rules)
  const DECK = { cards: [], all: [], i: 0, back: false, set: 'w', n: 0 };
  function deckCards(L, set) {
    if (set === 'r') return (((window.EXTRA || {})[L.n] || {}).rules || []).map(r => ({ f: `<div class="fc-q">${fmt(r[0])}</div>`, b: `<div class="fc-a">${fmt(r[1])}</div>` }));
    return (L.words || []).map(w => { const art = artOf(w[0]); return { say: sayNo(w[0]), f: `${w[3] ? `<div class="ob-p fc-p">${pic(w[3], art, w[4])}</div>` : ''}<div class="fc-w${art ? ' g-' + art : ''}">${art ? `<i>${art}</i> ` + esc(w[0].slice(art.length + 1)) : esc(w[0])}</div>`, b: `<div class="fc-w">${esc(w[0])}</div>${w[2] ? `<div class="fc-tr">${trx('[' + esc(w[2]) + ']')}</div>` : ''}<div class="fc-a">${esc(w[1])}</div>`, r: `<div class="fc-q">Kā norvēģiski?</div><div class="fc-a fc-big">${esc(w[1])}</div>` }; });
  }
  function deckHTML(L) {
    const nw = (L.words || []).length, nr = ((((window.EXTRA || {})[L.n]) || {}).rules || []).length;
    if (!nw && !nr) return '';
    return `<h2 id="t-fc">🃏 Kartītes atkārtošanai</h2><p class="sub">Paskaties uz kartīti, atceries atbildi un pieskaries, lai apgrieztu. «Zinu» — kartīte aiziet, «Vēl» — tā atgriezīsies kaudzes beigās.</p>
      <section class="fc" data-fc><div class="fc-tabs">${nw ? `<button type="button" class="btn small on" data-fcset="w">🖍 Vārdi · ${nw}</button>` : ''}${nr ? `<button type="button" class="btn small${nw ? '' : ' on'}" data-fcset="r">📘 Likumi · ${nr}</button>` : ''}<button type="button" class="btn small" data-fcact="mix">🔀 Sajaukt</button><button type="button" class="btn small" data-fcact="rev">⇄ Otrādi</button></div>
      <button type="button" class="fc-card" data-fcact="flip"><span class="fc-in"></span></button>
      <div class="fc-nav"><button type="button" class="btn" data-fcact="prev" aria-label="Iepriekšējā">←</button><button type="button" class="btn fc-no" data-fcact="again">↻ Vēl</button><span class="fc-n"></span><button type="button" class="btn pri fc-yes" data-fcact="know">✓ Zinu</button>${Object.keys(AUD).length && nw ? '<button type="button" class="btn" data-fcact="say" title="Noklausīties">🔊</button>' : ''}<button type="button" class="btn" data-fcact="next" aria-label="Nākamā">→</button></div></section>`;
  }
  function deckStart(set, mix) {
    if (!cur) return; DECK.set = set; DECK.all = deckCards(cur, set); DECK.cards = mix ? shuffle(DECK.all, 'm' + Date.now()) : DECK.all.slice(); DECK.i = 0; DECK.back = false; DECK.n = DECK.all.length; deckShow();
  }
  function deckShow() {
    const root = $('[data-fc]'); if (!root) return;
    $$('[data-fcset]', root).forEach(b => b.classList.toggle('on', b.dataset.fcset === DECK.set));
    const c = DECK.cards[DECK.i], card = $('.fc-card', root), inn = $('.fc-in', root);
    if (!c) { inn.innerHTML = `<div class="fc-done">🎉 Visas kartītes ir apgūtas!<br><span>Spied «🔀 Sajaukt», lai atkārtotu vēlreiz.</span></div>`; card.classList.remove('back'); $('.fc-n', root).textContent = `0 / ${DECK.n}`; return; }
    // «Otrādi»: priekšā tikai latviski (vārdiem — c.r), aizmugurē — norvēģu vārds, izruna un tulkojums
    const front = DECK.rev ? (c.r || c.b) : c.f, back = DECK.rev ? (c.r ? c.b : c.f) : c.b;
    inn.innerHTML = DECK.back ? back : front; card.classList.toggle('back', DECK.back);
    $('.fc-n', root).textContent = `${DECK.i + 1} / ${DECK.cards.length}`;
    pxify(root);
  }
  function deckAct(a, t) {
    if (a === 'say') { const c = DECK.cards[DECK.i]; if (c && c.say && !(DECK.rev && !DECK.back)) toggle(c.say); return; } // «Otrādi»: skaņu tikai pēc apgriešanas, lai nepasaka atbildi
    if (a === 'flip') { if (DECK.cards[DECK.i]) { DECK.back = !DECK.back; deckShow(); } return; }
    if (a === 'mix') return deckStart(DECK.set, true);
    if (a === 'rev') { DECK.rev = !DECK.rev; t.classList.toggle('on', DECK.rev); DECK.back = false; return deckShow(); }
    if (!DECK.cards.length) return;
    if (a === 'next') DECK.i = (DECK.i + 1) % DECK.cards.length;
    if (a === 'prev') DECK.i = (DECK.i - 1 + DECK.cards.length) % DECK.cards.length;
    if (a === 'know') { DECK.cards.splice(DECK.i, 1); if (DECK.i >= DECK.cards.length) DECK.i = 0; }
    if (a === 'again') { const [c] = DECK.cards.splice(DECK.i, 1); DECK.cards.push(c); if (DECK.i >= DECK.cards.length) DECK.i = 0; }
    DECK.back = false; deckShow();
  }

  // ---------- lappuses ----------
  let cur = null;
  // 🔗 automātisks uzdevums no nodarbības vārdiem: bilde + norvēģu vārds ↔ tulkojums
  const AUTO = {};
  function autoMatch(L) {
    if (AUTO[L.n] !== undefined) return AUTO[L.n];
    const seenNo = new Set(), seenLv = new Set(), pool = [];
    (L.words || []).forEach(w => { const lv = String(w[1]).split(/[;,(]/)[0].trim(); if (!w[3] || String(w[3]).startsWith('t:') || seenNo.has(w[0]) || seenLv.has(lv)) return; seenNo.add(w[0]); seenLv.add(lv); pool.push([w[0], lv, w[3]]); });
    const pairs = shuffle(pool, 'auto' + L.n).slice(0, 8);
    return (AUTO[L.n] = pairs.length >= 4 ? { type: 'match', t: 'Savieno vārdu ar tulkojumu', h: 'Vārdi no šīs nodarbības. Paskaties uz bildi, izrunā vārdu skaļi un atrodi tulkojumu.', pairs, auto: 1 } : null);
  }
  const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (x, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
  const LISTEN = {};
  function autoListen(L) {
    if (LISTEN[L.n]) return LISTEN[L.n];
    const out = [], base = w => sayNo(w[0]).replace(/^(en|ei|et|å) /, '');
    const ws = (L.words || []).filter(w => hasAud(sayNo(w[0])) && !/[,(]/.test(w[0]));
    const uniq = [...new Map(ws.map(w => [sayNo(w[0]), w])).values()];
    if (uniq.length >= 4) {
      const pick = shuffle(uniq, 'lw' + L.n).slice(0, 6);
      out.push(['lw', { type: 'choice', t: '🎧 Kuru vārdu tu dzirdi?', h: 'Noklausies (var vairākas reizes, arī lēni 🐢) un izvēlies vārdu, ko dzirdi.', items: pick.map(w => { const t = sayNo(w[0]); const others = uniq.filter(x => x !== w).map(x => sayNo(x[0])).sort((a, b) => lev(base([a]), base([t])) - lev(base([b]), base([t]))).slice(0, 2); const o = shuffle([t].concat(others), 'o' + t); return { au: t, q: '', o: o.map(x => '*' + x + '*'), a: o.indexOf(t), why: `*${t}* — ${w[1]}.` }; }) }]);
    }
    const rs = (L.read || []).filter(r => hasAud(r[0]));
    if (rs.length >= 2) out.push(['ld', { type: 'gap', t: '🎧 Diktāts: uzraksti, ko dzirdi', h: 'Noklausies frāzi un uzraksti to norvēģiski. Lielie burti un pieturzīmes nav svarīgi. Norvēģu burti — ar pogām æ ø å.', items: rs.slice(0, 5).map(r => ({ au: r[0], q: '', a: r[0], lv: '', why: `${r[2]}` })) }]);
    if (L.story && L.story.p.filter(p => hasAud(p[0])).length >= 3 && L.listenQ) out.push(['lq', L.listenQ]);
    return (LISTEN[L.n] = out);
  }
  const exList = L => { const out = []; (L.ex || []).forEach((e, k) => out.push(['e' + k, e])); (((window.MISSIONS || {})[L.n]) || []).forEach((e, k) => out.push(['m' + k, e])); const a = autoMatch(L); if (a) out.push(['w', a]); autoListen(L).forEach(x => out.push(x)); if (L.story && L.story.q) out.push(['s', L.story.q]); return out; };
  function lessonPct(L) {
    const r = S.r[L.n] || {}; let ok = 0, t = 0;
    exList(L).forEach(([k, e]) => { if (e.type === 'free') return; const n = itemsOf(e).length; t += n; if (r[k]) ok += r[k].ok; });
    return t ? Math.round(ok / t * 100) : 0;
  }
  function home() {
    cur = null;
    const done = LESSONS.filter(L => lessonPct(L) >= 80).length;
    const card = (p) => { const L = LESSONS.find(x => x.n === p.n); if (!L) return `<div class="lcard soon"><span class="n">${p.n}. nodarbība · drīzumā</span><span class="t">${esc(p.t)}</span><span class="e">${esc(p.no || '')}</span></div>`; const pc = lessonPct(L); return `<a class="lcard${pc >= 80 ? ' done' : ''}" href="#/l/${L.n}"><span class="n">${L.n}. nodarbība${pc ? ' · ' + pc + ' %' : ''}</span><span class="t">${esc(L.t)}</span><span class="e">${esc(L.no)}</span><div class="bar"><i style="width:${pc}%"></i></div></a>`; };
    view().innerHTML = `<div class="hero">${PELLE_SVG}<div><div class="lv-tag">Bokmål · A1 · latviski</div><h1>Norvēģu valoda no nulles</h1><p class="sub">${PLAN.length} nodarbības: vispirms izruna, tad gramatika un ikdienas tēmas. Katrā — skaidrs likums, vārdi bildēs, vingrinājumi ar pašpārbaudi un nodaļa par tuklīti Pelli.</p></div></div>
      ${pelle(S.seen ? 'Prieks tevi atkal redzēt! Kafija jau vārās. Turpinām tur, kur palikām?' : 'Hei! Es esmu Pelle — tuklītis (norvēģiski *lundefugl*) no Røst salas. Es mācīšu tev norvēģu valodu. Sāksim ar skaņām: kas labi izrunā, tas drosmīgi runā. *Skal vi begynne?* — Sāksim?')}
      <div class="box"><h4>Kā mācīties</h4><p>Ej pēc kārtas. Izlasi likumu, apskati vārdus, izpildi vingrinājumus un spied <b>«Pārbaudīt»</b>. Nodarbība ir apgūta, kad ir vismaz <b>80 %</b>. Norvēģu vārdus izrunā skaļi — arī tad, ja neviens nedzird.</p><p class="row"><span>Apgūtas: <b>${done}</b> no ${PLAN.length}</span> <a class="btn small" href="#/izruna">🗣 Izrunas špikeris</a> <a class="btn small" href="#/vardnica">📖 Vārdnīca</a></p></div>
      ${MARKS}${CARDKEY()}
      ${BLOCKS.map(b => `<div class="blockh"><h2>${esc(b.t)}</h2><span class="sub">${esc(b.d || '')}</span></div><div class="cards">${PLAN.filter(p => p.n >= b.from && p.n <= b.to).map(card).join('')}</div>`).join('')}
      ${EX ? `<div class="blockh"><h2>🎓 Noslēguma eksāmens</h2><span class="sub">${EX.items.length} uzdevumi · automātiska pārbaude · ${EX.pass} %</span></div><a class="lcard exam-card${(S.exam && S.exam.best >= EX.pass) ? ' done' : ''}" href="#/eksamens"><span class="n">${S.exam && S.exam.best != null ? 'Labākais rezultāts: ' + S.exam.best + ' %' : 'Vēl nav kārtots'}</span><span class="t">Pārbaudi visu A1 kursu</span><span class="e">Sluttest</span><div class="bar"><i style="width:${(S.exam && S.exam.best) || 0}%"></i></div></a>` : ''}`;
    S.seen = 1; save();
  }
  // 📊 nodarbības progresa josla zem galvenes: lipīga, atjaunojas pēc katras pārbaudes; ≥ 80 % — zaļa
  function lprog(L) {
    let el = $('#lprog');
    if (!el) { const top = $('.top'); if (!top) return; top.insertAdjacentHTML('afterend', '<div id="lprog" class="lprog" hidden role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><span></span></div>'); el = $('#lprog'); }
    if (!L) { el.hidden = true; return; }
    const pc = lessonPct(L), done = pc >= 80;
    el.hidden = false; el.classList.toggle('done', done); el.setAttribute('aria-valuenow', pc);
    el.style.top = ($('.top') ? $('.top').offsetHeight : 0) + 'px';
    $('i', el).style.width = pc + '%';
    $('span', el).textContent = `${L.n}. nodarbība · ${pc} %${done ? ' · apgūta ✓' : pc ? ' · apgūšanai vajag 80 %' : ' · sāc ar vingrinājumiem'}`;
  }
  function lesson(n) {
    const L = LESSONS.find(x => x.n === n); if (!L) return home();
    cur = L;
    const prev = LESSONS.find(x => x.n === n - 1), next = LESSONS.find(x => x.n === n + 1);
    const exs = exList(L);
    let h = `${MARKS}<div class="lhead"><div class="lv-tag">${n}. nodarbība · ${esc(L.block || '')}</div><h1>${esc(L.t)}</h1><p class="sub"><i class="no">${esc(L.no)}</i> · <span class="pct">${lessonPct(L)} %</span></p></div>`;
    if (L.pelle) h += pelle(L.pelle);
    if (L.goals) h += `<div class="box"><h4>Pēc šīs nodarbības tu varēsi</h4><ul class="goals">${L.goals.map(g => `<li>${fmt(g)}</li>`).join('')}</ul></div>`;
    h += `<nav class="toc"><a href="#" data-goto="t-th">📘 Likums</a>${L.words ? '<a href="#" data-goto="t-w">🖍 Vārdi</a>' : ''}${L.read ? '<a href="#" data-goto="t-rd">👀 Izlasi</a>' : ''}<a href="#" data-goto="t-ex">✏️ Vingrinājumi</a>${L.story ? '<a href="#" data-goto="t-st">📖 Pelle</a>' : ''}${(window.EXTRA || {})[n] ? '<a href="#" data-goto="t-fx">💡 Fakti</a><a href="#" data-goto="t-yt">📺 Video</a>' : ''}<a href="#" data-goto="t-fc">🃏 Kartītes</a>${SLOWB()}</nav>${Object.keys(AUD).length ? '<p class="sub au-tip">🔊 Pieskaries jebkuram norvēģu vārdam vai teikumam ar 🔊, lai to noklausītos. 🐢 — lēnāk.</p>' : ''}`;
    h += `<div id="t-th">${(L.th || []).map(s => (s.h ? `<h2>${fmt(s.h)}</h2>` : '') + trHTML(s.html || '') + (s.cols ? genderCols(s.cols) : '') + (s.cards ? wordGrid(s.cards) : '') + (s.after ? trHTML(s.after) : '')).join('')}</div>`;
    if (L.words && L.n === 1) h += `<h2 id="t-w">🖍 Nodarbības vārdi</h2>${CARDKEY(true)}`;
    if (L.words) h += `${L.n === 1 ? '' : '<h2 id="t-w">🖍 Nodarbības vārdi</h2>'}<p class="sub">Izrunā katru vārdu skaļi. Lietvārdiem zīme uz bildes rāda dzimti: ūsas — <b class="gl g-en">en</b>, bantīte — <b class="gl g-ei">ei</b>, pārgriezts — <b class="gl g-et">et</b>.</p>${wordGroups(L.words)}`;
    if (L.read) h += `<h2 id="t-rd">👀 Izlasi pats</h2><p class="sub">Vispirms izlasi frāzi skaļi bez palīdzības. Tad pieskaries kartītei — parādīsies izruna un tulkojums.</p><div class="rd-g">${L.read.map((r, i) => `<button type="button" class="rd" style="--rd:${RDC[i % RDC.length]}"><span class="rd-e">${esc(r[3] || '')}</span><span class="rd-no">${esc(r[0])}</span><span class="rd-tr">${trx('[' + esc(r[1]) + ']')}</span><span class="rd-lv">${esc(r[2])}</span><span class="rd-hint">👆 pieskaries, lai pārbaudītu</span>${SAYB(r[0], 'rd-say')}</button>`).join('')}</div>`;
    h += `<h2 id="t-ex">✏️ Vingrinājumi</h2><p class="sub">Atbildes saglabājas šajā pārlūkā. Norvēģu burtus æ, ø, å vari ielikt ar pogām blakus laukam.</p>`;
    exs.forEach(([k, e], i) => { if (k === 's') return; h += exHTML(e, k, `${n}.${i + 1}. ${e.t}`); });
    if (L.story) {
      const st = L.story;
      h += `<h2 id="t-st">📖 Pelles stāsts</h2><div class="story" data-story><h3>${esc(st.title)}</h3><div class="st-tg">${STTG}${st.p.some(p => hasAud(p[0])) ? `<button type="button" class="btn small pri" data-act="story-play">▶ Klausīties visu stāstu</button>${SLOWB()}` : ''}</div>${st.intro ? `<p class="sub">${fmt(st.intro)}</p>` : ''}${st.gl ? `<div class="gloss">${st.gl.map(g => `<span><b>${esc(g[0])}</b> — ${esc(g[1])}</span>`).join('')}</div>` : ''}${st.p.map(p => { const m = /^\[([^\]]*)\]\s*—\s*([\s\S]*)$/.exec(p[1]); return `<p class="s"${hasAud(p[0]) ? ` data-say="${esc(sayKey(p[0]))}"` : ''}>${SAYB(p[0])}${fmt(p[0])}${m ? `<span class="trt">${trx('[' + esc(m[1]) + ']')}</span><span class="lvt">${fmt(m[2])}</span>` : `<span class="lvt">${fmt(p[1])}</span>`}</p>`; }).join('')}${st.end ? `<p class="sub"><b>${fmt(st.end)}</b></p>` : ''}</div>`;
      if (st.q) h += exHTML(st.q, 's', `${n}.${exs.length}. ${st.q.t || 'Jautājumi par stāstu'}`);
    }
    const X = (window.EXTRA || {})[n] || {};
    if (X.facts) h += `<h2 id="t-fx">💡 Interesanti fakti</h2><div class="facts">${X.facts.map((f, i) => `<div class="fact" style="--rd:${RDC[i % RDC.length]}"><span class="fact-n">${i + 1}</span><p>${fmt(f)}</p></div>`).join('')}</div>`;
    if (X.video) h += `<h2 id="t-yt">📺 Noskaties</h2><p class="sub">Video no YouTube — norvēģu dziesmas bērniem un īsas nodarbības. Ieslēdz subtitrus, ja vajag.</p><div class="yt-g">${X.video.map(([id, t, k]) => `<div class="yt-c"><button type="button" class="yt" data-yt="${esc(id)}" aria-label="Skatīties: ${esc(t)}"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt=""><span class="yt-p">▶</span></button><div class="yt-t"><span class="yt-k ${k === 'b' ? 'kid' : ''}">${k === 'b' ? '🧸 bērniem' : '🎓 mācību video'}</span> ${esc(t)}</div><a class="yt-l" href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">Atvērt YouTube ↗</a></div>`).join('')}</div>`;
    h += deckHTML(L, X);
    if (L.finale) h += trHTML(L.finale.replace('{pelle}', PELLE_SVG).replace('{exam}', S.exam && S.exam.best != null ? S.exam.best + ' %' + (S.exam.best >= (EX ? EX.pass : 80) ? ' — nokārtots ✓' : ' — vēl nav nokārtots') : 'vēl nav kārtots').replace('{done}', LESSONS.filter(x => lessonPct(x) >= 80).length).replace('{all}', PLAN.length || LESSONS.length));
    h += `<div class="lnav">${prev ? `<a class="btn" href="#/l/${prev.n}">← ${prev.n}. ${esc(prev.t)}</a>` : '<a class="btn" href="#/">← Uz sākumu</a>'}${next ? `<a class="btn pri" href="#/l/${next.n}">${next.n}. ${esc(next.t)} →</a>` : '<a class="btn" href="#/">Uz sākumu</a>'}</div>`;
    view().innerHTML = h;
    if (window.VIZ) window.VIZ.mount(view());
    lprog(L);
    voiceify($('#t-th'));
    if ($('[data-fc]')) { DECK.rev = false; deckStart((L.words || []).length ? 'w' : 'r', false); }
    // atjauno pārbaudītos blokus
    exs.forEach(([k, e]) => { const R = (S.r[n] || {})[k]; const sec = $(`section.ex[data-key="${k}"]`); if (R && R.done && sec && e.type !== 'free') showResult(sec, e, R.a); });
  }
  function dict() {
    cur = null;
    const all = []; LESSONS.forEach(L => (L.words || []).forEach(w => all.push([w, L.n])));
    view().innerHTML = `${MARKS}<div class="lv-tag">Uzziņas</div><h1>📖 Vārdnīca</h1><p class="sub">${all.length} vārdi no gatavajām nodarbībām. Meklē norvēģiski vai latviski.</p><input class="search" id="q" placeholder="Meklēt: hus, māja…" autocomplete="off"><div class="ob-g" id="dl">${all.map(([w, n]) => wordCard(w).replace('<div class="ob-c', `<div data-s="${esc(norm(w[0] + ' ' + w[1]))}" title="${n}. nodarbība" class="ob-c`)).join('')}</div>`;
    $('#q').addEventListener('input', e => { const q = norm(e.target.value); $$('#dl .ob-c').forEach(c => { c.hidden = q && !c.dataset.s.includes(q); }); });
  }
  function cheat() {
    cur = null;
    const C = window.CHEAT || [];
    stopAll();
    view().innerHTML = `<div class="lv-tag">Uzziņas</div><h1>🗣 Izrunas špikeris</h1><p class="sub">Visi lasīšanas likumi vienuviet. Izruna kvadrātiekavās — latviešu burtiem; kā to lasīt — 6. sadaļā.</p>${C.map(s => `<h2>${fmt(s.h)}</h2>${trHTML(s.html)}`).join('')}`;
    if (window.VIZ) window.VIZ.mount(view());
    voiceify(view());
  }
  // ---------- 🎓 noslēguma eksāmens: viss pārbaudās automātiski, vienā iesniegšanā ----------
  const EX = window.EXAM || null;
  let examT0 = 0, examTimer = 0, examOn = false; // examOn — eksāmens sākts (pēc «Sākt» un apstiprinājuma); taimeris skaita no examT0
  const exPart = it => ({ type: it.type });
  function examAnswers(root) {
    return EX.items.map((it, i) => {
      const li = $(`li[data-i="${i}"]`, root);
      if (it.type === 'gap') return $('input', li).value;
      if (it.type === 'order') return $$('[data-built] .chip', li).map(b => +b.dataset.k);
      const s = $('.opt.sel', li); if (!s) return undefined;
      return it.type === 'tf' ? s.dataset.v === 'true' : +s.dataset.v;
    });
  }
  const examRight = (it, a) => isRight(exPart(it), it, it.type === 'order' ? (Array.isArray(a) ? a.map(k => it.w.split(' ')[k]).join(' ') : '') : a);
  function exam() {
    cur = null; clearInterval(examTimer);
    if (!EX) return home();
    const R = S.exam || {}, last = R.view ? R.last : null, N = EX.items.length;
    let h = `<div class="lv-tag">Bokmål · A1</div><h1>🎓 Noslēguma eksāmens</h1>
      <div class="box exam-info"><p><b>${N} uzdevumi</b>, ${EX.parts.length} daļas — kā īstā A1 eksāmenā: ${EX.parts.map(pt => `<b>${esc(pt.t.replace(/^\d+\. daļa\. /, ''))}</b> (${EX.items.filter(x => EX.parts[x.p] === pt).length})`).join(', ')}. Uzdevumi aptver visas kursa tēmas. Viss tiek pārbaudīts automātiski — rezultātu redzēsi uzreiz pēc iesniegšanas.</p>
      <p>Klausīšanās uzdevumos noderēs austiņas vai skaļrunis. Runāšanu automātiski pārbaudīt nevar, tāpēc tās eksāmenā nav — to trenē nodarbībās, lasot skaļi.</p>
      <p>Lai nokārtotu, vajag vismaz <b>${EX.pass} %</b> (${Math.ceil(N * EX.pass / 100)} pareizas atbildes no ${N}). Ieteicamais laiks — ap ${EX.minutes} minūtēm, bet laiks nav ierobežots. Eksāmenu var kārtot atkārtoti; saglabājas labākais rezultāts.</p>
      ${R.best != null ? `<p>Tavs labākais rezultāts: <b>${R.best} %</b>${R.best >= EX.pass ? ' — <b class="pass">nokārtots ✓</b>' : ''} · mēģinājumi: ${R.tries || 0}</p>` : ''}</div>`;
    if (last) {
      const ok = last.ok, p = Math.round(ok / N * 100), pass = p >= EX.pass;
      const bad = {}; EX.items.forEach((it, i) => { if (!examRight(it, last.a[i])) bad[it.n] = (bad[it.n] || 0) + 1; });
      const rep = Object.keys(bad).map(Number).sort((a, b) => a - b);
      h += `<div class="exam-res ${pass ? 'pass' : 'fail'}" id="exam-res"><div class="big">${p} %</div><div><b>${pass ? 'Eksāmens nokārtots! 🎉' : 'Eksāmens vēl nav nokārtots'}</b><br>${ok} pareizi no ${N} · vajadzīgi ${EX.pass} %${last.sec ? ` · laiks: ${Math.floor(last.sec / 60)} min ${last.sec % 60} s` : ''}</div></div>
        ${pelle(pass ? (p === 100 ? 'Visi piecdesmit — bez nevienas kļūdas! *Helt rått!* Es dejoju uz klints.' : '*Gratulerer!* A1 ir tavs. Pārskati kļūdas zemāk — un uz priekšu, uz A2!') : 'Nekas, *det går bra*. Zemāk ir saraksts, ko atkārtot. Atkārto šīs nodarbības un mēģini vēlreiz — es gaidīšu ar kafiju.')}
        ${rep.length ? `<div class="box"><h4>📌 Ko atkārtot</h4><ul class="exam-rep">${rep.filter(n => n < 24).map(n => { const L = LESSONS.find(x => x.n === n); return `<li><a href="#/l/${n}">${n}. ${esc(L ? L.t : '')}</a> — ${bad[n]} ${bad[n] === 1 ? 'kļūda' : 'kļūdas'}</li>`; }).join('')}${bad[24] ? `<li>Lasīšana — ${bad[24]} ${bad[24] === 1 ? 'kļūda' : 'kļūdas'}: lasi Pelles stāstus bez tulkojuma.</li>` : ''}</ul></div>` : ''}
        <p class="row"><button type="button" class="btn pri" data-act="exam-retry">Kārtot vēlreiz</button><a class="btn" href="#/">Uz sākumu</a></p>`;
    } else if (!examOn) {
      h += `<div class="exam-start"><button type="button" class="btn pri big" data-act="exam-start">▶ Sākt eksāmenu</button>
        <div class="exam-warn" id="exam-warn" hidden><p>⏱ <b>Kad sāksi, ieslēgsies taimeris</b> — tas rādīs, cik laika pagājis. Ieteicamais laiks — ap ${EX.minutes} minūtēm, bet laiks nav ierobežots. Rezultātu redzēsi, kad iesniegsi visas atbildes.</p><p><b>Vai sākt?</b></p>
        <p class="row"><button type="button" class="btn pri" data-act="exam-go">Jā, sākt</button><button type="button" class="btn" data-act="exam-cancel">Vēl ne</button></p></div></div>`;
      view().innerHTML = h; return;
    } else {
      h += `<div class="exam-clock" id="exam-clock">⏱ 0:00</div>`;
    }
    h += `<section class="ex exam" data-type="exam"><ol>`;
    let part = -1, textShown = false;
    EX.items.forEach((it, i) => {
      const pi = it.p != null ? it.p : EX.parts.findIndex(p => it.n >= p.from && it.n <= p.to), P = EX.parts[pi];
      if (pi !== part) { part = pi; h += `</ol><h2 class="exam-part">${esc(P.t)}${P.no ? ` <span class="exam-no"><i class="no">${esc(P.no)}</i></span>` : ''}</h2>${P.h ? `<p class="sub">${fmt(P.h)}</p>` : ''}<ol start="${i + 1}">`; }
      if (it.read && !textShown) { textShown = true; h += `</ol><div class="story exam-text"><p class="s">${fmt(EX.text)}</p></div><ol start="${i + 1}">`; }
      h += `<li data-i="${i}">${it.sc ? `<div class="scene-h">${trHTML(it.sc)}</div>` : ''}${itemHTML(exPart(it), it, i, 'exam', last ? last.a[i] : undefined)}<div class="fb" hidden></div></li>`;
    });
    h += `</ol>${last ? '' : `<div class="foot"><button type="button" class="btn pri" data-act="exam-submit">Iesniegt eksāmenu</button></div>`}</section>`;
    view().innerHTML = h;
    const root = $('section.exam');
    if (last) {
      EX.items.forEach((it, i) => {
        const li = $(`li[data-i="${i}"]`, root), fb = $('.fb', li), r = examRight(it, last.a[i]);
        li.classList.add(r ? 'ok' : 'bad');
        $$('.opt', li).forEach(b => { const v = it.type === 'tf' ? b.dataset.v === 'true' : +b.dataset.v; if (v === it.a) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
        const rt = rightText(exPart(it), it);
        fb.hidden = false; fb.className = 'fb ' + (r ? 'ok' : 'bad');
        fb.innerHTML = (r ? '✓ Pareizi.' : `✗ Pareizi: <b>${fmt(rt)}</b>.`) + (it.why ? ' ' + fmt(it.why) : '') + (it.n < 24 ? ` <a href="#/l/${it.n}">${it.n}. nodarbība</a>` : '');
      });
      $$('button, input', root).forEach(b => { if (!b.classList.contains('say-b')) b.disabled = true; });
    } else {
      if (!examT0) examT0 = Date.now();
      examTimer = setInterval(() => { const c = $('#exam-clock'); if (!c) return clearInterval(examTimer); const sec = Math.floor((Date.now() - examT0) / 1000); c.textContent = `⏱ ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }, 1000);
    }
  }
  function examSubmit() {
    const root = $('section.exam'), a = examAnswers(root);
    const empty = a.filter(x => x == null || x === '' || (Array.isArray(x) && !x.length)).length;
    if (empty && !confirm(`Neatbildēti uzdevumi: ${empty}. Tie tiks ieskaitīti kā nepareizi. Iesniegt?`)) return;
    const ok = EX.items.filter((it, i) => examRight(it, a[i])).length, p = Math.round(ok / EX.items.length * 100);
    const R = S.exam = S.exam || {};
    R.tries = (R.tries || 0) + 1; R.last = { a, ok, at: Date.now(), sec: examT0 ? Math.round((Date.now() - examT0) / 1000) : 0 }; R.view = 1; examOn = false; examT0 = 0; clearInterval(examTimer);
    if (R.best == null || p > R.best) R.best = p;
    save(); exam(); const r = $('#exam-res'); if (r) r.scrollIntoView();
  }

  function route() {
    lprog(null);
    const h = location.hash; stopAll();
    let m;
    if ((m = /^#\/l\/(\d+)/.exec(h))) lesson(+m[1]);
    else if (h === '#/vardnica') dict();
    else if (h === '#/izruna') cheat();
    else if (h === '#/eksamens') exam();
    else home();
    pxify(view());
    $$('.top .lk, .navm a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === h));
    const nm = $('.navm'); if (nm) nm.open = false;
    window.scrollTo(0, 0);
  }

  // ---------- notikumi ----------
  document.addEventListener('click', e => {
    const sb = e.target.closest('.say-b, .sayable'); if (sb) { e.preventDefault(); e.stopPropagation(); toggle(sb.dataset.say, !!sb.dataset.slow1); return; }
    const sc = e.target.closest('.sayable-c'); if (sc) toggle(sc.dataset.say);
  }, true);
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.say-b, .sayable')) { e.preventDefault(); toggle(e.target.dataset.say, !!e.target.dataset.slow1); } });
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.act === 'story-play') return storyPlay(t);
    if (t.dataset.act === 'slow') { S.slow = !S.slow; save(); $$('.slow-t').forEach(b => b.classList.toggle('on', !!S.slow)); return; }
    const sec = t.closest('section.ex');
    if (t.dataset.key) { const inp = $('input.gap, textarea, input.search', t.closest('li, .keyhost')); if (inp) { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + t.dataset.key + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); } return; }
    if (sec && (t.classList.contains('cn-a') || t.classList.contains('cn-b'))) return cnClick(t, sec);
    if (sec && t.classList.contains('bk-c')) return bkClick(t, sec);
    if (t.classList.contains('opt')) { $$('.opt', t.parentNode).forEach(b => b.classList.remove('sel')); t.classList.add('sel'); return; }
    if (t.classList.contains('chip') && sec) { const li = t.closest('li'); const to = t.parentNode.hasAttribute('data-built') ? $('[data-pool]', li) : $('[data-built]', li); to.appendChild(t); return; }
    if (t.classList.contains('rd')) { t.classList.toggle('open'); return; }
    if (t.dataset.tg) { storyTg(t.closest('[data-story]'), t.dataset.tg); return; }
    if (t.dataset.fcset) return deckStart(t.dataset.fcset, false);
    if (t.dataset.fcact) return deckAct(t.dataset.fcact, t);
    if (t.dataset.yt) { t.outerHTML = `<iframe class="yt-f" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.dataset.yt)}?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; return; }
    if (t.dataset.act === 'exam-submit') return examSubmit();
    if (t.dataset.act === 'exam-retry') { if (S.exam) S.exam.view = 0; examOn = false; examT0 = 0; save(); exam(); return; }
    if (t.dataset.act === 'exam-start') { const w = $('#exam-warn'); if (w) { w.hidden = false; t.style.display = 'none'; w.scrollIntoView({ block: 'center' }); } return; }
    if (t.dataset.act === 'exam-cancel') { const w = $('#exam-warn'), b = $('[data-act="exam-start"]'); if (w) w.hidden = true; if (b) b.style.display = ''; return; }
    if (t.dataset.act === 'exam-go') { examOn = true; examT0 = Date.now(); exam(); window.scrollTo(0, 0); return; }
    if (!sec || !cur) return;
    const key = sec.dataset.key, ex = exList(cur).find(x => x[0] === key)[1];
    if (t.dataset.act === 'model') { $$('.model', sec).forEach(m => { m.hidden = false; });
      // apraksts: kuri atslēgvārdi ir tekstā (bez vērtējuma — tikai padoms)
      itemsOf(ex).forEach((it, i) => { if (!it.kw) return; const ta = $(`textarea[data-i="${i}"]`, sec), box = ta && ta.parentNode.querySelector('.kw'); if (!box) return; const txt = ' ' + norm(ta.value) + ' ', has = it.kw.map(k => txt.includes(' ' + norm(k))); const n = has.filter(Boolean).length;
        box.hidden = false; box.className = 'kw fb ' + (n === it.kw.length ? 'ok' : n ? '' : 'bad'); box.innerHTML = `${it.kw.map((k, j) => `<span class="kw-i${has[j] ? ' on' : ''}">${has[j] ? '✓' : '○'} ${esc(k)}</span>`).join(' ')}<br>${n === it.kw.length ? 'Lieliski — visi vārdi ir! Salīdzini ar paraugu.' : n ? `Izmantoti ${n} no ${it.kw.length}. Pamēģini pievienot pārējos.` : 'Pagaidām neviena no šiem vārdiem nav. Paskaties paraugu un pamēģini vēlreiz.'}`; }); const a = $$('textarea', sec).map(x => x.value); (S.r[cur.n] = S.r[cur.n] || {})[key] = { a, ok: 0, t: 0 }; save(); return; }
    if (t.dataset.act === 'check') {
      const a = readAnswers(sec, ex), res = showResult(sec, ex, a);
      (S.r[cur.n] = S.r[cur.n] || {})[key] = { a, ok: res.ok, t: res.t, done: 1 }; save();
      const old = $('.crow.after', sec); if (old) old.remove();
      sec.insertAdjacentHTML('beforeend', pelle(sayFor(res.p), 'small after'));
      const pc = $('.lhead .pct'); if (pc) pc.textContent = lessonPct(cur) + ' %'; lprog(cur);
    }
    if (t.dataset.act === 'reset') {
      if (S.r[cur.n]) delete S.r[cur.n][key]; save();
      sec.outerHTML = exHTML(ex, key, $('h3', sec).textContent); pxify(view());
      const pc = $('.lhead .pct'); if (pc) pc.textContent = lessonPct(cur) + ' %'; lprog(cur);
    }
  });
  document.addEventListener('click', e => { if (e.target.closest('button')) return; const c = e.target.closest('.bk-col, .bk-pool'); if (c) bkClick(c, c.closest('section.ex')); });
  document.addEventListener('dragstart', e => { const c = e.target.closest && e.target.closest('.bk-c'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.i); e.dataTransfer.effectAllowed = 'move'; } });
  document.addEventListener('dragover', e => { if (e.target.closest && e.target.closest('.bk-col, .bk-pool')) e.preventDefault(); });
  document.addEventListener('drop', e => { const c = e.target.closest && e.target.closest('.bk-col, .bk-pool'); if (!c) return; e.preventDefault(); const sec = c.closest('section.ex'), ch = $(`.bk-c[data-i="${e.dataTransfer.getData('text/plain')}"]`, sec); if (ch) { clearMarks(sec); bkMove(sec, ch, c.dataset.c); } });
  document.addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) { e.preventDefault(); const el = document.getElementById(g.dataset.goto); if (el) el.scrollIntoView({ behavior: 'smooth' }); } });
  document.addEventListener('click', e => { const r = e.target.closest('[data-reset-all]'); if (!r) return; if (confirm('Dzēst visu progresu šajā pārlūkā?')) { S = { r: {} }; save(); route(); } });
  // 📚 Tēmas — navigācija augšējā joslā
  (function navMenu() {
    const top = $('.top'), sp = $('.top .sp'); if (!top || !sp) return;
    const lessonLink = p => { const L = LESSONS.find(x => x.n === p.n); return L ? `<a href="#/l/${p.n}"><b>${p.n}.</b> ${esc(L.t)}</a>` : `<span class="soon"><b>${p.n}.</b> ${esc(p.t)}</span>`; };
    sp.insertAdjacentHTML('afterend', `<details class="navm"><summary class="lk">📚<span class="tx"> Tēmas</span></summary><div class="navm-p">${BLOCKS.map(b => `<div class="navm-b"><div class="navm-h">${esc(b.t)}</div>${PLAN.filter(p => p.n >= b.from && p.n <= b.to).map(lessonLink).join('')}</div>`).join('')}${EX ? '<div class="navm-b"><a href="#/eksamens">🎓 Noslēguma eksāmens</a></div>' : ''}</div></details>`);
    document.addEventListener('click', e => { const m = $('.navm'); if (m && m.open && !e.target.closest('.navm')) m.open = false; });
  })();
  window.addEventListener('hashchange', route);
  route();
  window.__NOLV = { EXAM: EX, examRight, LESSONS, itemsOf, rightText, isRight, exList, lessonPct, norm }; // pārbaudes skriptam
})();
