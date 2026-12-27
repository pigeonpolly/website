#!/usr/bin/env python3
"""Проверка a1|a2|b1/*.txt по Bokmålsordboka (ord.uib.no): каждое слово верных фраз есть в словаре, артикль верный. Пишет forms.json: форма → леммы (для подсказок по нажатию).
  python3 norsk-post/tools/ord.py   (кэш общий с norsk-lv-a1)"""
import json, os, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CACHE = os.path.join(os.path.dirname(P), 'norsk-lv-a1/tools/ord-cache.json'); c = json.load(open(CACHE))
def get(u):
    for k in range(4):
        try:
            with urllib.request.urlopen(u, timeout=20) as r: return json.load(r)
        except Exception: time.sleep(1 + k)
    raise SystemExit('нет связи: ' + u)
def look(w):
    if w not in c['w']: c['w'][w] = get('https://ord.uib.no/api/articles?' + urllib.parse.urlencode({'w': w, 'dict': 'bm', 'scope': 'ei'}))['articles'].get('bm', [])
def art(i):
    i = str(i)
    if i not in c['a']: c['a'][i] = [{'lemma': l['lemma'], 'p': [[p['tags'], [x['word_form'] for x in p['inflection']]] for p in l['paradigm_info']]} for l in get(f'https://ord.uib.no/bm/article/{i}.json')['lemmas']]
NAMES = set('polly kari elg sau nisse troll pelle måke olav olavs kari karis nisses bølge anna riga bergen oslo bodø tromsø lofoten latvia norge astrid brasil italia japan strandgata trondheim ilze amira berit halvard ingrid ingrids solveig spania stilledalen rasskaret tor per eidsvoll sverige island skrik skriiik tv xn'.split())
OK = set('måkespråk nissestørrelse butikktroll handlelista fiskesuppe fisketorget postkontoret gulrøtter favorittmat baklengs tur-retur regnjakke matpakke hjemmefra kr ses prøverom prøverommet telefonnummeret sekstifem allemannsretten andres bokanbefaling brubyggeronkel dagers drømmehuset elgspråk etromsleilighet favorittforfatter fellesmåltid fjellhus fjellknaus fjellpostrutesekk fjellredningen fjellruta fjellsko fjellskoen forlengst gjenbruksstasjon grøtabonnementet hovedbordet husnøkkel husnøkkelen hverandres hytteregler kaffekrus kaffetak kulturhjørnet lesekurs meters mindfulness myrgress nisseloft norges notatbok planleggingsmøtet pollys postkassefarge postruta postuniform redningsmann reisedagbok vindusbrett vindusbrettet års adgangskode bakeplate bergens bestemors bursdagskort dagens favorittfaget fjordutsikt fløybanen forfallsdato forfallsdatoen fots frimerkelim frimerkeutstillingen fødselsdato innflyttingsfest karakterutskrift matspalten morgenblad natteskiftet nattsorterer nissebutikken parkeringsutsikt postsekk sparetips stillevogn stillevogna tegnekurs tide k-j tan-te æ-r bæææ nippon rema'.split())
toks, nouns, last = {}, [], ''
for f in [d + '/' + x for d in ('a1', 'a2', 'b1') for x in '1234' if os.path.exists(f'{P}/{d}/{x}.txt')]:
    for n, l in enumerate(open(f'{P}/{f}.txt', encoding='utf-8'), 1):
        l = l.strip()
        if not l: continue
        k = l.split(' ')[0]; body = l[len(k):]
        if k == '#': continue
        if k == '@': body = body.split('|')[0]
        elif k == '+' or k == 'o': body = body.split('|')[0 if k == '+' else 1]
        elif k == 'R': body = ' ; '.join(x.split('=')[0] for x in body.split('|')[2].split(';'))
        elif k == 'q': continue
        elif k == 't': body = body.split('|', 1)[1]
        elif k == 'w':
            for x in body.split(';'):
                m = re.match(r'^\s*(en|ei|et) ([a-zæøå]+) =', x)
                if m: nouns.append((m[1], m[2], f'{f}:{n}'))
            body = ' '.join(x.split('=')[0] for x in body.split(';'))
        elif k in ('s', 's!', 'c'):
            alt = re.findall(r'~ ([^#]*)', body); body = re.sub(r'\[([^|\]]*)\|[^\]]*\]', r'\1', body); body = body.split(' = ')[0] + ' ' + ' '.join(alt)
        for t in re.findall(r"[a-zæøåéèêóòô]+(?:-[a-zæøå]+)?", body.lower()): toks.setdefault(t, f'{f}:{n}')
num = r'(tjue|tretti|førti|femti|seksti|sytti|åtti|nitti)(en|ett|to|tre|fire|fem|seks|sju|åtte|ni)'
skip = lambda t: t in NAMES or t in OK or re.fullmatch(num, t) or t in ('i', 'å', 'e')
with ThreadPoolExecutor(12) as ex:
    list(ex.map(look, [t for t in toks if not skip(t)] + [x[1] for x in nouns])); list(ex.map(art, {i for t in toks if not skip(t) for i in c['w'][t]} | {i for x in nouns for i in c['w'][x[1]]}))
bad = 0; forms = {}
for t, w in sorted(toks.items()):
    if skip(t): continue
    if not c['w'][t]: bad += 1; print('нет в словаре:', t, w); continue
    ls = []
    for i in c['w'][t]:
        for l in c['a'][str(i)]:
            if l['lemma'].lower() == t or any(t in [x.lower() for x in f if x] for _, f in l['p']): ls.append(l['lemma'].lower())
    forms[t] = list(dict.fromkeys(ls)) or [t]
G = {'en': 'Masc', 'ei': 'Fem', 'et': 'Neuter'}
for a, n, w in nouns:
    g = {x for i in c['w'][n] for l in c['a'][str(i)] if l['lemma'] == n for tags, _ in l['p'] if 'NOUN' in tags for x in G.values() if x in tags}
    if G[a] not in g: bad += 1; print('артикль:', a, n, w, sorted(g))
json.dump(c, open(CACHE, 'w'), ensure_ascii=False); json.dump(forms, open(P + '/forms.json', 'w'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
print('слов', len(toks), 'существительных', len(nouns), 'замечаний', bad)
