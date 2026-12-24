// 🕊 Личный Telegram-бот Алины «Polly's Post» (docs/admin.md «Telegram-бот»): утром — сводка по сайту и темы для Substack (worker/trends.js), команды /stats /trends /errors.
// Ключ — секрет Cloudflare TELEGRAM_BOT_TOKEN. Бот слушает только один чат (meta tg_chat): его привязывает одноразовая ссылка из кабинета → «🕊 Telegram».
// POST /api/tg/hook — вебхук Telegram (заголовок с секретом); GET/POST /api/admin/tg — кабинет; tgCron — каждые 15 минут, пишет раз в сутки после 6:00 по Риге.
import { makeNorsk } from './tg-norsk.js'; // 🇳🇴 слова, новость и вопрос дня
const SITE = 'https://www.pigeonpolly.com', HOUR = 6, TTL = 15 * 60000;
const J = (s, d) => { try { return JSON.parse(s) ?? d; } catch (e) { return d; } };
const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const token = env => String(env.TELEGRAM_BOT_TOKEN || '').trim();
const riga = ms => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
const rigaHour = ms => Number(new Date(ms).toLocaleString('en-GB', { timeZone: 'Europe/Riga', hour: '2-digit', hour12: false })) % 24;
const plus = (day, n) => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const hookSecret = async env => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('pp-tg-hook:' + token(env))))].map(b => b.toString(16).padStart(2, '0')).join('');

async function tg(env, method, body) { // в ошибке — только ответ Telegram: в адресе запроса ключ, его в журнал не писать
  let r;
  try { r = await fetch(`https://api.telegram.org/bot${token(env)}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}), signal: AbortSignal.timeout(20000) }); }
  catch (e) { throw new Error('Telegram не ответил: ' + method); }
  const d = await r.json().catch(() => ({}));
  if (!d.ok) throw new Error(`Telegram ${method}: ${d.error_code || r.status} ${d.description || ''}`);
  return d.result;
}
const say = (env, chat, text, extra) => tg(env, 'sendMessage', { chat_id: chat, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...extra });

const no = makeNorsk({ tg, say, esc, SITE });
// меню команд и вебхук обновляются сами: cron сверяет их с meta tg_menu, переподключать бота после правок не нужно
const MENU = [{ command: 'stats', description: 'Сводка за вчера' }, { command: 'trends', description: 'Темы для Substack' }, { command: 'ord', description: '🇳🇴 Слово' }, { command: 'nyhet', description: '🇳🇴 Новость' }, { command: 'prat', description: '🇳🇴 Вопрос' }, { command: 'errors', description: 'Ошибки сайта' }];
const UPDATES = ['message', 'callback_query'], SETUP = JSON.stringify([MENU, UPDATES]);
const setHook = async (env, more) => tg(env, 'setWebhook', { url: SITE + '/api/tg/hook', secret_token: await hookSecret(env), allowed_updates: UPDATES, ...more });
async function setMenu(env, h) { await tg(env, 'setMyCommands', { commands: MENU }); await h.setMeta('tg_menu', SETUP); }

// ---------- сводка ----------
// полоски — в <pre>: там все знаки одной ширины; строка до 28 знаков, чтобы не переносилась на телефоне
const cut = (x, n) => { x = [...String(x)]; return (x.length > n ? x.slice(0, n - 1).join('') + '…' : x.join('')).padEnd(n); };
const bars = (rows, w) => { const max = Math.max(1, ...rows.map(r => r[1])); return '<pre>' + rows.map(([k, n, mark]) => `${esc(cut(k, w))} ${(n ? '█'.repeat(Math.max(1, Math.round(n / max * 8))) : '').padEnd(8)} ${n}${mark || ''}`).join('\n') + '</pre>'; };
const word = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const wd = d => WD[new Date(d + 'T12:00:00Z').getUTCDay()], dm = d => `${Number(d.slice(8))} ${MON[Number(d.slice(5, 7)) - 1]}`;
export async function statsText(env, h) {
  const day = plus(riga(Date.now()), -1), t = Date.now() / 1000;
  const one = async (sql, ...a) => Number((await env.DB.prepare(sql).bind(...a).first())?.n) || 0, all = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results;
  const [days, src, seen, birds, com, wait] = await Promise.all([
    all('SELECT day, COUNT(DISTINCT vid) AS n FROM visits WHERE day >= ? AND day <= ? GROUP BY day', plus(day, -7), day),
    all("SELECT src, COUNT(DISTINCT vid) AS n FROM visits WHERE day = ? AND entry = 1 AND src IS NOT NULL AND src != '' GROUP BY src ORDER BY n DESC LIMIT 5", day),
    all('SELECT DISTINCT path, vid FROM visits WHERE day = ? LIMIT 20000', day),
    one('SELECT COUNT(*) AS n FROM users WHERE created_at > ?', t - 86400),
    one('SELECT COUNT(*) AS n FROM blog_comments WHERE created_at > ?', t - 86400).catch(() => 0),
    one("SELECT COUNT(*) AS n FROM blog_comments WHERE status = 'pending'").catch(() => 0)]);
  const N = Object.fromEntries(days.map(x => [x.day, x.n])), v = N[day] || 0, prev = [7, 6, 5, 4, 3, 2, 1].map(i => N[plus(day, -i)] || 0), avg = Math.round(prev.reduce((a, b) => a + b, 0) / 7), diff = v - avg;
  const secs = new Map(); // разделы: языки вместе, человек в разделе — один раз
  for (const x of seen) { const k = h.secName(x.path); if (!secs.has(k)) secs.set(k, new Set()); secs.get(k).add(x.vid); }
  const top = [...secs].map(([k, s]) => [k, s.size]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const L = [`🕊 <b>Сайт вчера</b> · ${wd(day)}, ${dm(day)}`, `👀 <b>${v} ${word(v, 'посетитель', 'посетителя', 'посетителей')}</b>\n${diff > 0 ? `📈 на ${diff} больше обычного` : diff < 0 ? `📉 на ${-diff} меньше обычного` : '➖ как обычно'} (${avg})`,
    '📅 <b>По дням</b>\n' + bars([6, 5, 4, 3, 2, 1, 0].map(i => { const d = plus(day, -i); return [`${wd(d)} ${d.slice(8)}`, N[d] || 0, i ? '' : ' ←']; }), 5)];
  if (src.length) L.push('🚪 <b>Откуда пришли</b>\n' + bars(src.map(x => [x.src[0].toUpperCase() + x.src.slice(1), x.n]), 16));
  if (top.length) L.push('🖼 <b>Что смотрели</b>\n' + bars(top, 16));
  const more = [birds && `🐦 Новых птичек: <b>${birds}</b>`, com && `💬 Новых комментариев: <b>${com}</b>`, wait && `⏳ Ждут проверки: <b>${wait}</b>`].filter(Boolean);
  if (more.length) L.push(more.join('\n'));
  return L.join('\n\n');
}
const MORE = { reply_markup: { inline_keyboard: [[{ text: '📊 Подробнее в кабинете', url: SITE + '/admin/#analytics' }]] } };
async function errorsText(h, since) {
  const e = J(await h.getMeta('health_log'), []).filter(x => x.at > since);
  return e.length ? '⚠️ <b>Ошибки на сайте</b>\n' + e.slice(-8).map(x => `• ${esc(x.w)}${x.n > 1 ? ` (×${x.n})` : ''}: ${esc(String(x.m).slice(0, 160))}`).join('\n') + '\nПерешлите это Claude.' : '';
}

// ---------- темы для Substack ----------
export function trendsText(d, day) {
  const L = [`✍️ <b>О чём писать в Substack</b> · ${wd(day)}, ${dm(day)}`];
  d.topics.forEach((x, i) => L.push(`<b>${i + 1}. ${esc(x.t)}</b>\n${esc(x.a)}\n❓ <i>${esc(x.q)}</i>\n📈 ${esc(x.w)}`));
  if (d.posts.length) L.push('🔥 <b>Что сейчас читают</b>\n' + d.posts.map(p => `• <a href="${esc(p.u).replace(/"/g, '&quot;')}">${esc(p.t)}</a>\n   ❤️ ${p.likes}  💬 ${p.talk}`).join('\n'));
  else L.push('Новых заметных постов об искусстве в Substack сегодня не нашлось.');
  if (d.searches.length) L.push('🔎 <b>Что ищут в Google</b>\n' + d.searches.map(s => '• ' + esc(s)).join('\n'));
  if (!d.topics.length) L.push('Темы сегодня придумать не получилось, но данные выше свежие.');
  return L.join('\n\n');
}
async function trendsStep(env, h, chat, st) { // своим запуском после сводки; третья попытка — без Gemini, только данные
  st.tt = (st.tt || 0) + 1; await h.setMeta('tg_day', JSON.stringify(st));
  const d = await h.trends({ last: J(await h.getMeta('tg_trends_keep'), {}), noAi: st.tt >= 3 }), text = trendsText(d, st.day);
  await say(env, chat, text);
  st.trends = 1; await h.setMeta('tg_day', JSON.stringify(st)); await h.setMeta('tg_trends_keep', JSON.stringify(d.keep)); await h.setMeta('tg_trends', text);
}

export async function tgCron(env, h) {
  if (!token(env)) return;
  const chat = await h.getMeta('tg_chat'), now = Date.now(), day = riga(now);
  if (!chat) return;
  if ((await h.getMeta('tg_menu')) !== SETUP) await setHook(env).then(() => setMenu(env, h)).catch(e => h.healthErr('telegram меню', e));
  if (rigaHour(now) < HOUR) return;
  const s = J(await h.getMeta('tg_day'), {}), st = s.day === day ? s : { day, tries: 0 };
  if (st.stats || st.tries >= 3) {
    const hour = rigaHour(now), rest = st.trends || st.tt >= 3;
    return rest || hour >= 10 ? no.cron(env, h, chat, day, hour, rest) : trendsStep(env, h, chat, st);
  } // не вышло — ещё две попытки через 15 минут, сводка приходит один раз
  st.tries++; await h.setMeta('tg_day', JSON.stringify(st));
  const err = await errorsText(h, Number(await h.getMeta('tg_err_at')) || 0);
  await say(env, chat, (await statsText(env, h)) + (err ? '\n\n' + err : ''), MORE);
  st.stats = 1; await h.setMeta('tg_day', JSON.stringify(st)); await h.setMeta('tg_err_at', String(now));
}

// ---------- вебхук и кабинет ----------
const HELP = '/stats — сводка за вчера\n/trends — темы для Substack\n/ord — слово по-норвежски\n/nyhet — новость на норвежском\n/prat — вопрос на норвежском\n/errors — ошибки сайта за сутки';
async function onUpdate(env, h, u) {
  const q = u.callback_query, m = q ? q.message : u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const chat = String(m.chat.id), owner = await h.getMeta('tg_chat'), text = q ? '' : String(m.text || '').trim(), day = riga(Date.now());
  const code = (text.match(/^\/start ([a-f0-9]{32})$/) || [])[1];
  if (code) {
    const c = J(await h.getMeta('tg_code'), null);
    if (!c || c.code !== code || Date.now() - c.at > TTL) return owner === chat ? say(env, chat, 'Бот уже подключён.\n\n' + HELP) : undefined;
    await h.setMeta('tg_code', ''); await h.setMeta('tg_chat', chat); await h.setMeta('tg_err_at', String(Date.now()));
    return say(env, chat, `🕊 Курлык! Бот подключён и отвечает только вам.\nКаждое утро после ${HOUR}:00 — сводка по сайту и темы для Substack.\n\n${HELP}`);
  }
  if (!owner || owner !== chat) return; // чужим не отвечаем
  if (u.update_id) { // Telegram повторил то же сообщение, пока мы думали; сверяем со списком, а не «больше последнего»: после недели тишины номера начинаются заново
    const seen = J(await h.getMeta('tg_upd'), []); if (seen.includes(u.update_id)) return;
    await h.setMeta('tg_upd', JSON.stringify([...seen, u.update_id].slice(-30)));
  }
  if (q) return no.button(env, h, chat, q, day);
  if (/^\/ord\b/.test(text)) return no.sendWord(env, h, chat, day);
  if (/^\/prat\b/.test(text)) return no.sendAsk(env, h, chat, day, true);
  if (/^\/nyhet\b/.test(text)) { if (!(await no.sendNews(env, h, chat, day))) await say(env, chat, 'Сегодняшняя газета ещё не готова, новость придёт сама.'); return; }
  if (await no.text(env, h, chat, text, day)) return;
  if (/^\/stats\b/.test(text)) return say(env, chat, await statsText(env, h), MORE);
  if (/^\/trends\b/.test(text)) return say(env, chat, (await h.getMeta('tg_trends')) || `Первые темы придут утром после ${HOUR}:00.`);
  if (/^\/errors\b/.test(text)) return say(env, chat, (await errorsText(h, Date.now() - 86400000)) || '✅ За сутки ошибок нет.');
  return say(env, chat, HELP);
}
export async function tgApi(req, env, url, h) {
  if (url.pathname === '/api/tg/hook') {
    if (req.method !== 'POST' || !token(env) || req.headers.get('x-telegram-bot-api-secret-token') !== await hookSecret(env)) return h.json({ error: 'no' }, 403);
    const u = await req.json().catch(() => null);
    if (u) await onUpdate(env, h, u).catch(e => h.healthErr('telegram', e)); // всегда 200: иначе Telegram повторяет сообщение
    return h.json({ ok: true });
  }
  const me = await h.needUser(req, env); if (!(await h.isAdmin(me, env))) h.fail(403, 'admin');
  if (!token(env)) return h.json({ token: false });
  if (req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    if (b.off) { await h.setMeta('tg_chat', ''); await h.setMeta('tg_code', ''); return h.json({ token: true, on: false }); }
    try {
      const bot = await tg(env, 'getMe');
      await setHook(env, { drop_pending_updates: true });
      await setMenu(env, h);
      const code = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
      await h.setMeta('tg_code', JSON.stringify({ code, at: Date.now() }));
      return h.json({ token: true, link: `https://t.me/${bot.username}?start=${code}`, bot: bot.username });
    } catch (e) { return h.json({ token: true, error: String(e.message).slice(0, 200) }, 502); }
  }
  return h.json({ token: true, on: !!(await h.getMeta('tg_chat')) });
}
