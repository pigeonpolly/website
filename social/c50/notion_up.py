# загружает карусели в Notion «Instagram»: свойства, слайды (файлы + картинки по порядку), текст поста
import os,sys,json,time,requests
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from spec import C; from captions import caption
DB='43834395245b8095b28afcfb4b8b83bc'; API='https://api.notion.com/v1/'
H={'Authorization':'Bearer x','Notion-Version':'2022-06-28'}
os.environ.setdefault('REQUESTS_CA_BUNDLE','/root/.ccr/ca-bundle.crt')
def call(m,u,**k):
    for a in range(5):
        r=requests.request(m,API+u,headers={**H,**({'Content-Type':'application/json'} if 'json' in k else {})},timeout=120,**k)
        if r.status_code in (429,500,502,503,504): time.sleep(2+a*3); continue
        if r.status_code>=300: raise SystemExit(f'{u} {r.status_code} {r.text[:400]}')
        return r.json()
def upload(path):
    u=call('POST','file_uploads',json={'filename':os.path.basename(path),'content_type':'image/jpeg'})
    with open(path,'rb') as f: call('POST',f"file_uploads/{u['id']}/send",files={'file':(os.path.basename(path),f,'image/jpeg')})
    return u['id']
def schema():
    call('PATCH',f'databases/{DB}',json={'properties':{
        '№':{'number':{}},'Опубликовано':{'checkbox':{}},'Слайды':{'files':{}},
        'Текст поста':{'rich_text':{}},'Ссылка':{'url':{}},'Слайдов':{'number':{}}}})
def rt(s): return [{'type':'text','text':{'content':s[i:i+1900]}} for i in range(0,len(s),1900)]
def page(i,c):
    d=f"{i:02d}-{c['slug']}/"; n=len(c['s']); cap=caption(c)
    fname=lambda j:f"{i:02d}-{c['slug']}-{j}.jpg"
    files=[]; blocks=[]
    for j in range(1,n+1):
        p=d+f'slide-{j}.jpg'; tmp=f'/tmp/claude-0/s/840089671646/scratchpad/{fname(j)}'
        os.system(f'cp {p} {tmp}')
        files.append({'name':fname(j),'type':'file_upload','file_upload':{'id':upload(tmp)}})
        blocks.append({'type':'image','image':{'type':'file_upload','file_upload':{'id':upload(tmp)}}})
    head=[{'type':'callout','callout':{'icon':{'emoji':'📌'},'rich_text':rt(f'{n} слайдов по порядку ниже. Текст поста — в блоке кода (кнопка «Copy»). Опубликовала — поставь галочку «Опубликовано».')}},
          {'type':'heading_3','heading_3':{'rich_text':rt('Текст поста')}},
          {'type':'code','code':{'language':'plain text','rich_text':rt(cap)}},
          {'type':'heading_3','heading_3':{'rich_text':rt('Слайды')}}]
    props={'Name':{'title':rt(f"{i:02d} · {c['ru']}")},'№':{'number':i},'Опубликовано':{'checkbox':False},
           'Слайды':{'files':files},'Текст поста':{'rich_text':rt(cap)},'Ссылка':{'url':'https://www.'+c['link']},'Слайдов':{'number':n}}
    r=call('POST','pages',json={'parent':{'database_id':DB},'properties':props,'children':head+blocks})
    return r['url']
if __name__=='__main__':
    a,b=int(sys.argv[1]),int(sys.argv[2])
    if a==1 and '--schema' in sys.argv: schema()
    for i,c in enumerate(C,1):
        if a<=i<=b: print(i,page(i,c),flush=True)
