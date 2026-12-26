// /drawing-prompt-generator/ — «Вытяни картину»: колода работ Алины (prompt-gen-data.js), под картиной три темы и три палитры; без сервера и ИИ
(function () {
  const app = document.getElementById('dpg-app'), D = window.PROMPT_GEN;
  if (!app || !D) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2), L = { en: 0, ru: 1, lv: 2 }[lang] || 0, pre = L ? '/' + lang : '';
  const W = {
    pull: ['Pull a card', 'Вытянуть карту', 'Izvilkt kārti'], card: ['Card {n}', 'Карта {n}', '{n}. kārts'], again: ['Pull another', 'Вытянуть другую', 'Izvilkt citu'],
    by: ['by Alina Otkinska', 'Alina Otkinska', 'Alīna Otkinska'], see: ['More about it', 'Посмотреть подробнее', 'Uzzināt vairāk'],
    things: ['Three things <em>to draw</em>', 'Три темы <em>для рисования</em>', 'Trīs temati <em>zīmēšanai</em>'], pals: ['Three palettes <em>from it</em>', 'Три палитры <em>с неё</em>', 'Trīs paletes <em>no tā</em>'],
    p0: ['As painted', 'Как на картине', 'Kā darbā'], p1: ['Bright', 'Яркая', 'Spilgtā'], p2: ['Quiet', 'Тихая', 'Klusinātā'],
    save: ['Save my choice as a picture', 'Сохранить выбор картинкой', 'Saglabāt izvēli kā attēlu'], link: ['Copy the link', 'Скопировать ссылку', 'Kopēt saiti'], copied: ['Link copied', 'Ссылка скопирована', 'Saite nokopēta'],
    hold: ['Press and hold the picture, then choose “Save to Photos”.', 'Удерживай картинку и выбери «Сохранить в Фото».', 'Turi pirkstu uz attēla un izvēlies “Saglabāt fotoattēlos”.'], photos: ['Save to Photos', 'Сохранить в Фото', 'Saglabāt fotoattēlos'], close: ['Close', 'Закрыть', 'Aizvērt'],
    idea: ['TODAY I DRAW', 'СЕГОДНЯ РИСУЮ', 'ŠODIEN ZĪMĒJU'], fail: ['Could not save. Try a screenshot.', 'Не вышло сохранить. Можно сделать снимок экрана.', 'Neizdevās saglabāt. Var uzņemt ekrānattēlu.'],
  };
  const NAME = 'drawing-prompt.jpg', IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const t = (k, n) => W[k][L].replace('{n}', n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const series = a => a.src.split('/')[2]; // папка картинки: серии чередуются
  let cur = null, ti = 0, pi = 0, mem = [];

  // колода: порядок хранится в браузере, картина не вернётся, пока не вышла вся колода; новые работы замешиваются сами
  const load = () => { try { return JSON.parse(localStorage.getItem('dpg_seen')) || []; } catch (e) { return mem; } };
  function out(id) { mem = load().filter(x => x !== id).concat(id); try { localStorage.setItem('dpg_seen', JSON.stringify(mem)); } catch (e) { /* без памяти браузера — помним до закрытия страницы */ } }
  function next() {
    let seen = load(), left = D.filter(a => !seen.includes(a.id));
    if (!left.length) { // вся колода вышла: замешиваем заново, но последние 15 пока придерживаем
      mem = seen.slice(-15); try { localStorage.setItem('dpg_seen', JSON.stringify(mem)); } catch (e) { /* см. выше */ }
      left = D.filter(a => !mem.includes(a.id));
    }
    const last = D.find(a => a.id === seen[seen.length - 1]), other = last ? left.filter(a => series(a) !== series(last)) : left;
    const from = other.length ? other : left;
    return from[Math.floor(Math.random() * from.length)];
  }

  function deck() {
    app.innerHTML = `<div class="dpg-deck"><div class="dpg-fan">${[-22, -11, 0, 11, 22].map((a, i) => `<button type="button" class="dpg-back" data-a="pull" style="--a:${a}deg" aria-label="${t('card', i + 1)}"></button>`).join('')}</div>
      <button type="button" class="btn pri" data-a="pull">${t('pull')}</button></div>`;
  }
  function show(a, moved) {
    cur = a; ti = pi = 0; out(a.id);
    const im = new Image();
    im.src = a.src;
    const paint = () => {
      if (cur !== a) return;
      app.innerHTML = `<div class="dpg-in"><figure class="dpg-art"><a class="dpg-im" href="${pre + a.url}"><img src="${a.src}" width="${a.w}" height="${a.h}" alt="${esc(a.n[L])}, ${t('by')}"></a>
        <figcaption><span><b>${esc(a.n[L])}</b>${t('by')} · <a href="${pre + a.url}">${t('see')}</a></span><button type="button" class="btn pri" data-a="pull">${t('again')}</button></figcaption></figure>
        <div class="dpg-res"><div><h2>${t('things')}</h2>${a.t.map((x, i) => `<button type="button" class="dpg-t" data-t="${i}">${esc(x[L])}</button>`).join('')}</div>
        <div><h2>${t('pals')}</h2>${a.p.map((p, i) => `<button type="button" class="dpg-p" data-p="${i}">${t('p' + i)}<span class="dpg-sw">${p.map(c => `<i style="--c:${c}">${c.slice(1)}</i>`).join('')}</span></button>`).join('')}</div>
        <div class="dpg-b"><button type="button" class="btn" data-a="save">${t('save')}</button><button type="button" class="dpg-x" data-a="link">${t('link')}</button></div></div></div>`;
      mark();
      if (moved) { app.querySelector('.dpg-art .btn').focus({ preventScroll: true }); app.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
    };
    im.decode().then(paint, paint);
  }
  function mark() {
    app.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.t === ti)));
    app.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.p === pi)));
  }
  function flash(b, s) { const o = b.dataset.o || (b.dataset.o = b.textContent); b.textContent = s; clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = o; }, 2600); }

  function wrap(x, s, w) { const r = []; let l = ''; for (const q of s.split(' ')) { const n = l ? l + ' ' + q : q; if (x.measureText(n).width > w && l) { r.push(l); l = q; } else l = n; } r.push(l); return r; }
  async function save(b) { // карточка 1080×1350: картина уходит в тёмный фон, тема, палитра, адрес
    const a = cur, s = a.t[ti][L], p = a.p[pi], BG = '42,27,30';
    try {
      const im = new Image(); im.src = a.src; await im.decode();
      if (document.fonts) await Promise.all([document.fonts.load('400 80px Fraunces'), document.fonts.load('italic 400 30px Fraunces'), document.fonts.load('700 26px Karla')]).catch(() => {});
      const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
      const x = c.getContext('2d'); x.fillStyle = `rgb(${BG})`; x.fillRect(0, 0, 1080, 1350);
      const H = 780, k = Math.max(1080 / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      x.save(); x.beginPath(); x.rect(0, 0, 1080, H); x.clip(); x.drawImage(im, (1080 - w) / 2, (H - h) / 2, w, h);
      const g = x.createLinearGradient(0, 540, 0, H); g.addColorStop(0, `rgba(${BG},0)`); g.addColorStop(1, `rgb(${BG})`); x.fillStyle = g; x.fillRect(0, 540, 1080, H - 540); x.restore();
      x.textAlign = 'center'; x.fillStyle = '#E3B45C'; x.font = '700 26px Karla, sans-serif'; try { x.letterSpacing = '6px'; } catch (e) { /* старый браузер */ } x.fillText(t('idea'), 540, 818); try { x.letterSpacing = '0px'; } catch (e) { /* старый браузер */ }
      x.fillStyle = '#FBF4E8'; let z = 78, ls; do { x.font = `400 ${z}px Fraunces, serif`; ls = wrap(x, s, 940); z -= 4; } while (ls.length > 2 && z > 40);
      const lh = (z + 4) * 1.12, y0 = 932 - (ls.length - 1) * lh / 2 + (z + 4) * .3; ls.forEach((l, i) => x.fillText(l, 540, y0 + i * lh));
      const st = 955 / p.length, sw = st - 15; p.forEach((q, i) => { const px = 70 + i * st; x.fillStyle = q; x.beginPath(); x.roundRect ? x.roundRect(px, 1050, sw, 130, 20) : x.rect(px, 1050, sw, 130); x.fill(); x.fillStyle = '#D9CBBE'; x.font = '700 24px Karla, sans-serif'; x.fillText(q, px + sw / 2, 1216); });
      // подпись — одной мелкой строкой у нижнего края (Алина, 24.12.2026)
      const f1 = 'italic 400 23px Fraunces, serif', f2 = '700 21px Karla, sans-serif', by = 'art by Alina Otkinska', at = 'pigeonpolly.com/drawing-prompt-generator', gap = 28;
      x.font = f1; const w1 = x.measureText(by).width; x.font = f2; const x0 = (1080 - w1 - gap - x.measureText(at).width) / 2;
      x.textAlign = 'left'; x.fillStyle = '#CDBFB2'; x.font = f1; x.fillText(by, x0, 1318); x.font = f2; x.fillText(at, x0 + w1 + gap, 1318);
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .93));
      if (!IOS) return download(blob);
      // айфон: обычная загрузка кладёт файл в «Файлы», поэтому — системное окно с «Сохранить изображение», а если его нет — картинка, которую можно удержать
      const file = new File([blob], NAME, { type: 'image/jpeg' });
      const can = !!(navigator.canShare && navigator.canShare({ files: [file] }));
      if (can) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      sheet(c.toDataURL('image/jpeg', .93), can && file, b);
    } catch (e) { flash(b, t('fail')); }
  }
  function download(blob) {
    const u = URL.createObjectURL(blob), d = document.createElement('a');
    d.href = u; d.download = NAME; document.body.appendChild(d); d.click(); d.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  }
  function sheet(src, file, back) {
    const w = document.createElement('dialog');
    w.className = 'dpg-dlg'; w.setAttribute('aria-label', t('save'));
    w.innerHTML = `<img src="${src}" alt="${esc(cur.t[ti][L])}"><p>${t('hold')}</p>${file ? `<button type="button" class="btn pri" data-x="go">${t('photos')}</button>` : ''}<button type="button" class="dpg-x" data-x="close">${t('close')}</button>`;
    document.body.appendChild(w);
    w.addEventListener('close', () => { w.remove(); back.focus(); });
    w.addEventListener('click', async e => {
      const x = e.target.dataset.x;
      if (x === 'close' || e.target === w) return w.close();
      if (x === 'go') { try { await navigator.share({ files: [file] }); w.close(); } catch (err) { /* окно закрыли: картинку можно удержать */ } }
    });
    w.showModal();
  }
  const byHash = () => D.find(a => '#' + a.id === location.hash);
  app.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { ti = +b.dataset.t; return mark(); }
    if (b.dataset.p) { pi = +b.dataset.p; return mark(); }
    if (b.dataset.a === 'pull') { const a = next(); history.replaceState(null, '', '#' + a.id); return show(a, true); }
    if (b.dataset.a === 'save') return save(b);
    const u = location.origin + location.pathname + '#' + cur.id;
    try { await navigator.clipboard.writeText(u); flash(b, t('copied')); } catch (x) { flash(b, u.replace(/^https?:\/\//, '')); }
  });
  window.addEventListener('hashchange', () => { const a = byHash(); if (a && a !== cur) show(a); });
  const a0 = byHash();
  if (a0) show(a0); else deck();
})();
