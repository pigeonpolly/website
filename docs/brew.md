# Кабинет зельевара (главная игра птички)

## Кратко
- Одна игра собирает все игровые занятия сайта. Открывается в своём «Моём кабинете» `/bird/`: вкладка «🧪 Кабинет зельевара», первая. Туда ведёт кнопка профиля в шапке.
- **Флаг** `brewOn` в 📜 Правилах: 0 — выкл, 1 — только админ (сейчас; пауза 01.12–28.12.2026 снята разово меткой meta brew_resume_v1), 2 — все. Пока не 2, у остальных всё по-старому.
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
- `site/assets/brew-icons.js` — `PPBrewIcons`: `icon(id, scale)` → холст 16×16 (все 84 ингредиента, рисунки на PPPix), `name(id)`, `ids`, `SEASONS`, `season(id)`, `sweet(id)`.
- `site/assets/brew-cauldron.js` — `PPBrewUI.cauldron` / `bag` / `wash` / `look` и `PPBrewKit` (окна `panel`/`ask`, `post`, `nameOf` — имя зелья из частей на 3 языках по хэшу рецепта, `bottleCv`, `stars`, `ingsOf`). Стили окон `.brw-pan…` — внутри файла.
- `site/assets/brew-book.js` — `PPBrewUI.book` (разворот книги, 8 рецептов, на телефоне 4) и `PPBrewUI.shelf` (выпить, купить полку, замочки).
- `site/assets/brew-market.js` — `PPBrewUI.market(api, data, {recipe})`: биржа зелий (доска заказов жителей, мой прилавок, продано). Открывается из шкафа: кнопка «Биржа зелий» и «Продать» у бутылочки.
- `worker/brew-market.js` — `brewMarketApi` (/api/brew/market*), `brewMarketCron` (покупка жителями), `MARKET_BUYERS`, `MARKET_LAWS`, `demandOf`, `willOf`.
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
  - Иконки ингредиентов — `window.PPBrewIcons` (brew-icons.js, часть Б).
- **Кот:** при `cats_alive > 0` живёт и в кабинете (уже рисуется).
- **Достижения** — через `addBadge`/`gameBadge`, новые ключи с префиксом `brew`.

## Котёл (часть Б, сделано 28.12.2026)
- **POST /api/brew/brew** `{steps:[[ing,n]…], confirm}`: канон, проверка сумки (`users.inv` списывается условно — двойной клик не спишет дважды), лимит видов, «шкаф полон» → `{error:'full'}` без списания, повтор из книги без `confirm` → `{known:true}`. Ответ: `rarity, laws, time, pity, fresh, xp, inv, badges, me`.
- **Законы котла** (`brewResult`): стихии ингредиентов (`ELEM`: земля → вода → воздух → огонь) по порядку — гармония (+1 редкость, −10 % неудачи); вода рядом с огнём — шипит (+15 %); сладкое только в конце — +1; сладкое первым — пригорает (+15 %); закладка ×3 — +1; ночь по Риге с ночным ингредиентом, полнолуние, все ингредиенты сезона (от 3 видов) — по +1. Потолок: 2 вида — 2, 3–4 — 3, 5 — 4, 6+ — 5. Судьба (неудача и базовая редкость) — хэш канона, одна у всех.
- **Мойка:** после `brewWashEvery` варок без мойки — `{error:'wash'}`; POST /api/brew/wash `{done:true}`. **Лариса:** POST /api/brew/larisa с `brewLarisaLevel`, `larisa` — до какого времени в секундах (как `now()`), пока нанята — варки не пачкают котёл.
- **Шкаф:** POST /api/brew/drink `{recipe}` (−1 бутылочка, +`brewDrinkXp`); POST /api/brew/shelf `{price}` — цена `brewShelfPrice × номер полки`, пуговки списываются как в магазине (журнал `button_log` kind 'buy', ref `brewshelf:N` / `larisa:время`).
- **Достижения** `BREW_BADGES`: brewFirst, brew10 (10 новых рецептов, старые `old:` не в счёт), brewRare (редкое+), brewLegend, brewWash, brewLarisa — названия в sketch-wall.js, flock-news.js, admin.js. Неудачи подряд — `brew_state.fails` (`BREW_ALTER`).
- Проверено на wrangler dev: варка, повтор (`known`), полный шкаф, защита от серии (третья варка после двух неудач — `pity`), блок мойки, мойка, Лариса с 10 ур., полка, перенос старых зелий не удваивается (45 → 45), /api/potion/brew работает.

## Карта ᚹ (часть В, сделано 28.12.2026)
- Кнопка ᚹ → `PPBrewUI.map` (`site/assets/brew-map.js`): карта Воббленда поверх комнаты, рисунок PPPix — пергамент с рваным краем, остров по маске настоящей карты, деревца, городки по 3 домика, тропинки по порядку открытия, печать с руной ᚹ, роза ветров. Закрытые районы — в тумане (дизеринг) с замочком и «· N» уровнем. Телефон: окно на весь экран (fixed), карта на всю высоту, листается пальцем; кнопки +/− (×1…×3), мышью — перетаскивание. Нет файла или GET не ответил — переход на /wobbleland/ (как раньше, cabinet.js не менялся).
- Данные — `site/assets/brew-map-data.js` (≈21 КБ, грузится при первом открытии) из `python3 tools/wobbleland/brew_map.py`: маска суши 160×116 (RLE из map-pixel.png), районы — координаты, название, девиз, до 6 жителей (медальон ch-*), 1–3 факта (первая фраза описания, первый праздник, первое блюдо) на 3 языках. Пересобрать после правки content/wobbleland*.json.
- Сервер `worker/brew-map.js` (из brewApi одной строкой): `MAP_ORDER` — столица, LemonVale, Snailhollow, Jamshire, Cheddarford, Pinecrust, Kettleford, Noodleford, Maplewink, Buttonspire, Департамент; район i открыт с уровня `1 + i·brewMapEvery`. **GET /api/brew/map** → `{level, every, btn, ingN, season, zones:[{key, at, open, claimed, ing, got}]}`. **POST /api/brew/map/claim {zone}** — разово: `brewMapBtn` пуговок (award kind `brewmap`, ref `brewmap:<район>`) + `brewMapIng` штук ингредиента сезона (у района свой, по хэшу, не сладкий) в `users.inv`; закрыт → 409 `locked`; повтор → `again: true`, ничего.
- Таблица **brew_map** `(user_id, zone, ing, n, btn, created_at)`, PK (user_id, zone) — в BREW_TABLES. Бейджи `brewMap1` (5), `brewMapAll` (30) — названия в sketch-wall.js, flock-news.js, admin.js; в журнале пуговок (day-card.js) — «Район на карте Воббленда». Правила: `brewMapEvery` 3, `brewMapBtn` 5, `brewMapIng` 2 — 📜 Правила, бокс «🧪 Кабинет зельевара».
- Проверено на wrangler: ур. 1 — открыта только столица, claim закрытого → locked; claim дважды (и два параллельных) — пуговки и ингредиенты один раз; ур. 10 — 4 района, ур. 31 — все 11, бейдж brewMapAll; не-админ при brewOn 1 → `on:false`/403; без brew-map.js кнопка ведёт на /ru/wobbleland/.
## Биржа (часть Д, сделано 28.12.2026)
- **Продают игроки, покупают жители Воббленда.** 38 жителей из карточек (`MARKET_BUYERS`, имена en/ru/lv из content/wobbleland.json и i18n), медальоны `/images/wobbleland/ch-<ключ>.png`.
- **Спрос дня** (`demandOf`): `brewMarketBuyers` жителей (пт–вс +1), каждый ищет стихию (или «что угодно») и редкость от 1–3; хэш дня по Риге — одно для всех. **Законы городов** (`MARKET_LAWS`): New Wobbleton — не дороже подсказки; Maplewink — только со сладким, +%; Snailhollow — только сб/вс, +%; Pinecrust/Noodleford/Kettleford — стихия земли/воды/огня +%; LemonVale — не дороже `brewMarketCheapMax`; Buttonspire — эпическое/легендарное +%, простое −20 %; Jamshire — всё по сезону +%; Cheddarford — лот пролежал сутки, +%. Стихия сезона (зима — огонь, весна — земля, лето — вода, осень — воздух) +`brewMarketSeasonPct`.
- **Цена**: подсказка `brewMarketBase · редкость^brewMarketPow` (6/19/39/63/93), можно `brewMarketMinPct…MaxPct` %. Лотов у игрока — `brewMarketLots`.
- **API:** GET /api/brew/market → `{lots (с best — кто сегодня купит и до скольких), sold, total, demand, shelf, range, cfg, admin}`; POST `sell {recipe, price}` (−1 из шкафа условно), `cancel {id}` (назад в шкаф, `full` — нет места), `tick {force}` — только админ.
- **Покупка** — `brewMarketCron` раз в час из scheduled (`healthErr 'brewMarket'`): житель берёт лоты с ценой ≤ готовности, шанс `brewMarketBuyPct × готовность/цена` (≤ 90 %), бросок — хэш (день, час, лот, житель); не больше `brewMarketBuyerMax` в день (колонка `brew_market.day`, BREW_ALTER). Деньги — `award(kind 'brewsell', ref 'market:<id>')`, без ингредиентов. Достижения brewSell1, brewSell10.
- Проверено на wrangler dev: диапазон цены, «нет зелья», лимит лотов, отмена (и «шкаф полон»), чужой лот не снять; tick и cron (`/__scheduled`) — продажа, пуговки один раз (повтор — 0), бейджи; не-админ при brewOn 1 — `on:false`, tick — только админ; /api/brew, brew, drink, shelf — как раньше.

## Кто что делает (параллельные сессии)
Каждая сессия пишет свой файл. В общие файлы (worker/index.js, cabinet.js, brew-room.js) — только точечные строки подключения.
- **Б · Котёл:** варка, книга, шкаф, мойка, Лариса, XP. Файлы: worker/brew.js (маршруты варки), brew-icons.js, brew-cauldron.js, brew-book.js. ✅
- **В · Карта ᚹ:** brew-map.js, brew-map-data.js, worker/brew-map.js, tools/wobbleland/brew_map.py. ✅
- **Г · Игры 🔘 и ингредиенты за всё:** brew-games.js, `ingDrop` в award() (иконки ингредиентов уже есть — brew-icons.js из части Б).
- **Д · Биржа:** worker/brew-market.js, brew-market.js. ✅
- **Е · Музыка:** brew-music.js.
- **Ж · Вещи комнат в новом стиле:** Ж1 — хук `PPRoomSkinApply` в room.js и обычные вещи; Ж2 — brew-rooms.js (стены, пол, виды, шторы, легендарные и светящиеся) и brew-door.js (дверь). ✅
- **З · Рынок, стая, «Мой кабинет»:** brew-skin.js / brew-skin.css (+ строка в flock-list.js, флаг `brew` в whoami, `brew` в /api/birds). ✅

## Рынок, стая, «Мой кабинет» в пиксельном стиле (часть З, 28.12.2026)
- **Кто видит:** `/api/whoami` → `user.brew` (1, если `brewOn` 2, или 1 и админ). `site/assets/brew-skin.js` ставит `html.brw-skin` (прошлый ответ помнит `localStorage['pp-brw-skin']`, чтобы не мигало); `PPSkin.ready` → true/false. Остальным — всё по-старому (проверено попиксельно: /ru/flock/ и /ru/bird/ у обычной птички не изменились).
- **Стили** — `site/assets/brew-skin.css`, только под `.brw-skin`. Подключены в src/pages/shop.html, flock.html, bird.html (css + js).
- **Рынок /shop/:** логика shop.html и catalog-ui.js не тронута. Поверх — прилавок с навесом, липкая полоска «Новое · Семена · Все товары · Корзина · баланс» (корзина — клик по `.shop-cart-btn`), ряд «Что» (виды вкладки Птичке / Комнате — ссылки `#bird:hat`, повторный клик снимает), крупные плитки (от 168 px, на телефоне 2 в ряд), цена — пиксельная пуговка (`--brw-coin`), «уже есть» — зелёная рамка картинки.
- **Все птички /flock/:** flock-list.js ждёт `PPSkin.ready`; при true карточка — `PPSkin.card(b)`: портрет `PPBrewBird.create(id, avatar)`, кадр idle без ложки на фоне хижины (лениво, IntersectionObserver; кэш в памяти и sessionStorage `pp-brp:*`), ник, рисунки и пёрышки пиксельными значками, «В комнату →» (профиль с комнатой). Уровень кабинета — `brew` в ответе /api/birds (worker/flock.js: `brew_state.xp` → `levelOf`, только при brewOn > 0 и xp > 0). Миниатюры комнат в новом виде не рисуются.
- **«Мой кабинет»:** аватар 88 px (телефон 64 px) рядом с ником, вкладки — пиксельные кнопки, на телефоне сеткой в одну строку (значок над подписью), без прокрутки вбок.

## Стены, пол, виды, шторы, легендарные вещи и дверь (часть Ж2, 29.12.2026)
- `site/assets/brew-rooms.js` — новый вид комнаты птички для всех `wall` / `floor` / `view` / `curtain` и легендарных и светящихся вещей (`B.LEGEND` furn/deco + все ключи `GLOW`). Исходный рисунок room.js — эскиз; поверх свет сверху слева, пятно света от окна на стене и полу, сливовая тень, дизеринг, карниз, фаска, контур (у furn, без тонких линий); виды — ×2 (EPX), плавное небо, у дневных видов — сумерки и ночь по Риге, зимой снег на крышах и снегопад; шторы нарисованы заново по цветам записи CURT (складки, подхваты с кисточкой, ламбрекен у golden/velvet/crimson/starlight/sleeper, у starlight мерцание); у легендарных — блёстки. Кэш: стены и пол — один раз, виды — по 50 мс, вещи — неподвижные один раз.
- Регистрация: `PPRoomSkinParts.push({wall, floor, view, curtain, glow})`; `window.PPRoomSkin2` — тот же набор (проверка). Хук применения — часть Ж1 (`PPRoomSkinApply`): wall/floor/view — `ДИКТ[k][1] = d`; curtain — `CURT[k].d = d` + в `drawCurtains` строка `if (c.d) return c.d(g, performance.now());`; glow — `(d.dict === 'deco' ? DECO : FURN)[k].d = d`, `GLOW[k]` не трогать. Без хука и у кого вид выключен — всё как было (проверено: исходники словарей и иконки попиксельно те же).
- `PPRoomSkinEnv = {season, night, dusk}` — подставить время для проверки видов.
- `site/assets/brew-door.js` — `PPBrewUI.door`: у окна появляется волшебная дверь, птичка входит, вспышка тёплого света — (с 02.01.2027 комната в рамке сцены, см. «Всё внутри комнаты»; без brew-frame.js —) вкладка «Птичка и игры», над `#bp-room` полоска `.brd-bar`: «← В кабинет» (птичка выходит из двери; так же, если вернуться вкладкой), «Соседняя комната →» (следующая открытая комната дома через план дома room.js; закрыты — план с замками и подсказка), «В гости →» (`/api/birds?random=1`). Нет файла — cabinet.js как раньше `show('bird')`.
- Подключение: bird.html — brew-rooms.js после brew-pix.js, brew-door.js перед cabinet.js; flock.html и shop.html — brew-pix.js + brew-rooms.js после brew-skin.js.

## Мебель и украшения в новом стиле (часть Ж1, 29.12.2026)
- **Хук** в room.js `PPRoomSkinApply()` (одна функция у `window.PPRoom`): берёт `window.PPRoomSkinParts` и подменяет рисунки, только если `html.brw-skin` / `PPSkin.ready` (иначе — оригиналы, проверено попиксельно: комната /ru/bird/, /ru/shop/, /ru/flock/ у обычной птички на 390 и 1440 совпадают с main). Подмена — после DOMContentLoaded (каждый файл рисунков успевает взять оригиналы), повторный вызов сначала всё возвращает. Порядок: glow (`d.dict` furn/deco) → furn/deco → wall/floor/view (`[подпись, d]`, меняется `[1]`) → curtain (`CURT[k].d`, drawCurtains зовёт `c.d(g, t)`) → `other: {HOMES|GLOW|…: {ключ: {поле: …}}}`. Живые комнаты перерисовывают фон, `still` — кадр заново.
- `PPRoom.skinKit`: цвета вариантов (SOFA_C, GIFT_C, ORN_C, RUG_C, CUSH_C, SHELF_C, KID_C, TCLOTH), `rc(ключ, i, цвет)` — перекраска RECOLOR, `origOf(kind, ключ)` — оригинал даже при включённой подмене, FURN/DECO/HOMES. В `P(g, x, y)` добавлен `p.img(холст, x, y, w, h)` — готовая картинка вещи (пиксели старых рисунков не меняет).
- `site/assets/brew-items.js` (`PPBrewItems`): **все** 364 FURN и 105 DECO — «перерисовка» оригинала (`auto`: снимок ×4 → пиксели ×2, объём по кускам цвета ramp + bayer, тонкие тёмные линии → INK, селективный контур; анимации, `i`, `ctx.has/lid` — как у оригинала, снимок обновляется при изменении). 51 вещь нарисована заново (46 мебели, 5 украшений) (`ART`, кэш вариант × кадр). `_auto` не перебивает рисунок glow из Ж2; свои ART — перебивают.
- Подключение: bird.html, shop.html, flock.html — после brew-pix.js и brew-rooms.js.
- Лист было/стало: `python3 sheet.py "" файл.png` (scratchpad части Ж1). Осталось нарисовать заново по-настоящему (сейчас — перерисовкой): награды Титоса, адвент, зимний пир, кухня/ванная/офис, остальные украшения.

## Всё внутри комнаты (02.01.2027)
- Алина: 🐾 стая, 🚪 дверь, 🔘 игры, ᚹ карта открываются внутри кабинета, страницу не покидаем. `site/assets/brew-frame.js` (bird.html, перед brew-door.js): **`PPBrewUI.frame(api, {title, url | el, onClose})`** — рамка на всю сцену `.brw` (на компьютере сцена растёт до min(88vh, 860px), на телефоне — fixed во весь экран, как карта), «← В кабинет» / ✕ / Esc. Страница сайта — `<iframe name="pp-brew" src="…?in=brew">`; ссылки на `/bird/?nick=` в своём содержимом — комната в той же рамке, другие ссылки сайта — iframe там же.
- **Режим встраивания** — инлайн-скрипт в head обоих шаблонов (src/layout-v2.html, src/layout-v2-lab.html): только в iframe и при `in=brew` или `window.name === 'pp-brew'` ставит `html.pp-in`, прячет шапку, подвал, хлебные крошки, Полли-питомца, конвертик новостей, окна новостей/приветствия (`showModal` у `.nw-dlg`, `.hatch-hi` не открывается); ссылки сайта получают `in=brew`, чужие — в новой вкладке, ссылка на свой `/bird/` и Esc — закрывают рамку (postMessage `brew-close` / `brew-esc`). Вне iframe ничего не меняется (скриншоты /ru/games/, /ru/wobbleland/, /ru/flock/ до/после совпали).
- 🔘: «Играть» и «Страница всех игр» → frame, после закрытия `PPBrew.reload()`. ᚹ: «Открыть весь Wobbleland», «Прогуляться по городу» → frame. 🐾: **`PPBrewUI.flock`** — портреты `PPSkin.card` из `/api/birds`, поиск, «Случайная птичка», «Показать ещё»; птичка → её комната (`PPRoom.mount`, пёрышки `PPFeathers`), «← К стае», «Соседняя комната», «В гости». 🚪: brew-door.js после анимации зовёт **`PPBrewUI.roomIn(api, {onClose})`** — своя комната в рамке (PPRoom.live на время подменяется и возвращается), закрыли — птичка выходит из двери. Нет brew-frame.js — всё как раньше (переходы cabinet.js, вкладка «Птичка»).
## Огород в новом стиле (02.01.2027)
- `site/assets/brew-garden.js` (`PPGardenSkin`): весь огород на PPPix с удвоенной детализацией (1 пиксель огорода = 2×2): небо по сезону/ночи с дизерингом, дальний лес, деревья за забором (каждое третье — ёлка), земля с травинками/листьями/цветами/снегом, тропинка, штакетник, бревенчатый домик (окно ночью светится, зимой венок, фонарь); клумбы всех 5 форм (доски или камушки, борозды, сухая — трещинки, мокрая — блики, снег), все 14 растений × семечко/росток/растёт/выросло, 10 деревьев × саженец/рост/сезоны/плоды, жуки, кучи листьев и сугробы, капля полива, иконки семян (лавка, рынок, корзинка, кулинарная книга) и все 25 вещей огорода (зима — снежные шапки `snowCap`). Кэш спрайтов по ключу кадра.
- Хук — garden.js `GSK(имя, старый)`: берёт `PPGardenSkin[bg|bed|plant|tree|bug|chore|drop|icon]`, только при `html.brw-skin` (brew-skin.js: кому виден кабинет), иначе — старые функции; фон пересобирается при смене вида, кэш иконок — с меткой вида; `PPGardenPlants.kit` — данные для рисунков (TREES, bedSpans, TIER_OF, night…). Вещи — `applyItems()` меняет `PPGardenItems.ITEMS[v].d` (и снимает `snow`) на DOMContentLoaded и `PPSkin.ready`, при выключенном виде возвращает оригиналы.
- Подключение: garden.html (brew-skin.js, brew-pix.js, brew-garden.js), shop.html, bird.html (после brew-items.js).
- Проверено на wrangler: у обычной птички холст огорода (часы и Math.random заморожены) попиксельно совпадает с main на 390 и 1440, иконки семян и вещи — те же объекты/картинки; у админа — новый вид, посадка/полив/сбор кликами работают, ошибок в консоли нет.
