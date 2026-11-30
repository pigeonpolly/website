# Norsk A1 latviski — курс норвежского на латышском (отдельный HTML)

Задача Алины 29.11.2026: полный курс A1 (букмол) на латышском, один HTML-файл без озвучки — Алина сама разместит на другом сайте. Основа — учебник /norsk/ (тупик Пелле, повесть). Важно: фактчекинг, ноль ошибок в грамматике, сначала произношение, много самопроверки, повесть Пелле с законченной частью A1 без спойлеров.

## На сайте (30.11, на проверке у Алины)
- `/norsk-lv/` — build.py собирает курс (`norsk-lv-a1/tools/build.py`) в `site/norsk-lv/index.html` + `noindex`, не в sitemap. worker/index.js перед `sitePage`: открыт только админу (как /norway/workshop/), остальным 403.
- Кабинет «📘 Мои учебники» (site/assets/cabinet.js `BOOK.norsklv`, обложка `site/images/books/textbook-norsk-lv.webp`) — книжечка видна только админу (`u.admin`).
- Когда Алина разместит курс у себя: убрать замок или книжечку — и строку в docs/retired.md, если страница уходит с сайта.
- Локальная проверка: wrangler dev через обёртку `export default` (новый wrangler не принимает `export const CAL27_OPEN` из worker/index.js).

## Где что
- `norsk-lv-a1/lessons/plan.js` — 24 урока в 4 блоках (BLOCKS, PLAN); готовый урок — `lessons/NN.js` → `L({...})`, пока нет — карточка «drīzumā».
- `lessons/cheat.js` — «🗣 Izrunas špikeris» (#/izruna). Словарь #/vardnica собирается из words уроков.
- `src/viz.js` — схемы в теории: `<div class="viz" data-viz="mouth" data-k="y|oe|uu|ae|aa|schwa|c|sh|ng|rt">` (анимация рта A→B, SMIL), `vowels` (карта гласных, data-k — подсветка), `diph`, `len` (data-rows), `flow` (data-k k|sk|g|o), `ghost` (data-w «go(d)=gū;…»), `stress` (data-w «jen·te:0»), `tone`, `build` (data-w «lese+r=leser|lv;jent(e)+a=jenta»), `v2` (data-rows «1|2|остальное|lv;…», data-h — свои заголовки; ikke/aldri подсвечены), `clock` (data-t «3:30|halv fire|lv;…»), `prep` (data-k «i|kastē;på|…» — кот и коробка), `tree` (data-k «bestefar|bestemor;far|mor;jeg|…», data-l — подписи рядов), `chat` (data-a, data-b, data-c «A|no|lv;B|…»), `day`. Раздел теории может иметь `cols` (три колонки рода) и `cards` (сетка карточек).
- В ordcheck: имена и города — список OK; составные числа 21–99 пропускаются (в словаре их нет, пишутся слитно).
- `tools/forms.py слово…` — все формы слова из Bokmålsordboka (для проверки определённой формы и мн. числа). Там же `LVT` — перевод транскрипции в латышские буквы.
- `src/engine.js` (движок), `src/style.css` (цвета/шрифты учебника, тёмная тема), `src/shell.html`.
- Сборка: `python3 norsk-lv-a1/tools/build.py` → `norsk-lv-a1/dist/norsk-a1-lv.html` (≈100 КБ, всё внутри; шрифты Google — с запасными).
- Проверки: `python3 norsk-lv-a1/tools/ordcheck.py` — каждое норвежское слово есть в Bokmålsordboka (ord.uib.no, любая форма) и род существительных в words верный; кэш `tools/ord-cache.json`. Ложные варианты в заданиях — в `fake: [...]` урока. `node norsk-lv-a1/tools/check.js [html] [папка-скриншотов]` — формат данных, все верные ответы = 100 %, пустые ≠ 100 %, прогресс после перезагрузки, 390 px без прокрутки вбок.

## Экзамен #/eksamens
- `lessons/exam.js` — window.EXAM {pass 80, minutes 45, text (чтение), parts, items[50]}: только авто-типы choice/gap/order/tf, у каждого n — урок темы (1–23, 24 — чтение). Алина: «полностью автоматически, как Coursera, 50 заданий по всем темам».
- Одна кнопка «Iesniegt», пустые — с подтверждением; результат: %, сдан/не сдан, «Ko atkārtot» со ссылками на уроки, разбор каждого задания; «Kārtot vēlreiz». S.exam {best, tries, last, view}. Лучший результат — на главной и в дипломе ({exam}).
- check.js проверяет: 50 заданий, все темы 1–23, пусто → не сдан, верно → 100 % и сдан, сохранение.

## Формат урока
`finale` — HTML после главы (урок 24, диплом; {pelle}, {done}, {all}).
`L({ n, block, t (LV), no (NO), fake, pelle, goals, th:[{h, html}], words:[[no, lv, izruna, emoji|'t:текст', y]], read:[[фраза, izruna, lv, emoji]] (👀 Izlasi pats — транскрипция размыта до нажатия), ex:[…], story:{title, intro, p:[[no, '[izruna] — lv']], gl, end, q} })`.
Задания: choice {q,o,a,why} · gap {q с ___, a, lv, why} (`lvq: true` — вопрос по-латышски, не проверять как норвежский) · order {w, lv, alt} · match {pairs} (`lvLeft`) · tf · sort {cats, items:[[слово, №, why]]} · free {q, model} (без оценки). В тексте `*…*` и `<i class="no">` — норвежский (его проверяет ordcheck).

## Правила текста
- Латышский — на «tu», с garumzīmes; о ученике — без рода (не «tu esi gudrs», «sveiks»).
- Пелле — *tuklītis* (Atlantijas tuklītis, Fratercula arctica — HBW, GBIF). Røst в латышском не склоняем: «Røst salā».
- Транскрипция (Алина: «по-латышски»): в данных пишем точно (ç ʉ ø y æ ə ŋ, «:» — долгий), на странице LVT показывает латышскими буквами: ç → «hj», ŋ → «ng», ə → серое e, ø y æ ʉ → норвежская буква цветом (u — для ʉ), долгий — двойная буква; ā ē ī ō ū — долгие; (r) — слияние r, ˈ — ударение. Произношение — восточнонорвежское.
- В начале (главная и урок 1) — блок «Kā lasīt vārdu kartītes»: почему усы/бантик/пополам, как читать транскрипцию (цвет артиклей словами не объяснять — Алина: и так видно).
- В каждом уроке: анимации рта для трудных звуков, схемы для правил (если можно показать — показывать), 5 карточек «Izlasi pats».
- Род — мнемоника Алины, как в «Словах в картинках»: en — эмодзи с усами, ei — с бантиком, et — разрезано пополам.

## Повесть «Pelle — del 1» (A1), глава = урок
1 Hei, jeg er Pelle · 2 Øya og havet · 3 Familien · 4 Kaffe og fisk · 5 Bestemor · 6 Hvor er bestefar? · дальше по плану: 7 соседи на Røst · 8 старое фото, бестефар рисует карты · 9–11 «Jeg vil finne bestefar», Пелле мал и плохо летает · 12–13 тренировки, считает метры · 14–15 карта с красным крестиком · 16 мама против · 17 прощание с семьёй · 18 рюкзак · 19 отлёт рано утром · 20 Пелле долетает до Bodø (арка «научился летать» закрыта) · 21 чайка Мари · 22 кафе и билеты · 23 Hurtigruten, бесплатно для птиц · 24 письмо бабушке — конец части A1. Дедушку не находят, что за крестиком — не раскрываем (это A2+ в /norsk/).
