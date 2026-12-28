// Кабинет → «🕊 Telegram» (admin.js открывает PPTelegramAdmin.mount(main)): подключить личного бота. Сервер — worker/telegram.js (/api/admin/tg).
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const api = async body => { const r = await fetch('/api/admin/tg', body ? { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : { credentials: 'same-origin' }); const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || r.status); return d; };
  async function mount(main) {
    main.innerHTML = '<p class="be-note">Загружаю…</p>';
    let d; try { d = await api(); } catch (e) { main.innerHTML = `<p class="be-note">Не загрузилось: ${esc(e.message)}</p>`; return; }
    if (!d.token) { main.innerHTML = '<section class="adm-box"><h3>Ключ бота не найден</h3><p class="be-note">Сайт не видит TELEGRAM_BOT_TOKEN в настройках Cloudflare. Проверьте имя и нажмите там Deploy.</p></section>'; return; }
    main.innerHTML = `<section class="adm-box"><h3>${d.on ? '✅ Бот подключён' : 'Подключить бота'}</h3>
      <p class="be-note">${d.on ? 'Каждое утро после 6:00 приходят сводка по сайту и новость на норвежском, в 10, 14 и 18 — слово, в 20 — вопрос. Темы для Substack — по команде /trends. Отвечает бот только вам.' : 'Нажмите кнопку, потом откройте бота и нажмите в нём Start. Ссылка работает 15 минут и один раз.'}</p>
      <div class="adm-quick"><button type="button" class="pill-btn pill-fill" data-on>${d.on ? 'Подключить заново' : 'Подключить'}</button>${d.on ? '<button type="button" class="pill-btn" data-off>Отключить</button>' : ''}</div>
      <p class="be-note" data-msg aria-live="polite"></p></section>`;
    const msg = main.querySelector('[data-msg]'), off = main.querySelector('[data-off]'), on = main.querySelector('[data-on]');
    on.onclick = async () => { on.disabled = true; msg.textContent = 'Связываюсь с Telegram…';
      try { const r = await api({ on: 1 }); msg.innerHTML = `<a class="pill-btn pill-fill" href="${esc(r.link)}" target="_blank" rel="noopener">Открыть @${esc(r.bot)} и нажать Start ↗</a>`; }
      catch (e) { msg.textContent = 'Не вышло: ' + e.message; } on.disabled = false; };
    if (off) off.onclick = async () => { try { await api({ off: 1 }); mount(main); } catch (e) { msg.textContent = 'Не вышло: ' + e.message; } };
  }
  window.PPTelegramAdmin = { mount };
})();
