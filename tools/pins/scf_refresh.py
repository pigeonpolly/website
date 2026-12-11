# Обновить в Notion уже созданные пины после переделки: свойства из json и картинку (с ?v=метка, чтобы не взялся старый кэш).
# python3 tools/pins/scf_refresh.py tools/pins/scfXXXX.json v2 377 381 …
import json,sys,time,urllib.request
DB='42434395-245b-80b5-a463-ddffe8273e38';H={"Notion-Version":"2022-06-28","Authorization":"Bearer proxy-injected","Content-Type":"application/json"}
def req(u,b=None,m='POST'):
    for t in range(5):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,data=json.dumps(b).encode() if b is not None else None,headers=H,method=m),timeout=40).read())
        except urllib.error.HTTPError as e:
            if e.code==429 or e.code>=500: time.sleep(2*(t+1)); continue
            raise RuntimeError(e.read()[:300])
cards={c['n']:c for c in json.load(open(sys.argv[1]))};ver=sys.argv[2];want=set(map(int,sys.argv[3:]))
tx=lambda s:{"rich_text":[{"text":{"content":s[:2000]}}]}
for n in sorted(want):
    c=cards[n]
    r=req(f"https://api.notion.com/v1/databases/{DB}/query",{"filter":{"property":"Номер пина и его содержимое","title":{"starts_with":f"{n}. "}}})
    pid=r['results'][0]['id']
    req(f"https://api.notion.com/v1/pages/{pid}",{"properties":{"Номер пина и его содержимое":{"title":[{"text":{"content":f"{n}. {c['ru']}"}}]},
      "Тип":{"select":{"name":c['type']}},"Сезон":{"select":{"name":c['season']}},"Праздник":{"select":{"name":c['hol']}},
      "Pin Title":tx(c['title']),"Pin Description":tx(c['desc']),"Pin Alt Text":tx(c['alt']),"Pin Link (куда ведет)":{"url":c['link']},"Pin Board":{"select":{"name":c['board']}}}},'PATCH')
    for b in req(f"https://api.notion.com/v1/blocks/{pid}/children",None,'GET')['results']: req(f"https://api.notion.com/v1/blocks/{b['id']}",None,'DELETE')
    img=f"https://www.pigeonpolly.com/images/social/{c['file']}?{ver}"
    req(f"https://api.notion.com/v1/blocks/{pid}/children",{"children":[{"object":"block","type":"image","image":{"type":"external","external":{"url":img}}},
      {"object":"block","type":"paragraph","paragraph":{"rich_text":[{"text":{"content":f"№{n}"},"annotations":{"bold":True}},{"text":{"content":f" · {c['title']}"}}]}}]},'PATCH')
    print('ok',n); time.sleep(.3)
