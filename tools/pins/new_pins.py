"""Пины в новую базу Notion «New Pinterest» (ключ подставляет прокси). python3 tools/pins/new_pins.py tools/pins/<файл>.json
Строка: [картинка в site/images/, содержимое RU, Pin Title, Pin Description, Pin Alt Text, сезон]; доска и ссылка — в шапке файла (ссылку можно дать 7-м столбцом строки). Повторы (по содержимому) пропускает."""
import json, sys, time, urllib.request
DB = '44134395245b80ff9689c68897b24706'
H = {"Notion-Version": "2022-06-28", "Authorization": "Bearer proxy-injected", "Content-Type": "application/json"}
def rq(u, b): return json.loads(urllib.request.urlopen(urllib.request.Request('https://api.notion.com/v1/' + u, data=json.dumps(b).encode(), headers=H), timeout=40).read())
d = json.load(open(sys.argv[1])); have = set(); cur = None
while True:
    r = rq(f'databases/{DB}/query', {"page_size": 100, **({"start_cursor": cur} if cur else {})})
    have |= {''.join(x['plain_text'] for x in p['properties']['Содержимое пина']['title']) for p in r['results']}
    cur = r.get('next_cursor')
    if not cur: break
tx = lambda s: {"rich_text": [{"text": {"content": s}}]}
for row in d['pins']:
    f, ru, t, desc, alt, sea = row[:6]; link = row[6] if len(row) > 6 else d['link']  # 7-й столбец — своя ссылка пина
    assert len(t) <= 100 and len(desc) <= 500 and len(alt) <= 500, ru
    if ru in have: print('уже есть:', ru); continue
    p = rq('pages', {"parent": {"database_id": DB}, "properties": {
        "Содержимое пина": {"title": [{"text": {"content": ru}}]}, "Pin Title": tx(t), "Pin Description": tx(desc), "Pin Alt Text": tx(alt),
        "Pin Link": {"url": link}, "Pin Board": {"select": {"name": d['board']}}, "Сезон": {"select": {"name": sea}}, "Выставлен": {"checkbox": False}},
        "children": [{"object": "block", "type": "image", "image": {"type": "external", "external": {"url": 'https://www.pigeonpolly.com/images/' + f}}}]})
    print(p['properties']['ID']['unique_id']['number'], ru); time.sleep(.34)
