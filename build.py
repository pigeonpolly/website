#!/usr/bin/env python3
"""Собирает сайт: src/layout-v2*.html + src/pages/*.html + content/*.json -> site/.

Запуск: python3 build.py
В страницах можно писать {{gallery:имя}} — подставится галерея из content/galleries/имя.json,
и {{ebooks}} — список книг из content/ebooks.json.
"""
import hashlib
import html
import json
import runpy
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
CONTENT = ROOT / "content"
OUT = ROOT / "site"
SITE_URL = "https://www.pigeonpolly.com"

# path, title, file, description
PAGES = [
    # редизайн 2.0, часть 5 (11.11): новая главная (бывшая /preview/)
    ("", "Pigeon Polly Art Lab", "preview.html",
     "Free watercolour and ink lessons, creative guides and books by artist Alina Otkinska, and a little painted world of Pigeon Polly."),
    ("projects", "Projects", "projects.html",
     "Learning design, EdTech and AI automation projects by Alina Otkinska."),
    ("work-with-me", "Work with me", "work-with-me.html",
     "Learning design, AI in education and sketching workshops by Alina Otkinska."),
    ("challenge", "Daily Challenge", "challenge.html",
     "A daily sketch challenge with Pigeon Polly: one subject, a few colours, a few minutes."),
    ("prompts", "Monthly drawing prompts", "prompts.html",
     "Thirty small drawing prompts for this month: three colours, a timer of five to fifteen minutes and a free printable list."),
    ("e-books", "E-Books", "e-books.html", "E-books by Alina Otkinska."),
    ("on-walls-and-pages", "On Walls & Pages", "on-walls-and-pages.html",
     "Exhibitions and publications of Pigeon Polly art: on gallery walls and printed pages."),
    ("art-portfolio/anxiety", "Anxiety", "anxiety.html", "Anxiety, a series in ecolines."),
    ("art-portfolio/sketchbook", "Sketchbook Pages", "sketchbook.html", "Pages from my sketchbook."),
    ("art-portfolio/sketchbook-2022-2023", "Sketchbook 2022–2023", "sb2022.html", "Alina Otkinska’s sketchbook from 2022–2023, page by page."),
    ("art-portfolio/sketchbook-2024", "Sketchbook 2024", "sb2024.html", "Alina Otkinska’s sketchbook from 2024, page by page."),
    ("art-portfolio/sketchbook-2025-1", "Sketchbook 2025-1", "sb2025a.html", "Alina Otkinska’s first sketchbook of 2025, page by page."),
    ("art-portfolio/sketchbook-2025-2", "Sketchbook 2025-2", "sb2025b.html", "Alina Otkinska’s second sketchbook of 2025, page by page."),
    ("art-portfolio/sketchbook-2026-1", "Sketchbook 2026-1", "sb2026a.html", "Alina Otkinska’s first sketchbook of 2026, page by page."),
    ("art-portfolio/sketchbook-2026-2", "Sketchbook 2026-2", "sb2026b.html", "Alina Otkinska’s second sketchbook of 2026, page by page."),
    ("art-portfolio/sketchbook-2026-3", "Sketchbook 2026-3", "sb2026c.html", "Alina Otkinska’s third sketchbook of 2026, page by page."),
    ("art-portfolio/sketchbook-2026-4", "Sketchbook 2026-4", "sb2026d.html", "Alina Otkinska’s fourth sketchbook of 2026, page by page."),
    ("art-portfolio/snail", "Mr.Chew", "snail.html", "Mr.Chew the snail, illustrations 2023–2025."),
    ("art-portfolio/bird", "Pigeon Polly", "pigeon-polly.html", "Pigeon Polly illustrations 2019–2026."),  # галерея; bird.html — профиль птички (/bird/)
    ("art-portfolio/detective", "Mr.Titos", "detective.html", "Detective Mr.Titos."),
    ("art-portfolio/halloween", "Pumpkin Family", "halloween.html", "Welcome to the Pumpkin-Heads family."),
    ("art-portfolio/ai-art", "AI Art", "ai-art.html", "AI art based on the Pigeon Polly traditional art style."),
    ("privacy", "Privacy", "privacy.html", "How pigeonpolly.com handles your data."),
    ("about-me", "About me", "about-me.html",
     "Alina Otkinska: learning experience designer, artist and author of Pigeon Polly. Portfolio, projects and how to work together."),
    ("art-pill", "Art-Pill by Polly", "art-pill.html",
     "Art-Pill by Polly: a drawing pill for AI. Download it, give it to your AI and it draws by hand, line by line, in a style it finds for itself. Claude’s sketchbook, sketchbooks of other AIs and reviews."),
    ("art-portfolio", "My Sketchbook", "art-portfolio.html", "Art portfolio of Alina Otkinska: ecoline series, sketchbook pages and AI art."),
    ("blog", "Blog", "blog.html", "Notes on drawing, learning and creativity by Alina Otkinska and Pigeon Polly."),
    ("blog-editor", "Blog editor", "blog-editor.html", "Blog editor."),
    ("admin", "Admin", "admin.html", "Admin."),
    ("polly-office", "Polly, Office Clerk", "polly-office.html",
     "Polly's pixel office: old blinds, a water cooler and a desk you can click. Switch to evening and watch the light change."),
    ("shift", "Shift with Polly", "shift.html",
     "Shift with Polly: a focus timer with a pixel office. Pick 20 minutes to 3 hours and a retro tune, and Polly works next to you. Every full hour brings a promotion and buttons."),
    ("titos", "Detective Titos", "titos.html",
     "Help Detective Titos solve 100 cases in Wobbleland: find clues, question suspects and keep the coffee pot from running dry."),
    ("polly-helps", "See the World Like an Artist", "polly-helps.html",
     "See the World Like an Artist: a course of 12 short lessons, from simple shapes to a pixel diploma. Free, in English, Russian and Latvian."),
    ("ink", "Ink: Sketching Without Fear", "ink.html",
     "Ink: Sketching Without Fear — a course of 15 lessons from Alina’s book Ink Sketching: Creative Guide. Theory, a test and a task on paper in every lesson, stamps from Polly and a diploma. For signed-in members, in English, Russian and Latvian."),
    ("flock", "The Flock", "flock.html",
     "Our flock of pixel birds: everyone who signs in gets one. Scatter seeds, call the wind or rain, throw a party and watch what happens."),
    ("flock/news", "Flock news", "flock-news.html",
     "Flock news: new pixel birds, drawings of the day, housewarmings, badges, collectible cards and news from Polly."),
    ("shop", "Bird market", "shop.html",
     "The Pigeon Polly shop: hats, scarves, frames and treasures for your pixel bird, paid for with buttons you earn on the site."),
    ("games", "Games", "games.html",
     "Pigeon Polly games: Button Rain, Polly’s Potion Lab, Polly’s Pancakes, Polly’s Train, Detective Titos, Polly’s Office, Wobbleland and the advent calendar. Earn buttons and spend them in the shop."),
    ("bird", "Bird profile", "bird.html",
     "A bird of the Pigeon Polly flock: its room, bag of gifts, achievements and sketches from the Daily Challenge."),
    ("garden", "Bird garden", "garden.html",
     "The garden behind a pixel bird’s house: plant seeds, water them every day, catch bugs and sell the harvest for buttons. The weather follows the real season."),
    ("requests", "Draw this for me", "requests.html",
     "Draw this for me: suggest anything for Alina to draw, see every idea turned into a sketchbook drawing, and get a gift for your pixel bird when yours is drawn."),
    ("rain", "Button Rain", "rain.html",
     "Button Rain: a little Pigeon Polly game. Catch falling buttons with your pixel bird, dodge the ink blots and earn buttons for the shop. Endless levels."),
    ("pancakes", "Polly’s Pancakes", "pancakes.html",
     "Polly’s Pancakes: a little Pigeon Polly game. Bake pancakes for the residents of Wobbleland: pick the pan, flip at the right moment, add the toppings and earn buttons for the shop. Endless levels."),
    ("train", "Polly’s Train", "train.html",
     "Polly’s Train: a word game with Empanadillo from Libertas.study. Go by train to Spain, Norway, Great Britain or Latvia, make words out of letters in the language of that country, learn what they mean and earn buttons. Endless stations."),
    ("potions", "Polly’s Potion Lab", "potions.html",
     "Polly’s Potion Lab: a Halloween game. Walk endless mazes with your pixel bird, collect ingredients, discover potion recipes by trial and error and earn buttons."),
    ("advent", "Advent calendar", "advent.html",
     "The Pigeon Polly advent calendar: from December 1 to 31 open a window a day and a pixel bird flies out with a gift for your profile."),
    ("palettes", "Palettes", "palettes.html",
     "Color palettes from Pigeon Polly watercolors and sketchbook pages: six colors with HEX codes from every artwork. Copy a color, pick a palette and draw."),
    ("color-mixing", "How to mix any colour", "color-mixing.html",
     "Colour mixing guide for watercolour, gouache and acrylic: pick any colour and see which real paints to mix and how much of each, with colour theory tips. By Pigeon Polly."),
    ("norway", "Polly in Norway", "norway.html",
     "Polly in Norway: a new room of Pigeon Polly Art Lab. Polly is packing her suitcase, the room opens soon."),
    # личная «Мастерская» Room 811: пустая комната для черновиков, открывается только Алине (worker/index.js, pageFetch)
    ("norway/workshop", "Workshop · Room 811", "norway-workshop.html",
     "A private workshop in Room 811: new things being made for Polly in Norway."),
    # магазин артов для печати (товары на Ko-fi); Room 811 в меню вместо «Polly in Norway» (Алина 29.11.2026)
    ("prints", "Art prints · shop", "prints.html",
     "Buy reproductions of hand-painted ink and watercolour art by Alina Otkinska as high-resolution files: print at home or in any print shop. Not AI, not stock."),
    # работа из магазина /prints/ с плашкой «Бесплатно»: раскраска World Breakfasts (PDF в Drive, Алина 29.11.2026)
    ("world-breakfasts", "World Breakfasts · free coloring book", "world-breakfasts.html",
     "World Breakfasts: a free coloring book by Alina Otkinska with breakfasts from Italy, Cuba, China, England, Spain and more, drawn by hand in ink. Download the PDF and print it at home."),
    # артбук «I Cried Over a Persimmon» в магазине /prints/ (Ko-fi, PDF; Алина 06.12.2026)
    # книга палитр «172 Color Palettes» на Ko-fi (Алина 06.12.2026)
    ("palette-book", "172 Color Palettes · palette book", "palette-book.html",
     "172 Color Palettes: a digital palette book by Alina Otkinska. 172 palettes taken from real watercolours and sketchbooks, six named colours each with HEX, RGB and CMYK, plus Procreate, Adobe and Krita swatches."),
    ("persimmon", "I Cried Over a Persimmon · artbook", "persimmon.html",
     "I Cried Over a Persimmon: a 250-page artbook and visual memoir by Alina Otkinska. Seven years of learning to draw, from a lopsided egg in 2019 to sketchbooks on the bus, with Pigeon Polly and Mr. Chew. Not AI, not stock."),
    # работа из магазина /prints/: «Pigeon Polly — Autumn Leaves» (PP-13), тушь + акварель (Алина 29.11.2026)
    ("autumn-leaves", "Autumn Leaves · art print", "autumn-leaves.html",
     "Pigeon Polly on an autumn train with a mug of tea: an ink and watercolour painting by Alina Otkinska. Buy the high-resolution file and print it at home, A5 or 7x5 in, RGB and CMYK."),
    # работа из магазина /prints/: Rolleicord, тушь + акварель (Алина 29.11.2026); вёрстка — как у календаря
    ("rolleicord", "Rolleicord · art print", "rolleicord.html",
     "Rolleicord: a vintage camera painted in ink and watercolour by Alina Otkinska. Buy the high-resolution file and print it at home: A5, 5x7, 8x10 and US Letter, RGB and CMYK."),
    # ребрендинг «сайт вокруг проектов» (Алина 18.12.2026, вариант А): новая главная и первый проект — пока только Алине (worker/index.js PROJ_PREVIEW), docs/site.md «Проекты»
    ("new-home", "New home · preview", "new-home.html",
     "Pigeon Polly Art Lab: watercolour and ink projects by Alina Otkinska. Every painting has a story."),
    ("polly-2026", "Polly meets 2026 · project", "polly-2026.html",
     "Polly meets 2026: the New Year painting of Pigeon Polly, Sam, Milka the cat and the horse of the year by Alina Otkinska, with the story behind it and a game to find every reference."),
    ("polly-2027", "Polly meets 2027 · project", "polly-2027.html",
     "Polly meets 2027: the New Year painting of Pigeon Polly by Alina Otkinska, with the story behind it and a game to find every reference."),
    # как сделан календарь 2027, который Алина дарит; до 31.12.2026 00:01 (Рига) открыт только ей — worker/index.js CAL27_OPEN, ссылка в меню — v2.js
    ("calendar-2027", "Calendar 2027 · how it was made", "calendar-2027.html",
     "How the 2027 wall calendar by Alina Otkinska was made: a hand-drawn ink and watercolour painting, photographed step by step from the first sketch to the print shop. Not AI, not stock."),
    ("freebies", "Freebies", "freebies.html",
     "Free printable calendars and phone wallpapers with the art of Alina Otkinska and Pigeon Polly: monthly and yearly 2027 calendars, week starting on Monday or Sunday."),
    ("postcards", "Send a gift", "postcards.html",
     "Send an animated postcard with the art of Alina Otkinska and Pigeon Polly to anyone by email: pick a card, write a few words, stay a secret friend if you like."),
    # рандомайзер в ночной тайге; ссылка только в подвале (Алина, 28.11), в меню и «Играх» нет
    ("ask-polly", "Ask Polly", "ask-polly.html",
     "Ask Polly: a magic randomizer in a night taiga forest. Think of a question, hold the forest moon and get an answer — yes, no, try more or something funny. Or let the forest pick from your own options."),
    ("how", "How it works", "how.html",
     "A guide for newcomers to Pigeon Polly Art Lab: what the pixel bird is, what buttons are, what the bird market sells, and how to go from a first visit to your own bird and room."),
    ("learn", "Lessons", "preview-learn.html",
     "Watercolour and ink lessons by Alina Otkinska: free videos open to everyone and extra video lessons for signed-in visitors."),
    # страница одного видео: адрес /learn/v/<id>/ (worker отдаёт этот файл), видео рисует v2.js по адресу
    ("learn/watch", "Video", "watch.html",
     "A video by artist Alina Otkinska: watch, paint along and come back to it any time."),
    ("books", "Books", "preview-guides.html",
     "Creative guides and books by artist Alina Otkinska: ink and watercolour sketching, a free colouring book, palettes and little drawing guides."),
    ("sketchbook", "Sketchbook", "preview-about.html",
     "Sketchbook of Alina Otkinska, an artist and learning experience designer from Riga, the human behind Pigeon Polly: watercolours, ink and the characters of Pigeon Polly’s world, by theme."),
    ("wobbleland", "Wobbleland", "wobbleland.html",
     "Wobbleland: an island of eleven towns drawn in pixels. Explore the interactive map and meet every town with Polly as your guide."),
]
# готовые, но пока не открытые страницы: не попадают в sitemap
UNLISTED = {"new-home", "polly-2026", "polly-2027", "blog-editor", "admin", "garden", "learn/watch", "norway", "norway/workshop", "calendar-2027"}  # calendar-2027 — убрать отсюда после 1.01.2027 (тогда в sitemap и поиск)
# редизайн 2.0: страницы на новом шаблоне src/layout-v2.html (шапка, подвал, сезоны — site/assets/v2.css, v2.js)
V2 = {"new-home", "polly-2026", "polly-2027", "", "learn", "learn/watch", "books", "sketchbook", "blog", "freebies", "how", "postcards", "norway", "norway/workshop", "prompts", "advent", "ask-polly", "calendar-2027", "prints", "rolleicord", "autumn-leaves", "world-breakfasts", "persimmon", "palette-book"}
# часть 5: все остальные страницы — на src/layout-v2-lab.html (новая шапка и подвал, внутри старые style.css и скрипты как есть)
# ключ правок «Править страницу» (data-ppb): у новых страниц — прежний, с /preview/, чтобы сохранённые правки не потерялись
EDIT_KEY = {"": "preview", "learn": "preview-learn", "books": "preview-guides", "sketchbook": "preview-about"}
NOINDEX = {"norway/workshop", "new-home", "polly-2026", "polly-2027"}
# шапка варианта А (3 пункта: Projects · Sketchbook · About me, остальное — в подвале); при запуске — перенести в src/layout-v2*.html (docs/site.md «Проекты»)
V3 = {"new-home", "polly-2026", "polly-2027"}
# адреса в шаблонах и словарях content/i18n остались с /preview/ — build.py меняет их на настоящие в готовой странице (v2_urls)
V2_HOME = "/preview/"
V2_LEARN, V2_GUIDES = "/preview/learn/", "/preview/guides/"
V2_ABOUT, V2_LAB_URL, V2_WOBBLE = "/preview/about/", "/preview/lab/", "/preview/wobbleland/"
V2_URLS = [("preview/learn/", "learn/"), ("preview/guides/", "books/"), ("preview/about/", "sketchbook/"),
           ("preview/lab/", "games/"), ("preview/wobbleland/", "wobbleland/"), ("preview/", "")]


def v2_urls(page):
    """/preview/… → настоящие адреса (и /ru/preview/…, /lv/preview/…)."""
    for a, b in V2_URLS:
        page = re.sub(r'(href="(?:/ru|/lv)?/)' + re.escape(a), lambda m: m.group(1) + b, page)
    return page


def v2_page(layout_v2, title, desc, canonical, robots, content):
    """Страница на новом шаблоне (редизайн 2.0)."""
    return (layout_v2.replace("{{content}}", content).replace("{{title}}", esc(title)).replace("{{description}}", esc(desc))
            .replace("{{canonical}}", canonical).replace("{{home}}", V2_HOME)
            .replace("{{learn}}", V2_LEARN).replace("{{guides}}", V2_GUIDES)
            .replace("{{about}}", V2_ABOUT).replace("{{lab}}", V2_LAB_URL).replace("{{wobble}}", V2_WOBBLE)
            .replace("{{robots}}", '<meta name="robots" content="noindex">\n' if robots else ""))


PORTFOLIO = [
    ("art-portfolio/anxiety", "Anxiety"),
    ("art-portfolio/sketchbook", "Sketchbook Pages"),
    ("art-portfolio/snail", "Mr.Chew"),
    ("art-portfolio/bird", "PigeonPolly"),
    ("art-portfolio/detective", "Mr.Titos"),
    ("art-portfolio/halloween", "Pumpkin Family"),
    ("art-portfolio/ai-art", "AI Art"),
]

# пункт меню: (путь, название) или (ключ, название, [подпункты])
SOCIAL = [
    ("https://www.amazon.com/stores/Alina-Otkinska/author/B0FTMCBTQJ", "Amazon"),
    ("https://lv.linkedin.com/in/otkinska", "LinkedIn"),
    ("https://www.instagram.com/pigeonpolly", "Instagram"),
    ("https://www.tiktok.com/@pigeonpolly", "TikTok"),
    ("https://www.patreon.com/cw/pigeon_polly", "Patreon"),
    ("https://www.pinterest.com/pigeonpollyart/", "Pinterest"),
    ("https://www.facebook.com/profile.php?id=61596806348947", "Facebook"),
]
# Меню (этап 14 Б): 5 пунктов — Стая · Играть · Рисовать · Блог · Обо мне. Пункт ведёт на хаб раздела,
# подпункт — (путь, название, значок, описание); путь с «#» — якорь на странице. Переводы — content/i18n (ключи с классами ns-t / ns-d / nm-t).
SECTIONS = {
    "flock": [("flock", "All birds", "🐦", "Find any bird and pay a visit"),
              ("challenge#sw-wall", "Flock drawings", "🎨", "What was drawn today and before"),
              ("flock/news", "Flock news", "📰", "Who hatched, what was drawn, who had a housewarming")],
    "play": [("advent", "Advent calendar", "🎄", "31 windows with gifts"),
             ("rain", "Button Rain", "🔘", "Catch buttons, dodge ink blots"),
             ("potions", "Potion Lab", "🧪", "A maze, ingredients and potions with silly names"),
             ("pancakes", "Polly’s Pancakes", "🥞", "Pancakes for Wobbleland, every customer is different"),
             ("train", "Polly’s Train", "🚆", "Spain, Norway or Britain: words with Empanadillo"),
             ("titos", "Detective Titos", "🕵️", "100 cases and one very perky detective"),
             ("shift", "Shift with Polly", "⏱", "A timer, retro music and Polly working next to you"),
             ("polly-office", "Polly’s Office", "📮", "Help Polly with the Council of Towns’ mail"),
             ("wobbleland", "Wobbleland", "🗺", "Map, holidays and recipes of eleven towns")],
    "draw": [("challenge", "Daily Challenge", "✏️", "A theme, a few colours and a timer — every day"),
             ("prompts", "Monthly prompts", "🗓", "30 themes to save to your phone or print"),
             ("requests", "Draw this for me", "💡", "Suggest an idea and I’ll draw it"),
             ("palettes", "Palettes", "🎨", "Colours from my paintings and from your photos"),
             ("color-mixing", "Colour mixing", "🖌", "Which paints to mix for any colour"),
             ("polly-helps", "Polly, help me", "🕊", "How to draw anything from simple shapes"),
             ("e-books", "Books", "📚", "My books about drawing")],
    "about": [("art-portfolio", "Sketchbook", "📓", "Character series, sketchbook pages, AI art"),
              ("on-walls-and-pages", "On Walls & Pages", "🖼", "Exhibitions and publications"),
              ("projects", "Learning & AI", "🎓", "Projects about learning and technology"),
              ("work-with-me", "Work with me", "🤝", "Illustrations, courses, collaboration"),
              ("art-pill", "Art-Pill by Polly", "💊", "A drawing pill for AI and its sketchbooks")],
}
# внизу подменю, через линию — хаб раздела
SECTION_HUB = {"play": ("games", "All games and the shop →"), "draw": ("challenge", "To today’s theme →"), "about": ("about-me", "About me →")}
# страницы не из меню: в каком они разделе и какой подпункт подсвечен («Стая › Все птички» над заголовком)
TAB_ALIAS = {"bird": "flock", "garden": "flock", "shop": "games", "games": "games"}
# подпись над заголовком для страниц раздела, которых нет в подменю
CRUMB_ONLY = {"shop": ("play", "Bird market")}
for _p in ("anxiety", "sketchbook", "sketchbook-2022-2023", "sketchbook-2024", "sketchbook-2025-1", "sketchbook-2025-2", "sketchbook-2026-1", "sketchbook-2026-2", "sketchbook-2026-3", "sketchbook-2026-4", "snail", "bird", "detective", "halloween", "ai-art"):
    TAB_ALIAS["art-portfolio/" + _p] = "art-portfolio"
# подпункты, которых нет в выпадающем меню (а в подвале есть)
MENU_HIDE = {}
NAV = [
    ("flock", "The Flock", "flock"),
    ("games", "Play", "play"),
    ("challenge", "Draw", "draw"),
    ("blog", "Blog"),
    ("about-me", "About me", "about"),
]
# адвент — первым в «Играть» и со счётчиком с 1.10 по 23.01 (site.js по дате)
SEASONAL = {"advent"}


def section_of(path):
    path = TAB_ALIAS.get(path, path)
    for key, tabs in SECTIONS.items():
        if any(t[0] == path for t in tabs):
            return key, path
    for key, (hub, _) in SECTION_HUB.items():
        if hub == path:
            return key, path
    return None, path


def section_tabs(path):
    """Над заголовком страницы раздела: «Стая › Все птички» (раздел — ссылкой). Хабам без своего подпункта — ничего."""
    key, cur = section_of(path)
    sub = CRUMB_ONLY.get(path) or next((t for t in SECTIONS.get(key, []) if t[0] == cur), None)
    key = CRUMB_ONLY.get(path, (key,))[0]
    if not key or not sub:
        return ""
    top = next(e for e in NAV if len(e) == 3 and e[2] == key)
    return (f'<nav class="crumbs" aria-label="Breadcrumb"><a href="{href(top[0])}"><span class="nm-t">{esc(top[1])}</span></a>'
            f'<span aria-hidden="true">›</span><span aria-current="page" class="ns-t">{esc(sub[1])}</span></nav>\n')

esc = html.escape


def href(path):
    if "#" in path:
        base, frag = path.split("#", 1)
        return href(base) + "#" + frag
    return path if path.startswith("http") else "/" + (path + "/" if path else "")


def nav_link(path, label, current):
    if path.startswith("http"):
        return f'<a href="{path}" target="_blank" rel="noopener">{esc(label)}<span class="ext" aria-hidden="true">↗</span></a>'
    cur = ' aria-current="page"' if path == current else ""
    return f'<a href="{href(path)}"{cur}>{esc(label)}</a>'


def nav_subs(key):
    return [t for t in SECTIONS.get(key, []) if t[0] not in MENU_HIDE.get(key, ())]


def nav_html(current):
    items = []
    key, cur = section_of(current)
    for entry in NAV:
        path, label = entry[0], entry[1]
        on = (len(entry) == 3 and entry[2] == key) or path == current
        cur_attr = ' aria-current="page"' if on else ""
        top = f'<span class="nm-t">{esc(label)}</span>'
        subs = nav_subs(entry[2]) if len(entry) == 3 else []
        if not subs:
            items.append(f'<li><a href="{href(path)}"{cur_attr}>{top}</a></li>')
            continue
        # подменю: на компьютере — светлая карточка при наведении, на телефоне — аккордеон (раздел текущей страницы раскрыт)
        sub = "".join(f'<li{" data-adv" if p in SEASONAL else ""}><a href="{href(p)}"{" aria-current=" + chr(34) + "page" + chr(34) if p == cur else ""}>'
                      f'<i class="ns-i" aria-hidden="true">{i}</i><span class="ns-t">{esc(l)}</span><small class="ns-d">{esc(d)}</small></a></li>'
                      for p, l, i, d in subs)
        hub = SECTION_HUB.get(entry[2])
        if hub:
            sub += f'<li class="ns-hub"><a href="{href(hub[0])}"><span class="ns-t">{esc(hub[1])}</span></a></li>'
        items.append(f'<li class="has-sub{" active open-cur" if on else ""}"><a href="{href(path)}"{cur_attr}>{top}</a>'
                     f'<button type="button" class="sub-toggle" aria-expanded="{"true" if on else "false"}" aria-label="Show submenu"><span aria-hidden="true">▾</span></button>'
                     f'<ul class="nav-sub">{sub}</ul></li>')
    return "\n".join(items)


def footer_html():
    """Карта сайта в подвале: те же разделы, что в меню, колонками."""
    cols = []
    for entry in NAV:
        path, label = entry[0], entry[1]
        links = nav_subs(entry[2]) if len(entry) == 3 else []
        lis = "".join(f'<li><a href="{href(t[0])}"><span class="ns-t">{esc(t[1])}</span></a></li>' for t in links)
        cols.append(f'<div class="ft-col"><p class="ft-h"><a href="{href(path)}"><span class="nm-t">{esc(label)}</span></a></p><ul>{lis}</ul></div>')
    return '<nav class="ft-map" aria-label="Site map">' + "".join(cols) + "</nav>"


GALLERY_LABELS = {
    "bird": "Pigeon Polly illustration", "snail": "Mr.Chew illustration", "detective": "Mr.Titos illustration",
    "halloween": "Pumpkin Family illustration", "anxiety": "Anxiety series, ecoline painting",
    "sketchbook": "Sketchbook page", "sb2022": "Sketchbook 2022–2023 page", "sb2024": "Sketchbook 2024 page", "sb2025a": "Sketchbook 2025-1 page", "sb2025b": "Sketchbook 2025-2 page", "sb2026a": "Sketchbook 2026-1 page", "sb2026b": "Sketchbook 2026-2 page", "sb2026c": "Sketchbook 2026-3 page", "sb2026d": "Sketchbook 2026-4 page", "ai-art": "AI art in the Pigeon Polly style",
    "exhibitions": "Exhibition photo, The House of the Blackheads, Riga 2022",
    "publications": "Flora Fiction publication, 2023",
}


POLLY_ROWS = ['......ddd.....', '.....dbbbd....', '....dbbwwbd...', '....dbbwkbdoo.', '....dbbbbbdo..', '...dbbbbbbd...',
              '..dbbsbbbbd...', '.dbbssbbbbd...', 'dbbssbbbbbd...', 'dbbbbbbbbd....', '.ddbbbbbdd....', '...ddddd......',
              '....o..o......', '...oo.oo......']
POLLY_COL = {"d": "#1a1528", "b": "#7f81bf", "s": "#5e5a9c", "w": "#ffffff", "k": "#1a1528", "o": "#f2a73b"}
POLLY_SVG = ('<svg class="ph-polly" viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true">' + "".join(
    f'<rect x="{x}" y="{y}" width="1" height="1" fill="{POLLY_COL[ch]}"/>'
    for y, row in enumerate(POLLY_ROWS) for x, ch in enumerate(row) if ch in POLLY_COL) + "</svg>")


def wall_html():
    """Стена работ челленджа: настоящие работы + заглушки, 3 ряда, листается вбок."""
    f = CONTENT / "galleries" / "challenge.json"
    items = json.loads(f.read_text()) if f.exists() else []
    cards = []
    for it in items:
        cap = esc(it.get("caption", ""))
        cards.append(f'<figure class="wall-item"><a href="/{it["full"]}" data-lightbox>'
                     f'<img src="/{it["thumb"]}" alt="{cap or "Daily challenge sketch"}" loading="lazy"></a>'
                     f'<figcaption>{cap}</figcaption></figure>')
    tints = ["#F5C4B3", "#CFC7E8", "#F2E3B3", "#BFE3D3", "#F4F0FA"]
    for i in range(max(0, 15 - len(items))):
        cards.append(f'<div class="wall-ph" style="--t:{tints[i % len(tints)]};--r:{(i * 37 % 7) - 3}deg">'
                     f'{POLLY_SVG}<span class="ph-text">Your sketch could be here</span>'
                     f'<span class="ph-tag">#dailypigeonpolly</span></div>')
    return '<div class="wall-strip">' + "".join(cards) + "</div>"


def gallery_html(name):
    if name == "challenge":
        return wall_html()
    f = CONTENT / "galleries" / f"{name}.json"
    items = json.loads(f.read_text()) if f.exists() else []
    if not items and name.startswith("sb"):  # годовой скетчбук: пустой, страницы Алина добавляет с сайта (palettes.js ищет .gallery)
        return f'<div class="gallery" data-gallery="{name}"><p class="empty gal-soon">Pages are coming soon.</p></div>'
    if not items:
        return '<p class="empty">Gallery is coming soon.</p>'
    out = []
    for n, it in enumerate(items):
        cap = esc(it.get("caption", ""))
        label = GALLERY_LABELS.get(name, "Artwork")
        cap_txt = re.sub(r"^\(\d{4}\)\s*", "", it.get("caption", ""))
        alt = esc(it.get("alt") or (f"{cap_txt} — {label} by Alina Otkinska" if cap_txt
                                     else f"{label} by Alina Otkinska, artwork {n + 1}"))
        out.append(
            f'<figure data-src="{esc(it["full"])}"><a href="/{it["full"]}" data-lightbox>'
            f'<img src="/{it["thumb"]}" width="{it["w"]}" height="{it["h"]}" alt="{alt}" loading="lazy" decoding="async"></a>'
            + (f"<figcaption>{cap}</figcaption>" if cap else "") + "</figure>")
    return f'<div class="gallery" data-gallery="{name}">' + "\n".join(out) + "</div>"


SK_T = {"en": ("Sketchbooks", "My <em>sketchbooks</em>", "open any one to see all its pages ↓", "The whole series →", "Sketchbooks"),
        "ru": ("Скетчбуки", "Мои <em>скетчбуки</em>", "открой любой, внутри все страницы ↓", "Вся серия →", "Скетчбуки"),
        "lv": ("Skiču burtnīcas", "Manas <em>skiču burtnīcas</em>", "atver jebkuru, iekšā ir visas lapas ↓", "Visa sērija →", "Skiču burtnīcas")}


SK_SHELF = {"en": ("By year", "By theme"), "ru": ("По годам", "По темам"), "lv": ("Pa gadiem", "Pa tēmām")}


def sketchbook_html(lang="en"):
    """Скетчбук /sketchbook/: темы-тетрадки (content/sketchbook.json) → вкладки и галереи. Порядок, скрытие, названия и новые
    разделы с сайта — meta sketchbook, их подставляет worker (sitePage); картины с сайта и 🗑 — palettes.js; вкладки и просмотр — sketchbook.js."""
    secs = [s for s in json.loads((CONTENT / "sketchbook.json").read_text())["sections"] if not s.get("hidden")]
    k, h2, hint, more, aria = SK_T[lang]
    shelf_y, shelf_t = SK_SHELF[lang]
    years, themes, panels = [], [], []
    for i, s in enumerate(secs):
        sid, t, note = s["id"], esc(s["title"].get(lang) or s["title"]["en"]), esc(s["note"].get(lang) or s["note"]["en"])
        f = CONTENT / "galleries" / f'{s["gallery"]}.json'
        items = json.loads(f.read_text()) if f.exists() else []
        cover = s.get("cover") or (items[0]["thumb"] if items else "images/home/first-pigeon-polly.jpg")
        # скетчбук со своей страницей серии — ссылка на неё (альбом), без страницы — открывает картины ниже (разделы с сайта, worker)
        on = False
        cov_html = (f'<span class="sk-cov"><img src="/{esc(cover)}" alt="" loading="lazy" decoding="async"><i class="sk-n">{len(items)}</i></span>'
                    f'<b data-sec-t="{sid}">{t}</b>')
        if s.get("shelf") == "years":  # годовой: объёмная обложка из фото (пропорции — из фото), корешок с годами, закладка по желанию
            from PIL import Image
            with Image.open(OUT / cover) as im:
                ar = im.size[0] / im.size[1]
            v = f'--ar:{ar:.3f};--sp:{esc(s.get("spine_bg", s.get("color", "#8A2638")))};--spt:{esc(s.get("spine_ink", "rgba(0,0,0,.6)"))}' + (f';--rib:{esc(s["ribbon"])}' if s.get("ribbon") else "")
            cls = "sk-cov sk-3d" + (" sk-rib" if s.get("ribbon") else "") + (" sk-hand" if s.get("spine_hand") else "")
            cov_html = (f'<span class="{cls}" style="{v}"><span class="sk-face"><img src="/{esc(cover)}" alt="" loading="lazy" decoding="async"></span>'
                        f'<span class="sk-spine">{esc(s.get("spine", ""))}</span><span class="sk-edge"></span><span class="sk-top"></span><i class="sk-n">{len(items)}</i></span>'
                        f'<b data-sec-t="{sid}" title="{t}">{esc(s.get("label") or t.split(" ")[-1])}</b>')  # на полке «По годам» — только годы
        tabs = years if s.get("shelf") == "years" else themes
        wv = f';--arw:{ar:.3f}' if s.get("shelf") == "years" else ""  # годовые одной высоты: ширина по пропорциям обложки
        if s.get("page"):
            tabs.append(f'<a class="sk-tab" id="skt-{sid}" data-sec="{sid}" href="{esc(s["page"])}" style="--c:{esc(s.get("color", "#8A2638"))}{wv}">{cov_html}</a>')
        else:
            tabs.append(f'<button type="button" class="sk-tab" id="skt-{sid}" data-sec="{sid}" aria-controls="sk-{sid}" aria-selected="false" style="--c:{esc(s.get("color", "#8A2638"))}">{cov_html}</button>')
        link = f'<a class="sk-more" href="{esc(s["page"])}">{more}</a>' if s.get("page") else ""
        panels.append(f'<div class="sk-p" id="sk-{sid}" role="tabpanel" aria-labelledby="skt-{sid}" data-sec="{sid}" style="--c:{esc(s.get("color", "#8A2638"))}"{"" if on else " hidden"}>'
                      f'<div class="sk-ph"><h3 data-sec-t="{sid}">{t}</h3><p data-sec-n="{sid}">{note}</p>{link}</div>'
                      + gallery_html(s["gallery"]).replace('<div class="gallery"', '<div class="gallery sk-g"', 1) + '</div>')
    # строка начинается с пробела: блок собран из данных, «Править страницу» его не трогает (mark_editable)
    return (f' <section class="skb" id="sketchbook"><div class="w">'
            f'<div class="hd5"><span class="k">{k}</span><h2>{h2}</h2><p class="hand sk-hint">{hint}</p></div>'
            + (f'<h3 class="sk-shelf-h">{shelf_y}</h3><div class="sk-tabs sk-years" role="list" aria-label="{shelf_y}">{"".join(years)}</div>' if years else "")
            + f'<h3 class="sk-shelf-h">{shelf_t}</h3><div class="sk-tabs sk-themes" role="list" aria-label="{shelf_t}">{"".join(themes)}</div>'
            f'<div class="sk-panels">{"".join(panels)}</div></div></section>')


_bust_cache = {}
def bust(html):
    """Метка версии у своих скриптов и стилей (/assets/x.js?v=хеш): после обновления сайта телефоны берут новые файлы, а не старые из кэша."""
    import hashlib
    def ver(m):
        path = m.group(2)
        if path not in _bust_cache:
            f = OUT / path.lstrip("/")
            _bust_cache[path] = hashlib.md5(f.read_bytes()).hexdigest()[:8] if f.exists() else ""
        v = _bust_cache[path]
        return f'{m.group(1)}="{path}?v={v}"' if v else m.group(0)
    return re.sub(r'(src|href)="(/assets/[\w.-]+\.(?:js|css))"', ver, html)


def ebooks_html():
    data = json.loads((CONTENT / "ebooks.json").read_text())
    out = []
    for section in data["sections"]:
        cards = []
        for b in section["books"]:
            cover = (f'<img src="/{b["cover"]}" alt="" loading="lazy">' if b.get("cover")
                     else '<span class="cover-ph" aria-hidden="true">📖</span>')
            cards.append(
                f'<a class="book" href="{esc(b["url"])}"' + ('' if b["url"].startswith("/") else ' target="_blank" rel="noopener"') + '>'
                f'<span class="cover">{cover}</span>'
                f'<span class="book-title">{esc(b["title"])}</span></a>')
        out.append(f'<h2 class="section-title">{esc(section["title"])}</h2><div class="book-grid">{"".join(cards)}</div>')
    return "\n".join(out)


def scope_css(css, scope):
    """Приставляет #scope ко всем селекторам, чтобы стили блока не задевали остальной сайт."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out, i = [], 0
    while True:
        j = css.find("{", i)
        if j < 0:
            break
        head = css[i:j].strip()
        depth, k = 1, j + 1
        while depth:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        inner = css[j + 1:k - 1]
        if head.startswith("@media") or head.startswith("@supports"):
            out.append(f"{head} {{{scope_css(inner, scope)}}}")
        elif head.startswith("@"):
            out.append(f"{head} {{{inner}}}")
        else:
            sels = [x.strip() for x in head.split(",")]
            # фон, заданный блоку через html/body, переносим на сам блок
            sels = [scope if re.match(r"^(html|body)$", x) else f"{scope} {x}" for x in sels]
            sels = list(dict.fromkeys(sels))
            if sels:
                out.append(f"{', '.join(sels)} {{{inner}}}")
        i = k
    return "\n".join(out)


def block_html(name):
    raw = (SRC / "blocks" / f"{name}.html").read_text()
    styles = "".join(re.findall(r"<style>(.*?)</style>", raw, flags=re.S))
    body = re.sub(r"<style>.*?</style>\s*", "", raw, flags=re.S)
    return f'<div class="blk" id="blk-{name}" data-ppb="blk-{name}"><style>{scope_css(styles, "#blk-" + name)}</style>{body}</div>'


def mark_editable(body, key):
    """Метка data-ppb на каждом блоке верхнего уровня страницы: по ней админ правит блок прямо на сайте
    (изменения хранятся в базе, worker подставляет их при отдаче страницы). Блоки {{block:..}} уже помечены."""
    n = 0
    def tag(m):
        nonlocal n
        n += 1
        return f'{m.group(1)} data-ppb="{key}.{n}"'
    return re.sub(r'^(<(?:section|div|header|article|aside|figure|nav|ul|ol|p|h1|h2|h3|dl|table|form)\b)(?![^>]*data-ppb)', tag, body, flags=re.M)


def projects_html(lang="en"):
    data = json.loads((CONTENT / "projects.json").read_text())
    themes = data["themes"]
    legend = "".join(
        f'<button class="theme-chip" data-theme="{k}" aria-pressed="false">'
        f'<i style="background:{t["color"]}"></i>{esc(t["label"])}</button>'
        for k, t in themes.items())
    books, dialogs = [], []
    heights = [208, 192, 216, 200, 184, 212, 196]
    tr_file = CONTENT / "i18n" / f"projects.{lang}.json"
    tr = json.loads(tr_file.read_text()) if lang != "en" and tr_file.exists() else {}
    heads = {"lv": {"Challenge": "Izaicinājums", "Solution": "Risinājums", "Impact": "Rezultāts", "Method": "Metode", "What it does": "Ko tas dara", "Why": "Kāpēc"},
             "ru": {"Challenge": "Задача", "Solution": "Решение", "Impact": "Результат", "Method": "Метод", "What it does": "Что делает", "Why": "Зачем"}}.get(lang, {})
    for n, p in enumerate(data["projects"]):
        p = dict(p)
        o = tr.get(p["slug"], {})
        for key in ("role", "domain", "scale", "summary"):
            if o.get(key):
                p[key] = o[key]
        if o.get("sections"):
            p["sections"] = [{"h": h, "items": items} for h, items in o["sections"]]
        else:
            p["sections"] = [{"h": heads.get(sec["h"], sec["h"]), "items": sec["items"]} for sec in p["sections"]]
        if o.get("link") and p.get("link"):
            p["link"] = dict(p["link"], label=o["link"])
        t = themes[p["theme"]]
        dots = "".join(f'<i style="background:{themes[k]["color"]}"></i>' for k in p["themes"] if k != p["theme"])
        books.append(
            f'<div class="book-slot"><button class="spine" data-open="p-{p["slug"]}" data-themes="{" ".join(p["themes"])}" '
            f'style="--c:{t["color"]};--ink:{t["ink"]};height:{heights[n % len(heights)]}px" '
            f'aria-label="{esc(p["title"])}, {esc(p["years"])}">'
            f'<span class="spine-title">{esc(p["title"])}</span>'
            f'<span class="spine-dots">{dots}</span>'
            f'<span class="spine-year">{esc(p["years"])}</span></button></div>')
        secs = "".join(
            f'<h3>{esc(sec["h"])}</h3><ul>' + "".join(f"<li>{esc(i)}</li>" for i in sec["items"]) + "</ul>"
            for sec in p["sections"])
        tags = "".join(f'<span class="tag">{esc(x)}</span>' for x in p["topics"])
        pages = ""
        if p.get("pages"):
            pages = '<div class="doc-pages">' + "".join(
                f'<img src="/{pg}" alt="{esc(p["title"])}, page {i + 1}" width="1240" height="1754" loading="lazy" decoding="async">'
                for i, pg in enumerate(p["pages"])) + "</div>"
        link = (f'<p><a class="pill" href="{esc(p["link"]["url"])}" target="_blank" rel="noopener">{esc(p["link"]["label"])} ↗</a></p>'
                if p.get("link") else "")
        dialogs.append(
            f'<dialog class="modal project{" wide" if p.get("pages") else ""}" id="p-{p["slug"]}" aria-labelledby="p-{p["slug"]}-t">'
            f'<div class="modal-band" style="background:{t["color"]}"></div>'
            f'<button class="modal-close" aria-label="Close">✕</button>'
            f'<p class="modal-kicker">{esc(t["label"])} · {esc(p["years"])}</p>'
            f'<h2 id="p-{p["slug"]}-t">{esc(p["title"])}</h2>'
            f'<dl class="facts"><div><dt>Role</dt><dd>{esc(p["role"])}</dd></div>'
            f'<div><dt>Domain</dt><dd>{esc(p["domain"])}</dd></div>'
            f'<div><dt>Scale</dt><dd>{esc(p["scale"])}</dd></div></dl>'
            f'<p class="modal-lead">{esc(p["summary"])}</p>{link}{pages}{secs}'
            f'<p class="tags">{tags}</p></dialog>')
    return (f'<div class="legend" role="group" aria-label="Filter by theme">{legend}</div>'
            f'<div class="bookshelf">{"".join(books)}</div>' + "".join(dialogs))


def cv_html(lang="en"):
    d = json.loads((CONTENT / "cv.json").read_text())
    # переводы: content/i18n/cv.<lang>.json — английская строка → перевод
    tr_file = CONTENT / "i18n" / f"cv.{lang}.json"
    tr = json.loads(tr_file.read_text()) if lang != "en" and tr_file.exists() else {}
    now = {"lv": "šobrīd", "ru": "сейчас"}.get(lang, "now")

    def t(s):
        return tr.get(s, s)

    def items(lst, key="years"):
        out = []
        for it in lst:
            text = f'<p>{esc(t(it["text"]))}</p>' if it.get("text") else ""
            cls = ' class="current"' if it.get("current") else ""
            when = it[key].replace("now", now)
            out.append(f'<li{cls}><span class="when">{esc(when)}</span>'
                       f'<h3>{esc(t(it["title"]))}</h3><p class="org">{esc(t(it["org"]))}</p>{text}</li>')
        return "".join(out)

    return (
        '<div class="cv-grid">'
        f'<section class="cv-col"><h2 class="cv-title">Experience</h2><ol class="timeline">{items(d["experience"])}</ol></section>'
        f'<section class="cv-col"><h2 class="cv-title">Education</h2><ol class="timeline">{items(d["education"])}</ol></section>'
        f'<section class="cv-col"><h2 class="cv-title">Courses &amp; certificates</h2><ol class="timeline compact">{items(d["courses"], "year")}</ol></section>'
        '</div>')


LANGS = {"en": "", "lv": "lv", "ru": "ru"}


def localize(page, lang):
    """Переводит готовую страницу по словарю content/i18n/<lang>.json и переписывает внутренние ссылки."""
    if lang == "en":
        return page
    tr = json.loads((CONTENT / "i18n" / f"{lang}.json").read_text())
    for k in sorted(tr, key=len, reverse=True):
        page = page.replace(k, tr[k])
    page = page.replace('<html lang="en">', f'<html lang="{lang}">')
    page = re.sub(r'href="/(?!assets/|images/|files/|' + lang + r'/)([^"]*)"', rf'href="/{lang}/\1"', page)
    return page


def lang_bits(path, lang):
    url = {k: SITE_URL + "/" + (v + "/" if v else "") + (path + "/" if path else "") for k, v in LANGS.items()}
    hreflang = "".join(f'<link rel="alternate" hreflang="{k}" href="{u}">' for k, u in url.items())
    hreflang += f'<link rel="alternate" hreflang="x-default" href="{url["en"]}">'
    links = []
    for k in LANGS:
        rel = url[k][len(SITE_URL):]
        cur = ' aria-current="true"' if k == lang else ""
        links.append(f'<a href="{rel}" hreflang="{k}" lang="{k}"{cur}>{k.upper()}</a>')
    return url[lang], hreflang, '<nav class="lang-switch" aria-label="Language">' + "".join(links) + "</nav>"


OG_LOCALE = {"en": "en_US", "ru": "ru_RU", "lv": "lv_LV"}


def og_meta(page, path, lang):
    """Превью ссылки: своя картинка раздела на языке страницы (site/images/og/, tools/og_cards.js) и og:locale."""
    key = {"learn/watch": "learn"}.get(path, path.replace("/", "-") or "home")
    title = (re.search(r"<title>([^<]*)</title>", page) or [None, ""])[1]
    img = OUT / "images" / "og" / f"{key}-{lang}.jpg"
    if not img.exists():  # у раздела нет своей — общая картинка сайта в новом дизайне (как у главной)
        key, img = "home", OUT / "images" / "og" / f"home-{lang}.jpg"
    if img.exists():
        ver = hashlib.md5(img.read_bytes()).hexdigest()[:8]
        url = f"{SITE_URL}/images/og/{key}-{lang}.jpg?v={ver}"
        page = re.sub(r'(<meta property="og:image" content=")[^"]*', lambda m: m.group(1) + url, page, count=1)
        page = re.sub(r'(<meta name="twitter:image" content=")[^"]*', lambda m: m.group(1) + url, page, count=1)
        page = re.sub(r'(<meta property="og:image:alt" content=")[^"]*', lambda m: m.group(1) + title, page, count=1)
    loc = f'<meta property="og:locale" content="{OG_LOCALE[lang]}">' + "".join(
        f'<meta property="og:locale:alternate" content="{v}">' for k, v in OG_LOCALE.items() if k != lang)
    return page.replace('<meta property="og:site_name"', loc + '\n<meta property="og:site_name"', 1)


LANG_NAMES = {"en": "English", "lv": "Latviešu", "ru": "Русский"}


def lang_dd(switch, lang):
    """Выбор языка в шапке v2: кнопка с текущим языком, по нажатию — список (как кружок сезона)."""
    full = re.sub(r'hreflang="(\w+)" lang="\w+"([^>]*)>\w+</a>', lambda m: f'hreflang="{m[1]}" lang="{m[1]}"{m[2]}><b>{m[1].upper()}</b>{LANG_NAMES[m[1]]}</a>', switch)
    return (f'<div class="lang2"><button type="button" class="lang-b" aria-expanded="false" aria-controls="lang-m" aria-label="Language">{lang.upper()}</button>'
            f'<div class="lang-m" id="lang-m" hidden>{full}</div></div>')


def wobbleland_data():
    """Данные Wobbleland по языкам: content/wobbleland.json + переводы content/i18n/wobbleland.<lang>.json."""
    base = json.loads((CONTENT / "wobbleland.json").read_text())
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    for c in base["cities"]:
        for h in c["holidays"]:  # месяц и день из английской даты «Mar 12» — для календаря
            m, d = h["date"].split()
            h["m"], h["d"] = months.index(m[:3]) + 1, int(d)
    for lang in LANGS:
        data = json.loads(json.dumps(base))
        tr_file = CONTENT / "i18n" / f"wobbleland.{lang}.json"
        tr = json.loads(tr_file.read_text()) if lang != "en" and tr_file.exists() else {}
        for c in data["cities"]:
            o = tr.get(c["key"], {})
            for k in ("name", "short", "motto", "desc", "neighbors"):
                if o.get(k): c[k] = o[k]
            for part in ("holidays", "dishes", "streets", "residents"):
                for item, t in zip(c[part], o.get(part, [])):
                    item.update({k: v for k, v in t.items() if v})
        # карта: улицы, площади, дома (адреса), персонажи — content/wobbleland-map.json, названия переводятся через "_map"
        mp = json.loads((CONTENT / "wobbleland-map.json").read_text())
        names = tr.get("_map", {})
        for part in ("streets", "squares"):
            for v in mp[part].values():
                v["name"] = names.get(v["name"], v["name"])
        data["map"] = mp
        (OUT / "assets" / f"wobbleland-data.{lang}.js").write_text(
            "// Сгенерировано build.py из content/wobbleland.json — не править руками\nwindow.WOBBLELAND = "
            + json.dumps(data, ensure_ascii=False) + ";\n")


def rooms_data():
    """Зоны для клика и спрайты комнат (tools/rooms/*.json — пишут office.py и detective.py) → site/assets/rooms-data.js."""
    data = {p.stem: json.loads(p.read_text()) for p in sorted((ROOT / "tools" / "rooms").glob("*.json"))}
    (OUT / "assets" / "rooms-data.js").write_text("// Сгенерировано build.py из tools/rooms/*.json\nwindow.ROOMS = " + json.dumps(data) + ";\n")


def search_entry(page, lang, path):
    """Заголовок, описание и видимый текст страницы — для поиска по сайту."""
    title = html.unescape(re.search(r"<title>(.*?)</title>", page, re.S).group(1)).replace(" · Pigeon Polly Art Lab", "")
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S)  # заголовок на странице уже переведён
    if h1 and path:
        title = html.unescape(re.sub(r"<[^>]+>", "", h1.group(1))).strip() or title
    m = re.search(r'<meta name="description" content="([^"]*)"', page)
    main = re.search(r"<main[^>]*>(.*?)</main>", page, re.S)
    text = main.group(1) if main else ""
    text = re.sub(r"<(script|style|svg|nav)[^>]*>.*?</\1>", " ", text, flags=re.S)
    text = html.unescape(re.sub(r"<[^>]+>", " ", text))
    text = re.sub(r"\s+", " ", text).strip()
    pre = "" if lang == "en" else "/" + lang
    return {"u": pre + "/" + (path + "/" if path else ""), "t": title, "d": html.unescape(m.group(1)) if m else "", "x": text[:4000]}


def titos_cases():
    """Дела Титоса: content/titos/NNN.json (тексты RU) + готовые EN/LV старых дел из content/titos/tr/NNN.json → site/assets/titos-cases.json.
    Worker импортирует файл по хэшу (meta titos_cases_<хэш>) и переводит недостающее (worker/titos.js, docs/titos.md)."""
    import hashlib
    import sys
    sys.path.insert(0, str(ROOT / "tools"))
    from titos_cast import slug
    # имена жителей (who) на трёх языках — для подозреваемых без своего name
    base = json.loads((CONTENT / "wobbleland.json").read_text())
    trs = {lang: json.loads((CONTENT / "i18n" / f"wobbleland.{lang}.json").read_text()) for lang in ("ru", "lv") if (CONTENT / "i18n" / f"wobbleland.{lang}.json").exists()}
    who = {}
    for c in base["cities"]:
        for i, r in enumerate(c.get("residents", [])):
            names = {"en": r["name"]}
            for lang, tr in trs.items():
                rs = tr.get(c["key"], {}).get("residents", [])
                names[lang] = (rs[i].get("name") if i < len(rs) else None) or r["name"]
            who[r.get("key") or slug(r["name"])] = {"ru": names.get("ru", r["name"]), "en": names["en"], "lv": names.get("lv", r["name"])}
    cases = []
    for f in sorted((CONTENT / "titos").glob("[0-9][0-9][0-9].json")):
        case = json.loads(f.read_text())
        tr_file = CONTENT / "titos" / "tr" / f.name
        tr = json.loads(tr_file.read_text()) if tr_file.exists() else {}

        def merge(o):
            if isinstance(o, dict):
                if isinstance(o.get("ru"), str) and len(o) == 1:
                    return {**o, **{k: v for k, v in tr.get(o["ru"], {}).items() if v}}
                return {k: merge(v) for k, v in o.items()}
            if isinstance(o, list):
                return [merge(x) for x in o]
            return o
        case = merge(case)
        for sp in case.get("suspects", []):
            if not sp.get("name") and sp.get("who") in who:
                sp["name"] = who[sp["who"]]
        case["hash"] = hashlib.md5(json.dumps(case, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
        cases.append(case)
    body = json.dumps(cases, ensure_ascii=False, separators=(",", ":"))
    (OUT / "assets" / "titos-cases.json").write_text(
        json.dumps({"hash": hashlib.md5(body.encode()).hexdigest()[:16], "cases": cases}, ensure_ascii=False, separators=(",", ":")) + "\n")


def about_chat():
    """Чат «Поболтать с Алиной и Полли» на /about-me/: content/about-chat/questions.json → site/assets/about-chat.json
    (q — вопрос, a — ответ Алины, p — ответ Полли; en/ru/lv). Ответы из таблицы — tools/about_chat.py."""
    data = json.loads((CONTENT / "about-chat" / "questions.json").read_text())
    (OUT / "assets" / "about-chat.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")


def v2_shelf():
    """Редизайн 2.0, страница «Гайды и книги»: все книги из content/ebooks.json — вышедшие, бесплатная, «скоро» последней."""
    books = [b for sec in json.loads((CONTENT / "ebooks.json").read_text())["sections"] for b in sec["books"] if b.get("cover")]
    soon = [b for b in books if "coming soon" in b["title"]]
    free = [b for b in books if "(free)" in b["title"]]
    out = [b for b in books if b not in soon and b not in free][::-1] + free + soon
    cards = []
    for b in out:
        title = b["title"].replace(" (coming soon)", "").replace(" (free)", "")
        ext = ' target="_blank" rel="noopener"' if b["url"].startswith("http") else ""
        kind = ("soon", "Coming soon", "Read the news →") if b in soon else ("free", "Free PDF", "Download free →") if b in free else ("buy", "Amazon", "On Amazon →")
        cards.append(f'<a class="gb {kind[0]}" href="{esc(b["url"])}"{ext}><span class="cvr"><img src="/{esc(b["cover"])}" alt="" loading="lazy"></span>'
                     f'<span class="lbl2">{kind[1]}</span><b>{esc(title)}</b><span class="go">{kind[2]}</span></a>')
    return '<div class="shelf">' + "".join(cards) + "</div>"


def v2_books():
    """Редизайн 2.0: книги из content/ebooks.json для блока «Гайды» — вышедшие первыми, «скоро» последней; бесплатная раскраска — ссылкой."""
    books = [b for sec in json.loads((CONTENT / "ebooks.json").read_text())["sections"] for b in sec["books"] if b.get("cover")]
    free = [b for b in books if "(free)" in b["title"]]
    soon = [b for b in books if "coming soon" in b["title"]]
    out = [b for b in books if b not in free and b not in soon][::-1] + soon
    tiles = []
    for i, b in enumerate(out[:3]):
        title = b["title"].replace(" (coming soon)", "")
        ext = ' target="_blank" rel="noopener"' if b["url"].startswith("http") else ""
        lbl = '<span class="lbl">Soon</span>' if b in soon else ""
        tiles.append(f'<a class="b{i}" href="{esc(b["url"])}"{ext}>{lbl}<img src="/{esc(b["cover"])}" alt="{esc(title)}" loading="lazy"></a>')
    hand = '<span class="hand">start with this one ↑</span>' if out and out[0] not in soon else ""
    # раскраска «World Breakfasts» с 29.11.2026 — не в книгах, а в магазине /world-breakfasts/ (Ko-fi, бесплатно)
    link = '<a class="btn ghost" href="/world-breakfasts/">Free colouring book →</a>'
    return '<div class="books">' + "".join(tiles) + hand + "</div>", link


def site_version():
    """Номер обновления сайта (виден только админу в подвале): +1 при первой сборке после нового коммита,
    повторные сборки до коммита номер не меняют. Хранится в site/assets/version.json."""
    import subprocess, datetime
    f = OUT / "assets" / "version.json"
    old = {}
    try:
        old = json.loads(f.read_text())
    except Exception:  # нет файла или конфликт слияния — берём наибольший номер из текста
        try:
            old = {"n": max(int(x) for x in re.findall(r'"n":\s*(\d+)', f.read_text()))}
        except Exception:
            old = {"n": 0}
    try:
        head = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    except Exception:
        head = ""
    if old.get("base") == head and old.get("t"):
        return old
    riga = datetime.timezone(datetime.timedelta(hours=2))
    new = {"n": int(old.get("n", 0)) + 1, "base": head, "t": datetime.datetime.now(riga).strftime("%d.%m %H:%M")}
    f.write_text(json.dumps(new) + "\n")
    return new


def v3_layout(t):
    """Шапка варианта А: в меню только Projects · Sketchbook · About me (Алина 18.12.2026); всё остальное — в подвале."""
    nav = ('<nav class="nv" aria-label="Main">\n'
           '    <a class="nr-b" href="/prints/"><small>Room 811</small><span>Projects</span></a>\n'
           '    <a class="nr-b" href="{{about}}"><small>Room 511</small><span>Sketchbook</span></a>\n'
           '    <div class="nr"><button type="button" class="nr-b" aria-expanded="false"><small>Room 101</small><span>About me</span></button><div class="nr-d"><p class="nr-h"><em>Room 101</em></p><a class="nr-a" href="/about-me/">About me</a><a class="nr-a" href="/work-with-me/">Contact</a><a class="nr-a" href="/about-me/#am-desk">Have a chat</a></div></div>\n'
           '  </nav>')
    t, n = re.subn(r'<nav class="nv" aria-label="Main">.*?</nav>', lambda m: nav, t, count=1, flags=re.S)
    dr = ('<a class="dr-nr dr-l" href="/prints/"><small>Room 811</small>Projects</a>\n'
          '  <a class="dr-nr dr-l" href="{{about}}"><small>Room 511</small>Sketchbook</a>\n'
          '  <details class="dr-nr"><summary><i class="dr-ar" aria-hidden="true"></i><small>Room 101</small>About me</summary><div><a class="nr-a" href="/about-me/">About me</a><a class="nr-a" href="/work-with-me/">Contact</a><a class="nr-a" href="/about-me/#am-desk">Have a chat</a></div></details>\n')
    t, m = re.subn(r'<details class="dr-nr">.*?Director</summary>.*?</details>\n', lambda _: dr, t, count=1, flags=re.S)
    assert n == 1 and m == 1, "v3_layout: шапка layout-v2.html изменилась"
    return t.replace('<footer class="ft2">', '<footer class="ft2 ft3">', 1)


def build():
    about_chat()
    ver = site_version()
    rooms_data()
    wobbleland_data()
    titos_cases()
    layout_v2 = (SRC / "layout-v2.html").read_text()
    layout_v2_lab = (SRC / "layout-v2-lab.html").read_text()
    # Полли клюёт семечки, пока грузится страница — сразу после <body …> в обоих шаблонах
    loader = (SRC / "polly-loader.html").read_text()
    layout_v2, layout_v2_lab = (re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + "\n" + loader, t, count=1)
                                        for t in (layout_v2, layout_v2_lab))
    # номер версии сайта в подвале (видно всем; v2.js сверяет со свежим version.json)
    vspan = f'<span class="ver" data-ver="{ver["n"]}">v{ver["n"]} · {ver["t"]}</span><span><a href="/privacy/">Privacy</a></span>'
    layout_v2, layout_v2_lab = (t.replace('<span><a href="/privacy/">Privacy</a></span>', vspan) for t in (layout_v2, layout_v2_lab))
    search_index = {lang: [] for lang in LANGS}
    for path, title, file, desc in PAGES:
        body = (SRC / "pages" / file).read_text()
        while "{{gallery:" in body:
            start = body.index("{{gallery:")
            end = body.index("}}", start)
            body = body[:start] + gallery_html(body[start + 10:end]) + body[end + 2:]
        while "{{block:" in body:
            start = body.index("{{block:")
            end = body.index("}}", start)
            body = body[:start] + block_html(body[start + 8:end]) + body[end + 2:]

        body = body.replace("{{ebooks}}", ebooks_html() if "{{ebooks}}" in body else "")
        if "{{v2shelf}}" in body:
            body = body.replace("{{v2shelf}}", v2_shelf())
        if "{{v2books}}" in body:
            books, free = v2_books()
            body = body.replace("{{v2books}}", books).replace("{{v2free}}", free)
        full_title = title if not path else f"{title} · Pigeon Polly Art Lab"
        for lang, prefix in LANGS.items():
            canonical, hreflang, switch = lang_bits(path, lang)
            page_body = body.replace("{{projects}}", projects_html(lang)) if "{{projects}}" in body else body
            page_body = page_body.replace("{{cv}}", cv_html(lang)) if "{{cv}}" in page_body else page_body
            page_body = page_body.replace("{{sketchbook}}", sketchbook_html(lang)) if "{{sketchbook}}" in page_body else page_body
            # отдельный файл страницы для языка (длинные тексты): privacy.ru.html, privacy.lv.html
            alt = SRC / "pages" / f"{pathlib.Path(file).stem}.{lang}.html"
            if lang != "en" and alt.exists():
                page_body = alt.read_text()
            page_body = mark_editable(page_body, EDIT_KEY.get(path, path).replace("/", "-"))
            if path in V3:
                page = v2_page(v3_layout(layout_v2), full_title, desc, canonical, path in NOINDEX, page_body)
            elif path in V2:
                page = v2_page(layout_v2, full_title, desc, canonical, path in NOINDEX, page_body)
            else:
                page = v2_page(layout_v2_lab, full_title, desc, canonical, path in NOINDEX, section_tabs(path) + page_body).replace('<body class="inner v2s">', '<body class="inner v2s" data-p="%s">' % (path.replace("/", "-") or "home"), 1)  # Д, шаг 2: data-p — какая страница (игры не перекрашиваем)
            page = v2_urls(localize(page, lang))
            page = page.replace("{{hreflang}}", hreflang).replace("{{lang_dd}}", lang_dd(switch, lang)).replace("{{lang_switch}}", switch).replace("{{lang}}", lang)
            page = og_meta(bust(page), path, lang)
            dest = OUT / prefix / path / "index.html"
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(page)
            if path not in UNLISTED:
                search_index[lang].append(search_entry(page, lang, path))
        print("built", dest.relative_to(ROOT))
    # редизайн 2.0: шаблон блога на новой шапке — /blog/v2/ (worker/blog.js берёт его вместо /blog/, если стоит метка pp_v2: заход на /preview/ или ?v2=1; ?v2=0 — снять)
    blog_desc = next(d for pth, _, _, d in PAGES if pth == "blog")
    for lang, prefix in LANGS.items():
        canonical, hreflang, switch = lang_bits("blog", lang)
        page = v2_page(layout_v2, "Blog · Pigeon Polly Art Lab", blog_desc, canonical, False, (SRC / "pages" / "blog.html").read_text())
        page = v2_urls(localize(page, lang)).replace("{{hreflang}}", hreflang).replace("{{lang_dd}}", lang_dd(switch, lang)).replace("{{lang_switch}}", switch).replace("{{lang}}", lang)
        dest = OUT / prefix / "blog" / "v2" / "index.html"
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(og_meta(bust(page), "blog", lang))
    # книги Алины для стаи (витрина в книжном: обложки кликабельные, птички их читают)
    books = [b for sec in json.loads((CONTENT / "ebooks.json").read_text())["sections"] for b in sec["books"]]
    (OUT / "assets" / "books.json").write_text(json.dumps([{"title": b["title"], "url": b["url"], "cover": "/" + b["cover"]} for b in books if b.get("cover")], ensure_ascii=False))
    # темы скетчбука для кабинет-режима на /sketchbook/ (sketchbook.js: скрытые темы сервер из страницы вырезает, их названия — отсюда)
    (OUT / "assets" / "sketchbook.json").write_text(json.dumps([{"id": x["id"], "t": [x["title"].get(l) or x["title"]["en"] for l in ("en", "ru", "lv")],
        "n": [x["note"].get(l) or x["note"]["en"] for l in ("en", "ru", "lv")], "color": x.get("color", "#8A2638")}
        for x in json.loads((CONTENT / "sketchbook.json").read_text())["sections"] if not x.get("hidden")], ensure_ascii=False))
    # палитры из артов (страница «Палитры» и кнопка 🎨 в челлендже); данные — content/palettes.json (tools/palettes.py)
    pals = json.loads((CONTENT / "palettes.json").read_text())
    (OUT / "assets" / "palettes.json").write_text(json.dumps(pals, ensure_ascii=False, separators=(",", ":")))
    # база картинок для генератора пинов (кабинет → 📌 Пины, posts-admin.js): все галереи + фото Алины (photos/, photos2/)
    pin_base, pal_by_img = [], {p["img"]: p for p in pals}
    for g in ("bird", "snail", "sketchbook", "halloween", "detective", "anxiety", "challenge", "exhibitions", "publications"):
        f = CONTENT / "galleries" / f"{g}.json"
        if not f.exists(): continue
        for it in json.loads(f.read_text()):
            p = pal_by_img.get(it["full"])
            pin_base.append({"g": g, "src": "/" + it["full"], "th": "/" + it["thumb"], "t": (p["title"]["en"] if p else it.get("caption", "")),
                             "c": [[c["hex"], c["en"]] for c in p["colors"]] if p else None})
    for d in ("photos", "photos2"):
        for f in sorted((OUT / "images" / d).glob("*.jpg")) if (OUT / "images" / d).exists() else []:
            pin_base.append({"g": "photo", "src": f"/images/{d}/{f.name}", "th": f"/images/{d}/{f.name}", "t": f.stem.replace("_", " ")})
    (OUT / "assets" / "pin-base.json").write_text(json.dumps(pin_base, ensure_ascii=False, separators=(",", ":")))
    # названия цветов для «Палитры из своего фото» (palettes.js); список — tools/palette_names.py
    names = runpy.run_path(str(ROOT / "tools" / "palette_names.py"))["NAMES"]
    (OUT / "assets" / "palette-names.json").write_text(json.dumps([list(n) for n in names], ensure_ascii=False, separators=(",", ":")))
    # день ЭКСТРА в челлендже: очередь палитр картин, месяц N (октябрь 2026 = 0) берёт N-ю. Порядок — content/extra-order.json
    # (не меняется; новые картины из tools/palettes.py дописываются в конец). Сервер (/api/extra-palettes.js) вставляет в неё картины, добавленные с сайта.
    order = json.loads((CONTENT / "extra-order.json").read_text())
    by_key = {p["key"]: p for p in pals}
    keys = [k for k in order if k in by_key] + [p["key"] for p in pals if p["key"] not in order]
    extra = [{"k": k, "t": [by_key[k]["title"][l] for l in ("en", "ru", "lv")], "th": by_key[k]["thumb"],
              "c": [[c["hex"], c["en"], c["ru"], c["lv"]] for c in by_key[k]["colors"]]} for k in keys]
    extra_json = json.dumps(extra, ensure_ascii=False, separators=(",", ":"))
    (OUT / "assets" / "extra-palettes.json").write_text(extra_json)
    (OUT / "assets" / "extra-palettes.js").write_text("// генерирует build.py: запасной список, если /api/extra-palettes.js недоступен\nwindow.EXTRA_PALETTES=" + extra_json + ";\n")
    # каталог вещей для сервера («🎲 Сюрприз» выбирает случайную вещь категории) — из birds.js и room.js
    import subprocess
    subprocess.run(["node", str(ROOT / "tools" / "catalog.js"), str(ROOT)], check=True, stdout=subprocess.DEVNULL)
    subprocess.run(["node", str(ROOT / "tools" / "daycolors.js"), str(ROOT)], check=True, stdout=subprocess.DEVNULL)  # цвета темы дня → бейджи за цвета
    subprocess.run(["node", str(ROOT / "tools" / "challenge_items.js"), str(ROOT)], check=True, stdout=subprocess.DEVNULL)  # предметы + теги → подбор тем на сервере (worker/challenge-plan.js)
    # коллекции карточек из репозитория: site/assets/cards/<коллекция>.json → список для импорта на сервере (worker/cards.js, docs/cards.md)
    cards_dir = OUT / "assets" / "cards"
    cards_dir.mkdir(exist_ok=True)
    (cards_dir / "index.json").write_text(json.dumps(sorted(f.stem for f in cards_dir.glob("*.json") if f.stem != "index")) + "\n")
    # индекс для поиска по сайту (кнопка 🔍 в шапке; статьи блога ищутся отдельно на сервере)
    for lang, entries in search_index.items():
        (OUT / "assets" / f"search-{lang}.json").write_text(json.dumps(entries, ensure_ascii=False, separators=(",", ":")))
    # 404
    # страницы ошибок на 3 языках: /404.html, /ru/404.html… (Cloudflare берёт ближайший 404.html); 500 и 503 отдаёт worker (errorPage в worker/index.js)
    for code, title in (("404", "Page not found"), ("500", "Something broke"), ("503", "Short break"), ("pause", "Work in progress")):  # pause — ⏸ пауза сайта (worker/pause.js)
        for lang, prefix in LANGS.items():
            nf = v2_page(layout_v2_lab, title + " · Pigeon Polly Art Lab", "", SITE_URL + "/", True, (SRC / "pages" / f"{code}.html").read_text())
            nf = v2_urls(localize(nf, lang)).replace("{{hreflang}}", "").replace("{{lang_dd}}", "").replace("{{lang_switch}}", "").replace("{{lang}}", lang)
            d = OUT / prefix if prefix else OUT
            d.mkdir(parents=True, exist_ok=True)
            (d / f"{code}.html").write_text(bust(nf))
    # курс «Norsk A1 latviski» (norsk-lv-a1/, docs/norsk-lv-a1.md) → /norsk-lv/: собирается своим build.py, на сайте только Алине (worker), не в sitemap
    nlv = ROOT / "norsk-lv-a1" / "tools" / "build.py"
    if nlv.exists():
        nlv_out = OUT / "norsk-lv" / "index.html"
        nlv_out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run([sys.executable, str(nlv), str(nlv_out)], check=True, stdout=subprocess.DEVNULL)
        nlv_html = nlv_out.read_text(encoding="utf-8").replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">', 1)
        nlv_out.write_text(nlv_html, encoding="utf-8")
    # sitemap
    urls ="".join(f"<url><loc>{SITE_URL}/{(v + '/') if v else ''}{(p + '/') if p else ''}</loc></url>"
                   for p, *_ in PAGES if p not in UNLISTED for v in LANGS.values())
    (OUT / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')


if __name__ == "__main__":
    build()
