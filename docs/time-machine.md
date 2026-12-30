# Polly's Time Machine — расширение для браузера

`time-machine/ext/` — само расширение (Chrome и Firefox, Manifest V3), только на английском (Алина, 30.12.2026). С сайтом не связано, build.py его не трогает.

## Как работает
- К поиску Google (веб, картинки, новости, видео) и YouTube добавляет `before:` / `after:` с датой ISO. Год 2005–2022, режимы «Up to» и «Only»; 2022 кончается 29 ноября (ChatGPT вышел 30.11.2022). По умолчанию — до 2019 включительно.
- В Google вкладка All → «Web» (`udm=14`), AI Mode тоже: без ИИ-ответов. Shopping не трогает.
- Файлы: `core.js` — правила адресов (`PTM.rewrite`), `content.js` — страница поиска и плашка «Back to today», `popup.*` — окошко, `background.js` — год на значке. Фразы годов — `MEMORY` в popup.js.
- Разрешение одно — `storage`; ничего никуда не отправляет.
- Не фильтрует: главную и рекомендации YouTube, Pinterest, Instagram, обычные сайты. Даты — те, что знает Google/YouTube.

## Проверка и сборка
- `node time-machine/test.js [папка для скриншотов]` — настоящее расширение в Chromium, Google и YouTube подменены. Окошко — не выше 600px (предел Chrome).
- Живой YouTube проверен 30.12.2026; живой Google из облака закрыт капчей; в Firefox не запускали.
- Архив: `cd time-machine/ext && zip -r ../pollys-time-machine.zip .` (в git не кладём).
