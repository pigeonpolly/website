// Кабинет зельевара (docs/brew.md), часть «Котёл»: окна поверх комнаты — сумка, котёл (закладки ингредиентов с количеством 1–3 и порядком),
// варка (птичка мешает), бутылочка-результат с названием, «Такое зелье уже есть в книге», мойка котла пальцем/мышкой, крыса Лариса.
// Регистрирует PPBrewUI.cauldron, PPBrewUI.bag, PPBrewUI.look (вид бутылочки в шкафу); общие помощники окон — PPBrewKit (их берёт brew-book.js).
// Сервер — POST /api/brew/brew | wash | larisa (worker/brew.js). После действий — PPBrew.reload().
(function () {
  const X = window.PPPix, I = window.PPBrewIcons; if (!X || !I) return;
  const L = { ru: 1, lv: 2 }[document.documentElement.lang] || 0;
  const T = {
    close: ['Close', 'Закрыть', 'Aizvērt'], cauldron: ['Cauldron', 'Котёл', 'Katls'], bag: ['Ingredient bag', 'Сумка с ингредиентами', 'Sastāvdaļu soma'],
    bagEmpty: ['The bag is empty. Ingredients come from games and the maze.', 'Сумка пуста. Ингредиенты приносят игры и лабиринт.', 'Soma ir tukša. Sastāvdaļas dod spēles un labirints.'],
    pick: ['Tap ingredients to drop them into the cauldron. Order matters!', 'Нажимайте на ингредиенты — они лягут в котёл по порядку. Порядок важен!', 'Spied uz sastāvdaļām — tās kritīs katlā pēc kārtas. Secība ir svarīga!'],
    queue: ['In the cauldron', 'В котле', 'Katlā'], empty: ['Nothing yet', 'Пока пусто', 'Pagaidām tukšs'],
    kinds: [(a, b) => `Kinds: ${a} / ${b}`, (a, b) => `Видов: ${a} / ${b}`, (a, b) => `Veidi: ${a} / ${b}`],
    tooMany: [n => `For now only ${n} kinds per brew — level up for more.`, n => `Пока можно только ${n} вида за варку — с уровнем станет больше.`, n => `Pagaidām tikai ${n} veidi vienā vārīšanā — ar līmeni būs vairāk.`],
    noMore: ['No more of that in the bag.', 'Этого в сумке больше нет.', 'Tā somā vairs nav.'],
    brew: ['Brew', 'Варить', 'Vārīt'], clear: ['Empty', 'Высыпать', 'Izbērt'], toCauldron: ['To the cauldron', 'К котлу', 'Pie katla'],
    laws: ['Cauldron laws: elements in order (earth → water → air → fire), sweet things last, three of a kind. Night, full moon and the season help too.',
      'Законы котла: стихии по порядку (земля → вода → воздух → огонь), сладкое — в конце, тройка одинаковых. Помогают ночь, полнолуние и сезон.',
      'Katla likumi: stihijas pēc kārtas (zeme → ūdens → gaiss → uguns), saldais — beigās, trīs vienādi. Palīdz arī nakts, pilnmēness un sezona.'],
    known: ['This potion is already in your book. Brew it again?', 'Такое зелье уже есть в книге. Сварить?', 'Šī dzira jau ir grāmatā. Vārīt vēlreiz?'],
    knownFail: ['This recipe failed before. Try again?', 'Этот рецепт раньше не вышел. Попробовать ещё?', 'Šī recepte iepriekš neizdevās. Mēģināt vēlreiz?'],
    yes: ['Brew', 'Сварить', 'Vārīt'], no: ['Not now', 'Не сейчас', 'Ne tagad'],
    fail: ['It went “poof”… not a potion this time.', 'Пых!.. На этот раз зелье не вышло.', 'Puff!.. Šoreiz dzira neizdevās.'],
    fresh: ['New potion!', 'Новое зелье!', 'Jauna dzira!'], again: ['Brewed again', 'Сварено ещё раз', 'Izvārīts vēlreiz'],
    xp: [n => `+${n} XP`, n => `+${n} опыта`, n => `+${n} pieredzes`], lvUp: [n => `Level ${n}!`, n => `Уровень ${n}!`, n => `${n}. līmenis!`],
    badge: ['New achievement!', 'Новое достижение!', 'Jauns sasniegums!'], ok: ['Nice', 'Ура', 'Urā'], toShelf: ['It’s on the shelf now.', 'Бутылочка уже в шкафу.', 'Pudelīte jau skapī.'],
    full: ['The potion cabinet is full: sell or drink a potion first.', 'Шкаф полон: сначала продайте или выпейте зелье.', 'Skapis ir pilns: vispirms pārdod vai izdzer dziru.'],
    openShelf: ['Open the cabinet', 'Открыть шкаф', 'Atvērt skapi'],
    noInv: ['Something is missing in the bag.', 'В сумке чего-то не хватает.', 'Somā kaut kā trūkst.'], busy: ['One moment…', 'Секунду…', 'Mirklīti…'], err: ['Something went wrong. Try again.', 'Что-то не так. Попробуйте ещё раз.', 'Kaut kas nogāja greizi. Mēģini vēlreiz.'],
    few: ['Put in at least two different ingredients.', 'Положите хотя бы два разных ингредиента.', 'Ieliec vismaz divas dažādas sastāvdaļas.'],
    wash: ['Wash the cauldron', 'Помыть котёл', 'Nomazgāt katlu'],
    washHint: ['The cauldron is dirty — no brewing until it’s clean. Rub the dirt away with your finger or mouse.', 'Котёл грязный — пока не помыт, варить нельзя. Сотрите грязь пальцем или мышкой.', 'Katls ir netīrs — kamēr nav nomazgāts, vārīt nevar. Noberz netīrumus ar pirkstu vai peli.'],
    washSoon: [n => `Wash in ${n} brews`, n => `Мыть через ${n} варок`, n => `Mazgāt pēc ${n} vārīšanām`],
    clean: ['Squeaky clean!', 'Блестит!', 'Spīd!'],
    larisa: [(d, p) => `Hire Larisa the rat for ${d} days — ${p} buttons`, (d, p) => `Нанять крысу Ларису на ${d} дн. — ${p} пуговок`, (d, p) => `Nolīgt žurku Larisu uz ${d} d. — ${p} pogas`],
    larisaOn: [d => `Larisa the rat washes the cauldron until ${d}.`, d => `Крыса Лариса моет котёл до ${d}.`, d => `Žurka Larisa mazgā katlu līdz ${d}.`],
    larisaLv: [n => `From level ${n} you can hire Larisa the rat to wash for you.`, n => `С ${n} уровня можно нанять крысу Ларису — будет мыть сама.`, n => `No ${n}. līmeņa var nolīgt žurku Larisu — mazgās pati.`],
    poor: ['Not enough buttons.', 'Не хватает пуговок.', 'Nepietiek pogu.'],
    rar: [['Failed', 'Common', 'Fine', 'Rare', 'Epic', 'Legendary'], ['Не вышло', 'Обычное', 'Хорошее', 'Редкое', 'Эпическое', 'Легендарное'], ['Neizdevās', 'Parasta', 'Laba', 'Reta', 'Episka', 'Leģendāra']],
    law: {
      harmony: ['Elements in order', 'Стихии по порядку', 'Stihijas pēc kārtas'], hiss: ['Water next to fire — hiss!', 'Вода рядом с огнём — шипит', 'Ūdens blakus ugunij — šņāc'],
      sweetEnd: ['Sweet things last', 'Сладкое — в конце', 'Saldais — beigās'], sweetFirst: ['Sweet first — it burnt', 'Сладкое в начале — пригорело', 'Saldais sākumā — piedega'],
      triple: ['Three of a kind', 'Тройка одинаковых', 'Trīs vienādi'], night: ['Night brewing', 'Ночная варка', 'Nakts vārīšana'], moon: ['Full moon', 'Полнолуние', 'Pilnmēness'],
      season: ['All in season', 'Всё по сезону', 'Viss pēc sezonas'], pity: ['The cauldron took pity on you', 'Котёл сжалился', 'Katls apžēlojās'],
    },
  };
  const t = (k, ...a) => { const v = T[k][L]; return typeof v === 'function' ? v(...a) : v; };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- имена зелий: «существительное + чего» (одно у всех: по хэшу рецепта) ----------
  const NOUN = [['Elixir', 'Эликсир', 'eliksīrs'], ['Tonic', 'Тоник', 'toniks'], ['Brew', 'Отвар', 'novārījums'], ['Tincture', 'Настойка', 'tinktūra'], ['Draught', 'Зелье', 'dzira'],
    ['Syrup', 'Сироп', 'sīrups'], ['Balm', 'Бальзам', 'balzams'], ['Drops', 'Капли', 'pilieni']];
  const GEN = [['quiet mornings', 'тихого утра', 'Klusa rīta'], ['brave paws', 'смелых лапок', 'Drosmīgu ķepu'], ['lost socks', 'потерянных носков', 'Pazudušu zeķu'], ['sleepy cats', 'сонных котов', 'Miegainu kaķu'],
    ['warm puddles', 'тёплых луж', 'Siltu peļķu'], ['the north wind', 'северного ветра', 'Ziemeļu vēja'], ['good gossip', 'хороших сплетен', 'Labu tenku'], ['tiny courage', 'маленькой смелости', 'Mazas drosmes'],
    ['the wobbly bridge', 'шаткого моста', 'Ļodzīga tilta'], ['forgotten tunes', 'забытых мелодий', 'Aizmirstu melodiju'], ['Riga rain', 'рижского дождя', 'Rīgas lietus'], ['cosy Sundays', 'уютных воскресений', 'Mājīgu svētdienu'],
    ['crooked lines', 'кривых линий', 'Šķību līniju'], ['ink blots', 'клякс туши', 'Tušas traipu'], ['midnight snacks', 'полуночных перекусов', 'Pusnakts uzkodu'], ['happy feathers', 'счастливых перьев', 'Laimīgu spalvu'],
    ['old maps', 'старых карт', 'Vecu karšu'], ['button luck', 'пуговичной удачи', 'Pogu veiksmes'], ['first snow', 'первого снега', 'Pirmā sniega'], ['long naps', 'долгого сна', 'Ilga miega'],
    ['wild ideas', 'диких идей', 'Trakulīgu ideju'], ['soft thunder', 'мягкого грома', 'Maiga pērkona'], ['lemon moons', 'лимонных лун', 'Citronu mēnešu'], ['secret doors', 'тайных дверей', 'Slepenu durvju']];
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  function nameOf(recipe) {
    const h = hash('name|' + recipe), n = NOUN[h % NOUN.length], g = GEN[(h >>> 8) % GEN.length];
    return L === 0 ? `${n[0]} of ${g[0]}` : L === 1 ? `${n[1]} ${g[1]}` : `${g[2]} ${n[2]}`;
  }
  const COLORS = ['#E07B5A', '#7FA3E8', '#C98AD8', '#6FBF73', '#F2C230', '#EE7DB0', '#5FC8C0', '#B8452E', '#8E7BE0', '#A8D05A', '#F08A24', '#4A7BD8'];
  const look = r => { const h = hash(r.recipe); return { color: r.rarity ? COLORS[h % 12] : '#8E8597', shape: r.rarity >= 5 ? 3 : h % 3 }; };
  // рецепт → [[ингредиент, сколько]]: канон «a×1>b×2» или старый «old:a+b+c»
  function ingsOf(recipe) {
    if (recipe.startsWith('old:')) { const m = new Map(); for (const id of recipe.slice(4).split('+')) m.set(id, (m.get(id) || 0) + 1); return [...m]; }
    return recipe.split('>').map(x => { const [id, n] = x.split('×'); return [id, +n || 1]; });
  }
  // бутылочка на холсте (рисунок PPBrewRoom.bottle), scale — во сколько раз крупнее
  function bottleCv(r, scale = 3) {
    const c = document.createElement('canvas'); c.width = 18; c.height = 24; c.className = 'brw-bt'; c.style.width = 18 * scale + 'px';
    const lk = look(r); if (window.PPBrewRoom) window.PPBrewRoom.bottle(c.getContext('2d'), 9, 23, lk.shape, lk.color, r.rarity >= 4);
    return c;
  }
  // звёздочки редкости: 5 мест, rarity из них — золотые
  function stars(n, scale = 2) {
    const g = X.grid(41, 8), row = ['...a...', '..aaa..', 'aaaaaaa', '.aaaaa.', '.aa.aa.', 'a.....a'];
    for (let i = 0; i < 5; i++) g.stamp(row, i * 8 + 1, 1, { a: i < n ? (n >= 5 ? '#FFE27A' : '#E9C14A') : '#CDB792' });
    g.outline(X.INK); const c = g.canvas(); c.className = 'brw-st'; c.style.width = 41 * scale + 'px'; return c;
  }
  const rarName = n => T.rar[L][Math.max(0, Math.min(5, n))];
  const icon = (id, s) => { const c = I.icon(id, 2); c.style.width = (s || 32) + 'px'; c.title = I.name(id); return c; };

  // ---------- окна поверх сцены ----------
  const css = `.brw-pan{position:absolute;inset:3% 2.5%;z-index:6;display:flex;flex-direction:column;background:#F4E6C8;color:#2A1B2E;font:500 14px/1.3 'Karla',system-ui,sans-serif;
    box-shadow:0 0 0 3px #2A1B2E,inset 0 -4px 0 #D9BE8E,inset 0 3px 0 #FFF6DA,5px 5px 0 2px rgba(42,27,46,.4);animation:brwIn .18s steps(3)}
  @keyframes brwIn{from{transform:translateY(8px);opacity:.3}}
  .brw-pan-h{display:flex;align-items:center;gap:10px;padding:6px 8px 6px 12px;background:#6B2E4E;color:#FFF3A8;font:800 16px/1.1 'Fredoka','Karla',sans-serif;text-shadow:2px 2px 0 #2A1B2E;box-shadow:inset 0 -3px 0 #4A1E36}
  .brw-pan-h b{flex:1}.brw-pan-h small{font:700 12px 'Karla',sans-serif;color:#F4E6C8;text-shadow:none}
  .brw-x{width:30px;height:30px;border:0;padding:0;cursor:pointer;background:#F4E6C8;box-shadow:0 0 0 2px #2A1B2E,inset 0 -3px 0 #D9BE8E;display:grid;place-items:center}
  .brw-x canvas{width:16px;image-rendering:pixelated}
  .brw-pan-b{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
  .brw-pan canvas{image-rendering:pixelated;image-rendering:crisp-edges}
  .brw-note{font-size:12px;opacity:.8;margin:0}
  .brw-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .brw-bag{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px}
  .brw-ing{position:relative;display:grid;place-items:center;height:52px;border:0;padding:0;cursor:pointer;background:#FFF6DA;box-shadow:0 0 0 2px #2A1B2E,inset 0 -3px 0 #E8D6AE}
  .brw-ing:hover{background:#FFFBEA}.brw-ing:disabled{opacity:.35;cursor:default}
  .brw-ing i{position:absolute;right:2px;bottom:1px;font:800 11px/1 'Karla',sans-serif;font-style:normal;background:#2A1B2E;color:#FFF3A8;padding:1px 3px}
  .brw-ing.brw-sw::after{content:'';position:absolute;left:3px;top:3px;width:5px;height:5px;background:#EE7DB0;box-shadow:0 0 0 1px #2A1B2E}
  .brw-q{display:flex;flex-wrap:wrap;gap:6px;min-height:58px;padding:6px;background:#3A2430;box-shadow:inset 0 0 0 2px #2A1B2E,inset 0 3px 0 #2A1B2E}
  .brw-q>em{color:#D9BE8E;font-style:normal;font-size:12px;align-self:center;padding-left:4px}
  .brw-step{display:grid;grid-template-columns:auto auto;align-items:center;gap:2px 4px;padding:4px;background:#F4E6C8;box-shadow:0 0 0 2px #2A1B2E}
  .brw-step>canvas{grid-row:span 2}.brw-step b{font:800 13px 'Karla',sans-serif}
  .brw-step span{display:flex;gap:2px}
  .brw-mini{width:20px;height:20px;border:0;padding:0;cursor:pointer;font:800 13px/20px 'Karla',sans-serif;background:#E8D6AE;color:#2A1B2E;box-shadow:0 0 0 1px #2A1B2E}
  .brw-mini:disabled{opacity:.3;cursor:default}
  .brw-btn{border:0;cursor:pointer;padding:9px 16px;font:800 14px/1 'Karla',sans-serif;background:#F4E6C8;color:#2A1B2E;box-shadow:0 0 0 2px #2A1B2E,inset 0 -4px 0 #D9BE8E,inset 0 3px 0 #FFF6DA,3px 3px 0 1px rgba(42,27,46,.35)}
  .brw-btn:active{transform:translateY(2px)}.brw-btn:disabled{opacity:.45;cursor:default;transform:none}
  .brw-go{background:#6FB04A;color:#fff;text-shadow:1px 1px 0 #2A1B2E;box-shadow:0 0 0 2px #2A1B2E,inset 0 -4px 0 #4A8A36,inset 0 3px 0 #9BD27A,3px 3px 0 1px rgba(42,27,46,.35)}
  .brw-plum{background:#8E3B6E;color:#FFF3A8;box-shadow:0 0 0 2px #2A1B2E,inset 0 -4px 0 #5E2248,inset 0 3px 0 #B45A90,3px 3px 0 1px rgba(42,27,46,.35)}
  .brw-res{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:4px}
  .brw-res h3{margin:0;font:800 19px/1.15 'Fredoka','Karla',sans-serif}.brw-res p{margin:0}
  .brw-res .brw-bt{animation:brwPop .5s steps(5)}
  @keyframes brwPop{0%{transform:scale(.2) translateY(30px)}70%{transform:scale(1.15)}}
  .brw-tags{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}.brw-tags span{font:700 11px 'Karla',sans-serif;padding:2px 6px;background:#E8D6AE;box-shadow:0 0 0 1px #2A1B2E}
  .brw-tags span.bad{background:#E8B8A8}
  .brw-ask{position:absolute;inset:0;display:grid;place-items:center;background:rgba(42,27,46,.55);z-index:2}
  .brw-ask>div{max-width:320px;padding:14px;background:#FFF6DA;box-shadow:0 0 0 3px #2A1B2E,5px 5px 0 2px rgba(42,27,46,.4);display:flex;flex-direction:column;gap:10px;align-items:center;text-align:center}
  .brw-wash{width:100%;max-width:520px;align-self:center;touch-action:none;cursor:grab;box-shadow:0 0 0 3px #2A1B2E}
  .brw-pan-b .brw-bar{height:10px;background:#3A2430;box-shadow:0 0 0 2px #2A1B2E;max-width:520px;width:100%;align-self:center}.brw-bar em{display:block;height:100%;background:#5FC8C0;width:0}
  @media (max-width:760px){.brw-pan{inset:1.5%;font-size:13px}.brw-pan-b{padding:8px;gap:8px}.brw-bag{grid-template-columns:repeat(auto-fill,minmax(44px,1fr))}.brw-ing{height:44px}.brw-res h3{font-size:16px}}`;
  if (!document.getElementById('brw-ui-css')) { const st = document.createElement('style'); st.id = 'brw-ui-css'; st.textContent = css; document.head.append(st); }
  const xIcon = () => { const g = X.grid(8, 8); for (let i = 0; i < 8; i++) { g.put(i, i, '#2A1B2E'); g.put(7 - i, i, '#2A1B2E'); } return g.canvas(); };
  // окно: panel(api, заголовок, подзаголовок) → { el, body, close }
  function panel(api, title, sub) {
    const root = api.el; root.querySelectorAll('.brw-pan').forEach(p => p.remove());
    const el = document.createElement('div'); el.className = 'brw-pan'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title);
    el.innerHTML = `<div class="brw-pan-h"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}<button type="button" class="brw-x" aria-label="${t('close')}" title="${t('close')}"></button></div><div class="brw-pan-b"></div>`;
    el.querySelector('.brw-x').append(xIcon());
    const close = () => { el.remove(); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    el.querySelector('.brw-x').onclick = close; document.addEventListener('keydown', key);
    root.append(el);
    return { el, body: el.querySelector('.brw-pan-b'), close };
  }
  // вопрос поверх окна: ask(окно, текст, [[надпись, класс, действие]...])
  function ask(p, html, btns) {
    const a = document.createElement('div'); a.className = 'brw-ask';
    a.innerHTML = `<div><p>${html}</p><div class="brw-row"></div></div>`;
    for (const [txt, cls, fn] of btns) { const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn ' + (cls || ''); b.textContent = txt; b.onclick = () => { a.remove(); fn && fn(); }; a.querySelector('.brw-row').append(b); }
    p.el.append(a); a.querySelector('button').focus();
    return a;
  }
  async function post(path, body) {
    try {
      const r = await fetch('/api/brew/' + path, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) });
      const j = await r.json().catch(() => ({})); if (!r.ok && !j.error) j.error = 'http'; return j;
    } catch (e) { return { error: 'net' }; }
  }
  const data = () => (window.PPBrew && window.PPBrew.data) || {};
  const reload = () => (window.PPBrew && window.PPBrew.reload ? window.PPBrew.reload() : Promise.resolve(null));
  const dateOf = s => new Date(s * 1000).toLocaleDateString(['en-GB', 'ru-RU', 'lv-LV'][L], { day: 'numeric', month: 'long' });

  // ---------- котёл ----------
  let steps = []; // закладки [[id, n]] — сохраняются, пока страница открыта
  const needWash = d => d.me && !d.me.larisa && d.me.brews >= d.me.washEvery;
  function cauldron(api, d0) {
    const d = d0 || data(); if (!d.me) return;
    if (needWash(d)) return wash(api, d);
    const me = d.me, inv = d.inv || {};
    const p = panel(api, t('cauldron'), me.larisa ? '' : t('washSoon', Math.max(0, me.washEvery - me.brews)));
    const used = id => steps.filter(s => s[0] === id).reduce((a, s) => a + s[1], 0);
    const kinds = () => new Set(steps.map(s => s[0])).size;
    p.body.innerHTML = `<p class="brw-note">${t('pick')}</p><div class="brw-q" aria-live="polite"></div>
      <div class="brw-row"><span class="brw-kinds"></span><span style="flex:1"></span><button type="button" class="brw-btn brw-clr">${t('clear')}</button><button type="button" class="brw-btn brw-go brw-do">${t('brew')}</button></div>
      <div class="brw-bag"></div><p class="brw-note">${t('laws')}</p>${me.larisa ? `<p class="brw-note">${t('larisaOn', dateOf(me.larisa))}</p>` : ''}`;
    const q = p.body.querySelector('.brw-q'), bagEl = p.body.querySelector('.brw-bag');
    const ids = I.ids.filter(id => inv[id] > 0);
    if (!ids.length) bagEl.outerHTML = `<p class="brw-note">${t('bagEmpty')}</p>`;
    const draw = () => {
      // в сумке осталось меньше, чем в закладках (например, после варки) — лишнее убрать
      steps = steps.map(([id, n]) => [id, n]).filter(s => inv[s[0]] > 0);
      for (const id of new Set(steps.map(s => s[0]))) { let over = used(id) - inv[id]; for (let i = steps.length - 1; i >= 0 && over > 0; i--) if (steps[i][0] === id) { const k = Math.min(over, steps[i][1]); steps[i][1] -= k; over -= k; } }
      steps = steps.filter(s => s[1] > 0);
      q.innerHTML = steps.length ? '' : `<em>${t('empty')}</em>`;
      steps.forEach((s, i) => {
        const el = document.createElement('div'); el.className = 'brw-step';
        el.append(icon(s[0], 32));
        el.insertAdjacentHTML('beforeend', `<b>×${s[1]}</b><span><button type="button" class="brw-mini" data-a="l" aria-label="←"${i ? '' : ' disabled'}>‹</button><button type="button" class="brw-mini" data-a="m" aria-label="−">−</button><button type="button" class="brw-mini" data-a="p" aria-label="+"${s[1] >= 3 || used(s[0]) >= inv[s[0]] ? ' disabled' : ''}>+</button><button type="button" class="brw-mini" data-a="r" aria-label="→"${i < steps.length - 1 ? '' : ' disabled'}>›</button></span>`);
        el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const a = b.dataset.a;
          if (a === 'm') { s[1]--; if (!s[1]) steps.splice(i, 1); }
          if (a === 'p') s[1]++;
          if (a === 'l' || a === 'r') { const j = a === 'l' ? i - 1 : i + 1; [steps[i], steps[j]] = [steps[j], steps[i]]; }
          // подряд одинаковые — одна закладка (как на сервере)
          for (let k = steps.length - 1; k > 0; k--) if (steps[k][0] === steps[k - 1][0]) { steps[k - 1][1] = Math.min(3, steps[k - 1][1] + steps[k][1]); steps.splice(k, 1); }
          draw();
        });
        q.append(el);
      });
      p.body.querySelector('.brw-kinds').textContent = t('kinds', kinds(), me.kinds);
      p.body.querySelector('.brw-do').disabled = kinds() < 2;
      p.body.querySelector('.brw-clr').disabled = !steps.length;
      bagEl.querySelectorAll('.brw-ing').forEach(b => { const left = inv[b.dataset.id] - used(b.dataset.id); b.querySelector('i').textContent = left; b.disabled = left <= 0; });
    };
    for (const id of ids) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-ing' + (I.sweet(id) ? ' brw-sw' : ''); b.dataset.id = id; b.title = I.name(id); b.setAttribute('aria-label', I.name(id));
      b.append(icon(id, 32)); b.insertAdjacentHTML('beforeend', '<i></i>');
      b.onclick = () => {
        if (used(id) >= inv[id]) { api.say(t('noMore')); return; }
        const last = steps[steps.length - 1];
        if (last && last[0] === id && last[1] < 3) last[1]++;
        else if (!steps.some(s => s[0] === id) && kinds() >= me.kinds) { api.say(t('tooMany', me.kinds)); return; }
        else if (last && last[0] === id) { api.say(t('noMore')); return; }
        else steps.push([id, 1]);
        draw();
      };
      bagEl.append(b);
    }
    p.body.querySelector('.brw-clr').onclick = () => { steps = []; draw(); };
    const go = async confirm => {
      const btn = p.body.querySelector('.brw-do'); btn.disabled = true;
      const r = await post('brew', { steps, confirm: !!confirm });
      btn.disabled = false;
      if (r.known) { ask(p, esc(r.rarity ? t('known') : t('knownFail')), [[t('yes'), 'brw-go', () => go(true)], [t('no'), '']]); return; }
      if (r.error) {
        if (r.error === 'wash') { reload().then(x => wash(api, x || data())); return; }
        if (r.error === 'full') { ask(p, esc(t('full')), [[t('openShelf'), 'brw-plum', () => { p.close(); const f = window.PPBrewUI && window.PPBrewUI.shelf; if (f) f(api, data()); }], [t('close'), '']]); return; }
        api.say(t({ inv: 'noInv', busy: 'busy', few: 'few' }[r.error] || 'err')); if (r.error === 'kinds') api.say(t('tooMany', r.kinds)); if (r.error === 'inv' || r.error === 'busy') reload().then(x => x && cauldron(api, x));
        return;
      }
      const lk = look({ recipe: r.recipe, rarity: r.rarity });
      p.close(); steps = [];
      api.setState({ cauldron: { dirt: Math.min(10, r.me.dirt || 0), color: lk.color } });
      api.stir(2400, () => { result(api, r); reload().then(() => api.setState({ cauldron: { dirt: Math.min(10, r.me.dirt || 0), color: lk.color } })); });
    };
    p.body.querySelector('.brw-do').onclick = () => go(false);
    draw();
    return p;
  }
  // окно результата: бутылочка, название, редкость, опыт, законы котла
  function result(api, r) {
    const ok = r.rarity > 0, nm = ok ? nameOf(r.recipe) : t('fail');
    const p = panel(api, ok ? (r.fresh ? t('fresh') : t('again')) : t('cauldron'));
    const tags = [...(r.laws || []), ...(r.time || []), ...(r.pity ? ['pity'] : [])].map(k => `<span class="${k === 'hiss' || k === 'sweetFirst' ? 'bad' : ''}">${esc(T.law[k][L])}</span>`).join('');
    p.body.innerHTML = `<div class="brw-res"></div>`;
    const box = p.body.querySelector('.brw-res');
    box.append(bottleCv({ recipe: r.recipe, rarity: r.rarity }, 4));
    box.insertAdjacentHTML('beforeend', `<h3>${esc(nm)}</h3>`);
    if (ok) { box.append(stars(r.rarity, 3)); box.insertAdjacentHTML('beforeend', `<p><b>${esc(rarName(r.rarity))}</b></p>`); }
    const row = document.createElement('div'); row.className = 'brw-row'; row.style.justifyContent = 'center';
    for (const [id, n] of ingsOf(r.recipe)) { const s = document.createElement('span'); s.className = 'brw-row'; s.style.gap = '2px'; s.append(icon(id, 28)); s.insertAdjacentHTML('beforeend', `<b>×${n}</b>`); row.append(s); }
    box.append(row);
    box.insertAdjacentHTML('beforeend', `${tags ? `<div class="brw-tags">${tags}</div>` : ''}<p><b>${esc(t('xp', r.xp))}</b>${r.me && r.me.levelUp ? ` · <b>${esc(t('lvUp', r.me.level))}</b>` : ''}</p>
      ${ok ? `<p class="brw-note">${t('toShelf')}</p>` : ''}${(r.badges || []).length ? `<p><b>${t('badge')}</b></p>` : ''}<button type="button" class="brw-btn brw-go">${t('ok')}</button>`);
    box.querySelector('.brw-go').onclick = p.close;
    api.bird.act(ok ? 'happy' : 'sad', 1800, ok ? 'happy' : 'sad');
    if (r.me && r.me.levelUp) setTimeout(() => api.bird.act('flap', 1400, 'happy'), 1900);
  }

  // ---------- мойка: грязь — пиксели на холсте, стираются пальцем/мышкой ----------
  function wash(api, d) {
    const me = d.me, cfg = d.cfg || {};
    const p = panel(api, t('wash'));
    p.body.innerHTML = `<p class="brw-note">${t('washHint')}</p><canvas class="brw-wash" width="96" height="56"></canvas><div class="brw-bar"><em></em></div><div class="brw-row brw-lar"></div>`;
    const cv = p.body.querySelector('canvas'), ctx = cv.getContext('2d'), W = 96, H = 56;
    // котёл сверху: чугунный край и дно; грязь — пятна по хэшу (сколько — по dirt)
    const bg = X.grid(W, H), iron = X.ramp('#4A4258');
    bg.rect(0, 0, W, H, '#6B4330');
    bg.blob(48, 28, 46, 26, (tt, u, v, x, y) => { const d2 = u * u + v * v; return d2 > .8 ? bg.tone(iron, 1 - tt, x, y) : bg.tone(X.ramp('#3A3346'), .3 + (1 - d2) * .18, x, y); });
    const dirt = new Uint8Array(W * H), cols = ['#6E7A3A', '#8A6A3A', '#5A6A2E', '#7A5A2E', '#9A8A4A'];
    let seed = 7 + (me.dirt || 0) * 13; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    const spots = 14 + Math.min(30, (me.dirt || 0) * 2);
    for (let i = 0; i < spots; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * .8, cx = 48 + Math.cos(a) * rr * 44, cy = 28 + Math.sin(a) * rr * 24, s = 3 + rnd() * 6, c = 1 + (i % cols.length);
      for (let y = Math.floor(cy - s); y <= cy + s; y++) for (let x = Math.floor(cx - s); x <= cx + s; x++) {
        const u = (x - 48) / 46, v = (y - 28) / 26; if (u * u + v * v > .78 || x < 0 || y < 0 || x >= W || y >= H) continue;
        if (((x - cx) ** 2 + (y - cy) ** 2) < s * s * (.6 + X.bayer(x, y) * .6)) dirt[y * W + x] = c;
      }
    }
    const total = dirt.reduce((a, v) => a + (v ? 1 : 0), 0) || 1;
    let left = total, done = false;
    const bgc = bg.canvas();
    const paint = () => {
      ctx.drawImage(bgc, 0, 0);
      for (let i = 0; i < dirt.length; i++) if (dirt[i]) { const x = i % W, y = (i / W) | 0; ctx.fillStyle = X.bayer(x, y) < .8 ? cols[dirt[i] - 1] : '#4A5A22'; ctx.fillRect(x, y, 1, 1); }
      p.body.querySelector('.brw-bar em').style.width = ((1 - left / total) * 100).toFixed(1) + '%';
    };
    const rub = e => {
      if (done) return;
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, R2 = 3.6;
      for (let j = Math.floor(y - R2); j <= y + R2; j++) for (let i = Math.floor(x - R2); i <= x + R2; i++) {
        if (i < 0 || j < 0 || i >= W || j >= H) continue; const k = j * W + i;
        if (dirt[k] && (i - x) ** 2 + (j - y) ** 2 <= R2 * R2) { dirt[k] = 0; left--; }
      }
      // пузырьки пены там, где тёрли
      paint(); ctx.fillStyle = '#F4FBFF'; for (let n = 0; n < 4; n++) ctx.fillRect(x + (Math.random() - .5) * 8 | 0, y + (Math.random() - .5) * 6 | 0, 1, 1);
      if (left / total < .03) finish();
    };
    let down = false;
    cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); rub(e); });
    cv.addEventListener('pointermove', e => { if (down) rub(e); });
    const up = () => { down = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    async function finish() {
      done = true; dirt.fill(0); left = 0; paint();
      const r = await post('wash', { done: true });
      if (r.error) { done = false; api.say(t('err')); return; }
      ctx.fillStyle = '#FFFFFF'; for (let n = 0; n < 12; n++) { const x = 10 + Math.random() * 76 | 0, y = 8 + Math.random() * 40 | 0; ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); }
      api.say(t('clean')); api.bird.act('happy', 1400, 'happy');
      await reload();
      setTimeout(() => { p.close(); cauldron(api, data()); }, 1100);
    }
    // Лариса: с N уровня можно нанять, тогда мыть не нужно
    const lar = p.body.querySelector('.brw-lar');
    if (cfg.larisaLevel && me.level >= cfg.larisaLevel) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-btn brw-plum'; b.textContent = t('larisa', cfg.larisaDays, cfg.larisaPrice);
      b.disabled = (me.buttons || 0) < cfg.larisaPrice;
      b.onclick = async () => { b.disabled = true; const r = await post('larisa', {}); if (r.error) { api.say(t(r.error === 'poor' ? 'poor' : 'err')); b.disabled = false; return; } await reload(); p.close(); api.say(t('larisaOn', dateOf(r.until)), 4000); };
      lar.append(b); if (b.disabled) lar.insertAdjacentHTML('beforeend', `<span class="brw-note">${t('poor')}</span>`);
    } else if (cfg.larisaLevel) lar.innerHTML = `<p class="brw-note">${t('larisaLv', cfg.larisaLevel)}</p>`;
    paint();
    return p;
  }

  // ---------- сумка ----------
  function bag(api, d0) {
    const d = d0 || data(), inv = d.inv || {}, p = panel(api, t('bag'));
    const ids = I.ids.filter(id => inv[id] > 0);
    if (!ids.length) { p.body.innerHTML = `<p>${t('bagEmpty')}</p>`; return p; }
    p.body.innerHTML = `<div class="brw-bag"></div><div class="brw-row"><button type="button" class="brw-btn brw-go">${t('toCauldron')}</button></div>`;
    const el = p.body.querySelector('.brw-bag'); el.style.gridTemplateColumns = 'repeat(auto-fill,minmax(150px,1fr))';
    for (const id of ids) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'brw-ing' + (I.sweet(id) ? ' brw-sw' : ''); b.style.cssText = 'display:flex;gap:8px;justify-content:flex-start;padding:0 8px;height:44px;text-align:left;font:700 13px/1.1 Karla,sans-serif';
      b.append(icon(id, 32)); b.insertAdjacentHTML('beforeend', `<span>${esc(I.name(id))}</span><i>${inv[id]}</i>`);
      // нажать — положить в котёл и открыть котёл
      b.onclick = () => { if (!steps.some(s => s[0] === id) && new Set(steps.map(s => s[0])).size < d.me.kinds) steps.push([id, 1]); p.close(); api.stir(900, () => cauldron(api, data())); };
      el.append(b);
    }
    p.body.querySelector('.brw-go').onclick = () => { p.close(); api.stir(900, () => cauldron(api, data())); };
    return p;
  }

  window.PPBrewKit = { T, t, esc, L, panel, ask, post, nameOf, look, ingsOf, bottleCv, stars, rarName, icon, reload, data, dateOf };
  window.PPBrewUI = Object.assign(window.PPBrewUI || {}, { cauldron, bag, look, wash });
})();
