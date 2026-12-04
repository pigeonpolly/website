# Артбуки для печати (KDP)

Две книги, свёрстаны кодом (HTML → PDF через Chromium, шрифты вшиты: Fraunces, Karla, Caveat — все OFL, для печати можно).

| Книга | Статус | Формат | Файлы |
|---|---|---|---|
| **Crooked First** — скетчбук акварель + линер, закулисье | к печати | 8.5×8.5 in, premium color, bleed, 130 стр. | `crooked-first/interior.pdf`, `cover.pdf`, тексты — `listing.md` |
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
1. Жёлтые поля: бренды линеров, кистей и бумаги, год издания, @ник (краски — Mijello Mission Gold в ретро-коробке Schmincke). ISBN даёт KDP.
2. Картинки — самые крупные, что есть на сайте (город коз, Полли в снегу, петушок, завтраки — 1500–2000 px; старые скетчбук-страницы — 800 px). KDP может предупредить о разрешении у мелких: тогда положить скан с тем же именем в `crooked-first/img/` и пересобрать.
3. Город коз в книге с согласия Алины (04.12.2026); публиковать книгу — после 31.12.2026, когда календарь откроется.

## Wobbleland — как дорисовывать
- Всё о городах, праздниках, блюдах, улицах и жителях — из `content/wobbleland.json` и истории с /wobbleland/; комментарии Полли и советы художникам — `wobbleland_texts.py`.
- 82 пустые рамки: 33 праздника (по развороту), 29 блюд (по развороту), портреты жителей без акварельной карточки. Список — `wobbleland/build-info.json`.
- Чтобы вставить рисунок: положить файл в `wobbleland/img/` и попросить Claude заменить рамку (или: в `wobbleland.py` рамку `slot(...)` на `img('img/файл.jpg', style='flex:1')`).
- Новый праздник/блюдо на сайте автоматически попадёт в книгу при пересборке (нужна строка комментария Полли в `wobbleland_texts.py`).
- Город коз можно (Алина, 04.12.2026).

## KDP: загрузка
Paperback → Print options: Premium Color, White paper, Trim из таблицы выше, **Bleed: Yes**, Cover: Matte. Interior — `interior.pdf`, Cover — «Upload a cover you already have» → `cover.pdf`. После загрузки — Launch Previewer, проверить предупреждения (низкое разрешение исчезнет после сканов).
