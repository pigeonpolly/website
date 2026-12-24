# Палитры для пинов №612–621 и 652–661: 6 (у картины целиком 8) самых разных и заметных цветов с вырезки. Печатает HEX и рисует лист.
import sys,json,pathlib,numpy as np
from PIL import Image,ImageDraw
from concurrent.futures import ProcessPoolExecutor as PP
T=pathlib.Path(sys.argv[1]);K='p-signw p-polly p-goat p-cake p-lunch p-tang p-robot p-seagull p-bedside p-tea c-snowroof c-rain c-melonhouse c-rake c-fan c-clean c-roofgoats c-read c-two c-whole'.split()
def lab(a):
    a=a/255.;a=np.where(a>.04045,((a+.055)/1.055)**2.4,a/12.92)@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089])
    f=np.where(a>.008856,np.cbrt(a),7.787*a+16/116);return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
def pal(n):
    im=Image.open(T/'crops'/f'{n}.jpg');im.thumbnail((170,170));x=np.asarray(im,float).reshape(-1,3);L=lab(x);r=np.random.default_rng(3);c=L[r.choice(len(L),28,False)]
    for _ in range(25):
        a=((L[:,None]-c[None])**2).sum(-1).argmin(1);c=np.array([L[a==i].mean(0) if (a==i).any() else c[i] for i in range(28)])
    w=np.bincount(a,minlength=28)/len(L);rgb=np.array([np.median(x[a==i],0) if (a==i).any() else [0,0,0] for i in range(28)]);ch=np.hypot(c[:,1],c[:,2])
    ok=[i for i in range(28) if w[i]>.007];s=np.sqrt(w)*(1+ch/35);p=[max(ok,key=lambda i:s[i])];N=8 if n=='c-whole' else 6
    while len(p)<N:p.append(max([i for i in ok if i not in p],key=lambda i:min(np.linalg.norm(c[i]-c[j]) for j in p)*s[i]**.45))
    p.sort(key=lambda i:c[i][0]);return n,['#%02X%02X%02X'%tuple(int(round(v)) for v in rgb[i]) for i in p]
if __name__=='__main__':
    with PP(4) as e:R=dict(e.map(pal,K))
    json.dump(R,open(T/'pal.json','w'));s=Image.new('RGB',(1500,1300),'white');d=ImageDraw.Draw(s)
    for i,(n,h) in enumerate(R.items()):
        x=i%2*750;y=i//2*130;im=Image.open(T/'crops'/f'{n}.jpg');im.thumbnail((140,120));s.paste(im,(x,y))
        for j,c in enumerate(h):d.rectangle((x+150+j*72,y,x+218+j*72,y+100),fill=c);d.text((x+152+j*72,y+104),c,fill='black')
        print(n,*h)
    s.save(T/'pal.jpg',quality=92)
