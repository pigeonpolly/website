# Очередь «пина дня» для Telegram-бота: невыложенные пины из Notion «🐸 ENG Media…» → site/assets/tg-pins/index.json и <сотня>.json.
# python3 tools/pins/tg_queue.py — после каждой новой пачки пинов (ключ Notion подставляет прокси). Берёт только пины, картинка которых есть в site/images/ (№ — social/card-NNNN.jpg, P№ — pins/pin-NNNN.jpg).
import json, os, re, time, urllib.request, urllib.error
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); OUT = R + '/site/assets/tg-pins'
DB = '42434395-245b-80b5-a463-ddffe8273e38'
H = {"Notion-Version": "2022-06-28", "Authorization": "Bearer proxy-injected", "Content-Type": "application/json"}
def req(cur):
    b = {"page_size": 100, "filter": {"property": "Pinterest выставлено", "checkbox": {"equals": False}}}
    if cur: b["start_cursor"] = cur
    for t in range(5):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(f"https://api.notion.com/v1/databases/{DB}/query", data=json.dumps(b).encode(), headers=H, method='POST'), timeout=60).read())
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500: time.sleep(2 * (t + 1)); continue
            raise RuntimeError(e.read()[:300])
    raise RuntimeError('Notion не отвечает')
tx = lambda p, k: ''.join(x['plain_text'] for x in p[k].get('rich_text') or p[k].get('title') or []).strip()
sel = lambda p, k: (p[k].get('select') or {}).get('name') or ''
idx, det, skip, cur = [], {}, {'нет номера': 0, 'нет картинки': 0, 'нет ссылки или текста': 0, 'повтор номера': 0}, None
seen = set()
while True:
    r = req(cur)
    for pg in r['results']:
        p = pg['properties']; m = re.match(r'\s*(?:№\s*|(P))?(\d+)\s*\.', tx(p, 'Номер пина и его содержимое'))
        if not m: skip['нет номера'] += 1; continue
        n = int(m[2]); f = f'pins/pin-{n:04d}.jpg' if m[1] else f'social/card-{n:04d}.jpg'; key = (m[1] or '') + str(n); shard = (m[1] or '').lower() + str(n // 100); link = p['Pin Link (куда ведет)'].get('url')
        if key in seen: skip['повтор номера'] += 1; continue
        if not os.path.exists(f'{R}/site/images/{f}'): skip['нет картинки'] += 1; continue
        if not link or not tx(p, 'Pin Title'): skip['нет ссылки или текста'] += 1; continue
        seen.add(key); d = (p['Дата'].get('date') or {}).get('start') or ''
        idx.append([key, sel(p, 'Сезон'), sel(p, 'Праздник'), (d[:10] or '?') if p['📅 Конкретная дата']['checkbox'] else ''])
        det.setdefault(shard, {})[key] = {'f': f, 't': tx(p, 'Pin Title'), 'd': tx(p, 'Pin Description'), 'a': tx(p, 'Pin Alt Text'), 'l': link, 'b': sel(p, 'Pin Board')}
    if not r.get('has_more'): break
    cur = r['next_cursor']
idx.sort(key=lambda x: (x[0][0] == 'P', -int(x[0].lstrip('P')))); os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith('.json'): os.remove(f'{OUT}/{f}')
json.dump(idx, open(f'{OUT}/index.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
for k, v in det.items(): json.dump(v, open(f'{OUT}/{k}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('в очереди', len(idx), '· пропущено', skip)
