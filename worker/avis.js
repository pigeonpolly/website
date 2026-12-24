// «Morgenavis» — личная утренняя газета на норвежском для Алины (/norsk/avis/, docs/site.md «Morgenavis»).
// Каждое утро (свой cron «47 * * * *» в wrangler.jsonc, с avisHour по Риге): RSS пяти разделов (мир, Латвия, искусство, книги/кино/сериалы, игры) + два рассказа (Норвегия; кухня и традиции, по сезону) за последние ~30 ч →
// Gemini выбирает по 3 главные новости → worker дочитывает статьи → Gemini пересказывает на букмоле уровня A1–A2 или B1–B2
// (сложные и ключевые слова — с переводом на русский, большие новости — коротко и проще). Уровень по умолчанию готовится утром,
// остальные — по первому нажатию на вкладку (и тоже сохраняются). Без Claude: только ключ Gemini сайта (бесплатный лимит).
// Таблицы: avis_src (день → выбранные новости с текстами), avis (день + уровень → готовый выпуск). Хранится 30 дней.
// Слова «+ в словарь» уходят в словарь учебника норвежского (norsk_progress.state.v — тот же формат, что addWord в content/norsk/engine.js).
import { geminiKey, GEMINI_MODELS } from './translate.js';
import { UTTALE_JS } from './uttale.js'; // 🗣 шпаргалка произношения слева (content/shared/uttale.js)

export const AVIS_TABLES = [
  'CREATE TABLE IF NOT EXISTS avis_src (day TEXT PRIMARY KEY, data TEXT NOT NULL, created_at INTEGER)',
  'CREATE TABLE IF NOT EXISTS avis_read (day TEXT NOT NULL, k TEXT NOT NULL, at INTEGER, PRIMARY KEY (day, k))', // «✓ Прочитано» (ключ — x.link или x.sec)
  'CREATE TABLE IF NOT EXISTS avis (day TEXT NOT NULL, level TEXT NOT NULL, data TEXT NOT NULL, created_at INTEGER, PRIMARY KEY (day, level))',
  'CREATE TABLE IF NOT EXISTS avis_tr (k TEXT PRIMARY KEY, no TEXT, ru TEXT NOT NULL, at INTEGER)', // перевод слова по нажатию (Gemini → MyMemory), кэш
  'CREATE TABLE IF NOT EXISTS avis_ru (h TEXT PRIMARY KEY, data TEXT NOT NULL, at INTEGER)', // «🇷🇺 Перевод» статьи по абзацам (ключ — sha1 норвежского текста)
];
// числа — в «📜 Правилах» (кабинет → Все правила → 📰 Morgenavis)
export const AVIS_RULES = { avisOn: true, avisHour: 6 };
export const AVIS_RANGE = { avisHour: [3, 12] };
export const AVIS_INT = ['avisHour'];
export const AVIS_CRON = '*/15 * * * *'; // по шагу за запуск — у каждого запуска свой лимит запросов
const V = 4; // версия формата набора и выпуска: старше — за сегодня пересобрать (4 — вдохновение; 3 — сплетни Сиссель)
const LEVELS = ['A', 'B'], KEEP = 30; // два уровня (решение Алины): A = A1–A2, B = B1–B2
const LNAME = { A: 'A1–A2', B: 'B1–B2' };
const rigaDay = (t = Date.now()) => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
const rigaHour = () => +new Date().toLocaleString('en-GB', { timeZone: 'Europe/Riga', hour: '2-digit', hourCycle: 'h23' });
export const GN = (q, hl = 'en', gl = 'US') => `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:1d')}&hl=${hl}&gl=${gl}&ceid=${gl}:${hl}`;
// источники: сначала норвежские и профильные, Google News — запасной (у него нет текста статьи, только заголовок)
const FEEDS = {
  verden: ['https://www.nrk.no/urix/toppsaker.rss', 'https://feeds.bbci.co.uk/news/world/rss.xml', GN('world news')],
  latvia: ['https://eng.lsm.lv/rss/', 'https://www.lsm.lv/rss/', GN('Latvia OR Riga', 'en', 'LV')],
  kunst: ['https://www.theartnewspaper.com/rss.xml', 'https://news.artnet.com/feed', 'https://hyperallergic.com/feed/', GN('art exhibition OR museum OR artist')],
  kultur: ['https://www.theguardian.com/culture/rss', 'https://variety.com/feed/', 'https://www.theguardian.com/books/rss', 'https://www.nrk.no/kultur/toppsaker.rss', GN('new book OR new film OR new TV series release')],
  spill: ['https://www.pcgamer.com/rss/', 'https://www.rockpapershotgun.com/feed', 'https://www.eurogamer.net/feed', GN('new video game release Steam')],
  // сплетни о звёздах — пересказывает маскот, сорока Сиссель (skjære — болтушка), в чате
  sladder: ['https://people.com/feed/', 'https://www.eonline.com/syndication/feeds/rssfeeds/topstories.xml', 'https://www.seher.no/rss', GN('celebrity news')],
};
// norge и mat — не из лент: тему дня выбирает Gemini (с учётом сезона и норвежского календаря, без повторов за 30 дней) и пишет рассказ сам
export const SECTIONS = { verden: '🌍 Verden', latvia: '🇱🇻 Latvia', kunst: '🎨 Kunst', kultur: '🎬 Bøker, film og serier', spill: '🎮 Spill', sladder: '💬 Sladder med Sissel', insp: '📌 Inspirasjon', norge: '🇳🇴 Historier fra Norge', mat: '🍲 Mat og tradisjoner' };
const FALLBACK = { // запасные темы рассказов: [тема, запрос фото для Commons]
  norge: [['Hurtigruten — the coastal express along Norway', 'Hurtigruten ship'], ['Bryggen in Bergen — the old Hanseatic wharf', 'Bryggen Bergen'], ['Allemannsretten — the right to roam in Norwegian nature', 'Norway hiking trail'],
    ['Stave churches of Norway', 'Borgund stave church'], ['Friluftsliv — why Norwegians love being outdoors', 'Norway mountain cabin'], ['The Sami people and their culture', 'Sami lavvu'],
    ['Janteloven — the unwritten rules of modesty', 'Aksel Sandemose'], ['Nynorsk and Bokmål — two written Norwegian languages', 'Ivar Aasen'], ['The Lofoten islands and stockfish', 'Lofoten Reine'],
    ['Kos og hytteliv — the Norwegian cabin culture', 'Norwegian hytte'], ['Edvard Munch and Oslo', 'Munch museum Oslo'], ['The Vikings and the Oseberg ship', 'Oseberg ship']],
  mat: [['Brunost — the brown cheese and the cheese slicer', 'brunost'], ['Vafler — Norwegian heart-shaped waffles', 'Norwegian waffles'], ['Kanelboller and skillingsboller from Bergen', 'skillingsboller'],
    ['Matpakke — the Norwegian packed lunch', 'Norwegian matpakke'], ['Fårikål — the national dish', 'fårikål'], ['Lefse — soft potato flatbread', 'lefse'],
    ['Kvikk Lunsj — the hiking chocolate', 'Kvikk Lunsj'], ['Fiskesuppe — Bergen fish soup', 'Bergen fish soup'], ['Rømmegrøt — sour cream porridge', 'rømmegrøt'],
    ['Pinnekjøtt and ribbe — Christmas dinner', 'pinnekjøtt'], ['Sju slag — the seven kinds of Christmas cookies', 'Norwegian christmas cookies'], ['Kaffe — Norway and filter coffee', 'Norwegian coffee kaffe']],
};
const PICK = { verden: 3, latvia: 2, kunst: 2, kultur: 2, spill: 1, sladder: 2 }; // сколько новостей в разделе (решение Алины: больше о культуре, меньше о войне)

// ---------- RSS ----------
const decode = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&#8217;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/\s+/g, ' ').trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? m[1] : ''; };
export async function feed(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Morgenavis/1.0)' }, signal: AbortSignal.timeout(10000) }).catch(() => null);
  if (!r || !r.ok) return [];
  const xml = (await r.text().catch(() => '')).slice(0, 400000);
  const host = new URL(url).hostname.replace(/^www\./, '');
  return (xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) || []).map(x => {
    const link = decode(tag(x, 'link')) || ((x.match(/<link[^>]*href="([^"]+)"/i) || [])[1] || '');
    const when = Date.parse(decode(tag(x, 'pubDate') || tag(x, 'published') || tag(x, 'updated') || tag(x, 'dc:date'))) || 0;
    const img = (x.match(/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i) || x.match(/<enclosure[^>]*url="([^"]+)"[^>]*type="image/i) || x.match(/<img[^>]*src="([^"]+)"/i) || [])[1] || '';
    return { img: /^https:\/\//.test(img) ? img.replace(/&amp;/g, '&') : '', title: decode(tag(x, 'title')).slice(0, 220), desc: decode(tag(x, 'description') || tag(x, 'summary')).slice(0, 500), link, when, src: host === 'news.google.com' ? decode(tag(x, 'source')) || 'Google News' : host };
  }).filter(x => x.title && x.link);
}
async function collect() {
  const since = Date.now() - 30 * 3600000, out = {};
  for (const [sec, urls] of Object.entries(FEEDS)) {
    const main = urls.filter(u => !/news\.google\.com/.test(u)), gn = urls.filter(u => /news\.google\.com/.test(u));
    let all = (await Promise.all(main.map(feed))).flat().filter(x => !x.when || x.when >= since);
    if (all.length < PICK[sec] && gn.length) all = all.concat((await Promise.all(gn.map(feed))).flat().filter(x => !x.when || x.when >= since));
    const seen = new Set();
    out[sec] = all.filter(x => { const k = x.title.toLowerCase().slice(0, 60); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 14);
  }
  return out;
}
// текст статьи: абзацы <p> со страницы (не вышло — останется описание из RSS)
export async function article(url) { // → { text, img } (img — og:image страницы)
  if (/news\.google\.com/.test(url)) return { text: '', img: '' };
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Morgenavis/1.0)' }, signal: AbortSignal.timeout(9000) }).catch(() => null);
  if (!r || !r.ok || !/html/.test(r.headers.get('content-type') || '')) return { text: '', img: '' };
  const raw = (await r.text().catch(() => '')).slice(0, 600000);
  const og = (raw.match(/<meta[^>]+(?:property|name)="(?:og:image|twitter:image)"[^>]+content="([^"]+)"/i) || raw.match(/<meta[^>]+content="([^"]+)"[^>]+(?:property|name)="(?:og:image|twitter:image)"/i) || [])[1] || '';
  const html = raw.replace(/<(script|style|nav|footer|aside|figure)[\s\S]*?<\/\1>/gi, ' ');
  return { text: (html.match(/<p[\s>][\s\S]*?<\/p>/gi) || []).map(decode).filter(p => p.length > 50).join('\n').slice(0, 4000), img: /^https:\/\//.test(og) ? og.replace(/&amp;/g, '&') : '' };
}

// ---------- Gemini ----------
export async function ask(env, prompt, schema, ok, temp = 0.4) {
  const key = await geminiKey(env);
  if (!key) throw Object.assign(new Error('no_key'), { code: 'no_key' });
  let err = 'ai';
  const why = []; // по каждой модели — почему не вышло: limit / busy (5xx) / timeout / net / http_NNN / bad (не JSON) / short (ответ не прошёл проверку) / time (кончилось время шага)
  const t0 = Date.now(), BUDGET = 150000; // один шаг сборки — не дольше ~2.5 мин, иначе страница «висит»
  for (const model of GEMINI_MODELS.slice().reverse()) { // сначала модель поумнее — язык уровня важнее скорости
    const left = BUDGET - (Date.now() - t0); if (left < 15000) { why.push({ m: model, r: 'time' }); continue; }
    let fe = null;
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' }, signal: AbortSignal.timeout(Math.min(90000, left)),
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: temp, responseMimeType: 'application/json', responseSchema: schema } }),
    }).catch(e => { fe = e; return null; });
    if (!r) { why.push({ m: model, r: fe && /timeout|abort/i.test(fe.name + ' ' + fe.message) ? 'timeout' : 'net' }); continue; }
    if (!r.ok) { err = r.status === 429 ? 'ai_limit' : 'ai'; why.push({ m: model, r: r.status === 429 ? 'limit' : r.status >= 500 ? 'busy' : 'http_' + r.status }); continue; }
    let out;
    try { const d = await r.json(); out = JSON.parse(d.candidates[0].content.parts.map(p => p.text || '').join('')); }
    catch (e) { why.push({ m: model, r: 'bad' }); continue; } // не разобрался — следующая модель
    if (ok(out)) return out;
    why.push({ m: model, r: 'short' });
  }
  throw Object.assign(new Error(err), { code: err, why });
}
// быстрый вызов для страницы (перевод по нажатию): сначала лёгкая модель, всего не дольше ~25 с
export async function quick(env, prompt, schema, ok) {
  const key = await geminiKey(env); if (!key) return null;
  const t0 = Date.now();
  for (const model of GEMINI_MODELS) {
    const left = 25000 - (Date.now() - t0); if (left < 4000) break;
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' }, signal: AbortSignal.timeout(left),
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, responseMimeType: 'application/json', responseSchema: schema } }),
    }).catch(() => null);
    if (!r || !r.ok) continue;
    try { const d = await r.json(), out = JSON.parse(d.candidates[0].content.parts.map(p => p.text || '').join('')); if (ok(out)) return out; } catch (e) { /* следующая модель */ }
  }
  return null;
}
async function trWordSrv(env, w, ex) { // слово/фраза → { no: словарная форма, ru } | null
  const k = w.toLowerCase();
  const c = await env.DB.prepare('SELECT no, ru FROM avis_tr WHERE k = ?').bind(k).first().catch(() => null);
  if (c) return c;
  let out = await quick(env, `Norwegian (bokmål) learner, native Russian. Translate the word or phrase "${w}"${ex ? ` as used in this sentence: "${ex}"` : ''}.
Return JSON: "no" = dictionary form (nouns with en/ei/et, verbs with å; a phrase or a name stays as is), "ru" = short Russian translation that fits this context (1–5 words; for a name — how it is written in Russian).`,
    { type: 'OBJECT', required: ['no', 'ru'], properties: { no: { type: 'STRING' }, ru: { type: 'STRING' } } }, o => o && o.ru && String(o.ru).trim());
  if (!out) { // запасной: MyMemory с сервера (не с браузера — там дневной лимит на IP)
    const j = await fetch('https://api.mymemory.translated.net/get?langpair=nb|ru&q=' + encodeURIComponent(w), { signal: AbortSignal.timeout(8000) }).then(r => r.json()).catch(() => null);
    const tr = j && j.responseData && j.responseData.translatedText;
    if (tr && !/MYMEMORY|INVALID|QUERY LENGTH/i.test(tr) && tr.toLowerCase() !== k) out = { no: w, ru: tr };
  }
  if (!out) return null;
  out = { no: String(out.no || w).trim().slice(0, 60), ru: String(out.ru).trim().slice(0, 120) };
  await env.DB.prepare('INSERT OR REPLACE INTO avis_tr (k, no, ru, at) VALUES (?, ?, ?, ?)').bind(k, out.no, out.ru, Date.now()).run().catch(() => {});
  return out;
}
export async function trTextSrv(env, texts) { // абзацы статьи → такие же абзацы по-русски (кэш по тексту)
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(texts.join('\n\u0001\n'))))].map(b => b.toString(16).padStart(2, '0')).join('');
  const c = await env.DB.prepare('SELECT data FROM avis_ru WHERE h = ?').bind(h).first().catch(() => null);
  if (c) return JSON.parse(c.data);
  const out = await quick(env, `Translate each Norwegian (bokmål) paragraph into natural, simple Russian, close to the original so a learner can compare sentence by sentence. Keep names. Return JSON {"ru": [...]} with exactly ${texts.length} strings, one per paragraph, in the same order.
${JSON.stringify(texts)}`, { type: 'OBJECT', required: ['ru'], properties: { ru: { type: 'ARRAY', items: { type: 'STRING' } } } }, o => o && Array.isArray(o.ru) && o.ru.length === texts.length);
  if (!out) return null;
  const ru = out.ru.map(x => String(x).slice(0, 3000));
  await env.DB.prepare('INSERT OR REPLACE INTO avis_ru (h, data, at) VALUES (?, ?, ?)').bind(h, JSON.stringify(ru), Date.now()).run().catch(() => {});
  return ru;
}
const INTS = { type: 'ARRAY', items: { type: 'INTEGER' } };
const PICK_SCHEMA = { type: 'OBJECT', required: [...Object.keys(FEEDS), 'norge', 'mat'], properties: { ...Object.fromEntries(Object.keys(FEEDS).map(k => [k, INTS])), norge: { type: 'STRING' }, mat: { type: 'STRING' }, norge_q: { type: 'STRING' }, mat_q: { type: 'STRING' } } };
// фото к рассказу: Wikimedia Commons (свободная лицензия, без ключа) → { img, photo } (photo — страница файла с автором и лицензией)
export async function commons(q) {
  if (!q) return {};
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=900&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap');
  const r = await fetch(u, { headers: { 'user-agent': 'Morgenavis/1.0 (personal reading page)' }, signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (!r || !r.ok) return {};
  const pages = Object.values(((await r.json().catch(() => ({}))).query || {}).pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  const f = pages.map(x => (x.imageinfo || [])[0]).find(i => i && /jpeg|png|webp/.test(i.mime || '') && i.thumburl);
  return f ? { img: f.thumburl, photo: f.descriptionurl || '' } : {};
}
const WEEKDAY = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// утром: собрать новости, выбрать главные, дочитать статьи → avis_src
async function buildSrc(env, day) {
  const cand = await collect();
  const list = sec => cand[sec].map((x, i) => `${i}. [${x.src}] ${x.title} — ${x.desc.slice(0, 200)}`).join('\n') || '(none)';
  const recent = { norge: [], mat: [] }; // темы рассказов за 30 дней — чтобы не повторяться
  for (const r of (await env.DB.prepare('SELECT data FROM avis_src WHERE day < ? ORDER BY day DESC LIMIT ?').bind(day, KEEP).all()).results) {
    try { for (const x of JSON.parse(r.data)) if (x.topic && recent[x.sec]) recent[x.sec].push(x.topic); } catch (e) { /* старый формат */ }
  }
  let pick = Object.fromEntries(Object.keys(FEEDS).map(k => [k, [0, 1, 2]]));
  try {
    pick = await ask(env, `You are the editor of a morning digest for a reader in Riga, Latvia, who is an artist and is learning Norwegian. Today is ${WEEKDAY(day)}.

PART 1. From each numbered list of headlines from the last 24 hours choose the most important, interesting and varied stories: WORLD ${PICK.verden}, LATVIA ${PICK.latvia}, ART ${PICK.kunst}, CULTURE ${PICK.kultur}, GAMES ${PICK.spill}, CELEBRITY GOSSIP ${PICK.sladder}.
Rules: no duplicates of the same event, no clickbait, no horoscopes. NEVER choose medicine, health, diseases, hospitals or drugs stories, and NEVER violent or disturbing crime, murders, abuse, terror, disasters with victims or other triggering content. Keep war and military conflict to a minimum: at most ONE such story in WORLD and none elsewhere; prefer science, climate, society, economy, technology and good news. ART: exhibitions, artists, museums, discoveries, art world. CULTURE: trends and notable new releases in world books, films and TV series (premieres, bestsellers, awards), not celebrity gossip. GAMES: notable new or upcoming video games (Steam, consoles, indie), not hardware deals. CELEBRITY GOSSIP: light, fun, harmless stories about stars (new couples, weddings, babies, red carpets, surprising hobbies, comebacks); never death, illness, divorces with fights, abuse, lawsuits or anything sad. Return the numbers.

PART 2. Choose today's topics for two short stories written from general knowledge (no news needed). Each topic: one line in English, specific (not "Norwegian food" but e.g. "Fårikål — the national dish and Fårikålens festdag in September").
For each topic also give a 2–4 word English photo search query for Wikimedia Commons ("norge_q", "mat_q"), e.g. "fårikål dish", "Bryggen Bergen".
- "norge": an interesting story about Norway — its history, everyday life, customs, places, people, language or society.
Never choose topics about death, disasters, war or disease.
- "mat": Norwegian food and traditions — a dish, baking, a custom or a holiday tradition.
If a Norwegian holiday, tradition day or season-specific custom falls today or within the next 7 days (e.g. Mortensaften, Farsdag, Luciadagen, advent, julebord, Sankthans, 17. mai, påske, Fastelavn, seasonal dishes), prefer it for at least one of the two topics. Do not repeat these recent topics:
norge: ${recent.norge.slice(0, 30).join(' | ') || '(none)'}
mat: ${recent.mat.slice(0, 30).join(' | ') || '(none)'}

${Object.keys(FEEDS).map(k => `${k.toUpperCase()}:\n${list(k)}`).join('\n\n')}`, PICK_SCHEMA, o => o && Array.isArray(o.verden), 0.4);
  } catch (e) { /* без выбора — первые по порядку ленты, без рассказов */ }
  const items = [];
  for (const sec of Object.keys(FEEDS)) {
    const idx = [...new Set((pick[sec] || []).filter(i => Number.isInteger(i) && cand[sec][i]))].slice(0, PICK[sec]);
    for (let i = 0; idx.length < PICK[sec] && i < cand[sec].length; i++) if (!idx.includes(i)) idx.push(i);
    for (const i of idx) items.push({ sec, v: V, ...cand[sec][i] });
  }
  if (!items.length) throw Object.assign(new Error('no_news'), { code: 'no_news' });
  const texts = await Promise.all(items.map(x => article(x.link)));
  items.forEach((x, i) => { x.text = texts[i].text; x.img = texts[i].img || x.img || ''; });
  const dn = Math.floor(Date.parse(day + 'T12:00:00Z') / 86400000);
  for (const sec of ['norge', 'mat']) if (!pick[sec]) { const t = FALLBACK[sec][dn % FALLBACK[sec].length]; pick[sec] = t[0]; pick[sec + '_q'] = t[1]; }
  for (const sec of ['norge', 'mat']) if (pick[sec]) items.push({ sec, topic: String(pick[sec]).slice(0, 200), title: '', link: '', src: '', ...await commons(String(pick[sec + '_q'] || '').slice(0, 80)) });
  await env.DB.prepare('INSERT INTO avis_src (day, data, created_at) VALUES (?, ?, ?) ON CONFLICT(day) DO UPDATE SET data = excluded.data, created_at = excluded.created_at')
    .bind(day, JSON.stringify(items), Date.now()).run();
  return items;
}

const GUIDE = {
  A: 'CEFR A1–A2 (beginner to elementary). Short clear sentences (5–12 words), present and simple past tense (preteritum, perfektum), simple connectors (og, men, fordi, så, når), only common everyday words, almost no subordinate clauses. Each story 60–110 words. Gloss 7–9 words per story (all key nouns and verbs a beginner may not know).',
  B: 'CEFR B1–B2 (intermediate to upper-intermediate). Natural newspaper-like Bokmål (like NRK, a bit simpler), subordinate clauses (som, at, hvis, selv om) and varied syntax, some idioms and fixed expressions, abstract vocabulary is fine. Each story 140–230 words. Gloss 5–6 of the hardest words, idioms or set phrases per story.',
};
const WORD = { type: 'OBJECT', required: ['no', 'ru'], properties: { no: { type: 'STRING' }, ru: { type: 'STRING' } } };
const ISSUE = { type: 'OBJECT', required: ['hilsen', 'items', 'dagens'], properties: {
  hilsen: { type: 'STRING' },
  dagens: { type: 'ARRAY', items: { type: 'OBJECT', required: ['no', 'ru', 'ex'], properties: { no: { type: 'STRING' }, ru: { type: 'STRING' }, ex: { type: 'STRING' } } } },
  items: { type: 'ARRAY', items: { type: 'OBJECT', required: ['i', 'title', 'kort', 'text', 'words', 'ru', 'q'], properties: {
    i: { type: 'INTEGER' }, title: { type: 'STRING' }, kort: { type: 'STRING' }, text: { type: 'STRING' }, words: { type: 'ARRAY', items: WORD }, ru: { type: 'STRING' }, q: { type: 'STRING' } } } } } };

// выпуск уровня, шаг «новости»: пересказ новостей (больше 7 — двумя параллельными вызовами, так быстрее) → avis с tales: 'pending'
async function newsCall(env, day, level, src) {
  const stories = src.map((x, i) => `#${i} [${x.sec}] ${x.title}\nSource: ${x.src}\n${x.text || x.desc}`).join('\n\n---\n\n');
  const out = await ask(env, `You write a daily news digest in Norwegian Bokmål for an adult Russian-speaking learner of Norwegian who lives in Riga and is an artist. The goal: read more Norwegian every day and understand it fluently.

Level: ${GUIDE[level]}

For EVERY story below (keep the order, field "i" = the story number) write:
- "title": a short Norwegian headline at this level.
- "kort": if the original story is long or complicated, ONE simple Norwegian sentence "what is it about" (a summary). Otherwise an empty string.
- "text": a simplified, faithful retelling in Norwegian at this level, 1–3 short paragraphs separated by "\\n\\n". If the source is long, summarise and keep only the essential facts. Never invent facts, numbers or quotes; keep names. Mark every glossed word exactly as it appears in the text with double square brackets, e.g. "Regjeringen [[foreslår]] nye [[tiltak]]."
- "words": the glossed words: "no" = dictionary form (nouns with en/ei/et, verbs with å, e.g. "et tiltak", "å foreslå"), "ru" = short Russian translation (1–4 words). Do not gloss very basic words the level already knows.
- "ru": 1–2 sentences in Russian: what the story says (for self-check after reading).
- "q": one short comprehension question in Norwegian at this level.
For stories in section [sladder] (celebrity gossip) write "title" and "text" as Sissel, a cute chatty magpie (skjære) who gossips with her friend, the reader: informal, warm and playful, speaking directly to "du" ("Hør her!", "Du, vet du hva?", "Jeg sier ikke noe, men…"), one or two emojis at most, still the same level, still only facts from the source. "kort" stays empty for gossip.
Also:
- "hilsen": 1–2 friendly Norwegian sentences at this level to start the day (mention the date ${day} naturally, e.g. weekday), no facts that are not in the stories.
- "dagens": "words of the day" — 3 useful words or expressions from these stories, with Russian translation and a short Norwegian example sentence at this level.
Use correct modern Bokmål spelling and grammar. Do not use English words when a Norwegian word exists.

STORIES:

${stories}`, ISSUE, o => o && Array.isArray(o.items) && o.items.length);
  const items = out.items.filter(x => src[x.i]).map(x => ({ sec: src[x.i].sec, link: src[x.i].link, src: src[x.i].src, img: src[x.i].img || '', title: String(x.title).slice(0, 200), kort: String(x.kort || '').slice(0, 300),
    text: String(x.text).slice(0, 3000), words: (x.words || []).slice(0, 12).map(w => ({ no: String(w.no).slice(0, 60), ru: String(w.ru).slice(0, 80) })), ru: String(x.ru).slice(0, 500), q: String(x.q || '').slice(0, 200) }));
  return { items, hilsen: String(out.hilsen || '').slice(0, 400), dagens: (out.dagens || []).slice(0, 5).map(w => ({ no: String(w.no).slice(0, 60), ru: String(w.ru).slice(0, 80), ex: String(w.ex).slice(0, 200) })) };
}
const saveIssue = (env, data) => env.DB.prepare('INSERT INTO avis (day, level, data, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(day, level) DO UPDATE SET data = excluded.data, created_at = excluded.created_at')
  .bind(data.day, data.level, JSON.stringify(data), Date.now()).run();
async function buildNews(env, day, level, all) {
  const src = all.filter(x => !x.topic), topics = all.filter(x => x.topic), half = src.length > 7 ? Math.ceil(src.length / 2) : src.length;
  const parts = await Promise.allSettled([newsCall(env, day, level, src.slice(0, half)), ...(half < src.length ? [newsCall(env, day, level, src.slice(half))] : [])]);
  const ok = parts.filter(x => x.status === 'fulfilled').map(x => x.value);
  if (!ok.length) throw parts[0].reason;
  const items = ok.flatMap(x => x.items), order = Object.keys(SECTIONS);
  items.sort((a, b) => order.indexOf(a.sec) - order.indexOf(b.sec));
  const data = { v: V, day, level, hilsen: ok[0].hilsen, dagens: ok[0].dagens.slice(0, 3), items, insp: [], ...(topics.length ? { tales: 'pending' } : {}) };
  await saveIssue(env, data);
  return data;
}
// шаг «рассказы»: Норвегия, кухня и традиции, вдохновение — дописать к готовым новостям
async function addTales(env, data, all) {
  const topics = all.filter(x => x.topic);
  try { const t = await buildTales(env, data.day, data.level, topics); data.items.push(...t.items); data.insp = t.insp; delete data.tales; }
  catch (e) { data.taleTries = (data.taleTries || 0) + 1; if (data.taleTries >= 3) delete data.tales; console.error('avis tales', e); } // 3 неудачи — выпуск без рассказов
  await saveIssue(env, data);
  return data;
}
const STORY = { type: 'OBJECT', required: ['items'], properties: { items: { type: 'ARRAY', items: { type: 'OBJECT', required: ['i', 'title', 'text', 'words', 'ru', 'q'], properties: {
  i: { type: 'INTEGER' }, title: { type: 'STRING' }, text: { type: 'STRING' }, words: { type: 'ARRAY', items: WORD }, ru: { type: 'STRING' }, q: { type: 'STRING' } } } },
  insp: { type: 'ARRAY', items: { type: 'OBJECT', required: ['no', 'ru', 'q', 'colors'], properties: { no: { type: 'STRING' }, ru: { type: 'STRING' }, q: { type: 'STRING' }, colors: { type: 'ARRAY', items: { type: 'STRING' } } } } } } };
const TALE_LEN = { A: '90–140 words', B: '180–260 words' };
// рассказы дня (norge, mat) — из общих знаний Gemini, тот же формат, что у новостей
async function buildTales(env, day, level, topics) {
  const out = await ask(env, `You write short reading texts in Norwegian Bokmål for an adult Russian-speaking learner of Norwegian (an artist living in Riga). Today is ${WEEKDAY(day)}.

Level: ${GUIDE[level]} Length of each text: ${TALE_LEN[level]}.

Write one text for EVERY topic below (field "i" = the topic number):
${topics.map((x, i) => `#${i} [${x.sec === 'mat' ? 'Norwegian food and traditions' : 'a story about Norway'}] ${x.topic}`).join('\n')}

Make it vivid and personal, like a friendly magazine column: everyday details, how Norwegians really do it, a small surprising fact. For food: what it is, when and how it is eaten, and if it fits, 3–4 simple steps of how it is made. If the day is today or soon, say so. Use only well-established facts; if unsure about a date, number or name, leave it out.
- "title": a short Norwegian title.
- "text": 2–3 short paragraphs separated by "\n\n". Mark every glossed word exactly as it appears in the text with double square brackets, e.g. "Vi [[baker]] [[boller]]."
- "words": the glossed words: "no" = dictionary form (nouns with en/ei/et, verbs with å), "ru" = short Russian translation (1–4 words).
- "ru": 1–2 sentences in Russian: what the text says (for self-check).
- "q": one short comprehension question in Norwegian at this level.
Also "insp": 6 seasonal inspiration themes for an artist (illustration, sketchbook, cozy aesthetics, colour palettes, nature, Scandinavian seasonal mood, holidays of this time of year), fitting today's date and season in Northern Europe, varied, no repeats of the stories: "no" = a short Norwegian title at this level (2–5 words), "ru" = its Russian translation, "q" = an English Pinterest search query of 2–5 words that gives beautiful results (e.g. "cozy november illustration", "nordic winter palette"), "colors" = 4 hex colours of a matching palette (e.g. "#a3542c").
Use correct modern Bokmål.`, STORY, o => o && Array.isArray(o.items) && o.items.length, 0.6);
  const insp = (out.insp || []).slice(0, 8).map(x => ({ no: String(x.no).slice(0, 80), ru: String(x.ru).slice(0, 80), q: String(x.q).slice(0, 80), colors: (x.colors || []).filter(c => /^#[0-9a-f]{6}$/i.test(c)).slice(0, 5) }));
  return { insp, items: out.items.filter(x => topics[x.i]).map(x => ({ sec: topics[x.i].sec, link: '', src: '', img: topics[x.i].img || '', photo: topics[x.i].photo || '', title: String(x.title).slice(0, 200), kort: '', text: String(x.text).slice(0, 3000),
    words: (x.words || []).slice(0, 12).map(w => ({ no: String(w.no).slice(0, 60), ru: String(w.ru).slice(0, 80) })), ru: String(x.ru).slice(0, 500), q: String(x.q || '').slice(0, 200) })) };
}
const getSrc = async (env, day) => { const r = await env.DB.prepare('SELECT data FROM avis_src WHERE day = ?').bind(day).first(); return r ? JSON.parse(r.data) : null; };
const getLevel = async env => { const r = await env.DB.prepare("SELECT value FROM meta WHERE key = 'avis_level'").first().catch(() => null); return LEVELS.includes(r && r.value) ? r.value : 'B'; };

// состояние выпуска без сборки: готов (data, может быть с tales: 'pending') или { pending: 'src' | 'news' }
async function state(env, day, level, today) {
  const src = await getSrc(env, day);
  if (!src || (day === today && !src.some(x => x.v === V))) return { pending: 'src' };
  const r = await env.DB.prepare('SELECT data FROM avis WHERE day = ? AND level = ?').bind(day, level).first();
  const data = r && JSON.parse(r.data);
  if (!data || (day === today && data.v !== V)) return { pending: 'news' };
  return data;
}
// ровно один тяжёлый шаг за запрос (свой лимит запросов и времени): набор новостей → пересказ новостей → рассказы
async function step(env, day, level) {
  const today = rigaDay(), st = await state(env, day, level, today);
  if (st.pending === 'src') { if (day !== today) throw Object.assign(new Error('no_day'), { code: 'no_day' }); await buildSrc(env, day); return { pending: 'news' }; }
  if (st.pending === 'news') return buildNews(env, day, level, await getSrc(env, day));
  if (st.tales === 'pending') return addTales(env, st, await getSrc(env, day));
  return st;
}

// выпуск A для Telegram-бота (worker/tg-norsk.js): набор новостей делает avisCron; пересказ A — он же, если A — уровень по умолчанию, иначе собираем здесь (build)
export async function avisA(env, day, build) {
  const st = await state(env, day, 'A', day);
  if (!st.pending) return st;
  return build && st.pending === 'news' && (await getLevel(env)) !== 'A' ? step(env, day, 'A') : null;
}

// cron (AVIS_CRON, каждые 15 мин): с avisHour по Риге — по шагу, пока выпуск уровня по умолчанию не готов; старше 30 дней — удалить
export async function avisCron(env, R) {
  if (!R.avisOn || rigaHour() < R.avisHour) return;
  const day = rigaDay(), level = await getLevel(env);
  const st = await state(env, day, level, day);
  if (!st.pending && st.tales !== 'pending') return;
  const tries = 'avis_try:' + day, n = Number(((await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(tries).first().catch(() => null)) || {}).value) || 0;
  if (n >= 12) return; // Gemini занят весь день — не больше 12 шагов
  await env.DB.prepare("INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(tries, String(n + 1)).run();
  await step(env, day, level);
  const old = rigaDay(Date.now() - KEEP * 86400000);
  await env.DB.batch([env.DB.prepare('DELETE FROM avis WHERE day < ?').bind(old), env.DB.prepare('DELETE FROM avis_read WHERE day < ?').bind(old), env.DB.prepare('DELETE FROM avis_src WHERE day < ?').bind(old),
    env.DB.prepare("DELETE FROM meta WHERE key LIKE 'avis_try:%' AND key < ?").bind('avis_try:' + old)]);
}

// h: json, fail, currentUser, isAdmin, adminIdentity
export async function avisApi(req, env, url, h) {
  const p = url.pathname, m = req.method, u = await h.currentUser(req, env);
  const ok = !!(u && !u.banned && (await h.isAdmin(u, env) || await h.adminIdentity(u, env))); // только Алина
  if (!p.startsWith('/api/')) return page(ok ? AVIS_HTML : LOCKED, ok ? 200 : 403);
  if (!ok) h.fail(u ? 403 : 401, u ? 'forbidden' : 'login');
  const nc = { 'cache-control': 'no-store' };
  if (p === '/api/avis/level' && m === 'POST') { // какой уровень готовить утром
    const b = await req.json().catch(() => ({}));
    if (!LEVELS.includes(b.level)) h.fail(400, 'level');
    await env.DB.prepare("INSERT INTO meta (key, value) VALUES ('avis_level', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(b.level).run();
    return h.json({ ok: true });
  }
  if (p === '/api/avis/read' && m === 'POST') { // {day, k, on} — отметить статью прочитанной / снять отметку
    const b = await req.json().catch(() => ({})), k = String(b.k || '').slice(0, 500);
    if (!/^\d{4}-\d\d-\d\d$/.test(b.day || '') || !k) h.fail(400, 'bad');
    if (b.on === false) await env.DB.prepare('DELETE FROM avis_read WHERE day = ? AND k = ?').bind(b.day, k).run();
    else await env.DB.prepare('INSERT OR IGNORE INTO avis_read (day, k, at) VALUES (?, ?, ?)').bind(b.day, k, Date.now()).run();
    return h.json({ ok: true });
  }
  if (p === '/api/avis/tr' && m === 'POST') { // {w, ex} — перевод слова или фразы по нажатию
    const b = await req.json().catch(() => ({})), w = String(b.w || '').trim().slice(0, 200);
    if (!w) h.fail(400, 'word');
    const r = await trWordSrv(env, w, String(b.ex || '').slice(0, 300)).catch(e => { h.healthErr('avis_tr', e); return null; });
    return h.json(r ? { ok: true, ...r } : { ok: false }, 200, nc);
  }
  if (p === '/api/avis/ru' && m === 'POST') { // {t: [заголовок, абзацы…]} — перевод статьи на русский по абзацам
    const b = await req.json().catch(() => ({})), t = (Array.isArray(b.t) ? b.t : []).slice(0, 20).map(x => String(x).slice(0, 3000));
    if (!t.length) h.fail(400, 'text');
    const ru = await trTextSrv(env, t).catch(e => { h.healthErr('avis_ru', e); return null; });
    return h.json(ru ? { ok: true, ru } : { ok: false }, 200, nc);
  }
  if (p === '/api/avis/word' && m === 'POST') { // «+ в словарь» учебника норвежского
    const b = await req.json().catch(() => ({})), w = String(b.w || '').trim().slice(0, 60), k = w.toLowerCase();
    if (!k) h.fail(400, 'word');
    const r = await env.DB.prepare('SELECT state FROM norsk_progress WHERE user_id = ?').bind(u.id).first();
    let s = {}; try { s = JSON.parse((r && r.state) || '{}') || {}; } catch (e) { s = {}; }
    s.v = s.v || {};
    if (!s.v[k]) s.v[k] = { w, tr: String(b.tr || '').slice(0, 120), ex: String(b.ex || '').slice(0, 240), l: 0, due: Math.floor(Date.now() / 86400000), u: 0, src: 'avis' };
    s.t = Date.now();
    await env.DB.prepare(`INSERT INTO norsk_progress (user_id, state, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`).bind(u.id, JSON.stringify(s), Date.now()).run();
    return h.json({ ok: true });
  }
  if (p === '/api/avis' || p === '/api/avis/build') { // GET /api/avis?day&level — что есть (без сборки); POST /api/avis/build {day, level, fresh} — следующий шаг сборки
    const b = m === 'POST' ? await req.json().catch(() => ({})) : {};
    const today = rigaDay(), dq = b.day || url.searchParams.get('day') || '', day = /^\d{4}-\d\d-\d\d$/.test(dq) ? dq : today;
    const want = b.level || url.searchParams.get('level'), level = LEVELS.includes(want) ? want : await getLevel(env);
    let out;
    try {
      if (p === '/api/avis/build') {
        if (m !== 'POST') return null;
        if (b.fresh === 'news' && day === today) await env.DB.batch([env.DB.prepare('DELETE FROM avis_src WHERE day = ?').bind(day), env.DB.prepare('DELETE FROM avis WHERE day = ?').bind(day)]);
        else if (b.fresh) await env.DB.prepare('DELETE FROM avis WHERE day = ? AND level = ?').bind(day, level).run();
        out = await step(env, day, level);
      } else out = await state(env, day, level, today);
    } catch (e) { if (e.status) throw e; out = { error: e.code || 'ai' }; }
    const days = (await env.DB.prepare('SELECT day FROM avis_src ORDER BY day DESC LIMIT ?').bind(KEEP).all()).results.map(x => x.day);
    if (!days.includes(day) && day === today) days.unshift(day);
    const read = (await env.DB.prepare('SELECT k FROM avis_read WHERE day = ?').bind(day).all()).results.map(x => x.k);
    return h.json({ ...out, day, level, days, read, defaultLevel: await getLevel(env) }, 200, nc);
  }
  return null;
}

const page = (html, status) => new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow' } });
export const LOCKED = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Страница закрыта</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbfaff;color:#1f1832;font:17px/1.6 system-ui,sans-serif;padding:16px;text-align:center}a{color:#534ab7}</style></head>
<body><main><h1>Страница закрыта</h1><p>Это личная страница. Войдите на сайт и откройте её снова.</p><p><a href="/">pigeonpolly.com</a></p></main></body></html>`;

// Сиссель — милая сорока-сплетница (маскот раздела «Sladder»)
const MAGPIE = `<svg viewBox="0 0 72 64" width="60" height="54"><path d="M22 44L2 60c2 3 6 3 8 1l18-12z" fill="#2c3e8f"/><path d="M22 46L6 62" stroke="#4a6fe0" stroke-width="2" stroke-linecap="round"/><ellipse cx="38" cy="38" rx="19" ry="16" fill="#1d1b26"/><ellipse cx="42" cy="43" rx="12" ry="11" fill="#fff"/><path d="M21 35c7-6 17-5 20 4-8 5-18 3-20-4z" fill="#1d1b26" stroke="#3a5bd0" stroke-width="1.6"/><path d="M25 35c4-2 9-2 12 1-4 2-9 2-12-1z" fill="#fff"/><circle cx="44" cy="20" r="13" fill="#1d1b26"/><circle cx="40" cy="19" r="4.4" fill="#fff"/><circle cx="50" cy="19" r="4.4" fill="#fff"/><circle cx="41" cy="20" r="2.3" fill="#1d1b26"/><circle cx="51" cy="20" r="2.3" fill="#1d1b26"/><circle cx="41.8" cy="19" r=".8" fill="#fff"/><circle cx="51.8" cy="19" r=".8" fill="#fff"/><path d="M55 22l11 3-11 3z" fill="#2a2633"/><circle cx="38" cy="26" r="2.3" fill="#ff9fb0" opacity=".75"/><circle cx="52" cy="27" r="2.3" fill="#ff9fb0" opacity=".75"/><path d="M36 53l-2 7M45 53l2 7" stroke="#2a2633" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const AVIS_HTML = `<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
<title>Morgenavis</title><script>try { const t = localStorage.getItem('avis-paper') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'natt' : ''); if (t && t !== 'blå') document.documentElement.dataset.paper = t; } catch (e) { /* без памяти браузера */ }</script><link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,600;6..12,800;6..12,900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=UnifrakturMaguntia&display=swap" rel="stylesheet">
<style id="st-new">
:root{--bg:#f5f7fd;--card:#fdfdff;--ink:#1f1832;--mute:#6b6480;--line:#d5d8ec;--rule:#1f1832;--acc:#534ab7;--acc2:#e8eaf8;--mark:#fff0a8;--ok:#2f8f5b;--pic:grayscale(.75) contrast(1.08);--f-head:'Nunito Sans',system-ui,sans-serif;--f-body:'Source Serif 4',Georgia,serif;--f-ui:system-ui,-apple-system,'Segoe UI',sans-serif}
:root[data-paper="krem"]{--bg:#f1ece0;--card:#f7f3ea;--ink:#1c1a16;--mute:#6f685b;--line:#d3cab8;--rule:#1c1a16;--acc:#8f2e1d;--acc2:#e7dfcd;--mark:#efdc93;--ok:#2f7a4d;--pic:grayscale(.85) sepia(.25) contrast(1.1)}
:root[data-paper="natt"]{--bg:#16131f;--card:#1d1a28;--ink:#eeeaf7;--mute:#a59fb8;--line:#363047;--rule:#cfc8e6;--acc:#a99ff0;--acc2:#2c2742;--mark:#5a4b12;--ok:#6fcf97;--pic:grayscale(.6)}
.paper{display:inline-flex;gap:4px;align-items:center}.paper button{width:22px;height:22px;border:1px solid var(--mute);border-radius:50%;cursor:pointer;padding:0}
.paper button[aria-pressed=true]{outline:2px solid var(--acc);outline-offset:2px}
*{box-sizing:border-box}html{scroll-padding-top:48px}
body{margin:0;background:var(--bg);color:var(--ink);font:17.5px/1.6 var(--f-body);-webkit-font-smoothing:antialiased}
.wrap{max-width:780px;margin:0 auto;padding:10px 18px 80px}
a{color:inherit}
/* шапка — одна тонкая линия сверху и снизу, как в старой газете */
.mast{text-align:center;padding:4px 0 0}
.mast .back{display:block;text-align:left;font:13px var(--f-ui);color:var(--mute)}.mast .back a{text-decoration:none}.mast .back a:hover{color:var(--acc)}
h1{font:400 clamp(54px,12vw,118px)/1 'UnifrakturMaguntia',var(--f-head);margin:8px 0 4px}
.mast .meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:3px 2px;font:800 11px var(--f-head);letter-spacing:.14em;text-transform:uppercase}
.motto{font:italic 15px var(--f-body);color:var(--mute);margin:6px 0 0}
.mast .rule2{display:none}
.bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;margin:12px 0 6px;font:13px var(--f-ui)}
.lv{display:inline-flex;border:1px solid var(--mute);border-radius:999px;overflow:hidden}
.lv button{border:0;background:none;color:var(--ink);padding:4px 12px;font:600 12px var(--f-ui);letter-spacing:.06em;cursor:pointer}
.lv button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
select,.btn{font:13px var(--f-ui);border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:999px;padding:4px 10px;cursor:pointer}
.hint{font:13px var(--f-ui);color:var(--mute)}#hint{text-align:center;margin:0 0 4px}
/* меню разделов — просто слова, без разделителей */
.toc{position:sticky;top:0;z-index:5;display:flex;justify-content:safe center;gap:4px 18px;overflow-x:auto;padding:8px 0;margin:6px 0 0;background:var(--bg);font:700 12px var(--f-head);letter-spacing:.12em;text-transform:uppercase;scrollbar-width:none}
.toc::-webkit-scrollbar{display:none}
.toc a{flex:none;text-decoration:none;color:var(--mute)}.toc a:hover{color:var(--ink)}.toc a.ok{color:var(--ok)}.toc a.ok::after{content:' ✓'}
@media (max-width:700px){.toc{justify-content:flex-start}}
.prog{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:center;font:13px var(--f-ui);color:var(--mute);margin:4px 0 8px}.prog:empty{display:none}
.prog a{color:var(--acc)}.prog .pbar{flex-basis:100%;max-width:300px;height:2px;background:var(--line);overflow:hidden}.prog .pbar i{display:block;height:100%;background:var(--ink)}
/* первая полоса */
.front{display:grid;gap:24px;margin:18px 0 10px}

.hilsen{font:italic 21px/1.5 var(--f-body);margin:0 0 14px}
.idag h3,.dagens h3{font:900 13px var(--f-head);letter-spacing:.16em;text-transform:uppercase;margin:0 0 8px}
.idag ol{list-style:none;padding:0;margin:0;display:grid;gap:10px 28px}@media (min-width:640px){.idag ol{grid-template-columns:1fr 1fr}}
.idag a{text-decoration:none;display:block}.idag a:hover b{color:var(--acc)}
.idag small{display:block;font:700 10px var(--f-ui);letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}.idag b{font:700 18px/1.25 var(--f-head)}
.idag li.ok b{text-decoration:line-through;color:var(--mute)}

.box{background:var(--card);border:1px solid var(--rule);padding:14px 16px}
.dagens h3{text-align:center}.dagens ul{padding:0;margin:0;list-style:none}.dagens li{margin:10px 0;font-size:16px}.dagens i{color:var(--mute);font-size:15px}
/* разделы: крупное имя по центру, без полос */
.blk{margin:46px 0 0}
h2.sec{position:relative;text-align:center;font:900 clamp(26px,4vw,36px)/1.1 var(--f-head);letter-spacing:.04em;margin:0 0 18px;text-transform:uppercase}
h2.sec::after{content:'';display:block;width:64px;height:2px;background:var(--rule);margin:10px auto 0}
h2.sec .up{position:absolute;right:0;top:50%;font:12px var(--f-ui);letter-spacing:0;text-transform:none;color:var(--mute);text-decoration:none}
@media (max-width:600px){h2.sec .up{display:none}}
.cols{display:grid;gap:44px;grid-template-columns:1fr}

.cols>*{min-width:0}
.cols>.wide,.cols>.gossip:only-child{grid-column:1/-1}
article h3{font:800 26px/1.22 var(--f-head);margin:2px 0 8px;letter-spacing:-.005em}

.lead h3{font-size:clamp(30px,5vw,40px)}
.tx p{margin:0 0 .75em}
.kort{font:italic 17px/1.4 var(--f-body);color:var(--mute);margin:0 0 10px}
.pic{display:block;width:100%;aspect-ratio:16/9;max-height:400px;object-fit:cover;margin:0 0 10px;background:var(--acc2);filter:var(--pic);transition:filter .3s}
.pic:hover{filter:none}
mark{background:var(--mark);color:inherit;padding:0 1px;cursor:pointer}
/* слова и кнопки — тихо, без рамок */
.words{display:flex;flex-wrap:wrap;gap:2px 14px;margin:8px 0 4px;font:13px var(--f-ui);padding:0;list-style:none;color:var(--mute)}
.words li{display:flex;align-items:center;gap:4px}.words b{font-weight:700;color:var(--ink)}
.add{border:0;background:var(--acc2);color:var(--acc);border-radius:999px;cursor:pointer;font:600 11px var(--f-ui);padding:2px 8px;white-space:nowrap}
.add.done{color:var(--ok);background:none}
.w{cursor:pointer}.w:hover{background:var(--acc2)}
#tip .add{margin-top:6px}#tip small{opacity:.75}#tip input{font:14px var(--f-ui);padding:3px 6px;border:0;border-radius:4px;margin-top:6px;width:150px}
.rp{font:14px/1.45 var(--f-ui);color:var(--mute);margin:-6px 0 12px;padding-left:10px;border-left:2px solid var(--acc)}h3+.rp{margin-top:-2px}
.q{font-style:italic;margin:6px 0 0;font-size:16px}
.tools{display:flex;gap:4px 16px;flex-wrap:wrap;align-items:center;font:13px var(--f-ui);margin-top:8px}
.tools .btn{border:0;padding:0;background:none;color:var(--acc);font-size:13px;border-radius:0}.tools .btn:hover{text-decoration:underline;background:none}
.tools a{color:var(--mute)}
details{font:13px var(--f-ui);margin-top:6px}summary{cursor:pointer;color:var(--mute)}
#tip{position:fixed;z-index:9;background:var(--ink);color:var(--bg);font:15px var(--f-ui);padding:6px 10px;border-radius:8px;max-width:260px;box-shadow:0 4px 18px #0004}
.load{text-align:center;padding:60px 0;color:var(--mute);font:15px var(--f-ui)}
.load b{display:block;font-size:40px;animation:bob 1.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-8px)}}
/* прочитано — бледный зачёркнутый заголовок */
article .rhead{display:none;width:100%;text-align:left;border:0;background:none;color:var(--mute);padding:2px 0;font:700 16px/1.3 var(--f-head);text-transform:uppercase;cursor:pointer;opacity:.7}
article .rhead small{float:right;font:12px var(--f-ui);color:var(--acc);text-transform:none}
article.done .rhead{display:block}article.done .body{display:none}article.done.open .body{display:block}

article.done .rd{color:var(--ok)}
/* сплетни Сиссель */
.gossip{display:flex;gap:8px;align-items:flex-start}.sissel{flex:none;margin-top:4px;animation:bob 2.4s ease-in-out infinite}
.bubble{position:relative;flex:1;min-width:0;background:var(--card);border-radius:4px 18px 18px 18px;padding:10px 14px;box-shadow:0 1px 0 var(--line)}
.bubble .who{display:block;font:700 11px var(--f-ui);color:var(--acc);letter-spacing:.12em;text-transform:uppercase}
.bubble article h3{font-size:19px;margin-top:2px}.bubble .pic{max-height:180px}
/* вдохновение */
.insp{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px;margin:10px 0}
.ins{display:flex;flex-direction:column;gap:2px;text-decoration:none;color:var(--ink);font:13px var(--f-ui)}
.ins:hover b{color:var(--acc)}.ins b{font:700 16px var(--f-head)}.ins small{color:var(--mute)}.ins .pq{font-size:11px}
.pal{display:flex;height:64px;margin-bottom:6px;border-radius:4px;overflow:hidden}.pal i{flex:1}
.foot{text-align:center;border-top:1px solid var(--rule);margin-top:44px;padding-top:8px;font:italic 15px var(--f-body);color:var(--mute)}
.look{display:inline-flex;border:1px solid var(--mute);border-radius:999px;overflow:hidden}
.look button{border:0;background:none;color:var(--ink);padding:4px 10px;font:600 12px var(--f-ui);cursor:pointer}.look button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
</style>
<style id="st-old" media="not all">
:root{--bg:#fbfaff;--card:#fff;--ink:#1f1832;--mute:#6b6480;--line:#e6e1f2;--acc:#534ab7;--acc2:#efeafc;--mark:#fff2b8;--ok:#2f8f5b}
@media (prefers-color-scheme:dark){:root{--bg:#16131f;--card:#211d2d;--ink:#eeeaf7;--mute:#a59fb8;--line:#363047;--acc:#a99ff0;--acc2:#2c2742;--mark:#5a4b12;--ok:#6fcf97}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.65 Georgia,'Times New Roman',serif}
.wrap{max-width:720px;margin:0 auto;padding:16px 16px 80px}
header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:3px double var(--line);padding-bottom:8px}
h1{font-size:34px;margin:0;letter-spacing:.5px}h1 small{display:block;font:14px system-ui,sans-serif;color:var(--mute);letter-spacing:0}
.top a{font:14px system-ui,sans-serif;color:var(--acc)}
.bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:14px 0;font:15px system-ui,sans-serif}
.lv{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;background:var(--card)}
.lv button{border:0;background:none;color:var(--ink);padding:7px 14px;font:600 15px system-ui,sans-serif;cursor:pointer}
.lv button[aria-pressed=true]{background:var(--acc);color:#fff}
select,.btn{font:15px system-ui,sans-serif;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:6px 10px;cursor:pointer}
.hint{font:14px system-ui,sans-serif;color:var(--mute)}
.hilsen{font-style:italic;margin:6px 0 14px}
.box{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:14px 0}
.dagens h3{margin:0 0 6px;font:700 15px system-ui,sans-serif;color:var(--acc);text-transform:uppercase;letter-spacing:.06em}
.dagens li{margin:4px 0}.dagens i{color:var(--mute)}
h2.sec{font:700 14px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin:28px 0 4px;border-top:1px solid var(--line);padding-top:12px}
article h3{font-size:23px;line-height:1.3;margin:6px 0 6px}
.kort{font:15px system-ui,sans-serif;background:var(--acc2);border-radius:8px;padding:6px 10px;margin:6px 0}
mark{background:var(--mark);color:inherit;border-radius:3px;padding:0 2px;cursor:pointer}
.words{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;font:14px system-ui,sans-serif;padding:0;list-style:none}
.words li{background:var(--acc2);border-radius:8px;padding:3px 4px 3px 9px;display:flex;align-items:center;gap:6px}
.words b{font-weight:600}.add{border:1px solid var(--acc);background:var(--card);color:var(--acc);border-radius:6px;cursor:pointer;font:600 13px system-ui,sans-serif;padding:2px 8px;white-space:nowrap}
.add.done{color:var(--ok);border-color:transparent}
.w{cursor:pointer;border-radius:3px}.w:hover{background:var(--acc2)}
#tip .add{margin-top:6px;background:var(--bg);color:var(--acc)}#tip small{opacity:.75}#tip input{font:14px system-ui,sans-serif;padding:3px 6px;border:0;border-radius:4px;margin-top:6px;width:150px}
.rp{font:14px/1.45 system-ui,sans-serif;color:var(--mute);margin:-4px 0 10px;padding-left:10px;border-left:2px solid var(--acc)}
.tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font:14px system-ui,sans-serif;margin-top:6px}
.tools a{color:var(--mute)}
details{font:15px system-ui,sans-serif;margin-top:6px}summary{cursor:pointer;color:var(--acc)}
.q{font-style:italic;margin:6px 0 0}
#tip{position:fixed;z-index:9;background:var(--ink);color:var(--bg);font:15px system-ui,sans-serif;padding:6px 10px;border-radius:8px;max-width:260px;box-shadow:0 4px 18px #0003}
.load{text-align:center;padding:60px 0;color:var(--mute);font:16px system-ui,sans-serif}
.load b{display:block;font-size:40px;animation:bob 1.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-8px)}}
.read{font:600 15px system-ui,sans-serif}
.insp{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin:10px 0}
.ins{display:flex;flex-direction:column;gap:2px;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;font:14px system-ui,sans-serif}
.ins:hover{border-color:var(--acc)}.ins b{font-size:15px}.ins small{color:var(--mute)}.ins .pq{font-size:12px}
.pal{display:flex;height:54px;border-radius:9px;overflow:hidden;margin-bottom:6px}.pal i{flex:1}
article .rhead{display:none;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--mute);border-radius:12px;padding:8px 12px;font:600 15px system-ui,sans-serif;cursor:pointer;margin:6px 0}
article .rhead small{float:right;font-weight:400;color:var(--acc)}
article.done .rhead{display:block}article.done .body{display:none}article.done.open .body{display:block}article.done.open .rhead small::after{content:''}
article.done .rd{background:var(--acc2);color:var(--ok)}
.prog{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font:14px system-ui,sans-serif;color:var(--mute);margin:0 0 8px}.prog:empty{display:none}
.prog a{color:var(--acc)}.prog .bar{flex-basis:100%;height:5px;background:var(--line);border-radius:9px;overflow:hidden}.prog .bar i{display:block;height:100%;background:var(--ok)}
.toc a.ok{color:var(--ok);border-color:var(--ok)}.toc a.ok::after{content:' ✓'}
.gossip{display:flex;gap:10px;align-items:flex-start;margin:16px 0}.sissel{flex:none;margin-top:4px;animation:bob 2.4s ease-in-out infinite}
.bubble{position:relative;flex:1;min-width:0;background:var(--acc2);border-radius:4px 18px 18px 18px;padding:10px 14px}
.bubble .who{display:block;font:700 13px system-ui,sans-serif;color:var(--acc);letter-spacing:.04em}
.bubble article h3{font-size:20px;margin-top:2px}.bubble .pic{max-height:220px}.bubble .words li{background:var(--card)}
.toc{position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:8px 0;margin:8px 0;background:var(--bg);font:600 14px system-ui,sans-serif;scrollbar-width:none}
.toc::-webkit-scrollbar{display:none}.toc a{flex:none;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px}
.toc a:hover{border-color:var(--acc);color:var(--acc)}
h2.sec{scroll-margin-top:56px;display:flex;justify-content:space-between;align-items:center}.up{color:var(--mute);text-decoration:none;font-size:16px}
.pic{display:block;width:100%;aspect-ratio:16/9;max-height:300px;object-fit:cover;border-radius:12px;margin:8px 0 4px;background:var(--acc2)}
/* «Первый» дизайн поверх новой разметки: шапка, первая полоса, разделы */
.mast{display:block;border-bottom:3px double var(--line);padding-bottom:8px}
.mast .back{display:block;font:14px system-ui,sans-serif;color:var(--mute)}.mast .back a{color:var(--acc)}
.mast h1{font-size:34px;margin:6px 0 0;letter-spacing:.5px}
.mast .meta{display:flex;flex-wrap:wrap;gap:4px 12px;font:14px system-ui,sans-serif;color:var(--mute)}.mast .meta span:first-child{display:none}
.motto,.rule2,.paper{display:none}
.idag{margin:10px 0}.idag h3{margin:0 0 6px;font:700 15px system-ui,sans-serif;color:var(--acc);text-transform:uppercase;letter-spacing:.06em}
.idag ol{list-style:none;padding:0;margin:0}.idag li{margin:4px 0}.idag a{text-decoration:none;color:var(--ink);font:15px system-ui,sans-serif}.idag small{color:var(--mute);margin-right:6px}.idag b{font-weight:600}.idag li.ok b{text-decoration:line-through;color:var(--mute)}
.cols{display:block}.cols>*{margin-bottom:22px}
.look{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;background:var(--card)}
.look button{border:0;background:none;color:var(--ink);padding:7px 12px;font:600 14px system-ui,sans-serif;cursor:pointer}.look button[aria-pressed=true]{background:var(--acc);color:#fff}
.prog .pbar{flex-basis:100%;height:5px;background:var(--line);border-radius:9px;overflow:hidden}.prog .pbar i{display:block;height:100%;background:var(--ok)}
h2.sec .up{font:13px system-ui,sans-serif;text-transform:none;letter-spacing:0}
</style>
<script>try { if (localStorage.getItem('avis-look') === 'forste') { document.getElementById('st-old').media = 'all'; document.getElementById('st-new').media = 'not all'; } } catch (e) { /* без памяти браузера */ }</script></head><body><div class="wrap">
<header id="top" class="mast"><span class="back"><a href="/ru/">← на сайт</a> · <a href="/norsk/">учебник норвежского</a></span>
<h1>Morgenavis</h1>
<div class="meta"><span>Riga</span><span id="date"></span><span id="nr"></span></div><p class="motto">Nyheter, historier og sladder på enkel norsk — hver morgen</p><div class="rule2"></div></header>
<div class="bar"><span class="lv" id="lv">${LEVELS.map(l => `<button type="button" data-l="${l}">${LNAME[l]}</button>`).join('')}</span>
<select id="day" aria-label="День"></select><button class="btn" id="again" type="button" title="Написать выпуск заново">↻ заново</button>
<span class="look" id="look" title="Дизайн"><button type="button" data-look="">📰 Газета</button><button type="button" data-look="forste">📄 Первый</button></span><span class="paper" id="paper" title="Бумага"><button type="button" data-p="" style="background:#f5f7fd" aria-label="Голубая бумага"></button><button type="button" data-p="krem" style="background:#f1ece0" aria-label="Кремовая бумага"></button><button type="button" data-p="natt" style="background:#16131f" aria-label="Ночная газета"></button></span></div>
<p class="hint" id="hint">Нажми на любое слово — перевод и «+ в словарь». Прочитала — «✓ Прочитано», статья свернётся.</p>
<main id="main"><div class="load"><b>🐧</b>Пелле несёт газету…</div></main>
</div><div id="tip" hidden></div>
<script>
(() => {
  const $ = s => document.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const MAG = ${JSON.stringify(MAGPIE)};
  const SEC = ${JSON.stringify(SECTIONS)}, LN = ${JSON.stringify(LNAME)};
  let level = null, day = null, data = null;
  try { level = localStorage.getItem('avis-level'); } catch (e) {}
  const added = new Set(JSON.parse((() => { try { return localStorage.getItem('avis-added') || '[]'; } catch (e) { return '[]'; } })()));
  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('nb-NO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  // каждое слово — по нажатию (перевод и «+ в словарь»); [[слово]] из глоссария — выделено
  const L = 'A-Za-zÆØÅæøåÉéÈèÔôÜü', WRE = new RegExp('([' + L + ']+(?:[\\u2019\\'-][' + L + ']+)*)', 'g');
  const wrap = t => esc(t).replace(WRE, '<span class="w">$1</span>');
  function marks(t) {
    return t.split(/\\n\\n+/).map(p => '<p>' + p.split(/(\\[\\[.+?\\]\\])/).map((x, i) => i % 2 ? '<mark class="w">' + esc(x.slice(2, -2)) + '</mark>' : wrap(x)).join('') + '</p>').join('');
  }
  const base = w => w.toLowerCase().replace(/^(en|ei|et|å) /, '');
  let GL = {};
  function gloss(w) { // перевод из глоссария выпуска (с окончаниями: -en, -et, -a, -ene, -er, -te…)
    const k = w.toLowerCase();
    if (GL[k]) return GL[k];
    const forms = [k.replace(/(ene|ane|ne)$/, ''), k.replace(/(en|et|a|er|e|r|t|s)$/, ''), k.replace(/(te|de|dde|tte)$/, ''), k.replace(/ene$/, 'e'), k.replace(/a$/, 'e')];
    for (const f of forms) if (f.length > 2 && GL[f]) return GL[f];
    for (const [g, v] of Object.entries(GL)) if (g.length > 3 && !g.includes(' ') && k.startsWith(g.slice(0, Math.max(4, g.length - 2)))) return v;
    return null;
  }
  const TRC = (() => { try { return { ...JSON.parse(localStorage.getItem('norsk-tr') || '{}'), ...JSON.parse(localStorage.getItem('avis-tr') || '{}') }; } catch (e) { return {}; } })();
  async function trWord(w, ex) { // глоссарий выпуска → кэш переводов (общий с учебником) → сервер (Gemini по смыслу предложения, запасной — MyMemory)
    const g = gloss(w); if (g) return g;
    const k = w.toLowerCase(); if (TRC[k]) return { no: k, ru: TRC[k], note: 'машинный перевод' };
    try {
      const j = await (await fetch('/api/avis/tr', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ w, ex: ex || '' }) })).json();
      if (j && j.ok && j.ru) { TRC[k] = j.ru; try { const c = JSON.parse(localStorage.getItem('avis-tr') || '{}'); c[k] = j.ru; localStorage.setItem('avis-tr', JSON.stringify(c)); } catch (e) {} return { no: w.includes(' ') ? w : (j.no || k), ru: j.ru, note: 'перевод по смыслу' }; }
    } catch (e) {}
    return { no: k, ru: '', note: 'перевод не нашёлся — впиши свой' };
  }
  // «🇷🇺 Перевод»: под каждым абзацем — русский мелко (заголовок, 📌, абзацы, вопрос)
  async function toggleRu(btn, i) {
    const art = btn.closest('article'), x = data.items[i];
    if (art.classList.toggle('ruon')) {
      btn.textContent = '🇷🇺 Скрыть перевод';
      if (art.querySelector('.rp')) return;
      const t = [x.title, ...(x.kort ? [x.kort] : []), ...x.text.replace(/\\[\\[(.+?)\\]\\]/g, '$1').split(/\\n\\n+/), ...(x.q ? [x.q] : [])];
      const els = [...art.querySelectorAll('.body > h3.tx, .body > .kort, .body > div.tx > p, .body > .q')];
      btn.disabled = true; const was = btn.textContent; btn.textContent = '🇷🇺 перевожу…';
      const j = await fetch('/api/avis/ru', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ t }) }).then(r => r.json()).catch(() => null);
      btn.disabled = false; btn.textContent = was;
      if (!j || !j.ok || j.ru.length !== els.length) { art.classList.remove('ruon'); btn.textContent = '🇷🇺 Перевод (не вышло — ещё раз)'; return; }
      els.forEach((el, n) => el.insertAdjacentHTML('afterend', '<p class="rp">' + esc(j.ru[n]) + '</p>'));
    } else btn.textContent = '🇷🇺 Перевод';
  }
  function render() {
    const d = data; GL = {}; for (const w of [...(d.dagens || []), ...d.items.flatMap(x => x.words)]) { GL[w.no.toLowerCase()] = w; GL[base(w.no)] = w; }
    $('#date').textContent = fmt(d.day); { const t = new Date(d.day + 'T12:00:00Z'); $('#nr').textContent = 'Nivå ' + (LN[d.level] || d.level) + ' · Nr. ' + Math.floor((t - Date.UTC(t.getUTCFullYear(), 0, 0)) / 86400000); }
    const firsts = [...new Set(d.items.map(x => x.sec))].map(k => [k, d.items.findIndex(x => x.sec === k)]);
    let html = '<div class="front"><div>' + (d.hilsen ? '<p class="hilsen tx">' + wrap(d.hilsen) + '</p>' : '')
      + '<nav class="idag"><h3>I dag i avisen</h3><ol>' + firsts.map(([k, i]) => '<li data-sec="' + k + '"><a href="#s-' + k + '"><small>' + esc(SEC[k] || k) + '</small><b>' + esc(d.items[i].title) + '</b></a></li>').join('') + '</ol></nav></div>';
    if (d.dagens && d.dagens.length) html += '<div class="box dagens"><h3>Dagens ord</h3><ul>' + d.dagens.map(w => '<li><b>' + esc(w.no) + '</b> — ' + esc(w.ru) + ' ' + addBtn(w.no, w.ru, w.ex) + '<br><i class="tx">' + wrap(w.ex) + '</i></li>').join('') + '</ul></div>';
    html += '</div>';
    const secs = [...new Set(d.items.map(x => x.sec))]; if (d.insp && d.insp.length) secs.push('insp');
    READ = new Set(d.read || []);
    html += '<nav class="toc" aria-label="Разделы">' + secs.map(k => '<a href="#s-' + k + '" data-sec="' + k + '">' + esc(SEC[k] || k) + '</a>').join('') + '</nav><div class="prog" id="prog"></div>';
    let sec = '';
    d.items.forEach((x, i) => {
      if (x.sec !== sec) { if (sec) html += '</div></section>'; sec = x.sec; const cnt = d.items.filter((y, j) => y.sec === sec && j > 0).length; html += '<section class="blk" id="s-' + sec + '"><h2 class="sec">' + esc(SEC[sec] || sec) + '<a class="up" href="#top" aria-label="Наверх">↑ til toppen</a></h2><div class="cols" data-n="' + Math.min(3, cnt) + '">'; }
      const plain = x.text.replace(/\\[\\[(.+?)\\]\\]/g, '$1');
      if (x.sec === 'sladder') html += '<div class="gossip"><span class="sissel" aria-hidden="true">' + MAG + '</span><div class="bubble"><b class="who">Sissel</b>';
      const done = READ.has(keyOf(x));
      html += '<article data-i="' + i + '" data-sec="' + x.sec + '" class="' + (i === 0 ? 'lead wide' : d.items.filter((y, j) => y.sec === x.sec && j > 0).length === 1 ? 'wide' : '') + (done ? ' done' : '') + '"><button class="rhead" type="button" data-open="' + i + '">✓ ' + esc(x.title) + '<small>развернуть</small></button><div class="body">' + (x.img ? '<img class="pic" src="' + esc(x.img) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '<h3 class="tx">' + wrap(x.title) + '</h3>' + (x.kort ? '<p class="kort tx">📌 ' + wrap(x.kort) + '</p>' : '') + '<div class="tx">' + marks(x.text) + '</div>'
        + (x.words.length ? '<ul class="words">' + x.words.map(w => '<li><span><b>' + esc(w.no) + '</b> — ' + esc(w.ru) + '</span>' + addBtn(w.no, w.ru, (plain.split(/(?<=[.!?])\\s+/).find(s => s.toLowerCase().includes(w.no.toLowerCase().replace(/^(en|ei|et|å) /, '').slice(0, 4))) || '')) + '</li>').join('') + '</ul>' : '')
        + (x.q ? '<p class="q tx">❓ ' + wrap(x.q) + '</p>' : '')
        + '<div class="tools"><button class="btn rd" type="button" data-read="' + i + '">' + (done ? '↩ Не прочитано' : '✓ Прочитано') + '</button><button class="btn" type="button" data-say="' + i + '">🔊 Les høyt</button><button class="btn" type="button" data-ru="' + i + '">🇷🇺 Перевод</button>' + (x.link ? '<a href="' + esc(x.link) + '" target="_blank" rel="noopener">kilde: ' + esc(x.src) + '</a>' : '') + (x.photo ? '<a href="' + esc(x.photo) + '" target="_blank" rel="noopener">foto: Wikimedia Commons</a>' : '') + '</div>'
        + '<details><summary>Проверить себя по-русски</summary><p>' + esc(x.ru) + '</p></details></div></article>' + (x.sec === 'sladder' ? '</div></div>' : '');
    });
    if (sec) html += '</div></section>';
    if (d.insp && d.insp.length) html += '<section class="blk" id="s-insp"><h2 class="sec">' + esc(SEC.insp) + '<a class="up" href="#top" aria-label="Наверх">↑ til toppen</a></h2><p class="hint">Подборка по сезону: нажми — откроется Pinterest с этой темой.</p><div class="insp">'
      + d.insp.map(x => '<a class="ins" href="https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(x.q) + '" target="_blank" rel="noopener"><span class="pal">' + x.colors.map(c => '<i style="background:' + c + '"></i>').join('') + '</span><b>' + esc(x.no) + '</b><small>' + esc(x.ru) + '</small><small class="pq">📌 ' + esc(x.q) + '</small></a>').join('') + '</div></section>';
    const n = d.items.reduce((s, x) => s + x.text.split(/\\s+/).length, 0);
    html += '<p class="foot">≈ ' + n + ' ord · ' + Math.max(1, Math.round(n / 110)) + ' min lesing · Utgitt av Pelle 🐧 og Sissel · Godt jobba!</p>';
    $('#main').innerHTML = html;
    progress();
  }
  // ---------- «✓ Прочитано»: статья сворачивается, отметка — на сервере (на всех устройствах и уровнях) ----------
  let READ = new Set();
  const keyOf = x => x.link || x.sec;
  function progress() {
    const all = data.items.length, n = data.items.filter(x => READ.has(keyOf(x))).length, el = $('#prog');
    if (!el) return;
    el.innerHTML = n ? ('<span>Прочитано ' + n + ' из ' + all + '</span>' + (n < all ? '<a href="#" id="next">→ к непрочитанному</a>' : '<b>Alt lest! Godt jobba! 🎉</b>') + '<span class="pbar"><i style="width:' + Math.round(100 * n / all) + '%"></i></span>') : '';
    document.querySelectorAll('.idag li[data-sec]').forEach(li => { const its = data.items.filter(x => x.sec === li.dataset.sec); li.classList.toggle('ok', its.every(x => READ.has(keyOf(x)))); });
    document.querySelectorAll('.toc a[data-sec]').forEach(a => { const its = data.items.filter(x => x.sec === a.dataset.sec); a.classList.toggle('ok', its.length > 0 && its.every(x => READ.has(keyOf(x)))); });
  }
  function setRead(i, on) {
    const x = data.items[i], k = keyOf(x), art = document.querySelector('article[data-i="' + i + '"]');
    if (on) READ.add(k); else READ.delete(k);
    data.read = [...READ];
    if (art) { const b = art.querySelector('.rd'); if (b) b.textContent = on ? '↩ Не прочитано' : '✓ Прочитано'; art.classList.toggle('done', on); art.classList.remove('open'); if (on) { const r = art.getBoundingClientRect(); if (r.top < 0) art.scrollIntoView({ block: 'start' }); } }
    progress();
    fetch('/api/avis/read', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ day: data.day, k, on }) });
  }
  const addBtn = (w, tr, ex) => added.has(w.toLowerCase()) ? '<button class="add done" type="button" disabled>✓ в словаре</button>' : '<button class="add" type="button" data-w="' + esc(w) + '" data-tr="' + esc(tr) + '" data-ex="' + esc(ex) + '" title="в словарь учебника">+ в словарь</button>';
  function setLevelUi() { document.querySelectorAll('#lv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === level))); }
  let run = 0;
  const STEP = { src: 'Пелле собирает свежие новости… (шаг 1 из 3, около минуты)', news: 'Пелле пишет выпуск… (шаг 2 из 3, около минуты)' };
  const ERR = { ai_limit: 'Gemini сейчас занят (лимит).', no_key: 'У сайта нет ключа Gemini.', no_news: 'Ленты новостей не ответили.', no_day: 'За этот день выпуска нет.' };
  const api = (path, body) => fetch(path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}).then(r => r.json()).catch(() => ({ error: 'net' }));
  const wait = msg => { $('#main').innerHTML = '<div class="load"><b>🐧</b>' + msg + '</div>'; };
  function show(j) {
    data = j; day = j.day; level = j.level; setLevelUi();
    $('#day').innerHTML = j.days.map(d => '<option value="' + d + '"' + (d === day ? ' selected' : '') + '>' + fmt(d) + '</option>').join('');
    const y = scrollY; render(); scrollTo(0, y);
    if (j.tales === 'pending') $('#main').insertAdjacentHTML('beforeend', '<p class="load" id="more"><b>🐧</b>Пелле дописывает рассказы о Норвегии и вдохновение… (шаг 3 из 3)</p>');
  }
  async function load(opts = {}) {
    const me = ++run;
    wait(opts.fresh ? 'Пелле начинает выпуск заново…' : 'Пелле несёт газету…');
    let j = await api('/api/avis?' + new URLSearchParams({ ...(day ? { day } : {}), ...(level ? { level } : {}) }));
    let first = opts.fresh;
    for (let i = 0; i < 6 && me === run; i++) {
      if (j.error) break;
      if (j.items) { show(j); if (j.tales !== 'pending' && !first) return; }
      else wait(STEP[j.pending] || 'Пелле работает…');
      j = await api('/api/avis/build', { day: j.day || day, level: j.level || level, ...(first ? { fresh: first } : {}) }); first = null;
    }
    if (me !== run) return;
    if (j.items) { show(j); return; }
    const fail = '<div class="load"><b>☕</b>' + (ERR[j.error] || 'Не получилось.') + ' <br><button class="btn" type="button" id="retry">Попробовать ещё</button></div>';
    if (data && data.items && data.day === (j.day || day) && data.level === (j.level || level)) { const m = $('#more'); if (m) m.outerHTML = fail; } else $('#main').innerHTML = fail;
    const r = $('#retry'); if (r) r.onclick = () => load();
  }
  $('#lv').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.l === level) return; level = b.dataset.l; try { localStorage.setItem('avis-level', level); } catch (x) {}
    setLevelUi(); data = null; fetch('/api/avis/level', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ level }) }); load(); });
  const paperUi = () => document.querySelectorAll('#paper button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === (document.documentElement.dataset.paper || ''))));
  paperUi();
  $('#paper').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const t = b.dataset.p;
    if (t) document.documentElement.dataset.paper = t; else delete document.documentElement.dataset.paper;
    try { localStorage.setItem('avis-paper', t || 'blå'); } catch (x) {} paperUi(); });
  // дизайн: «Газета» (по умолчанию) или «Первый» (как в первом выпуске) — две таблицы стилей, включена одна
  const lookUi = () => { const f = $('#st-old').media === 'all'; document.querySelectorAll('#look button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.look === 'forste') === f))); };
  lookUi();
  $('#look').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.look === 'forste';
    $('#st-old').media = f ? 'all' : 'not all'; $('#st-new').media = f ? 'not all' : 'all';
    try { localStorage.setItem('avis-look', f ? 'forste' : 'avis'); } catch (x) {} lookUi(); });
  $('#day').addEventListener('change', e => { day = e.target.value; data = null; load(); });
  $('#again').addEventListener('click', () => { if (confirm(day === data?.days?.[0] ? 'Собрать сегодняшний выпуск заново — со свежими новостями (около минуты)?' : 'Написать этот выпуск заново (около минуты)?')) load({ fresh: day === data?.days?.[0] ? 'news' : 'text' }); });
  const tip = $('#tip');
  const sentOf = el => { const p = el.closest('p, li, h3') || el; const t = p.textContent; return (t.split(/(?<=[.!?])\\s+/).find(x => x.includes(el.textContent.split(' ')[0])) || t).trim().slice(0, 240); };
  function place(rect) { tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, rect.left)) + 'px'; tip.style.top = (rect.bottom + 6 + tip.offsetHeight > innerHeight ? rect.top - tip.offsetHeight - 6 : rect.bottom + 6) + 'px'; }
  async function showTip(text, rect, ex) { // любое слово или фраза: перевод и «+ в словарь»
    tip.innerHTML = '<b>' + esc(text) + '</b> <small>ищу перевод…</small>'; tip.hidden = false; place(rect);
    const r = await trWord(text, ex), w = text.includes(' ') ? text : r.no, k = w.toLowerCase();
    if (tip.hidden) return;
    tip.innerHTML = '<b>' + esc(w) + '</b> — ' + esc(r.ru || '—') + (r.note ? '<br><small>' + esc(r.note) + '</small>' : '') + '<br>'
      + (added.has(k) ? '<small>✓ уже в словаре</small>' : r.ru ? '<button class="add" type="button" data-w="' + esc(w) + '" data-tr="' + esc(r.ru) + '" data-ex="' + esc(ex) + '">+ в словарь</button>'
        : '<input id="own" placeholder="свой перевод" maxlength="120" autocomplete="off"> <button class="add" type="button" data-own="1" data-w="' + esc(w) + '" data-tr="" data-ex="' + esc(ex) + '">+ в словарь</button>');
    place(rect);
  }
  async function addWord(a) {
    if (a.dataset.own) { const v = ($('#own') || {}).value || ''; if (!v.trim()) { $('#own').focus(); return; } a.dataset.tr = v.trim(); }
    a.disabled = true; const r = await fetch('/api/avis/word', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ w: a.dataset.w, tr: a.dataset.tr, ex: a.dataset.ex }) }).catch(() => null);
    if (!r || !r.ok) { a.disabled = false; return; }
    const k = a.dataset.w.toLowerCase(); added.add(k); try { localStorage.setItem('avis-added', JSON.stringify([...added].slice(-2000))); } catch (x) {}
    document.querySelectorAll('.add[data-w]').forEach(b => { if (b.dataset.w.toLowerCase() === k) { b.textContent = '✓ в словаре'; b.classList.add('done'); b.disabled = true; } });
  }
  document.addEventListener('click', e => {
    const rd = e.target.closest('[data-read]');
    if (rd) { const i = +rd.dataset.read, art = rd.closest('article'); setRead(i, !art.classList.contains('done')); return; }
    const op = e.target.closest('[data-open]');
    if (op) { op.closest('article').classList.toggle('open'); return; }
    if (e.target.id === 'next') { e.preventDefault(); const f = [...document.querySelectorAll('article:not(.done)')][0]; if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const a = e.target.closest('.add[data-w]');
    if (a) { addWord(a); return; }
    if (e.target.closest('#tip')) return;
    const sel = getSelection(); if (sel && !sel.isCollapsed && sel.toString().trim().includes(' ')) return; // выделили фразу — переводит onSel
    const w = e.target.closest('.w');
    if (w) { showTip(w.textContent, w.getBoundingClientRect(), sentOf(w)); return; }
    tip.hidden = true;
    const rb = e.target.closest('[data-ru]');
    if (rb) { toggleRu(rb, +rb.dataset.ru); return; }
    const s = e.target.closest('[data-say]');
    if (s) say(s, data.items[+s.dataset.say]);
  });
  const onSel = () => setTimeout(() => { // выделили несколько слов — перевод фразы
    const sel = getSelection(); if (!sel || sel.isCollapsed) return;
    const txt = sel.toString().trim().replace(/\\s+/g, ' ');
    if (!txt.includes(' ') || txt.length > 200 || !sel.anchorNode || !sel.anchorNode.parentElement || !sel.anchorNode.parentElement.closest('.tx') || sel.anchorNode.parentElement.closest('.rp')) return;
    showTip(txt, sel.getRangeAt(0).getBoundingClientRect(), sentOf(sel.anchorNode.parentElement));
  }, 10);
  document.addEventListener('mouseup', onSel); document.addEventListener('touchend', () => setTimeout(onSel, 300));
  addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });
  let audio = null, stop = false;
  async function say(btn, x) { // голос Gemini (как в учебнике, /api/norsk/tts — до 500 знаков за раз), без него — голос браузера
    if (audio) { stop = true; audio.pause(); audio = null; speechSynthesis.cancel(); btn.textContent = '🔊 Les høyt'; return; }
    stop = false; btn.textContent = '⏹ Stopp';
    const text = x.title + '. ' + x.text.replace(/\\[\\[(.+?)\\]\\]/g, '$1'), parts = [];
    for (const s of text.split(/(?<=[.!?])\\s+/)) { if (parts.length && (parts[parts.length - 1] + ' ' + s).length < 450) parts[parts.length - 1] += ' ' + s; else parts.push(s.slice(0, 480)); }
    for (const t of parts) {
      if (stop) break;
      const ok = await new Promise(res => { audio = new Audio('/api/norsk/tts?t=' + encodeURIComponent(t)); audio.onended = () => res(true); audio.onerror = () => res(false); audio.play().catch(() => res(false)); });
      if (!ok && !stop) { await new Promise(res => { const u = new SpeechSynthesisUtterance(t); u.lang = 'nb-NO'; u.onend = res; u.onerror = res; speechSynthesis.speak(u); }); }
    }
    audio = null; btn.textContent = '🔊 Les høyt';
  }
  load();
})();
</script><script>${UTTALE_JS}</script></body></html>`;
