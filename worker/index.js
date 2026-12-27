// Сервер сайта: отдаёт статические файлы из site/ и обслуживает /api/* для «Стены рисунков»:
// вход через Google, ник, загрузка работы дня, серии, стена, топ, модерация, GDPR (экспорт и удаление).
// Данные — Cloudflare D1 (env.DB), картинки челленджа — R2 (env.MEDIA, папка challenge/), старые ещё и в KV (env.IMAGES), пока идёт перенос. Блог — worker/blog.js (картинки блога в R2, env.MEDIA).
import { blogApi, blogPage, blogImgCheck, visitor, anonCode, claimAnon, birdName } from './blog.js';
import { courierApi } from './courier.js'; // «Art Coo-rier»: выпуск новостей искусства черновиком в блог (docs/blog.md)
import { pinTextApi } from './pins.js'; // кабинет → 📌 Пины: тексты для Pinterest по картинке (Gemini)
import { translateAll, translateTo, ABOUT } from './translate.js';
import { challengeApi, challengeCron, planDayColors, monthThemeBadges, CHALLENGE_TABLES, CHALLENGE_ALTER } from './challenge-days.js'; // план тем челленджа (docs/challenge.md «Подбор тем»)
import { CH_DEFAULTS, CH_RANGE } from './challenge-plan.js';
import '../site/assets/can-do.js'; // PPCanDo — что можно с вещью (этап 7)
const PPCanDo = globalThis.PPCanDo;
import { cardsApi, importCards, translateMissing, myCards, tradeNews, cardGiftNews, CARD_TABLES, CARD_ALTER } from './cards.js'; // коллекционные карточки (docs/cards.md)
import { authApi, googleLink, funnelStep, mailOn, sendMail, adventMail, adventAsk, AUTH_TABLES, AUTH_ALTER } from './auth.js'; // вход с паролем, письма, воронки (этап 12)
import { notesApi, noteNews, noteHistory, audWhere, NOTE_TABLES, NOTE_ALTER } from './notes.js'; // 📣 Рассылка: сообщения и файлы птичкам, «кому» (docs/bird.md «Рассылка»)
import { wlHolidayCron, wlMailApi, wlLang, WL_ALTER } from './wl-holidays.js'; // праздники Воббленда: подарки и письма (docs/wobbleland.md)
import { flockApi, featherNews, FLOCK_TABLES, FLOCK_ALTER } from './flock.js'; // «Все птички» и пёрышки (этап 13 Б+В, docs/flock.md)
import { flockNewsApi, flockEvent as flockEventDb, roomEvent, flockNewsCron, FLOCK_NEWS_TABLES, FLOCK_NEWS_ALTER } from './flock-news.js'; // новости стаи (этап 13 Г, docs/flock.md)
import { topApi, topScore, topCron, TOP_TABLES } from './top.js'; // доски топа игр (docs/games.md)
import { mailApi, mailCron, mailGamesCron, mailAsk, mailPrefs, MAIL_TABLES, MAIL_ALTER, MAIL_RULES, MAIL_RANGE, MAIL_INT } from './mail.js'; // письма по согласию: окно, отписка, рассылка из кабинета (docs/bird.md «Письма»)
import { aboutChatApi, aboutAskNews, aboutChatNews, ABOUT_CHAT_TABLES, ABOUT_CHAT_ALTER, ACHAT_RULES, ACHAT_RANGE, ACHAT_INT, ACHAT_BADGES, ACHAT_COND } from './about-chat.js'; // чат «Поболтать с Алиной и Полли» на /about-me/ (docs/site.md)
import { visitsApi, VISIT_TABLES } from './visits.js'; // гости в комнате птички: кто сейчас в гостях и их действия (worker/visits.js)
import { kitchenApi, dishOf, dishBonus, KITCHEN_TABLES, KITCHEN_RULES, KITCHEN_RANGE, KITCHEN_INT, KITCHEN_BOOL } from './kitchen.js'; // кухня: книга рецептов, блюда с эффектами (этап 89, docs/bird.md)
import { shiftApi, SHIFT_TABLES, SHIFT_ALTER, SHIFT_RULES, SHIFT_RANGE, SHIFT_INT } from './shift.js'; // «Смена с Полли» (этап 29, docs/rooms.md)
import { studyApi, studyOk, STUDY_TABLES } from './study.js'; // личный учебник /study/ для Mr.Pepe и Алины (docs/site.md «Учебник»)
import { englishApi, englishOk, ENGLISH_TABLES } from './english.js'; // личный учебник английского /english/ (docs/site.md «Учебник английского»)
import { norskApi, norskOk, NORSK_TABLES } from './norsk.js'; // личный учебник норвежского /norsk/ (docs/site.md «Учебник норвежского»)
import { avisApi, avisCron, AVIS_TABLES, AVIS_RULES, AVIS_RANGE, AVIS_INT, AVIS_CRON, LOCKED, avisA, trTextSrv, quick as avisQuick } from './avis.js'; // «Morgenavis» — утренняя газета на норвежском для Алины /norsk/avis/ (docs/site.md «Morgenavis»)
import { nederlandsApi, nederlandsOk, NEDERLANDS_TABLES } from './nederlands.js'; // личный учебник нидерландского /nederlands/ (docs/site.md «Учебник нидерландского»)
import { postcardsApi, postcardCron, postcardNews, POSTCARD_TABLES, POSTCARD_RULES, POSTCARD_RANGE, POSTCARD_INT } from './postcards.js'; // 💌 открытки /postcards/ (docs/postcards.md)
import { mixingApi, MIXING_TABLES } from './mixing.js'; // «Смешивание цветов»: мои краски в профиле (docs/palettes.md)
import { pathApi, PATH_TABLES } from './path.js'; // «Путь Полли» — закрытая вики Алины /polly-path/ (docs/path.md)
import { notebookApi, NOTEBOOK_TABLES } from './notebook.js'; // 📒 блокнот в учебниках (docs/site.md «Блокнот в учебниках»)
import { artpillApi, artpillDrop, artpillExport, ARTPILL_TABLES } from './artpill.js'; // «Art-Pill by Polly»: скетчбуки ИИ и отзывы (docs/artpill.md)
import { schoolApi, schoolNews, schoolCron, SCHOOL_TABLES, SCHOOL_ALTER, SCHOOL_RULES, SCHOOL_RANGE, SCHOOL_INT, inkOn, INK_YEAR } from './school.js'; // «Школа Полли»: сдача работ и проверка (docs/challenge.md)
import { trainApi, TRAIN_TABLES, TRAIN_ALTER, TRAIN_RULES, TRAIN_RANGE, TRAIN_INT, TRAIN_BADGES, TRAIN_COND, TRAIN_ITEMS } from './train.js'; // «Поезд Полли» (docs/games.md)
import { pancakesApi, PAN_TABLES, PAN_ALTER, PAN_RULES, PAN_RANGE, PAN_INT, PAN_BADGES, PAN_COND } from './pancakes.js'; // «Блинная Полли» (docs/games.md)
import { brewApi, BREW_TABLES, BREW_RULES, BREW_RANGE, BREW_INT } from './brew.js'; // кабинет зельевара — главная игра птички (docs/brew.md)
import { gardenApi, gardenDrop, gardenNews, GARDEN_TABLES, GARDEN_ALTER, GARDEN_RULES, GARDEN_RANGE, GARDEN_INT, GARDEN_BOOL, GARDEN_SEASONS } from './garden.js'; // огород птички (этап 22, docs/bird.md «Огород»)
import { pauseGate, pauseApi } from './pause.js'; // ⏸ пауза сайта: «Ведутся работы» для всех, кроме админа (docs/admin.md)
import { runesApi } from './runes.js'; // 🔮 Руны в кабинете — только админ (docs/admin.md «Руны»)
import { tarotApi } from './tarot.js'; // 🃏 Таро в кабинете — только админ (docs/admin.md «Таро»)
import { weekApi, outClick, WEEK_TABLES } from './week.js';
import { tableApi, readHit, stayHit, ANALYTICS_TABLES, ANALYTICS_ALTER } from './analytics.js';
import { dashApi, DASH_SECS } from './dash.js'; // кабинет → «📊 Аналитика»: 4 вкладки (docs/admin.md) // кабинет → «📊 Аналитика» одной таблицей + чтение статей (docs/admin.md) // кабинет → «🗓 Неделя» и переходы на Amazon (docs/admin.md)
import { ideasApi } from './ideas.js';
import { buildTrends } from './trends.js'; // ✍️ темы для Substack — в Telegram-бот
import { tgApi, tgCron } from './telegram.js'; // 🕊 личный Telegram-бот Алины (docs/admin.md «Telegram-бот»)
import { langGate, langAdminApi, LANG_TABLES } from './langs.js'; // закрытые языки: кабинет → «🐦 Все птицы» (docs/admin.md)
import { KIT_ALTER, KIT_FORM, kitFormOf, kitSync } from './kit.js'; // «Новости от Полли» → Kit (почтовый ящик на главной, docs/growth.md «Письма»)
import { guidesApi, guidesList, guideOut, GUIDES_ALTER } from './guides.js'; // кабинет → «🎬 Видео и гайды», /api/v2/guides (docs/admin.md) // кабинет → «💡 Темы для блога» (docs/admin.md)
import { titosApi, titosState, importTitos, rewardNews, TITOS_TABLES, TITOS_RULES, TITOS_RANGE, TITOS_INT, TITOS_ALTER } from './titos.js'; // детектив Титос (docs/titos.md) // общий перевод (кнопка «🌐 Перевести» в кабинете, карточки, «Нарисуй мне»)

// sha256 от e-mail администратора (сам адрес в коде не храним)
const ADMIN_HASHES = ['80ac2786b60d61a30d6691a3d40de5d784cdefc580717add788821a7bf900118'];
const SESSION_DAYS = 180;
const MAX_FULL = 2_500_000, MAX_THUMB = 400_000;
const GOLD_PICKS = 15; // 3 звезды «Выбора Полли» (каждые 5 раз — звезда) = золотой ник
const INACTIVE_DAYS = 90; // 3 месяца без загрузок и без входа — картинки можно удалить (уровень и бейджи остаются), но только при заполненном хранилище

async function tagColors(env) { // цвета тегов птичек в кабинете
  try { return JSON.parse((await env.DB.prepare("SELECT value FROM meta WHERE key = 'atag_colors'").first())?.value || '{}') || {}; } catch (e) { return {}; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    if (/^\/(ru\/|lv\/)?poll\/?$/.test(p)) return Response.redirect(url.origin + '/', 301); // опрос убран 29.11.2026 (docs/retired.md) — старые ссылки /poll/ ведут на главную
    if (p.startsWith('/members/')) return membersFile(req, env, url); // файлы «для своих» (раскраски vip): только вошедшим
    if (!p.startsWith('/api/')) { // страницы: при сбое — своя страница «500 · что-то сломалось» вместо голой ошибки Cloudflare
      try {
        const run = () => langGate(req, env, url, { currentUser, isAdmin, errorPage }, () => pageFetch(req, env, url, p));
        return (await pauseGate(req, env, url, { currentUser, isAdmin, errorPage }, run)) || await run();
      } catch (e) { console.error(e); await healthErr(env, 'страница ' + p, e); return errorPage(env, url, 500); }
    }
    if (!env.DB || !env.IMAGES || !env.GOOGLE_CLIENT_ID) return json({ ready: false }, 503);
    try {
      await ensureSchema(env);
      await loadRules(env); await loadDayColors(env);
      if (p === '/api/tg/hook' || p === '/api/admin/tg') return await tgApi(req, env, url, tgHelpers(env));
      if (p === '/api/admin/pin-text') return await pinTextApi(req, env, helpers(env));
      if (p === '/api/blog/admin/courier') return await courierApi(req, env, { ...helpers(env), healthErr: (w, e) => healthErr(env, w, e) });
      if (p.startsWith('/api/blog/')) return await blogApi(req, env, url, helpers(env));
      return await route(req, env, url);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.code }, e.status);
      console.error(e); await healthErr(env, req.method + ' ' + p, e);
      return json({ error: 'server' }, 500);
    }
  },
  // раз в час (cron в wrangler.jsonc): переносим порцию старых картинок из KV в R2 и, если хранилище почти полное, чистим картинки давно пропавших
  async scheduled(event, env, ctx) {
    if (!env.DB || !env.IMAGES) return;
    await ensureSchema(env);
    await loadRules(env); await loadDayColors(env);
    if (event.cron === AVIS_CRON) { ctx.waitUntil(tgCron(env, tgHelpers(env)).catch(e => healthErr(env, 'telegram', e))); ctx.waitUntil(avisCron(env, RULES).catch(e => healthErr(env, 'avis', e))); return; } // отдельный запуск: свой лимит запросов
    await setMeta(env, 'cron_at', String(Date.now())).catch(() => {}); // для «🤖 Автопилота» в кабинете: расписание живо
    ctx.waitUntil((async () => {
      if (!(await getMeta(env, 'buttons_backfill'))) await backfillButtons(env).catch(e => healthErr(env, 'backfill', e)); // разовое начисление пуговок за прошлое
      await autoPrice(env).catch(e => healthErr(env, 'price', e)); // раз в сутки: уровень цен под заработки птичек
      await autoRestock(env).catch(e => healthErr(env, 'restock', e)); // раз в сутки (по Риге) пополнить магазин
      await stockNew(env, new Request('https://pigeonpolly.com/')).catch(e => healthErr(env, 'stockNew', e)); // новые вещи каталога — сразу в продажу
      await seedLegends(env, 'pan_leg_v1', ['furn|pancaketower', 'furn|magicpan', 'hat|pancakecrown', 'item|goldspatula']).catch(e => healthErr(env, 'legends', e)); // ★ блинной темы — разово в продажу
      await seedLegends(env, 'train_leg_v1', ['furn|steamtrain', 'hat|goldcap']).catch(e => healthErr(env, 'legends', e)); // ★ темы «🚆 Поезд» — разово в продажу
      await seedLegends(env, 'train_items_v1', TRAIN_ITEMS, STOCK.norm).catch(e => healthErr(env, 'train items', e)); // вещи темы «🚆 Поезд» (worker/train.js)
      await seedLegends(env, 'garden_leg_v1', ['garden|goldcan', 'garden|orangery']).catch(e => healthErr(env, 'legends', e)); // ★ вещи для огорода (этап 23)
      await seedLegends(env, 'garden_items_v1', ['garden|?', ...['wcan', 'scarecrow', 'greenhouse', 'barrow', 'gnome', 'birdbath', 'beehive', 'lamp', 'sign', 'bench', 'pinwheel', 'flamingo', 'pond'].map(v => 'garden|' + v)], STOCK.norm).catch(e => healthErr(env, 'garden items', e)); // вещи для огорода — сразу в продажу, не ждать пополнения
      await mediaBackup(env).catch(e => healthErr(env, 'media backup', e)); // новые картинки блога, галерей и карточек — копией во второе хранилище
      await blogImgCheck(env, 5).catch(e => healthErr(env, 'blog img', e)); // картинки статей со ссылками на Google Docs — копируем на сайт, пока ссылки живы
      await reqBackfill(env).catch(e => healthErr(env, 'req tr', e)); // «Нарисуй мне»: переводы тем на все языки сайта
      await importCards(env, new URL('https://www.pigeonpolly.com/')).catch(e => healthErr(env, 'cards', e)); // новые коллекции карточек из репозитория (один раз)
      await translateMissing(env, 5).catch(e => healthErr(env, 'cards tr', e)); // карточки без перевода (Gemini не успел при импорте) — по 5 в час
      await importTitos(env, new URL('https://www.pigeonpolly.com/')).catch(e => healthErr(env, 'titos', e)); // дела Титоса: новый titos-cases.json — в D1 и перевести (один раз на хэш)
      await challengeCron(env, RULES).catch(e => healthErr(env, 'challenge plan', e)); // темы челленджа: с 20-го — план следующего месяца
      await adventMail(env, authHelpers(env)).catch(e => healthErr(env, 'advent mail', e)); // 1 декабря: письмо «адвент открылся» тем, кто отметил галочку
      await wlHolidayCron(env, wlHelpers(env)).catch(e => healthErr(env, 'wl holiday', e)); // праздник Воббленда: подарок всем птичкам и письмо-поздравление
      await mailCron(env, authHelpers(env)).catch(e => healthErr(env, 'mail', e)); // письма из кабинета — порциями до лимита в сутки
      await postcardCron(env, mailHelpers(env)).catch(e => healthErr(env, 'postcards', e)); // открытки, которым не хватило суточного лимита писем
      await mailGamesCron(env, mailHelpers(env)).catch(e => healthErr(env, 'mail games', e)); // уведомления из игр: серия, огород, Титос (worker/mail.js)
      await flockNewsCron(env).catch(e => healthErr(env, 'flock news', e)); // новости стаи — 30 дней
      await schoolCron(env, now(), id => imgDrop(env, id)).catch(e => healthErr(env, 'school', e)); // «Школа Полли»: фото работ — год после диплома
      await autoNicks(env).catch(e => healthErr(env, 'auto nick', e)); // птички без ника — случайный ник
      await migrateToR2(env); await cleanupInactive(env);
      await env.DB.prepare('DELETE FROM game_runs WHERE started < ?').bind(Date.now() - 2 * 86400000).run().catch(() => {}); // старые забеги игр (started — в мс)
      await topCron(env).catch(() => {}); // доски топа: недели старше 8
      await env.DB.prepare('DELETE FROM pan_runs WHERE started < ?').bind(Date.now() - 2 * 86400000).run().catch(() => {});
      await env.DB.prepare('DELETE FROM maze_runs WHERE started < ?').bind(Date.now() - 2 * 86400000).run().catch(() => {});
      await env.DB.prepare('DELETE FROM visits WHERE ts < ?').bind(now() - 400 * 86400).run().catch(() => {}); // статистику храним ~13 месяцев
      await env.DB.prepare('DELETE FROM reads WHERE ts < ?').bind(now() - 400 * 86400).run().catch(() => {}); // чтение статей — так же
      await env.DB.prepare('DELETE FROM stays WHERE ts < ?').bind(now() - 400 * 86400).run().catch(() => {}); // время на страницах — так же
      await env.DB.prepare('DELETE FROM funnel WHERE day < ?').bind(new Date(Date.now() - 400 * 86400000).toISOString().slice(0, 10)).run().catch(() => {}); // воронки — так же
      await healthMail(env).catch(e => console.error('health mail', e)); // 🩺 письмо админу о сбоях: новые ошибки — раз в день; по понедельникам ещё картинки блога и автокопия
    })());
  },
};

// ---------- правки блоков сайта (режим «✏️ Править страницу» для админа) ----------
// страница берётся из статики, а блоки с правками (data-ppb) подменяются на лету; ?raw=1 — оригинал без правок (для редактора)
let blocksCache = { at: 0, rows: null };
async function siteBlocks(env) {
  if (blocksCache.rows && Date.now() - blocksCache.at < 20000) return blocksCache.rows;
  await ensureSchema(env);
  const rows = (await env.DB.prepare('SELECT id, lang, html, hidden, updated_at FROM site_blocks').all()).results;
  blocksCache = { at: Date.now(), rows };
  return rows;
}
let hiddenArtCache = { at: 0, rows: null };
async function hiddenArt(env) {
  if (hiddenArtCache.rows && Date.now() - hiddenArtCache.at < 20000) return hiddenArtCache.rows;
  const rows = (await env.DB.prepare('SELECT src, created_at FROM art_hidden').all()).results;
  hiddenArtCache = { at: Date.now(), rows };
  return rows;
}
// Скетчбук /sketchbook/ (docs/site.md): темы из content/sketchbook.json + правки Алины с сайта в meta sketchbook —
// { order: [id], hidden: [id], ongoing: [id] (пометка «ongoing» на обложке), names: { id: { t: [en, ru, lv], n: [en, ru, lv] } }, custom: [{ id: 's-…', color }], at }
let sketchCache = { at: 0, cfg: null };
const SK_ID = /^[a-z0-9-]{1,24}$/, SK_CUSTOM = /^s-[a-z0-9]{3,16}$/;
function cleanSketch(b) {
  const ids = a => (Array.isArray(a) ? a : []).map(String).filter(x => SK_ID.test(x)).slice(0, 60);
  const tri = (a, n) => [0, 1, 2].map(i => String((Array.isArray(a) && a[i]) || '').trim().slice(0, n));
  const names = {};
  for (const [id, v] of Object.entries((b && typeof b.names === 'object' && b.names) || {}).slice(0, 60))
    if (SK_ID.test(id) && v && typeof v === 'object') names[id] = { t: tri(v.t, 60), n: tri(v.n, 200) };
  const custom = (Array.isArray(b && b.custom) ? b.custom : []).filter(c => c && SK_CUSTOM.test(String(c.id))).slice(0, 40)
    .map(c => ({ id: String(c.id), color: /^#[0-9a-f]{6}$/i.test(c.color || '') ? c.color : '#8A2638' }));
  return { order: ids(b && b.order), hidden: ids(b && b.hidden), ongoing: ids(b && b.ongoing), names, custom };
}
async function sketchCfg(env) {
  if (sketchCache.cfg && Date.now() - sketchCache.at < 20000) return sketchCache.cfg;
  let cfg = null; try { cfg = JSON.parse(await getMeta(env, 'sketchbook') || 'null'); } catch (e) { cfg = null; }
  cfg = cfg ? { ...cleanSketch(cfg), at: Number(cfg.at) || 0 } : { order: [], hidden: [], ongoing: [], names: {}, custom: [], at: 0 };
  // обложка и число картин у новых разделов — из картин, добавленных с сайта
  cfg.art = {};
  if (cfg.custom.length) for (const r of (await env.DB.prepare("SELECT gallery, key FROM art_added WHERE hidden = 0 AND palette = 0 AND gallery LIKE 's-%' ORDER BY id DESC").all()).results)
    (cfg.art[r.gallery] = cfg.art[r.gallery] || []).push(r.key);
  sketchCache = { at: Date.now(), cfg };
  return cfg;
}
const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function sketchRewrite(rw, cfg, lang) {
  const li = { en: 0, ru: 1, lv: 2 }[lang] || 0, hid = new Set(cfg.hidden), ord = new Map(cfg.order.map((id, i) => [id, i]));
  const nm = (id, k) => { const v = cfg.names[id] && cfg.names[id][k]; return v ? (v[li] || v[0]) : ''; };
  rw.on('[data-sec]', { element(el) {
    const id = el.getAttribute('data-sec');
    if (hid.has(id)) return el.remove();
    if (ord.has(id)) el.setAttribute('style', (el.getAttribute('style') || '') + ';order:' + ord.get(id));
  } });
  rw.on('[data-sec-t]', { element(el) { const t = nm(el.getAttribute('data-sec-t'), 't'); if (t) el.setInnerContent(t); } });
  rw.on('[data-sec-n]', { element(el) { const t = nm(el.getAttribute('data-sec-n'), 'n'); if (t) el.setInnerContent(t); } });
  const ong = new Set(cfg.ongoing || []);
  if (ong.size) rw.on('.sk-tab', { element(el) { if (ong.has(el.getAttribute('data-sec'))) { el.setAttribute('data-ongoing', '1'); el.append('<i class="sk-ong">ongoing</i>', { html: true }); } } });
  const cs = cfg.custom.filter(c => !hid.has(c.id));
  if (!cs.length) return;
  const st = c => `--c:${c.color};order:${ord.has(c.id) ? ord.get(c.id) : 999}`;
  rw.on('.sk-tabs.sk-themes', { element(el) { for (const c of cs) {
    const art = cfg.art[c.id] || [], t = escH(nm(c.id, 't') || '…');
    el.append(`<button type="button" class="sk-tab" role="tab" id="skt-${c.id}" data-sec="${c.id}" aria-controls="sk-${c.id}" aria-selected="false" style="${st(c)}"><span class="sk-cov">${art.length ? `<img src="/media/art/${art[art.length - 1]}-800.jpg" alt="" loading="lazy">` : ''}<i class="sk-n">${art.length}</i></span><b data-sec-t="${c.id}">${t}</b></button>`, { html: true });
  } } });
  rw.on('.sk-panels', { element(el) { for (const c of cs) {
    el.append(`<div class="sk-p" id="sk-${c.id}" role="tabpanel" aria-labelledby="skt-${c.id}" data-sec="${c.id}" style="${st(c)}" hidden><div class="sk-ph"><h3 data-sec-t="${c.id}">${escH(nm(c.id, 't') || '…')}</h3><p data-sec-n="${c.id}">${escH(nm(c.id, 'n'))}</p></div><div class="gallery sk-g" data-gallery="${c.id}"></div></div>`, { html: true });
  } } });
}
// страницы сайта (не /api/): блог, учебники, остальное — из site/ через sitePage
async function pageFetch(req, env, url, p) {
  if (/^\/(?:(?:ru|lv)\/)?blog\//.test(p) || p.startsWith('/media/') || p === '/sitemap-blog.xml') {
    if (!env.DB) return env.ASSETS.fetch(req);
    try { await ensureSchema(env); return await blogPage(req, env, url, helpers(env)); }
    catch (e) { console.error(e); return env.ASSETS.fetch(req); } // если база недоступна — статическая заглушка
  }
  if (p === '/study' || p === '/study/') { // личный учебник: страница из worker, не из site/ (worker/study.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return studyApi(req, env, url, studyHelpers(env));
  }
  if (p === '/english' || p === '/english/') { // учебник английского: страница из worker, не из site/ (worker/english.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return englishApi(req, env, url, studyHelpers(env));
  }
  if (p === '/polly-path' || p === '/polly-path/') { // «Путь Полли» — закрытая вики Алины: страница из worker, только админу (worker/path.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return pathApi(req, env, url, studyHelpers(env));
  }
  if (p === '/norsk/avis' || p === '/norsk/avis/') { // «Morgenavis»: страница только для Алины (worker/avis.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return avisApi(req, env, url, studyHelpers(env));
  }
  if (p === '/norsk' || p === '/norsk/' || p === '/norsk/post' || p === '/norsk/post/') { // учебник норвежского: страница из worker (worker/norsk.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return norskApi(req, env, url, studyHelpers(env));
  }
  if (p === '/nederlands' || p === '/nederlands/') { // учебник нидерландского: страница из worker (worker/nederlands.js)
    if (!env.DB) return errorPage(env, url, 503);
    await ensureSchema(env);
    return nederlandsApi(req, env, url, studyHelpers(env));
  }
  // страница видео /learn/v/<id>/ (и /ru/, /lv/): одна готовая страница site/learn/watch/, видео по адресу рисует v2.js (docs/site.md)
  const wv = p.match(/^(\/(?:ru|lv))?\/learn\/v\/[\w-]{1,40}\/?$/);
  if (wv) {
    const u2 = new URL((wv[1] || '') + '/learn/watch/', url);
    return await sitePage(new Request(u2, req), env, u2);
  }
  // /norway/workshop/ — личная «Мастерская» Room 811 (пустая комната для черновиков): открыта только Алине (как /norsk/avis)
  if (/^\/(?:ru\/|lv\/)?norway\/workshop(?:\/index\.html)?\/?$/.test(p)) {
    const u = env.DB ? await currentUser(req, env).catch(() => null) : null;
    if (!(u && await isAdmin(u, env).catch(() => false))) {
      return new Response(LOCKED, { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow' } });
    }
  }
  // /norsk-lv/ — курс «Norsk A1 latviski» (norsk-lv-a1/, docs/norsk-lv-a1.md): открыт Алине и птичкам из NORSK_LV_NICKS
  if (/^\/(?:ru\/|lv\/)?norsk-lv(?:\/index\.html)?\/?$/.test(p)) {
    const u = env.DB ? await currentUser(req, env).catch(() => null) : null;
    if (!(u && await norskLvOk(u, env))) {
      return new Response(LOCKED, { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow' } });
    }
  }
  return await sitePage(req, env, url);
}
// курс «Norsk A1 latviski» (/norsk-lv/): кроме Алины — эти птички (ник, без @; Алина: «доступно для птички profesor», 06.12.2026)
const NORSK_LV_NICKS = ['profesor'];
async function norskLvOk(u, env) {
  if (!u || u.banned) return false;
  if (u.nick && NORSK_LV_NICKS.includes(String(u.nick).toLowerCase())) return true;
  return isAdmin(u, env).catch(() => false);
}
// страница ошибки на языке адреса: site/(ru|lv/)404.html, 500.html, 503.html (build.py, src/pages/404.html и др.)
export async function errorPage(env, url, code) {
  const lang = (url.pathname.match(/^\/(ru|lv)\//) || [])[1], base = url.origin + (lang ? '/' + lang : '') + '/' + code;
  let text = '';
  for (const u of [base, base + '.html']) {
    try { const r = await env.ASSETS.fetch(new Request(u)); if (r.ok) { text = await r.text(); break; } } catch (e) { /* нет файла */ }
  }
  const h = { 'content-type': text ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8', 'cache-control': 'no-store' };
  const status = Number(code) || 503; // 'pause' — ⏸ пауза сайта, тоже 503
  if (status === 503) h['retry-after'] = code === 'pause' ? '1800' : '120';
  return new Response(text || (code === 404 ? 'Not found' : code === 503 ? 'Short break — try again in a few minutes' : 'Something broke — try again in a minute'), { status, headers: h });
}

async function sitePage(req, env, url) {
  if (req.method !== 'GET' || !env.DB || url.searchParams.has('raw')) return env.ASSETS.fetch(req);
  let rows, hid = [];
  try { rows = await siteBlocks(env); } catch (e) { console.error(e); return env.ASSETS.fetch(req); }
  const skPage = /^\/(?:(?:ru|lv)\/)?sketchbook\/$/.test(url.pathname), sk = skPage ? await sketchCfg(env).catch(() => null) : null;
  if (skPage || /^\/(?:(?:ru|lv)\/)?art-portfolio\//.test(url.pathname)) hid = await hiddenArt(env).catch(() => []);
  // страницу просим целиком (без «If-None-Match»): ответ браузеру зависит ещё и от правок,
  // поэтому метка версии (ETag) = метка файла + версия правок
  const h = new Headers(req.headers); h.delete('if-none-match'); h.delete('if-modified-since');
  const res = await env.ASSETS.fetch(new Request(req, { headers: h }));
  if (res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const ver = rows.length + '.' + rows.reduce((m, r) => Math.max(m, r.updated_at || 0), 0) + (hid.length ? '.h' + hid.length + '.' + hid.reduce((m, r) => Math.max(m, r.created_at || 0), 0) : '') + (sk ? '.s' + sk.at + '.' + Object.values(sk.art).flat().length : '');
  const etag = `W/"${(res.headers.get('etag') || '').replace(/^W\/|"/g, '')}-${ver}"`;
  if ((req.headers.get('if-none-match') || '') === etag) return new Response(null, { status: 304, headers: { etag, 'cache-control': 'no-cache' } });
  const out = new Response(res.body, res);
  out.headers.set('etag', etag); out.headers.delete('last-modified'); out.headers.set('cache-control', 'no-cache');
  const lang = (url.pathname.match(/^\/(ru|lv)\//) || [])[1] || 'en';
  const hidden = new Set(rows.filter(r => r.lang === '*' && r.hidden).map(r => r.id));
  const html = new Map(rows.filter(r => r.lang === lang && r.html != null).map(r => [r.id, r.html]));
  // устройство страницы: порядок блоков и новые блоки, добавленные админом (одно на все языки)
  let struct = null;
  const pg = rows.find(r => r.lang === '*' && r.id === 'page:' + url.pathname.replace(/^\/(ru|lv)(?=\/)/, ''));
  try { struct = pg && pg.html ? JSON.parse(pg.html) : null; } catch (e) { struct = null; }
  // ссылка «моя птичка» (/flock/?bird=ник): в превью мессенджеров — карточка этой птички
  // и профиль /bird/?nick=ник — тоже
  const bird = /^\/(?:(?:ru|lv)\/)?flock\/$/.test(url.pathname) ? String(url.searchParams.get('bird') || '').replace(/^@/, '')
    : /^\/(?:(?:ru|lv)\/)?bird\/$/.test(url.pathname) ? String(url.searchParams.get('nick') || '').replace(/^@/, '') : '';
  const birdOk = /^[\p{L}\p{N}_.-]{2,24}$/u.test(bird);
  if (!hidden.size && !html.size && !struct && !birdOk && !hid.length && !sk) return out;
  const anyLang = id => html.get(id) ?? (rows.find(r => r.id === id && r.html != null && ['en', 'ru', 'lv'].includes(r.lang)) || {}).html;
  const rw = new HTMLRewriter();
  const hidSet = new Set(hid.map(r => r.src)); // картины, скрытые Алиной в галереях «Мой скетчбук» (вернуть — в самой галерее)
  if (sk) sketchRewrite(rw, sk, lang);
  if (hidSet.size) rw.on('figure[data-src]', { element(el) { if (hidSet.has(el.getAttribute('data-src'))) el.remove(); } });
  if (birdOk) {
    const og = { en: [`@${bird} lives in the Pigeon Polly flock 🐦`, 'Everyone who signs in gets their own pixel bird. Get yours!'],
      ru: [`@${bird} живёт в стае Pigeon Polly 🐦`, 'Каждый, кто входит на сайт, получает свою пиксельную птичку. Заведи свою!'],
      lv: [`@${bird} dzīvo Pigeon Polly barā 🐦`, 'Katrs, kurš ienāk vietnē, saņem savu pikseļu putniņu. Iegūsti savu!'] }[lang];
    const set = v => ({ element(el) { el.setAttribute('content', v); } });
    const card = `${url.origin}/api/birdcard?nick=${encodeURIComponent(bird)}&lang=${lang}`;
    rw.on('meta[property="og:image"]', set(card)).on('meta[name="twitter:image"]', set(card))
      .on('meta[property="og:title"]', set(og[0])).on('meta[property="og:description"]', set(og[1])).on('meta[name="description"]', set(og[1]))
      .on('meta[property="og:url"]', set(url.href)).on('meta[property="og:image:alt"]', set(og[0]))
      .on('title', { element(el) { el.setInnerContent(og[0]); } });
  }
  if (struct) {
    if (Array.isArray(struct.order) && struct.order.length) {
      const css = 'main#main{display:flex;flex-direction:column}main#main>*{order:-1}main#main>[data-ppb]{order:999}' + struct.order.map((id, i) => `main#main>[data-ppb="${String(id).replace(/[^a-z0-9.-]/g, '')}"]{order:${i}}`).join('');
      rw.on('head', { element(el) { el.append(`<style id="pp-order">${css}</style>`, { html: true }); } });
    }
    const custom = (struct.custom || []).filter(id => /^custom-[a-z0-9]{4,20}$/.test(id) && !hidden.has(id));
    if (custom.length) rw.on('main#main', { element(el) { for (const id of custom) el.append(`<section class="pp-custom" data-ppb="${id}" data-ppb-edited>${anyLang(id) || ''}</section>`, { html: true }); } });
  }
  return rw.on('[data-ppb]', {
    element(el) {
      const id = el.getAttribute('data-ppb');
      if (hidden.has(id)) el.setAttribute('data-ppb-hidden', ''); // скрыт: админ видит его в режиме правки и может вернуть
      if (html.has(id)) { el.setInnerContent(html.get(id), { html: true }); el.setAttribute('data-ppb-edited', ''); }
    },
  }).transform(out);
}

// ---------- комната птички (room.js): обои, пол, вид, шторы — по одной; мебель и украшения — сколько есть в сумке ----------
const roomOf = u => { try { const r = JSON.parse(u && u.room || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
async function ownedRoom(env, uid) {
  const m = {};
  for (const r of (await env.DB.prepare(`SELECT kind, item, COUNT(*) AS n FROM gifts WHERE user_id = ? AND status = 'bag' AND kind IN ('wall', 'floor', 'view', 'curtain', 'furn', 'deco') GROUP BY kind, item`).bind(uid).all()).results) m[r.kind + '|' + r.item] = r.n;
  m._alive = ((await env.DB.prepare('SELECT cats_alive FROM users WHERE id = ?').bind(uid).first()) || {}).cats_alive || 0; // сколько котиков оживлено (этап 28)
  return m;
}
// дом птички (этап 20): room — гостиная, room.rooms.<id> — остальные комнаты того же вида; вещь из сумки стоит только в одной из них
const HOME_ROOMS = ['kitchen', 'bedroom', 'crypt', 'bath', 'office'];
const roomItems = r => [r, ...HOME_ROOMS.map(id => r && r.rooms && r.rooms[id]).filter(Boolean)].flatMap(x => Array.isArray(x.items) ? x.items : []);
function cleanRoom(room, own) {
  const used = {}, out = cleanOne(room || {}, own, used), rs = room && room.rooms;
  if (rs && typeof rs === 'object') for (const id of HOME_ROOMS) if (rs[id] && typeof rs[id] === 'object') {
    const r = cleanOne(rs[id], own, used, id === 'crypt'); // склеп — только каменный: без обоев, пола, окна
    if (r.items.length || Object.keys(r).length > 1) (out.rooms = out.rooms || {})[id] = r;
  }
  return out;
}
function cleanOne(room, own, used, bare) {
  const out = { items: [] };
  if (!bare) for (const k of ['wall', 'floor', 'view', 'curtain']) if (typeof room[k] === 'string' && own[k + '|' + room[k]]) out[k] = room[k];
  if (room.light === 0 && !bare) out.light = 0; // свет выключен (этап 11 Б); включён — поля нет
  if (own._alive > 0 && !used._cats) { used._cats = 1; out.cats = own._alive; } // живые котики (этап 28) — только в гостиной (первый вызов cleanOne): первые cats штук furn|cat бегают сами (room.js)
  for (const it of Array.isArray(room.items) ? room.items.slice(0, 80) : []) {
    if (!it || !['furn', 'deco'].includes(it.k) || !/^[a-z0-9:-]{1,24}$/i.test(String(it.v))) continue;
    const key = it.k + '|' + it.v; if ((used[key] || 0) >= (PPCanDo.isAlbum(it.k, it.v) ? 1 : own[key] || 0)) continue; // альбом карточек — в каждой комнате сам, один
    used[key] = (used[key] || 0) + 1;
    const x = Math.max(-10, Math.min(248, Math.round(Number(it.x) || 0))), o = { k: it.k, v: String(it.v), x }; // комната 240 шириной (room.js RW, с 24.11.2026)
    // украшения — всегда со своим y; мебель — если её поставили руками (иначе стоит на полу/на том, что под ней)
    if (it.k === 'deco') o.y = Math.max(0, Math.min(120, Math.round(Number(it.y) || 0)));
    else if (it.y != null && Number.isFinite(Number(it.y))) o.y = Math.max(-60, Math.min(120, Math.round(Number(it.y))));
    if (it.f) o.f = 1;
    // коробки (этап 11 Г): у коробки свой номер id; in — в какой коробке лежит вещь, from — из какой выпала (для «🧹 Прибраться»)
    if (PPCanDo.isBox(it.k, it.v) && Number.isInteger(it.id) && it.id > 0 && it.id < 1000) o.id = it.id;
    if (Number.isInteger(it.in) && PPCanDo(it.k, it.v).pack) o.in = it.in;
    else if (Number.isInteger(it.from)) o.from = it.from;
    out.items.push(o);
  }
  const ids = new Set(), per = {};
  for (const o of out.items) if (o.id != null) { if (ids.has(o.id)) delete o.id; else ids.add(o.id); }
  for (const o of out.items) {
    if (o.in != null && (!ids.has(o.in) || (per[o.in] = (per[o.in] || 0) + 1) > 30)) delete o.in; // коробки нет или переполнена — вещь лежит в комнате
    if (o.in != null) delete o.y;
    if (o.from != null && !ids.has(o.from)) delete o.from;
  }
  return out;
}

// какие комнаты дома открыты: всё считается по уже сделанному (рекорды игр, пёрышки, дела Титоса), поэтому «выполнил раньше» — сразу открыто
async function doorsOf(env, u) {
  const R = RULES, n = async (sql, k) => { try { return Number(((await env.DB.prepare(sql).bind(u.id).first()) || {})[k]) || 0; } catch (e) { return 0; } }; // titos может ещё не быть
  const have = { kitchen: u.pan_best || 0, bedroom: R.homeBedroom > 0 ? await n('SELECT COUNT(*) AS n FROM feathers WHERE from_id = ?', 'n') : 0,
    crypt: R.homeCrypt > 0 ? await n('SELECT level FROM titos WHERE user_id = ?', 'level') : 0, bath: u.game_best || 0, office: u.office_task || 0 };
  const need = { kitchen: R.homeKitchen, bedroom: R.homeBedroom, crypt: R.homeCrypt, bath: R.homeBath, office: R.homeOffice };
  return { open: Object.fromEntries(HOME_ROOMS.map(id => [id, have[id] >= need[id]])), need, have };
}

// ---------- коробка при регистрации (как альбом): птичка выбирает одну из коробок в окне (news.js), потом может поменять ----------
// gifts.note = 'starter' — эта коробка; её нельзя продать, подарить и отдать за подсказку. users.box0 — какая выбрана ('' — ещё не выбрана),
// users.box_mail = 1 — непрочитанное письмо о коробках (новость boxes: старым птичкам и новым после выбора)
const STARTER_BOXES = ['cardbox', 'crate', 'hatbox', 'trunkbox', 'giftbox'];
// место на полу для коробки: где меньше всего мебели (ширину чужих вещей сервер не знает — считаем 24)
function boxSpot(room) {
  const floor = (room.items || []).filter(it => it.k === 'furn' && it.in == null && (it.y == null || it.y > 80));
  let best = null;
  for (let x = 0; x <= 220; x += 2) { // комната 240 шириной (room.js RW)
    const hit = floor.reduce((a, it) => a + Math.max(0, Math.min(x + 20, it.x + 24) - Math.max(x, it.x)), 0), sc = hit * 1000 + Math.abs(x - 150);
    if (!best || sc < best.sc) best = { x, sc };
  }
  return best.x;
}
function starterBoxSql(env, u, box, mail = 0) {
  const room = roomOf(u); room.items = Array.isArray(room.items) ? room.items : [];
  room.items.push({ k: 'furn', v: box, x: boxSpot(room), id: room.items.reduce((m, it) => Math.max(m, Number.isInteger(it.id) ? it.id : 0), 0) + 1 });
  return [env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, 'furn', ?, 'starter', 'bag', ?, ?)").bind(u.id, box, now(), now()),
    env.DB.prepare('UPDATE users SET box0 = ?, box_mail = ?, room = ? WHERE id = ?').bind(box, mail, JSON.stringify(room), u.id)];
}

// ---------- «🎲 Сюрприз»: вещь '?' любой категории → случайная вещь этой категории, которой у птички ещё нет (не легендарная) ----------
let catalogCache = null;
async function catalog(env, req) {
  if (catalogCache) return catalogCache;
  try { const r = await env.ASSETS.fetch(new Request(new URL('/assets/catalog.json', req.url))); if (r.ok) catalogCache = await r.json(); } catch (e) { /* нет каталога */ }
  return catalogCache || { items: {}, legend: [] };
}
// kind|? — категория; any|legend — любая легендарная; any|? — что угодно. Если в категории у птички уже всё есть — любая вещь, которой у неё нет.
// Возвращает [kind, item] или null (у птички есть вообще всё).
async function surpriseKI(env, req, uid, kind, item = '?') {
  const cat = await catalog(env, req), leg = new Set(cat.legend || []);
  const have = new Set((await env.DB.prepare("SELECT kind, item FROM gifts WHERE user_id = ? AND status IN ('bag', 'new')").bind(uid).all()).results.map(r => r.kind + '|' + r.item));
  const pick = list => list.length ? list[Math.floor(Math.random() * list.length)].split('|') : null;
  const all = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => k + '|' + v)).filter(x => !have.has(x));
  const anyNormal = () => pick(all.filter(x => !leg.has(x))) || pick(all);
  if (kind === 'any' && item === 'legend') return pick(all.filter(x => leg.has(x))) || anyNormal();
  if (kind === 'any') return anyNormal();
  return pick(all.filter(x => x.startsWith(kind + '|') && !leg.has(x))) || anyNormal();
}
const surprise = async (env, req, uid, kind) => { const r = await surpriseKI(env, req, uid, kind); return r && r[0] === kind ? r[1] : null; };

// ---------- адвент-календарь (/advent/): окошки 1–31 декабря, сутки по Риге ----------
const ADVENT_SPECIAL = [6, 12, 19, 24, 30, 31]; // 30 — золотое с 30.11.2026 (Алина)
// вещи адвента 2026 (21.11.2026, просьба Алины): по 2 на окошко, только из адвента (PPCanDo.isAdv). Кладутся в advent_plan сами, один раз (meta advent_adv_v1), к тому, что уже там лежит
const ADVENT_ADV = [['furn|advhouse', 'deco|advmittens'], ['furn|advsnowpolly', 'deco|advicicles'], ['furn|advlantern', 'deco|advscarf'], ['furn|advsleigh', 'deco|advstarlight'], ['furn|advnutcracker', 'deco|advwreathgold'], ['furn|advcocoa', 'deco|advbellrow'], ['furn|advpenguin', 'deco|advsnowcloud'], ['furn|advskates', 'deco|advgarland'], ['furn|advcandles', 'deco|advangelbird'], ['furn|advorange', 'deco|advpaperchain'], ['furn|advbear', 'deco|advaurora'], ['furn|advbookstack', 'deco|advclock'], ['furn|advfox', 'deco|advsnowflakebig'], ['furn|advpresents', 'deco|advmoon'], ['furn|advgingerman', 'deco|advcutters'], ['furn|advowl', 'deco|advbulbs'], ['furn|advsnowglobe2', 'deco|advpinecones'], ['furn|advdeer', 'deco|advholly'], ['furn|advlogbasket', 'deco|advmistletoeball'], ['furn|advsnowfamily', 'deco|advbunting'], ['furn|advigloo', 'deco|advstarstring'], ['furn|advmailbox', 'deco|advletters'], ['furn|advcandlelamp', 'deco|advsock'], ['furn|advtree2', 'deco|advstartop'], ['furn|advcarousel', 'deco|advribbons'], ['furn|advsnowbunny', 'deco|advframe'], ['furn|advsamovar', 'deco|advwreathberry'], ['furn|advskis', 'deco|advfrost'], ['furn|advyeti', 'deco|advcomet'], ['furn|advfirework', 'deco|advconfetti'], ['furn|advclocktower', 'deco|advsparkler']];
async function adventAdv(env) {
  if (await getMeta(env, 'advent_adv_v1')) return;
  const st = env.DB.prepare('INSERT OR IGNORE INTO advent_plan (day, kind, item) VALUES (?, ?, ?)');
  await env.DB.batch(ADVENT_ADV.flatMap((xs, i) => xs.map(x => { const [k, v] = x.split('|'); return st.bind(i + 1, k, v); })));
  await setMeta(env, 'advent_adv_v1', String(now()));
}
const INK_DAY = 24; // окно, которое открывает курс туши (users.ink_ok)
const ADVENT_LAST_JAN_DEFAULT = 23; // теперь RULES.adventLastJan; // до 23 января (включительно) можно открыть пропущенные окошки // особые окошки (31-е — легендарное); то же в site/assets/advent.js
// бейдж «Коллекционер»: открыты все 31 окошко адвента одного года (пропущенные — до 23 января). true — только что получен
async function adventCollector(env, uid, year) {
  const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM advent_open WHERE user_id = ? AND year = ?').bind(uid, year).first()).n;
  if (n < RULES.cond.collector) return false;
  const u = await env.DB.prepare('SELECT badges FROM users WHERE id = ?').bind(uid).first();
  if (String(u && u.badges || '').split(',').includes('collector')) return false;
  await addBadge(env, uid, 'collector');
  await award(env, uid, 'badge', 'collector', BTN.badges.collector);
  return true;
}
// часы по Риге → миллисекунды (зимой UTC+2, летом UTC+3)
function rigaMs(y, m, d, hh = 0, mm = 0, ss = 0) {
  const wall = Date.UTC(y, m - 1, d, hh, mm, ss);
  const off = t => { const p = new Date(t).toLocaleString('sv-SE', { timeZone: 'Europe/Riga' }).split(/\D+/).map(Number); return Date.UTC(p[0], p[1] - 1, p[2], p[3], p[4], p[5]) - Math.floor(t / 1000) * 1000; };
  return wall - off(wall - 2 * 3600e3);
}
function adventNow(req, env) {
  // на локальной проверке (DEV_FAKE_LOGIN) дату можно подменить заголовком x-dev-date: 2026-12-05 или 2026-11-30T23:59:50 (время — по Риге);
  // в браузере — ?devdate=… в адресе (account.js запоминает её на вкладку и шлёт этот заголовок, часы идут дальше)
  const h = req.headers.get('x-dev-date') || '';
  const dev = env.DEV_FAKE_LOGIN === '1' && /^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d)?)?$/.test(h) ? h : null;
  const [y, m, d] = (dev ? dev.slice(0, 10) : rigaDay()).split('-').map(Number);
  const tm = dev && dev.length > 10 ? dev.slice(11).split(':').map(Number) : null;
  // 1 декабря 00:00 по Риге (зимой UTC+2) = 30 ноября 22:00 UTC. year — год адвента (в январе — прошлый декабрь).
  // Пропущенные окошки можно открыть до 23 января включительно (claimTo — до какого дня декабря можно забрать)
  const catchUp = m === 1 || m === 2; // янвaрь и февраль: пропущенные окна можно забрать до 1 марта
  // в январе и феврале — прошлый декабрь (21.11.2026: в феврале был новый год — открытые окна открывались второй раз)
  return { year: m <= 2 ? y - 1 : y, day: m === 12 ? d : 0, month: m, dom: d, date: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, claimTo: m === 12 ? d : catchUp ? 31 : 0, catchUp,
    startsAt: Date.UTC(y, 10, 30, 22), nowMs: dev ? (tm ? rigaMs(y, m, d, tm[0], tm[1], tm[2] || 0) : Date.UTC(y, m - 1, d, 10)) : Date.now(),
    nextAt: rigaMs(y, m, d + 1) }; // следующая полночь по Риге — тогда откроется следующее окошко
}

// ---------- «конвертик»: очередь новостей птички (/api/whoami и /api/news → news: [{kind, n, …}]) ----------
// Новый вид новости = одна запись здесь и одна в site/assets/news.js (KINDS). Запись: вид → что показать (null — новости нет).
// reply (ответ на комментарий) — когда у комментариев появятся ответы и они будут связаны с птичкой; сейчас ответов нет — вид пропущен.
const NEWS_KINDS = [
  ['gift', async (env, req, u) => { // неоткрытые подарки
    const r = await env.DB.prepare("SELECT COUNT(*) AS n, MAX(id) AS last FROM gifts WHERE user_id = ? AND status = 'new' AND COALESCE(note, '') NOT LIKE 'wl:%'").bind(u.id).first(); // подарки к праздникам Воббленда — своим письмом (holiday)
    if (!r || !r.n) return null;
    const g = await env.DB.prepare('SELECT kind, item, note FROM gifts WHERE id = ?').bind(r.last).first();
    return { n: r.n, from: g && /^from:/.test(g.note || '') ? g.note.slice(5) : null };
  }],
  ['salary', async (env, req, u) => { // зарплата: пуговки уже начислены, конвертик ещё не открыт
    const r = (await env.DB.prepare("SELECT amount FROM button_log WHERE user_id = ? AND kind = 'salary' AND seen = 0").bind(u.id).all()).results;
    return r.length ? { n: r.length, sum: r.reduce((a, x) => a + (x.amount || 0), 0) } : null;
  }],
  ['advent', async (env, req, u) => { // 1–31 декабря, пока сегодняшнее окошко не открыто; после открытия в этот день не показываем
    const t = adventNow(req, env);
    if (!t.day) return null;
    const open = new Set((await env.DB.prepare('SELECT day FROM advent_open WHERE user_id = ? AND year = ?').bind(u.id, t.year).all()).results.map(r => r.day));
    if (open.has(t.day)) return null;
    let n = 0; for (let d = 1; d <= t.day; d++) if (!open.has(d)) n++;
    return { n, day: t.day };
  }],
  ['potion', async (env, req, u) => { // ингредиенты от друзей (зельеварня)
    const r = (await env.DB.prepare('SELECT from_nick, n FROM potion_gifts WHERE to_id = ? AND seen = 0').bind(u.id).all()).results;
    return r.length ? { n: r.length, from: [...new Set(r.map(x => x.from_nick).filter(Boolean))].slice(0, 3) } : null;
  }],
  ['card', (env, req, u) => cardGiftNews(env, u.id)], // карточки, подаренные из кабинета (worker/cards.js)
  ['trade', (env, req, u) => tradeNews(env, u.id, RULES.tradeDays)], // новые предложения обмена карточками (worker/cards.js)
  ['holiday', async (env, req, u) => { // праздник Воббленда: письмо-поздравление с подарком (worker/wl-holidays.js), гаснет, когда подарок открыт
    const g = await env.DB.prepare("SELECT kind, item, note FROM gifts WHERE user_id = ? AND status = 'new' AND note LIKE 'wl:%' ORDER BY id DESC LIMIT 1").bind(u.id).first();
    if (g) return { k: g.kind, v: g.item, note: g.note };
    const b = await env.DB.prepare("SELECT ref, amount FROM button_log WHERE user_id = ? AND kind = 'holiday' AND seen = 0 ORDER BY id DESC LIMIT 1").bind(u.id).first(); // вместо вещи — пуговки (ref «ГГГГ-ММ-ДД:город»); гаснет по POST /api/wl-mail/seen
    return b ? { btn: b.amount, md: b.ref.slice(5, 10), city: b.ref.slice(11) } : null;
  }],
  ['reward', (env, req, u) => rewardNews(env, u.id)], // награда Титоса за уровень (worker/titos.js) — «Поставить» в ленте
  ['feathers', (env, req, u) => featherNews(env, u, rigaDay())], // пёрышки комнате — сводка раз в сутки (worker/flock.js)
  ['seeds', (env, req, u) => gardenNews(env, u.id)], // семечко из игры, редкое или волшебное — пока птичка не зашла в огород (worker/garden.js)
  ['chatnew', (env, req, u) => aboutChatNews(env, u.id, rigaDay())], // письмо о новом чате /about-me/ — пока птичка его не открыла, до 30.11.2026 (worker/about-chat.js)
  ['aboutask', (env, req, u) => aboutAskNews(env, u.id)], // ответ Алины на вопрос из чата /about-me/, пока автор не открыл чат (worker/about-chat.js)
  ['school', (env, req, u) => schoolNews(env, u.id)], // «Школа Полли»: печать или «на доработку» от Алины, пока ученик не открыл /polly-helps/ (worker/school.js)
  ['note', (env, req, u) => noteNews(env, u, wlLang(req) || u.lang || 'en')], // 📣 сообщения от Алины из «Рассылки» (worker/notes.js), гаснут после «Прочитать»
  ['postcard', (env, req, u) => postcardNews(env, u)], // 💌 открытка от кого-то, пока не открыта (worker/postcards.js)
  ['boxes', (env, req, u) => u.box_mail ? { n: 1, box: u.box0 || 'cardbox' } : null], // письмо о коробках и бардаке (старым птичкам и новым после выбора коробки)
];
async function newsOf(env, req, u) {
  if (!u || !u.nick || u.banned) return [];
  const out = [];
  for (const [kind, f] of NEWS_KINDS) { try { const x = await f(env, req, u); if (x) out.push({ kind, ...x }); } catch (e) {} }
  return out;
}

// уже открытые новости (колонка «Новости птички» на главной, news.js): собираются из тех же таблиц, у аккаунта — одинаково на всех устройствах.
// Подарки — открытые позже, чем пришли (opened_at > created_at; покупки и награды игр кладутся в сумку сразу, у них даты равны).
async function newsHistory(env, u, limit = 12) {
  if (!u || !u.nick || u.banned) return [];
  const all = (sql, ...b) => env.DB.prepare(sql).bind(...b).all().then(r => r.results).catch(() => []);
  const out = [];
  for (const g of await all("SELECT kind, item, note, opened_at FROM gifts WHERE user_id = ? AND opened_at > created_at ORDER BY opened_at DESC LIMIT ?", u.id, limit)) {
    const note = g.note || '';
    if (note.startsWith('wl:')) out.push({ kind: 'holiday', k: g.kind, v: g.item, note, at: g.opened_at });
    else if (note.startsWith('titoslv:')) out.push({ kind: 'reward', n: 1, k: g.kind, v: g.item, level: Number(note.slice(8)) || 0, at: g.opened_at });
    else out.push({ kind: 'gift', n: 1, k: g.kind, v: g.item, from: /^from:/.test(note) ? note.slice(5) : null, at: g.opened_at });
  }
  for (const b of await all("SELECT kind, ref, amount, created_at FROM button_log WHERE user_id = ? AND kind IN ('salary', 'holiday') AND seen = 1 ORDER BY id DESC LIMIT ?", u.id, limit))
    out.push(b.kind === 'salary' ? { kind: 'salary', n: 1, sum: b.amount, at: b.created_at } : { kind: 'holiday', btn: b.amount, md: b.ref.slice(5, 10), city: b.ref.slice(11), at: b.created_at });
  for (const x of await all('SELECT from_nick, created_at FROM potion_gifts WHERE to_id = ? AND seen = 1 ORDER BY id DESC LIMIT ?', u.id, limit))
    out.push({ kind: 'potion', n: 1, from: x.from_nick ? [x.from_nick] : [], at: x.created_at });
  for (const x of await all('SELECT gift, bought_at FROM card_owner WHERE user_id = ? AND gift IS NOT NULL AND seen = 1 ORDER BY bought_at DESC LIMIT ?', u.id, limit))
    out.push({ kind: 'card', n: 1, note: x.gift || '', at: x.bought_at });
  for (const x of await all('SELECT u.nick, tr.created_at FROM card_trades tr LEFT JOIN users u ON u.id = tr.from_id WHERE tr.to_id = ? AND tr.seen = 1 ORDER BY tr.id DESC LIMIT ?', u.id, limit))
    out.push({ kind: 'trade', n: 1, from: x.nick ? [x.nick] : [], at: x.created_at });
  out.push(...await noteHistory(env, u, u.lang || 'en', limit).catch(() => []));
  return out.filter(x => x.at).sort((a, b) => b.at - a.at).slice(0, limit);
}

// ---------- картины с сайта и очередь палитр для дней ЭКСТРА ----------
const ART_GALLERIES = ['sketchbook', 'sb2022', 'sb2024', 'sb2025a', 'sb2025b', 'sb2026a', 'sb2026b', 'sb2026c', 'sb2026d', 'anxiety', 'bird', 'snail', 'detective', 'halloween', 'ai-art', 'other'];
const EXTRA0 = 2026 * 12 + 9; // октябрь 2026 — первый месяц очереди (индекс 0)
const extraMonth = (t = Date.now()) => { const d = new Date(t); return d.getUTCFullYear() * 12 + d.getUTCMonth() - EXTRA0; };
const parseJ = (s, d) => { try { return JSON.parse(s); } catch (e) { return d; } };
function artEntry(r) {
  const t = parseJ(r.title, ['', '', '']);
  return { key: r.key, gallery: r.gallery, img: `media/art/${r.key}.jpg`, thumb: `media/art/${r.key}-800.jpg`, w: r.w, h: r.h, added: true, palette: !!r.palette,
    title: { en: t[0], ru: t[1] || t[0], lv: t[2] || t[0] }, colors: parseJ(r.colors, []).map(c => ({ hex: c[0], en: c[1], ru: c[2], lv: c[3] })) };
}
// очередь = палитры картин из статики (content/extra-order.json, порядок не меняется) + добавленные с сайта:
// события «добавили» (вставка на сохранённое место pos) и «убрали» проигрываем по времени — так прошлые месяцы никогда не меняются
async function extraQueue(env, req) {
  let base = [];
  try { const r = await env.ASSETS.fetch(new Request(new URL('/assets/extra-palettes.json', req.url))); if (r.ok) base = await r.json(); } catch (e) { base = []; }
  const rows = (await env.DB.prepare('SELECT * FROM art_added ORDER BY id').all()).results;
  const ev = [];
  for (const r of rows.filter(r => r.palette)) { ev.push([r.created_at, 0, r]); if (r.removed_at) ev.push([r.removed_at, 1, r]); }
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2].id - b[2].id);
  const q = base.slice();
  for (const [, kind, r] of ev) {
    if (kind === 0) q.splice(Math.min(r.pos ?? q.length, q.length), 0, { k: r.key, t: parseJ(r.title, ['', '', '']), th: `media/art/${r.key}-800.jpg`, c: parseJ(r.colors, []) });
    else { const j = q.findIndex(x => x.k === r.key); if (j >= 0) q.splice(j, 1); }
  }
  return { q, rows };
}

// ---------- аватар: что надето из подарков (фон, обувь, головной убор, анимация, рамка) ----------
const GIFT_KINDS = ['bg', 'shoes', 'hat', 'anim', 'frame', 'item', 'scarf', 'wall', 'floor', 'view', 'curtain', 'furn', 'deco', 'garden', 'any']; // any — «🎲 Сюрприз»: any|legend, any|? (в сумку попадает уже настоящая вещь)
const ROOM_KINDS = ['wall', 'floor', 'view', 'curtain', 'furn', 'deco', 'garden']; // вещи для комнаты (room.js) и огорода (garden-items.js), не надеваются
const avatarOf = u => { try { const a = JSON.parse(u && u.avatar || '{}'); return a && typeof a === 'object' ? a : {}; } catch (e) { return {}; } };
const okItem = (kind, item) => GIFT_KINDS.includes(kind) && (kind === 'any' ? ['?', 'legend'].includes(item) : item === '?' || /^[#a-z0-9:-]{1,24}$/i.test(String(item || '')));
// «файл» в окне адвента: {u: адрес файла, p: адрес превью, n: имя файла, c: {en, ru, lv} — подпись}
const okFile = (s) => {
  if (!s || String(s).length > 2000) return false;
  let o; try { o = JSON.parse(s); } catch (e) { return false; }
  const url = v => typeof v === 'string' && v.length < 600 && /^(\/|https?:\/\/)/.test(v);
  return !!o && url(o.u) && (!o.p || url(o.p)) && typeof o.n === 'string' && o.n.length < 140;
}; // '?' — «🎲 Сюрприз» этой категории
// файл в окно адвента Алина загружает с компьютера: файл и превью — в R2 (advent/…), отдаются по /media/… (worker/blog.js)
const ADVENT_FILE_MAX = 20 * 1024 * 1024; // до 20 МБ, превью — до 6 МБ (как вложение рассылки, worker/notes.js)
const ADVENT_IMG = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }; // только картинки отдаём как картинки, остальное — файлом вниз
// ключи файла и превью из записи окна ({u, p}) — только то, что лежит у нас в R2 (advent/…)
const advFileKeys = item => {
  let o; try { o = JSON.parse(item); } catch (e) { return []; }
  return [...new Set([o && o.u, o && o.p].map(v => String(v || '')).filter(v => v.startsWith('/media/advent/')).map(v => { try { return decodeURIComponent(v.slice(7)); } catch (e) { return ''; } }))].filter(Boolean);
};
// этот файл ещё кому-то нужен — в плане окон или в уже открытых окнах (тогда из R2 его не удаляем: будет битая картинка)
const advFileUsed = async (env, key) => !!(await env.DB.prepare("SELECT 1 FROM advent_plan WHERE kind = 'file' AND item LIKE ? LIMIT 1").bind('%' + key + '%').first()
  || await env.DB.prepare('SELECT 1 FROM advent_open WHERE item LIKE ? OR got LIKE ? LIMIT 1').bind('%' + key + '%', '%' + key + '%').first());
// файл убрали из всех окон — чистим хранилище
async function adventFileDrop(env, item) {
  if (!env.MEDIA) return;
  for (const k of advFileKeys(item)) if (!(await advFileUsed(env, k))) await env.MEDIA.delete(k).catch(() => {});
}
// положить файл в R2: advent/<id>[-p].<ext> (имя ключа — только латиница и цифры, в адресе безопасно)
async function adventPut(env, file, id, name, preview) {
  const t = String(file.type || ''), ext = ADVENT_IMG[t] || (preview ? '' : ((String(name).match(/\.([a-z0-9]{1,5})$/i) || [])[1] || 'bin'));
  if (!ext) throw new HttpError(400, 'type'); // превью — только jpg, png, webp или gif
  const key = 'advent/' + id + (preview ? '-p' : '') + '.' + ext.toLowerCase();
  await env.MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: preview || ADVENT_IMG[t] ? t : 'application/octet-stream', cacheControl: 'public, max-age=31536000, immutable' } });
  return key;
}

// общие функции для worker/blog.js
// карточкам: средняя «цена сейчас» обычной вещи в продаже (без легендарных, сюрпризов и игровых), правила, лента событий стаи
async function avgItemPrice(env) {
  const rows = (await env.DB.prepare('SELECT kind, item, price, stock FROM shop WHERE stock > 0').all()).results.filter(r => !isLeg(r.kind, r.item) && r.item !== '?' && r.kind !== 'any' && PPCanDo(r.kind, r.item).shop);
  const ps = rows.map(r => priceNow(r.kind, r.item, r.price, r.stock)).filter(v => v > 0);
  return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : PLEVEL.avg || (await gameUnit(env)).avg || 50;
}
async function setRules(env, patch) { const r = cleanRules({ ...RULES, ...patch }); await setMeta(env, 'rules', JSON.stringify(r)); rulesAt = 0; await loadRules(env); return RULES; }
// новости стаи (worker/flock-news.js): kind — new, drawing, room, badge, card, legend, titos, pick, feathers; bird — птичка (users), data — подробности; другие виды не пишутся
const flockEvent = env => (kind, bird, data) => flockEventDb(env, kind, bird, data);
const cardHelpers = env => ({ json, fail, currentUser, needUser, isAdmin, rigaDay, rules: () => RULES, avgItemPrice: () => avgItemPrice(env), setRules: patch => setRules(env, patch), flockEvent: flockEvent(env) });
const titosHelpers = env => ({ ...cardHelpers(env), unit: () => gameUnit(env), btnOf, top: (uid, n) => topScore(env, 'titos', uid, n), award: (uid, kind, ref, n) => award(env, uid, kind, ref, n), stamp: (uid, task) => stamp(env, uid, task) });
const flockHelpers = env => ({ json, fail, currentUser, needUser, rigaDay, flockEvent: flockEvent(env), streakOf: rows => streaks(streakDays(rows)).current });
const studyHelpers = env => ({ json, fail, currentUser, needUser, isAdmin, adminIdentity, healthErr: (where, e) => healthErr(env, where, e) });
// аккаунт Алины со словарём учебника норвежского (для Telegram-бота): её админских аккаунтов может быть несколько — берём тот, где учебником пользовались последним
async function tgOwner(env) {
  const old = Number(await getMeta(env, 'tg_uid')); if (old) return old;
  const rows = (await env.DB.prepare('SELECT u.id, u.email, u.sub FROM users u JOIN norsk_progress n ON n.user_id = u.id ORDER BY n.updated_at DESC').all()).results;
  for (const u of rows) if (await adminIdentity(u, env)) { await setMeta(env, 'tg_uid', String(u.id)); return u.id; }
  return (await loadSec(env)).ids[0] || null; // учебником ещё не пользовались
}
const tgHelpers = env => ({ ownerId: () => tgOwner(env), avisA: (day, build) => avisA(env, day, build), avisRu: t => trTextSrv(env, t), quick: (...a) => avisQuick(env, ...a), trends: o => buildTrends(env, o), secName: p => { const k = String(p || '/').replace(/^\/(ru|lv)(?=\/|$)/, '').split('/')[1] || ''; return (DASH_SECS[k] || [k])[0]; }, json, fail, needUser, isAdmin, getMeta: k => getMeta(env, k), setMeta: (k, v) => setMeta(env, k, v), healthErr: (w, e) => healthErr(env, w, e) });
const newsHelpers = env => ({ json, fail, needUser, isAdmin, rigaMs, getMeta: k => getMeta(env, k) });
const wlHelpers = env => ({ ...authHelpers(env), surprise: (uid, kind) => surpriseKI(env, new Request('https://www.pigeonpolly.com/'), uid, kind),
  award: async (uid, ref, n) => { const r = await award(env, uid, 'holiday', ref, n); if (r) await env.DB.prepare("UPDATE button_log SET seen = 0 WHERE user_id = ? AND kind = 'holiday' AND ref = ?").bind(uid, ref).run(); return r; }, btnFor: async (kind, item) => RULES.wlBtn >= 0 ? RULES.wlBtn : baseNow(kind, item, ((await catalog(env, new Request('https://www.pigeonpolly.com/'))).prices || {})[kind + '|' + item]) || 30 }); // праздники Воббленда: вещь уже есть — другая того же вида, вещей вида больше нет — пуговки
// письма — уведомления из игр (worker/mail.js mailGamesCron): серия челленджа под угрозой — есть серия, сегодня (UTC, как streaks) рисунка нет и сегодня не день свободы
const mailHelpers = env => ({ ...authHelpers(env), rules: () => RULES, streakRisk: async uid => {
  const days = streakDays((await env.DB.prepare('SELECT day, ai FROM posts WHERE user_id = ?').bind(uid).all()).results), last = Math.max(0, ...days.map(dayNum)), today = utcToday();
  return { current: streaks(days).current, risk: last < today && !isExtraNum(today) };
} });
const guidesHelpers = env => ({ json, fail, currentUser, needUser, isAdmin, getMeta: k => getMeta(env, k), setMeta: (k, v) => setMeta(env, k, v), imgPut, imgDrop: id => imgDrop(env, id), randomHex, now, db: env.DB,
  translate: (texts, from, langs) => translateTo(env, texts, from, langs, 'The string is the title or the description of an art video (a lesson or a "paint along with me" video) or of an illustrated drawing guide/book by the artist Alina. Titles: short, natural and catchy. Descriptions: keep the warm, friendly tone, line breaks and lists.') });
const authHelpers = env => ({ json, fail, currentUser, needUser, isAdmin, rigaDay, sessionCookie, sessionDays: SESSION_DAYS, getMeta: k => getMeta(env, k), setMeta: (k, v) => setMeta(env, k, v), bump: (k, sql) => bump(env, k, sql) });
const helpers = env => ({ json, fail, cookie, currentUser, needUser, isAdmin, now, getMeta: k => getMeta(env, k), setMeta: (k, v) => setMeta(env, k, v), awardComment: (uid, cid) => awardComment(env, uid, cid) });

class HttpError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const fail = (status, code) => { throw new HttpError(status, code); };
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });

// ---------- база ----------
// Устройство базы проверяется полностью (~150 запросов подряд) только когда оно изменилось:
// метка schema_ver в meta = хэш текста этой функции и всех таблиц; совпала — один запрос вместо полутора сотен
// (раньше каждый «холодный» запуск сервера ждал их все — сайт открывался по нескольку секунд).
// Ожидание НЕ делим между запросами: с флагом handle_cross_request_promise_resolution обещание, созданное
// другим (уже закончившимся) запросом, никогда не выполнится — запрос зависал (13.11.2026). Каждый запрос проверяет сам (1 запрос к базе).
let schemaReady = false;
function ensureSchema(env) {
  if (schemaReady) return Promise.resolve();
  return ensureSchemaRun(env);
}
const strHash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36) + '.' + t.length; };
async function ensureSchemaRun(env) {
  const sig = [];
  let bad = false; // разовая правка не удалась — метку не ставим, повторим при следующем запуске
  const prep = sql => { sig.push(sql); return env.DB.prepare(sql); };
  const stmts = [
    prep(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT, sub TEXT UNIQUE NOT NULL, email TEXT, nick TEXT UNIQUE COLLATE NOCASE,
      consent INTEGER DEFAULT 0, banned INTEGER DEFAULT 0, created_at INTEGER)`),
    prep(`CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)`),
    prep(`CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, day TEXT NOT NULL, theme TEXT, bw INTEGER DEFAULT 0,
      created_at INTEGER, hidden INTEGER DEFAULT 0, UNIQUE(user_id, day))`),
    prep(`CREATE INDEX IF NOT EXISTS posts_created ON posts(created_at)`),
    prep(`CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`),
    // подписка «сообщите, когда выйдет книга»: только адрес, язык и текст согласия (GDPR); рассылает Алина вручную
    prep(`CREATE TABLE IF NOT EXISTS subscribers (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, topic TEXT NOT NULL DEFAULT 'books',
      lang TEXT, consent TEXT, created_at INTEGER, UNIQUE(email, topic))`),
    // правки блоков сайта из режима «✏️ Править страницу»: id = data-ppb блока, lang = en/ru/lv; hidden — скрыт на всех языках (lang = '*')
    // подарки-семечки для аватара: Алина выдаёт из кабинета; status: new — ещё не открыт, bag — в сумке (удалить нельзя)
    prep(`CREATE TABLE IF NOT EXISTS gifts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT NOT NULL, item TEXT NOT NULL, note TEXT, status TEXT DEFAULT 'new', created_at INTEGER, opened_at INTEGER)`),
    // индексы для частых запросов «вещи птички» и «работы птички» (11.11.2026): без них база перебирала всю таблицу
    prep('CREATE INDEX IF NOT EXISTS gifts_user ON gifts(user_id, status)'),
    prep(`CREATE TABLE IF NOT EXISTS site_blocks (id TEXT NOT NULL, lang TEXT NOT NULL, html TEXT, hidden INTEGER DEFAULT 0, page TEXT, updated_at INTEGER, PRIMARY KEY (id, lang))`),
    // пуговки: журнал начислений и трат (одно начисление на (кто, за что, ref) — повторно не дать); магазин: цена и сколько осталось
    prep(`CREATE TABLE IF NOT EXISTS button_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT NOT NULL, ref TEXT NOT NULL, amount INTEGER NOT NULL, day TEXT, created_at INTEGER, UNIQUE (user_id, kind, ref))`),
    // посетители сайта (своя статистика без cookie): одна строка = один просмотр страницы; vid — хеш (IP + браузер + соль), меняется каждые сутки, сам IP не храним
    prep(`CREATE TABLE IF NOT EXISTS visits (id INTEGER PRIMARY KEY AUTOINCREMENT, day TEXT NOT NULL, ts INTEGER, vid TEXT, entry INTEGER DEFAULT 0, path TEXT, lang TEXT,
      src TEXT, ref TEXT, campaign TEXT, device TEXT, os TEXT, browser TEXT, country TEXT)`),
    prep(`CREATE INDEX IF NOT EXISTS visits_day ON visits(day)`),
    // сохранённые ссылки с метками (кабинет → «Посетители»): по ним считаем заходы
    prep(`CREATE TABLE IF NOT EXISTS utm_links (id INTEGER PRIMARY KEY AUTOINCREMENT, path TEXT NOT NULL, source TEXT NOT NULL, campaign TEXT NOT NULL, note TEXT, created_at INTEGER, UNIQUE (path, source, campaign))`),
    // картины, добавленные Алиной с сайта (галереи «Мой скетчбук» + палитра): картинки в R2 art/<key>.jpg и art/<key>-800.jpg.
    // pos — место в очереди палитр дней ЭКСТРА в момент добавления; hidden — убрана с сайта; removed_at — убрана и из очереди (ещё не была показана)
    prep(`CREATE TABLE IF NOT EXISTS art_added (id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT UNIQUE NOT NULL, gallery TEXT NOT NULL, title TEXT, colors TEXT,
      w INTEGER, h INTEGER, palette INTEGER DEFAULT 1, pos INTEGER, hidden INTEGER DEFAULT 0, created_at INTEGER, removed_at INTEGER)`),
    // картины из статики, скрытые Алиной в галереях «Мой скетчбук» (src = images/.../x.jpg); сервер вырезает их из страниц
    prep(`CREATE TABLE IF NOT EXISTS art_hidden (src TEXT PRIMARY KEY, thumb TEXT, gallery TEXT, created_at INTEGER)`),
    // адвент-календарь: что Алина положила в окошко дня (можно несколько — птичке достаётся одна из них) и кто что открыл
    prep(`CREATE TABLE IF NOT EXISTS advent_plan (day INTEGER NOT NULL, kind TEXT NOT NULL, item TEXT NOT NULL, PRIMARY KEY (day, kind, item))`),
    prep(`CREATE TABLE IF NOT EXISTS advent_open (user_id INTEGER NOT NULL, year INTEGER NOT NULL, day INTEGER NOT NULL, kind TEXT, item TEXT, buttons INTEGER DEFAULT 0, created_at INTEGER, PRIMARY KEY (user_id, year, day))`),
    prep(`CREATE TABLE IF NOT EXISTS shop (kind TEXT NOT NULL, item TEXT NOT NULL, price INTEGER DEFAULT 0, stock INTEGER DEFAULT 0, PRIMARY KEY (kind, item))`),
    // игра «Пуговичный дождь»: забег (run) — с какого времени и какой уровень пройден
    prep(`CREATE TABLE IF NOT EXISTS game_runs (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, started INTEGER NOT NULL, level INTEGER DEFAULT 0)`),
    // «Зельеварня Полли»: забег по лабиринту (какие ингредиенты в нём лежат) и книга рецептов птички (tier 0 — не сработало)
    prep(`CREATE TABLE IF NOT EXISTS maze_runs (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, level INTEGER NOT NULL, seed INTEGER NOT NULL, items TEXT, started INTEGER NOT NULL, done INTEGER DEFAULT 0)`),
    prep(`CREATE TABLE IF NOT EXISTS potion_book (user_id INTEGER NOT NULL, combo TEXT NOT NULL, tier INTEGER NOT NULL, n INTEGER DEFAULT 1, created_at INTEGER, PRIMARY KEY (user_id, combo))`),
    // «Нарисуй мне» (/requests/): темы от посетителей и ответы Алины (img — id картинки, как у работ челленджа: /api/img/…)
    prep(`CREATE TABLE IF NOT EXISTS draw_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, anon TEXT, text TEXT NOT NULL, lang TEXT, who TEXT, status TEXT DEFAULT 'open', img TEXT, gift TEXT, created_at INTEGER, answered_at INTEGER)`),
    // лайки «Нарисуй мне»: kind 't' — тема (пока не нарисована), 'd' — рисунок; who — 'u'+id или 'v'+cookie
    prep(`CREATE TABLE IF NOT EXISTS draw_likes (rid INTEGER NOT NULL, kind TEXT NOT NULL, who TEXT NOT NULL, created_at INTEGER, PRIMARY KEY (rid, kind, who))`),
    prep(`CREATE TABLE IF NOT EXISTS potion_gifts (id INTEGER PRIMARY KEY AUTOINCREMENT, to_id INTEGER NOT NULL, from_nick TEXT, ing TEXT NOT NULL, n INTEGER NOT NULL, created_at INTEGER, seen INTEGER DEFAULT 0)`),
    ...CHALLENGE_TABLES.map(sql => prep(sql)), // план тем челленджа: challenge_days (worker/challenge-days.js)
    ...CARD_TABLES.map(sql => prep(sql)), // карточки: cards, card_sets, card_owner (worker/cards.js)
    ...TOP_TABLES.map(sql => prep(sql)), // доски топа игр: top_week (worker/top.js)
    ...TRAIN_TABLES.map(sql => prep(sql)), // «Поезд Полли»: train_runs (worker/train.js)
    ...PAN_TABLES.map(sql => prep(sql)), // «Блинная Полли»: pan_runs (worker/pancakes.js)
    ...GARDEN_TABLES.map(sql => prep(sql)), // огород: garden (worker/garden.js)
    ...BREW_TABLES.map(sql => prep(sql)), // кабинет зельевара: brew_state, brew_book, brew_shelf, brew_market (worker/brew.js)
    ...ABOUT_CHAT_TABLES.map(sql => prep(sql)), // чат на /about-me/: about_chat (worker/about-chat.js)
    ...WEEK_TABLES.map(sql => prep(sql)), // переходы на Amazon: out_clicks (worker/week.js)
    ...ANALYTICS_TABLES.map(sql => prep(sql)), // чтение статей: reads (worker/analytics.js)
    ...KITCHEN_TABLES.map(sql => prep(sql)), // кухня: kitchen (worker/kitchen.js)
    ...VISIT_TABLES.map(sql => prep(sql)), // гости в комнате: room_visits (worker/visits.js)
    ...SHIFT_TABLES.map(sql => prep(sql)), // «Смена с Полли»: shift_runs (worker/shift.js)
    ...SCHOOL_TABLES.map(sql => prep(sql)), // «Школа Полли»: school_works (worker/school.js)
    ...STUDY_TABLES.map(sql => prep(sql)), // учебник: study_progress (worker/study.js)
    ...ENGLISH_TABLES.map(sql => prep(sql)), // учебник английского: english_progress (worker/english.js)
    ...POSTCARD_TABLES.map(sql => prep(sql)), // открытки: postcards, postcard_block (worker/postcards.js)
    ...MIXING_TABLES.map(sql => prep(sql)), // смешивание цветов: mix_prefs (worker/mixing.js)
    ...NOTEBOOK_TABLES.map(sql => prep(sql)), // блокнот в учебниках: textbook_notes (worker/notebook.js)
    ...PATH_TABLES.map(sql => prep(sql)), // «Путь Полли»: path_state (worker/path.js)
    ...AVIS_TABLES.map(sql => prep(sql)), // «Morgenavis»: avis_src, avis (worker/avis.js)
    ...LANG_TABLES.map(sql => prep(sql)), // закрытые языки: lang_ok (worker/langs.js)
    ...NORSK_TABLES.map(sql => prep(sql)), // учебник норвежского: norsk_progress, norsk_access (worker/norsk.js)
    ...NEDERLANDS_TABLES.map(sql => prep(sql)), // учебник нидерландского: nederlands_progress, nederlands_access (worker/nederlands.js)
    ...ARTPILL_TABLES.map(sql => prep(sql)), // «Art-Pill»: ap_books, ap_pages, ap_reviews (worker/artpill.js)
    ...TITOS_TABLES.map(sql => prep(sql)), // детектив Титос: titos, titos_cases (worker/titos.js)
    ...FLOCK_NEWS_TABLES.map(sql => prep(sql)), // новости стаи: flock_events (worker/flock-news.js)
    ...FLOCK_TABLES.map(sql => prep(sql)), // пёрышки и гости комнат: room_guests, feathers (worker/flock.js)
    ...AUTH_TABLES.map(sql => prep(sql)), // вход с паролем: login_fail, pw_reset, funnel (worker/auth.js)
    ...MAIL_TABLES.map(sql => prep(sql)), // письма: mail_out, mail_sent (worker/mail.js)
    ...NOTE_TABLES.map(sql => prep(sql)), // рассылка: notes, note_to (worker/notes.js)
  ];
  // новые колонки для уже созданной базы: рекорд и бейджи, которые остаются после очистки картинок
  const alters = ["ALTER TABLE users ADD COLUMN avatar TEXT DEFAULT ''", 'ALTER TABLE users ADD COLUMN best INTEGER DEFAULT 0', "ALTER TABLE users ADD COLUMN badges TEXT DEFAULT ''",
    "ALTER TABLE users ADD COLUMN months TEXT DEFAULT ''", 'ALTER TABLE advent_open ADD COLUMN got TEXT', "ALTER TABLE users ADD COLUMN room TEXT DEFAULT ''", 'ALTER TABLE posts ADD COLUMN tod INTEGER',
    'ALTER TABLE users ADD COLUMN picks INTEGER DEFAULT 0', 'ALTER TABLE posts ADD COLUMN picked INTEGER DEFAULT 0',
    "ALTER TABLE users ADD COLUMN mcount TEXT DEFAULT ''", 'ALTER TABLE posts ADD COLUMN bytes INTEGER', 'ALTER TABLE users ADD COLUMN last_seen INTEGER',
    // перенос картинок в R2: store = 'r2' — картинка уже в R2; kv = 1 — копия ещё лежит в KV
    'ALTER TABLE posts ADD COLUMN store TEXT', 'ALTER TABLE posts ADD COLUMN ai INTEGER DEFAULT 0', 'ALTER TABLE shop ADD COLUMN added_at INTEGER', 'ALTER TABLE button_log ADD COLUMN seen INTEGER DEFAULT 1', 'ALTER TABLE users ADD COLUMN game_best INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN game_best_at INTEGER', 'ALTER TABLE users ADD COLUMN maze_level INTEGER DEFAULT 1', "ALTER TABLE users ADD COLUMN inv TEXT DEFAULT ''", 'ALTER TABLE users ADD COLUMN pot_fails INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN pot_days INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN pot_last TEXT', 'ALTER TABLE users ADD COLUMN cats_alive INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN eyes INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN eye_next INTEGER DEFAULT 0', 'ALTER TABLE maze_runs ADD COLUMN eye INTEGER DEFAULT 0', 'ALTER TABLE maze_runs ADD COLUMN safe INTEGER DEFAULT 0', 'ALTER TABLE maze_runs ADD COLUMN hint INTEGER DEFAULT 0', 'ALTER TABLE cards ADD COLUMN game TEXT', 'ALTER TABLE draw_requests ADD COLUMN text_en TEXT', 'ALTER TABLE draw_requests ADD COLUMN ip TEXT', 'ALTER TABLE sessions ADD COLUMN pin_ok INTEGER DEFAULT 0', 'ALTER TABLE draw_requests ADD COLUMN text_ru TEXT', 'ALTER TABLE draw_requests ADD COLUMN text_lv TEXT', 'ALTER TABLE users ADD COLUMN room_at INTEGER', 'ALTER TABLE users ADD COLUMN req_n INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN req_mid INTEGER DEFAULT 0', 'ALTER TABLE posts ADD COLUMN kv INTEGER DEFAULT 1',
    'ALTER TABLE users ADD COLUMN buttons INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN referrer INTEGER', ...ANALYTICS_ALTER, ...TITOS_ALTER, ...NOTE_ALTER,
    "ALTER TABLE users ADD COLUMN box0 TEXT DEFAULT ''", 'ALTER TABLE users ADD COLUMN box_mail INTEGER DEFAULT 0', 'ALTER TABLE users ADD COLUMN office_task INTEGER DEFAULT 0', "ALTER TABLE users ADD COLUMN atags TEXT DEFAULT ''", ...AUTH_ALTER, ...FLOCK_ALTER, ...FLOCK_NEWS_ALTER, ...CARD_ALTER, ...PAN_ALTER, ...TRAIN_ALTER, ...SHIFT_ALTER, ...SCHOOL_ALTER, ...ABOUT_CHAT_ALTER, ...CHALLENGE_ALTER, ...GARDEN_ALTER, ...WL_ALTER, ...MAIL_ALTER, ...GUIDES_ALTER, ...KIT_ALTER];
  const ver = strHash(ensureSchemaRun.toString() + '\n' + sig.join('\n') + '\n' + alters.join('\n'));
  try { if (((await env.DB.prepare("SELECT value FROM meta WHERE key = 'schema_ver'").first()) || {}).value === ver) { schemaReady = true; return; } } catch (e) { /* новой базы ещё нет — создать */ }
  await env.DB.batch(stmts);
  for (const sql of alters) {
    try { await env.DB.prepare(sql).run(); } catch (e) { /* колонка уже есть */ }
  }
  // «Выбор Полли» подешевел с 50 до 11 пуговок: уже начисленные записи пересчитать один раз, баланс = сумма журнала
  try {
    if (!(await env.DB.prepare("SELECT value FROM meta WHERE key = 'pick_price_11'").first())) {
      await env.DB.prepare("UPDATE button_log SET amount = 11 WHERE kind = 'pick' AND amount != 11").run();
      await env.DB.prepare("UPDATE users SET buttons = MAX(0, (SELECT COALESCE(SUM(amount), 0) FROM button_log b WHERE b.user_id = users.id)) WHERE id IN (SELECT DISTINCT user_id FROM button_log WHERE kind = 'pick')").run();
      await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('pick_price_11', '1')").run();
    }
  } catch (e) { bad = true; console.error('pick price', e); }
  // 13.11.2026 (Алина): «★ Мои игры» старой главной убраны — таблицу my_games удалить один раз (docs/retired.md)
  try {
    if (!(await env.DB.prepare("SELECT value FROM meta WHERE key = 'drop_my_games'").first())) {
      await env.DB.prepare('DROP TABLE IF EXISTS my_games').run();
      await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('drop_my_games', '1')").run();
    }
  } catch (e) { bad = true; console.error('drop my_games', e); }
  // 11.10.2026: зелья получаются чаще — из книги убрать «не сработало» у сочетаний, которые теперь работают (один раз)
  try {
    if (!(await env.DB.prepare("SELECT value FROM meta WHERE key = 'potfail_v2'").first())) {
      const bad = (await env.DB.prepare('SELECT user_id, combo FROM potion_book WHERE tier = 0').all()).results.filter(r => potionOf(r.combo).tier > 0);
      for (let i = 0; i < bad.length; i += 50) await env.DB.batch(bad.slice(i, i + 50).map(r => env.DB.prepare('DELETE FROM potion_book WHERE user_id = ? AND combo = ? AND tier = 0').bind(r.user_id, r.combo)));
      await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('potfail_v2', '1')").run();
    }
  } catch (e) { bad = true; console.error('potfail', e); }
  // подписи анонимов не повторяются (19.10.2026): таблица anon_names; один раз — старые подписи из «Нарисуй мне» и комментариев блога
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS anon_names (vid TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, created_at INTEGER)').run();
    if ((await env.DB.prepare("INSERT OR IGNORE INTO meta (key, value) VALUES ('anon_names_v1', '1')").run()).meta.changes) {
      // темы: посетитель известен (who = 'v'+cookie) — первый с подписью её сохраняет, у совпавших позже — новая, и в их старых темах тоже
      const rs = (await env.DB.prepare("SELECT substr(who, 2) AS vid, anon, MIN(created_at) AS t FROM draw_requests WHERE anon IS NOT NULL AND who LIKE 'v%' GROUP BY who, anon ORDER BY t").all()).results;
      for (const r of rs) {
        const code = await claimAnon(env, r.vid, r.anon);
        if (code !== r.anon) await env.DB.prepare('UPDATE draw_requests SET anon = ? WHERE who = ? AND anon = ?').bind(code, 'v' + r.vid, r.anon).run();
      }
      // комментарии блога: посетитель не записан — подпись просто занята, новым её не дадут
      const cs = (await env.DB.prepare('SELECT DISTINCT anon FROM blog_comments WHERE anon IS NOT NULL').all().catch(() => ({ results: [] }))).results;
      for (const c of cs) await env.DB.prepare('INSERT OR IGNORE INTO anon_names (vid, code, created_at) VALUES (?, ?, ?)').bind('old:' + c.anon, c.anon, now()).run();
    }
  } catch (e) { bad = true; console.error('anon names', e); }
  // 17.10.2026: коробка при регистрации — птичкам, которые уже были, выдать картонную коробку и письмо о коробках (один раз)
  try {
    if ((await env.DB.prepare("INSERT OR IGNORE INTO meta (key, value) VALUES ('starter_box_v1', '1')").run()).meta.changes) {
      const us = (await env.DB.prepare("SELECT id, room FROM users WHERE nick IS NOT NULL AND COALESCE(box0, '') = ''").all()).results;
      for (let i = 0; i < us.length; i += 25) await env.DB.batch(us.slice(i, i + 25).flatMap(u => starterBoxSql(env, u, 'cardbox', 1)));
    }
  } catch (e) { bad = true; console.error('starter box', e); }
  if (!bad) await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('schema_ver', ?)").bind(ver).run().catch(e => console.error('schema ver', e));
  schemaReady = true;
}

const now = () => Math.floor(Date.now() / 1000);
// случайный ник «цвет или характер + птичка + 10–99» (🎲 в окне ника и автоматический ник)
const NICK_A = ['Coral', 'Mint', 'Golden', 'Lilac', 'Rusty', 'Sunny', 'Fluffy', 'Brave', 'Sleepy', 'Silver', 'Crimson', 'Azure', 'Velvet', 'Dusty', 'Rosy', 'Amber', 'Jolly', 'Cosmic', 'Misty', 'Peachy', 'Snowy', 'Lemon', 'Indigo', 'Cheeky', 'Witty', 'Tiny', 'Swift', 'Plum', 'Ruby', 'Olive', 'Teal', 'Curious', 'Happy', 'Clever', 'Bold', 'Gentle', 'Lucky', 'Dreamy', 'Sparkly', 'Cozy'];
const NICK_B = ['Pigeon', 'Sparrow', 'Robin', 'Finch', 'Wren', 'Owl', 'Crow', 'Raven', 'Magpie', 'Swallow', 'Starling', 'Puffin', 'Parrot', 'Heron', 'Stork', 'Swan', 'Duck', 'Goose', 'Lark', 'Jay', 'Hawk', 'Falcon', 'Kestrel', 'Dove', 'Toucan', 'Pelican', 'Penguin', 'Flamingo', 'Kiwi', 'Hoopoe', 'Oriole', 'Warbler', 'Thrush', 'Nightingale', 'Woodpecker', 'Kingfisher', 'Bullfinch', 'Waxwing', 'Chickadee', 'Canary'];
const pickOne = a => a[Math.floor(Math.random() * a.length)];
async function freeNick(env) {
  for (let i = 0; ; i++) {
    const n = pickOne(NICK_A) + pickOne(NICK_B) + (10 + Math.floor(Math.random() * 90)) + (i > 8 ? String(i) : '');
    if (!(await env.DB.prepare('SELECT 1 FROM users WHERE nick = ?').bind(n).first())) return n;
  }
}
// птички без ника (вышли из окна ника или закрыли вкладку) — через час получают случайный ник сами
async function autoNicks(env) {
  const us = (await env.DB.prepare("SELECT id FROM users WHERE COALESCE(nick, '') = '' AND COALESCE(created_at, 0) < ? LIMIT 200").bind(now() - 3600).all()).results;
  for (const u of us) await env.DB.prepare("UPDATE users SET nick = ? WHERE id = ? AND COALESCE(nick, '') = ''").bind(await freeNick(env), u.id).run().catch(() => {});
  return us.length;
}

// ---------- пуговки (валюта сайта) ----------
// сколько и за что: заход раз в день, рисунок в челлендж, до 3 комментариев в день, друг, указавший тебя при регистрации
const BTN = { daily: 3, upload: 10, comment: 2, commentsPerDay: 3, friend: 20, pick: 11,
  // бейджи: уровни по рекордной серии (дней) и особые достижения — пуговки один раз за каждый
  levels: { 1: 5, 3: 10, 7: 20, 14: 30, 30: 50, 60: 80, 100: 120, 365: 300 },
  badges: { bw: 5, extra: 15, bday: 15, triple: 15, early: 15, owl: 15, comeback: 15, ten: 20, weekend: 20, newyear: 20, halloween: 20,
    monthly: 25, inkmaster: 25, alt: 30, clock: 30, veteran: 30, fifty: 50, collector: 50, hundred: 100, robot: 1, mtheme: 50, // mtheme — каждый бейдж тематики месяца (mt2027-02)
    cpurple: 20, cyellow: 20, cred: 20, cblue: 20, cgreen: 20,
    rain1: 10, rain2: 20, rain3: 40, pot1: 5, pot2: 15, pot3: 50, potkid: 20, maze: 20, ...PAN_BADGES, ...TRAIN_BADGES, ...ACHAT_BADGES } }; // игры: «Пуговичный дождь» (rain*) и «Зельеварня» (pot*, maze) // c* — N рисунков в дни, когда в теме дня был этот цвет // robot — загрузил работу с пометкой 🤖 «ИИ-генерация»
// легендарные вещи (как LEGEND в birds.js): в магазине по одной штуке на птичку, дарить нельзя; обычных — до трёх одинаковых
const LEGEND = PPCanDo.LEGEND; // список — в site/assets/can-do.js (один на сервер и браузер)
// ---------- правила сайта, которые Алина меняет в кабинете (раздел «📜 Правила»): хранятся в meta 'rules', поверх значений по умолчанию ----------
const RULE_DEFAULTS = {
  daily: 3, upload: 10, comment: 2, commentsPerDay: 3, friend: 20, pick: 11,
  levels: { ...BTN.levels }, badges: { ...BTN.badges },
  shopMax: 3, legendMax: 1, priceMin: 0.75, priceMax: 2.5,
  // «мало / обычно / много» штук в магазине — в % от числа птичек (с ником, не заблокированных); у легендарных — legendPct % от этих чисел
  lowPct: 5, normPct: 20, manyPct: 50, legendPct: 25,
  adventLastJan: 23, adventButtons: 10, adventSpecialButtons: 25,
  wlBtn: -1, // праздник Воббленда, а вещей этого вида у птички уже все: столько пуговок (-1 — цена праздничной вещи), worker/wl-holidays.js
  welcomeBtn: -1, // подарок новичку после ника (этап 14): случайная дешёвая вещь (welcomeOf) и столько пуговок (-1 — цена этой вещи)
  dayBonusNeed: 5, dayBonusOf: 8, dayBonusPct: 10, // карточка дня: бонус за dayBonusNeed штампов (из dayBonusOf) — dayBonusPct % опорной цены, раз в сутки
  // дом птички (этап 20): что открывает комнату — уровень в Блинной Полли, пёрышек в чужих комнатах, дел Титоса, уровень Пуговичного дождя, задача Оффис Полли (0 — открыта сразу)
  homeKitchen: 10, homeBedroom: 1, homeCrypt: 2, homeBath: 10, homeOffice: 1,
  aiStreak: true, aiUpload: true,
  sellOn: true, sellPrice: 5,
  // «Пуговичный дождь»: за уровень gameLevel 🔘 × (1 + ⌊(ур.−1)/10⌋) — каждый номер уровня раз в сутки; gameDayMax — лимит в сутки (0 — без лимита);
  // каждые gameItemEvery уровней — вещь из магазина (0 — выкл.); первое место в рекордах — gameKing 🔘 в день, когда играет
  // НАГРАДЫ ИГР — в % от средней цены обычной вещи в магазине (пересчёт раз в сутки, `gameUnit`): цены растут — растут и награды
  gameOn: true, gameLevelPct: 2, gameRecordPct: 4, gameDayMaxPct: 0, gameMinSec: 5, gameItemEvery: 30, gameKingPct: 10,
  // «Зельеварня»: 🔘 за новое зелье по уровням (обычное / вкусное / вкус детства), за повторное, лимит в сутки; лабиринт быстрее potionMinSec с не засчитывается
  potionOn: true, potion1Pct: 4, potion2Pct: 12, potion3Pct: 35, potionAgainPct: 1, potionDayMaxPct: 60, potionMinSec: 8, potionRevive: 3, // potionRevive — сколько дней подряд играть, чтобы выпало зелье оживления котика (0 — выкл.)
  potionSeason: 'auto', potionShelf: true, // сезон зельеварни (auto — по календарю) и бутылочка в комнату за новое зелье «Вкус детства» // «Пуговичный дождь»: 🔘 за пройденный уровень, не больше gameDayMax в сутки; уровень быстрее gameMinSec с — не засчитывается
  indexOn: false, indexBase: 0, priceDays: 4, catMult: {}, // indexOn: пуговки за цены — выключено: теперь цены сами следуют за пуговками; priceDays — за сколько дней обычной активности средняя птичка зарабатывает на среднюю вещь // индексация обычных пуговок по средней цене вещи (0 — стартовая цена = цена в день включения)
  cardMult: 100, cardsFirstDay: 0, tradeDays: 7, cardSurprisePct: 100, // карточки: цена обычной = средняя цена вещи × cardMult %; сколько карточек одной коллекции в одни руки в первые сутки (0 — без лимита); сколько дней живёт предложение обмена; «🎲 Сюрприз» редкости = средняя цена свободных карточек × cardSurprisePct %
  restockOn: true, restockTo: 0, // раз в сутки: у всех вещей, кроме легендарных, остаток дотягивается до restockTo шт. (0 — до «обычного запаса») // продажа вещей обратно в магазин: одна цена за любую вещь
  // условия бейджей (числа из описаний «как получить»)
  cond: { early: 5, earlyBefore: 8, owl: 5, owlFrom: 23, owlTo: 4, ten: 10, fifty: 50, hundred: 100, inkmaster: 10, comeback: 30, weekend: 4,
    alt: 15, clock: 10, clockWin: 60, monthly: 3, veteranMonths: 36, veteranPer: 2, collector: 31, colors: 10,
    rainA: 5, rainB: 15, rainC: 30, potA: 10, potB: 50, mazeA: 20, ...PAN_COND, ...TRAIN_COND, ...ACHAT_COND },
  ...GARDEN_RULES, // огород: грядки, полив, цены семян и урожая, жуки, погода (worker/garden.js)
  ...AVIS_RULES, // «Morgenavis»: вкл и с какого часа по Риге готовить утренний выпуск (worker/avis.js)
  ...POSTCARD_RULES, // открытки: сколько в сутки с птички и писем с открытками (worker/postcards.js)
  ...MAIL_RULES, // уведомления из игр на почту: серия, огород, Титос (worker/mail.js)
  ...KITCHEN_RULES, // кухня: сила и длительность блюд, неудачное блюдо (worker/kitchen.js)
  ...SHIFT_RULES, // «Смена с Полли»: 🔘 за каждый отработанный час (worker/shift.js)
  ...SCHOOL_RULES, // «Школа Полли»: 🔘 за диплом (worker/school.js)
  ...ACHAT_RULES, // чат /about-me/: 🔘 за ступени 25/50/75 % (worker/about-chat.js)
  ...TRAIN_RULES, // «Поезд Полли»: пуговки за станцию, рекорд, вещь, улучшения (worker/train.js)
  ...BREW_RULES, // кабинет зельевара: флаг brewOn, опыт, шкаф, мойка котла (worker/brew.js)
  ...PAN_RULES, // «Блинная Полли»: пуговки за уровень, рекорд, вещь, мытьё сковородки (worker/pancakes.js)
  ...TITOS_RULES, // детектив Титос: кофе, пуговки за уровень (worker/titos.js)
  ...CH_DEFAULTS, // подбор тем челленджа: семья не ближе N дней, категории, колода сложности, доля сезона (worker/challenge-plan.js)
};
const COND_RANGE = { earlyBefore: [1, 23], owlFrom: [0, 23], owlTo: [0, 23], clockWin: [1, 720], collector: [1, 31] };
const RULE_NUM = { homeKitchen: [0, 1000], homeBedroom: [0, 1000], homeCrypt: [0, 1000], homeBath: [0, 1000], homeOffice: [0, 1], welcomeBtn: [-1, 10000], wlBtn: [-1, 10000], daily: [0, 1000], upload: [0, 1000], comment: [0, 1000], commentsPerDay: [0, 100], friend: [0, 1000], pick: [0, 1000],
  shopMax: [1, 99], legendMax: [1, 99], lowPct: [0.1, 1000], normPct: [0.1, 1000], manyPct: [0.1, 10000], legendPct: [1, 100], priceMin: [0.1, 1], priceMax: [1, 10],
  adventLastJan: [0, 31], adventButtons: [0, 1000], adventSpecialButtons: [0, 1000], sellPrice: [0, 10000], restockTo: [0, 10000], indexBase: [0, 100000], priceDays: [1, 60], gameLevelPct: [0, 100], gameRecordPct: [0, 100], gameDayMaxPct: [0, 10000], gameMinSec: [1, 60], gameItemEvery: [0, 1000], gameKingPct: [0, 1000], potionRevive: [0, 30], potion1Pct: [0, 1000], potion2Pct: [0, 1000], potion3Pct: [0, 1000], potionAgainPct: [0, 1000], potionDayMaxPct: [0, 10000], potionMinSec: [1, 120], cardMult: [10, 1000], cardsFirstDay: [0, 1000], tradeDays: [1, 60], cardSurprisePct: [10, 1000], dayBonusNeed: [1, 20], dayBonusOf: [1, 20], dayBonusPct: [0, 1000], ...TITOS_RANGE, ...BREW_RANGE, ...PAN_RANGE, ...TRAIN_RANGE, ...GARDEN_RANGE, ...SHIFT_RANGE, ...KITCHEN_RANGE, ...SCHOOL_RANGE, ...ACHAT_RANGE, ...MAIL_RANGE, ...POSTCARD_RANGE, ...AVIS_RANGE, ...CH_RANGE };
let RULES = JSON.parse(JSON.stringify(RULE_DEFAULTS)), rulesAt = 0;
// сколько штук — «мало», «обычно» (цена = ценности), «много» — по числу птичек; считается в loadRules (раз в 15 с)
function stockLevels(birds) {
  const n = (pct, k = 1) => Math.max(1, Math.round(birds * pct / 100 * k)), lg = RULES.legendPct / 100;
  const o = { birds, low: n(RULES.lowPct), norm: n(RULES.normPct), many: n(RULES.manyPct), lowLeg: n(RULES.lowPct, lg), normLeg: n(RULES.normPct, lg), manyLeg: n(RULES.manyPct, lg) };
  o.low = Math.min(o.low, o.norm); o.lowLeg = Math.min(o.lowLeg, o.normLeg); o.many = Math.max(o.many, o.norm + 1); o.manyLeg = Math.max(o.manyLeg, o.normLeg + 1);
  return o;
}
let STOCK = stockLevels(50);
function cleanRules(r) {
  const out = JSON.parse(JSON.stringify(RULE_DEFAULTS));
  if (!r || typeof r !== 'object') return out;
  for (const [k, [lo, hi]] of Object.entries(RULE_NUM)) if (r[k] != null && Number.isFinite(Number(r[k]))) out[k] = Math.max(lo, Math.min(hi, Number(r[k])));
  for (const g of ['levels', 'badges']) for (const k of Object.keys(out[g])) if (r[g] && r[g][k] != null && Number.isFinite(Number(r[g][k]))) out[g][k] = Math.max(0, Math.min(10000, Math.round(Number(r[g][k]))));
  for (const k of ['aiStreak', 'aiUpload', 'sellOn', 'restockOn', 'gameOn', 'potionOn', 'potionShelf', 'indexOn', 'titosOn', 'panOn', 'trainOn', 'shiftOn', 'mailGamesOn', 'avisOn', ...GARDEN_BOOL, ...KITCHEN_BOOL]) if (typeof r[k] === 'boolean') out[k] = r[k];
  for (const k of Object.keys(out.cond)) if (r.cond && r.cond[k] != null && Number.isFinite(Number(r.cond[k]))) { const [lo, hi] = COND_RANGE[k] || [1, 10000]; out.cond[k] = Math.max(lo, Math.min(hi, Math.round(Number(r.cond[k])))); }
  for (const k of ['homeKitchen', 'homeBedroom', 'homeCrypt', 'homeBath', 'homeOffice', 'daily', 'upload', 'comment', 'commentsPerDay', 'friend', 'pick', 'shopMax', 'legendMax', 'adventLastJan', 'adventButtons', 'adventSpecialButtons', 'sellPrice', 'restockTo', 'gameMinSec', 'gameItemEvery', 'potionMinSec', 'potionRevive', 'cardMult', 'cardsFirstDay', 'tradeDays', 'cardSurprisePct', 'dayBonusNeed', 'dayBonusOf', ...TITOS_INT, ...PAN_INT, ...TRAIN_INT, ...GARDEN_INT, ...SHIFT_INT, ...KITCHEN_INT, ...SCHOOL_INT, ...ACHAT_INT, ...MAIL_INT, ...POSTCARD_INT, ...AVIS_INT, ...Object.keys(CH_RANGE), ...BREW_INT]) out[k] = Math.round(out[k]);
  for (const k of Object.keys(out)) if (k.endsWith('Pct')) out[k] = Math.round(out[k] * 10) / 10; // проценты — с точностью до 0.1
  if (['auto', 'autumn', 'winter', 'spring', 'summer'].includes(r.potionSeason)) out.potionSeason = r.potionSeason;
  if (GARDEN_SEASONS.includes(r.gardenSeason)) out.gardenSeason = r.gardenSeason;
  out.welcomeBtn = Math.round(out.welcomeBtn); out.wlBtn = Math.round(out.wlBtn);
  out.catMult = {}; if (r.catMult && typeof r.catMult === 'object') for (const k of GIFT_KINDS) { const v = Number(r.catMult[k]); if (Number.isFinite(v) && v !== 100) out.catMult[k] = Math.max(10, Math.min(1000, Math.round(v))); }
  if (out.priceMin > out.priceMax) out.priceMin = out.priceMax;
  if (out.lowPct > out.normPct) out.lowPct = out.normPct;
  if (out.manyPct < out.normPct) out.manyPct = out.normPct;
  return out;
}
async function loadRules(env) {
  if (Date.now() - rulesAt < 60000) return RULES; // раз в минуту (на этой копии сервера правила из кабинета — сразу: rulesAt = 0)
  rulesAt = Date.now();
  // три чтения разом, а не по очереди: на живом сайте каждое — поход в базу
  const [rulesRaw, birdsN, plRaw] = await Promise.all([getMeta(env, 'rules'),
    env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE nick IS NOT NULL AND banned = 0').first().then(b => (b ? b.n : 0), () => null),
    getMeta(env, 'price_level').catch(() => null)]);
  RULES = cleanRules(parseJ(rulesRaw, null));
  if (RULES.brewOn === 1 && !(await getMeta(env, 'brew_pause_v1'))) { // 01.12.2026: кабинет зельевара на паузе — скрыть и у Алины (один раз; потом флаг снова можно включить в 📜 Правилах)
    const saved = parseJ(rulesRaw, null) || {}; saved.brewOn = 0; await setMeta(env, 'rules', JSON.stringify(saved)); await setMeta(env, 'brew_pause_v1', String(now())); RULES = cleanRules(saved);
  }
  // пуговки — в общий объект BTN (по нему всё начисляется и показывается людям)
  STOCK = stockLevels(birdsN == null ? STOCK.birds : birdsN);
  try { if (!CAT_P) CAT_P = (await catalog(env, new Request('https://pigeonpolly.com/'))).prices || {}; const pl = parseJ(plRaw, null); if (pl && pl.L > 0) PLEVEL = pl; else await autoPrice(env); } catch (e) { /* по умолчанию L = 1 */ }
  // индексация: все пуговки (заход, рисунок, комментарий, друг, «Выбор Полли», уровни, бейджи, адвент) × (средняя цена вещи сегодня ÷ стартовая цена);
  // стартовая — RULES.indexBase или (0) средняя цена в день включения (meta 'index_base'), поэтому сразу после включения ничего не меняется
  let avg = 0, base = 0;
  try { avg = (await gameUnit(env)).avg; base = RULES.indexBase > 0 ? RULES.indexBase : Number(await getMeta(env, 'index_base')) || 0; if (!base && avg) { base = avg; await setMeta(env, 'index_base', String(avg)); } } catch (e) { /* без индексации */ }
  const k = 1, ix = n => n > 0 ? Math.max(1, Math.round(n * k)) : 0; // индексация отключена (11.10.2026): цены сами следуют за пуговками (autoPrice), иначе цены и пуговки разгоняли бы друг друга
  Object.assign(BTN, { daily: ix(RULES.daily), upload: ix(RULES.upload), comment: ix(RULES.comment), commentsPerDay: RULES.commentsPerDay, friend: ix(RULES.friend), pick: ix(RULES.pick),
    advent: ix(RULES.adventButtons), adventSpecial: ix(RULES.adventSpecialButtons), index: { on: false, k: 1, avg, base } });
  for (const [d, n] of Object.entries(RULES.levels)) BTN.levels[d] = ix(n);
  for (const [b, n] of Object.entries(RULES.badges)) BTN.badges[b] = ix(n);
  BTN.cond = RULES.cond; BTN.sell = RULES.sellOn ? RULES.sellPrice : null;  // цена продажи вещи в магазин (null — продажа выключена) // условия бейджей уходят людям вместе с наградами (описания «как получить» подставляют числа)
  // разово (22.11.2026, Алина): награды карточки дня ×3 (заход, рисунок, комментарий, дождь, зелье + его лимит, блины, Титос, бонус дня), «Позвать друга» — 299. Метка в meta 'rules_x3' — второй раз не сработает
  if (rulesRaw != null || birdsN != null) try {
    if (!(await getMeta(env, 'rules_x3'))) {
      await setMeta(env, 'rules_x3', String(Date.now()));
      const x3 = ['daily', 'upload', 'comment', 'gameLevelPct', 'potion1Pct', 'potionDayMaxPct', 'panLevelPct', 'titosLevelPct', 'dayBonusPct'];
      await setRules(env, { ...Object.fromEntries(x3.map(k => [k, RULES[k] * 3])), friend: 299 });
    }
  } catch (e) { healthErr(env, 'rules_x3', e); }
  return RULES;
}
// цвета темы дня: {"2026-10-11": "yp"} — для бейджей за цвета. До 1.11.2026 — site/assets/day-colors.json (tools/daycolors.js), дальше — план в D1 (challenge_days, раз в 5 мин)
let DAYCOL = null, DAYCOL_FILE = null, daycolAt = 0;
async function loadDayColors(env) {
  if (DAYCOL && Date.now() - daycolAt < 300000) return DAYCOL;
  if (!DAYCOL_FILE) try { const r = await env.ASSETS.fetch(new Request('https://pigeonpolly.com/assets/day-colors.json')); DAYCOL_FILE = r.ok ? await r.json() : {}; } catch (e) { DAYCOL_FILE = {}; }
  daycolAt = Date.now();
  let plan = {}; try { plan = await planDayColors(env); } catch (e) { console.error('daycol', e); }
  DAYCOL = { ...DAYCOL_FILE, ...plan };
  return DAYCOL;
}
// вещь из сумки — обратно в магазин (+1 к остатку): продажа и 🔦 подсказка в зельеварне. Надетое или стоявшее в комнате, если такой больше нет, — снять/убрать. → avatar
async function toShop(env, req, u, g) {
  const del = await env.DB.prepare("DELETE FROM gifts WHERE id = ? AND user_id = ? AND status = 'bag'").bind(g.id, u.id).run();
  if (!del.meta.changes) fail(404, 'gift');
  if (PPCanDo(g.kind, g.item).shop) await env.DB.prepare('INSERT INTO shop (kind, item, price, stock) VALUES (?, ?, ?, 1) ON CONFLICT(kind, item) DO UPDATE SET stock = MIN(100000, shop.stock + 1)').bind(g.kind, g.item, ((await catalog(env, req)).prices || {})[g.kind + '|' + g.item] || 30).run();
  const a = avatarOf(u);
  if (a[g.kind] === g.item && !(await env.DB.prepare("SELECT 1 FROM gifts WHERE user_id = ? AND kind = ? AND item = ? AND status = 'bag'").bind(u.id, g.kind, g.item).first())) {
    delete a[g.kind]; await env.DB.prepare('UPDATE users SET avatar = ? WHERE id = ?').bind(JSON.stringify(a), u.id).run();
  }
  if (ROOM_KINDS.includes(g.kind)) await env.DB.prepare('UPDATE users SET room = ? WHERE id = ?').bind(JSON.stringify(cleanRoom(roomOf(u), await ownedRoom(env, u.id))), u.id).run();
  return a;
}
// 🔦 подсказка: чем можно заплатить — PPCanDo.spend: не легендарные, не игровые, не альбом (и не сюрпризы)
const hintOk = (kind, item) => PPCanDo.spend(kind, item) && kind !== 'any' && item !== '?';
const legMax = (kind, item) => LEGEND.has(kind + '|' + item) ? RULES.legendMax : RULES.shopMax;
// дни для серии: работы с пометкой 🤖 считаются, если так разрешено в правилах
const streakDays = rows => rows.filter(r => RULES.aiStreak || !(r.ai > 0)).map(r => r.day);
// цена от остатка: в shop.price — ценность вещи (цена при обычном запасе STOCK.norm, у легендарных — STOCK.normLeg);
// меньше осталось — дороже (до ×2.5), больше — дешевле (до ×0.75). То же считает admin.js effPrice.
function effPrice(base, stock, leg) {
  if (!(base > 0)) return 0;
  const f = Math.max(RULES.priceMin, Math.min(RULES.priceMax, Math.pow((leg ? STOCK.normLeg : STOCK.norm) / Math.max(1, stock || 0), 0.4)));
  return Math.max(5, Math.round(base * f / 5) * 5);
}
// ---------- цены магазина: сами (11.10.2026, «хочу менять только % категорий и цены легендарных») ----------
// обычная вещь: ценность из каталога × % категории (RULES.catMult) × уровень цен PLEVEL.L (сам подстраивается под заработки птичек, autoPrice) × остаток;
// легендарная — ровно та цена, что поставила Алина (shop.price), без множителей
let PLEVEL = { L: 1 }, CAT_P = null;
const isLeg = (kind, item) => LEGEND.has(kind + '|' + item) || item === 'legend';
const catMul = kind => ((RULES.catMult || {})[kind] || 100) / 100;
function baseNow(kind, item, base) {
  if (isLeg(kind, item)) return base > 0 ? base : 0;
  const v = (CAT_P && CAT_P[kind + '|' + item]) || base;
  return v > 0 ? Math.round(v * catMul(kind) * PLEVEL.L) : 0;
}
function priceNow(kind, item, base, stock) {
  const b = baseNow(kind, item, base);
  if (!(b > 0)) return 0;
  return isLeg(kind, item) ? b : effPrice(b, stock, false); // легендарные — ровно как поставлено
}
// подарок новичку (этап 14, Алина: «рандомный из дешёвых, не выбирать»): случайная не легендарная вещь птички (не для комнаты) с ценой каталога ≤ WELCOME_MAX;
// пуговки — RULES.welcomeBtn или (−1) цена выпавшей вещи сейчас
const WELCOME_MAX = 30;
async function welcomeCheap(env, req) {
  const cat = await catalog(env, req), cp = cat.prices || {}, leg = new Set(cat.legend || []);
  return Object.entries(cat.items || {}).filter(([k]) => !ROOM_KINDS.includes(k)).flatMap(([k, vs]) => vs.map(v => k + '|' + v)).filter(x => !leg.has(x) && cp[x] > 0 && cp[x] <= WELCOME_MAX);
}
async function welcomeOf(env, req) {
  const list = await welcomeCheap(env, req); if (!list.length) return null;
  const ki = list[Math.floor(Math.random() * list.length)], [kind, item] = ki.split('|');
  return { kind, item, btn: RULES.welcomeBtn >= 0 ? RULES.welcomeBtn : baseNow(kind, item, ((await catalog(env, req)).prices || {})[ki]) };
}
const shopRow = r => ({ kind: r.kind, item: r.item, base: baseNow(r.kind, r.item, r.price), stock: r.stock, added: r.added_at || 0, price: priceNow(r.kind, r.item, r.price, r.stock), leg: isLeg(r.kind, r.item) });
// уровень цен раз в сутки: медианный заработок активной птички (≥ 3 дней из 14) за день активности (без зарплаты, подарков админа и продаж) × RULES.priceDays = средняя цена вещи;
// если птички много накопили (в среднем больше 10 средних вещей) — чуть дороже; меняется не больше чем на 10 % в день
async function autoPrice(env, force = false) {
  const day = rigaDay(), cur = parseJ(await getMeta(env, 'price_level'), null);
  if (!force && cur && cur.day === day) return cur;
  const cat = await catalog(env, new Request('https://pigeonpolly.com/')), cp = cat.prices || {}, leg = new Set(cat.legend || []);
  const keys = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => k + '|' + v)).filter(x => !leg.has(x) && cp[x] > 0);
  const avgVal = keys.length ? keys.reduce((a, x) => a + cp[x] * catMul(x.split('|')[0]), 0) / keys.length : 0;
  let L = cur ? cur.L : 0;
  if (!L) { // первый запуск: уровень такой, чтобы средняя цена осталась как была
    const rows = (await env.DB.prepare('SELECT kind, item, price FROM shop WHERE price > 0').all()).results.filter(r => cp[r.kind + '|' + r.item] > 0 && !isLeg(r.kind, r.item));
    const was = rows.length ? rows.reduce((a, r) => a + r.price, 0) / rows.length : 0, val = rows.length ? rows.reduce((a, r) => a + cp[r.kind + '|' + r.item], 0) / rows.length : 0;
    L = was && val ? Math.max(0.2, Math.min(5, was / val)) : 1;
  }
  const since = now() - 14 * 86400;
  // активная птичка — зарабатывала хотя бы 3 разных дня из 14; её заработок — за один день активности
  const inc = (await env.DB.prepare("SELECT b.user_id, SUM(b.amount) AS s, COUNT(DISTINCT b.day) AS days, MAX(u.buttons) AS bal FROM button_log b JOIN users u ON u.id = b.user_id WHERE b.amount > 0 AND b.created_at >= ? AND b.kind NOT IN ('admin', 'salary', 'sell', 'welcome', 'holiday') AND u.banned = 0 GROUP BY b.user_id").bind(since).all()).results.filter(r => r.s > 0 && r.days >= 3);
  let income = 0, target = 0, Lt = L;
  if (inc.length >= 3 && avgVal > 0) {
    const ss = inc.map(r => r.s / r.days).sort((a, b) => a - b); income = ss[ss.length >> 1];
    target = income * RULES.priceDays;
    const avgBal = inc.reduce((a, r) => a + (r.bal || 0), 0) / inc.length;
    if (avgBal > 10 * avgVal * L) target *= 1.15;
    Lt = Math.max(0.2, Math.min(5, target / avgVal));
    L = L * Math.max(0.9, Math.min(1.1, Lt / L));
  }
  const out = { day, L: Math.round(L * 1000) / 1000, income: Math.round(income * 10) / 10, target: Math.round(target), active: inc.length, avg: Math.round(avgVal * L) };
  await setMeta(env, 'price_level', JSON.stringify(out)); PLEVEL = out;
  return out;
}
// один раз: всем вещам — ценность из каталога (site/assets/catalog.json → prices, считает tools/catalog.js)
// ежедневное пополнение: только закончившиеся вещи (остаток 0 или ещё нет в магазине), кроме легендарных, — до цели; остальные не трогаем
async function autoRestock(env, force = false) {
  if (!force && (!RULES.restockOn || (await getMeta(env, 'restock_day')) === rigaDay())) return null;
  const req = new Request('https://pigeonpolly.com/'), cat = await catalog(env, req), cp = cat.prices || {};
  await ensurePrices(env, req);
  const to = RULES.restockTo > 0 ? RULES.restockTo : STOCK.norm, keys = new Set();
  for (const [k, xs] of Object.entries(cat.items || {})) for (const v of xs) keys.add(k + '|' + v);
  for (const r of (await env.DB.prepare('SELECT kind, item FROM shop').all()).results) keys.add(r.kind + '|' + r.item);
  const list = [...keys].filter(k => !LEGEND.has(k) && !k.endsWith('|legend') && PPCanDo(...k.split('|')).shop).map(k => k.split('|')).filter(([k, v]) => GIFT_KINDS.includes(k) && v);
  const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(kind, item) DO UPDATE SET added_at = CASE WHEN shop.stock <= 0 THEN excluded.added_at ELSE shop.added_at END, stock = CASE WHEN shop.stock <= 0 THEN excluded.stock ELSE shop.stock END');
  const was = (await env.DB.prepare('SELECT COUNT(*) AS n FROM shop WHERE stock > 0').first()).n;
  for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(([k, v]) => st.bind(k, v, cp[k + '|' + v] || 30, to, now())));
  const filled = (await env.DB.prepare('SELECT COUNT(*) AS n FROM shop WHERE stock > 0').first()).n - was;
  await setMeta(env, 'restock_day', rigaDay()); await setMeta(env, 'restock_last', JSON.stringify({ day: rigaDay(), at: now(), to, items: filled }));
  return { to, items: filled };
}
// новые легендарные (их autoRestock не пополняет) — один раз в продажу: обычный запас легендарных, цена из каталога; метка в meta
async function seedLegends(env, tag, keys, n) { // n — сколько штук (обычные новые вещи — STOCK.norm), по умолчанию запас легендарных
  if (await getMeta(env, tag)) return;
  const cp = (await catalog(env, new Request('https://pigeonpolly.com/'))).prices || {};
  const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(kind, item) DO UPDATE SET stock = CASE WHEN shop.stock <= 0 THEN excluded.stock ELSE shop.stock END, added_at = excluded.added_at');
  await env.DB.batch(keys.map(k => { const [a, b] = k.split('|'); return st.bind(a, b, cp[k] || (n ? 30 : 600), n || STOCK.normLeg, now()); }));
  await setMeta(env, tag, String(now()));
}
// Новые вещи каталога — сразу в продажу (21.11.2026, просьба Алины): когда каталог меняется (подпись — число вещей и их ключи),
// всем обычным вещам без строки в shop ставится обычный запас по цене каталога. Уже проданные/закончившиеся не трогает — это autoRestock.
async function stockNew(env, req) {
  const cat = await catalog(env, req), cp = cat.prices || {}, keys = [];
  for (const [k, xs] of Object.entries(cat.items || {})) for (const v of xs) keys.push(k + '|' + v);
  if (!keys.length) return 0;
  let h = 0; for (const x of keys.join(',')) h = (h * 31 + x.charCodeAt(0)) | 0;
  const sig = keys.length + ':' + h;
  if ((await getMeta(env, 'stock_new_sig')) === sig) return 0;
  await ensurePrices(env, req);
  const to = RULES.restockTo > 0 ? RULES.restockTo : STOCK.norm, have = new Set((await env.DB.prepare('SELECT kind, item FROM shop').all()).results.map(r => r.kind + '|' + r.item));
  const list = keys.filter(k => !have.has(k) && !LEGEND.has(k) && !k.endsWith('|legend') && PPCanDo(...k.split('|')).shop).map(k => k.split('|')).filter(([k, v]) => GIFT_KINDS.includes(k) && v);
  const st = env.DB.prepare('INSERT OR IGNORE INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?)');
  for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(([k, v]) => st.bind(k, v, cp[k + '|' + v] || 30, to, now())));
  await setMeta(env, 'stock_new_sig', sig);
  return list.length;
}
async function ensurePrices(env, req) {
  if (await env.DB.prepare("SELECT value FROM meta WHERE key = 'prices_v1'").first()) return;
  const cat = await catalog(env, req), list = Object.entries(cat.prices || {});
  if (!list.length) return;
  const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock) VALUES (?, ?, ?, 0) ON CONFLICT(kind, item) DO UPDATE SET price = excluded.price');
  for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(([k, p]) => { const j = k.indexOf('|'); return st.bind(k.slice(0, j), k.slice(j + 1), p); }));
  await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('prices_v1', ?)").bind(String(now())).run();
}
const copies = async (env, uid, kind, item) => (await env.DB.prepare("SELECT COUNT(*) AS n FROM gifts WHERE user_id = ? AND kind = ? AND item = ? AND status IN ('bag', 'new')").bind(uid, kind, item).first()).n;
const rigaDay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' }); // сутки по Риге
async function award(env, uid, kind, ref, amount) {
  const r = await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(uid, kind, String(ref), amount, rigaDay(), now()).run();
  if (!r.meta.changes) return 0;
  await env.DB.prepare('UPDATE users SET buttons = COALESCE(buttons, 0) + ? WHERE id = ?').bind(amount, uid).run();
  let extra = 0;
  if (amount > 0 && SEED_GAMES.includes(kind)) {
    const dish = RULES.cookOn ? await dishOf(env, uid).catch(e => { healthErr(env, 'dish', e); return null; }) : null; // блюдо с кухни (этап 89): ±% пуговок, чаще семечко
    extra = dishBonus(dish, kind, amount);
    if (extra) {
      const q = await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(uid, 'dish', kind + ':' + ref, extra, rigaDay(), now()).run();
      if (q.meta.changes) await env.DB.prepare('UPDATE users SET buttons = MAX(0, COALESCE(buttons, 0) + ?) WHERE id = ?').bind(extra, uid).run(); else extra = 0;
    }
    const R2 = dish && dish.t === 'seed' ? { ...RULES, gardenDropPct: Math.min(100, RULES.gardenDropPct * (1 + dish.pct / 100)) } : RULES;
    await gardenDrop(env, uid, kind, R2, rigaDay()).catch(e => console.error('seed', e)); // иногда — семечко для огорода (этап 23)
  }
  return amount + extra;
}
const SEED_GAMES = ['game', 'potion', 'pan', 'titos', 'shift']; // награды игр, за которые может выпасть семечко (и жуки Титоса — в stamp)
// комментарий: пуговки только за первые три в сутки
async function awardComment(env, uid, commentId) {
  const n = (await env.DB.prepare("SELECT COUNT(*) AS n FROM button_log WHERE user_id = ? AND kind = 'comment' AND day = ?").bind(uid, rigaDay()).first()).n;
  return n < BTN.commentsPerDay ? award(env, uid, 'comment', commentId, BTN.comment) : 0;
}
// пуговки за бейджи: за каждый уровень серии и особый бейдж — один раз (в том числе за полученные раньше)
async function awardBadges(env, uid, best, badges) {
  const want = [...Object.entries(BTN.levels).filter(([d]) => best >= +d).map(([d, n]) => ['lv' + d, n]),
    ...badges.filter(k => BTN.badges[k]).map(k => [k, BTN.badges[k]]), ...badges.filter(k => /^mt\d{4}-\d\d(-\d\d_\d{4}-\d\d-\d\d)?$/.test(k)).map(k => [k, BTN.badges.mtheme])];
  if (!want.length) return { total: 0, got: [] };
  const have = new Set((await env.DB.prepare("SELECT ref FROM button_log WHERE user_id = ? AND kind = 'badge'").bind(uid).all()).results.map(r => r.ref));
  let total = 0; const got = [];
  for (const [ref, n] of want) if (!have.has(ref)) { const a = await award(env, uid, 'badge', ref, n); if (a) { total += a; got.push(ref); } }
  return { total, got };
}
// разовое начисление за прошлое (октябрь 2026): каждому — за все бейджи, за каждый загруженный рисунок и за «Выбор Полли».
// Считается в памяти из трёх запросов, записи — пачками (INSERT OR IGNORE: повторно не начислит), баланс = сумма журнала.
async function backfillButtons(env) {
  const users = (await env.DB.prepare("SELECT * FROM users WHERE banned = 0 AND nick IS NOT NULL AND nick != ''").all()).results;
  const posts = (await env.DB.prepare('SELECT user_id, id, day, bw, ai, tod, picked, created_at FROM posts').all()).results;
  const byUser = new Map(); for (const x of posts) (byUser.get(x.user_id) || byUser.set(x.user_id, []).get(x.user_id)).push(x);
  const pickUser = Number(await getMeta(env, 'pick_user'));
  const day = rigaDay(), t = now(), ins = [];
  const add = (uid, kind, ref, amount) => ins.push(env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(uid, kind, String(ref), amount, day, t));
  for (const u of users) {
    const ps = byUser.get(u.id) || [];
    const best = mergedBest(u, streakDays(ps)), badges = mergedBadges(u, ps).filter(b => b !== 'pick_past' || pickUser !== u.id);
    for (const [d, n] of Object.entries(BTN.levels)) if (best >= +d) add(u.id, 'badge', 'lv' + d, n);
    for (const k of badges) if (BTN.badges[k]) add(u.id, 'badge', k, BTN.badges[k]);
    for (const x of ps) { add(u.id, 'upload', x.day, BTN.upload); if (x.picked) add(u.id, 'pick', x.id, BTN.pick); }
  }
  for (let i = 0; i < ins.length; i += 80) await env.DB.batch(ins.slice(i, i + 80));
  await env.DB.prepare('UPDATE users SET buttons = MAX(0, (SELECT COALESCE(SUM(amount), 0) FROM button_log b WHERE b.user_id = users.id))').run();
  await setMeta(env, 'buttons_backfill', String(t));
  return { users: users.length, records: ins.length };
}
// что уже получено сегодня — для списка условий в профиле
async function buttonStatus(env, u) {
  const day = rigaDay();
  const rows = (await env.DB.prepare('SELECT kind, COUNT(*) AS n FROM button_log WHERE user_id = ? AND day = ? GROUP BY kind').bind(u.id, day).all()).results;
  const got = Object.fromEntries(rows.map(r => [r.kind, r.n]));
  const invited = (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE referrer = ?').bind(u.id).first()).n;
  return { buttons: u.buttons || 0, daily: !!got.daily, upload: !!got.upload, comments: got.comment || 0, invited, rules: BTN };
}
// ---------- карточка дня (этап 13 А): задания на сегодня, штампы, бонус за dayBonusNeed штампов ----------
// задание: id, название [en, ru, lv], ссылка, вкл. ли сейчас. Сделано ли — по журналу пуговок за сутки (button_log.day) или по штампу (kind 'stamp', ref 'день:id')
const TASKS = [
  { id: 'daily', n: ['Visit the site', 'Зайти на сайт', 'Ienākt vietnē'], url: '/' },
  { id: 'draw', n: ['Drawing of the day', 'Рисунок дня', 'Dienas zīmējums'], url: '/challenge/' },
  { id: 'comment', n: ['Comment in the blog', 'Комментарий в блоге', 'Komentārs blogā'], url: '/blog/' },
  { id: 'rain', n: ['Button Rain', 'Пуговичный дождь', 'Pogu lietus'], url: '/rain/', on: () => RULES.gameOn },
  { id: 'potion', n: ['Brew a potion', 'Сварить зелье', 'Izvārīt dziru'], url: '/potions/', on: () => RULES.potionOn },
  { id: 'pan', n: ['Bake pancakes', 'Испечь блины', 'Izcept pankūkas'], url: '/pancakes/', on: () => RULES.panOn },
  { id: 'titos', n: ['Solve a Titos case', 'Раскрыть дело Титоса', 'Atrisināt Tito lietu'], url: '/titos/' },
  { id: 'bugs', n: ['Catch the bugs', 'Поймать жуков', 'Noķert blaktis'], url: '/titos/#bugs' },
  { id: 'advent', n: ['Advent window', 'Окошко адвента', 'Adventes lodziņš'], url: '/advent/', on: (t) => t.month === 12 },
];
// штамп за то, что не платит пуговками («Жуки», дело Титоса): одна запись на (птичка, день, задание)
// five — день, когда штампов хватило на бонус дня (для редкого семечка огорода)
async function stamp(env, uid, task) {
  const r = await env.DB.prepare("INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, 'stamp', ?, 0, ?, ?)").bind(uid, rigaDay() + ':' + task, rigaDay(), now()).run();
  if (r.meta.changes && task === 'bugs') await gardenDrop(env, uid, 'bugs', RULES, rigaDay()).catch(e => console.error('seed', e));
}
async function dayCard(env, req, u, L, withLog) {
  const day = rigaDay(), t = adventNow(req, env), gp = gamePrices(await gameUnit(env)), unit = await gameUnit(env);
  const rows = (await env.DB.prepare('SELECT kind, ref, amount, created_at FROM button_log WHERE user_id = ? AND day = ?').bind(u.id, day).all()).results;
  const cnt = k => rows.filter(r => r.kind === k).length, stamped = k => rows.some(r => r.kind === 'stamp' && r.ref === day + ':' + k);
  // когда поставлен штамп (сек): по нему браузер узнаёт свежие штампы и показывает тост «Штамп!»
  const at = (...ks) => Math.min(...rows.filter(r => ks.includes(r.kind) || r.kind === 'stamp' && ks.some(k => r.ref === day + ':' + k)).map(r => r.created_at || 0), Infinity);
  const tr = await env.DB.prepare('SELECT * FROM titos WHERE user_id = ?').bind(u.id).first().catch(() => null);
  const ts = titosState(tr, RULES, { rigaDay }), cases = (await env.DB.prepare('SELECT COUNT(*) AS n FROM titos_cases').first().catch(() => null) || {}).n || 0;
  const [y, m, d] = day.split('-').map(Number), tomorrow = rigaMs(y, m, d + 1);
  const adv = t.day ? (await env.DB.prepare('SELECT created_at FROM advent_open WHERE user_id = ? AND year = ? AND day = ?').bind(u.id, t.year, t.day).first()) : null;
  const tl = (ts.level || 0) + 1, cmt = cnt('comment');
  const st = {
    daily: { done: cnt('daily') > 0, reward: BTN.daily, at: at('daily') },
    draw: { done: cnt('upload') > 0, reward: BTN.upload, at: at('upload') },
    comment: { done: cmt > 0, reward: BTN.comment, at: at('comment'), prog: [Math.min(cmt, BTN.commentsPerDay), BTN.commentsPerDay] },
    rain: { done: cnt('game') > 0, reward: gp.level, at: at('game') },
    potion: { done: cnt('potion') > 0, reward: gp.p1, at: at('potion') },
    pan: { done: cnt('pan') > 0, reward: btnOf(RULES.panLevelPct, unit), at: at('pan') }, // «Блинная Полли»: хоть один пройденный уровень
    // дело: новое раскрытое за сутки; ждёт — нет кофе на старт (до следующей чашки) или все дела раскрыты (новое появится само)
    titos: { done: stamped('titos') || cnt('titos') > 0, at: at('titos'), reward: RULES.titosOn ? btnOf(RULES.titosLevelPct, unit) * (1 + Math.floor((tl - 1) / 10)) : 0,
      wait: ts.level >= cases && cases ? -1 : !ts.run && ts.coffee < RULES.titosStartCups ? ts.next : null, cups: [ts.coffee, ts.max] }, // cups — для хаба /games/ («☕ 7/10»)
    bugs: { done: stamped('bugs'), at: at('bugs'), coffee: RULES.titosBugsCups, wait: ts.bugsLeft ? null : ts.bugsNext, next: ts.bugsNext },
    advent: { done: !!adv, at: adv ? adv.created_at : 0, reward: ADVENT_SPECIAL.includes(t.day) ? BTN.adventSpecial : BTN.advent },
  };
  const pre = ['', '/ru', '/lv'][L];
  const tasks = TASKS.filter(x => !x.on || x.on(t)).map(x => ({ id: x.id, name: x.n[L], url: pre + x.url, ...st[x.id], at: st[x.id].done && st[x.id].at < Infinity ? st[x.id].at : 0, wait: st[x.id].done ? tomorrow : st[x.id].wait || null }));
  const done = tasks.filter(x => x.done).length, need = Math.min(RULES.dayBonusNeed, tasks.length), amount = btnOf(RULES.dayBonusPct, unit);
  // бонус: раз в сутки, когда штампов набралось dayBonusNeed (ref = день — второй раз не начислится)
  let got = cnt('daybonus') > 0, just = 0;
  if (done >= need && u.nick && !rows.some(r => r.kind === 'stamp' && r.ref === day + ':five')) await stamp(env, u.id, 'five');
  if (!got && done >= need && amount > 0 && u.nick && !u.banned) { just = await award(env, u.id, 'daybonus', day, amount); got = true; }
  const earned = rows.filter(r => r.amount > 0 && !['admin', 'salary', 'sell', 'welcome'].includes(r.kind)).reduce((a, r) => a + r.amount, 0) + just;
  // ближайший бейдж: следующий уровень серии (по рекорду), сколько дней текущей серии до него
  const posts = (await env.DB.prepare('SELECT day, ai FROM posts WHERE user_id = ?').bind(u.id).all()).results, days = streakDays(posts);
  const best = mergedBest(u, days), cur = streaks(days).current, nd = Object.keys(BTN.levels).map(Number).sort((a, b) => a - b).find(x => x > best);
  const out = { day, tasks, done, bonus: { need, of: Math.max(RULES.dayBonusOf, tasks.length), amount, got, just }, earned, buttons: (u.buttons || 0) + just, nextAt: tomorrow, now: Date.now(),
    friend: BTN.friend, badge: nd ? { d: nd, left: Math.max(1, nd - cur), reward: BTN.levels[nd] } : null };
  if (withLog) out.log = (await env.DB.prepare("SELECT kind, ref, amount, created_at FROM button_log WHERE user_id = ? AND amount != 0 ORDER BY id DESC LIMIT 40").bind(u.id).all()).results;
  return out;
}
const randomHex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
// ---------- копия картинок: MEDIA (pigeonpolly-media) → MEDIA_BACKUP (pigeonpolly-backup), только новые, по 50 за запуск; из копии ничего не удаляется ----------
const BACKUP_PREFIXES = ['blog/', 'art/', 'cards/', 'howto/'];
// r2Try — повтор при разовых сбоях R2 (например «internal error 10001»): 3 попытки, пауза 1 и 3 с
async function r2Try(fn, tries = 3) { for (let i = 0; ; i++) { try { return await fn(); } catch (e) { if (i >= tries - 1) throw e; await new Promise(r => setTimeout(r, i ? 3000 : 1000)); } } }
async function r2Keys(bucket, prefix) { const keys = []; let cursor; do { const r = await r2Try(() => bucket.list({ prefix, cursor })); keys.push(...r.objects.map(o => o.key)); cursor = r.truncated ? r.cursor : null; } while (cursor); return keys; }
async function mediaBackup(env, max = 50) {
  if (!env.MEDIA || !env.MEDIA_BACKUP) return { copied: 0, left: 0 };
  let copied = 0, left = 0;
  for (const prefix of BACKUP_PREFIXES) {
    const have = new Set(await r2Keys(env.MEDIA_BACKUP, prefix));
    for (const k of (await r2Keys(env.MEDIA, prefix)).filter(k => !have.has(k))) {
      if (copied >= max) { left++; continue; }
      const ok = await r2Try(async () => { const obj = await env.MEDIA.get(k); if (!obj) return false; await env.MEDIA_BACKUP.put(k, obj.body, { httpMetadata: obj.httpMetadata }); return true; });
      if (!ok) continue;
      copied++;
    }
  }
  await setMeta(env, 'media_backup', JSON.stringify({ at: Date.now(), copied, left }));
  return { copied, left };
}

// ---------- 🩺 сбои: ошибки записываются в meta health_log (последние 60), админу приходит письмо ----------
// новые ошибки — не чаще раза в сутки; по понедельникам (Рига) ещё проверка картинок блога (blogImgCheck) и автокопии в Google Drive (meta backup_seen)
async function healthErr(env, where, e) {
  console.error(where, e);
  try {
    const log = parseJ(await getMeta(env, 'health_log'), []) || [];
    const msg = String((e && e.message) || e).slice(0, 300), last = log[log.length - 1];
    if (last && last.w === where && last.m === msg) { last.n = (last.n || 1) + 1; last.at = Date.now(); } // одна и та же ошибка подряд — счётчиком
    else log.push({ at: Date.now(), w: String(where).slice(0, 120), m: msg, n: 1 });
    await setMeta(env, 'health_log', JSON.stringify(log.slice(-60)));
  } catch (x) { /* база недоступна — остаётся только лог Cloudflare */ }
}
async function healthMail(env) {
  if (!mailOn(env)) return;
  const day = rigaDay(), monday = new Date(day + 'T12:00:00Z').getUTCDay() === 1;
  if ((await getMeta(env, 'health_mail_day')) === day) return;
  const since = Number(await getMeta(env, 'health_mail_at')) || 0;
  const errs = (parseJ(await getMeta(env, 'health_log'), []) || []).filter(x => x.at > since);
  const parts = [];
  if (errs.length) parts.push('⚠️ Ошибки на сайте:\n' + errs.map(x => `• ${new Date(x.at).toLocaleString('ru-RU', { timeZone: 'Europe/Riga' })} — ${x.w}${x.n > 1 ? ` (×${x.n})` : ''}\n  ${x.m}`).join('\n'));
  if (monday && (await getMeta(env, 'health_week_day')) !== day) {
    await setMeta(env, 'health_week_day', day);
    const r = await blogImgCheck(env, 0), bad = r.posts.filter(x => x.missing || x.dead || x.foreign);
    if (bad.length) parts.push(`🖼 В блоге не открываются картинки (${bad.length}):\n` + bad.map(x => `• ${x.title} — не видно ${x.missing + x.dead + x.foreign} из ${x.total}\n  https://www.pigeonpolly.com/blog-editor/#${x.id}`).join('\n') + '\nВсё сразу: редактор блога → «🖼 Проверить картинки».');
    // место: Cloudflare R2 — бесплатно 10 ГБ, GitHub — репозиторию комфортно до ~5 ГБ; письмо, если занято больше половины
    let size = 0; // 10 ГБ бесплатно — на весь аккаунт, оба хранилища вместе
    for (const b of [env.MEDIA, env.MEDIA_BACKUP].filter(Boolean)) { let cursor; do { const r = await b.list({ cursor, limit: 1000 }); size += r.objects.reduce((a, o) => a + (o.size || 0), 0); cursor = r.truncated ? r.cursor : null; } while (cursor); }
    await setMeta(env, 'r2_size', String(size));
    if (size > 5e9) parts.push(`📦 Хранилища Cloudflare заняты на ${(size / 1e9).toFixed(1)} ГБ из 10 ГБ бесплатных.`);
    const mb = parseJ(await getMeta(env, 'media_backup'), null);
    if (env.MEDIA && !env.MEDIA_BACKUP) parts.push('🗄 Второе хранилище картинок (pigeonpolly-backup) не подключено — копия картинок не делается.');
    else if (!mb || Date.now() - mb.at > 2 * 86400000) parts.push('🗄 Копия картинок во второе хранилище не делалась больше двух суток.');
    const gh = await fetch('https://api.github.com/repos/pigeonpolly/website', { headers: { 'User-Agent': 'pigeonpolly-health', Accept: 'application/vnd.github+json' } }).then(r => r.ok ? r.json() : null).catch(() => null);
    if (gh && gh.size) { await setMeta(env, 'github_size', String(gh.size * 1024)); if (gh.size * 1024 > 2.5e9) parts.push(`📦 Репозиторий сайта на GitHub — ${(gh.size / 1048576).toFixed(1)} ГБ (комфортно до ~5 ГБ).`); }
    const seen = Number(await getMeta(env, 'backup_seen')) || 0;
    if (now() - seen > 9 * 86400) parts.push(`💾 Автокопия в Google Drive ${seen ? 'не приходила с ' + new Date(seen * 1000).toLocaleDateString('ru-RU') : 'ещё ни разу не приходила'}. Кабинет → «⚙️ Сервис» → «Копии» → «🔁 Автокопия в Google Drive»: вставить скрипт заново и запустить setup.`);
  }
  if (!parts.length) return;
  const sec = await loadSec(env).catch(() => ({ ids: [] }));
  const users = (await env.DB.prepare('SELECT id, email, sub FROM users WHERE email IS NOT NULL').all()).results;
  const to = [];
  for (const u of users) if ((sec.ids || []).includes(u.id) || (!sec.emailOff && !String(u.sub || '').startsWith('pw:') && ADMIN_HASHES.includes(await sha256(u.email.toLowerCase())))) to.push(u.email);
  let ok = false;
  for (const e of [...new Set(to)]) ok = (await sendMail(env, e, '🩺 pigeonpolly.com: что-то не работает', `Привет!\n\nСайт сам проверил себя и нашёл проблемы:\n\n${parts.join('\n\n')}\n\nПерешли это письмо Claude — он разберётся.\n\npigeonpolly.com`)).ok || ok;
  if (ok) { await setMeta(env, 'health_mail_day', day); await setMeta(env, 'health_mail_at', String(Date.now())); }
}

async function sha256(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// ---------- посетители (своя статистика вместо непонятной Cloudflare) ----------
// страница сама шлёт POST /api/hit {p: путь, r: откуда пришли, u: utm-метки, w: ширина экрана, t: сенсорный экран}; без cookie, IP не сохраняем
const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|preview|externalhit|python|curl|wget|httpclient|monitor|scan/i;
const SOURCES = [ // [название, регулярка по адресу сайта-источника или utm_source]
  ['Google', /(^|\.)google\./], ['Bing', /(^|\.)bing\.com$/], ['Yandex', /(^|\.)ya(ndex)?\.(ru|com|lv|by|kz)$/], ['DuckDuckGo', /duckduckgo/], ['Другие поисковики', /ecosia|yahoo|qwant|brave\.com|startpage|search\./],
  ['Instagram', /instagram|^ig$/], ['Facebook', /facebook|^fb$|fb\.me/], ['Pinterest', /pinterest|pin\.it/], ['TikTok', /tiktok/], ['Threads', /threads\.(net|com)/],
  ['LinkedIn', /linkedin|lnkd\.in/], ['Telegram', /telegram|^t\.me$/], ['YouTube', /youtube|youtu\.be/], ['Patreon', /patreon/], ['X (Twitter)', /^(x\.com|t\.co|twitter\.com)$/],
  ['VK', /(^|\.)vk\.(com|ru)$/], ['Reddit', /reddit/], ['ChatGPT и др. ИИ', /chatgpt|openai|perplexity|claude\.ai|gemini\.google|copilot/], ['Почта', /mail\.|outlook|gmail/],
];
const sourceOf = host => (SOURCES.find(([, re]) => re.test(host)) || ['Другие сайты'])[0];
const utmSource = us => { const s = sourceOf(us); return s === 'Другие сайты' ? us : s; };
function uaInfo(ua, w, touch) {
  const os = /iPhone|iPod/.test(ua) ? 'iPhone (iOS)' : /iPad/.test(ua) || (/Macintosh/.test(ua) && touch) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows'
    : /CrOS/.test(ua) ? 'ChromeOS' : /Macintosh|Mac OS X/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Другое';
  const tablet = os === 'iPad' || (/Android/.test(ua) && !/Mobile/.test(ua)) || /Tablet/.test(ua);
  const device = tablet ? 'Планшет' : /Mobi|iPhone|Android/.test(ua) || (touch && w && w < 800) ? 'Телефон' : 'Компьютер';
  const browser = /Instagram/.test(ua) ? 'Instagram (внутри приложения)' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook (внутри приложения)' : /Pinterest/i.test(ua) ? 'Pinterest (внутри приложения)'
    : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? 'TikTok (внутри приложения)' : /Telegram/i.test(ua) ? 'Telegram (внутри приложения)' : /LinkedInApp/.test(ua) ? 'LinkedIn (внутри приложения)'
    : /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /YaBrowser/.test(ua) ? 'Яндекс Браузер'
    : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Другой';
  return { os, device, browser };
}
async function hit(req, env) {
  const ok = new Response(null, { status: 204 });
  const ua = req.headers.get('user-agent') || '';
  if (!ua || BOT_RE.test(ua)) return ok;
  let b; try { b = JSON.parse(await req.text()); } catch (e) { return ok; }
  const path = String(b.p || '/').slice(0, 200).split(/[?#]/)[0];
  if (/^\/(admin|blog-editor)\b/.test(path)) return ok;
  const u = await currentUser(req, env).catch(() => null);
  if (u && await isAdmin(u, env)) return ok; // свои заходы Алины не считаем
  const site = new URL(req.url).hostname.replace(/^www\./, '');
  let ref = ''; try { ref = b.r ? new URL(String(b.r)).hostname.replace(/^www\./, '').toLowerCase() : ''; } catch (e) { /* не адрес */ }
  if (ref === site || ref === 'pigeonpolly.com' || ref === 'localhost') ref = 'self';
  const utm = b.u && typeof b.u === 'object' ? b.u : {};
  const us = String(utm.source || '').toLowerCase().slice(0, 60), campaign = String(utm.campaign || '').slice(0, 80) || null;
  const info = uaInfo(ua, Number(b.w) || 0, !!b.t);
  // откуда пришёл: utm-метка → сайт-источник → приложение (Instagram и Facebook часто прячут адрес) → «напрямую»
  let src = null, entry = 0;
  if (us) { src = utmSource(us); entry = 1; }
  else if (ref && ref !== 'self') { src = sourceOf(ref); entry = 1; }
  else if (ref !== 'self') { const app = info.browser.match(/^(Instagram|Facebook|Pinterest|TikTok|Telegram|LinkedIn) \(/); src = app ? app[1] : 'Напрямую'; entry = 1; }
  let salt = await getMeta(env, 'visit_salt');
  if (!salt) { salt = randomHex(16); await setMeta(env, 'visit_salt', salt); }
  const day = rigaDay();
  const vid = (await sha256(salt + day + (req.headers.get('cf-connecting-ip') || '') + ua)).slice(0, 16);
  if (b.o) { await outClick(env, b, day, now(), vid); return ok; } // нажатие на ссылку наружу (Amazon) — не просмотр страницы
  if (b.e === 'read') { await readHit(env, b, day, now(), vid); return ok; } // сколько прочитали статью (worker/analytics.js)
  if (b.e === 't') { await stayHit(env, b, day, now(), vid); return ok; } // сколько секунд страница была на экране (worker/analytics.js)
  let rpath = null; // с какой страницы нашего сайта перешли
  if (ref === 'self') try { rpath = new URL(String(b.r)).pathname.slice(0, 200); } catch (e) { /* не адрес */ }
  const lang = /^\/ru(\/|$)/.test(path) ? 'RU' : /^\/lv(\/|$)/.test(path) ? 'LV' : 'EN';
  const vk = Number.isInteger(b.k) && b.k > 0 ? Math.min(b.k, 9999) : null; // в который по счёту день браузер на сайте (localStorage, без id)
  await env.DB.prepare('INSERT INTO visits (day, ts, vid, entry, path, lang, src, ref, campaign, device, os, browser, country, rpath, vk, member) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(day, now(), vid, entry, path, lang, src, ref && ref !== 'self' ? ref.slice(0, 80) : null, campaign, info.device, info.os, info.browser, (req.cf && req.cf.country) || null, rpath, vk, u ? 1 : 0).run();
  return ok;
}

// ---------- сессия ----------
function cookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
const sessionCookie = (token, maxAge) => `pp_s=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
const VIP_VIDEOS = [{ id: 'PaypNmVZFOw', key: 'review' }]; // VIP-видео для вошедших (/api/v2/vip, site/assets/v2.js)
async function currentUser(req, env) {
  const token = cookie(req, 'pp_s');
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const u = await env.DB.prepare(`SELECT u.*, s.token AS _tok, s.pin_ok AS _pin_ok FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?`)
    .bind(token, now()).first();
  // «был недавно» для стаи на главной: обновляем не чаще раза в 10 минут
  if (u && (u.last_seen || 0) < now() - 600) await env.DB.prepare('UPDATE users SET last_seen = ? WHERE id = ?').bind(now(), u.id).run();
  return u;
}
// /members/… — статические файлы только для вошедших (site/members/, docs/coloring.md); гостю — на /learn/?c=<id> с окном входа
async function membersFile(req, env, url) {
  const id = (url.pathname.match(/\/([\w-]+)\.\w+$/) || [])[1] || '';
  const back = Response.redirect(new URL('/learn/' + (id ? '?c=' + id : '') + '#signin', url.origin).toString(), 302);
  if (!env.DB) return back;
  const u = await currentUser(req, env).catch(() => null);
  if (!u || u.banned) return back;
  const r = await env.ASSETS.fetch(req), h = new Headers(r.headers);
  h.set('cache-control', 'private, no-store');
  return new Response(r.body, { status: r.status, headers: h });
}
async function needUser(req, env) {
  const u = await currentUser(req, env);
  if (!u) fail(401, 'login');
  if (u.banned) fail(403, 'banned');
  return u;
}
// ---------- защита админки (12.10.2026) ----------
// Админ = почта из ADMIN_HASHES (если её не отключил код восстановления) или id из meta admin_ids (кто вошёл кодом восстановления).
// Если задан PIN (meta admin_pin), админские права работают только в сессии, где PIN введён (sessions.pin_ok = 1).
let SEC = { at: 0, pin: '', ids: [], emailOff: false };
async function loadSec(env, force) {
  if (!force && Date.now() - SEC.at < 15000) return SEC;
  const run = (async () => {
    const [pin, ids, off] = await Promise.all(['admin_pin', 'admin_ids', 'admin_email_off'].map(k => getMeta(env, k).catch(() => null)));
    SEC = { at: Date.now(), pin: pin || '', ids: parseJ(ids, []) || [], emailOff: off === '1' };
    return SEC;
  })();
  return run; // ожидание не делим между запросами (см. ensureSchema)
}
async function adminIdentity(u, env) { // «это Алина» — без учёта PIN
  if (!u) return false;
  if (env.DEV_FAKE_LOGIN === '1' && u.sub === 'dev:admin') return true;
  const sec = await loadSec(env);
  if (sec.ids.includes(u.id)) return true;
  return !sec.emailOff && !!u.email && !String(u.sub || '').startsWith('pw:') && ADMIN_HASHES.includes(await sha256(u.email.toLowerCase())); // почта аккаунта с паролем не подтверждена — не в счёт
}
// для пользователя из сессии (есть _tok) нужен ещё введённый PIN; для чужих записей users — только «кто это»
const isAdmin = async (u, env) => {
  if (!(await adminIdentity(u, env))) return false;
  if (u._tok === undefined) return true;
  return !(await loadSec(env)).pin || u._pin_ok === 1;
};
// PIN хранится как PBKDF2 (соль + 100 000 итераций — больше Cloudflare Workers не разрешает)
async function pinHash(pin, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
// неудачные попытки (PIN, код восстановления): 5 подряд — замок на час
async function secLocked(env, k) { const f = parseJ(await getMeta(env, k), null); return f && f.n >= 5 && Date.now() - f.at < 3600000 ? Math.ceil((3600000 - (Date.now() - f.at)) / 60000) : 0; }
async function secFail(env, k) { const f = parseJ(await getMeta(env, k), null) || { n: 0, at: 0 }; const n = Date.now() - f.at > 3600000 ? 1 : f.n + 1; await setMeta(env, k, JSON.stringify({ n, at: Date.now() })); }
const RC_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // без похожих 0/O, 1/I
const rcNorm = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// ---------- Google ID token ----------
let jwks = null, jwksAt = 0;
const b64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function verifyGoogle(token, env) {
  const [h, p, s] = String(token).split('.');
  if (!h || !p || !s) fail(400, 'token');
  const header = JSON.parse(new TextDecoder().decode(b64url(h)));
  const payload = JSON.parse(new TextDecoder().decode(b64url(p)));
  if (!jwks || Date.now() - jwksAt > 3600e3) {
    jwks = (await (await fetch('https://www.googleapis.com/oauth2/v3/certs')).json()).keys; jwksAt = Date.now();
  }
  const jwk = jwks.find(k => k.kid === header.kid);
  if (!jwk) fail(400, 'token');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(s), new TextEncoder().encode(h + '.' + p));
  if (!ok || payload.aud !== env.GOOGLE_CLIENT_ID || !['accounts.google.com', 'https://accounts.google.com'].includes(payload.iss)
    || payload.exp < now() || !payload.sub) fail(400, 'token');
  return { sub: 'g:' + payload.sub, email: payload.email_verified ? payload.email : null };
}

// ---------- серии ----------
const dayNum = d => Math.round(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5);
const utcToday = () => Math.floor(Date.now() / 864e5);
function streaks(days) {
  const n = [...new Set(days.map(dayNum))].sort((a, b) => b - a);
  let best = 0, run = 0;
  for (let i = 0; i < n.length; i++) { run = i && bridged(n[i - 1], n[i]) ? run + 1 : 1; best = Math.max(best, run); }
  let current = 0;
  if (n.length && bridged(utcToday(), n[0])) { current = 1; while (current < n.length && bridged(n[current - 1], n[current])) current++; }
  return { current, best };
}

// день ЭКСТРА — та же формула, что в site/assets/challenge-theme.js
function rngFor(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  let a = h >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
// день ЭКСТРА = день свободы: своя тема или свой референс; если ничего не загрузить, серия не сгорает.
// До сентября 2026 включительно — старая формула; октябрь 2026 — 12-е; дальше — случайный день не ближе 20 дней к прошлому.
const extraMemo = {};
function extraDay(y, m) {
  const key = y * 12 + m; if (extraMemo[key]) return extraMemo[key];
  const days = new Date(y, m + 1, 0).getDate(), rm = rngFor('extra-' + y + '-' + m);
  let v = 1 + Math.floor(rm() * days);
  if (key === 2026 * 12 + 9) v = 12;
  else if (key > 2026 * 12 + 9) {
    const py = m ? y : y - 1, pm = m ? m - 1 : 11, prev = extraDay(py, pm), pdays = new Date(py, pm + 1, 0).getDate();
    const lo = Math.max(1, 20 - (pdays - prev));
    v = lo + Math.floor(rm() * (days - lo + 1));
  }
  return (extraMemo[key] = v);
}
// день свободы по номеру дня (dayNum): если в этот день ничего не загружено, серия не прерывается
const isExtraNum = n => { const d = new Date(n * 864e5); return d.getUTCDate() === extraDay(d.getUTCFullYear(), d.getUTCMonth()); };
const bridged = (a, b) => { for (let x = b + 1; x < a; x++) if (!isExtraNum(x)) return false; return true; }; // между днями b < a только дни свободы
function badgesOf(posts, months = []) {
  const got = new Set();
  for (const p of posts) {
    const y = +p.day.slice(0, 4), m = +p.day.slice(5, 7) - 1, d = +p.day.slice(8, 10);
    if (p.bw) got.add('bw');
    if (p.ai === 1) got.add('robot'); // 1 — пометил сам автор (2 — пометила Алина, бейджа за это нет)
    if (m === 0 && d === 23) got.add('bday');
    if (d === extraDay(y, m) || (y === 2026 && m === 9 && d === 2)) got.add('extra'); // 2.10.2026 — день ЭКСТРА до переноса на 12-е
  }
  const sorted = [...posts].sort((a, b) => a.day < b.day ? -1 : 1);
  // «Через денёк»: 15 загрузок подряд, каждая ровно через день (≈ месяц)
  const n = [...new Set(sorted.map(p => dayNum(p.day)))];
  for (let i = 1, run = 1; i < n.length; i++) { run = n[i] - n[i - 1] === 2 ? run + 1 : 1; if (run >= RULES.cond.alt) { got.add('alt'); break; } }
  // «Как по часам»: 10 загрузок подряд в пределах одного часа (по кругу суток)
  const tods = sorted.map(p => p.tod);
  const CL = RULES.cond.clock;
  for (let i = 0; i + CL <= tods.length; i++) {
    const w = tods.slice(i, i + CL);
    if (w.some(t => t == null)) continue;
    const s = [...w].sort((a, b) => a - b);
    let gap = s[0] + 1440 - s[s.length - 1];
    for (let j = 1; j < s.length; j++) gap = Math.max(gap, s[j] - s[j - 1]);
    if (1440 - gap <= RULES.cond.clockWin) { got.add('clock'); break; }
  }
  // «Каждый месяц»: работы в 3 календарных месяцах подряд
  const ms = [...new Set([...months, ...posts.map(p => p.day.slice(0, 7))])].map(k => +k.slice(0, 4) * 12 + +k.slice(5, 7) - 1).sort((a, b) => a - b);
  for (let i = 1, run = 1; i < ms.length; i++) { run = ms[i] - ms[i - 1] === 1 ? run + 1 : 1; if (run >= RULES.cond.monthly) { got.add('monthly'); break; } }
  return got;
}
// рекорд и бейджи пользователя: из его работ + сохранённое после прошлых очисток
const mergedBest = (u, days) => Math.max(u.best || 0, streaks(days).best);
const monthsOf = u => String(u.months || '').split(',').filter(Boolean);
// работ по месяцам: "2026-10:3,2026-11:2" — хранится в профиле, очистка картинок её не трогает
const VETERAN_MONTHS = 36, VETERAN_PER_MONTH = 2;
const mcountOf = u => Object.fromEntries(String(u.mcount || '').split(',').filter(Boolean).map(x => { const [k, n] = x.split(':'); return [k, +n || 0]; }));
function isVeteran(u) {
  const mc = mcountOf(u);
  const ok = Object.keys(mc).filter(k => mc[k] >= RULES.cond.veteranPer).map(k => +k.slice(0, 4) * 12 + +k.slice(5, 7) - 1).sort((a, b) => a - b);
  for (let i = 1, run = ok.length ? 1 : 0; i <= ok.length; i++) { if (run >= RULES.cond.veteranMonths) return true; run = ok[i] - ok[i - 1] === 1 ? run + 1 : 1; }
  return false;
}
// ещё 10 особых бейджей (октябрь 2026): время рисования, количество работ, праздники, выходные, возвращение
function moreBadges(u, posts) {
  const got = new Set();
  const tods = posts.map(p => p.tod).filter(t => t != null);
  const C = RULES.cond, night = t => C.owlFrom > C.owlTo ? (t >= C.owlFrom * 60 || t < C.owlTo * 60) : (t >= C.owlFrom * 60 && t < C.owlTo * 60);
  if (tods.filter(t => t < C.earlyBefore * 60).length >= C.early) got.add('early');   // 5 рисунков до 8 утра
  if (tods.filter(night).length >= C.owl) got.add('owl');                            // 5 рисунков с 23:00 до 4:00
  const total = Math.max(posts.length, Object.values(mcountOf(u)).reduce((a, b) => a + b, 0));
  if (total >= C.ten) got.add('ten'); if (total >= C.fifty) got.add('fifty'); if (total >= C.hundred) got.add('hundred');
  if (posts.filter(p => p.bw).length >= C.inkmaster) got.add('inkmaster');               // 10 рисунков в Ч/Б
  const days = new Set(posts.map(p => p.day)), nums = [...new Set(posts.map(p => dayNum(p.day)))].sort((a, b) => a - b);
  for (let i = 1; i < nums.length; i++) if (nums[i] - nums[i - 1] >= C.comeback) { got.add('comeback'); break; } // вернулся после месяца перерыва
  let weekends = 0;
  for (const d of days) { const dt = new Date(d + 'T12:00:00Z'); if (dt.getUTCDay() === 6) { dt.setUTCDate(dt.getUTCDate() + 1); if (days.has(dt.toISOString().slice(0, 10))) weekends++; } }
  if (weekends >= C.weekend) got.add('weekend');                                         // суббота и воскресенье — 4 выходных
  for (const d of days) { const md = d.slice(5); if (md === '12-31' || md === '01-01') got.add('newyear'); if (md === '10-31') got.add('halloween'); }
  // «Три в одном»: в один день по Риге загружены работы за позавчера, вчера и сегодня (этот день)
  const upOn = {};
  for (const p of posts) if (p.created_at) { const r = new Date(p.created_at * 1000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' }); (upOn[r] = upOn[r] || new Set()).add(p.day); }
  const back = (k, n) => { const t = new Date(k + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - n); return t.toISOString().slice(0, 10); };
  for (const [r, s] of Object.entries(upOn)) if (s.has(r) && s.has(back(r, 1)) && s.has(back(r, 2))) { got.add('triple'); break; }
  // за цвета: N рисунков в дни, когда в теме дня был фиолетовый / жёлтый / красный / синий / зелёный
  if (DAYCOL) for (const [f, k] of [['p', 'cpurple'], ['y', 'cyellow'], ['r', 'cred'], ['b', 'cblue'], ['g', 'cgreen']]) if ([...days].filter(d => (DAYCOL[d] || '').includes(f)).length >= C.colors) got.add(k);
  return got;
}
const mergedBadges = (u, posts) => [...new Set([...String(u.badges || '').split(',').filter(Boolean), ...badgesOf(posts, monthsOf(u)), ...moreBadges(u, posts), ...(isVeteran(u) ? ['veteran'] : [])])];

// ---------- картинки работ: R2 (новые и перенесённые) или KV (старые, пока не перенесены) ----------
const r2Key = (kind, id) => `challenge/${kind}/${id}.jpg`; // kind: i — полная, t — превью
const R2_LIMIT = 10e9; // бесплатные 10 ГБ R2
async function imgPut(env, id, fb, tb) {
  if (env.MEDIA) {
    const meta = { httpMetadata: { contentType: 'image/jpeg', cacheControl: 'public, max-age=31536000, immutable' } };
    await Promise.all([env.MEDIA.put(r2Key('i', id), fb, meta), env.MEDIA.put(r2Key('t', id), tb, meta)]);
    return { store: 'r2', kv: 0 };
  }
  await env.IMAGES.put('i/' + id, fb, { metadata: { type: 'image/jpeg' } });
  await env.IMAGES.put('t/' + id, tb, { metadata: { type: 'image/jpeg' } });
  return { store: null, kv: 1 };
}
async function imgGet(env, kind, id) {
  if (env.MEDIA) { const o = await env.MEDIA.get(r2Key(kind, id)); if (o) return o.arrayBuffer(); }
  return env.IMAGES.get(kind + '/' + id, 'arrayBuffer'); // ещё не перенесена — из KV
}
// удалить картинку, сохранённую imgPut, по id (там, куда imgPut её положил)
const imgDrop = (env, id) => imgDelete(env, env.MEDIA ? { id, store: 'r2', kv: 0 } : { id, store: null, kv: 1 });
// удалить картинки работы отовсюду, где они лежат; возвращает число удалений в KV (их бесплатно 1000 в сутки)
async function imgDelete(env, post) {
  const jobs = [];
  if (post.store === 'r2' && env.MEDIA) jobs.push(env.MEDIA.delete([r2Key('i', post.id), r2Key('t', post.id)]));
  if (post.kv !== 0) jobs.push(env.IMAGES.delete('i/' + post.id), env.IMAGES.delete('t/' + post.id));
  await Promise.all(jobs);
  return post.kv !== 0 ? 2 : 0;
}
// перенос старых работ из KV в R2 порциями: копируем, сверяем размер, отмечаем store = 'r2'. Копия в KV остаётся.
async function migrateToR2(env, batch = 100) {
  if (!env.MEDIA) return { moved: 0 };
  const rows = (await env.DB.prepare("SELECT id FROM posts WHERE store IS NULL ORDER BY created_at LIMIT ?").bind(batch).all()).results;
  let moved = 0, missing = 0, failed = 0;
  for (const { id } of rows) {
    try {
      const [a, b] = await Promise.all([env.IMAGES.get('i/' + id, 'arrayBuffer'), env.IMAGES.get('t/' + id, 'arrayBuffer')]);
      if (!a || !b) { missing++; await env.DB.prepare("UPDATE posts SET store = 'missing' WHERE id = ?").bind(id).run(); continue; } // в KV нет — нечего переносить
      const meta = { httpMetadata: { contentType: 'image/jpeg', cacheControl: 'public, max-age=31536000, immutable' } };
      const [x, y] = await Promise.all([env.MEDIA.put(r2Key('i', id), a, meta), env.MEDIA.put(r2Key('t', id), b, meta)]);
      if (!x || !y || x.size !== a.byteLength || y.size !== b.byteLength) { failed++; continue; } // не совпало — попробуем в следующий раз
      await env.DB.prepare("UPDATE posts SET store = 'r2' WHERE id = ?").bind(id).run();
      moved++;
    } catch (e) { failed++; }
  }
  return { moved, missing, failed };
}
async function migrationStatus(env) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN store = 'r2' THEN 1 ELSE 0 END) AS r2, SUM(CASE WHEN store = 'missing' THEN 1 ELSE 0 END) AS missing, SUM(CASE WHEN kv = 1 THEN 1 ELSE 0 END) AS kv FROM posts").first();
  return { total: r.total || 0, r2: r.r2 || 0, missing: r.missing || 0, kv: r.kv || 0 };
}
// занятость хранилища: KV (1 ГБ) — то, что ещё лежит в KV; R2 (10 ГБ) — перенесённое и новое; считаем по более заполненному
async function storageUsed(env) {
  const r = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN kv = 1 THEN bytes ELSE 0 END), 0) AS kv, COALESCE(SUM(CASE WHEN store = 'r2' THEN bytes ELSE 0 END), 0) AS r2 FROM posts").first();
  return Math.max(r.kv / KV_LIMIT, r.r2 / R2_LIMIT);
}

// Очистка (решение Алины): удаляем, только когда картинки заняли ≥85% бесплатного KV (1 ГБ).
// Тогда удаляем работы тех, кто больше 3 месяцев ничего не загружал И не заходил на сайт, начиная с самых давно пропавших, пока не станет <80%.
const KV_LIMIT = 1e9, CLEAN_START = 0.85, CLEAN_STOP = 0.8;
async function cleanupInactive(env, limit = KV_LIMIT) {
  // вес работ, загруженных до появления учёта, считаем один раз
  const unknown = (await env.DB.prepare('SELECT id FROM posts WHERE bytes IS NULL LIMIT 200').all()).results;
  for (const p of unknown) {
    const [a, b] = await Promise.all([imgGet(env, 'i', p.id), imgGet(env, 't', p.id)]);
    await env.DB.prepare('UPDATE posts SET bytes = ? WHERE id = ?').bind((a?.byteLength || 0) + (b?.byteLength || 0), p.id).run();
  }
  // занято: в KV (лимит limit) и в R2 (в 10 раз больше); решает более заполненное
  const r = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN kv = 1 THEN bytes ELSE 0 END), 0) AS kv, COALESCE(SUM(CASE WHEN store = 'r2' THEN bytes ELSE 0 END), 0) AS r2 FROM posts").first();
  let kvUsed = r.kv, r2Used = r.r2;
  const frac = () => Math.max(kvUsed / limit, r2Used / (limit * R2_LIMIT / KV_LIMIT));
  const report = { kv: kvUsed, r2: r2Used, limit, percent: Math.round(frac() * 1000) / 10, users: 0, deletes: 0 };
  if (frac() < CLEAN_START) return report;
  const cutoff = new Date((utcToday() - INACTIVE_DAYS) * 864e5).toISOString().slice(0, 10);
  const users = (await env.DB.prepare(`SELECT u.*, MAX(p.day) AS last FROM users u JOIN posts p ON p.user_id = u.id
    WHERE COALESCE(u.last_seen, 0) < ? GROUP BY u.id HAVING last < ? ORDER BY last ASC LIMIT 200`).bind(now() - INACTIVE_DAYS * 86400, cutoff).all()).results;
  for (const u of users) {
    if (frac() < CLEAN_STOP) break;
    if (await isAdmin(u, env)) continue; // работы Алины не удаляются, пока она сама их не удалит
    const posts = (await env.DB.prepare('SELECT id, day, bw, ai, tod, bytes, store, kv, created_at FROM posts WHERE user_id = ?').bind(u.id).all()).results;
    if (report.deletes + posts.filter(x => x.kv !== 0).length * 2 > 900) break; // бесплатный лимит KV — 1000 удалений в сутки
    await env.DB.prepare('UPDATE users SET best = ?, badges = ? WHERE id = ?')
      .bind(mergedBest(u, streakDays(posts)), mergedBadges(u, posts).join(','), u.id).run();
    for (const p of posts) { report.deletes += await imgDelete(env, p); if (p.kv !== 0) kvUsed -= p.bytes || 0; if (p.store === 'r2') r2Used -= p.bytes || 0; }
    await env.DB.prepare('DELETE FROM posts WHERE user_id = ?').bind(u.id).run();
    report.users++;
  }
  report.percentAfter = Math.round(frac() * 1000) / 10;
  return report;
}

// «Выбор Полли»: один текущий рисунок, его автор — носитель бейджа; прошлые носители получают 'pick_past'
const getMeta = async (env, k) => (await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(k).first())?.value ?? null;
const setMeta = (env, k, v) => env.DB.prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').bind(k, v).run();
// счётчики «с момента создания сайта»: только растут (удаления их не уменьшают)
async function bump(env, key, countSql) {
  const cur = await getMeta(env, key);
  const base = cur === null ? (await env.DB.prepare(countSql).first()).n - 1 : Number(cur);
  await setMeta(env, key, String(base + 1));
}
// «ставка» для наград игр: средняя цена обычной вещи в продаже (без легендарных и игровых), фиксируется на сутки (meta 'unit');
// btnOf(pct) — сколько пуговок это pct % от неё (минимум 1, если pct > 0). Сбрасывается, когда Алина меняет цены в магазине
let UNIT = null;
async function gameUnit(env, force = false) {
  const day = rigaDay();
  if (!force && UNIT && UNIT.day === day) return UNIT;
  // теперь «ставка» постоянная (опорная цена — средняя цена в день, когда награды игр появились): награды стабильные, а цены сами подстраиваются под заработки
  const ref = Number(await getMeta(env, 'index_base')) || (parseJ(await getMeta(env, 'unit'), null) || {}).avg || 50;
  UNIT = { day, avg: ref };
  return UNIT;
}
const btnOf = (pct, unit) => pct > 0 ? Math.max(1, Math.round(pct * unit.avg / 100)) : 0;
// цены наград игр сейчас (для страниц игр и кабинета)
const gamePrices = unit => ({ avg: unit.avg, level: btnOf(RULES.gameLevelPct, unit), record: btnOf(RULES.gameRecordPct, unit), king: btnOf(RULES.gameKingPct, unit), max: btnOf(RULES.gameDayMaxPct, unit),
  p1: btnOf(RULES.potion1Pct, unit), p2: btnOf(RULES.potion2Pct, unit), p3: btnOf(RULES.potion3Pct, unit), again: btnOf(RULES.potionAgainPct, unit), pmax: btnOf(RULES.potionDayMaxPct, unit),
  titosLevel: btnOf(RULES.titosLevelPct, unit), titosRefill: btnOf(RULES.titosRefillPct, unit), titosSell: btnOf(RULES.titosSellPct, unit) });
// «🤖 Автопилот» в кабинете: что работает само и всё ли в порядке (ok: true — зелёное, false — нужно внимание, null — выключено)
async function autopilot(env, req) {
  const out = [], day = rigaDay(), y = new Date(Date.now() - 86400000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
  // запросы — разом, ниже только ждём готовые (кабинет открывается быстрее)
  const pCron = getMeta(env, 'cron_at'), pRl = getMeta(env, 'restock_last'), pCat = catalog(env, req), pStock = env.DB.prepare('SELECT kind, item FROM shop WHERE stock > 0').all(),
    pUnit = gameUnit(env), pEco = env.DB.prepare('SELECT COALESCE(SUM(COALESCE(buttons, 0)), 0) AS total, COUNT(*) AS birds FROM users WHERE nick IS NOT NULL AND banned = 0').first(), pPl = getMeta(env, 'price_level');
  [pCron, pRl, pCat, pStock, pUnit, pEco, pPl].forEach(x => Promise.resolve(x).catch(() => {})); // ошибка всплывёт там же, где раньше
  const cron = Number(await pCron) || 0, mins = cron ? Math.round((Date.now() - cron) / 60000) : null;
  out.push({ ok: mins != null && mins < 180, t: 'Расписание (раз в час)', d: mins == null ? 'ещё не запускалось — на сайте это должно случиться в течение часа после выкладки' : mins < 180 ? `последний запуск ${mins} мин назад` : `не запускалось ${Math.round(mins / 60)} ч — напишите Claude` });
  const rl = parseJ(await pRl, null);
  out.push(!RULES.restockOn ? { ok: null, t: 'Пополнение магазина', d: 'выключено в правилах' } : { ok: !!rl && (rl.day === day || rl.day === y) || mins == null, t: 'Пополнение магазина каждую ночь', d: rl ? `последний раз ${rl.day}: закончившиеся вещи (${rl.items}) — по ${rl.to} шт.` : 'ещё не было' });
  const cat = await pCat, leg = new Set(cat.legend || []), all = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => k + '|' + v)).filter(x => !leg.has(x));
  const inStock = new Set((await pStock).results.map(r => r.kind + '|' + r.item)), on = all.filter(x => inStock.has(x)).length;
  out.push({ ok: !all.length || on >= all.length * 0.5, t: 'Вещи в магазине', d: `в продаже ${on} из ${all.length} обычных вещей` + (all.length && on < all.length * 0.5 ? ' — пополнение должно это исправить за ночь' : '') });
  const unit = await pUnit, eco = await pEco;
  out.push({ ok: true, t: 'Цены', d: `меняются сами от остатка; «мало / много» — от числа птичек (${STOCK.birds}); вы меняете только % категорий и цены легендарных (раздел «Магазин»)` });
  const pl = parseJ(await pPl, null) || PLEVEL;
  out.push({ ok: true, t: 'Уровень цен', d: `подстраивается сам под заработки птичек: ×${pl.L || 1}` + (pl.active >= 3 ? ` (активная птичка зарабатывает ~${pl.income} 🔘 в день — средняя вещь стоит ~${RULES.priceDays} дня)` : ' (пока мало данных — цены не трогаем)') });
  const avgBal = eco.birds ? Math.round(eco.total / eco.birds) : 0;
  out.push({ ok: true, t: 'Кошельки птичек', d: `в среднем ${avgBal} 🔘 — хватит примерно на ${(pl.avg || unit.avg) ? String(Math.round(avgBal / (pl.avg || unit.avg) * 10) / 10).replace('.', ',') : 0} средней вещи` });
  const at = adventNow(req, env); // с 15 ноября до конца декабря: сколько окошек адвента заполнено (меньше 31 — жёлтая)
  if ((at.month === 11 && at.dom >= 15) || at.month === 12) {
    const filled = (await env.DB.prepare('SELECT COUNT(DISTINCT day) AS n FROM advent_plan').first()).n || 0;
    out.push({ ok: true, warn: filled < 31, t: 'Адвент', d: `заполнено ${filled} из 31 окошек` + (filled < 31 ? ' — пустые окошки дадут пуговки; положить вещи: кабинет → «Адвент»' : '') });
  }
  const sn = { autumn: 'осень · Хеллоуин', winter: 'зима · Новый год', spring: 'весна', summer: 'лето' }[seasonNow()];
  out.push({ ok: true, t: 'Сезон зельеварни', d: sn + (RULES.potionSeason === 'auto' ? ' (по календарю)' : ' — выбран вручную') });
  return out;
}
// вещь за 30 уровней «Пуговичного дождя»: из того, что есть в магазине (остаток −1), которой у птички нет, не легендарная;
// если в магазине такого нет — любая такая вещь из каталога. Приходит неоткрытым подарком
async function rainItem(env, req, uid, lv, note = 'rain:' + lv) {
  const cat = await catalog(env, req), leg = new Set(cat.legend || []);
  const have = new Set((await env.DB.prepare("SELECT kind, item FROM gifts WHERE user_id = ? AND status IN ('bag', 'new')").bind(uid).all()).results.map(r => r.kind + '|' + r.item));
  const ok = (k, v) => PPCanDo(k, v).shop && k !== 'any' && v !== '?' && v !== 'legend' && !leg.has(k + '|' + v) && !LEGEND.has(k + '|' + v) && !have.has(k + '|' + v);
  const inShop = (await env.DB.prepare('SELECT kind, item FROM shop WHERE stock > 0').all()).results.filter(r => ok(r.kind, r.item));
  let pick = inShop.length ? inShop[Math.floor(Math.random() * inShop.length)] : null;
  if (pick) await env.DB.prepare('UPDATE shop SET stock = MAX(0, stock - 1) WHERE kind = ? AND item = ?').bind(pick.kind, pick.item).run();
  else { const all = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => ({ kind: k, item: v }))).filter(x => ok(x.kind, x.item)); pick = all.length ? all[Math.floor(Math.random() * all.length)] : null; }
  if (!pick) return null;
  await env.DB.prepare('INSERT INTO gifts (user_id, kind, item, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(uid, pick.kind, pick.item, note, now()).run();
  return { kind: pick.kind, item: pick.item };
}
// тема не на английском → английский перевод (для карточек и подписи под рисунком); язык угадываем по буквам
const guessLang = t => /[а-яё]/i.test(t) ? 'ru' : /[āčēģīķļņšūž]/i.test(t) ? 'lv' : 'en';
// тема на всех языках сайта (12.10.2026): {en, ru, lv}; язык оригинала — сам текст, остальные — перевод (не успел за 5 с — null, догонит cron)
const REQ_COL = { en: 'text_en', ru: 'text_ru', lv: 'text_lv' };
async function reqTranslate(env, text, have = {}) {
  const from = guessLang(text), out = { en: have.en || null, ru: have.ru || null, lv: have.lv || null };
  out[from] = text;
  await Promise.all(['en', 'ru', 'lv'].filter(l => !out[l]).map(async l => {
    try { const r = await Promise.race([translateAll(env, [text], from, l), new Promise(res => setTimeout(() => res(null), 5000))]); const x = r && String(r.texts[0] || '').trim(); if (x) out[l] = x.slice(0, 200); } catch (e) { /* позже */ }
  }));
  return out;
}
// темам без перевода на язык `to` — перевести пачками (одним запросом на 25 тем одного языка), пока не кончится время `ms`;
// строки rows ({id, text, text_en, text_ru, text_lv}) дополняются на месте, в базу пишется сразу
let REQ_FAIL = 0; // когда переводчик последний раз не ответил
async function reqFill(env, rows, to, ms) {
  const col = REQ_COL[to], end = Date.now() + ms, ups = [];
  const need = rows.filter(r => !r[col]);
  for (const r of need.filter(r => guessLang(r.text) === to)) { r[col] = r.text; ups.push([r.text, r.id]); } // уже на этом языке
  const groups = {};
  for (const r of need.filter(r => !r[col])) (groups[guessLang(r.text)] ||= []).push(r);
  // пачки по PACK тем, по CONC запросов одновременно
  const PACK = 10, CONC = 3;
  const fastEnv = Object.assign(Object.create(env), { GEMINI_MODEL: env.GEMINI_FAST || 'gemini-flash-lite-latest' }); // короткие темы — самой быстрой моделью (остальные — запасные)
  const parts = Object.entries(groups).flatMap(([from, list]) => Array.from({ length: Math.ceil(list.length / PACK) }, (_, k) => [from, list.slice(k * PACK, k * PACK + PACK)]));
  for (let k = 0; k < parts.length && Date.now() < end - 1000; k += CONC) {
    await Promise.all(parts.slice(k, k + CONC).map(async ([from, part]) => {
      try {
        const res = await Promise.race([translateAll(fastEnv, part.map(r => r.text), from, to), new Promise(res => setTimeout(() => res(null), Math.max(1000, end - Date.now())))]);
        if (!res || !res.texts || res.texts.length !== part.length) { REQ_FAIL = Date.now(); return; }
        part.forEach((r, n) => { const x = String(res.texts[n] || '').trim().slice(0, 200); if (x) { r[col] = x; ups.push([x, r.id]); } });
      } catch (e) { REQ_FAIL = Date.now(); }
    }));
  }
  if (ups.length) await env.DB.batch(ups.map(([x, id]) => env.DB.prepare(`UPDATE draw_requests SET ${col} = ? WHERE id = ?`).bind(x, id))).catch(e => console.error('req fill', e));
}
// раз в час (подстраховка): всё, что ещё не переведено, на все языки сайта
async function reqBackfill(env) {
  const rows = (await env.DB.prepare("SELECT id, text, text_en, text_ru, text_lv FROM draw_requests WHERE status IN ('open', 'done', 'hidden') AND (text_en IS NULL OR text_ru IS NULL OR text_lv IS NULL) ORDER BY id DESC LIMIT 500").all()).results;
  for (const l of ['en', 'ru', 'lv']) await reqFill(env, rows, l, 20000);
}
// подарок за нарисованную тему: вещь, которой у птички нет (не легендарная, не игровая), из самой дешёвой трети каталога;
// раз в 20–30 нарисованных тем этой птички (users.req_mid) — из средней трети. Приходит неоткрытым подарком с note 'req:<id>'
async function reqReward(env, req, uid, rid) {
  const u = await env.DB.prepare('SELECT req_n, req_mid FROM users WHERE id = ? AND banned = 0').bind(uid).first();
  if (!u) return null;
  const n = (u.req_n || 0) + 1, need = u.req_mid || (20 + Math.floor(Math.random() * 11)), mid = n >= need;
  const cat = await catalog(env, req), cp = cat.prices || {}, leg = new Set(cat.legend || []);
  const all = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => [k, v])).filter(([k, v]) => k !== 'any' && v !== '?' && v !== 'legend' && !leg.has(k + '|' + v) && !LEGEND.has(k + '|' + v) && PPCanDo(k, v).shop && cp[k + '|' + v] > 0);
  const vals = all.map(([k, v]) => cp[k + '|' + v]).sort((a, b) => a - b), t1 = vals[Math.floor(vals.length / 3)] || 0, t2 = vals[Math.floor(vals.length * 2 / 3)] || 0;
  const have = new Set((await env.DB.prepare("SELECT kind, item FROM gifts WHERE user_id = ? AND status IN ('bag', 'new')").bind(uid).all()).results.map(r => r.kind + '|' + r.item));
  const free = all.filter(([k, v]) => !have.has(k + '|' + v)), price = ([k, v]) => cp[k + '|' + v];
  let pool = free.filter(x => mid ? price(x) > t1 && price(x) <= t2 : price(x) <= t1);
  if (!pool.length) pool = free.slice().sort((a, b) => price(a) - price(b)).slice(0, 30); // всё дешёвое уже есть — самое дешёвое из оставшегося
  await env.DB.prepare('UPDATE users SET req_n = ?, req_mid = ? WHERE id = ?').bind(mid ? 0 : n, mid ? 20 + Math.floor(Math.random() * 11) : need, uid).run();
  if (!pool.length) return null;
  const [kind, item] = pool[Math.floor(Math.random() * pool.length)];
  await env.DB.prepare('INSERT INTO gifts (user_id, kind, item, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(uid, kind, item, 'req:' + rid, now()).run();
  return { kind, item, mid };
}
// бейдж за игру: один раз, пуговки — как за обычный бейдж (RULES.badges). true — только что получен
async function gameBadge(env, u, k) {
  if (String(u.badges || '').split(',').includes(k)) return false;
  await addBadge(env, u.id, k); u.badges = (u.badges ? u.badges + ',' : '') + k;
  await award(env, u.id, 'badge', k, BTN.badges[k] || 0);
  return true;
}
// ---------- «Зельеварня Полли» (/potions/, site/assets/potions.js) ----------
// зелье оживления котика (этап 28): кто играет RULES.potionRevive дней подряд (лабиринт или котёл), тому в сумку furn|revive; счёт — users.pot_days / pot_last, после зелья — заново
async function potDay(env, u) {
  const day = rigaDay(); if (u.pot_last === day) return false;
  const yest = new Date(Date.now() - 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
  let days = u.pot_last === yest ? (u.pot_days || 0) + 1 : 1, give = false;
  if (RULES.potionRevive > 0 && days >= RULES.potionRevive) {
    days = 0; // в сумке не больше 3 неиспользованных — иначе серия просто начинается заново
    give = (await env.DB.prepare("SELECT COUNT(*) AS n FROM gifts WHERE user_id = ? AND kind = 'furn' AND item = 'revive' AND status IN ('bag', 'new')").bind(u.id).first()).n < 3;
    if (give) await env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, 'furn', 'revive', 'revive', 'bag', ?, ?)").bind(u.id, now(), now()).run();
  }
  await env.DB.prepare('UPDATE users SET pot_days = ?, pot_last = ? WHERE id = ?').bind(days, day, u.id).run();
  u.pot_last = day; u.pot_days = days;
  return give;
}
// ингредиенты (тот же список и порядок — в potions.js); sweet — «сладкие»: два в котле — «вкусное» зелье, три — «вкус детства»
const ING = ['amanita', 'pumpkin', 'web', 'bat', 'eye', 'mandrake', 'moon', 'feather', 'bone', 'candle', 'garlic', 'pepper', 'frog', 'clover', 'star', 'apple', 'candy', 'choco', 'milk', 'honey', 'cookie'];
// сезоны (по 21 ингредиенту, последние 6 — сладкие; порядок — как в site/assets/potion-names.js): лабиринт даёт ингредиенты текущего сезона, рецепт — только из одного сезона
const SEASON_ING = { autumn: ING,
  winter: ['snow', 'icicle', 'pine', 'mitten', 'bell', 'scarf', 'snowman', 'tea', 'salt', 'log', 'tree', 'ribbon', 'deer', 'owlw', 'comet', 'tangerine', 'cupcake', 'hotcoco', 'lolly', 'pie', 'cake'],
  spring: ['tulip', 'daisy', 'sakura', 'sprout', 'butterfly', 'ladybug', 'rainbow', 'drop', 'bee', 'snail', 'egg', 'nest', 'worm', 'kite', 'cloud', 'strawberry', 'cherry', 'pancake', 'waffle', 'pudding', 'croissant'],
  summer: ['sun', 'shell', 'wave', 'crab', 'palm', 'cactus', 'sunflower', 'fish', 'coral', 'sand', 'compass', 'strawhat', 'shades', 'spark', 'dolphin', 'watermelon', 'icecream', 'peach', 'lemonade', 'sherbet', 'pineapple'] };
const ALL_ING = Object.values(SEASON_ING).flat(), ING_SEASON = Object.fromEntries(Object.entries(SEASON_ING).flatMap(([s, l]) => l.map(x => [x, s])));
const SWEET = new Set(Object.values(SEASON_ING).flatMap(l => l.slice(15)));
// сезон по Риге: дек–фев зима, мар–май весна, июн–авг лето, сен–ноя осень (Хеллоуин); RULES.potionSeason — вручную
function seasonNow() {
  if (RULES.potionSeason && RULES.potionSeason !== 'auto') return RULES.potionSeason;
  const m = +rigaDay().slice(5, 7);
  return m === 12 || m <= 2 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
}
const fnv = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// все тройки ингредиентов (с повторами, по порядку ING) — номер тройки даёт зелью уникальное имя (у разных рецептов имена не совпадают)
// номер тройки внутри сезона (0…1770) — по нему клиент даёт зелью имя; у осени номера те же, что были до сезонов
const combosOf = L => { const out = []; for (let a = 0; a < L.length; a++) for (let b = a; b < L.length; b++) for (let c = b; c < L.length; c++) out.push([L[a], L[b], L[c]].join('+')); return out; };
const COMBO_IX = Object.fromEntries(Object.entries(SEASON_ING).map(([s, l]) => [s, new Map(combosOf(l).map((c, i) => [c, i]))]));
const comboSeason = combo => ING_SEASON[combo.split('+')[0]] || 'autumn';
// рецепт: сработает или нет — «судьба» тройки (одинаковая у всех птичек); уровень зелья — по числу сладких
function potionOf(combo) {
  const parts = combo.split('+'), sw = parts.filter(x => SWEET.has(x)).length, h = fnv('polly-cauldron|' + combo);
  const ok = h % 100 < (sw === 3 ? 80 : sw === 2 ? 75 : 70); // 11.10.2026: было 45–60 % — слишком часто «не получилось»
  const season = comboSeason(combo);
  return { tier: ok ? (sw === 3 ? 3 : sw === 2 ? 2 : 1) : 0, ix: COMBO_IX[season].get(combo), season };
}
const invOf = u => { const o = parseJ(u.inv, {}) || {}; for (const k of Object.keys(o)) if (!ING_SEASON[k] || !(o[k] > 0)) delete o[k]; return o; };
// что лежит в лабиринте уровня: 3…6 ингредиентов, сладкие попадаются реже
function mazeItems(level, season) {
  const n = Math.min(6, 3 + Math.floor(level / 4)), out = [], L = SEASON_ING[season] || ING;
  for (let i = 0; i < n; i++) {
    const sweet = Math.random() < 0.22, pool = L.filter(x => SWEET.has(x) === sweet);
    out.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return out;
}
async function addBadge(env, uid, badge) {
  const u = await env.DB.prepare('SELECT badges FROM users WHERE id = ?').bind(uid).first();
  if (!u) return;
  const set = new Set(String(u.badges || '').split(',').filter(Boolean)); set.add(badge);
  await env.DB.prepare('UPDATE users SET badges = ? WHERE id = ?').bind([...set].join(','), uid).run();
}

// ---------- маршруты ----------
async function route(req, env, url) {
  const p = url.pathname, m = req.method;
  if (p.startsWith('/api/pw/') || p === '/api/funnel' || p === '/api/admin/pw-reset' || p === '/api/admin/funnels') { const r = await authApi(req, env, url, authHelpers(env)); if (r) return r; }
  if (p === '/api/flock/news' || p === '/api/news-off' || p === '/api/admin/flock-notes') { const r = await flockNewsApi(req, env, url, newsHelpers(env)); if (r) return r; }
  if (p.startsWith('/api/wl-mail') || p === '/api/admin/wl-holiday') { const r = await wlMailApi(req, env, url, wlHelpers(env)); if (r) return r; }
  if (p === '/api/birds' || p === '/api/feathers' || p === '/api/feather') { const r = await flockApi(req, env, url, flockHelpers(env)); if (r) return r; }
  if (p === '/api/top' && url.searchParams.get('g')) { const r = await topApi(req, env, url, { json, fail, currentUser, avatarOf }); if (r) return r; }
  if (p === '/api/brew' || p.startsWith('/api/brew/')) { const r = await brewApi(req, env, url, { json, fail, currentUser, needUser, isAdmin: u => isAdmin(u, env), rules: () => RULES, now, invOf, season: seasonNow }); if (r) return r; }
  if (p === '/api/pancakes' || p.startsWith('/api/pancakes/')) { const r = await pancakesApi(req, env, url, { ...cardHelpers(env), unit: () => gameUnit(env), btnOf, avatarOf, randomHex, now, top: (uid, n) => topScore(env, 'pan', uid, n),
    award: (uid, kind, ref, n) => award(env, uid, kind, ref, n), badge: (u, k) => gameBadge(env, u, k), item: (rq, uid, note) => rainItem(env, rq, uid, 0, note) }); if (r) return r; }
  if (p === '/api/train' || p.startsWith('/api/train/')) { const r = await trainApi(req, env, url, { ...cardHelpers(env), unit: () => gameUnit(env), btnOf, avatarOf, randomHex, now, top: (uid, n) => topScore(env, 'train', uid, n),
    award: (uid, kind, ref, n) => award(env, uid, kind, ref, n), badge: (u, k) => gameBadge(env, u, k), item: (rq, uid, note) => rainItem(env, rq, uid, 0, note),
    give: async (uid, key, note) => { const [kind, item] = key.split('|'); await env.DB.prepare('INSERT INTO gifts (user_id, kind, item, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(uid, kind, item, note, now()).run(); return { kind, item }; } }); if (r) return r; }
  if (p === '/api/garden' || p.startsWith('/api/garden/')) { const r = await gardenApi(req, env, url, { ...cardHelpers(env), unit: () => gameUnit(env), btnOf, avatarOf, randomHex, now, award: (uid, kind, ref, n) => award(env, uid, kind, ref, n) }); if (r) return r; }
  if (p === '/api/admin/runes') { const r = await runesApi(req, env, url, { json, fail, currentUser, isAdmin }); if (r) return r; }
  if (p === '/api/admin/tarot') { const r = await tarotApi(req, env, url, { json, fail, currentUser, isAdmin }); if (r) return r; }
  if (p === '/api/admin/guides' || p === '/api/v2/guides' || p === '/api/v2/seen' || p.startsWith('/api/v2/howto/')) { const r = await guidesApi(req, env, url, guidesHelpers(env)); if (r) return r; }
  if (p === '/api/admin/ideas' || p === '/api/admin/ideas/write') { const r = await ideasApi(req, env, url, authHelpers(env)); if (r) return r; }
  if (p.startsWith('/api/note/') || p.startsWith('/api/admin/notes')) { const r = await notesApi(req, env, url, helpers(env)); if (r) { if (p === '/api/admin/notes/send') await mailCron(env, authHelpers(env)).catch(() => {}); return r; } }
  if (p.startsWith('/api/mail/') || p.startsWith('/api/admin/mail')) { const r = await mailApi(req, env, url, authHelpers(env)); if (r) return r; }
  if (p === '/api/study') { const r = await studyApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/english' || p === '/api/english/access') { const r = await englishApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p.startsWith('/api/postcards/')) { const r = await postcardsApi(req, env, url, mailHelpers(env)); if (r) return r; }
  if (p === '/api/mixing') { const r = await mixingApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/notebook') { const r = await notebookApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/path') { const r = await pathApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/avis' || p.startsWith('/api/avis/')) { const r = await avisApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/norsk' || p === '/api/norsk/access' || p === '/api/norsk/tts' || p === '/api/norsk/post' || p === '/api/norsk/post/check') { const r = await norskApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/nederlands' || p === '/api/nederlands/access' || p === '/api/nederlands/tts') { const r = await nederlandsApi(req, env, url, studyHelpers(env)); if (r) return r; }
  if (p === '/api/artpill' || p.startsWith('/api/artpill/')) { const r = await artpillApi(req, env, url, { json, fail, currentUser, needUser, isAdmin, imgPut, imgDrop: id => imgDrop(env, id), randomHex, now }); if (r) return r; }
  if (p === '/api/school' || p.startsWith('/api/school/') || p === '/api/admin/school' || p === '/api/admin/school/check') { const r = await schoolApi(req, env, url, { json, fail, currentUser, needUser, isAdmin, imgPut, imgDrop: id => imgDrop(env, id), randomHex, now, rules: () => RULES, award: (uid, kind, ref, n) => award(env, uid, kind, ref, n), translate: (texts, from, langs) => translateTo(env, texts, from, langs, 'The string is a short friendly comment from an art teacher (Polly, a pigeon) on a student\'s drawing made on paper. Keep it warm, simple and encouraging.') }); if (r) return r; }
  if (p === '/api/about-chat' || p.startsWith('/api/about-chat/') || p === '/api/admin/about-asks') { const r = await aboutChatApi(req, env, url, { json, fail, currentUser, needUser, isAdmin, now, rules: () => RULES, award: (uid, kind, ref, n) => award(env, uid, kind, ref, n), badge: (u, k) => gameBadge(env, u, k), asset: path => env.ASSETS.fetch(new Request(new URL(path, url.origin))).then(r => r.ok ? r.json() : null), ipKey: async r => { let salt = await getMeta(env, 'blog_salt'); if (!salt) { salt = randomHex(16); await setMeta(env, 'blog_salt', salt); } return (await sha256(salt + (r.headers.get('cf-connecting-ip') || '0'))).slice(0, 24); }, translate: (texts, from, langs) => translateTo(env, texts, from, langs, 'The strings are a question a visitor asked in a cosy retro chat on an artist\'s website, or the answer of the artist Alina or of her character Polly, a dramatic, funny pigeon from the island of Wobbleland. Keep the casual, playful tone; keep names (Alina, Polly, Milka, Wobbleland) as they are.') }); if (r) return r; }
  if (m === 'POST' && p === '/api/admin/pause') return pauseApi(req, env, { json, fail, needUser, isAdmin, now });
  if (p === '/api/admin/dash') { const r = await dashApi(req, env, url, { json, fail, needUser, isAdmin }); if (r) return r; }
  if (p === '/api/admin/analytics') { const r = await tableApi(req, env, url, { json, fail, needUser, isAdmin }); if (r) return r; }
  if (p === '/api/admin/week') { const r = await weekApi(req, env, url, { json, fail, needUser, isAdmin, getMeta, now }); if (r) return r; }
  if (p === '/api/room/visit' || p === '/api/room/visitors' || p === '/api/room/leave') { const r = await visitsApi(req, env, url, { json, fail, currentUser, needUser }); if (r) return r; }
  if (p === '/api/kitchen' || p.startsWith('/api/kitchen/')) { const r = await kitchenApi(req, env, url, { json, fail, currentUser, needUser, rules: () => RULES }); if (r) return r; }
  if (p === '/api/shift' || p.startsWith('/api/shift/')) { const r = await shiftApi(req, env, url, { json, fail, currentUser, needUser, rules: () => RULES, randomHex, award: (uid, kind, ref, n) => award(env, uid, kind, ref, n) }); if (r) return r; }
  if (p.startsWith('/api/titos') || p.startsWith('/api/admin/titos')) { const r = await titosApi(req, env, url, titosHelpers(env)); if (r) return r; }
  if (p.startsWith('/api/cards') || p.startsWith('/api/admin/cards')) { const r = await cardsApi(req, env, url, cardHelpers(env)); if (r) return r; }
  if (p.startsWith('/api/challenge/') || p.startsWith('/api/admin/challenge')) { const r = await challengeApi(req, env, url, cardHelpers(env)); if (r) return r; }
  // «🌐 Перевести» в кабинете — одна кнопка на все разделы (site/assets/translate-btn.js): тексты с языка from на языки to (Gemini, worker/translate.js)
  if (m === 'POST' && p === '/api/admin/translate') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const langs = ['en', 'ru', 'lv'], from = langs.includes(b.from) ? b.from : null;
    if (!from || !Array.isArray(b.texts) || !b.texts.length) fail(400, 'bad');
    const to = (Array.isArray(b.to) ? b.to : langs).filter(l => langs.includes(l) && l !== from);
    const r = await translateTo(env, b.texts.slice(0, 100).map(x => String(x ?? '').slice(0, 4000)), from, to, ABOUT[b.about] || ABOUT.short, b.strict === true);
    if (!Object.keys(r.tr).length) { const c = Object.values(r.errors)[0] || 'ai'; fail(c === 'ai_limit' ? 429 : c === 'no_key' || c === 'bad_key' ? 400 : 502, c); }
    return json(r);
  }
  if (m === 'POST' && p === '/api/dev/migrate' && env.DEV_FAKE_LOGIN === '1') return json({ ...(await migrateToR2(env, Number(url.searchParams.get('batch')) || 100)), status: await migrationStatus(env) });
  if (m === 'POST' && p === '/api/dev/cleanup' && env.DEV_FAKE_LOGIN === '1') return json(await cleanupInactive(env, Number(url.searchParams.get('limit')) || KV_LIMIT));
  // публичный профиль: ник, серия, рекорд, бейджи и работы на стене (e-mail не отдаём)
  if (m === 'GET' && p === '/api/profile') {
    const nick = String(url.searchParams.get('nick') || '').replace(/^@/, '');
    // ?me=1 — свой профиль («Мой кабинет»): страница грузит его параллельно с /api/me, не дожидаясь ника
    const u = url.searchParams.get('me') ? await (async () => { const x = await currentUser(req, env); return x && x.nick && !x.banned ? x : null; })()
      : await env.DB.prepare('SELECT * FROM users WHERE nick = ? AND banned = 0').bind(nick).first();
    if (!u) fail(404, 'user');
    const [rowsR, pickRaw, bagR, unopenedR, doors] = await Promise.all([ // запросы к базе — разом, а не по очереди
      env.DB.prepare('SELECT id, day, theme, bw, ai, tod, hidden, created_at FROM posts WHERE user_id = ? ORDER BY day DESC').bind(u.id).all(),
      getMeta(env, 'pick_user'),
      env.DB.prepare("SELECT DISTINCT kind, item FROM gifts WHERE user_id = ? AND status = 'bag'").bind(u.id).all(), // вещи в сумке — их видят все
      env.DB.prepare("SELECT COUNT(*) AS n FROM gifts WHERE user_id = ? AND status = 'new'").bind(u.id).first(),
      doorsOf(env, u)]);
    const rows = rowsR.results, pickUser = Number(pickRaw), bag = bagR.results, unopened = unopenedR.n;
    const badges = mergedBadges(u, rows).filter(b => b !== 'pick_past' || pickUser !== u.id);
    if (pickUser === u.id) badges.push('pick');
    return json({ id: u.id, avatar: avatarOf(u), room: roomOf(u), doors, bag, unopened, buttons: u.buttons || 0, nick: u.nick, gold: (u.picks || 0) >= GOLD_PICKS, picks: u.picks || 0, current: streaks(streakDays(rows)).current,
      best: mergedBest(u, streakDays(rows)), badges, posts: rows.filter(r => !r.hidden).map(({ id, day, theme, bw, ai }) => ({ id, day, theme, bw, ai })) });
  }

  // карточка птички для превью ссылки /flock/?bird=ник: картинку рисует браузер владельца (bird-card.js) и присылает сюда
  if (m === 'POST' && p === '/api/birdcard') {
    const u = await needUser(req, env);
    if (!env.MEDIA) fail(503, 'storage');
    const buf = await req.arrayBuffer(), b = new Uint8Array(buf);
    if (buf.byteLength < 100 || buf.byteLength > 900_000 || b[0] !== 0x89 || b[1] !== 0x50 || b[2] !== 0x4E || b[3] !== 0x47) fail(400, 'bad');
    await env.MEDIA.put(`birdcards/${u.id}.png`, buf, { httpMetadata: { contentType: 'image/png' } });
    return json({ ok: true });
  }
  if (m === 'GET' && p === '/api/birdcard') {
    const nick = String(url.searchParams.get('nick') || '').replace(/^@/, '');
    const u = nick ? await env.DB.prepare('SELECT id FROM users WHERE nick = ? AND banned = 0').bind(nick).first() : null;
    const o = u && env.MEDIA ? await env.MEDIA.get(`birdcards/${u.id}.png`) : null;
    const ol = ['ru', 'lv'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
    if (!o) return Response.redirect(`${url.origin}/images/og/bird-${ol}.jpg`, 302); // карточку ещё не делали — общая картинка профиля (tools/og_cards.js)
    return new Response(o.body, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=600' } });
  }

  if (m === 'GET' && p === '/api/stats') {
    const works = await getMeta(env, 'works_total') ?? (await env.DB.prepare('SELECT COUNT(*) AS n FROM posts').first()).n;
    const users = await getMeta(env, 'users_total') ?? (await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first()).n;
    const birds = (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE banned = 0').first()).n; // как счётчик «Стаи»
    const posts = (await env.DB.prepare("SELECT COUNT(*) AS n FROM blog_posts WHERE status = 'published' AND COALESCE(published_at, 0) <= CAST(strftime('%s', 'now') AS INTEGER)").first().catch(() => ({ n: 0 }))).n;
    return json({ works: Number(works), users: Number(users), birds, posts }, 200, { 'cache-control': 'public, max-age=60' });
  }
  // «Стая» на главной: все, кто хоть раз входил; когда их много — те, кто заходил недавно (+ сам посетитель)
  if (m === 'GET' && p === '/api/flock') {
    const LIMIT = Math.min(60, Math.max(36, parseInt(url.searchParams.get('limit')) || 36)); // главная — 36, страница «Стая» — до 60
    const me = await currentUser(req, env);
    const total = (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE banned = 0').first()).n;
    let rows = (await env.DB.prepare(`SELECT id, nick, avatar FROM users WHERE banned = 0 ORDER BY COALESCE(last_seen, created_at) DESC LIMIT ?`).bind(LIMIT).all()).results;
    if (me && !me.banned && !rows.some(r => r.id === me.id)) rows = [{ id: me.id, nick: me.nick, avatar: me.avatar }, ...rows.slice(0, LIMIT - 1)];
    return json({ total, recent: total > LIMIT, birds: rows.map(r => ({ id: r.id, nick: r.nick || null, me: !!me && r.id === me.id, avatar: avatarOf(r) })) });
  }
  // «Найти птичку»: по нику (сначала точное совпадение, потом начало ника)
  // ---------- подписка на новость о книге ----------
  if (m === 'POST' && p === '/api/subscribe') {
    const b = await req.json().catch(() => ({}));
    if (b.website) return json({ ok: true }); // ловушка для ботов
    const email = String(b.email || '').trim().toLowerCase().slice(0, 254);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail(400, 'email');
    if (!b.consent) fail(400, 'consent');
    const topic = ['books', 'news'].includes(b.topic) ? b.topic : 'books';
    if (topic === 'news' && (Number(await getMeta(env, 'sub_n:' + rigaDay())) || 0) >= 300) fail(429, 'busy'); // защита от ботов: не больше 300 новых в сутки
    const ins = await env.DB.prepare('INSERT OR IGNORE INTO subscribers (email, topic, lang, consent, created_at) VALUES (?, ?, ?, ?, ?)')
      .bind(email, topic, ['en', 'ru', 'lv'].includes(b.lang) ? b.lang : 'en', String(b.consentText || '').slice(0, 500), now()).run();
    if (topic === 'news' && ins.meta.changes) { // новый адрес «Новостей от Полли» → Kit
      await setMeta(env, 'sub_n:' + rigaDay(), String((Number(await getMeta(env, 'sub_n:' + rigaDay())) || 0) + 1));
      await kitSync(env, { id: ins.meta.last_row_id, email }, ((await getMeta(env, 'kit_form')) || KIT_FORM), (w, e) => healthErr(env, w, e)).catch(e => healthErr(env, 'kit', e));
    }
    return json({ ok: true });
  }
  if (m === 'POST' && p === '/api/unsubscribe') {
    const b = await req.json().catch(() => ({}));
    const email = String(b.email || '').trim().toLowerCase();
    await env.DB.prepare('DELETE FROM subscribers WHERE email = ?').bind(email).run();
    return json({ ok: true }); // одинаковый ответ, даже если адреса не было
  }
  // все птицы (аккаунты) для кабинета: ник, когда появились, когда заходили, сколько работ
  if (m === 'POST' && p === '/api/hit') return await hit(req, env);
  if (m === 'POST' && p === '/api/admin/links') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    if (b.delete) { await env.DB.prepare('DELETE FROM utm_links WHERE id = ?').bind(Number(b.delete)).run(); return json({ ok: true }); }
    const path = String(b.path || '/').trim().slice(0, 200), source = String(b.source || '').trim().toLowerCase().slice(0, 60), campaign = String(b.campaign || '').trim().slice(0, 80);
    if (!path.startsWith('/') || !source || !campaign) fail(400, 'bad');
    await env.DB.prepare('INSERT OR IGNORE INTO utm_links (path, source, campaign, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(path, source, campaign, String(b.note || '').slice(0, 200) || null, now()).run();
    return json({ ok: true });
  }
  // ---------- адвент-календарь ----------
  // Оффис Полли (quest-polly.js): задача пройдена — открывает кабинет в доме птички
  if (m === 'POST' && p === '/api/office/done') {
    const u = await needUser(req, env), b = await req.json().catch(() => ({})), t = Math.max(0, Math.min(1, Math.round(Number(b.task) || 0)));
    if (t) await env.DB.prepare('UPDATE users SET office_task = ? WHERE id = ? AND COALESCE(office_task, 0) < ?').bind(t, u.id, t).run();
    return json({ ok: true });
  }
  if (m === 'POST' && p === '/api/room') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const room = cleanRoom(b.room || {}, await ownedRoom(env, u.id));
    // галерея комнат в «Стае» сортируется по тому, когда в комнату что-то добавили (новая вещь, обои, пол, вид, шторы) — перестановка не считается
    const old = roomOf(u), cnt = r => { const m = {}; roomItems(r).forEach(it => { m[it.k + '|' + it.v] = (m[it.k + '|' + it.v] || 0) + 1; }); return m; }, oc = cnt(old);
    const newItems = Object.entries(cnt(room)).reduce((a, [k, n]) => a + Math.max(0, n - (oc[k] || 0)), 0);
    const added = newItems > 0 || ['wall', 'floor', 'view', 'curtain'].some(k => room[k] && room[k] !== old[k]);
    await env.DB.prepare(`UPDATE users SET room = ?${added ? ', room_at = ?' : ''} WHERE id = ?`).bind(...(added ? [JSON.stringify(room), now(), u.id] : [JSON.stringify(room), u.id])).run();
    if (newItems) await roomEvent(env, u, newItems, rigaDay()); // новости стаи: «новоселье» — от 3 новых вещей за сутки, одна строка в сутки
    return json({ ok: true, room });
  }
  // коробка при регистрации: первый раз — выдать выбранную, потом — поменять на другую (та же стоит на том же месте, вещи внутри остаются)
  if (m === 'POST' && p === '/api/box0') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const b = await req.json().catch(() => ({})), box = String(b.box || '');
    if (!STARTER_BOXES.includes(box)) fail(400, 'box');
    if (!u.box0) {
      const r = await env.DB.prepare("UPDATE users SET box0 = ? WHERE id = ? AND COALESCE(box0, '') = ''").bind(box, u.id).run(); // два нажатия подряд — одна коробка
      if (r.meta.changes) await env.DB.batch(starterBoxSql(env, u, box, 1)); // и письмо о коробках и бардаке — как старым птичкам
    } else if (box !== u.box0) {
      const g = await env.DB.prepare("SELECT id, item FROM gifts WHERE user_id = ? AND kind = 'furn' AND note = 'starter' AND status = 'bag'").bind(u.id).first();
      if (!g) fail(404, 'gone');
      const room = roomOf(u), all = roomItems(room), it = all.find(x => x.k === 'furn' && x.v === g.item && x.id != null) || all.find(x => x.k === 'furn' && x.v === g.item);
      if (it) it.v = box;
      await env.DB.prepare("UPDATE gifts SET item = ? WHERE id = ?").bind(box, g.id).run();
      await env.DB.prepare('UPDATE users SET box0 = ?, room = ? WHERE id = ?').bind(box, JSON.stringify(cleanRoom(room, await ownedRoom(env, u.id))), u.id).run();
    }
    const v = await env.DB.prepare('SELECT room FROM users WHERE id = ?').bind(u.id).first();
    return json({ ok: true, box, room: roomOf(v) });
  }
  if (m === 'POST' && p === '/api/box0/seen') {
    const u = await needUser(req, env);
    await env.DB.prepare('UPDATE users SET box_mail = 0 WHERE id = ?').bind(u.id).run();
    return json({ ok: true });
  }
  // галерея комнат (внизу «Стаи»): обустроенные комнаты, свежие изменения первыми; по 24, дальше — offset
  if (m === 'GET' && p === '/api/rooms') {
    const off = Math.max(0, Math.floor(Number(url.searchParams.get('offset')) || 0));
    const rows = (await env.DB.prepare(`SELECT id, nick, avatar, room, room_at FROM users WHERE banned = 0 AND nick IS NOT NULL AND room IS NOT NULL AND room NOT IN ('', '{}', '{"items":[]}')
      ORDER BY COALESCE(room_at, 0) DESC, id DESC LIMIT 25 OFFSET ?`).bind(off).all()).results;
    const list = rows.map(r => ({ id: r.id, nick: r.nick, avatar: avatarOf(r), room: roomOf(r), at: r.room_at || 0 })).filter(r => (r.room.items || []).length || r.room.wall || r.room.floor || r.room.view || r.room.curtain);
    return json({ rooms: list.slice(0, 24), more: rows.length > 24 }, 200, { 'cache-control': 'no-store' });
  }
  // ---------- игра «Пуговичный дождь» (/rain/, site/assets/rain.js) ----------
  // пуговки — за каждый пройденный уровень (RULES.gameLevel), не больше RULES.gameDayMax в сутки; уровни подтверждаются по одному,
  // и каждый не быстрее RULES.gameMinSec секунд от начала забега (защита от «прошёл 100 уровней за секунду»)
  if (m === 'GET' && p === '/api/game') {
    const u = await currentUser(req, env);
    const today = u ? (await env.DB.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM button_log WHERE user_id = ? AND kind = 'game' AND day = ?").bind(u.id, rigaDay()).first()).n : 0;
    const top = (await env.DB.prepare('SELECT id, nick, avatar, game_best FROM users WHERE game_best > 0 AND banned = 0 AND nick IS NOT NULL ORDER BY game_best DESC, COALESCE(game_best_at, 0), id LIMIT 10').all()).results.map(r => ({ id: r.id, nick: r.nick, avatar: avatarOf(r), best: r.game_best }));
    const gp = gamePrices(await gameUnit(env));
    return json({ on: RULES.gameOn, per: gp.level, record: gp.record, max: gp.max, every: RULES.gameItemEvery, king: gp.king, avg: gp.avg, today, best: u ? u.game_best || 0 : 0, me: u && u.nick && !u.banned ? { id: u.id, nick: u.nick, avatar: avatarOf(u) } : null, top });
  }
  if (m === 'POST' && p === '/api/game/start') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const id = randomHex(12);
    await env.DB.prepare('INSERT INTO game_runs (id, user_id, started, level) VALUES (?, ?, ?, 0)').bind(id, u.id, Date.now()).run();
    return json({ run: id });
  }
  if (m === 'POST' && p === '/api/game/level') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const r = await env.DB.prepare('SELECT * FROM game_runs WHERE id = ? AND user_id = ?').bind(String(b.run || ''), u.id).first();
    if (!r) fail(404, 'run');
    const lv = Math.floor(Number(b.level) || 0);
    if (lv !== r.level + 1) fail(409, 'order');
    if (Date.now() - r.started < lv * RULES.gameMinSec * 1000) fail(429, 'fast');
    await env.DB.prepare('UPDATE game_runs SET level = ? WHERE id = ? AND level = ?').bind(lv, r.id, r.level).run();
    const oldBest = u.game_best || 0, unit = await gameUnit(env);
    if (lv > oldBest) await env.DB.prepare('UPDATE users SET game_best = ?, game_best_at = ? WHERE id = ? AND COALESCE(game_best, 0) < ?').bind(lv, Date.now(), u.id, lv).run();
    await topScore(env, 'rain', u.id, lv); // доска топа: лучший забег недели
    const badges = [];
    for (const [k, c] of [['rain1', 'rainA'], ['rain2', 'rainB'], ['rain3', 'rainC']]) if (lv >= RULES.cond[c] && await gameBadge(env, u, k)) badges.push(k);
    const day = rigaDay(), today = (await env.DB.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM button_log WHERE user_id = ? AND kind = 'game' AND day = ?").bind(u.id, day).first()).n;
    // каждый номер уровня платит раз в сутки (переигрывать первые уровни ради пуговок бесполезно); каждые 10 уровней — дороже
    const price = btnOf(RULES.gameLevelPct, unit) * (1 + Math.floor((lv - 1) / 10)), cap = btnOf(RULES.gameDayMaxPct, unit);
    const n = RULES.gameOn ? (cap > 0 ? Math.max(0, Math.min(price, cap - today)) : price) : 0;
    const got = n > 0 ? await award(env, u.id, 'game', day + ':' + lv, n) : 0;
    // новый личный рекорд: бонус за каждый уровень выше прежнего рекорда (один раз навсегда) — хочется расти, а не переигрывать
    const rec = RULES.gameOn && lv > oldBest && RULES.gameRecordPct > 0 ? await award(env, u.id, 'gamerec', String(lv), btnOf(RULES.gameRecordPct, unit)) : 0;
    // каждые gameItemEvery уровней — вещь из магазина, которой у птички нет (не легендарная); за один и тот же уровень — раз в сутки
    let item = null;
    if (RULES.gameItemEvery > 0 && lv % RULES.gameItemEvery === 0) {
      const once = await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, 0, ?, ?)').bind(u.id, 'rainitem', day + ':' + lv, day, now()).run();
      if (once.meta.changes) item = await rainItem(env, req, u.id, lv);
    }
    // первое место в рекордах: +gameKing 🔘 в каждый день, когда держится на первом месте и играет
    let king = 0;
    if (RULES.gameKingPct > 0) {
      const first = await env.DB.prepare('SELECT id FROM users WHERE game_best > 0 AND banned = 0 AND nick IS NOT NULL ORDER BY game_best DESC, COALESCE(game_best_at, 0), id LIMIT 1').first();
      if (first && first.id === u.id) king = await award(env, u.id, 'rainking', day, btnOf(RULES.gameKingPct, unit));
    }
    return json({ ok: true, got, rec, today: today + (got ? n : 0), max: cap, best: Math.max(lv, oldBest), badges, item, king });
  }
  if (m === 'GET' && p === '/api/potion') {
    const u = await currentUser(req, env);
    const gp = gamePrices(await gameUnit(env)), rules = { on: RULES.potionOn, p1: gp.p1, p2: gp.p2, p3: gp.p3, again: gp.again, max: gp.pmax, avg: gp.avg };
    if (!u || !u.nick || u.banned) return json({ me: null, rules, season: seasonNow() });
    const today = (await env.DB.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM button_log WHERE user_id = ? AND kind = 'potion' AND day = ?").bind(u.id, rigaDay()).first()).n;
    const book = (await env.DB.prepare('SELECT combo, tier, n, created_at FROM potion_book WHERE user_id = ? ORDER BY created_at DESC').bind(u.id).all()).results.map(r => { const s = comboSeason(r.combo); return { ...r, season: s, ix: COMBO_IX[s].get(r.combo) }; });
    const gifts = (await env.DB.prepare('SELECT from_nick AS "from", ing, n FROM potion_gifts WHERE to_id = ? AND seen = 0 ORDER BY id').bind(u.id).all()).results;
    return json({ me: { id: u.id, nick: u.nick, avatar: avatarOf(u) }, level: u.maze_level || 1, inv: invOf(u), eyes: u.eyes || 0, book, today, rules, season: seasonNow(), gifts,
      revive: { need: RULES.potionRevive, days: u.pot_last === rigaDay() || u.pot_last === new Date(Date.now() - 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' }) ? u.pot_days || 0 : 0, today: u.pot_last === rigaDay() } });
  }
  // новый лабиринт текущего уровня: сервер решает, какие ингредиенты в нём лежат; seed — форма лабиринта, проклятия и бонусы (их считает potions.js)
  if (m === 'POST' && p === '/api/potion/level') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const level = u.maze_level || 1, id = randomHex(12), seed = Math.floor(Math.random() * 2 ** 31), season = seasonNow(), items = mazeItems(level, season);
    // 👁 глаз спасения: лежит в лабиринте раз в 5–10 уровней (users.eye_next — с какого уровня; не подобрала — будет и на следующем)
    let next = u.eye_next || 0;
    if (!next) { next = Math.max(4, level + 2 + Math.floor(Math.random() * 3)); await env.DB.prepare('UPDATE users SET eye_next = ? WHERE id = ?').bind(next, u.id).run(); }
    const eye = level >= next && (u.eyes || 0) < 9 ? 1 : 0;
    // глаз уже потрачен на этот уровень, а лабиринт не пройден (перезагрузили страницу) — уровень остаётся без помех
    // так же и 🔦 подсказка: уже отдана вещь за этот уровень — дорожка будет и в новом лабиринте
    const was = await env.DB.prepare('SELECT MAX(safe) AS safe, MAX(hint) AS hint FROM maze_runs WHERE user_id = ? AND level = ? AND done = 0').bind(u.id, level).first() || {};
    const safe = was.safe ? 1 : 0, hint = was.hint ? 1 : 0;
    await env.DB.prepare('INSERT INTO maze_runs (id, user_id, level, seed, items, started, eye, safe, hint) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, u.id, level, seed, JSON.stringify(items), Date.now(), eye, safe, hint).run();
    return json({ run: id, level, seed, items, season, eye: !!eye, eyes: u.eyes || 0, safe: !!safe, hint: !!hint });
  }
  // дошла до выхода: собранные ингредиенты (номера из items) — в сумку зельевара, уровень +1
  if (m === 'POST' && p === '/api/potion/done') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const r = await env.DB.prepare('SELECT * FROM maze_runs WHERE id = ? AND user_id = ? AND done = 0').bind(String(b.run || ''), u.id).first();
    if (!r) fail(404, 'run');
    if (Date.now() - r.started < RULES.potionMinSec * 1000) fail(429, 'fast');
    const items = parseJ(r.items, []) || [], got = [...new Set((Array.isArray(b.got) ? b.got : []).map(Number).filter(i => Number.isInteger(i) && i >= 0 && i < items.length))];
    const upd = await env.DB.prepare('UPDATE maze_runs SET done = 1 WHERE id = ? AND done = 0').bind(r.id).run();
    if (!upd.meta.changes) fail(404, 'run');
    const inv = invOf(u); for (const i of got) inv[items[i]] = Math.min(99, (inv[items[i]] || 0) + 1);
    const level = Math.max(u.maze_level || 1, r.level + 1);
    await env.DB.prepare('UPDATE users SET inv = ?, maze_level = ? WHERE id = ?').bind(JSON.stringify(inv), level, u.id).run();
    if (level > (u.maze_level || 1)) await topScore(env, 'maze', u.id, level - (u.maze_level || 1)); // доска топа: уровни лабиринта за неделю
    let eyes = u.eyes || 0, eye = false;
    if (r.eye && b.eye && eyes < 9) { eyes++; eye = true; await env.DB.prepare('UPDATE users SET eyes = ?, eye_next = ? WHERE id = ?').bind(eyes, r.level + 5 + Math.floor(Math.random() * 6), u.id).run(); }
    const badges = r.level >= RULES.cond.mazeA && await gameBadge(env, u, 'maze') ? ['maze'] : [];
    const revive = await potDay(env, u);
    return json({ ok: true, inv, level, got: got.map(i => items[i]), badges, eye, eyes, revive });
  }
  // потратить глаз спасения: этот лабиринт — без привидений, черепов и тумана (их убирает potions.js)
  if (m === 'POST' && p === '/api/potion/eye') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const r = await env.DB.prepare('SELECT id, safe FROM maze_runs WHERE id = ? AND user_id = ? AND done = 0').bind(String(b.run || ''), u.id).first();
    if (!r) fail(404, 'run');
    if (r.safe) return json({ ok: true, eyes: u.eyes || 0 });
    const upd = await env.DB.prepare('UPDATE users SET eyes = eyes - 1 WHERE id = ? AND eyes > 0').bind(u.id).run();
    if (!upd.meta.changes) fail(400, 'none');
    await env.DB.prepare('UPDATE maze_runs SET safe = 1 WHERE id = ?').bind(r.id).run();
    return json({ ok: true, eyes: (u.eyes || 1) - 1 });
  }
  // 🔦 подсказка: вещи из сумки, которыми можно заплатить (окно выбора)
  if (m === 'GET' && p === '/api/potion/bag') {
    const u = await needUser(req, env);
    const rows = (await env.DB.prepare("SELECT id, kind, item, note FROM gifts WHERE user_id = ? AND status = 'bag' ORDER BY created_at DESC").bind(u.id).all()).results;
    return json({ items: rows.filter(g => hintOk(g.kind, g.item) && g.note !== 'starter'), avatar: avatarOf(u), room: roomOf(u) });
  }
  // 🔦 подсказка: вещь из сумки уходит в магазин (+1 к остатку, пуговок нет), до конца уровня видна дорожка (её рисует potions.js). Один раз на уровень, перезагрузка не сжигает
  if (m === 'POST' && p === '/api/potion/hint') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const b = await req.json().catch(() => ({}));
    const r = await env.DB.prepare('SELECT id, level, hint FROM maze_runs WHERE id = ? AND user_id = ? AND done = 0').bind(String(b.run || ''), u.id).first();
    if (!r) fail(404, 'run');
    if (r.hint) return json({ ok: true, avatar: avatarOf(u) });
    const g = await env.DB.prepare("SELECT * FROM gifts WHERE id = ? AND user_id = ? AND status = 'bag'").bind(Number(b.gift), u.id).first();
    if (!g) fail(404, 'gift');
    if (!hintOk(g.kind, g.item) || g.note === 'starter') fail(400, 'cant');
    // сначала отметить уровень (два нажатия подряд не возьмут две вещи), не вышло с вещью — отметку снять
    const upd = await env.DB.prepare('UPDATE maze_runs SET hint = 1 WHERE id = ? AND hint = 0').bind(r.id).run();
    if (!upd.meta.changes) return json({ ok: true, avatar: avatarOf(u) });
    let a;
    try { a = await toShop(env, req, u, g); } catch (e) { await env.DB.prepare('UPDATE maze_runs SET hint = 0 WHERE id = ?').bind(r.id).run(); throw e; }
    return json({ ok: true, avatar: a, gone: { kind: g.kind, item: g.item } });
  }
  // подарить ингредиенты другой птичке (до 10 штук за раз); получатель увидит «🎁 @ник подарил(а)…» на странице игры
  if (m === 'POST' && p === '/api/potion/give') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const b = await req.json().catch(() => ({}));
    const ing = String(b.ing || ''), n = Math.floor(Number(b.n) || 0);
    if (!ING_SEASON[ing] || n < 1 || n > 10) fail(400, 'bad');
    const to = await env.DB.prepare('SELECT id, nick, inv FROM users WHERE nick = ? AND banned = 0 AND id != ?').bind(String(b.to || '').trim().replace(/^@/, ''), u.id).first();
    if (!to) fail(404, 'bird');
    const inv = invOf(u); if ((inv[ing] || 0) < n) fail(409, 'inv');
    inv[ing] -= n; if (!inv[ing]) delete inv[ing];
    const tinv = invOf(to); tinv[ing] = Math.min(99, (tinv[ing] || 0) + n);
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET inv = ? WHERE id = ?').bind(JSON.stringify(inv), u.id),
      env.DB.prepare('UPDATE users SET inv = ? WHERE id = ?').bind(JSON.stringify(tinv), to.id),
      env.DB.prepare('INSERT INTO potion_gifts (to_id, from_nick, ing, n, created_at) VALUES (?, ?, ?, ?, ?)').bind(to.id, u.nick, ing, n, now()),
    ]);
    return json({ ok: true, inv, to: to.nick, n });
  }
  // зелье оживления положили на котика в комнате (этап 28): зелье пропадает, котик живой навсегда (users.cats_alive +1); room — комната с экрана (ещё могла не сохраниться)
  if (m === 'POST' && p === '/api/potion/revive') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const g = await env.DB.prepare("SELECT id FROM gifts WHERE user_id = ? AND kind = 'furn' AND item = 'revive' AND status = 'bag' ORDER BY id LIMIT 1").bind(u.id).first();
    if (!g) fail(404, 'gift');
    const alive = u.cats_alive || 0, cats = cleanRoom(b.room || {}, await ownedRoom(env, u.id)).items.filter(it => it.k === 'furn' && String(it.v).split(':')[0] === 'cat').length;
    if (cats <= alive) fail(400, 'nocat');
    await env.DB.batch([
      env.DB.prepare('DELETE FROM gifts WHERE id = ?').bind(g.id),
      env.DB.prepare('UPDATE users SET cats_alive = ? WHERE id = ?').bind(alive + 1, u.id),
    ]);
    const room = cleanRoom(b.room || {}, await ownedRoom(env, u.id));
    await env.DB.prepare('UPDATE users SET room = ? WHERE id = ?').bind(JSON.stringify(room), u.id).run();
    return json({ ok: true, room, gone: g.id });
  }
  if (m === 'POST' && p === '/api/potion/seen') {
    const u = await needUser(req, env);
    await env.DB.prepare('UPDATE potion_gifts SET seen = 1 WHERE to_id = ? AND seen = 0').bind(u.id).run();
    return json({ ok: true });
  }
  // сварить: три ингредиента из сумки; рецепт срабатывает или нет (это и узнают методом проб); новое зелье — пуговки по уровню
  if (m === 'POST' && p === '/api/potion/brew') {
    const u = await needUser(req, env);
    if (!u.nick || u.banned) fail(400, 'nick');
    const b = await req.json().catch(() => ({}));
    const ings = (Array.isArray(b.ings) ? b.ings : []).map(String);
    if (ings.length !== 3 || !ings.every(x => ING_SEASON[x])) fail(400, 'bad');
    if (new Set(ings.map(x => ING_SEASON[x])).size > 1) fail(400, 'mix'); // сезоны в одном котле не смешиваются
    const inv = invOf(u), need = {};
    for (const x of ings) need[x] = (need[x] || 0) + 1;
    for (const [x, n] of Object.entries(need)) if ((inv[x] || 0) < n) fail(409, 'inv');
    for (const [x, n] of Object.entries(need)) { inv[x] -= n; if (!inv[x]) delete inv[x]; }
    const combo = [...ings].sort((a, c) => ALL_ING.indexOf(a) - ALL_ING.indexOf(c)).join('+'), pot = potionOf(combo);
    let was = await env.DB.prepare('SELECT n, tier FROM potion_book WHERE user_id = ? AND combo = ?').bind(u.id, combo).first();
    // две неудачи подряд — третье зелье получается точно (уровень — по числу сладких); раньше не вышло, а теперь выходит — считается новым
    const sw = ings.filter(x => SWEET.has(x)).length, pity = !pot.tier && (u.pot_fails || 0) >= 2;
    if (pity) pot.tier = sw === 3 ? 3 : sw === 2 ? 2 : 1;
    if (was && was.tier === 0 && pot.tier > 0) { await env.DB.prepare('DELETE FROM potion_book WHERE user_id = ? AND combo = ?').bind(u.id, combo).run(); was = null; }
    // не получилось — один ингредиент уцелел и вернулся в сумку
    let back = null;
    if (!pot.tier) { back = ings[Math.floor(Math.random() * 3)]; inv[back] = Math.min(99, (inv[back] || 0) + 1); }
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET inv = ? WHERE id = ?').bind(JSON.stringify(inv), u.id),
      env.DB.prepare('INSERT INTO potion_book (user_id, combo, tier, n, created_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(user_id, combo) DO UPDATE SET n = n + 1').bind(u.id, combo, pot.tier, now()),
      env.DB.prepare('UPDATE users SET pot_fails = ? WHERE id = ?').bind(pot.tier ? 0 : (u.pot_fails || 0) + 1, u.id),
    ]);
    let got = 0, paid = 0; const badges = [];
    if (pot.tier > 0 && !was) await topScore(env, 'recipes', u.id, 1); // доска топа: новые рецепты за неделю
    if (pot.tier > 0) {
      const today = (await env.DB.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM button_log WHERE user_id = ? AND kind = 'potion' AND day = ?").bind(u.id, rigaDay()).first()).n;
      const gp = gamePrices(await gameUnit(env)), price = was ? gp.again : [0, gp.p1, gp.p2, gp.p3][pot.tier];
      const n = RULES.potionOn ? (gp.pmax > 0 ? Math.max(0, Math.min(price, gp.pmax - today)) : price) : 0;
      if (n > 0) { got = await award(env, u.id, 'potion', combo + ':' + ((was ? was.n : 0) + 1), n); paid = got ? n : 0; } // got — с бонусом блюда, paid — для лимита дня
      const kinds = (await env.DB.prepare('SELECT COUNT(*) AS n FROM potion_book WHERE user_id = ? AND tier > 0').bind(u.id).first()).n;
      for (const [k, ok] of [['pot1', kinds >= 1], ['pot2', kinds >= RULES.cond.potA], ['pot3', kinds >= RULES.cond.potB], ['potkid', pot.tier === 3]]) if (ok && await gameBadge(env, u, k)) badges.push(k);
    }
    // новое зелье «Вкус детства» — бутылочка в сумку, её можно поставить в комнату (вещь furn|kidpot:N, только из игры, в магазине её нет)
    let item = null;
    if (pot.tier === 3 && !was && RULES.potionShelf) {
      item = { kind: 'furn', item: 'kidpot:' + (pot.ix % 8) };
      await env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, ?, ?, ?, 'bag', ?, ?)").bind(u.id, item.kind, item.item, 'potion:' + pot.season + ':' + pot.ix, now(), now()).run();
    }
    const revive = await potDay(env, u);
    return json({ ok: true, combo, tier: pot.tier, ix: pot.ix, season: pot.season, first: !was, got, paid, inv, badges, item, back, sure: !pot.tier && (u.pot_fails || 0) + 1 >= 2, pity, revive });
  }
  // ---------- «Нарисуй мне» ----------
  if (m === 'GET' && p === '/api/requests') {
    const u = await currentUser(req, env), lang = ['en', 'ru', 'lv'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
    const v = visitor(req, cookie), adm = u ? await isAdmin(u, env) : false;
    const raw = (await env.DB.prepare(`SELECT r.id, r.text, r.text_en, r.text_ru, r.text_lv, r.anon, r.status, r.img, r.created_at, r.answered_at, r.user_id, u.nick FROM draw_requests r LEFT JOIN users u ON u.id = r.user_id
      WHERE r.status IN ('open', 'done'${adm ? ", 'hidden'" : ''}) ORDER BY COALESCE(r.answered_at, r.created_at) DESC LIMIT 5000`).all()).results;
    const rows = raw
      .map(r => ({ id: r.id, text: r.text, en: r.text_en && r.text_en !== r.text ? r.text_en : null, loc: (x => x && x !== r.text ? x : null)(r[REQ_COL[lang]]), status: r.status, img: r.img, at: r.answered_at || r.created_at, name: r.nick ? '@' + r.nick : birdName(r.anon, lang), named: !!r.nick, mine: !!(u && r.user_id === u.id), likes: 0, liked: false }));
    // лайки: у темы — 't', у нарисованного — 'd'
    const me = u && u.nick && !u.banned ? 'u' + u.id : 'v' + v.id, byId = new Map(rows.map(r => [r.id, r]));
    for (const l of (await env.DB.prepare('SELECT rid, kind, COUNT(*) AS n, MAX(who = ?) AS mine FROM draw_likes GROUP BY rid, kind').bind(me).all()).results) {
      const r = byId.get(l.rid); if (r && (r.status === 'done') === (l.kind === 'd')) { r.likes = l.n; r.liked = !!l.mine; }
    }
    const res = json({ open: rows.filter(r => r.status === 'open').sort((a, b) => a.at - b.at), done: rows.filter(r => r.status === 'done'), admin: adm,
      untr: raw.filter(r => !r[REQ_COL[lang]]).length, // сколько тем ещё без перевода — страница сразу попросит /api/requests/tr
      hidden: adm ? rows.filter(r => r.status === 'hidden') : undefined, // скрытые темы видит только Алина — чтобы можно было вернуть
      me: u && u.nick && !u.banned ? { nick: u.nick } : null, anon: birdName(await anonCode(v.id, env), lang), closed: (await getMeta(env, 'req_closed')) === '1' });
    if (v.set) res.headers.append('set-cookie', v.set);
    return res;
  }
  // перевести темы, у которых ещё нет перевода на язык страницы; страница зовёт сразу после загрузки
  if (m === 'POST' && p === '/api/requests/tr') {
    const lang = ['en', 'ru', 'lv'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en', col = REQ_COL[lang];
    // сначала — темы, которые сейчас видны на странице (ids), потом остальные; язык страницы и английский — параллельно
    const b = await req.json().catch(() => ({})), want = new Set((Array.isArray(b.ids) ? b.ids : []).slice(0, 80).map(Number));
    const all = (await env.DB.prepare(`SELECT id, text, text_en, text_ru, text_lv FROM draw_requests WHERE status IN ('open', 'done', 'hidden') AND ${col} IS NULL ORDER BY id DESC LIMIT 500`).all()).results;
    const raw = [...all.filter(r => want.has(r.id)), ...all.filter(r => !want.has(r.id))].slice(0, want.size ? Math.min(30, want.size) : 30); // по 30 за запрос — ответ за ~1 с, страница просит следующую порцию сама
    await reqFill(env, raw, lang, 8000); // английский для карточек дописывается при загрузке рисунка и cron'ом
    const left = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM draw_requests WHERE status IN ('open', 'done', 'hidden') AND ${col} IS NULL`).first()).n;
    return json({ tr: raw.map(r => ({ id: r.id, loc: r[col] && r[col] !== r.text ? r[col] : null, en: r.text_en && r.text_en !== r.text ? r.text_en : null })), left, failed: Date.now() - REQ_FAIL < 30000 });
  }
  if (m === 'POST' && p === '/api/requests') {
    const u = await currentUser(req, env), v = visitor(req, cookie);
    const b = await req.json().catch(() => ({}));
    const text = String(b.text || '').replace(/\s+/g, ' ').trim().slice(0, 120); // тема — одна строка, до 120 символов
    if (text.length < 3) fail(400, 'short');
    if (/https?:|www\.|\.(com|net|org|ru|lv|io)\b/i.test(text)) fail(400, 'link'); // без ссылок
    const named = u && u.nick && !u.banned, who = named ? 'u' + u.id : 'v' + v.id, adm = u ? await isAdmin(u, env) : false;
    // защита от спама (12.10.2026): пауза приёма, «ловушка» для ботов, слишком быстрая отправка, лимиты на человека / IP / весь сайт, повторы
    if (!adm && (await getMeta(env, 'req_closed')) === '1') fail(403, 'closed');
    if (b.hp) return json({ ok: true, id: 0 }); // скрытое поле заполняют только боты — делаем вид, что всё хорошо
    if (!adm && !(Number(b.ms) >= 2500)) fail(400, 'fast'); // человек не успеет открыть страницу и написать тему быстрее 2,5 с
    let salt = await getMeta(env, 'blog_salt'); if (!salt) { salt = randomHex(16); await setMeta(env, 'blog_salt', salt); }
    const ip = (await sha256(salt + (req.headers.get('cf-connecting-ip') || '0'))).slice(0, 24); // сам адрес не храним — только хеш с солью
    if (!adm) {
      const c = await env.DB.prepare('SELECT SUM(who = ? AND created_at > ?) AS me, SUM(who = ? AND created_at > ?) AS burst, SUM(ip = ? AND created_at > ?) AS ip, SUM(created_at > ?) AS hour FROM draw_requests')
        .bind(who, now() - 86400, who, now() - 30, ip, now() - 86400, now() - 3600).first();
      if ((c.burst || 0) > 0) fail(429, 'wait'); // не чаще раза в 30 секунд
      if ((c.me || 0) >= 5 || (c.ip || 0) >= 10) fail(429, 'many'); // 5 тем в сутки от человека, 10 — с одного адреса (семья, кафе)
      if ((c.hour || 0) >= 60) fail(429, 'busy'); // наплыв: больше 60 тем за час со всего сайта
      const key = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      const dup = (await env.DB.prepare("SELECT text FROM draw_requests WHERE status = 'open' OR created_at > ?").bind(now() - 30 * 86400).all()).results
        .some(r => r.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim() === key);
      if (dup) fail(409, 'dup'); // такая тема уже есть
    }
    const anon = named ? null : await anonCode(v.id, env, true), lang = ['en', 'ru', 'lv'].includes(b.lang) ? b.lang : 'en', tr = { en: null, ru: null, lv: null }; tr[guessLang(text)] = text; // переводы — сразу после, страница зовёт /api/requests/tr (не задерживаем отправку)
    const r = await env.DB.prepare('INSERT INTO draw_requests (user_id, anon, text, text_en, text_ru, text_lv, lang, who, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(named ? u.id : null, anon, text, tr.en, tr.ru, tr.lv, lang, who, ip, now()).run();
    const res = json({ ok: true, id: r.meta.last_row_id, name: named ? '@' + u.nick : birdName(anon, lang) });
    if (v.set) res.headers.append('set-cookie', v.set);
    return res;
  }
  // лайк темы или рисунка (повторное нажатие — снять); анонимам тоже можно (по cookie)
  if (m === 'POST' && p === '/api/requests/like') {
    const u = await currentUser(req, env), v = visitor(req, cookie);
    const b = await req.json().catch(() => ({}));
    const r = await env.DB.prepare("SELECT id, status FROM draw_requests WHERE id = ? AND status IN ('open', 'done')").bind(Number(b.id)).first();
    if (!r) fail(404, 'req');
    const who = u && u.nick && !u.banned ? 'u' + u.id : 'v' + v.id, kind = r.status === 'done' ? 'd' : 't';
    const del = await env.DB.prepare('DELETE FROM draw_likes WHERE rid = ? AND kind = ? AND who = ?').bind(r.id, kind, who).run();
    if (!del.meta.changes) await env.DB.prepare('INSERT OR IGNORE INTO draw_likes (rid, kind, who, created_at) VALUES (?, ?, ?, ?)').bind(r.id, kind, who, now()).run();
    const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM draw_likes WHERE rid = ? AND kind = ?').bind(r.id, kind).first()).n;
    const res = json({ ok: true, liked: !del.meta.changes, likes: n });
    if (v.set) res.headers.append('set-cookie', v.set);
    return res;
  }
  // Алина загружает рисунок-ответ (полная + превью, как в челлендже); автору с ником — подарок
  if (m === 'POST' && p === '/api/admin/requests/answer') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const f = await req.formData(), rid = Number(f.get('id')), full = f.get('full'), thumb = f.get('thumb');
    const r = await env.DB.prepare('SELECT * FROM draw_requests WHERE id = ?').bind(rid).first();
    if (!r) fail(404, 'req');
    if (!full || !thumb || full.size > 6e6) fail(400, 'img');
    const id = randomHex(12); await imgPut(env, id, await full.arrayBuffer(), await thumb.arrayBuffer());
    const first = r.status !== 'done';
    if (!r.text_en || !r.text_ru || !r.text_lv) { const t = await reqTranslate(env, r.text, { en: r.text_en, ru: r.text_ru, lv: r.text_lv }); await env.DB.prepare('UPDATE draw_requests SET text_en = ?, text_ru = ?, text_lv = ? WHERE id = ?').bind(t.en, t.ru, t.lv, rid).run(); } // перевод не успел при отправке — ещё раз
    await env.DB.prepare("UPDATE draw_requests SET status = 'done', img = ?, answered_at = ? WHERE id = ?").bind(id, now(), rid).run();
    if (first) await env.DB.prepare("DELETE FROM draw_likes WHERE rid = ? AND kind = 't'").bind(rid).run(); // нарисовано — лайки темы сбрасываются, рисунок собирает свои
    const gift = first && r.user_id ? await reqReward(env, req, r.user_id, rid) : null;
    if (gift) await env.DB.prepare('UPDATE draw_requests SET gift = ? WHERE id = ?').bind(gift.kind + '|' + gift.item, rid).run();
    return json({ ok: true, img: id, gift });
  }
  // пауза приёма тем: {closed: true|false}; темы и рисунки остаются видны, лайкать можно
  if (m === 'POST' && p === '/api/admin/requests/closed') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    await setMeta(env, 'req_closed', b.closed ? '1' : '0');
    return json({ ok: true, closed: !!b.closed });
  }
  if (m === 'POST' && p === '/api/admin/requests/hide') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    // {id} — скрыть; {id, back: true} — вернуть (с рисунком — в «Нарисовано», без — в очередь)
    if (b.back) await env.DB.prepare("UPDATE draw_requests SET status = CASE WHEN img IS NOT NULL AND img != '' THEN 'done' ELSE 'open' END WHERE id = ? AND status = 'hidden'").bind(Number(b.id)).run();
    else await env.DB.prepare("UPDATE draw_requests SET status = 'hidden' WHERE id = ?").bind(Number(b.id)).run();
    return json({ ok: true });
  }
  if (m === 'GET' && p === '/api/advent') {
    await adventAdv(env).catch(e => healthErr(env, 'adventAdv', e)); // вещи адвента 2026 — в окошки (один раз)
    const t = adventNow(req, env), u = await currentUser(req, env); const admin = (await adminIdentity(u, env)) || !!(u && String(u.nick || '').toLowerCase() === 'pigeonpolly'); // без PIN: план окон видит аккаунт Алины
    const opened = u ? (await env.DB.prepare('SELECT day, kind, item, buttons, got FROM advent_open WHERE user_id = ? AND year = ?').bind(u.id, t.year).all()).results.map(o => ({ ...o, got: parseJ(o.got, o.kind ? [[o.kind, o.item]] : []) })) : [];
    const all = (await env.DB.prepare('SELECT day, kind, item FROM advent_plan ORDER BY day').all()).results;
    // прошедшие окошки открыты для всех (и для гостей): в декабре — дни до сегодняшнего, в январе — все; будущее — секрет (целиком видит только админ)
    const shownTo = t.day ? t.day - 1 : t.month === 1 ? 31 : 0;
    return json({ v: 2, year: t.year, month: t.month, today: t.day, claimTo: t.claimTo, catchUp: t.catchUp, lastJan: RULES.adventLastJan, startsAt: t.startsAt, now: t.nowMs, nextAt: t.nextAt, date: t.date, special: ADVENT_SPECIAL, user: u ? { id: u.id, nick: u.nick } : null, ink: inkOn(u, now()), inkUntil: (u && u.ink_until) || 0, opened,
      past: all.filter(r => r.day <= shownTo), shownTo, plan: admin ? all : undefined }, 200, { 'cache-control': 'no-store' });
  }
  if (m === 'POST' && p === '/api/advent/open') {
    const u = await needUser(req, env);
    if (!u.nick) fail(400, 'nick');
    const t = adventNow(req, env), b = await req.json().catch(() => ({})), day = Math.floor(Number(b.day));
    if (!(day >= 1 && day <= t.claimTo)) fail(403, 'locked');
    if ((day === 24 || day === 31) && day !== t.day) fail(403, 'locked'); // 24 и 31 — только в свой день // сегодняшнее и пропущенные (до 23 января), будущие — нет
    const ins = await env.DB.prepare('INSERT OR IGNORE INTO advent_open (user_id, year, day, created_at) VALUES (?, ?, ?, ?)').bind(u.id, t.year, day, now()).run();
    const nowS = now(), inkTill = nowS + INK_YEAR; // доступ к курсу туши — на год с открытия окна 24
    if (!ins.meta.changes) {
      let till = u.ink_until || 0;
      if (day === INK_DAY && !inkOn(u, nowS)) { till = inkTill; await env.DB.prepare('UPDATE users SET ink_ok = 1, ink_until = ? WHERE id = ?').bind(till, u.id).run().catch(() => {}); } // окно 24 открыли раньше, чем появился срок — выдаём год сейчас
      const o = await env.DB.prepare('SELECT day, kind, item, buttons, got FROM advent_open WHERE user_id = ? AND year = ? AND day = ?').bind(u.id, t.year, day).first();
      return json({ ok: true, again: true, ink: till > nowS, inkUntil: till, ...o, got: parseJ(o.got, o.kind ? [[o.kind, o.item]] : []) });
    }
    // у всех одинаково: птичка получает все вещи окошка (кроме тех, которых у неё уже максимум); пустое окошко — пуговки
    let inkTo = u.ink_until || 0;
    if (day === INK_DAY) { inkTo = inkTill; await env.DB.prepare('UPDATE users SET ink_ok = 1, ink_until = ? WHERE id = ?').bind(inkTo, u.id).run(); } // сюрприз: курс туши на год
    const inkOk = inkTo > nowS; // в окне 24 — доступ к курсу туши (/ink/), показываем его карточкой
    const plan = (await env.DB.prepare('SELECT kind, item FROM advent_plan WHERE day = ?').bind(day).all()).results;
    const got = [], files = [];
    for (const r of plan) {
      if (r.kind === 'file') { files.push(r.item); continue; }
      const isSur = r.item === '?' || r.kind === 'any';
      const ki = isSur ? await surpriseKI(env, req, u.id, r.kind, r.item) : [r.kind, r.item]; // «🎲 Сюрприз» — своя случайная вещь каждой птичке
      if (!ki || (!isSur && await copies(env, u.id, ki[0], ki[1]) >= legMax(ki[0], ki[1]))) continue;
      const ag = await env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, ?, ?, 'advent', 'bag', ?, ?)").bind(u.id, ki[0], ki[1], now(), now()).run();
      if (isLeg(ki[0], ki[1])) await flockEventDb(env, 'legend', u, { kind: ki[0], item: ki[1], key: 'g' + ag.meta.last_row_id });
      got.push(ki);
    }
    if (files.length && got.length) { // в окошке и файлы, и вещи (вещи адвента 2026 + файлы Алины): kind 'mix', got — пары [вид, вещь] и ['file', файл]
      const mix = [...files.map(f => ['file', f]), ...got];
      await env.DB.prepare('UPDATE advent_open SET kind = \'mix\', item = ?, got = ? WHERE user_id = ? AND year = ? AND day = ?').bind(files[0], JSON.stringify(mix), u.id, t.year, day).run();
      return json({ ok: true, day, kind: 'mix', item: files[0], files, got: mix, ink: inkOk, inkUntil: inkTo, collector: await adventCollector(env, u.id, t.year), collectorBtns: BTN.badges.collector });
    }
    if (files.length) {
      await env.DB.prepare('UPDATE advent_open SET kind = \'file\', item = ?, got = ? WHERE user_id = ? AND year = ? AND day = ?').bind(files[0], JSON.stringify(files), u.id, t.year, day).run();
      return json({ ok: true, day, kind: 'file', files, ink: inkOk, inkUntil: inkTo, collector: await adventCollector(env, u.id, t.year), collectorBtns: BTN.badges.collector });
    }
    if (got.length) {
      await env.DB.prepare('UPDATE advent_open SET kind = ?, item = ?, got = ? WHERE user_id = ? AND year = ? AND day = ?').bind(got[0][0], got[0][1], JSON.stringify(got), u.id, t.year, day).run();
      return json({ ok: true, day, kind: got[0][0], item: got[0][1], got, ink: inkOk, inkUntil: inkTo, collector: await adventCollector(env, u.id, t.year), collectorBtns: BTN.badges.collector });
    }
    const n = ADVENT_SPECIAL.includes(day) ? BTN.adventSpecial : BTN.advent;
    await award(env, u.id, 'advent', `${t.year}-${day}`, n);
    await env.DB.prepare('UPDATE advent_open SET buttons = ? WHERE user_id = ? AND year = ? AND day = ?').bind(n, u.id, t.year, day).run();
    return json({ ok: true, day, buttons: n, ink: inkOk, inkUntil: inkTo, collector: await adventCollector(env, u.id, t.year), collectorBtns: BTN.badges.collector });
  }
  if (m === 'POST' && p === '/api/admin/advent') { // Алина отмечает в кабинете, какую вещь или файл положить в какое окошко
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({})), day = Math.floor(Number(b.day));
    const isFile = b.kind === 'file';
    if (!(day >= 1 && day <= 31) || (isFile ? !okFile(String(b.item)) : !okItem(b.kind, b.item))) fail(400, 'bad');
    if (b.on === false) {
      await env.DB.prepare('DELETE FROM advent_plan WHERE day = ? AND kind = ? AND item = ?').bind(day, b.kind, String(b.item)).run();
      if (isFile) await adventFileDrop(env, String(b.item));
    } else await env.DB.prepare('INSERT OR IGNORE INTO advent_plan (day, kind, item) VALUES (?, ?, ?)').bind(day, b.kind, String(b.item)).run();
    return json({ ok: true, plan: (await env.DB.prepare('SELECT day, kind, item FROM advent_plan ORDER BY day').all()).results });
  }
  if (m === 'POST' && p === '/api/admin/advent/file') { // файл в окно адвента — с компьютера (не ссылкой): в R2 (advent/…) и сразу в план окна
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (!env.MEDIA) fail(503, 'storage');
    const f = await req.formData().catch(() => null);
    if (!f) fail(400, 'bad');
    const day = Math.floor(Number(f.get('day'))), file = f.get('file'), prev = f.get('preview');
    if (!(day >= 1 && day <= 31)) fail(400, 'day');
    if (!(file instanceof File) || !file.size) fail(400, 'file');
    if (file.size > ADVENT_FILE_MAX) fail(413, 'big');
    const name = String(f.get('name') || file.name || 'file').replace(/[\\/\u0000-\u001f"]/g, '_').trim().slice(0, 120) || 'file';
    const cap = { en: '', ru: '', lv: '' };
    try { const c = JSON.parse(String(f.get('c') || '{}')); for (const l of ['en', 'ru', 'lv']) cap[l] = String(c && c[l] || '').trim().slice(0, 160); } catch (e) { /* без подписи */ }
    const hasPrev = prev instanceof File && prev.size > 0;
    if (hasPrev && !ADVENT_IMG[String(prev.type || '')]) fail(400, 'type'); // превью — только jpg, png, webp или gif
    if (hasPrev && prev.size > 6e6) fail(413, 'big');
    const id = randomHex(16);
    const key = await adventPut(env, file, id, name, false);
    const pv = hasPrev ? await adventPut(env, prev, id, name, true) : (ADVENT_IMG[String(file.type || '')] ? key : ''); // картинка сама себе превью
    const item = JSON.stringify({ u: '/media/' + key, p: pv ? '/media/' + pv : '', n: name, c: cap, s: file.size });
    await env.DB.prepare("INSERT OR IGNORE INTO advent_plan (day, kind, item) VALUES (?, 'file', ?)").bind(day, item).run();
    return json({ ok: true, day, item, plan: (await env.DB.prepare('SELECT day, kind, item FROM advent_plan ORDER BY day').all()).results });
  }
  if (m === 'POST' && p === '/api/admin/advent/file/edit') { // файл в окне: посмотреть, поправить имя и подпись, заменить сам файл или картинку
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (!env.MEDIA) fail(503, 'storage');
    const f = await req.formData().catch(() => null);
    if (!f) fail(400, 'bad');
    const day = Math.floor(Number(f.get('day'))), oldItem = String(f.get('item') || '');
    if (!(day >= 1 && day <= 31) || !okFile(oldItem)) fail(400, 'bad');
    if (!(await env.DB.prepare("SELECT 1 FROM advent_plan WHERE day = ? AND kind = 'file' AND item = ?").bind(day, oldItem).first())) fail(404, 'file');
    const old = JSON.parse(oldItem), file = f.get('file'), prev = f.get('preview');
    const name = String(f.get('name') || old.n || 'file').replace(/[\\/\u0000-\u001f"]/g, '_').trim().slice(0, 120) || 'file';
    const cap = { en: '', ru: '', lv: '' };
    try { const c = JSON.parse(String(f.get('c') || '{}')); for (const l of ['en', 'ru', 'lv']) cap[l] = String(c && c[l] || '').trim().slice(0, 160); } catch (e) { /* без подписи */ }
    let url = String(old.u), pv = String(old.p || ''), size = Number(old.s) || 0;
    if (file instanceof File && file.size) { // новый файл — новое имя в адресе, старое превью к нему не подходит
      if (file.size > ADVENT_FILE_MAX) fail(413, 'big');
      url = '/media/' + await adventPut(env, file, randomHex(16), name, false); size = file.size;
      pv = ADVENT_IMG[String(file.type || '')] ? url : '';
    }
    if (prev instanceof File && prev.size) {
      if (!ADVENT_IMG[String(prev.type || '')]) fail(400, 'type');
      if (prev.size > 6e6) fail(413, 'big');
      pv = '/media/' + await adventPut(env, prev, randomHex(16), name, true);
    }
    if (String(f.get('noPreview') || '') === '1') pv = '';
    const item = JSON.stringify({ u: url, p: pv, n: name, c: cap, s: size });
    if (item !== oldItem) {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM advent_plan WHERE day = ? AND kind = 'file' AND item = ?").bind(day, oldItem),
        env.DB.prepare("INSERT OR IGNORE INTO advent_plan (day, kind, item) VALUES (?, 'file', ?)").bind(day, item),
      ]);
      const keep = new Set(advFileKeys(item)), drop = advFileKeys(oldItem);
      for (const k of drop) if (!keep.has(k) && !(await advFileUsed(env, k))) await env.MEDIA.delete(k).catch(() => {}); // старый файл/картинка больше не нужны
    }
    return json({ ok: true, day, item, plan: (await env.DB.prepare('SELECT day, kind, item FROM advent_plan ORDER BY day').all()).results });
  }
  // картины и палитры, добавленные с сайта (галереи «Мой скетчбук», раздел «Палитры», очередь дней ЭКСТРА)
  if (m === 'GET' && p === '/api/palettes') {
    const { q, rows } = await extraQueue(env, req);
    const hidden = (await env.DB.prepare('SELECT src, thumb, gallery FROM art_hidden ORDER BY created_at DESC').all()).results;
    return json({ added: rows.filter(r => !r.hidden).reverse().map(artEntry), hidden, queue: q.map(x => x.k), month: extraMonth() }, 200, { 'cache-control': 'no-cache' });
  }
  if (m === 'GET' && p === '/api/extra-palettes.js') {
    const { q } = await extraQueue(env, req);
    return new Response('window.EXTRA_PALETTES=' + JSON.stringify(q) + ';\n', { headers: { 'content-type': 'application/javascript; charset=utf-8', 'cache-control': 'public, max-age=300' } });
  }
  if (m === 'POST' && p === '/api/admin/art') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (!env.MEDIA) fail(503, 'storage');
    const f = await req.formData(), full = f.get('full'), thumb = f.get('thumb');
    let meta; try { meta = JSON.parse(String(f.get('meta') || '{}')); } catch (e) { fail(400, 'bad'); }
    const gallery = String(meta.gallery || '');
    const skOwn = SK_CUSTOM.test(gallery) && (await sketchCfg(env)).custom.some(c => c.id === gallery); // новый раздел скетчбука
    if (!(ART_GALLERIES.includes(gallery) || skOwn) || !full || !thumb || full.size > 6e6 || thumb.size > 2e6) fail(400, 'bad');
    const title = [0, 1, 2].map(i => String((meta.title || [])[i] || (meta.title || [])[0] || '').trim().slice(0, 80));
    const colors = (meta.colors || []).slice(0, 6).map(c => [String(c[0]).toUpperCase(), ...[1, 2, 3].map(i => String(c[i] || '').slice(0, 40))]);
    // из галереи «Мой скетчбук» — просто картина (palette: false); со страницы «Палитры» — с палитрой и в очередь ЭКСТРА (AI-арт — никогда)
    const palette = gallery !== 'ai-art' && meta.palette !== false ? 1 : 0;
    if (palette && (!title[0] || colors.length !== 6 || !colors.every(c => /^#[0-9A-F]{6}$/.test(c[0])))) fail(400, 'bad');
    const key = 'art-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const meta2 = { httpMetadata: { contentType: 'image/jpeg' } };
    await Promise.all([env.MEDIA.put(`art/${key}.jpg`, await full.arrayBuffer(), meta2), env.MEDIA.put(`art/${key}-800.jpg`, await thumb.arrayBuffer(), meta2)]);
    // в очередь ЭКСТРА: сразу после текущего месяца и после уже ждущих добавленных
    let pos = null;
    if (palette) {
      const { q, rows } = await extraQueue(env, req), mine = new Set(rows.map(r => r.key)), mi = extraMonth();
      pos = Math.min(q.length, Math.max(0, mi + 1 + q.filter((x, j) => j > mi && mine.has(x.k)).length));
    }
    await env.DB.prepare('INSERT INTO art_added (key, gallery, title, colors, w, h, palette, pos, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(key, gallery, JSON.stringify(title), JSON.stringify(colors), Math.round(Number(meta.w) || 800), Math.round(Number(meta.h) || 600), palette, pos, now()).run();
    const row = await env.DB.prepare('SELECT * FROM art_added WHERE key = ?').bind(key).first();
    sketchCache.at = 0;
    return json({ ok: true, item: artEntry(row), extraMonth: pos });
  }
  // Скетчбук: разделы (порядок, скрытые, названия, новые) — GET всем, POST только Алине
  if (m === 'GET' && p === '/api/sketchbook') return json(await sketchCfg(env), 200, { 'cache-control': 'no-cache' });
  if (m === 'POST' && p === '/api/admin/sketchbook') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const cfg = { ...cleanSketch(await req.json().catch(() => ({}))), at: now() };
    await setMeta(env, 'sketchbook', JSON.stringify(cfg));
    sketchCache.at = 0;
    return json({ ok: true, cfg: await sketchCfg(env) });
  }
  if (m === 'POST' && p === '/api/admin/art/hide') { // скрыть / вернуть картину из статики в галерее
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const src = String(b.src || ''), thumb = String(b.thumb || '');
    if (!/^images\/[a-z0-9-]+\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(src)) fail(400, 'bad');
    if (b.hide === false) await env.DB.prepare('DELETE FROM art_hidden WHERE src = ?').bind(src).run();
    else await env.DB.prepare('INSERT OR REPLACE INTO art_hidden (src, thumb, gallery, created_at) VALUES (?, ?, ?, ?)')
      .bind(src, /^images\/[\w./-]+$/.test(thumb) ? thumb : src, String(b.gallery || '').slice(0, 30), now()).run();
    hiddenArtCache.at = 0;
    return json({ ok: true });
  }
  if (m === 'POST' && p === '/api/admin/art/delete') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const row = await env.DB.prepare('SELECT * FROM art_added WHERE key = ?').bind(String(b.key || '')).first();
    if (!row) fail(404, 'not_found');
    // уже была палитрой дня ЭКСТРА (или идёт в этом месяце) — остаётся в очереди, чтобы прошлые месяцы не поменялись; иначе убираем и из очереди
    const { q } = await extraQueue(env, req), j = q.findIndex(x => x.k === row.key);
    if (j > extraMonth() || j < 0) {
      await env.DB.prepare('UPDATE art_added SET hidden = 1, removed_at = ? WHERE id = ?').bind(now(), row.id).run();
      if (env.MEDIA) await env.MEDIA.delete([`art/${row.key}.jpg`, `art/${row.key}-800.jpg`]);
    } else await env.DB.prepare('UPDATE art_added SET hidden = 1 WHERE id = ?').bind(row.id).run();
    sketchCache.at = 0;
    return json({ ok: true });
  }
  if (p === '/api/admin/langs') return langAdminApi(req, env, { needUser, isAdmin, fail, json });
  if (m === 'GET' && p === '/api/admin/users') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    return json({ users: (await env.DB.prepare(`SELECT u.id, u.nick, u.email, COALESCE(u.mail_news, 0) AS mail_news, u.created_at, u.last_seen, u.banned, u.best, u.picks, u.avatar, COALESCE(u.buttons, 0) AS buttons, u.pw IS NOT NULL AS haspw, u.pw_temp, substr(u.sub, 1, 2) AS via, COALESCE(u.atags, '') AS atags,
      (SELECT COUNT(*) FROM users f WHERE f.referrer = u.id) AS invited,
      (SELECT COUNT(*) FROM gifts g WHERE g.user_id = u.id) AS gifts,
      (SELECT COUNT(*) FROM posts w WHERE w.user_id = u.id) AS works FROM users u ORDER BY u.created_at DESC`).all()).results, tagColors: await tagColors(env) });
  }
  // теги птичек в кабинете (видит только админ): users.atags — через запятую
  if (m === 'POST' && p === '/api/admin/tag-color') { // цвет тега: meta atag_colors = {тег: '#rrggbb'}
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({})), t = String(b.tag || '').trim().slice(0, 40), c = String(b.color || '');
    if (!t || (c && !/^#[0-9a-f]{6}$/i.test(c))) fail(400, 'bad');
    const colors = await tagColors(env);
    if (c) colors[t] = c; else delete colors[t];
    await env.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('atag_colors', ?)").bind(JSON.stringify(colors)).run();
    return json({ ok: true, colors });
  }
  if (m === 'POST' && p === '/api/admin/tags') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const tags = [...new Set((Array.isArray(b.tags) ? b.tags : []).map(t => String(t).replace(/,/g, ' ').trim().slice(0, 40)).filter(Boolean))].slice(0, 30);
    await env.DB.prepare('UPDATE users SET atags = ? WHERE id = ?').bind(tags.join(','), Number(b.uid)).run();
    return json({ ok: true, tags });
  }
  if (p === '/api/admin/blocks') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (m === 'POST') {
      const b = await req.json().catch(() => ({}));
      const id = String(b.id || ''), lang = String(b.lang || '');
      if (!(/^[a-z0-9.-]{1,80}$/.test(id) || /^page:\/[a-z0-9\/-]{0,80}$/.test(id)) || !['en', 'ru', 'lv', '*'].includes(lang)) fail(400, 'bad');
      if (id.startsWith('page:')) { // порядок блоков и список новых блоков страницы
        if (b.html == null) await env.DB.prepare("DELETE FROM site_blocks WHERE id = ? AND lang = '*'").bind(id).run();
        else await env.DB.prepare("INSERT INTO site_blocks (id, lang, html, hidden, page, updated_at) VALUES (?, '*', ?, 0, ?, ?) ON CONFLICT(id, lang) DO UPDATE SET html = excluded.html, updated_at = excluded.updated_at").bind(id, String(b.html).slice(0, 20000), String(b.page || '').slice(0, 200), now()).run();
      } else if (lang === '*') {
        if (b.hidden) await env.DB.prepare('INSERT INTO site_blocks (id, lang, hidden, page, updated_at) VALUES (?, ?, 1, ?, ?) ON CONFLICT(id, lang) DO UPDATE SET hidden = 1, page = excluded.page, updated_at = excluded.updated_at').bind(id, '*', String(b.page || '').slice(0, 200), now()).run();
        else await env.DB.prepare("DELETE FROM site_blocks WHERE id = ? AND lang = '*'").bind(id).run();
      } else if (b.html == null) await env.DB.prepare('DELETE FROM site_blocks WHERE id = ? AND lang = ?').bind(id, lang).run(); // «вернуть как было»
      else {
        const html = String(b.html);
        if (html.length > 300000) fail(413, 'big');
        await env.DB.prepare('INSERT INTO site_blocks (id, lang, html, page, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id, lang) DO UPDATE SET html = excluded.html, page = excluded.page, updated_at = excluded.updated_at')
          .bind(id, lang, html, String(b.page || '').slice(0, 200), now()).run();
      }
      blocksCache = { at: 0, rows: null };
    }
    return json({ blocks: (await env.DB.prepare('SELECT id, lang, hidden, page, updated_at, html FROM site_blocks ORDER BY updated_at DESC').all()).results });
  }
  if (p === '/api/admin/subscribers') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    let retried = 0;
    if (m === 'POST') { const b = await req.json().catch(() => ({}));
      if ('kitForm' in b) await setMeta(env, 'kit_form', kitFormOf(b.kitForm)); // номер формы Kit (из кода встраивания или ссылки)
      else if (b.retry) { const form = ((await getMeta(env, 'kit_form')) || KIT_FORM); // «Отправить в Kit ещё раз» — кто не дошёл
        for (const r of (await env.DB.prepare("SELECT id, email FROM subscribers WHERE topic = 'news' AND kit_at = 0 LIMIT 40").all()).results) if (!(await kitSync(env, r, form, null))) retried++; }
      else await env.DB.prepare('DELETE FROM subscribers WHERE id = ?').bind(Number(b.id)).run(); }
    return json({ kitForm: ((await getMeta(env, 'kit_form')) || KIT_FORM), kitKey: !!env.KIT_KEY, retried,
      subscribers: (await env.DB.prepare('SELECT id, email, topic, lang, consent, created_at, kit_at, kit_err FROM subscribers ORDER BY created_at DESC').all()).results });
  }
  if (m === 'GET' && p === '/api/flock/find') {
    const q = String(url.searchParams.get('nick') || '').trim().replace(/^@/, '').slice(0, 40);
    if (q.length < 2) return json({ birds: [] });
    const exact = await env.DB.prepare('SELECT id, nick FROM users WHERE banned = 0 AND nick = ? COLLATE NOCASE').bind(q).first();
    const rows = exact ? [exact] : (await env.DB.prepare("SELECT id, nick FROM users WHERE banned = 0 AND nick LIKE ? ESCAPE '\\' ORDER BY COALESCE(last_seen, created_at) DESC LIMIT 5")
      .bind(q.replace(/[\\%_]/g, c => '\\' + c) + '%').all()).results;
    return json({ birds: rows.map(r => ({ id: r.id, nick: r.nick })) });
  }
  // шапка сайта: кто вошёл (для кнопки входа и птички-аватара)
  // ---------- PIN админа и код восстановления ----------
  if (m === 'GET' && p === '/api/admin/sec') {
    const u = await needUser(req, env), sec = await loadSec(env, true);
    if (!(await adminIdentity(u, env))) fail(403, 'admin');
    return json({ pinSet: !!sec.pin, pinOk: await isAdmin(u, env), recoverySet: !!(await getMeta(env, 'recovery_hash')), recoveryAt: Number(await getMeta(env, 'recovery_at')) || 0, locked: await secLocked(env, 'pin_fail') }, 200, { 'cache-control': 'no-store' });
  }
  if (m === 'POST' && p === '/api/admin/pin/verify') {
    const u = await needUser(req, env), sec = await loadSec(env, true);
    if (!(await adminIdentity(u, env))) fail(403, 'admin');
    if (!sec.pin) return json({ ok: true });
    const lock = await secLocked(env, 'pin_fail'); if (lock) return json({ error: 'locked', minutes: lock }, 429);
    const b = await req.json().catch(() => ({})), [salt, hash] = sec.pin.split(':');
    if (await pinHash(String(b.pin || ''), salt) !== hash) { await secFail(env, 'pin_fail'); fail(403, 'pin'); }
    await setMeta(env, 'pin_fail', '');
    await env.DB.prepare('UPDATE sessions SET pin_ok = 1 WHERE token = ?').bind(u._tok).run();
    return json({ ok: true });
  }
  // задать / сменить / убрать PIN (только админ с уже введённым PIN); {pin: ''} — убрать
  if (m === 'POST' && p === '/api/admin/pin/set') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({})), pin = String(b.pin || '');
    if (pin && !/^\d{4,12}$/.test(pin)) fail(400, 'pin_format'); // 4–12 цифр
    if (pin) { const salt = randomHex(16); await setMeta(env, 'admin_pin', salt + ':' + await pinHash(pin, salt)); } else await setMeta(env, 'admin_pin', '');
    await env.DB.prepare('UPDATE sessions SET pin_ok = 0 WHERE user_id = ? AND token != ?').bind(u.id, u._tok).run(); // другие устройства — ввести PIN заново
    await env.DB.prepare('UPDATE sessions SET pin_ok = 1 WHERE token = ?').bind(u._tok).run();
    await loadSec(env, true);
    return json({ ok: true, pinSet: !!pin });
  }
  // новый код восстановления: показывается один раз, на сайте — только его sha256; старый перестаёт работать
  if (m === 'POST' && p === '/api/admin/recovery/new') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (!(await loadSec(env, true)).pin) fail(400, 'pin_first'); // без PIN код мог бы перевыпустить тот, кто забрал Google
    const raw = [...crypto.getRandomValues(new Uint8Array(20))].map(x => RC_ABC[x % 32]).join(''); // 20 знаков × 5 бит = 100 бит
    await setMeta(env, 'recovery_hash', await sha256('rc:' + raw)); await setMeta(env, 'recovery_at', String(now()));
    return json({ code: raw.match(/.{5}/g).join('-') });
  }
  // вход по коду восстановления: любой вошедший через Google аккаунт становится админом, прежний — нет
  if (m === 'POST' && p === '/api/recover') {
    const u = await needUser(req, env);
    const rk = 'rc_fail:' + u.id, lock = await secLocked(env, rk); if (lock) return json({ error: 'locked', minutes: lock }, 429);
    const b = await req.json().catch(() => ({})), want = await getMeta(env, 'recovery_hash');
    if (!want || await sha256('rc:' + rcNorm(b.code)) !== want) { await secFail(env, rk); fail(403, 'code'); }
    await setMeta(env, rk, '');
    const old = (await loadSec(env, true)).ids;
    // прежние админы (по почте и по id) выходят отовсюду
    const admins = (await env.DB.prepare('SELECT id, email FROM users WHERE email IS NOT NULL').all()).results;
    const oldIds = [...old];
    for (const a of admins) if (a.email && ADMIN_HASHES.includes(await sha256(a.email.toLowerCase()))) oldIds.push(a.id);
    for (const id of oldIds.filter(id => id !== u.id)) await env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id).run();
    await setMeta(env, 'admin_ids', JSON.stringify([u.id]));
    await setMeta(env, 'admin_email_off', '1');
    await setMeta(env, 'admin_pin', ''); // PIN мог знать тот, кто забрал аккаунт, — задать новый
    await setMeta(env, 'recovery_hash', ''); // код одноразовый
    await setMeta(env, 'backup_token', randomHex(24)); // старый ключ автокопии больше не работает
    await env.DB.prepare('UPDATE sessions SET pin_ok = 1 WHERE token = ?').bind(u._tok).run();
    await loadSec(env, true);
    return json({ ok: true });
  }
  if (m === 'GET' && p === '/api/whoami') {
    const u = await currentUser(req, env);
    const earned = u && u.nick && !u.banned ? await award(env, u.id, 'daily', rigaDay(), BTN.daily) : 0; // +3 пуговки за первый заход за сутки (шапка спрашивает на каждой странице)
    // зарплата от «администрации Воббленда»: пуговки уже начислены, а конвертик ещё не открыт (seen = 0)
    const wl = u && wlLang(req); if (wl && wl !== u.lang) await env.DB.prepare('UPDATE users SET lang = ? WHERE id = ?').bind(wl, u.id).run().catch(() => {}); // язык праздничных писем (worker/wl-holidays.js)
    // дальше — независимые чтения, разом (шапка спрашивает это на каждой странице, по очереди выходило долго)
    const ok = u && !u.banned;
    const [news, streak, titos, adm, ident, study, english, norsk, nederlands, dish] = await Promise.all([
      newsOf(env, req, u), // «конвертик»: зарплата, подарки, адвент… (site/assets/news.js)
      // серия челленджа — для меню аватара в шапке (этап 14 Б)
      ok && u.nick ? env.DB.prepare('SELECT day, ai FROM posts WHERE user_id = ?').bind(u.id).all().then(r => streaks(streakDays(r.results)).current) : 0,
      ok ? env.DB.prepare('SELECT * FROM titos WHERE user_id = ?').bind(u.id).first().then(t => titosState(t, RULES, titosHelpers(env))) : null, // кофейник Титоса (worker/titos.js)
      ok ? isAdmin(u, env) : false, ok ? adminIdentity(u, env) : false,
      ok ? studyOk(u, env, studyHelpers(env)) : false, ok ? englishOk(u, env, studyHelpers(env)) : false, ok ? norskOk(u, env, studyHelpers(env)) : false, ok ? nederlandsOk(u, env, studyHelpers(env)) : false,
      ok && u.nick && RULES.cookOn ? dishOf(env, u.id).catch(() => null) : null]); // блюдо с кухни — значок в играх (site/assets/dish-chip.js)
    return json({ user: u && !u.banned ? { id: u.id, nick: u.nick || null, admin: adm, pin: !adm && ident ? 1 : 0, avatar: avatarOf(u), box0: u.box0 || '', buttons: (u.buttons || 0) + earned, earned, streak, news, friendBtns: BTN.friend, dish, titos, study: study ? 1 : 0, english: english ? 1 : 0, norsk: norsk ? 1 : 0, nederlands: nederlands ? 1 : 0, norsklv: (adm || (u.nick && NORSK_LV_NICKS.includes(String(u.nick).toLowerCase()))) ? 1 : 0, pwTemp: u.pw_temp ? 1 : 0, mailAsk: mailAsk(env, u) ? 1 : 0 } : null, clientId: env.GOOGLE_CLIENT_ID, dev: env.DEV_FAKE_LOGIN === '1', mail: mailOn(env) });
  }
  // название видео YouTube (oEmbed), чтобы подписи уроков на сайте совпадали с видео; кэш на сутки
  if (m === 'GET' && p === '/api/v2/yt') {
    const id = url.searchParams.get('id') || '';
    if (!/^[\w-]{6,20}$/.test(id)) return json({ title: '' }, 400);
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://youtu.be/${id}`, { cf: { cacheTtl: 86400, cacheEverything: true } }).catch(() => null);
    const d = r && r.ok ? await r.json().catch(() => null) : null;
    return json({ title: (d && d.title) || '' }, 200, { 'cache-control': 'public, max-age=86400' });
  }
  // VIP-видео (редизайн 2.0, 10.11.2026): ссылка YouTube «по ссылке» отдаётся только вошедшим — в HTML её нет
  if (m === 'GET' && p === '/api/v2/vip') {
    const u = await currentUser(req, env);
    if (!u || u.banned) return json({ login: true, videos: [] }, 200, { 'cache-control': 'no-store' });
    const added = (await guidesList(guidesHelpers(env))).filter(x => x.kind === 'video' && x.vip && !x.hidden && !x.soon && x.yt).map(x => guideOut(x, true)); // добавленные в кабинете — новее
    return json({ videos: [...added.map(x => ({ id: x.yt, key: x.id, t: x.t, cover: x.cover })), ...(await getMeta(env, 'v2_guides_base') === '1' ? [] : VIP_VIDEOS.filter(v => !added.some(x => x.yt === v.id)))] } /* встроенный VIP уже в списке кабинета (worker/guides.js withBase) */, 200, { 'cache-control': 'no-store' });
  }
  if (m === 'GET' && p === '/api/news') return json({ news: await newsOf(env, req, await currentUser(req, env)) }, 200, { 'cache-control': 'no-store' });
  if (m === 'GET' && p === '/api/news/history') return json({ items: await newsHistory(env, await currentUser(req, env)) }, 200, { 'cache-control': 'no-store' });
  if (m === 'GET' && p === '/api/config') return json({ ready: true, clientId: env.GOOGLE_CLIENT_ID, dev: env.DEV_FAKE_LOGIN === '1', mail: mailOn(env) });

  if (m === 'POST' && p === '/api/login') {
    const body = await req.json().catch(() => ({}));
    let who;
    if (env.DEV_FAKE_LOGIN === '1' && String(body.credential).startsWith('dev:')) {
      const name = String(body.credential).slice(4) || 'tester';
      who = { sub: 'dev:' + name, email: name + '@example.com' };
    } else who = await verifyGoogle(body.credential, env);
    let u = await env.DB.prepare('SELECT * FROM users WHERE sub = ?').bind(who.sub).first() || await googleLink(env, who); // одна почта = один аккаунт (worker/auth.js)
    if (!u) {
      await env.DB.prepare('INSERT INTO users (sub, email, created_at) VALUES (?, ?, ?)').bind(who.sub, who.email, now()).run();
      await bump(env, 'users_total', 'SELECT COUNT(*) AS n FROM users');
      u = await env.DB.prepare('SELECT * FROM users WHERE sub = ?').bind(who.sub).first();
    } else if (who.email && who.email !== u.email) {
      await env.DB.prepare('UPDATE users SET email = ? WHERE id = ?').bind(who.email, u.id).run();
    }
    if (u.banned) fail(403, 'banned');
    const token = randomHex(32);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM sessions WHERE expires < ?').bind(now()),
      env.DB.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').bind(token, u.id, now() + SESSION_DAYS * 86400),
    ]);
    await funnelStep(env, req, 'login', 'google', authHelpers(env));
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie(token, SESSION_DAYS * 86400) });
  }

  if (m === 'POST' && p === '/api/logout') {
    const token = cookie(req, 'pp_s');
    if (token) await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }

  if (m === 'GET' && p === '/api/today') { // карточка дня (site/assets/day-card.js); ?log=1 — и история пуговок
    const u = await currentUser(req, env);
    if (!u || !u.nick || u.banned) return json({ guest: true }, 200, { 'cache-control': 'no-store' });
    const L = Math.max(0, ['en', 'ru', 'lv'].indexOf(url.searchParams.get('lang')));
    return json(await dayCard(env, req, u, L, url.searchParams.get('log') === '1'), 200, { 'cache-control': 'no-store' });
  }
  if (m === 'GET' && p === '/api/me') {
    const u = await currentUser(req, env);
    if (!u) return json({ user: null });
    const earned = u.nick && !u.banned ? await award(env, u.id, 'daily', rigaDay(), BTN.daily) : 0; // +3 за первый заход за сутки
    if (earned) u.buttons = (u.buttons || 0) + earned;
    const rows = (await env.DB.prepare('SELECT id, day, theme, bw, ai, tod, hidden, created_at FROM posts WHERE user_id = ? ORDER BY day DESC').bind(u.id).all()).results;
    const st = streaks(streakDays(rows));
    const pickUser = Number(await getMeta(env, 'pick_user'));
    const kept = mergedBadges(u, rows).filter(b => b !== 'pick_past' || pickUser !== u.id);
    if (pickUser === u.id) kept.push('pick');
    const admin = await isAdmin(u, env);
    const bestNow = mergedBest(u, streakDays(rows));
    const forBadges = u.nick && !u.banned ? await awardBadges(env, u.id, bestNow, kept) : { total: 0, got: [] };
    if (forBadges.total) u.buttons = (u.buttons || 0) + forBadges.total;
    for (const b of forBadges.got) await flockEventDb(env, 'badge', u, { badge: b }); // новости стаи: «У @ник новый бейдж»
    const full = admin && url.searchParams.get('full'); // хранилище считается по всей таблице работ — только для строки admin на странице челленджа (?full=1), не в каждом /api/me
    const [stRaw, migration] = full ? await Promise.all([storageUsed(env), env.MEDIA ? migrationStatus(env) : undefined]) : [];
    const storage = full ? Math.round(stRaw * 1000) / 10 : undefined;
    return json({ user: { storage, migration, picks: u.picks || 0, gold: (u.picks || 0) >= GOLD_PICKS, nick: u.nick, pw: !!u.pw, mail: mailOn(env), email: !!u.email, adventMail: !!u.advent_mail, wlMail: !u.wl_mail_off, mailPrefs: mailPrefs(u), newsOff: !!u.news_off, adventAsk: adventAsk(rigaDay()), consent: !!u.consent, banned: !!u.banned, admin: await isAdmin(u, env), current: st.current,
      best: mergedBest(u, streakDays(rows)), keptBadges: kept, posts: rows, id: u.id, avatar: avatarOf(u), room: roomOf(u), earned, badgeEarned: forBadges, btn: await buttonStatus(env, u),
      gifts: (await env.DB.prepare('SELECT id, kind, item, note, status, created_at FROM gifts WHERE user_id = ? ORDER BY created_at DESC').bind(u.id).all()).results } });
  }

  // ---------- магазин: вещи из коллекций за пуговки; цену и остаток задаёт Алина в кабинете ----------
  if (m === 'GET' && p === '/api/shop') {
    await ensurePrices(env, req);
    await stockNew(env, req).catch(e => healthErr(env, 'stockNew', e)); // вышли новые вещи — сразу в продаже
    const rows = (await env.DB.prepare('SELECT kind, item, price, stock, added_at FROM shop').all()).results;
    return json({ items: rows.map(shopRow), max: RULES.shopMax, legendMax: RULES.legendMax, lvl: { low: STOCK.low, many: STOCK.many, lowLeg: STOCK.lowLeg, manyLeg: STOCK.manyLeg } }, 200, { 'cache-control': 'no-store' });
  }
  // «Новое в магазине» (этап 6): что и когда появилось — вещи каталога (первое появление пишется в meta new_seen; при первом запуске — shop.added_at) и коллекции карточек, за 30 дней
  if (m === 'GET' && p === '/api/new') {
    const cat = await catalog(env, req), keys = Object.entries(cat.items || {}).flatMap(([k, vs]) => vs.map(v => k + '|' + v));
    let seen = null; try { seen = JSON.parse(await getMeta(env, 'new_seen') || 'null'); } catch (e) { /* заново */ }
    let dirty = false;
    if (!seen) { seen = {}; dirty = true; for (const r of (await env.DB.prepare('SELECT kind, item, added_at FROM shop').all()).results) seen[r.kind + '|' + r.item] = r.added_at || 0; for (const x of keys) if (seen[x] == null) seen[x] = 0; }
    for (const x of keys) if (seen[x] == null) { seen[x] = now(); dirty = true; }
    if (dirty && keys.length) await setMeta(env, 'new_seen', JSON.stringify(seen));
    const since = now() - 30 * 86400, has = new Set(keys);
    const items = Object.entries(seen).filter(([x, at]) => at > since && has.has(x)).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([x, at]) => { const [kind, item] = x.split('|'); return { kind, item, at }; });
    const cards = (await env.DB.prepare('SELECT s.slug, s.en, s.ru, s.lv, s.created_at AS at, COUNT(c.id) AS n FROM card_sets s LEFT JOIN cards c ON c.collection = s.slug AND COALESCE(c.hidden, 0) = 0 WHERE s.created_at > ? GROUP BY s.slug ORDER BY s.created_at DESC').bind(since).all().catch(() => ({ results: [] }))).results
      .filter(s => s.n > 0).map(s => ({ slug: s.slug, title: { en: s.en, ru: s.ru, lv: s.lv }, at: s.at, n: s.n }));
    return json({ items, cards }, 200, { 'cache-control': 'no-store' });
  }
  if (m === 'POST' && p === '/api/shop/buy') {
    const u = await needUser(req, env);
    if (!u.nick) fail(400, 'nick');
    const b = await req.json().catch(() => ({}));
    const kind = String(b.kind || ''), item = String(b.item || '');
    if (!GIFT_KINDS.includes(kind) || !item) fail(400, 'bad');
    const row = await env.DB.prepare('SELECT price, stock FROM shop WHERE kind = ? AND item = ?').bind(kind, item).first();
    if (!row || row.stock <= 0) fail(409, 'soldout');
    row.price = priceNow(kind, item, row.price, row.stock); // цена сейчас (категория × уровень цен × остаток; легендарные — как поставила Алина)
    if (b.price != null && Number(b.price) !== row.price) return json({ error: 'price', price: row.price }, 409); // пока смотрели — цена изменилась
    const sur = item === '?' || kind === 'any' ? await surpriseKI(env, req, u.id, kind, item) : null; // «🎲 Сюрприз» — случайная вещь, которой ещё нет
    if (sur === null && (item === '?' || kind === 'any')) fail(409, 'all');
    const gk = sur ? sur[0] : kind, got = sur ? sur[1] : item;
    if (!sur && await copies(env, u.id, kind, item) >= legMax(kind, item)) fail(409, 'limit'); // обычных — до 3 одинаковых, легендарных — 1
    if ((u.buttons || 0) < row.price) fail(402, 'poor');
    // остаток и пуговки списываем условно (если кто-то успел раньше — ничего не теряется)
    const s1 = await env.DB.prepare('UPDATE shop SET stock = stock - 1 WHERE kind = ? AND item = ? AND stock > 0').bind(kind, item).run();
    if (!s1.meta.changes) fail(409, 'soldout');
    const s2 = await env.DB.prepare('UPDATE users SET buttons = COALESCE(buttons, 0) - ? WHERE id = ? AND COALESCE(buttons, 0) >= ?').bind(row.price, u.id, row.price).run();
    if (!s2.meta.changes) { await env.DB.prepare('UPDATE shop SET stock = stock + 1 WHERE kind = ? AND item = ?').bind(kind, item).run(); fail(402, 'poor'); }
    const g = await env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, ?, ?, 'shop', 'bag', ?, ?)").bind(u.id, gk, got, now(), now()).run();
    await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(u.id, 'buy', String(g.meta.last_row_id), -row.price, rigaDay(), now()).run();
    if (isLeg(gk, got)) await flockEventDb(env, 'legend', u, { kind: gk, item: got, key: 'g' + g.meta.last_row_id }); // новости стаи: легендарная вещь ★
    return json({ ok: true, buttons: (u.buttons || 0) - row.price, kind: gk, item: got });
  }
  // ценность всех вещей: «выровнять» (вернуть рекомендуемую из каталога) или дороже/дешевле на pct %
  // % категории: 100 — обычная цена; цены всех вещей категории сразу пересчитываются
  if (m === 'POST' && p === '/api/admin/shop/cats') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const r = cleanRules({ ...RULES, catMult: { ...(RULES.catMult || {}), ...(b.mult || {}) } });
    await setMeta(env, 'rules', JSON.stringify(r)); rulesAt = 0; await loadRules(env);
    return json({ ok: true, catMult: RULES.catMult, items: (await env.DB.prepare('SELECT kind, item, price, stock, added_at FROM shop').all()).results.map(shopRow) });
  }
  if (m === 'POST' && p === '/api/admin/shop/reprice') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    if (b.mode === 'reset') {
      const list = Object.entries((await catalog(env, req)).prices || {});
      const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock) VALUES (?, ?, ?, 0) ON CONFLICT(kind, item) DO UPDATE SET price = excluded.price');
      for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(([k, pr]) => { const j = k.indexOf('|'); return st.bind(k.slice(0, j), k.slice(j + 1), pr); }));
    } else if (b.mode === 'up' || b.mode === 'down') {
      const pct = Math.max(1, Math.min(90, Math.round(Number(b.pct) || 10))), f = b.mode === 'up' ? 1 + pct / 100 : 1 - pct / 100;
      await env.DB.prepare('UPDATE shop SET price = MAX(5, CAST(ROUND(price * ? / 5.0) AS INTEGER) * 5) WHERE price > 0').bind(f).run();
    } else fail(400, 'bad');
    await gameUnit(env, true); // цены поменялись — награды игр пересчитать сразу
    return json({ ok: true });
  }
  // пополнить сразу много вещей (категорию, тему, найденное): +add штук каждой; у вещей без цены — цена price
  if (m === 'POST' && p === '/api/admin/shop/restock') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const add = Math.max(1, Math.min(10000, Math.floor(Number(b.add) || 0))), price = Math.max(0, Math.min(100000, Math.floor(Number(b.price) || 0)));
    await ensurePrices(env, req); const cp = (await catalog(env, req)).prices || {}; // у вещи без цены — её ценность из каталога
    const list = (Array.isArray(b.items) ? b.items : []).slice(0, 2000).filter(x => Array.isArray(x) && GIFT_KINDS.includes(String(x[0])) && x[1] && String(x[1]).length <= 40);
    if (!list.length || (!b.set && !(Number(b.add) > 0))) fail(400, 'bad');
    if (b.set) { // поставить остаток ровно [kind, item, n]
      await ensurePrices(env, req); const cp = (await catalog(env, req)).prices || {};
      const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(kind, item) DO UPDATE SET added_at = CASE WHEN excluded.stock > shop.stock THEN excluded.added_at ELSE shop.added_at END, stock = excluded.stock'); // added_at — когда пополнили (для «сначала новые»)
      for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(x => st.bind(String(x[0]), String(x[1]), cp[x[0] + '|' + x[1]] || 30, Math.max(0, Math.min(10000, Math.floor(Number(x[2]) || 0))), now())));
      return json({ ok: true, count: list.length, items: (await env.DB.prepare('SELECT kind, item, price, stock, added_at FROM shop').all()).results.map(shopRow) });
    }
    const st = env.DB.prepare('INSERT INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(kind, item) DO UPDATE SET added_at = excluded.added_at, stock = MIN(100000, shop.stock + excluded.stock), price = CASE WHEN shop.price > 0 THEN shop.price ELSE excluded.price END');
    for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(x => st.bind(String(x[0]), String(x[1]), cp[x[0] + '|' + x[1]] || price, add, now())));
    return json({ ok: true, count: list.length, items: (await env.DB.prepare('SELECT kind, item, price, stock, added_at FROM shop').all()).results.map(shopRow) });
  }
  if (p === '/api/admin/shop') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (m === 'POST') {
      const b = await req.json().catch(() => ({}));
      const kind = String(b.kind || ''), item = String(b.item || '');
      if (!GIFT_KINDS.includes(kind) || !item || item.length > 40) fail(400, 'bad');
      const posted = Math.max(0, Math.min(100000, Math.floor(Number(b.price) || 0))), stock = Math.max(0, Math.min(100000, Math.floor(Number(b.stock) || 0)));
      // цену задают только легендарным; у обычных ценность не меняется (цена считается сама)
      const old = isLeg(kind, item) ? null : await env.DB.prepare('SELECT price FROM shop WHERE kind = ? AND item = ?').bind(kind, item).first();
      const price = isLeg(kind, item) ? posted : old && old.price > 0 ? old.price : (CAT_P && CAT_P[kind + '|' + item]) || posted;
      await env.DB.prepare('INSERT INTO shop (kind, item, price, stock, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(kind, item) DO UPDATE SET added_at = CASE WHEN excluded.stock > shop.stock THEN excluded.added_at ELSE shop.added_at END, price = excluded.price, stock = excluded.stock').bind(kind, item, price, stock, now()).run();
      const row = shopRow({ kind, item, price, stock });
      return json({ ok: true, price, stock, base: row.base, now: row.price });
    }
    await ensurePrices(env, req);
    return json({ items: (await env.DB.prepare('SELECT kind, item, price, stock, added_at FROM shop').all()).results.map(shopRow), suggested: (await catalog(env, req)).prices || {}, economy: await env.DB.prepare('SELECT COALESCE(SUM(COALESCE(buttons, 0)), 0) AS total, COUNT(*) AS birds FROM users WHERE nick IS NOT NULL AND banned = 0').first(), pricing: { ...STOCK, priceMin: RULES.priceMin, priceMax: RULES.priceMax }, level: PLEVEL, catMult: RULES.catMult || {} });
  }
  // подарить купленную в магазине вещь другой птичке: вещь уходит из сумки и приходит ей неоткрытым подарком
  if (m === 'POST' && p === '/api/gift/give') {
    const u = await needUser(req, env);
    if (!u.nick) fail(400, 'nick');
    const b = await req.json().catch(() => ({}));
    const g = await env.DB.prepare("SELECT * FROM gifts WHERE id = ? AND user_id = ? AND status = 'bag'").bind(Number(b.id), u.id).first(); // любую вещь из сумки (раньше — только купленные)
    if (!g) fail(404, 'gift');
    if (!PPCanDo(g.kind, g.item).gift) fail(403, 'legend'); // легендарные не дарятся (PPCanDo)
    if (g.note === 'starter') fail(403, 'starter'); // коробка при регистрации — только своя
    const to = await env.DB.prepare("SELECT id, nick FROM users WHERE nick = ? AND banned = 0 AND id != ?").bind(String(b.to || '').trim().replace(/^@/, ''), u.id).first();
    if (!to) fail(404, 'bird');
    if (await copies(env, to.id, g.kind, g.item) >= RULES.shopMax) fail(409, 'has'); // у получателя уже три таких
    await env.DB.prepare("UPDATE gifts SET user_id = ?, status = 'new', note = ?, created_at = ?, opened_at = NULL WHERE id = ?").bind(to.id, 'from:' + u.nick, now(), g.id).run();
    // если даритель носил эту вещь и другой такой у него нет — снять
    const a = avatarOf(u);
    if (a[g.kind] === g.item && !(await env.DB.prepare("SELECT 1 FROM gifts WHERE user_id = ? AND kind = ? AND item = ? AND status = 'bag'").bind(u.id, g.kind, g.item).first())) {
      delete a[g.kind]; await env.DB.prepare('UPDATE users SET avatar = ? WHERE id = ?').bind(JSON.stringify(a), u.id).run();
    }
    if (ROOM_KINDS.includes(g.kind)) await env.DB.prepare('UPDATE users SET room = ? WHERE id = ?').bind(JSON.stringify(cleanRoom(roomOf(u), await ownedRoom(env, u.id))), u.id).run();
    return json({ ok: true, to: to.nick, avatar: a });
  }
  // продать вещь обратно в магазин: цена одна для всех вещей (RULES.sellPrice), вещь возвращается в магазин (+1 к остатку); легендарные тоже можно
  if (m === 'POST' && p === '/api/gift/sell') {
    const u = await needUser(req, env);
    if (!u.nick) fail(400, 'nick');
    if (!RULES.sellOn) fail(403, 'off');
    const b = await req.json().catch(() => ({}));
    const g = await env.DB.prepare("SELECT * FROM gifts WHERE id = ? AND user_id = ? AND status = 'bag'").bind(Number(b.id), u.id).first();
    if (!g) fail(404, 'gift');
    if (g.note === 'starter') fail(403, 'starter');
    if (!PPCanDo(g.kind, g.item).sell) fail(403, 'sell'); // награды Титоса, вещи адвента — не продаются (PPCanDo)
    const a = await toShop(env, req, u, g);
    const n = RULES.sellPrice;
    await env.DB.prepare('UPDATE users SET buttons = COALESCE(buttons, 0) + ? WHERE id = ?').bind(n, u.id).run();
    await env.DB.prepare('INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(u.id, 'sell', String(g.id), n, rigaDay(), now()).run();
    return json({ ok: true, buttons: (u.buttons || 0) + n, avatar: a, got: n });
  }
  // птичка открыла конвертик с зарплатой — больше не показывать
  if (m === 'POST' && p === '/api/salary/seen') {
    const u = await needUser(req, env);
    await env.DB.prepare("UPDATE button_log SET seen = 1 WHERE user_id = ? AND kind = 'salary' AND seen = 0").bind(u.id).run();
    return json({ ok: true });
  }
  // админ: выдать зарплату всем птичкам (с ником, не заблокированным) — пуговки сразу на счёт, птичке при заходе — конвертик
  if (m === 'POST' && p === '/api/admin/salary') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const n = Math.floor(Number(b.amount) || 0);
    if (n < 1 || n > 10000) fail(400, 'bad');
    const ref = 'sal' + Date.now() + randomHex(2), who = audWhere(b, now()).sql; // «кому» из 📣 Рассылки: все / новые / старые
    const [ins] = await env.DB.batch([
      env.DB.prepare(`INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at, seen) SELECT id, 'salary', ?, ?, ?, ?, 0 FROM users WHERE ${who}`).bind(ref, n, rigaDay(), now()),
      env.DB.prepare(`UPDATE users SET buttons = COALESCE(buttons, 0) + ? WHERE ${who} AND id IN (SELECT user_id FROM button_log WHERE kind = 'salary' AND ref = ?)`).bind(n, ref),
    ]);
    return json({ ok: true, count: ins.meta.changes, amount: n });
  }
  // админ: налог — списать пуговки (N 🔘 или N % от пуговок, не ниже нуля) у всех / у не вернувшихся после регистрации (больше месяца) / у не заходивших дольше days дней
  if (m === 'POST' && p === '/api/admin/tax') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const pct = b.unit === 'pct', n = Math.floor(Number(b.amount) || 0), days = Math.floor(Number(b.days) || 0), t = now();
    if (n < 1 || n > (pct ? 100 : 10000)) fail(400, 'bad');
    const seen = 'COALESCE(last_seen, created_at, 0)';
    const cond = b.who === 'never' ? ` AND created_at < ${t - 30 * 86400} AND ${seen} < COALESCE(created_at, 0) + 86400`
      : b.who === 'idle' ? (days >= 1 && days <= 3650 ? ` AND ${seen} < ${t - days * 86400}` : fail(400, 'bad')) : b.who === 'all' ? '' : fail(400, 'bad');
    const take = pct ? `CAST(COALESCE(buttons, 0) * ${n} / 100 AS INTEGER)` : `MIN(COALESCE(buttons, 0), ${n})`;
    const ref = 'tax' + Date.now() + randomHex(2);
    await env.DB.batch([
      env.DB.prepare(`INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at, seen) SELECT id, 'tax', ?, -(${take}), ?, ?, 1 FROM users WHERE nick IS NOT NULL AND banned = 0${cond} AND ${take} > 0`).bind(ref, rigaDay(), t),
      env.DB.prepare(`UPDATE users SET buttons = MAX(0, COALESCE(buttons, 0) + (SELECT amount FROM button_log l WHERE l.kind = 'tax' AND l.ref = ? AND l.user_id = users.id)) WHERE id IN (SELECT user_id FROM button_log WHERE kind = 'tax' AND ref = ?)`).bind(ref, ref),
    ]);
    const r = await env.DB.prepare("SELECT COUNT(*) AS c, -COALESCE(SUM(amount), 0) AS s FROM button_log WHERE kind = 'tax' AND ref = ?").bind(ref).first();
    return json({ ok: true, count: r.c, total: r.s });
  }
  // админ: начислить всем за прошлые бейджи, рисунки и «Выбор Полли» (можно нажимать сколько угодно — повторно не начислит)
  if (m === 'POST' && p === '/api/admin/buttons-backfill') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    return json({ ok: true, ...(await backfillButtons(env)) });
  }
  // админ меняет пуговки птичке вручную (например, приз)
  if (m === 'POST' && p === '/api/admin/buttons') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    const uid = Number(b.uid), amount = Math.floor(Number(b.amount) || 0);
    if (!uid || !amount || Math.abs(amount) > 100000) fail(400, 'bad');
    await env.DB.prepare('INSERT INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(uid, 'admin', randomHex(6), amount, rigaDay(), now()).run();
    await env.DB.prepare('UPDATE users SET buttons = MAX(0, COALESCE(buttons, 0) + ?) WHERE id = ?').bind(amount, uid).run();
    return json({ ok: true });
  }

  // подарок: открыть и сразу надеть (use) или положить в сумку
  if (m === 'POST' && p === '/api/gift') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    const g = await env.DB.prepare('SELECT * FROM gifts WHERE id = ? AND user_id = ?').bind(Number(b.id), u.id).first();
    if (!g) fail(404, 'gift');
    await env.DB.prepare("UPDATE gifts SET status = 'bag', opened_at = COALESCE(opened_at, ?) WHERE id = ?").bind(now(), g.id).run();
    if (b.use && !ROOM_KINDS.includes(g.kind)) { const a = avatarOf(u); a[g.kind] = g.item; await env.DB.prepare('UPDATE users SET avatar = ? WHERE id = ?').bind(JSON.stringify(a), u.id).run(); }
    return json({ ok: true });
  }
  // надеть вещь из сумки (только свою) или снять (item: null)
  if (m === 'POST' && p === '/api/avatar') {
    const u = await needUser(req, env);
    const b = await req.json().catch(() => ({}));
    if (!GIFT_KINDS.includes(b.kind) || ROOM_KINDS.includes(b.kind)) fail(400, 'bad');
    const a = avatarOf(u);
    if (b.item == null) delete a[b.kind];
    else {
      const own = await env.DB.prepare("SELECT 1 FROM gifts WHERE user_id = ? AND kind = ? AND item = ? AND status = 'bag'").bind(u.id, b.kind, String(b.item)).first();
      if (!own) fail(403, 'notyours');
      a[b.kind] = String(b.item);
    }
    await env.DB.prepare('UPDATE users SET avatar = ? WHERE id = ?').bind(JSON.stringify(a), u.id).run();
    return json({ ok: true, avatar: a });
  }
  // что у птички уже есть (для окна подарка в кабинете)
  if (m === 'GET' && p === '/api/admin/gifts') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    return json({ gifts: (await env.DB.prepare('SELECT kind, item, status FROM gifts WHERE user_id = ?').bind(Number(url.searchParams.get('uid'))).all()).results });
  }
  // админ дарит вещь всем птичкам с ником (у кого уже максимум таких — пропускаем)
  if (m === 'POST' && p === '/api/admin/gift-all') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    if (!okItem(b.kind, b.item)) fail(400, 'bad');
    if (b.item === '?' || b.kind === 'any') { // «🎲 Сюрприз»: каждой птичке своя случайная вещь, которой у неё ещё нет
      const users = (await env.DB.prepare(`SELECT id FROM users WHERE ${audWhere(b, now()).sql}`).all()).results; // «кому» из 📣 Рассылки
      const stmts = [];
      for (const x of users) { const it = await surpriseKI(env, req, x.id, b.kind, b.item); if (it) stmts.push(env.DB.prepare('INSERT INTO gifts (user_id, kind, item, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(x.id, it[0], it[1], String(b.note || '').slice(0, 200), now())); }
      for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
      return json({ ok: true, count: stmts.length });
    }
    const lim = legMax(b.kind, b.item);
    const r = await env.DB.prepare(`INSERT INTO gifts (user_id, kind, item, note, created_at) SELECT u.id, ?, ?, ?, ? FROM users u WHERE ${audWhere(b, now(), 'u').sql}
      AND (SELECT COUNT(*) FROM gifts g WHERE g.user_id = u.id AND g.kind = ? AND g.item = ? AND g.status IN ('bag', 'new')) < ?`)
      .bind(b.kind, String(b.item), String(b.note || '').slice(0, 200), now(), b.kind, String(b.item), lim).run();
    return json({ ok: true, count: r.meta.changes || 0 });
  }
  // админ дарит семечко
  if (m === 'POST' && p === '/api/admin/gift') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const b = await req.json().catch(() => ({}));
    if (!okItem(b.kind, b.item)) fail(400, 'bad');
    const to = await env.DB.prepare('SELECT id FROM users WHERE id = ?').bind(Number(b.uid)).first();
    if (!to) fail(404, 'user');
    const sur = b.item === '?' || b.kind === 'any' ? await surpriseKI(env, req, to.id, b.kind, b.item) : [b.kind, String(b.item)];
    if (!sur) fail(409, 'all');
    await env.DB.prepare('INSERT INTO gifts (user_id, kind, item, note, created_at) VALUES (?, ?, ?, ?, ?)').bind(to.id, sur[0], sur[1], String(b.note || '').slice(0, 200), now()).run();
    return json({ ok: true, kind: sur[0], item: sur[1] });
  }
  if (m === 'GET' && p === '/api/nick/random') return json({ nick: await freeNick(env) }); // 🎲 в окне ника
  if (m === 'POST' && p === '/api/nick') {
    const u = await needUser(req, env);
    const { nick, ref } = await req.json().catch(() => ({}));
    const n = String(nick || '').trim().replace(/^@/, '');
    if (!/^[\p{L}\p{N}_.-]{2,24}$/u.test(n)) fail(400, 'nick');
    const taken = await env.DB.prepare('SELECT id FROM users WHERE nick = ? AND id != ?').bind(n, u.id).first();
    if (taken) fail(409, 'taken');
    // друг, который пригласил: указывается один раз, при первом выборе ника; ему +20 пуговок
    const first = !u.nick && !u.referrer, rn = String(ref || '').trim().replace(/^@/, '');
    const friend = first && rn ? await env.DB.prepare('SELECT id FROM users WHERE nick = ? AND banned = 0 AND id != ?').bind(rn, u.id).first() : null;
    if (first && rn && !friend) fail(400, 'ref');
    await env.DB.prepare('UPDATE users SET nick = ?, referrer = COALESCE(referrer, ?) WHERE id = ?').bind(n, friend ? friend.id : null, u.id).run();
    if (friend) await award(env, friend.id, 'friend', u.id, BTN.friend);
    if (!u.nick) await flockEventDb(env, 'new', { ...u, nick: n }); // новости стаи: «В стае новенькая — птичка @ник!»
    // «Добро пожаловать» (этап 14): первый ник — вещь в сумку и стартовые пуговки (один раз: button_log welcome)
    let welcome = null;
    if (!u.nick) {
      const w = await welcomeOf(env, req);
      if (w && !(await env.DB.prepare("SELECT 1 FROM button_log WHERE user_id = ? AND kind = 'welcome'").bind(u.id).first())) {
        await env.DB.prepare("INSERT INTO gifts (user_id, kind, item, note, status, created_at, opened_at) VALUES (?, ?, ?, 'welcome', 'bag', ?, ?)").bind(u.id, w.kind, w.item, now(), now()).run();
        welcome = { kind: w.kind, item: w.item, btn: w.btn > 0 ? await award(env, u.id, 'welcome', 'nick', w.btn) : 0 };
        if (!w.btn) await env.DB.prepare("INSERT OR IGNORE INTO button_log (user_id, kind, ref, amount, day, created_at) VALUES (?, 'welcome', 'nick', 0, ?, ?)").bind(u.id, rigaDay(), now()).run();
      }
    }
    return json({ ok: true, nick: n, welcome });
  }

  if (m === 'POST' && p === '/api/upload') {
    const u = await needUser(req, env);
    if (!u.nick) fail(400, 'nick');
    const f = await req.formData();
    const full = f.get('image'), thumb = f.get('thumb'), day = String(f.get('day') || '');
    if (f.get('consent') === 'yes' && !u.consent) await env.DB.prepare('UPDATE users SET consent = 1 WHERE id = ?').bind(u.id).run();
    else if (!u.consent) fail(400, 'consent');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || dayNum(day) < utcToday() - 3 || dayNum(day) > utcToday() + 2) fail(400, 'day'); // завтра, сегодня, вчера, позавчера (с запасом на часовые пояса)
    if (!(full instanceof File) || !(thumb instanceof File)) fail(400, 'file');
    if (full.size > MAX_FULL || thumb.size > MAX_THUMB) fail(413, 'big');
    const fb = await full.arrayBuffer(), tb = await thumb.arrayBuffer();
    const isJpeg = b => { const a = new Uint8Array(b, 0, 3); return a[0] === 0xff && a[1] === 0xd8 && a[2] === 0xff; };
    if (!isJpeg(fb) || !isJpeg(tb)) fail(400, 'file');
    const old = await env.DB.prepare('SELECT id, store, kv FROM posts WHERE user_id = ? AND day = ?').bind(u.id, day).first();
    const id = randomHex(12);
    const where = await imgPut(env, id, fb, tb);
    if (old) {
      await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(old.id).run();
      await imgDelete(env, old);
    }
    if (!old) await bump(env, 'works_total', 'SELECT COUNT(*) + 1 AS n FROM posts'); // замена работы дня не считается
    const tod = Number(f.get('tod'));
    await env.DB.prepare('INSERT INTO posts (id, user_id, day, theme, bw, ai, tod, bytes, created_at, store, kv) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, u.id, day, String(f.get('theme') || '').slice(0, 120), f.get('bw') === '1' ? 1 : 0, f.get('ai') === '1' ? 1 : 0,
        Number.isInteger(tod) && tod >= 0 && tod < 1440 ? tod : null, fb.byteLength + tb.byteLength, now(), where.store, where.kv).run();
    // бейджи и рекорд записываем сразу — их не отнимет ни очистка, ни пропуск
    const months = [...new Set([...monthsOf(u), day.slice(0, 7)])].sort().slice(-24);
    const mc = mcountOf(u);
    if (!old) mc[day.slice(0, 7)] = (mc[day.slice(0, 7)] || 0) + 1; // замена работы дня не считается
    const mcount = Object.keys(mc).sort().slice(-48).map(k => `${k}:${mc[k]}`).join(',');
    const all = (await env.DB.prepare('SELECT day, bw, ai, tod, created_at FROM posts WHERE user_id = ?').bind(u.id).all()).results;
    const uu = { ...u, months: months.join(','), mcount };
    const mtb = await monthThemeBadges(env, all); // тематика месяца: рисунок каждый день месяца — бейдж «тема + год»
    await env.DB.prepare('UPDATE users SET months = ?, mcount = ?, best = ?, badges = ? WHERE id = ?')
      .bind(uu.months, mcount, mergedBest(u, streakDays(all)), [...new Set([...mergedBadges(uu, all), ...mtb])].join(','), u.id).run();
    const earned = f.get('ai') === '1' && !RULES.aiUpload ? 0 : await award(env, u.id, 'upload', day, BTN.upload); // за работу с 🤖 — если разрешено в правилах
    if (!old) await flockEventDb(env, 'drawing', u, { day }); // новости стаи; скрытая потом работа в ленте не показывается
    return json({ ok: true, id, earned });
  }

  if (m === 'POST' && p === '/api/delete-post') {
    const u = await needUser(req, env);
    const { id } = await req.json().catch(() => ({}));
    const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(String(id)).first();
    if (!post || post.user_id !== u.id) fail(404, 'post');
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(post.id).run();
    await imgDelete(env, post);
    return json({ ok: true });
  }

  if (m === 'GET' && p === '/api/wall') {
    const before = Number(url.searchParams.get('before')) || 9e12;
    // фильтр стены (каждый выбирает себе): human — работы людей, ai — работы с пометкой 🤖, иначе все
    const wf = url.searchParams.get('f'), aiCond = wf === 'human' ? ' AND COALESCE(p.ai, 0) = 0' : wf === 'ai' ? ' AND p.ai > 0' : '';
    const rows = (await env.DB.prepare(`SELECT p.id, p.day, p.theme, p.bw, p.ai, p.created_at, u.nick, u.id AS uid, (COALESCE(u.picks, 0) >= ${GOLD_PICKS}) AS gold FROM posts p JOIN users u ON u.id = p.user_id
      WHERE p.hidden = 0${aiCond} AND u.banned = 0 AND u.nick IS NOT NULL AND p.created_at < ? ORDER BY p.created_at DESC LIMIT 24`).bind(before).all()).results;
    return json({ posts: rows, pick: await getMeta(env, 'pick_post') });
  }

  if (m === 'GET' && p === '/api/top') {
    const since = new Date((utcToday() - 1) * 864e5).toISOString().slice(0, 10);
    const active = (await env.DB.prepare(`SELECT DISTINCT p.user_id FROM posts p JOIN users u ON u.id = p.user_id
      WHERE p.day >= ? AND u.banned = 0 AND u.nick IS NOT NULL`).bind(since).all()).results.map(r => r.user_id);
    const top = [];
    for (const uid of active.slice(0, 500)) {
      const rows = (await env.DB.prepare('SELECT day, ai FROM posts WHERE user_id = ?').bind(uid).all()).results;
      const u = await env.DB.prepare('SELECT nick, best, picks FROM users WHERE id = ?').bind(uid).first();
      const days = streakDays(rows);
      top.push({ nick: u.nick, current: streaks(days).current, best: mergedBest(u, days), gold: (u.picks || 0) >= GOLD_PICKS });
    }
    top.sort((a, b) => b.current - a.current || b.best - a.best);
    const pickUser = Number(await getMeta(env, 'pick_user'));
    const pu = pickUser ? await env.DB.prepare('SELECT nick, picks FROM users WHERE id = ? AND banned = 0').bind(pickUser).first() : null;
    // «Самые длинные серии» — рекорд за всё время (users.best), сверху самый длинный
    const longest = [];
    for (const u of (await env.DB.prepare(`SELECT id, nick, best, picks FROM users WHERE banned = 0 AND nick IS NOT NULL AND COALESCE(best, 0) > 0
      ORDER BY best DESC, id LIMIT 20`).all()).results) {
      const days = streakDays((await env.DB.prepare('SELECT day, ai FROM posts WHERE user_id = ?').bind(u.id).all()).results);
      longest.push({ nick: u.nick, best: mergedBest(u, days), current: streaks(days).current, gold: (u.picks || 0) >= GOLD_PICKS });
    }
    longest.sort((a, b) => b.best - a.best || b.current - a.current);
    return json({ top: top.slice(0, 10), longest, pick: pu?.nick || null, pickGold: (pu?.picks || 0) >= GOLD_PICKS });
  }

  const img = p.match(/^\/api\/img\/([0-9a-f]{24})$/);
  if (m === 'GET' && img) {
    const v = await imgGet(env, url.searchParams.get('t') ? 't' : 'i', img[1]);
    if (!v) return new Response('Not found', { status: 404 });
    return new Response(v, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
  }

  // ---------- GDPR: экспорт и удаление ----------
  if (m === 'GET' && p === '/api/export') {
    const u = await needUser(req, env);
    const posts = (await env.DB.prepare('SELECT id, day, theme, bw, ai, created_at, hidden FROM posts WHERE user_id = ?').bind(u.id).all()).results;
    const data = {
      exported_at: new Date().toISOString(),
      account: { nick: u.nick, email: u.email, google_account_id: String(u.sub).startsWith('g:') ? u.sub : null, password_set: !!u.pw, consent_to_publish: !!u.consent, created_at: new Date(u.created_at * 1000).toISOString() },
      posts: posts.map(x => ({ ...x, image: `${url.origin}/api/img/${x.id}`, created_at: new Date(x.created_at * 1000).toISOString() })),
      cards: await myCards(env, u.id), // коллекционные карточки птички
      artpill: await artpillExport(env, u.id), // скетчбуки ИИ и отзывы о таблетке
    };
    return new Response(JSON.stringify(data, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'content-disposition': 'attachment; filename="pigeonpolly-my-data.json"', 'cache-control': 'no-store' } });
  }

  if (m === 'POST' && p === '/api/delete-account') {
    const u = await currentUser(req, env);
    if (!u) fail(401, 'login');
    const posts = (await env.DB.prepare('SELECT id, store, kv FROM posts WHERE user_id = ?').bind(u.id).all()).results;
    await Promise.all(posts.map(x => imgDelete(env, x)));
    if (env.MEDIA) await env.MEDIA.delete(`birdcards/${u.id}.png`).catch(() => {});
    await artpillDrop(env, u.id, id => imgDrop(env, id)); // скетчбуки ИИ, их рисунки и отзывы
    await env.DB.batch([
      env.DB.prepare('DELETE FROM posts WHERE user_id = ?').bind(u.id),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(u.id),
      env.DB.prepare('DELETE FROM pw_reset WHERE user_id = ?').bind(u.id),
      env.DB.prepare('DELETE FROM login_fail WHERE k = ?').bind('u:' + u.id),
      env.DB.prepare('DELETE FROM button_log WHERE user_id = ?').bind(u.id),
      env.DB.prepare('DELETE FROM kitchen WHERE user_id = ?').bind(u.id), // кухня: блюдо и книга рецептов (этап 89)
      env.DB.prepare('DELETE FROM room_visits WHERE user_id = ? OR owner_id = ?').bind(u.id, u.id), // гости в комнате
      env.DB.prepare('DELETE FROM card_owner WHERE user_id = ?').bind(u.id), // карточки снова свободны
      env.DB.prepare('DELETE FROM card_trades WHERE from_id = ? OR to_id = ?').bind(u.id, u.id), // и предложения обмена
      env.DB.prepare('UPDATE users SET feathers = MAX(0, COALESCE(feathers, 0) - (SELECT COUNT(*) FROM feathers f WHERE f.owner_id = users.id AND f.from_id = ?)) WHERE id IN (SELECT owner_id FROM feathers WHERE from_id = ?)').bind(u.id, u.id), // пёрышки этой птички
      env.DB.prepare('DELETE FROM feathers WHERE owner_id = ? OR from_id = ?').bind(u.id, u.id),
      env.DB.prepare('DELETE FROM room_guests WHERE owner_id = ? OR guest_id = ?').bind(u.id, u.id),
      env.DB.prepare('DELETE FROM users WHERE id = ?').bind(u.id),
    ]);
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }

  // ---------- модерация ----------
  if (m === 'POST' && p === '/api/admin/pick') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const { id, undo } = await req.json().catch(() => ({}));
    const prev = Number(await getMeta(env, 'pick_user'));
    if (undo) { // снять «Выбор Полли»: у владельца бейдж становится чёрно-белым
      if (prev) await addBadge(env, prev, 'pick_past');
      await env.DB.prepare("DELETE FROM meta WHERE key IN ('pick_post', 'pick_user')").run();
      return json({ ok: true });
    }
    const post = await env.DB.prepare('SELECT id, user_id, picked FROM posts WHERE id = ?').bind(String(id)).first();
    if (!post) fail(404, 'post');
    if (!post.picked) await env.DB.batch([
      env.DB.prepare('UPDATE posts SET picked = 1 WHERE id = ?').bind(post.id),
      env.DB.prepare('UPDATE users SET picks = COALESCE(picks, 0) + 1 WHERE id = ?').bind(post.user_id),
    ]);
    if (prev && prev !== post.user_id) await addBadge(env, prev, 'pick_past');
    await setMeta(env, 'pick_post', post.id);
    await setMeta(env, 'pick_user', String(post.user_id));
    if (!post.picked) await flockEventDb(env, 'pick', await env.DB.prepare('SELECT id, nick, banned FROM users WHERE id = ?').bind(post.user_id).first(), { post: post.id }); // новости стаи
    await award(env, post.user_id, 'pick', post.id, BTN.pick); // +11 пуговок за «Выбор Полли» (один раз за каждую выбранную работу; снятие и передача их не отнимают)
    return json({ ok: true });
  }

  // ---------- кабинет: правила сайта (читать и менять) ----------
  // кнопка «Пополнить сейчас» — то же, что ежедневное пополнение
  if (m === 'POST' && p === '/api/admin/shop/autorestock') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    return json({ ok: true, ...(await autoRestock(env, true)) });
  }
  // «📥 Входящие» в кабинете: только то, что ждёт Алину, со счётчиками (docs/admin.md)
  if (p === '/api/admin/inbox' || p === '/api/admin/inbox/seen') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (m === 'POST') { // «посмотрела» — счётчик новых подписчиков обнуляется
      const b = await req.json().catch(() => ({}));
      if (['subs', 'req', 'edits'].includes(b.k)) await setMeta(env, 'inbox_' + b.k + '_seen', String(now()));
      return json({ ok: true });
    }
    const cnt = async (sql, ...v) => { try { return Number((await env.DB.prepare(sql).bind(...v).first())?.n) || 0; } catch (e) { return 0; } };
    const t = now(), [ry, rm, rd] = rigaDay().split('-').map(Number);
    // всё разом, а не по очереди — так кабинет открывается быстрее
    const seen = k => getMeta(env, 'inbox_' + k + '_seen').then(v => Number(v) || 0).catch(() => 0);
    const [subsSeen, reqSeen, editsSeen, sched, filledRows, autoAll] = await Promise.all([
      seen('subs'), seen('req'), seen('edits'),
      env.DB.prepare("SELECT id, t_ru, t_en, t_lv, published_at FROM blog_posts WHERE status = 'published' AND published_at > ? ORDER BY published_at").bind(t).all().then(r => r.results).catch(() => []),
      rm >= 10 ? env.DB.prepare('SELECT DISTINCT day FROM advent_plan').all().then(r => r.results).catch(() => []) : [],
      autopilot(env, req).catch(() => []),
    ]);
    // адвент: пустые окошки, которые ещё откроются (с октября по декабрь)
    let advent = null;
    if (rm >= 10) {
      const filled = new Set(filledRows.map(r => r.day));
      const days = []; for (let d = rm === 12 ? rd : 1; d <= 31; d++) if (!filled.has(d)) days.push(d);
      advent = days;
    }
    const auto = autoAll.filter(x => x.ok === false).map(x => ({ t: x.t, d: x.d }));
    const [comments, requests, school, asks, subs, edits] = await Promise.all([
      cnt("SELECT COUNT(*) AS n FROM blog_comments WHERE status = 'pending'"),
      cnt("SELECT COUNT(*) AS n FROM draw_requests WHERE status = 'open' AND created_at > ?", reqSeen), // только новые с прошлого просмотра
      cnt("SELECT COUNT(*) AS n FROM school_works WHERE status = 'wait'"), // «Школа Полли»: работы ждут проверки
      cnt("SELECT COUNT(*) AS n FROM about_asks WHERE status = 'new'"), // вопросы из чата /about-me/ ждут ответа
      cnt('SELECT COUNT(*) AS n FROM subscribers WHERE created_at > ?', subsSeen),
      cnt("SELECT COUNT(*) AS n FROM site_blocks WHERE lang != '*' AND html IS NOT NULL AND id NOT LIKE 'custom-%' AND updated_at > ?", editsSeen), // свой текст поверх блока из кода — новые с прошлого просмотра
    ]);
    return json({
      comments, requests, school, asks, subs, subsSeen,
      auto, advent, adventYear: ry, edits,
      scheduled: sched,
    }, 200, { 'cache-control': 'no-store' });
  }
  if (m === 'GET' && p === '/api/admin/autopilot') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    return json({ auto: await autopilot(env, req) });
  }
  if (p === '/api/admin/rules') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    if (m === 'POST') {
      const b = await req.json().catch(() => ({}));
      const r = b.reset ? cleanRules(null) : cleanRules(b.rules);
      await setMeta(env, 'rules', JSON.stringify(r)); rulesAt = 0; await loadRules(env);
    }
    return json({ rules: RULES, defaults: RULE_DEFAULTS, stock: STOCK, gamePrices: gamePrices(await gameUnit(env)), btn: BTN, auto: await autopilot(env, req), restockLast: parseJ(await getMeta(env, 'restock_last'), null), special: ADVENT_SPECIAL, goldPicks: GOLD_PICKS, welcomeCount: (await welcomeCheap(env, req)).length, welcomeMax: WELCOME_MAX });
  }
  // Алина помечает чужую работу как ИИ (ai = 2) или снимает пометку; бейдж «Бип-буп» за это не даётся
  if (m === 'POST' && p === '/api/admin/ai') {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const { id, ai } = await req.json().catch(() => ({}));
    await env.DB.prepare('UPDATE posts SET ai = CASE WHEN ? THEN (CASE WHEN ai = 1 THEN 1 ELSE 2 END) ELSE 0 END WHERE id = ?').bind(ai ? 1 : 0, String(id)).run();
    return json({ ok: true });
  }
  if (m === 'POST' && (p === '/api/admin/hide' || p === '/api/admin/ban')) {
    const u = await needUser(req, env);
    if (!(await isAdmin(u, env))) fail(403, 'admin');
    const { id, uid, undo } = await req.json().catch(() => ({}));
    if (p === '/api/admin/hide') await env.DB.prepare('UPDATE posts SET hidden = ? WHERE id = ?').bind(undo ? 0 : 1, String(id)).run();
    else {
      await env.DB.prepare('UPDATE users SET banned = ? WHERE id = ?').bind(undo ? 0 : 1, Number(uid)).run();
      if (!undo) await env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(Number(uid)).run();
    }
    return json({ ok: true });
  }

  return json({ error: 'not_found' }, 404);
}




