# Пины №602–681 (Полли 2027 и козы): сначала arts27_crops.py и arts27_pal.py, потом
#   python tools/pins/arts27.py <временная папка> [номера]  → site/images/social/card-NNNN.jpg, tools/pins/arts27.json, sheet-*.jpg
import sys,json,pathlib,subprocess,re
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image
sys.path.insert(0,str(pathlib.Path(__file__).parent));from arts27_data import S
T=pathlib.Path(sys.argv[1]);R=pathlib.Path(__file__).resolve().parents[2];O=R/'site/images/social';H=T/'html';H.mkdir(exist_ok=True)
X=T/'crops';I=(R/'site/images').as_uri();F=(R/'site/assets/fonts').as_uri();PAL=json.load(open(T/'pal.json'))
if not (X/'t-13.jpg').exists() or not (X/'c-winter2.jpg').exists():
    J=lambda s,d,b=None:(lambda im:(im.crop(b) if b else im).convert('RGB').save(X/f'{d}.jpg',quality=94))(Image.open(R/'site/images'/s))
    for i in(1,3,5):J(f'polly-2027/step-{i}.jpg',f's-{i}')
    for i in('01','02','05','11','13'):J(f'calendar-2027/{i}.jpg',f't-{i}')
    J('calendar-2027/08.jpg','t-08w',(0,150,1125,1010))
    for a,b in(('bath','2024-pigeon-polly-bath-relax'),('summer','2022-pigeon-polly-summer-lover'),('train','2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes')):J(f'bird/{b}.jpg',f'b-{a}')
    w=Image.open(X/'c-whole.jpg');k=w.width/1193;w.crop([round(v*k) for v in(130,745,960,1310)]).save(X/'c-winter2.jpg',quality=94)
# фон, текст, акцент, приглушённый, плитка, лого
TH=dict(night=('#231E3A','#FBF7F0','#F6C65B','#BDB4D6','#342D52','winter'),plum=('#4B1838','#FFF6F0','#FFC2A1','#E0BFCF','#642A4E','winter'),brown=('#33241F','#FBF3E8','#F2A74B','#CDB8A8','#493630','winter'),teal=('#17393F','#F6F7F0','#FFD27A','#AECBCB','#24505A','winter'),
cream=('#F5EFE4','#2A2238','#A8341F','#75685E','#E9DFCE','autumn'),gold=('#F4C15B','#2A2140','#8A1548','#66501F','#F9D486','purple'),rust=('#A33E1F','#FFF6EA','#FFD88A','#FFD9C4','#B95433','winter'),sage=('#DDE3CC','#27301F','#96371C','#5C6650','#CCD5B5','spring'),sky=('#DCE6EC','#20293C','#8E3222','#56657A','#C9D7E0','winter'))
def css(t):
    b,f,e,m,p,_=TH[t]
    return f'''@font-face{{font-family:Fr;src:url({F}/fraunces.woff2);font-weight:100 900}}@font-face{{font-family:Fr;font-style:italic;src:url({F}/fraunces-italic.woff2);font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}:root{{--f:1}}body{{width:1000px;height:1500px;overflow:hidden;background:{b};color:{f};font-family:"Segoe UI",sans-serif;position:relative;--e:{e};--m:{m};--p:{p};--b:{b}}}
img{{display:block}}#m{{position:absolute;left:0;top:0;width:1000px;height:1392px;display:flex;flex-direction:column;overflow:hidden}}.top{{width:1000px;flex:none}}
.x{{padding:34px 60px 0;flex:1;display:flex;flex-direction:column;min-height:0}}.k{{font-weight:700;font-size:23px;letter-spacing:.14em;text-transform:uppercase;color:var(--e);margin-bottom:10px;flex:none}}
h1{{font-family:Fr,serif;font-weight:420;font-size:calc(74px*var(--h,1));line-height:1.05;letter-spacing:-.015em;flex:none}}h1 em{{font-style:italic;font-weight:320;color:var(--e)}}
.l{{flex:1;display:grid;grid-auto-rows:minmax(0,1fr);column-gap:36px;margin-top:20px;min-height:0;list-style:none;padding:0}}.l li{{display:flex;align-items:center;gap:18px;border-top:2px solid var(--p);font-size:calc(31px*var(--f));line-height:1.18;font-weight:500}}.l li i{{flex:none;width:44px;font:italic 400 calc(34px*var(--f)) Fr;color:var(--e);text-align:right}}
.st li b{{flex:none;width:235px;font:italic 400 calc(40px*var(--f))/1.05 Fr;color:var(--e)}}.sw{{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px;min-height:0}}.sw div{{border-radius:12px;padding:16px 20px;display:flex;flex-direction:column;justify-content:flex-end;font-size:27px;line-height:1.2;font-weight:600}}.sw b{{font-size:30px;font-weight:700}}
.f{{position:absolute;right:40px;bottom:22px;display:flex;align-items:center;gap:14px;font-weight:600;font-size:22px;color:var(--m)}}.f img{{width:78px;border-radius:50%}}.no{{position:absolute;left:40px;bottom:32px;font-weight:600;font-size:19px;color:var(--m);opacity:.45}}
.g{{flex:1;display:grid;gap:16px;margin-top:24px;min-height:0}}.g div{{display:flex;flex-direction:column;min-height:0}}.g .im{{flex:1;min-height:0;border-radius:12px;background-size:cover;background-position:center}}.g span{{flex:none;font-size:calc(28px*var(--f));line-height:1.2;padding:10px 2px 4px;font-weight:600}}
.sub{{font-size:37px;line-height:1.35;margin-top:22px;color:var(--m);font-weight:500}}'''
FIT='''<script>document.fonts.ready.then(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));const m=document.getElementById('m'),r=document.documentElement.style,
bad=()=>m.scrollHeight>m.clientHeight+1||[...m.querySelectorAll('li,.sw div,.x,.g,.l,.rt')].some(e=>e.scrollHeight>e.clientHeight+(e.className=='x'?14:5)||e.scrollWidth>e.clientWidth+3)||[...m.querySelectorAll('h1')].some(e=>e.scrollWidth>e.clientWidth+3||e.offsetHeight>2.3*1.05*parseFloat(getComputedStyle(e).fontSize)*(m.dataset.n||1));
let f=1.3,h=+(m.dataset.h||1.15);r.setProperty('--f',f);r.setProperty('--h',h);while(bad()&&(f>.74||h>.72)){if(f>.74)f-=.03;if(h>.72&&(f<1||h>1))h-=.03;r.setProperty('--f',f);r.setProperty('--h',h)}
if(bad())document.body.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;border:24px solid red"></div>')})</script>'''
u=lambda c:(X/f'{c}.jpg').as_uri()
def asp(c):
    w,h=Image.open(X/f'{c}.jpg').size;return w/h
def top(c,mx=640):
    # целиком на всю ширину; если вырезка высокая — окно пониже, середина вырезки остаётся
    h=min(1000/asp(c),mx);return f'<img class="top" src="{u(c)}" style="height:{h:.0f}px;object-fit:cover">'
hd=lambda k,h:(f'<div class="k">{k}</div>' if k else '')+f'<h1>{h}</h1>'
def ol(it,cols=2,a=''):
    r=-(-len(it)//cols);return f'<ol class="l" style="grid-template-columns:repeat({cols},1fr);{a}">'+''.join(f'<li><i>{i}</i>{t}</li>' for i,t in enumerate(it,1))+'</ol>'
def stp(it,w=235):return '<ol class="l st">'+''.join(f'<li><b style="width:{w}px">{a}</b><span>{b}</span></li>' for a,b in it)+'</ol>'
lum=lambda h:int(h[1:3],16)*.3+int(h[3:5],16)*.59+int(h[5:],16)*.11
sw=lambda c,n,st='':f'<div style="background:{c};color:{"#231E2E" if lum(c)>140 else "#fff"};{st}">{n}<b>{c}</b></div>'
cell=lambda c,t:f'<div><div class="im" style="background-image:url({u(c)})"></div><span>{t}</span></div>'
def sidebox(c,k,h,body):
    w=440 if asp(c)<.7 else 470
    return f'<div class="x" style="padding-top:48px">{hd(k,h)}<div style="flex:1;display:flex;gap:36px;margin-top:28px;min-height:0"><img src="{u(c)}" style="width:{w}px;height:100%;object-fit:{"cover" if asp(c)<.62 else "contain"};object-position:top;border-radius:12px;flex:none"><div style="flex:1;display:flex;flex-direction:column;min-width:0;margin-top:-20px">{body}</div></div></div>'
def draw(tpl,th,*a):
    if tpl=='list':c,k,h,it=a;return top(c,620)+f'<div class="x">{hd(k,h)}{ol(it)}</div>'
    if tpl=='list1':c,k,h,it=a;return top(c,600)+f'<div class="x">{hd(k,h)}{ol(it,1)}</div>'
    if tpl=='side':c,k,h,it=a;return sidebox(c,k,h,ol(it,1))
    if tpl=='steps':c,k,h,it=a;return top(c,640)+f'<div class="x">{hd(k,h)}{stp(it)}</div>'
    if tpl=='sidesteps':
        c,k,h,it=a;return sidebox(c,k,h,'<ol class="l">'+''.join(f'<li style="display:block;padding-top:16px"><b style="font:italic 400 calc(44px*var(--f))/1.1 Fr;color:var(--e);display:block;margin-bottom:6px">{x}</b>{y}</li>' for x,y in it)+'</ol>')
    if tpl=='thirty':
        c,k,h,it=a;return top(c,450)+f'<div class="x" style="padding:26px 44px 0">{hd(k,h)}<ol class="l" style="grid-template-columns:repeat(5,1fr);gap:10px">'+''.join(f'<li style="display:block;border:0;background:var(--p);border-radius:10px;padding:10px 12px;font-size:calc(24px*var(--f))"><i style="display:block;text-align:left;font-size:25px;line-height:1.1">{i}</i>{t}</li>' for i,t in enumerate(it,1))+'</ol></div>'
    if tpl=='dice':
        c,k,h,co=a;s='<ol class="l" style="grid-template-columns:56px repeat(3,1fr);column-gap:18px">'+'<li style="border:0"></li>'+''.join(f'<li style="border:0;font:italic 400 42px Fr;color:var(--e)">{x[0]}</li>' for x in co)
        for i in range(1,7):s+=f'<li><i style="text-align:left">{i}</i></li>'+''.join(f'<li>{x[i]}</li>' for x in co)
        return top(c,590)+f'<div class="x">{hd(k,h)}{s}</ol></div>'
    if tpl=='seasons':
        c,k,h,co=a;return top(c,500)+f'<div class="x">{hd(k,h)}<div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px;min-height:0">'+''.join(f'<ol class="l" style="margin:0;background:var(--p);border-radius:12px;padding:16px 18px"><li style="border:0;font:italic 400 42px Fr;color:var(--e)">{x[0]}</li>'+''.join(f'<li style="border-color:var(--b);font-size:calc(27px*var(--f))">{y}</li>' for y in x[1:])+'</ol>' for x in co)+'</div></div>'
    if tpl=='grid':
        k,h,it=a;return f'<div class="x" style="padding-top:44px">{hd(k,h)}<div class="g" style="grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr)">'+''.join(cell(*x) for x in it)+'</div></div>'
    if tpl=='stages':
        k,h,it=a;return f'<div class="x" style="padding-top:44px">{hd(k,h)}<div class="g" style="grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr)">'+''.join(cell(*x) for x in it)+'</div></div>'
    if tpl=='duo':
        k,h,it=a;return f'<div class="x" style="padding-top:44px">{hd(k,h)}<div class="g" style="grid-auto-rows:minmax(0,1fr)">'+''.join(cell(*x) for x in it)+'</div></div>'
    if tpl=='pal':
        c,n,na=a;p=PAL[c];H=min(1000/asp(c),700);return f'<div style="position:relative;flex:none">{top(c,700)}<div style="position:absolute;inset:auto 0 0;height:130px;background:linear-gradient(transparent,var(--b))"></div></div><div class="x" style="padding-top:8px">{hd("Color palette",n)}<div class="sw">'+''.join(sw(x,y) for x,y in zip(p,na))+'</div></div>'
    if tpl=='palside':
        c,n,na=a;p=PAL[c];big=asp(c)>.72;w=600 if big else 540
        return f'<div class="x" style="padding-top:50px">{hd("Color palette",n)}<div style="flex:1;display:flex;gap:20px;margin-top:30px;min-height:0;align-items:stretch"><div style="width:{w}px;flex:none;border-radius:12px;background:url({u(c)}) {"center" if c[0]=="p" else "center"}/cover"></div><div class="sw" style="margin:0;grid-template-columns:1fr">'+''.join(sw(x,y) for x,y in zip(p,na))+'</div></div></div>'
    if tpl=='hero':
        c,h,s=a;r=asp(c);H=min(1000/r,1040 if len(h)<48 and not s else 930);return top(c,H)+f'<div class="x" style="justify-content:center;padding-top:10px" >{hd("",h)}'+(f'<div class="sub">{s}</div>' if s else '')+'</div>'
    if tpl=='heroside':
        c,h,s=a;w=min(1000,1130*asp(c));return f'<div style="flex:none;height:1130px;display:flex;justify-content:center"><img src="{u(c)}" style="height:1130px;width:1000px;object-fit:cover"></div><div class="x" style="justify-content:center;padding-top:6px">{hd("",h)}</div>'
    if tpl=='intro':
        c,h,s=a;return top(c,770)+f'<div class="x" style="justify-content:center;padding-top:10px">{hd("",h)}<div class="sub">{s}</div></div>'
    if tpl=='rate':
        k,h,it=a;return f'<div class="x" style="padding-top:44px">{hd(k,h)}<div style="flex:1;display:grid;grid-auto-rows:minmax(0,1fr);gap:18px;margin-top:26px;min-height:0">'+''.join(f'<div class="rt" style="display:flex;gap:28px;min-height:0;background:var(--p);border-radius:14px;overflow:hidden"><div style="flex:none;width:380px;background:url({u(c)}) center/cover"></div><div style="align-self:center;padding-right:24px"><div style="font:400 42px/1.1 Fr">{t}</div><div style="font-size:29px;line-height:1.3;margin:10px 0 12px">{d}</div><b style="color:var(--e);font-size:27px">{q}</b></div></div>' for c,t,d,q in it)+'</div></div>'
BIG={'hero':1.5,'heroside':1.35,'intro':1.4,'palside':1.3,'pal':1.2}
big=lambda t:t[0]=='hero' and 1000/asp(t[2])<850
def shot(i):
    n=602+i;t=S[i][8];th=t[1];logo=TH[th][5];f=H/f'{n}.html'
    f.write_text(f'<!doctype html><meta charset=utf-8><style>{css(th)}</style><body><div id="m" data-h="{2.1 if big(t) else BIG.get(t[0],1.12)}" data-n="{1.45 if big(t) else 1}">{draw(*t)}</div><div class="no">{n}</div><div class="f">pigeonpolly.com<img src="{I}/logo/v3/pigeon-polly-color-{logo}-1080.png"></div>{FIT}',encoding='utf8');png=H/f'{n}.png'
    subprocess.run([r'C:/Program Files/Google/Chrome/Application/chrome.exe','--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={T}/prof{i%4}','--window-size=1000,1500','--virtual-time-budget=5000',f'--screenshot={png}',f.as_uri()],capture_output=True,timeout=90)
    im=Image.open(png).convert('RGB');im.save(O/f'card-{n:04}.jpg',quality=90,subsampling=0);png.unlink()
    if im.getpixel((8,700))==(255,0,0):print('НЕ ВЛЕЗЛО',n)
if __name__=='__main__':
    only={int(x)-602 for x in sys.argv[2:]};N=[i for i in range(80) if not only or i in only]
    with TP(4) as ex:list(ex.map(lambda l:[shot(i) for i in N if i%4==l],range(4)))
    J=[]
    for i,r in enumerate(S):
        n=602+i;p='polly-2027' if i<40 else 'calendar-2027';w='Полли 2027' if i<40 else 'Козы 2027';b=r[0]
        J.append(dict(n=n,name=f'{n}. {w}: {r[4]}',type=r[1],season=r[2],holiday=r[3],board=b,title=r[5],desc=r[6],alt=r[7],link=f'https://www.pigeonpolly.com/{p}/?utm_source=pinterest&utm_medium=social&utm_campaign={"polly2027" if i<40 else "goats2027"}&utm_content=card-{n}'))
        if len(r[5])>100 or len(r[6])>500 or len(r[7])>500:print('ДЛИННО',n,len(r[5]),len(r[6]))
    assert len({j['title'] for j in J})==80
    json.dump(J,open(R/'tools/pins/arts27.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    for q in range(8):
        s=Image.new('RGB',(5*400,2*600),'white')
        for j in range(10):
            f=O/f'card-{602+q*10+j:04}.jpg'
            if f.exists():s.paste(Image.open(f).resize((392,588),1),(j%5*400,j//5*600))
        s.save(T/f'sheet-{q+1}.jpg',quality=90)
