# Артбуки для Amazon KDP

Две книги, свёрстаны кодом (HTML → PDF через Chromium, шрифты вшиты: Fraunces, Karla, Caveat — все OFL, для печати можно).

| Книга | Статус | Формат | Файлы |
|---|---|---|---|
| **Crooked First** — скетчбук акварель + линер, закулисье | почти к печати | 8.5×8.5 in, premium color, bleed, 76 стр. | `crooked-first/interior.pdf`, `cover.pdf`, тексты — `listing.md` |
| **Wobbleland: A Field Guide** — путеводитель-бестиарий по острову | заготовка | 8×10 in, premium color, bleed, 208 стр. | `wobbleland/interior.pdf`, `cover.pdf` |

## Пересборка
```
python3 artbooks/crooked_first.py && python3 artbooks/crooked_first_cover.py
node artbooks/render.js artbooks/crooked-first/interior.html artbooks/crooked-first/interior.pdf
node artbooks/render.js artbooks/crooked-first/cover.html artbooks/crooked-first/cover.pdf
python3 artbooks/wobbleland.py
node artbooks/render.js artbooks/wobbleland/interior.html artbooks/wobbleland/interior.pdf
node artbooks/render.js artbooks/wobbleland/cover.html artbooks/wobbleland/cover.pdf
```
Ширина корешка и обложки считается сама по числу страниц (`build-info.json`). Страниц всегда чётное число.

## Crooked First — что осталось до печати
1. **Сканы 300 dpi.** Сейчас картинки взяты с сайта (800 px) — в печати будут мягкие. Положить сканы в `crooked-first/img/` **с теми же именами** (sk07.jpg, polly-7years.jpg…) и пересобрать. Для страницы во всю ширину нужно ~2000 px по длинной стороне.
2. **5 пустых рамок** (`build-info.json → missing`): лист выкрасок; карандаш и линер для «Mr. Chew: coffee passion» и для «Rooftops» (sk07).
3. **Жёлтые поля** — проверить: краски (подставлено «Schmincke Horadam pans» — видно на фото палитры), бренды линеров, кистей, бумаги; год издания; @ник в соцсетях. ISBN даёт KDP.
4. Прочитать тексты: детали про обеденный перерыв, ручку «для подписей» и т. п. — дописаны для живости, поправь, если было иначе.
5. Убраны: портрет Пуаро (sketchbook-10, лицо реального актёра) и чашка со снитчем (sketchbook-21, чужой бренд) — Amazon может отклонить из-за чужих прав.

## Wobbleland — как дорисовывать
- Всё о городах, праздниках, блюдах, улицах и жителях — из `content/wobbleland.json` и истории с /wobbleland/; комментарии Полли и советы художникам — `wobbleland_texts.py`.
- 82 пустые рамки: 33 праздника (по развороту), 29 блюд (по развороту), портреты жителей без акварельной карточки. Список — `wobbleland/build-info.json`.
- Чтобы вставить рисунок: положить файл в `wobbleland/img/` и попросить Claude заменить рамку (или: в `wobbleland.py` рамку `slot(...)` на `img('img/файл.jpg', style='flex:1')`).
- Новый праздник/блюдо на сайте автоматически попадёт в книгу при пересборке (нужна строка комментария Полли в `wobbleland_texts.py`).
- Город коз (календарь 2027) в книгу не брать до 31.12.2026.

## KDP: загрузка
Paperback → Print options: Premium Color, White paper, Trim из таблицы выше, **Bleed: Yes**, Cover: Matte. Interior — `interior.pdf`, Cover — «Upload a cover you already have» → `cover.pdf`. После загрузки — Launch Previewer, проверить предупреждения (низкое разрешение исчезнет после сканов).
