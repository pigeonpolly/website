#!/usr/bin/env python3
"""Склад постов «Путь Полли» ↔ Notion «Склад Полли» (через api.notion.com; ключ подставляет прокси среды).

  python3 tools/path_sklad.py push ФАЙЛ.json   — завести строки из файла (пропускает коды, которые уже есть)
  python3 tools/path_sklad.py pull ФАЙЛ.json   — выгрузить склад для вики: path_page.py … --sklad ФАЙЛ.json

Строка склада: id (код S01/C01/…), title, line (Выживание/Запас), week, date, kind, fmt, season, nets,
imgs (пути от site/images/), caption, how, drive, pin. Тексты — английские посты, в репозиторий не кладём:
файлы держать вне git (scratchpad), в вики они попадают только внутри шифра.
"""
import json, os, sys, time, urllib.request, urllib.error

DB = '43d34395-245b-8135-b591-fb727d54e27d'
API = 'https://api.notion.com/v1/'
SITE = 'https://www.pigeonpolly.com/images/'
ICON = {'Пост': '🖼️', 'Карусель': '🎠', 'Письмо': '✉️', 'Reel': '🎬', 'Скетч': '✏️', 'Селфи': '🤳', 'Пин': '📌'}
DRIVE_NAME = {'селфи': 'мои селфи', 'за кадром': 'рисунки и за кадром', 'разное': 'разное'}


def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Notion-Version': '2022-06-28', 'Content-Type': 'application/json',
                                          'Authorization': 'Bearer proxy'})  # настоящий ключ ставит прокси
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < 4:
                time.sleep(2 + attempt * 3); continue
            raise SystemExit(f'{method} {path}: {e.code} {e.read().decode()[:400]}')


def rt(text):  # rich text, куски по 2000 знаков
    return [{'type': 'text', 'text': {'content': text[i:i + 2000]}} for i in range(0, len(text), 2000)] or []


def plain(prop):
    return ''.join(x.get('plain_text', '') for x in prop.get('rich_text', prop.get('title', [])))


def blocks(it):
    b = []
    if it.get('how'):
        b.append({'type': 'callout', 'callout': {'rich_text': rt(it['how']), 'icon': {'emoji': '💡'}, 'color': 'yellow_background'}})
    for p in it['imgs']:
        b.append({'type': 'image', 'image': {'type': 'external', 'external': {'url': SITE + p}}})
    if it.get('drive'):
        b.append({'type': 'paragraph', 'paragraph': {'rich_text': [
            {'type': 'text', 'text': {'content': 'Фото с Google Drive: папка «' + DRIVE_NAME.get(it['drive'], it['drive']) + '»', 'link': {'url': it['drive_url']}}}]}})
    if it.get('pin'):
        b.append({'type': 'paragraph', 'paragraph': {'rich_text': [
            {'type': 'text', 'text': {'content': 'Карточка пина в базе ♥️ ENG Pinterest', 'link': {'url': it['pin']}}}]}})
    if it['kind'] != 'Пин':
        b.append({'type': 'heading_3', 'heading_3': {'rich_text': rt('Письмо — скопировать' if it['kind'] == 'Письмо' else 'Подпись — скопировать')}})
        b.append({'type': 'code', 'code': {'language': 'plain text', 'rich_text': rt(it['caption'])}})
    return b


def props(it):
    p = {
        'Пост': {'title': rt(it['title'])},
        'Код': {'rich_text': rt(it['id'])},
        'Линия': {'select': {'name': it['line']}},
        'Вид': {'select': {'name': it['kind']}},
        'Формат': {'select': {'name': it['fmt']}},
        'Сезон': {'select': {'name': it['season']}},
        'Сеть': {'multi_select': [{'name': n} for n in it['nets']]},
        'Статус': {'select': {'name': 'взять'}},
        'Подпись': {'rich_text': rt(it['caption'])},
        'Как выложить': {'rich_text': rt(it.get('how', ''))},
        'Картинки': {'files': [{'name': os.path.basename(x)[:100], 'type': 'external', 'external': {'url': SITE + x}} for x in it['imgs']]},
    }
    if it.get('week'):
        p['Неделя'] = {'number': it['week']}
        p['Дата'] = {'date': {'start': it['date']}}
    if it.get('drive_url'): p['Фото с Drive'] = {'url': it['drive_url']}
    if it.get('pin'): p['Пин в базе'] = {'url': it['pin']}
    return p


def rows():
    out, cur = [], None
    while True:
        body = {'page_size': 100}
        if cur: body['start_cursor'] = cur
        r = call('POST', f'databases/{DB}/query', body)
        out += r['results']
        if not r.get('has_more'): return out
        cur = r['next_cursor']


def push(fn):
    items = json.load(open(fn))
    have = {plain(r['properties']['Код']) for r in rows()}
    n = 0
    for it in items:
        if it['id'] in have: continue
        body = {'parent': {'database_id': DB}, 'icon': {'type': 'emoji', 'emoji': ICON[it['kind']]},
                'properties': props(it), 'children': blocks(it)}
        if it['imgs']:
            body['cover'] = {'type': 'external', 'external': {'url': SITE + it['imgs'][0]}}
        call('POST', 'pages', body)
        n += 1
        print('+', it['id'], it['title'])
    print(f'заведено {n}, уже было {len(have)}')


def pull(fn):
    out = []
    for r in rows():
        P = r['properties']
        sel = lambda k: (P[k].get('select') or {}).get('name', '')
        imgs = [f['external']['url'].replace(SITE, '') for f in P['Картинки']['files'] if f.get('type') == 'external']
        out.append({'id': plain(P['Код']), 'title': plain(P['Пост']), 'line': sel('Линия'), 'kind': sel('Вид'),
                    'fmt': sel('Формат'), 'season': sel('Сезон'), 'status': sel('Статус'),
                    'nets': [x['name'] for x in P['Сеть']['multi_select']], 'week': P['Неделя'].get('number'),
                    'date': (P['Дата'].get('date') or {}).get('start'), 'caption': plain(P['Подпись']),
                    'how': plain(P['Как выложить']), 'imgs': imgs, 'drive': P['Фото с Drive'].get('url'),
                    'pin': P['Пин в базе'].get('url'), 'url': r['url']})
    out.sort(key=lambda x: x['id'])
    json.dump(out, open(fn, 'w'), ensure_ascii=False, indent=1)
    print(f'выгружено {len(out)} строк → {fn}')


if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('push', 'pull'):
        raise SystemExit(__doc__)
    (push if sys.argv[1] == 'push' else pull)(sys.argv[2])
