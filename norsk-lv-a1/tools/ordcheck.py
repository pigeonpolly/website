#!/usr/bin/env python3
"""Fakti pret Bokmålsordboka (ord.uib.no): 1) katrs norvēģu vārds kursā ir vārdnīcā (kādā formā); 2) lietvārda dzimte vārdu sarakstā sakrīt.
Kešs — tools/ord-cache.json (glabājas repozitorijā). Palaišana: python3 tools/ordcheck.py"""
import json, os, re, subprocess, sys, time, urllib.request, urllib.parse
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(R, 'tools', 'ord-cache.json')
c = json.load(open(CACHE)) if os.path.exists(CACHE) else {'w': {}, 'a': {}}
# vārdi, kas vārdnīcā nav, bet ir pareizi: īpašvārdi, izsauksmes
OK = set('nord-norge nils lars vipps kirkenes juris inga anna bergen trondheim stavanger tromsø kj tj sj skj sk gj hj hv ng nk rs rt rd rn rl ld nd lv ig lig karl pelle røst lofoten bodø oslo norge riga latvia mari ola kari bestemor bestefar mamma pappa hurtigruten nora lise jonas anna'.split())
def get(url):
    for k in range(4):
        try:
            with urllib.request.urlopen(url, timeout=25) as r: return json.load(r)
        except Exception as e:
            time.sleep(1 + k)
    raise SystemExit('nav sakara ar ord.uib.no: ' + url)
def look(w):
    if w not in c['w']:
        d = get('https://ord.uib.no/api/articles?' + urllib.parse.urlencode({'w': w, 'dict': 'bm', 'scope': 'ei'}))
        c['w'][w] = d['articles'].get('bm', [])
    return c['w'][w]
def art(i):
    i = str(i)
    if i not in c['a']:
        d = get(f'https://ord.uib.no/bm/article/{i}.json')
        c['a'][i] = [{'lemma': l['lemma'], 'p': [[p['tags'], [x['word_form'] for x in p['inflection']]] for p in l['paradigm_info']]} for l in d['lemmas']]
    return c['a'][i]
data = json.loads(subprocess.check_output(['node', os.path.join(R, 'tools', 'dump.js')]))
bad = 0
tokens = {}
for n, where, s in data['texts']:
    s = re.sub(r'\[[^\]]*\]', ' ', s)
    for t in re.findall(r"[A-Za-zÆØÅæøåéèêóòôü]+(?:-[A-Za-zæøå]+)?", s):
        tokens.setdefault(t.lower(), set()).add(f'{n}:{where}')
FAKE = set(x.lower() for x in data.get('fake', []))  # apzināti nepareizi varianti uzdevumos (L.fake)
for t in sorted(tokens):
    if re.fullmatch(r'(tjue|tretti|førti|femti|seksti|sytti|åtti|nitti)(en|ett|to|tre|fire|fem|seks|sju|syv|åtte|ni)', t): continue  # salikti skaitļa vārdi (21–99) — vienā vārdā, vārdnīcā nav
    if t in OK or t in FAKE or len(t) == 1 and t in 'iåe': continue
    if not look(t):
        bad += 1; print(f'✗ nav vārdnīcā: {t}  ({", ".join(sorted(tokens[t]))[:80]})')
G = {'en': 'Masc', 'ei': 'Fem', 'et': 'Neuter'}
for n, w in data['words']:
    m = re.match(r'^(en|ei|et) (\S+)$', w)
    if not m: continue
    a, lem = m.groups(); genders = set()
    for i in look(lem):
        for l in art(i):
            if l['lemma'] != lem: continue
            for tags, forms in l['p']:
                if 'NOUN' in tags: genders |= {g for g in ('Masc', 'Fem', 'Neuter') if g in tags}
    if G[a] not in genders:
        bad += 1; print(f'✗ dzimte: {w} (nodarbība {n}) — vārdnīcā {sorted(genders) or "nav lietvārda"}')
json.dump(c, open(CACHE, 'w'), ensure_ascii=False)
print('vārdi:', len(tokens), '· lietvārdi:', sum(1 for _, w in data['words'] if re.match(r'^(en|ei|et) ', w)), '· kļūdas:', bad)
sys.exit(1 if bad else 0)
