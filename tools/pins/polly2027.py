# Пины №592–601 «Polly meets 2027»: python tools/pins/polly2027.py <временная папка> [номера]
import sys,subprocess,pathlib
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image;Image.MAX_IMAGE_PIXELS=None
D=pathlib.Path(sys.argv[1])/'pins';R=pathlib.Path(__file__).resolve().parents[2];O=R/'site/images/social'
only=set(map(int,sys.argv[2:]))
if not (D/'lunch2.jpg').exists():
    im=Image.open(pathlib.Path.home()/'Downloads/polly-2027-print/Polly_meets_2027_MASTER_600dpi.png').convert('RGB');k=im.width/1600
    def cut(n,b,w):
        c=im.crop([min(int(v*k),m) for v,m in zip(b,(im.width,im.height)*2)]);c.thumbnail((w,w*2),Image.LANCZOS);c.save(D/n,quality=95,subsampling=0)
    cut('art.jpg',(0,0,1600,1107),2000);cut('goat.jpg',(985,8,1505,603),1600);cut('robot.jpg',(470,165,1070,765),1600)
    cut('lunch2.jpg',(262,815,782,1107),1600);cut('cake.jpg',(800,855,1230,1070),1400);cut('bed.jpg',(200,190,1060,620),1400);cut('laptop.jpg',(1010,545,1510,795),1400)
    cut('c1.jpg',(120,30,350,260),500);cut('c2.jpg',(865,8,1165,158+150-8),500);cut('c3.jpg',(150,720,350,920),500);cut('c4.jpg',(1455,740,1600,885),500)
F=(R/'site/assets/fonts').as_uri()+'/';I=(R/'site/images').as_uri()+'/';B=I+'bird/';P27=I+'polly-2027/'
CSS=f'''@font-face{{font-family:Fr;src:url({F}fraunces.woff2);font-weight:100 900}}@font-face{{font-family:Fr;font-style:italic;src:url({F}fraunces-italic.woff2);font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}body{{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:Fr,serif;--em:#F6C65B;--mut:#CFC6E0;background:#2A2342;color:#FBF7F0}}
body.l{{background:#F4EFE7;color:#241E38;--em:#9E1B22;--mut:#6C6058}}body.p{{background:#54173A;--em:#FFC2A1;--mut:#EBD0DC}}body.y{{background:#F6C65B;color:#2A2140;--em:#8A1548;--mut:#5C4620}}
img{{display:block}}.a{{position:absolute}}h1{{position:absolute;left:60px;right:60px;font-weight:400;font-size:86px;line-height:1.04;letter-spacing:-.02em}}h1 em,i{{font-style:italic;font-weight:300;color:var(--em)}}
.s{{font-family:"Segoe UI",sans-serif}}.k{{position:absolute;left:62px;font:700 23px "Segoe UI",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--em)}}
.f{{position:absolute;right:40px;bottom:26px;display:flex;align-items:center;gap:14px;font:600 22px "Segoe UI",sans-serif;color:var(--mut)}}.f img{{width:84px}}.no{{position:absolute;left:40px;bottom:34px;font:600 19px "Segoe UI",sans-serif;color:var(--mut);opacity:.45}}
.yr{{position:absolute;font:600 27px "Segoe UI",sans-serif;background:rgba(36,28,56,.88);color:#FBF7F0;padding:8px 20px;border-radius:30px}}'''
P={}
P[592]=('','''<img class="a" src="art.jpg" style="left:0;top:0;width:1000px"><div class="k" style="top:752px">A painting &amp; a little game</div><h1 style="top:796px;font-size:92px">Can you find all <em>14 hidden stories</em> in this painting?</h1>
<div class="a" style="left:60px;right:60px;top:1130px;display:flex;justify-content:space-between">'''+''.join(f'<img src="c{i}.jpg" style="width:196px;height:196px;border-radius:50%;border:6px solid #F6C65B;object-fit:cover">' for i in(1,2,3,4))+'</div>')
P[593]=('y','<h1 style="top:62px;font-size:82px">When the goat of the year is also <em>your Christmas tree</em></h1><img class="a" src="goat.jpg" style="left:60px;top:366px;width:880px;border-radius:14px">')
P[594]=('l','<h1 style="top:62px;font-size:80px"><em>POV:</em> the robot moved into your bed and took <em>your sleep mask</em></h1><img class="a" src="robot.jpg" style="left:0;top:366px;width:1000px">')
P[595]=('','<h1 style="top:56px;font-size:92px">My New Year <em>plans</em></h1>'+''.join(f'<img class="a" src="{n}.jpg" style="left:60px;top:{190+j*404}px;width:760px;height:380px;object-fit:cover;border-radius:14px"><div class="a" style="left:840px;top:{190+j*404}px;height:380px;width:140px;display:flex;align-items:center;writing-mode:vertical-rl;justify-content:center;font-size:62px;font-style:italic;font-weight:300;color:#F6C65B">{t}</div>' for j,(n,t) in enumerate((('cake','cake'),('bed','bed'),('laptop','no internet')))))
P[596]=('p','<img class="a" src="lunch2.jpg" style="left:0;top:0;width:1000px"><div class="k" style="top:640px">First week of January</div><h1 style="top:700px;font-size:142px;line-height:1">The holidays are over. <em>The salad is not.</em></h1>')
g=[('2022-pigeon-polly-celebrates-new-year-first-time-in-the-bed','2022'),('2023-pigeon-polly-celebrates-new-year','2023'),('2025-pigeon-polly-celebrates-new-year','2025'),('2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year','2026')]
W=[(40,232,426,316),(482,232,477,316),(40,564,473,321),(529,564,431,321)]
P[597]=('l','<h1 style="top:50px;font-size:76px">Every New Year, a bit <em>more company</em></h1>'+''.join(f'<img class="a" src="{B}{n}.jpg" style="left:{x}px;top:{y0}px;width:{w}px;height:{h}px;border-radius:10px"><div class="yr" style="left:{x+14}px;top:{y0+14}px">{y}</div>' for (n,y),(x,y0,w,h) in zip(g,W))+'<img class="a" src="art.jpg" style="left:160px;top:902px;width:680px;border-radius:10px"><div class="yr" style="left:174px;top:916px;background:#9E1B22">2027</div>')
c=['#483D5B','#415884','#A75285','#FFB300','#DE430B','#ECB2D8']
def lum(h):return int(h[1:3],16)*.3+int(h[3:5],16)*.59+int(h[5:],16)*.11
P[598]=('l','<img class="a" src="art.jpg" style="left:0;top:0;width:1000px"><div class="k" style="top:730px">Color palette</div><h1 style="top:768px;font-size:74px">New Year night, <em>purple &amp; gold</em></h1><div class="a" style="left:60px;right:60px;top:884px;height:476px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px">'+''.join(f'<div class="s" style="background:{h};border-radius:12px;display:flex;align-items:flex-end;padding:16px 20px;font-weight:700;font-size:29px;color:{"#2B2622" if lum(h)>150 else "#fff"}">{h}</div>' for h in c)+'</div>')
P[599]=('',f'<div class="k" style="top:52px;left:0;right:0;text-align:center">2026</div><h1 style="top:80px;text-align:center;font-size:66px">Year of the <em>Horse</em></h1><img class="a" src="{B}{g[3][0]}.jpg" style="left:150px;top:166px;width:700px;border-radius:10px"><div class="k" style="top:716px;left:0;right:0;text-align:center">2027</div><h1 style="top:744px;text-align:center;font-size:66px">Year of the <em>Goat</em></h1><img class="a" src="art.jpg" style="left:120px;top:838px;width:760px;border-radius:10px">')
P[600]=('l',f'<h1 style="top:46px;font-size:84px">From pencil <em>to paint</em></h1><img class="a" src="{P27}step-3.jpg" style="left:60px;top:158px;width:880px;height:598px;object-fit:cover;border-radius:10px"><img class="a" src="art.jpg" style="left:60px;top:774px;width:880px;border-radius:10px">')
P[601]=('l','''<style>body{background:linear-gradient(100deg,#EFE6D9,#E2D5C4)!important}</style><h1 style="top:70px;font-size:92px">A New Year painting <em>for your wall</em></h1>
<div class="a" style="left:50px;top:330px;width:900px;padding:18px;background:linear-gradient(135deg,#3a2a20,#21170f);box-shadow:0 5px 8px rgba(60,40,20,.35),0 40px 60px -12px rgba(70,45,25,.5)"><div style="background:#FBF8F2;padding:42px;box-shadow:inset 0 6px 14px rgba(0,0,0,.3)"><img src="art.jpg" style="width:100%"></div></div>
<div class="a s" style="left:62px;top:1124px;right:60px;font-size:36px;line-height:1.5"><b>Printable file: A3, A5 and 5 × 7 in</b><br>Ink &amp; watercolour, painted by hand, not AI.<br>Print it at home or at a print shop.</div>''')
def shot(n):
    cl,h=P[n];logo='color-winter' if cl in('','p') else 'color-autumn'
    if cl=='y':logo='color-purple'
    t=D/f'{n}.html';t.write_text(f'<!doctype html><meta charset=utf-8><style>{CSS}</style><body class="{cl}">{h}<div class="no">#{n}</div><div class="f">pigeonpolly.com<img src="{I}logo/v3/pigeon-polly-{logo}-1080.png" style="border-radius:50%"></div>',encoding='utf8');png=D/f'{n}.png'
    subprocess.run([r'C:/Program Files/Google/Chrome/Application/chrome.exe','--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={D}/prof{n%3}','--window-size=1000,1500','--virtual-time-budget=4000',f'--screenshot={png}',t.as_uri()],capture_output=True,timeout=60)
    Image.open(png).convert('RGB').save(O/f'card-{n:04}.jpg',quality=91,subsampling=0)
N=[n for n in P if not only or n in only]
def lane(i):[shot(n) for n in N if n%3==i]
with TP(3) as ex:list(ex.map(lane,range(3)))
s=Image.new('RGB',(5*410,2*610),'white')
for j,n in enumerate(P):s.paste(Image.open(O/f'card-{n:04}.jpg').resize((400,600),Image.LANCZOS),(j%5*410,j//5*610))
s.save(D/'sheet.jpg',quality=92);print([(n,(O/f'card-{n:04}.jpg').stat().st_size//1024) for n in P])
