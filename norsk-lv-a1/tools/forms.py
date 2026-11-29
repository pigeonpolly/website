#!/usr/bin/env python3
"""Formas no Bokmålsordboka: python3 tools/forms.py hus bok mann …  (kešs — tools/ord-cache.json, kopīgs ar ordcheck)."""
import json, os, sys, time, urllib.request, urllib.parse
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(R, 'tools', 'ord-cache.json')
c = json.load(open(CACHE)) if os.path.exists(CACHE) else {'w': {}, 'a': {}}
def get(u):
    for k in range(4):
        try:
            with urllib.request.urlopen(u, timeout=25) as r: return json.load(r)
        except Exception: time.sleep(1 + k)
    raise SystemExit('nav sakara: ' + u)
for w in sys.argv[1:]:
    ids = get('https://ord.uib.no/api/articles?' + urllib.parse.urlencode({'w': w, 'dict': 'bm', 'scope': 'e'}))['articles'].get('bm', [])
    out = []
    for i in ids:
        if str(i) not in c['a']:
            d = get(f'https://ord.uib.no/bm/article/{i}.json')
            c['a'][str(i)] = [{'lemma': l['lemma'], 'p': [[p['tags'], [x['word_form'] for x in p['inflection']]] for p in l['paradigm_info']]} for l in d['lemmas']]
        for l in c['a'][str(i)]:
            if l['lemma'] != w: continue
            for tags, forms in l['p']:
                out.append(f"{'/'.join(tags)}: {', '.join(f for f in forms if f)}")
    print(w, '→', ' | '.join(dict.fromkeys(out)) or '—')
json.dump(c, open(CACHE, 'w'), ensure_ascii=False)
