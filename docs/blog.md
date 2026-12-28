# Блог — убран 28.12.2026

- Алина: блог убрать. Тексты теперь — Substack. `/blog/…`, `/blog-editor/` → 301 на главную своего языка (`GONE` в worker/index.js).
- Удалены: worker/blog.js, courier.js, ideas.js, редактор, комментарии, «Темы для блога», новости искусства, шпаргалки-конструктор, черновики blog-drafts.json, скилл site-news, API `/api/blog/*` (кроме копий).
- **Данные остаются** в D1: `blog_posts`, `blog_comments`, `blog_likes`, `blog_tags`, `blog_sections`; картинки — R2 `blog/` и `site/images/blog/`. Копия сайта (`/api/blog/backup`) их по-прежнему включает. Стирать — только по отдельному «да» Алины.
- Что жило в blog.js и нужно другим — в `worker/media.js`: `/media/…` (`mediaFile`), `visitor`, `anonCode`, `claimAnon`, `birdName`; копии `/api/blog/backup`, `/api/blog/media-list` и `/api/blog/admin/{gemini-key, backup-token, restore-media, import, upload}`. Адреса прежние: автокопия в Google Drive ходит по старой ссылке.
- Аналитика: цифры старых статей видны (названия — из `blog_posts`), ссылки на статьи убраны.
