# режет картинки под 1080×1350 и пишет jobs.json для render.js
import json,os,glob,re,sys
from PIL import Image,ImageOps
sys.path.insert(0,os.path.dirname(__file__)); from spec import C
H='/home/user/website/'; DR=json.load(open(H+'social/c50/drive.json'))
def src(k):
    t,n=k.split(':',1)
    if t=='d': p=DR[n]; return p if p.startswith('/') else H+'social/'+p
    if t=='a': return (glob.glob(H+f'site/images/photos/{n}.jpg')+glob.glob(H+f'site/images/photos2/{n}.jpg'))[0]
    if t=='s': return H+f'site/images/social/src/{n}.jpg'
    if t=='st': return H+f'site/images/draw/p{n}.jpg'
def crop(spec,out):
    k,*opt=spec.split('@'); o=dict(x.split('=') for x in opt)
    im=ImageOps.exif_transpose(Image.open(src(k))).convert('RGB'); W,Hh=im.size
    if 'box' in o:
        a,b,c,d=map(float,o['box'].split(',')); im=im.crop((int(a*W),int(b*Hh),int(c*W),int(d*Hh))); W,Hh=im.size
    fx=float(o.get('x',.5)); fy=float(o.get('y',.5)); r=4/5
    if W/Hh>r: w=int(Hh*r); x0=int((W-w)*fx); im=im.crop((x0,0,x0+w,Hh))
    else: h=int(W/r); y0=int((Hh-h)*fy); im=im.crop((0,y0,W,y0+h))
    im.resize((1080,1350),Image.LANCZOS).save(out,quality=92)
jobs=[]
for i,c in enumerate(C,1):
    d=H+f"social/c50/{i:02d}-{c['slug']}/"; os.makedirs(d,exist_ok=True)
    for j,(k,top,bot) in enumerate(c['s'],1):
        f=d+f'bg-{j}.jpg'
        if not os.path.exists(f): crop(k,f)
        jobs.append(dict(dir=d,n=j,last=j==len(c['s']),first=j==1,bg=f,top=top,bot=bot,link=c['link']))
json.dump(jobs,open(H+'social/c50/jobs.json','w'))
print(len(jobs))
