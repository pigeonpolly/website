# Кабинет зельевара (главная игра птички)

## Кратко
- Одна игра собирает все игровые занятия сайта. Открывается в своём «Моём кабинете» `/bird/`: вкладка «🧪 Кабинет зельевара», первая. Туда ведёт кнопка профиля в шапке.
- **Флаг** `brewOn` в 📜 Правилах: 0 — выкл (сейчас: пауза с 01.12.2026, скрыто и у Алины; разово выставлено меткой meta brew_pause_v1), 1 — только админ, 2 — все. Пока не 2, у остальных всё по-старому.
- **Сохранность:** только добавляем. `potion_book`, `users.inv` (общая сумка ингредиентов с лабиринтом), `gifts`, `badges`, `button_log`, `cats_alive` не меняются и не удаляются.
- Задача Алины (27.11.2026) и план этапов — в docs/plan-status.md («Кабинет зельевара»).

## Оглавление
- [Файлы](#файлы)
- [Стиль](#стиль)
- [Данные и перенос](#данные-и-перенос)
- [API](#api)
- [Механика (договор для этапов)](#механика-договор-для-этапов)
- [Кто что делает (параллельные сессии)](#кто-что-делает-параллельные-сессии)

## Файлы
- `site/assets/brew-pix.js` — `PPPix`, общий пиксельный набор:
  - `grid(w,h)`: put, rect, line, blob (объём со светом сверху слева), tone (лестница с дизерингом), stamp, outline (селективный контур), paint, canvas
  - `ramp(цвет)` — hi/li/base/sh/dk/ol, свет тёплый, тень сливовая; также `mix`, `shade`, `bayer`
  - `epx(Map)` — ×2 со сглаженными диагоналями
  - `text(ctx, s, x, y, цвет)` — цифры 4×6
  - `riga()` — сезон, час, ночь, сумерки по Риге
- `site/assets/brew-bird.js` — `PPBrewBird`:
  - `create(id, avatar)` → `frame({pose, f, eyes, beak})`: кадр 120×112, ноги на y=106
  - `actor(id, avatar, {x, y, dir, noSpoon})`: `walkTo(x, cb, dir)`, `act(поза, мс, глаза)`, `mood(глаза, мс)`, `draw(ctx, now)`, `hit(x, y)`, `busy()`
  - Позы: idle, walk, flap, stir, happy, sad, think. Глаза: open, blink, wink, happy, sad, closed.
  - Внешность — `PPBirds.looks + dress`. Шапки, вещи в клюв и обувь берутся из рисунков HD-спрайта (`PPBirds.HDX`, только чтение) и увеличиваются EPX. Котики и вороны — тоже.
- `site/assets/brew-room.js` — `PPBrewRoom.mount(el, {id, avatar, state, cat, on})`, сцена 384×216.
  - В сцене: очаг и котёл (огонь, бульканье, пар), шкаф 6×4 мест (закрытые — с замочком, число бутылочек на ячейке), тумбочка с книгой и свечой, окно с погодой (сезон и час Риги), сумка, котик (если `cats_alive`).
  - Поверх сцены — HTML: уровень и опыт; кнопки справа снизу вверх ᚹ, 🔘, 🚪, 🐾 (`data-go` map/games/door/flock).
  - Обработчики `on`: cauldron (птичка сначала идёт и мешает), book, shelf, bag, window, bird.
  - Вызовы: `api.setState`, `api.say`, `api.stir`; `bottle(ctx, x, y, форма, цвет, свечение)` — бутылочка.
  - Телефон: сцена высотой до 400 px листается вбок, камера идёт за птичкой.
- `site/assets/brew-music.js` — `PPBrewMusic`, свой чиптюн на WebAudio без файлов:
  - петли «Вечер у котла» (ля минор, 86 bpm, ≈45 с; с 17 до 7 по Риге) и «Утро у окна» (до мажор, 104 bpm, ≈37 с; днём) — меняются на стыке петли;
  - звук только после жеста; вкл/выкл — кнопка-динамик (PPPix) справа сверху в HUD, `localStorage['pp-brew-sound']` ('0' — выкл, по умолчанию вкл и тихо);
  - пауза с затуханием, когда вкладка браузера скрыта или панель «Кабинет зельевара» не видна; AudioContext тогда suspend.
  - API: `mount(roomApi)` (cabinet.js brewTab, одна строка), `play()`, `stop()`, `toggle()`, `on()`, **`sfx(name)`** — джинглы `'brew'` (сварено), `'rare'` (редкое), `'fail'`, `'level'`, `'wash'`, `'click'`; при выключенном звуке молчат. Части (котёл и др.) зовут `window.PPBrewMusic && PPBrewMusic.sfx('brew')`.
  - Проверка: `_render(new OfflineAudioContext(...), 'evening'|'day', сек)`.
- `site/assets/brew.css` — стили `.brw-*`. Подключение: src/pages/bird.html (brew.css + скрипты перед cabinet.js).
- `site/assets/cabinet.js` — `brewTab()`: вкладка появляется, если GET /api/brew отвечает `on: true`. Открыта по умолчанию, если в адресе нет #вкладки. `window.PPBrew = {api, data}`.
- `worker/brew.js` — таблицы, правила (`BREW_RULES` / `RANGE` / `INT`), `levelOf`, `kindsOf`, `slotsOf`, `brewVisible`, `brewApi`. Подключён в worker/index.js одной строкой маршрута.

## Стиль
- Тёплая ведьмина хижина: штукатурка #D9B98F, фахверк #6B4330, пол-доски #9A6440, контур `PPPix.INK` #2A1B2E, золото #E9C14A, пергамент #F4E6C8 (рамки HUD), слива #6B2E4E.
- Всё новое рисуется на `PPPix`: объём через `blob`+`tone`, контур `outline(INK, мягкий)`, без эмодзи. Иконки — пиксельные строки (см. ICON в brew-room.js).
- Рамки окон и кнопок: CSS `box-shadow` «ступенькой» — `0 0 0 2px #2A1B2E` + внутренний свет и тень + смещённая тень 3px.
- Тексты: en/ru/lv рядом с кодом (массивы `[en, ru, lv]`). RU — без рода.

## Данные и перенос
- **brew_state** `(user_id PK, xp, brews, dirt, shelves, larisa, migrated, created_at)`. В `xp` — весь опыт; уровень считает `levelOf`.
- **brew_book** `(user_id, recipe, rarity, n, created_at)`. `recipe` — канонический рецепт или `old:<combo>` (из старой Зельеварни). `rarity`: 0 — не вышло, 1…5 — обычное…легендарное.
- **brew_shelf** `(user_id, recipe, rarity, n, updated_at)` — ячейка шкафа.
- **brew_market** `(id, seller_id, recipe, rarity, price, created_at, sold_at, buyer)` — лоты биржи.
- **Перенос** — при первом GET /api/brew игрока (`stateOf`):
  - старые удачные рецепты из `potion_book` копируются в `brew_book` как `old:<combo>`;
  - опыт `brewOldXp × уровень зелья` начисляется в том же UPDATE, что ставит `migrated = 1`, поэтому повтор ничего не удвоит;
  - `potion_book` не трогается.
  - Проверено на wrangler dev: 2 рецепта → 60 опыта, повторный заход — те же 60, в `potion_book` осталось 3 строки.

## API
- **GET /api/brew** → `{ on, season, inv, shelf, book, me }`.
  - `me = {id, nick, level, xp, need, total, kinds, slots, brews, washEvery, dirt, cats, larisa, buttons}`.
  - Без входа, без ника или при выключенном флаге → `{on: false}`.
- Новые маршруты — `/api/brew/*`, разбирает `brewApi`. Биржа живёт в своём модуле, маршрут `/api/brew/market*`.

## Механика (договор для этапов)
Числа — в `BREW_RULES` (📜 Правила).
- **Рецепт.**
  - Упорядоченные закладки «ингредиент × количество (1–3)».
  - Канон: `id×n>id×n…`. Подряд одинаковые закладки складываются.
  - Ингредиенты — те же, что в `users.inv` и `PPPotion` (сезонные, `ALL_ING`).
  - Результат детерминирован хэшем канона, одинаков для всех. Плюс «законы котла»: порядок стихий, сладкое в конце, тройка одинаковых.
- **Видов за варку:** `kindsOf` — 2 на уровнях 1–4, затем +1 каждые `brewKindsEvery` уровней, не больше `brewKindsMax`. Потолка уровня нет.
- **Опыт:**
  - на уровень нужно `brewXpBase · L^brewXpPow`;
  - новое зелье — 10 × видов × редкость;
  - повтор — 25 %;
  - неудача — 2;
  - защита от серии неудач — как `pot_fails`.
- **Редкость 1…5:** эпическое — от 5 видов, легендарное — от 6; добавляют условия времени (ночь, полнолуние, сезон).
- **Повтор зелья из книги** — сначала окно «Такое зелье уже есть в книге. Сварить?».
- **Шкаф:**
  - мест `slotsOf`: `brewSlots`, +1 каждые `brewSlotsEvery` уровней, + `brewShelfSlots` за купленную полку;
  - одинаковые зелья — одна ячейка с числом;
  - шкаф полон — зелье продать или выпить.
- **Котёл:**
  - мыть каждые `brewWashEvery` варок; редкие зелья и неудачи прибавляют `dirt`;
  - мойка — стереть пальцем пиксели грязи;
  - с 10 уровня можно нанять крысу Ларису (`larisa` — до какого времени она моет сама).
- **Ингредиенты за всё** (часть Г, сделано):
  - `award()` → `ingDrop` → `brewDrop` (worker/brew.js): только новое начисление (amount > 0), при `brewOn > 0` и `brewVisible`; вид пуговок → группа `DROP_GROUP` (game/pan/train/titos/shift/potion — Game; upload/pick/sketch — Art; comment/forum — Talk; friend; daily/daybonus — Daily). Рекорды, бейджи, продажи, огород — без ингредиентов.
  - Шансы `brewDrop{Game,Art,Talk,Friend,Daily}Pct`, сладкий — `brewDropSweetPct`, лимит `brewDropDayMax` в сутки (Рига) — 📜 Правила, бокс «🧪 Кабинет зельевара». Ингредиент текущего сезона +1 в `users.inv` (одним UPDATE json_set, не больше 99).
  - Таблица **brew_drop** `(user_id, ref, ing, day, created_at)`, PK (user_id, ref), ref = `вид:ref пуговок` — повторный award ничего не выдаст. Ошибки — healthErr 'ingDrop'.
  - Ответы игр: новое поле `ing` (id ингредиента или null) у /api/game/level, /api/pancakes/level, /api/train/level. GET /api/brew/drops → `{drops (12 последних), today, max, pct}`.
  - Проверено на wrangler: дождь — пуговки при шансе 0 % и 100 % одинаковые (3 + 2 за рекорд), ингредиент в /api/brew inv; повтор уровня — ни пуговок, ни ингредиента; лимит в сутки; brewOn 0 и не-админ при brewOn 1 — без ингредиентов.
- **Доска игр** (`site/assets/brew-games.js`, `PPBrewUI.games`): «игровой автомат» поверх комнаты — 8 игр (дождь, лабиринт, блины, поезд, Титос, смена, офис, адвент в дек.–23 янв.), пиксельные значки PPPix, что даёт игра, рекорд из /api/top, шанс ингредиента и найденное сегодня; ссылки с /ru/, /lv/. Esc / крестик / клик по фону закрывают. Стили — внутри файла (`.brwg-*`).
  - Иконки ингредиентов — `(window.PPBrewIcons || window.PPBrewIconsTmp)`; `brew-icons-games.js` — ВРЕМЕННЫЕ (16×16, по форме и цвету); когда появится brew-icons.js — убрать файл и строку в src/pages/bird.html.
- **Кот:** при `cats_alive > 0` живёт и в кабинете (уже рисуется).
- **Достижения** — через `addBadge`/`gameBadge`, новые ключи с префиксом `brew`.

## Кто что делает (параллельные сессии)
Каждая сессия пишет свой файл. В общие файлы (worker/index.js, cabinet.js, brew-room.js) — только точечные строки подключения.
- **Б · Котёл:** варка, книга, шкаф, мойка, Лариса, XP. Файлы: worker/brew.js (маршруты варки), brew-cauldron.js, brew-book.js.
- **В · Карта ᚹ:** brew-map.js, tools/wobbleland/brew_map.py.
- **Г · Игры 🔘 и ингредиенты за всё:** brew-games.js, brew-icons.js, `ingDrop` в award().
- **Д · Биржа:** worker/brew-market.js, brew-market.js.
- **Е · Музыка:** brew-music.js.
- **Ж · Вещи комнат в новом стиле:** room.js (подмена `d`, как `HD`).
- **З · Рынок, стая, «Мой кабинет»:** catalog-ui.js, shop.html, flock*.js, cabinet.js.
