// Файлы и копии сайта: картинки из R2 (/media/*), загрузка картинок в режиме «Править страницу», резервная копия и восстановление,
// ключ Gemini, анонимные подписи («Малиновка 47» на /requests/). Раньше было внутри worker/blog.js; блог убран 28.12.2026 (docs/retired.md).
// Адреса /api/blog/* прежние: по /api/blog/backup?token= ходит автокопия Алины из Google Drive. Таблицы blog_* хранят старые статьи — они остаются в копии.
import { gemini, geminiKey } from './translate.js';

const SITE = 'https://www.pigeonpolly.com';
const MAX_IMG = 8_000_000;

// анонимные комментаторы: «птица + 2 цифры», имя на языке читателя
const BIRDS = {
  en: ['Robin', 'Sparrow', 'Finch', 'Wren', 'Starling', 'Swallow', 'Magpie', 'Owl', 'Puffin', 'Heron', 'Kingfisher', 'Blackbird', 'Thrush', 'Lark', 'Dove', 'Pigeon', 'Jay', 'Nightingale', 'Goldfinch', 'Tit'],
  ru: ['Малиновка', 'Воробей', 'Зяблик', 'Крапивник', 'Скворец', 'Ласточка', 'Сорока', 'Сова', 'Тупик', 'Цапля', 'Зимородок', 'Чёрный дрозд', 'Дрозд', 'Жаворонок', 'Горлица', 'Голубь', 'Сойка', 'Соловей', 'Щегол', 'Синица'],
  lv: ['Sarkanrīklīte', 'Zvirbulis', 'Žubīte', 'Sētas karaliņš', 'Mājas strazds', 'Bezdelīga', 'Žagata', 'Pūce', 'Tupelis', 'Gārnis', 'Zivju dzenītis', 'Melnais strazds', 'Strazds', 'Cīrulis', 'Ūbele', 'Balodis', 'Sīlis', 'Lakstīgala', 'Dadzītis', 'Zīlīte'],
};
export const birdName = (code, lang) => { const [i, n] = String(code || '0:10').split(':'); return `${BIRDS[lang][+i % 20]} ${n}`; };

// ---------- анонимный посетитель: cookie pp_a (случайный id браузера) ----------
const randomHex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
export function visitor(req, cookie) {
  const v = cookie(req, 'pp_a');
  if (v && /^[0-9a-f]{32}$/.test(v)) return { id: v, set: null };
  const id = randomHex(16);
  return { id, set: `pp_a=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${400 * 86400}` };
}
// подпись анонима «птица + число» — у каждого посетителя своя и не повторяется (таблица anon_names, code UNIQUE);
// keep — записать (комментарий, тема); без keep — только показать: свободная подпись по хешу не занимается
export async function anonCode(id, env, keep) {
  const mine = await env.DB.prepare('SELECT code FROM anon_names WHERE vid = ?').bind(id).first();
  if (mine) return mine.code;
  const h = await sha('bird:' + id), first = `${parseInt(h.slice(0, 6), 16) % 20}:${10 + parseInt(h.slice(6, 12), 16) % 90}`;
  if (!keep && !(await env.DB.prepare('SELECT 1 FROM anon_names WHERE code = ?').bind(first).first())) return first;
  return claimAnon(env, id, first);
}
// занять подпись: сначала по хешу, потом случайную (20 птиц × 10–99, когда тесно — 100–9999)
export async function claimAnon(env, id, first) {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  for (let i = 0; i < 60; i++) {
    const code = i === 0 && first ? first : `${rnd(0, 19)}:${i < 20 ? rnd(10, 99) : i < 40 ? rnd(100, 999) : rnd(1000, 9999)}`;
    if ((await env.DB.prepare('INSERT OR IGNORE INTO anon_names (vid, code, created_at) VALUES (?, ?, ?)').bind(id, code, Math.floor(Date.now() / 1000)).run()).meta.changes) return code;
    const mine = await env.DB.prepare('SELECT code FROM anon_names WHERE vid = ?').bind(id).first();
    if (mine) return mine.code; // этот посетитель успел занять в соседнем запросе
  }
  throw new Error('anon name');
}

// таблицы старых статей: нужны копии и восстановлению (в новой базе их ещё нет)
const BLOG_TABLES = [
  `CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE NOT NULL, status TEXT DEFAULT 'draft', cover TEXT DEFAULT '',
    t_ru TEXT DEFAULT '', t_en TEXT DEFAULT '', t_lv TEXT DEFAULT '', d_ru TEXT DEFAULT '', d_en TEXT DEFAULT '', d_lv TEXT DEFAULT '',
    b_ru TEXT DEFAULT '', b_en TEXT DEFAULT '', b_lv TEXT DEFAULT '', tags_ru TEXT DEFAULT '', tags_en TEXT DEFAULT '', tags_lv TEXT DEFAULT '',
    views INTEGER DEFAULT 0, likes INTEGER DEFAULT 0, created_at INTEGER, updated_at INTEGER, published_at INTEGER,
    featured INTEGER DEFAULT 0, pinned INTEGER DEFAULT 0, members INTEGER DEFAULT 0, src_lang TEXT, client_key TEXT, section TEXT DEFAULT '')`,
  'CREATE TABLE IF NOT EXISTS blog_likes (post_id INTEGER NOT NULL, who TEXT NOT NULL, PRIMARY KEY (post_id, who))',
  `CREATE TABLE IF NOT EXISTS blog_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT, post_id INTEGER NOT NULL, user_id INTEGER, anon TEXT, body TEXT NOT NULL, ip TEXT, status TEXT DEFAULT 'ok', created_at INTEGER)`,
  "CREATE TABLE IF NOT EXISTS blog_tags (en TEXT PRIMARY KEY, ru TEXT DEFAULT '', lv TEXT DEFAULT '', checked INTEGER DEFAULT 0, src TEXT DEFAULT '', created_at INTEGER)",
  "CREATE TABLE IF NOT EXISTS blog_sections (slug TEXT PRIMARY KEY, en TEXT DEFAULT '', ru TEXT DEFAULT '', lv TEXT DEFAULT '', sort INTEGER DEFAULT 0)",
];
const ensureBlogTables = env => env.DB.batch(BLOG_TABLES.map(sql => env.DB.prepare(sql)));

export async function filesApi(req, env, url, h) {
  const p = url.pathname, m = req.method;
  const { json, fail } = h;
  const admin = async () => { const u = await h.needUser(req, env); if (!(await h.isAdmin(u, env))) fail(403, 'admin'); return u; };
  const body = () => req.json().catch(() => ({}));

  // список картинок Алины в R2 (блог, картины галерей, карточки) и состояние копии во втором хранилище; сами картинки и так открыты по /media/
  if (m === 'GET' && p === '/api/blog/media-list') {
    const keys = [];
    if (env.MEDIA) for (const prefix of ['blog/', 'art/', 'cards/']) { let cursor; do { const r = await env.MEDIA.list({ prefix, cursor }); keys.push(...r.objects.map(o => o.key)); cursor = r.truncated ? r.cursor : null; } while (cursor); }
    return json({ keys, backup: !!env.MEDIA_BACKUP, backup_state: JSON.parse((await h.getMeta('media_backup')) || 'null') }, 200, { 'cache-control': 'no-store' }); // backup — второе хранилище подключено (проверка после деплоя)
  }
  // полная копия сайта: блог + челлендж (аккаунты, работы) + список файлов картинок. Доступ — админ или личный ключ автокопии (?token=)
  if (m === 'GET' && p === '/api/blog/backup') {
    const tok = await h.getMeta('backup_token');
    const byToken = tok && url.searchParams.get('token') === tok;
    if (!byToken) await admin();
    if (byToken) await h.setMeta('backup_seen', String(Math.floor(Date.now() / 1000))); // автокопия из Google Drive жива — для 🩺 письма о сбоях
    await ensureBlogTables(env);
    return json(await fullBackup(env));
  }

  if (p.startsWith('/api/blog/admin/')) {
    await admin();
    const a = p.slice('/api/blog/admin/'.length);
    if (a === 'gemini-key') {
      if (m === 'POST') {
        const { key } = await body();
        const k = String(key || '').trim();
        if (k) await h.setMeta('gemini_key', k); else await env.DB.prepare("DELETE FROM meta WHERE key = 'gemini_key'").run();
      }
      const k = await geminiKey(env);
      let test = null;
      if (k && url.searchParams.get('test')) {
        try { test = (await gemini(env, ['Привет! Это проверка перевода.'], 'ru', 'en', k))[0]; } catch (e) { test = 'ERROR:' + (e.code || 'ai'); }
      }
      return json({ connected: !!k, from: env.GEMINI_KEY ? 'cloudflare' : k ? 'site' : '', test });
    }
    // личный ключ для автокопии в Google Drive (создать / сменить)
    if (a === 'backup-token') {
      let tok = await h.getMeta('backup_token');
      if (m === 'POST' || !tok) { tok = randomHex(24); await h.setMeta('backup_token', tok); }
      return json({ token: tok, url: SITE + '/api/blog/backup?token=' + tok });
    }
    // восстановление: картинка с прежним адресом (если её уже нет) и данные блога (статьи по адресу slug — обновляются, новых добавляются)
    if (m === 'POST' && a === 'restore-media') {
      if (!env.MEDIA) fail(503, 'media');
      const form = await req.formData(), file = form.get('file'), key = String(form.get('key') || '');
      if (!(file instanceof File) || !/^(blog|cards)\/[\w\/.-]+$/.test(key)) fail(400, 'bad');
      if (!(await env.MEDIA.head(key))) await env.MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type || 'image/jpeg', cacheControl: 'public, max-age=31536000, immutable' } });
      return json({ ok: true });
    }
    if (m === 'POST' && a === 'import') {
      const b = await body();
      if (!b || ![1, 2].includes(b.version) || !Array.isArray(b.posts)) fail(400, 'bad');
      const COLS = ['slug', 'status', 'cover', 't_ru', 't_en', 't_lv', 'd_ru', 'd_en', 'd_lv', 'b_ru', 'b_en', 'b_lv', 'tags_ru', 'tags_en', 'tags_lv', 'views', 'likes', 'created_at', 'updated_at', 'published_at', 'featured', 'pinned', 'src_lang', 'section', 'members'];
      await ensureBlogTables(env);
      let posts = 0, comments = 0;
      for (const p of b.posts) {
        if (!p.slug) continue;
        const vals = COLS.map(c => p[c] ?? (['views', 'likes', 'featured', 'pinned', 'members'].includes(c) ? 0 : c.endsWith('_at') ? null : ''));
        await env.DB.prepare(`INSERT INTO blog_posts (${COLS.join(', ')}) VALUES (${COLS.map(() => '?').join(', ')}) ON CONFLICT(slug) DO UPDATE SET ${COLS.filter(c => c !== 'slug').map(c => `${c} = excluded.${c}`).join(', ')}`).bind(...vals).run();
        posts++;
      }
      for (const t of b.tags || []) await env.DB.prepare('INSERT INTO blog_tags (en, ru, lv, checked, src, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(en) DO UPDATE SET ru = excluded.ru, lv = excluded.lv, checked = excluded.checked, src = excluded.src')
        .bind(t.en, t.ru || '', t.lv || '', t.checked || 0, t.src || '', t.created_at || null).run();
      for (const x of b.sections || []) await env.DB.prepare('INSERT INTO blog_sections (slug, en, ru, lv, sort) VALUES (?, ?, ?, ?, ?) ON CONFLICT(slug) DO UPDATE SET en = excluded.en, ru = excluded.ru, lv = excluded.lv, sort = excluded.sort')
        .bind(x.slug, x.en || '', x.ru || '', x.lv || '', x.sort || 0).run();
      for (const c of b.comments || []) {
        const post = await env.DB.prepare('SELECT id FROM blog_posts WHERE slug = ?').bind(c.slug).first();
        if (!post) continue;
        const dup = await env.DB.prepare('SELECT 1 FROM blog_comments WHERE post_id = ? AND created_at = ? AND body = ?').bind(post.id, c.created_at, c.body).first();
        if (dup) continue;
        await env.DB.prepare('INSERT INTO blog_comments (post_id, user_id, anon, body, ip, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(post.id, c.user_id || null, c.anon || null, c.body, c.ip || '', c.status || 'ok', c.created_at).run();
        comments++;
      }
      return json({ ok: true, posts, comments });
    }
    if (m === 'POST' && a === 'upload') {
      if (!env.MEDIA) fail(503, 'media');
      const form = await req.formData();
      const file = form.get('file');
      if (!(file instanceof File)) fail(400, 'file');
      if (file.size > MAX_IMG) fail(413, 'big');
      const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[file.type];
      if (!ext) fail(400, 'type');
      const d = new Date();
      const key = `blog/${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${randomHex(8)}.${ext}`;
      await env.MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type, cacheControl: 'public, max-age=31536000, immutable' } });
      return json({ url: '/media/' + key });
    }
  }
  fail(404, 'not_found');
}

async function fullBackup(env) {
  const all = q => env.DB.prepare(q).all().then(r => r.results);
  const media = [];
  if (env.MEDIA) for (const prefix of ['blog/', 'cards/']) { let cursor; do { const r = await env.MEDIA.list({ prefix, cursor }); media.push(...r.objects.map(o => o.key)); cursor = r.truncated ? r.cursor : null; } while (cursor); } // cards/ — картинки карточек Алины
  const works = await all('SELECT * FROM posts');
  return {
    version: 2, site: SITE, exported_at: new Date().toISOString(),
    // блог (тот же формат, что понимает «Восстановить из копии»)
    posts: await all('SELECT * FROM blog_posts'), tags: await all('SELECT * FROM blog_tags'), sections: await all('SELECT * FROM blog_sections'),
    comments: await all('SELECT c.*, p.slug FROM blog_comments c JOIN blog_posts p ON p.id = c.post_id'), likes: await all('SELECT * FROM blog_likes'), media,
    subscribers: await all('SELECT * FROM subscribers').catch(() => []), // «сообщите, когда выйдет книга»
    site_blocks: await all('SELECT * FROM site_blocks').catch(() => []), // правки блоков сайта из режима «Править страницу»
    art_added: await all('SELECT * FROM art_added').catch(() => []),
    // коллекционные карточки: сами карточки, коллекции и владельцы (user_id — как в challenge.users)
    cards: { cards: await all('SELECT * FROM cards').catch(() => []), sets: await all('SELECT * FROM card_sets').catch(() => []), owners: await all('SELECT card_id, user_id, price, bought_at FROM card_owner').catch(() => []) }, // картины, добавленные в «Мой скетчбук»/«Палитры» с сайта (картинки — art/ в files)
    // челлендж: аккаунты (ник, e-mail, бейджи, серии) и работы на стене
    challenge: { users: await all('SELECT id, sub, email, nick, consent, banned, created_at, best, badges, months, mcount, picks, last_seen, avatar FROM users'), gifts: await all('SELECT * FROM gifts').catch(() => []), works, meta: await all('SELECT * FROM meta WHERE key NOT IN (\'backup_token\', \'blog_salt\', \'gemini_key\', \'visit_salt\', \'admin_pin\', \'recovery_hash\', \'pin_fail\', \'tg_chat\', \'tg_code\') AND key NOT LIKE \'rc_fail:%\'') }, // секреты и защита админки в копию не попадают
    // все файлы, которые надо скачать вместе с копией
    files: [...media.map(k => ({ path: 'media/' + k, url: '/media/' + k })), ...works.map(w => ({ path: `challenge/works/${w.day}-${w.id}.jpg`, url: '/api/img/' + w.id }))],
  };
}

// /media/<ключ> — картинки из R2: галереи, скетчбук, карточки, адвент, картинки старых статей
export async function mediaFile(env, url) {
  let key = ''; try { key = decodeURIComponent(url.pathname.slice(7)); } catch (e) { /* битый адрес */ }
  if (!env.MEDIA || !key || key.startsWith('notes/')) return new Response('Not found', { status: 404 }); // notes/ — файлы 📣 Рассылки, только через /api/note/file
  const obj = await env.MEDIA.get(key);
  if (!obj) return new Response('Not found', { status: 404 });
  return new Response(obj.body, { headers: { 'content-type': obj.httpMetadata?.contentType || 'application/octet-stream', 'cache-control': 'public, max-age=31536000, immutable', etag: obj.httpEtag } });
}
