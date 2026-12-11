# Создать страницы пинов в Notion «ENG Pinterest» через API (ключ подставляет прокси). python3 tools/pins/scf_create.py tools/pins/scfXXXX.json [№от №до]
# Тело: картинка + «**№N** · Title»; галочка «Pinterest выставлено» = нет. Уже существующие номера пропускает.
import json,sys,time,urllib.request
DB='42434395-245b-80b5-a463-ddffe8273e38'
H={"Notion-Version":"2022-06-28","Authorization":"Bearer proxy-injected","Content-Type":"application/json"}
def req(url,body=None,method='POST'):
    for t in range(5):
        try:
            r=urllib.request.Request(url,data=json.dumps(body).encode() if body is not None else None,headers=H,method=method)
            return json.loads(urllib.request.urlopen(r,timeout=40).read())
        except urllib.error.HTTPError as e:
            if e.code==429 or e.code>=500: time.sleep(2*(t+1)); continue
            raise RuntimeError(e.read()[:300])
    raise RuntimeError('retries')
cards=json.load(open(sys.argv[1])); lo,hi=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,10**9)
have=set(); cur=None
while True:
    b={"page_size":100}; 
    if cur: b["start_cursor"]=cur
    r=req(f"https://api.notion.com/v1/databases/{DB}/query",b)
    for p in r['results']:
        t=''.join(x['plain_text'] for x in p['properties']['Номер пина и его содержимое']['title'])
        if t.split('.')[0].isdigit(): have.add(int(t.split('.')[0]))
    if not r.get('has_more'): break
    cur=r['next_cursor']
tx=lambda s:{"rich_text":[{"text":{"content":s[:2000]}}]}
ok=0
for c in cards:
    n=c['n']
    if n<lo or n>hi or n in have: continue
    img=f"https://www.pigeonpolly.com/images/social/{c['file']}"
    body={"parent":{"database_id":DB},"properties":{
        "Номер пина и его содержимое":{"title":[{"text":{"content":f"{n}. {c['ru']}"}}]},
        "Тип":{"select":{"name":c['type']}},"Сезон":{"select":{"name":c['season']}},"Праздник":{"select":{"name":c['hol']}},
        "Pin Title":tx(c['title']),"Pin Description":tx(c['desc']),"Pin Alt Text":tx(c['alt']),"Pin Link (куда ведет)":{"url":c['link']},
        "Pin Board":{"select":{"name":c['board']}},"Pinterest выставлено":{"checkbox":False},"📅 Конкретная дата":{"checkbox":False}},
      "children":[{"object":"block","type":"image","image":{"type":"external","external":{"url":img}}},
        {"object":"block","type":"paragraph","paragraph":{"rich_text":[{"text":{"content":f"№{n}"},"annotations":{"bold":True}},{"text":{"content":f" · {c['title']}"}}]}}]}
    req("https://api.notion.com/v1/pages",body); ok+=1; time.sleep(0.34)
print('created',ok,'already',len([c for c in cards if c['n'] in have]))
