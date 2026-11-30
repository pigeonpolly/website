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
    return `<div class="ob-c${art ? ' g-' + art : ''}">${e ? `<div class="ob-p">${pic(e, art, y)}</div>` : ''}<b class="ob-w">${name}</b>${tr ? `<span class="ob-tr">${trx('[' + esc(tr) + ']')}</span>` : ''}<span class="ob-lv">${esc(lv)}</span></div>`;
  }
  const wordGrid = ws => `<div class="ob-g">${ws.map(wordCard).join('')}</div>`;
  function genderCols(ws) {
    const g = { en: [], ei: [], et: [] }; ws.forEach(w => { const a = artOf(w[0]); if (g[a]) g[a].push(w); });
    const hd = { en: 'en — ar ūsām', ei: 'ei — ar bantīti', et: 'et — pārgriezts' };
    return `<div class="ob-3">${['en', 'ei', 'et'].map(a => `<div class="g-${a}"><div class="ob-hd">${hd[a]}</div><div class="ob-g">${g[a].map(wordCard).join('')}</div></div>`).join('')}</div>`;
  }

  // «Kā lasīt vārdu kartītes» — sākumlapā un 1. nodarbībā
  const CARDKEY = () => `<div class="box"><h4>🖍 Kā lasīt vārdu kartītes</h4>
    <div class="cardkey">${[['en fisk', 'zivs', 'fisk', '🐟', '<b class="gl g-en">en</b> — vīriešu dzimte: bildei <b>ūsas</b>.'], ['ei bok', 'grāmata', 'būk', '📕', '<b class="gl g-ei">ei</b> — sieviešu dzimte: bildei <b>bantīte</b>.'], ['et hus', 'māja', 'hʉ:s', '🏠', '<b class="gl g-et">et</b> — nekatrā dzimte: bilde <b>pārgriezta uz pusēm</b>.']].map(w => wordCard(w).replace(/<\/div>$/, `<p>${w[4]}</p></div>`)).join('')}</div>
    <p><b>Kam vispār vajadzīga dzimte?</b> No lietvārda dzimtes atkarīgas citu vārdu formas blakus tam — tāpat kā latviski: «liel<b>s</b> galds», bet «liel<b>a</b> māja», «man<b>s</b>», bet «man<b>a</b>». Norvēģu valodā dzimte nosaka artikulu (<i class="no">en bil, ei bok, et hus</i>), galotni «tā, šī» (<i class="no">bilen, boka, huset</i>), īpašības vārdu (<i class="no">en stor bil</i>, bet <i class="no">et stort hus</i>), vārdu «mans» (<i class="no">bilen min</i>, bet <i class="no">huset mitt</i>) un to, vai teikt <i class="no">den</i> vai <i class="no">det</i>. Ja sajauksi dzimti, tevi sapratīs, bet tas skanēs kā latviski «liels māja».</p>
    <p><b>Kāpēc tieši tādas zīmes?</b> Norvēģu lietvārdiem ir trīs dzimtes. <b>Ūsas</b> — vīriešu dzimte, artikuls <i class="no">en</i>. <b>Bantīte</b> — sieviešu dzimte, artikuls <i class="no">ei</i>. Bet <i class="no">et</i> ir <b>nekatrā</b> dzimte — «ne viena, ne otra»: šie vārdi it kā nevarēja izlemt, pie kuras no divām lielajām dzimtēm piederēt, tāpēc bilde ir <b>pārgriezta uz pusēm</b>. To saka arī pats nosaukums: latīņu <i>neutrum</i> un latviešu «nekatrs» nozīmē «neviens no abiem».</p>
    <p>Ieraugi ūsas — saki <i class="no">en</i>, bantīti — <i class="no">ei</i>, pārgrieztu — <i class="no">et</i>. Vārdiem bez zīmes (darbības vārdiem, īpašības vārdiem u. c.) dzimtes nav. Sīkāk par dzimtēm — 10. nodarbībā.</p>
    <p><b>Kāpēc dzimtes nesakrīt ar latviešu?</b> Dzimte ir vārda, nevis lietas īpašība: māja pati par sevi nav ne «viņš», ne «viņa». Senajā pirmvalodā, no kuras cēlušās gan norvēģu, gan latviešu valoda, bija trīs dzimtes. Norvēģu valoda tās saglabāja, bet latviešu valoda nekatro dzimti zaudēja — tās vārdi pārgāja vīriešu vai sieviešu dzimtē. Abas valodas tūkstošiem gadu attīstījās atsevišķi, un vārdi nonāca dzimtēs pēc savas formas, nevis pēc nozīmes. Tāpēc «māja» latviski ir sieviešu dzimtē, bet norvēģiski — <i class="no">et hus</i>, nekatrā.</p>
    <p>Un vēl: ap 400 gadu Norvēģija bija vienā valstī ar Dāniju, un dāņu valodā vīriešu un sieviešu dzimte saplūda vienā. Bokmål izauga no dāņu rakstu valodas — tāpēc tajā <i class="no">ei</i> vārdus drīkst lietot arī ar <i class="no">en</i>: <i class="no">ei bok</i> un <i class="no">en bok</i> — abi pareizi.</p>
    <p><b>Zem vārda</b> — izruna latviešu burtiem, apakšā — tulkojums. Garumzīme — garš patskanis: ${trx('[būk]')}. Iekrāsotie burti ${trx('[ø] [y] [æ] [ʉ]')} — norvēģu skaņas, kuru latviešu valodā nav (1. nodarbība); dubults iekrāsots burts — garš: ${trx('[by:]')}. ${trx('[ç]')} — šņācoša skaņa kā vācu «ich» beigās, ${trx('[ŋ]')} — viena skaņa, kā n vārdā «banka», pelēks ${trx('[ə]')} — vājš, gandrīz neizrunāts e.</p></div>`;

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
    }
    return false;
  }
  const rightText = (ex, it) => ex.type === 'choice' ? it.o[it.a] : ex.type === 'tf' ? (it.a ? 'Patiesi' : 'Nepatiesi') : ex.type === 'sort' ? ex.cats[it.a] : ex.type === 'gap' ? [].concat(it.a)[0] : ex.type === 'order' ? it.w : it.a;
  const KEYS = `<span class="keys">${['æ', 'ø', 'å'].map(k => `<button type="button" data-key="${k}" tabindex="-1">${k}</button>`).join('')}</span>`;

  function itemHTML(ex, it, i, key, a) {
    const name = `${key}-${i}`;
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
      case 'match': {
        const opts = shuffle(ex.pairs.map(p => p[1]), key);
        return `<div class="mrow"><i class="no">${esc(it.q)}</i><select class="m" name="${name}"><option value="">— izvēlies —</option>${opts.map(o => `<option${a === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
      }
    }
    return '';
  }
  function exHTML(ex, key, title) {
    const R = (S.r[cur.n] || {})[key];
    const items = itemsOf(ex);
    if (ex.type === 'free') {
      return `<section class="ex" data-key="${key}" data-type="free"><h3>${fmt(title || ex.t || 'Raksti pats')}</h3>${ex.h ? `<p class="h">${fmt(ex.h)}</p>` : ''}<ol>${items.map((it, i) => `<li>${fmt(it.q)}<textarea class="free" data-i="${i}">${esc((R && R.a && R.a[i]) || '')}</textarea><div class="model" hidden>Paraugs: ${fmt(it.model)}</div></li>`).join('')}</ol><div class="foot"><button type="button" class="btn" data-act="model">Parādīt paraugu</button><span class="score lvh">Šo uzdevumu nevērtē — salīdzini ar paraugu.</span></div></section>`;
    }
    return `<section class="ex" data-key="${key}" data-type="${ex.type}"><h3>${fmt(title || ex.t)}</h3>${ex.h ? `<p class="h">${fmt(ex.h)}</p>` : ''}<ol>${items.map((it, i) => `<li data-i="${i}">${itemHTML(ex, it, i, key, R && R.a ? R.a[i] : undefined)}<div class="fb" hidden></div></li>`).join('')}</ol><div class="foot"><button type="button" class="btn pri" data-act="check">Pārbaudīt</button><button type="button" class="btn" data-act="reset">Mēģināt vēlreiz</button><span class="score"></span></div></section>`;
  }
  // nolasa atbildes no lapas
  function readAnswers(sec, ex) {
    return itemsOf(ex).map((it, i) => {
      const li = $(`li[data-i="${i}"]`, sec);
      if (ex.type === 'gap') return $('input', li).value;
      if (ex.type === 'match') return $('select', li).value;
      if (ex.type === 'order') return $$('[data-built] .chip', li).map(b => +b.dataset.k);
      const s = $('.opt.sel', li); if (!s) return undefined;
      const v = s.dataset.v; return ex.type === 'tf' ? v === 'true' : +v;
    });
  }
  function showResult(sec, ex, ans) {
    let ok = 0; const items = itemsOf(ex);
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
  function clearResult(sec) { $$('li', sec).forEach(li => { li.classList.remove('ok', 'bad'); const fb = $('.fb', li); if (fb) fb.hidden = true; $$('.opt', li).forEach(b => b.classList.remove('right', 'wrong')); }); $('.score', sec).textContent = ''; const pf = $('.crow.after', sec); if (pf) pf.remove(); }

  // ---------- lappuses ----------
  let cur = null;
  const exList = L => { const out = []; (L.ex || []).forEach((e, k) => out.push(['e' + k, e])); if (L.story && L.story.q) out.push(['s', L.story.q]); return out; };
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
  function lesson(n) {
    const L = LESSONS.find(x => x.n === n); if (!L) return home();
    cur = L;
    const prev = LESSONS.find(x => x.n === n - 1), next = LESSONS.find(x => x.n === n + 1);
    const exs = exList(L);
    let h = `${MARKS}<div class="lhead"><div class="lv-tag">${n}. nodarbība · ${esc(L.block || '')}</div><h1>${esc(L.t)}</h1><p class="sub"><i class="no">${esc(L.no)}</i> · <span class="pct">${lessonPct(L)} %</span></p></div>`;
    if (L.pelle) h += pelle(L.pelle);
    if (L.goals) h += `<div class="box"><h4>Pēc šīs nodarbības tu varēsi</h4><ul class="goals">${L.goals.map(g => `<li>${fmt(g)}</li>`).join('')}</ul></div>`;
    h += `<nav class="toc"><a href="#" data-goto="t-th">📘 Likums</a>${L.words ? '<a href="#" data-goto="t-w">🖍 Vārdi</a>' : ''}${L.read ? '<a href="#" data-goto="t-rd">👀 Izlasi</a>' : ''}<a href="#" data-goto="t-ex">✏️ Vingrinājumi</a>${L.story ? '<a href="#" data-goto="t-st">📖 Pelle</a>' : ''}</nav>`;
    h += `<div id="t-th">${(L.th || []).map(s => (s.h ? `<h2>${fmt(s.h)}</h2>` : '') + trHTML(s.html || '') + (s.cols ? genderCols(s.cols) : '') + (s.cards ? wordGrid(s.cards) : '') + (s.after ? trHTML(s.after) : '')).join('')}</div>`;
    if (L.words && L.n === 1) h += `<h2 id="t-w">🖍 Nodarbības vārdi</h2>${CARDKEY()}`;
    if (L.words) h += `${L.n === 1 ? '' : '<h2 id="t-w">🖍 Nodarbības vārdi</h2>'}<p class="sub">Izrunā katru vārdu skaļi. Lietvārdiem zīme uz bildes rāda dzimti: ūsas — <b class="gl g-en">en</b>, bantīte — <b class="gl g-ei">ei</b>, pārgriezts — <b class="gl g-et">et</b>.</p>${wordGrid(L.words)}`;
    if (L.read) h += `<h2 id="t-rd">👀 Izlasi pats</h2><p class="sub">Vispirms izlasi frāzi skaļi bez palīdzības. Tad pieskaries kartītei — parādīsies izruna un tulkojums.</p><div class="rd-g">${L.read.map((r, i) => `<button type="button" class="rd" style="--rd:${RDC[i % RDC.length]}"><span class="rd-e">${esc(r[3] || '')}</span><span class="rd-no">${esc(r[0])}</span><span class="rd-tr">${trx('[' + esc(r[1]) + ']')}</span><span class="rd-lv">${esc(r[2])}</span><span class="rd-hint">👆 pieskaries, lai pārbaudītu</span></button>`).join('')}</div>`;
    h += `<h2 id="t-ex">✏️ Vingrinājumi</h2><p class="sub">Atbildes saglabājas šajā pārlūkā. Norvēģu burtus æ, ø, å vari ielikt ar pogām blakus laukam.</p>`;
    exs.forEach(([k, e], i) => { if (k === 's') return; h += exHTML(e, k, `${i + 1}. ${e.t}`); });
    if (L.story) {
      const st = L.story;
      h += `<h2 id="t-st">📖 Pelles stāsts</h2><div class="story" data-story><div class="row" style="justify-content:space-between"><h3>${esc(st.title)}</h3><button type="button" class="btn small" data-act="lv">Paslēpt tulkojumu</button></div>${st.intro ? `<p class="sub">${fmt(st.intro)}</p>` : ''}${st.gl ? `<div class="gloss">${st.gl.map(g => `<span><b>${esc(g[0])}</b> — ${esc(g[1])}</span>`).join('')}</div>` : ''}${st.p.map(p => `<p class="s">${fmt(p[0])}<span class="lvt">${fmt(p[1])}</span></p>`).join('')}${st.end ? `<p class="sub"><b>${fmt(st.end)}</b></p>` : ''}</div>`;
      if (st.q) h += exHTML(st.q, 's', st.q.t || 'Jautājumi par stāstu');
    }
    if (L.finale) h += trHTML(L.finale.replace('{pelle}', PELLE_SVG).replace('{exam}', S.exam && S.exam.best != null ? S.exam.best + ' %' + (S.exam.best >= (EX ? EX.pass : 80) ? ' — nokārtots ✓' : ' — vēl nav nokārtots') : 'vēl nav kārtots').replace('{done}', LESSONS.filter(x => lessonPct(x) >= 80).length).replace('{all}', PLAN.length || LESSONS.length));
    h += `<div class="lnav">${prev ? `<a class="btn" href="#/l/${prev.n}">← ${prev.n}. ${esc(prev.t)}</a>` : '<a class="btn" href="#/">← Uz sākumu</a>'}${next ? `<a class="btn pri" href="#/l/${next.n}">${next.n}. ${esc(next.t)} →</a>` : '<a class="btn" href="#/">Uz sākumu</a>'}</div>`;
    view().innerHTML = h;
    if (window.VIZ) window.VIZ.mount(view());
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
    view().innerHTML = `<div class="lv-tag">Uzziņas</div><h1>🗣 Izrunas špikeris</h1><p class="sub">Visi lasīšanas likumi vienuviet. Izruna kvadrātiekavās — latviešu burtiem; kā to lasīt — 6. sadaļā.</p>${C.map(s => `<h2>${fmt(s.h)}</h2>${trHTML(s.html)}`).join('')}`;
    if (window.VIZ) window.VIZ.mount(view());
  }
  // ---------- 🎓 noslēguma eksāmens: viss pārbaudās automātiski, vienā iesniegšanā ----------
  const EX = window.EXAM || null;
  let examT0 = 0, examTimer = 0;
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
      <div class="box exam-info"><p><b>${N} uzdevumi</b> par visām kursa tēmām: izruna, gramatika, vārdi, ikdienas situācijas un lasīšana. Viss tiek pārbaudīts automātiski — rezultātu redzēsi uzreiz pēc iesniegšanas.</p>
      <p>Lai nokārtotu, vajag vismaz <b>${EX.pass} %</b> (${Math.ceil(N * EX.pass / 100)} pareizas atbildes no ${N}). Ieteicamais laiks — ap ${EX.minutes} minūtēm, bet laiks nav ierobežots. Eksāmenu var kārtot atkārtoti; saglabājas labākais rezultāts.</p>
      ${R.best != null ? `<p>Tavs labākais rezultāts: <b>${R.best} %</b>${R.best >= EX.pass ? ' — <b class="pass">nokārtots ✓</b>' : ''} · mēģinājumi: ${R.tries || 0}</p>` : ''}</div>`;
    if (last) {
      const ok = last.ok, p = Math.round(ok / N * 100), pass = p >= EX.pass;
      const bad = {}; EX.items.forEach((it, i) => { if (!examRight(it, last.a[i])) bad[it.n] = (bad[it.n] || 0) + 1; });
      const rep = Object.keys(bad).map(Number).sort((a, b) => a - b);
      h += `<div class="exam-res ${pass ? 'pass' : 'fail'}" id="exam-res"><div class="big">${p} %</div><div><b>${pass ? 'Eksāmens nokārtots! 🎉' : 'Eksāmens vēl nav nokārtots'}</b><br>${ok} pareizi no ${N} · vajadzīgi ${EX.pass} %</div></div>
        ${pelle(pass ? (p === 100 ? 'Visi piecdesmit — bez nevienas kļūdas! *Helt rått!* Es dejoju uz klints.' : '*Gratulerer!* A1 ir tavs. Pārskati kļūdas zemāk — un uz priekšu, uz A2!') : 'Nekas, *det går bra*. Zemāk ir saraksts, ko atkārtot. Atkārto šīs nodarbības un mēģini vēlreiz — es gaidīšu ar kafiju.')}
        ${rep.length ? `<div class="box"><h4>📌 Ko atkārtot</h4><ul class="exam-rep">${rep.filter(n => n < 24).map(n => { const L = LESSONS.find(x => x.n === n); return `<li><a href="#/l/${n}">${n}. ${esc(L ? L.t : '')}</a> — ${bad[n]} ${bad[n] === 1 ? 'kļūda' : 'kļūdas'}</li>`; }).join('')}${bad[24] ? `<li>Lasīšana — ${bad[24]} ${bad[24] === 1 ? 'kļūda' : 'kļūdas'}: lasi Pelles stāstus bez tulkojuma.</li>` : ''}</ul></div>` : ''}
        <p class="row"><button type="button" class="btn pri" data-act="exam-retry">Kārtot vēlreiz</button><a class="btn" href="#/">Uz sākumu</a></p>`;
    } else {
      h += `<div class="exam-clock" id="exam-clock">⏱ 0:00</div>`;
    }
    h += `<section class="ex exam" data-type="exam"><ol>`;
    let part = -1;
    EX.items.forEach((it, i) => {
      const pi = EX.parts.findIndex(p => it.n >= p.from && it.n <= p.to);
      if (pi !== part) { part = pi; h += `</ol><h2 class="exam-part">${esc(EX.parts[pi].t)}</h2>${it.read ? `<div class="story exam-text"><p class="s">${fmt(EX.text)}</p></div>` : ''}<ol start="${i + 1}">`; }
      h += `<li data-i="${i}">${itemHTML(exPart(it), it, i, 'exam', last ? last.a[i] : undefined)}<div class="fb" hidden></div></li>`;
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
      $$('button, input', root).forEach(b => { b.disabled = true; });
    } else {
      examT0 = Date.now();
      examTimer = setInterval(() => { const c = $('#exam-clock'); if (!c) return clearInterval(examTimer); const sec = Math.floor((Date.now() - examT0) / 1000); c.textContent = `⏱ ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }, 1000);
    }
  }
  function examSubmit() {
    const root = $('section.exam'), a = examAnswers(root);
    const empty = a.filter(x => x == null || x === '' || (Array.isArray(x) && !x.length)).length;
    if (empty && !confirm(`Neatbildēti uzdevumi: ${empty}. Tie tiks ieskaitīti kā nepareizi. Iesniegt?`)) return;
    const ok = EX.items.filter((it, i) => examRight(it, a[i])).length, p = Math.round(ok / EX.items.length * 100);
    const R = S.exam = S.exam || {};
    R.tries = (R.tries || 0) + 1; R.last = { a, ok, at: Date.now() }; R.view = 1;
    if (R.best == null || p > R.best) R.best = p;
    save(); exam(); const r = $('#exam-res'); if (r) r.scrollIntoView();
  }

  function route() {
    const h = location.hash;
    let m;
    if ((m = /^#\/l\/(\d+)/.exec(h))) lesson(+m[1]);
    else if (h === '#/vardnica') dict();
    else if (h === '#/izruna') cheat();
    else if (h === '#/eksamens') exam();
    else home();
    $$('.top .lk').forEach(a => a.classList.toggle('on', a.getAttribute('href') === h));
    window.scrollTo(0, 0);
  }

  // ---------- notikumi ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const sec = t.closest('section.ex');
    if (t.dataset.key) { const inp = $('input', t.closest('li')); if (inp) { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + t.dataset.key + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); } return; }
    if (t.classList.contains('opt')) { $$('.opt', t.parentNode).forEach(b => b.classList.remove('sel')); t.classList.add('sel'); return; }
    if (t.classList.contains('chip') && sec) { const li = t.closest('li'); const to = t.parentNode.hasAttribute('data-built') ? $('[data-pool]', li) : $('[data-built]', li); to.appendChild(t); return; }
    if (t.classList.contains('rd')) { t.classList.toggle('open'); return; }
    if (t.dataset.act === 'lv') { const st = t.closest('[data-story]'); st.classList.toggle('hide-lv'); t.textContent = st.classList.contains('hide-lv') ? 'Rādīt tulkojumu' : 'Paslēpt tulkojumu'; return; }
    if (t.dataset.act === 'exam-submit') return examSubmit();
    if (t.dataset.act === 'exam-retry') { if (S.exam) S.exam.view = 0; save(); exam(); return; }
    if (!sec || !cur) return;
    const key = sec.dataset.key, ex = exList(cur).find(x => x[0] === key)[1];
    if (t.dataset.act === 'model') { $$('.model', sec).forEach(m => { m.hidden = false; }); const a = $$('textarea', sec).map(x => x.value); (S.r[cur.n] = S.r[cur.n] || {})[key] = { a, ok: 0, t: 0 }; save(); return; }
    if (t.dataset.act === 'check') {
      const a = readAnswers(sec, ex), res = showResult(sec, ex, a);
      (S.r[cur.n] = S.r[cur.n] || {})[key] = { a, ok: res.ok, t: res.t, done: 1 }; save();
      const old = $('.crow.after', sec); if (old) old.remove();
      sec.insertAdjacentHTML('beforeend', pelle(sayFor(res.p), 'small after'));
      const pc = $('.lhead .pct'); if (pc) pc.textContent = lessonPct(cur) + ' %';
    }
    if (t.dataset.act === 'reset') {
      if (S.r[cur.n]) delete S.r[cur.n][key]; save();
      sec.outerHTML = exHTML(ex, key, $('h3', sec).textContent);
      const pc = $('.lhead .pct'); if (pc) pc.textContent = lessonPct(cur) + ' %';
    }
  });
  document.addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) { e.preventDefault(); const el = document.getElementById(g.dataset.goto); if (el) el.scrollIntoView({ behavior: 'smooth' }); } });
  document.addEventListener('click', e => { const r = e.target.closest('[data-reset-all]'); if (!r) return; if (confirm('Dzēst visu progresu šajā pārlūkā?')) { S = { r: {} }; save(); route(); } });
  window.addEventListener('hashchange', route);
  route();
  window.__NOLV = { EXAM: EX, examRight, LESSONS, itemsOf, rightText, isRight, exList, lessonPct, norm }; // pārbaudes skriptam
})();
