import json,sys,colorsys
sys.path.insert(0,'/home/user/website/tools')
import numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor as T
from palette_names import NAMES
B='/tmp/claude-0/s/311268425162/scratchpad/all/'
def lab(c):
    c=np.asarray(c,float)/255;c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92)
    x=c@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089])
    f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
NL=lab([[int(n[3][i:i+2],16) for i in(1,3,5)] for n in NAMES]);NC=np.hypot(NL[:,1],NL[:,2])
def nd(L):  # к названию: тон важнее светлоты
    c=np.hypot(L[1],L[2]);dh=np.sqrt(np.maximum(0,((NL[:,1]-L[1])**2+(NL[:,2]-L[2])**2)-(NC-c)**2));return np.sqrt((.8*(NL[:,0]-L[0]))**2+(.6*(NC-c))**2+(1.7*dh)**2)
def f(i):
    im=Image.open(B+f'a_{i}.jpg');q=im.resize((220,max(60,int(220*im.height/im.width)))).quantize(64,method=Image.MEDIANCUT,kmeans=3).convert('RGB')
    cs=q.getcolors(99999);c=np.array([x[1] for x in cs]);n=np.array([x[0] for x in cs],float);L=lab(c);ch=np.hypot(L[:,1],L[:,2]);w=(n/n.sum())**.45*(1+ch/22)
    pk=[int(w.argmax())];used={int(nd(L[pk[0]]).argmin())}
    while len(pk)<6:
        d=L[:,None]-L[pk][None];m=np.sqrt((.8*d[...,0])**2+d[...,1]**2+d[...,2]**2).min(1);sc=w*np.minimum(m,42)**1.2
        for lim in(17,99):
            ok=False
            for j in np.argsort(-sc):
                j=int(j);z=nd(L[j]);k=next((int(t) for t in z.argsort()[:3] if t not in used and z[t]<lim),None)
                if j not in pk and m[j]>9 and k is not None: pk.append(j);used.add(k);NMs[(i,j)]=k;ok=True;break
            if ok:break
        else:break
    out=[]
    for j in pk:
        k=NMs.get((i,j),int(nd(L[j]).argmin()));out.append((L[j][0],['#%02X%02X%02X'%tuple(c[j]),NAMES[k][0]],round(float(nd(L[j])[k]))))
    out.sort(key=lambda x:x[0]);dk=c[np.argsort(L[:,0])[:max(3,len(c)//6)]].mean(0)/255;h,s,v=colorsys.rgb_to_hsv(*dk);bg='#%02X%02X%02X'%tuple(int(255*x) for x in colorsys.hsv_to_rgb(h,min(.55,max(.25,s)),.16))
    return i,{'w':im.width,'h':im.height,'c':[o[1] for o in out],'bg':bg,'far':[(o[1][1],o[2]) for o in out if o[2]>17]}
NMs={}
if __name__=='__main__':
    s=open('/home/user/website/site/assets/prompt-gen-data.js').read();D={x['id']:x for x in json.loads(s[s.index('['):s.rindex(']')+1])}
    with T(8) as e:R=dict(e.map(f,[o['id'] for o in json.load(open(B+'deck.json'))]))
    for i in R:R[i]['b'],R[i]['q']=D[i]['p'][1:3]
    print([(i,r['far']) for i,r in R.items() if r['far']]);print([i for i,r in R.items() if len(r['c'])<6])
    json.dump(R,open(B+'art.json','w'))
