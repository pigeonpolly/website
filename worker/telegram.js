// 🕊 Личный Telegram-бот Алины «Polly's Post» (docs/admin.md «Telegram-бот»): утром — сводка по сайту, команды /stats /errors.
// Ключ — секрет Cloudflare TELEGRAM_BOT_TOKEN. Бот слушает только один чат (meta tg_chat): его привязывает одноразовая ссылка из кабинета → «🕊 Telegram».
// POST /api/tg/hook — вебхук Telegram (заголовок с секретом); GET/POST /api/admin/tg — кабинет; tgCron — каждые 15 минут, пишет раз в сутки после 9:00 по Риге.
const SITE = 'https://www.pigeonpolly.com', HOUR = 9, TTL = 15 * 60000;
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
const say = (env, chat, text, extra) => tg(env, 'sendMessage', { chat_id: chat, text: text.slice(0, 4000), parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...extra });

// ---------- сводка ----------
export async function statsText(env, h) {
  const day = plus(riga(Date.now()), -1), t = Date.now() / 1000;
  const one = async (sql, ...a) => Number((await env.DB.prepare(sql).bind(...a).first())?.n) || 0, all = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results;
  const [v, w, src, top, birds, com, wait] = await Promise.all([
    one('SELECT COUNT(DISTINCT vid) AS n FROM visits WHERE day = ?', day),
    one('SELECT COUNT(DISTINCT day || vid) AS n FROM visits WHERE day >= ? AND day < ?', plus(day, -7), day),
    all("SELECT src, COUNT(DISTINCT vid) AS n FROM visits WHERE day = ? AND entry = 1 AND src IS NOT NULL AND src != '' GROUP BY src ORDER BY n DESC LIMIT 4", day),
    all('SELECT path, COUNT(DISTINCT vid) AS n FROM visits WHERE day = ? GROUP BY path ORDER BY n DESC LIMIT 4', day),
    one('SELECT COUNT(*) AS n FROM users WHERE created_at > ?', t - 86400),
    one('SELECT COUNT(*) AS n FROM blog_comments WHERE created_at > ?', t - 86400).catch(() => 0),
    one("SELECT COUNT(*) AS n FROM blog_comments WHERE status = 'pending'").catch(() => 0)]);
  const L = [`🕊 <b>Сайт вчера, ${day.slice(8)}.${day.slice(5, 7)}</b>`, `👀 Посетителей: <b>${v}</b> (в среднем за неделю ${Math.round(w / 7)})`];
  if (src.length) L.push('Откуда: ' + src.map(x => `${esc(x.src)} ${x.n}`).join(', '));
  if (top.length) L.push('Смотрели: ' + top.map(x => `${esc(x.path)} ${x.n}`).join(', '));
  if (birds) L.push(`🐦 Новых птичек за сутки: ${birds}`);
  if (com) L.push(`💬 Новых комментариев за сутки: ${com}`);
  if (wait) L.push(`⏳ Ждут проверки: ${wait}`);
  return L.join('\n');
}
async function errorsText(h, since) {
  const e = J(await h.getMeta('health_log'), []).filter(x => x.at > since);
  return e.length ? '⚠️ <b>Ошибки на сайте</b>\n' + e.slice(-8).map(x => `• ${esc(x.w)}${x.n > 1 ? ` (×${x.n})` : ''}: ${esc(String(x.m).slice(0, 160))}`).join('\n') + '\nПерешлите это Claude.' : '';
}

export async function tgCron(env, h) {
  if (!token(env)) return;
  const chat = await h.getMeta('tg_chat'), now = Date.now(), day = riga(now);
  if (!chat || rigaHour(now) < HOUR) return;
  const s = J(await h.getMeta('tg_day'), {}), st = s.day === day ? s : { day, tries: 0 };
  if (st.stats || st.tries >= 3) return; // не вышло — ещё две попытки через 15 минут, сводка приходит один раз
  st.tries++; await h.setMeta('tg_day', JSON.stringify(st));
  const err = await errorsText(h, Number(await h.getMeta('tg_err_at')) || 0);
  await say(env, chat, (await statsText(env, h)) + (err ? '\n\n' + err : ''));
  st.stats = 1; await h.setMeta('tg_day', JSON.stringify(st)); await h.setMeta('tg_err_at', String(now));
}

// ---------- вебхук и кабинет ----------
const HELP = '/stats — сводка за вчера\n/errors — ошибки сайта за сутки';
async function onUpdate(env, h, u) {
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const chat = String(m.chat.id), owner = await h.getMeta('tg_chat'), text = String(m.text || '').trim();
  const code = (text.match(/^\/start ([a-f0-9]{32})$/) || [])[1];
  if (code) {
    const c = J(await h.getMeta('tg_code'), null);
    if (!c || c.code !== code || Date.now() - c.at > TTL) return owner === chat ? say(env, chat, 'Бот уже подключён.\n\n' + HELP) : undefined;
    await h.setMeta('tg_code', ''); await h.setMeta('tg_chat', chat); await h.setMeta('tg_err_at', String(Date.now()));
    return say(env, chat, `🕊 Курлык! Бот подключён и отвечает только вам.\nКаждое утро после ${HOUR}:00 — сводка по сайту.\n\n${HELP}`);
  }
  if (!owner || owner !== chat) return; // чужим не отвечаем
  if (/^\/stats\b/.test(text)) return say(env, chat, await statsText(env, h));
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
      await tg(env, 'setWebhook', { url: SITE + '/api/tg/hook', secret_token: await hookSecret(env), allowed_updates: ['message'], drop_pending_updates: true });
      await tg(env, 'setMyCommands', { commands: [{ command: 'stats', description: 'Сводка за вчера' }, { command: 'errors', description: 'Ошибки сайта' }] });
      const code = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
      await h.setMeta('tg_code', JSON.stringify({ code, at: Date.now() }));
      return h.json({ token: true, link: `https://t.me/${bot.username}?start=${code}`, bot: bot.username });
    } catch (e) { return h.json({ token: true, error: String(e.message).slice(0, 200) }, 502); }
  }
  return h.json({ token: true, on: !!(await h.getMeta('tg_chat')) });
}
