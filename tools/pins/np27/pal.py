import json,sys
sys.path.insert(0,'/home/user/website/tools')
import numpy as np
from PIL import Image
from palette_names import NAMES
def lab(c):
    c=np.asarray(c,float)/255;c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92)
    x=c@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089])
    f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
hx=lambda h:[int(h[i:i+2],16) for i in(1,3,5)]
NL=lab([hx(n[3]) for n in NAMES])
A={'take':('prompt-gen/takes-over',.02,.03,.98,.96,'takesover'),'water':('bird/2026-pigeon-polly-accidentaly-drinked-brush-watercolor-water',0,0,1,1,''),'tram':('sb2026a/sb2026a-7758',.215,.04,.865,.82,'sbtram'),'lav':('sb2022/sb2022-7965',.12,.205,.92,.715,'sblavender'),'trees':('sb2025b/sb2025b-7753',.175,.205,.872,.8,'sbtreetops'),'laundry':('sb2025b/sb2025b-7740',.168,.17,.875,.875,'sblaundry'),'hay':('sb2022/sb2022-8018',.1,.195,.885,.715,'sbhaybales'),
'win':('sb2026d/sb2026d-7687',.09,.2,.95,.84,''),'cats':('sb2024/sb2024-7936',.18,.065,.925,.945,''),'bag':('sb2024/sb2024-7935',.165,.09,.86,.93,''),'shelf':('sb2024/sb2024-7934',.195,.1,.885,.915,''),'fish':('sb2025a/sb2025a-7871',.135,.06,.88,.94,'')}
s=open('/home/user/website/site/assets/prompt-gen-data.js').read();D={x['id']:x for x in json.loads(s[s.index('['):s.rindex(']')+1])}
out={}
for k,(f,a,b,c,d,i) in A.items():
    im=Image.open(f'/home/user/website/site/images/{f}.jpg').convert('RGB');W,H=im.size;im=im.crop((int(a*W),int(b*H),int(c*W),int(d*H)));im.save(f'{sys.path[0] if 0 else "/tmp/claude-0/s/311268425162/scratchpad/p20"}/a_{k}.jpg',quality=92)
    o={'w':im.width,'h':im.height}
    if i:
        q=im.resize((200,int(200*im.height/im.width))).quantize(40,method=Image.MEDIANCUT,kmeans=4).convert('RGB');cs=sorted(q.getcolors(99999),reverse=True);c=np.array([x[1] for x in cs]);n=np.array([x[0] for x in cs],float);L=lab(c)
        ch=np.hypot(L[:,1],L[:,2]);w=np.sqrt(n/n.sum())*(1+ch/28)
        pk=[int(w.argmax())];used={int(((NL-L[pk[0]])**2).sum(1).argmin())}
        while len(pk)<6:
            m=np.min([np.sqrt(((L-L[p])**2).sum(1)) for p in pk],0);sc=w*np.minimum(m,45)
            for j in np.argsort(-sc):
                nn=int(((NL-L[j])**2).sum(1).argmin())
                if nn not in used and j not in pk:pk.append(int(j));used.add(nn);break
        pk.sort(key=lambda j:L[j][0])
        o['c']=[]
        for j in pk:
            dd=np.sqrt(((NL-L[j])**2).sum(1));z=dd.argsort()[:3];o['c'].append(['#%02X%02X%02X'%tuple(c[j]),NAMES[z[0]][0]]);print(k,o['c'][-1],[(NAMES[t][0],round(dd[t])) for t in z])
        o['b'],o['q']=D[i]['p'][1:3]
    out[k]=o
json.dump(out,open('/tmp/claude-0/s/311268425162/scratchpad/p20/art.json','w'))
