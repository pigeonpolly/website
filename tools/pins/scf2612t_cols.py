# Цвета для набора scf2612t: 8 главных цветов каждого арта (PIL, median cut по центру кадра) + английское имя ближайшего цвета.
# python3 tools/pins/scf2612t_cols.py → tools/pins/scf2612t-cols.json
import json, re, subprocess, colorsys
from PIL import Image
arts = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./tools/pins/scf2612t-arts.js')))"]))
NAMES = {'Ink Black':'#1c1b1f','Charcoal':'#3a3a3c','Graphite':'#55555a','Slate':'#6b7280','Pebble Grey':'#9a9a9a','Fog':'#c9c9c6','Paper White':'#f3efe6','Cream':'#efe3c8',
'Linen':'#e3d5bc','Oat':'#d2bf9e','Sand':'#c8aa7c','Biscuit':'#b98d5a','Caramel':'#a86b32','Cinnamon':'#8c4a24','Walnut':'#5e3b24','Espresso':'#3b2418','Cocoa':'#6e4b3a',
'Rust':'#a8461f','Terracotta':'#c0623d','Burnt Orange':'#d8621c','Tangerine':'#f08a24','Apricot':'#f2a96b','Peach':'#f3c3a1','Blush':'#e9b3b0','Dusty Rose':'#c98c8f',
'Rose':'#d6627a','Raspberry':'#b02a4a','Cherry Red':'#b8232c','Brick':'#8e2f25','Wine':'#5e1f2a','Plum':'#5b3157','Mauve':'#9b7a95','Lilac':'#b9a3cc','Lavender':'#a79ad0',
'Violet':'#6a4fa0','Indigo':'#33356e','Midnight':'#1d2340','Navy':'#243b6b','Cobalt':'#2a52be','Ultramarine':'#3a4fc4','Cornflower':'#6f8fd6','Sky Blue':'#8ec1e6',
'Powder Blue':'#bcd3e6','Ice':'#dde8ee','Steel Blue':'#4f6f8f','Denim':'#3f5f8a','Teal':'#1f7a7a','Deep Teal':'#155456','Turquoise':'#3cb5b0','Aqua':'#8fd3cf',
'Mint':'#bfe3c8','Sage':'#9bab8a','Olive':'#6e6b2e','Moss':'#55652f','Forest':'#2e4a2e','Pine':'#1f3a32','Leaf Green':'#4f8a3a','Grass':'#7cb342','Lime':'#c0d23c',
'Pistachio':'#b6c48a','Mustard':'#c9a227','Ochre':'#b8862b','Honey':'#e0a63a','Butter':'#f2d77a','Lemon':'#f5e04a','Gold':'#c8a040','Sunflower':'#f2b81c','Khaki':'#a89a6b',
'Taupe':'#8b7d6b','Mushroom':'#a5978a','Stone':'#b8b0a2','Ash':'#7d7a76','Smoke':'#4a4744','Bronze':'#8a6a35','Copper':'#b06a3c','Salmon':'#e88a6e','Coral':'#ef6f5e','Pumpkin':'#e5711f'}
def hx(c): return '#%02X%02X%02X' % tuple(c)
def lin(c): return [((v/255+.055)/1.055)**2.4 if v/255>.04045 else v/255/12.92 for v in c]
def lab(c):
    r,g,b=lin(c);x=(r*.4124+g*.3576+b*.1805)/.95047;y=r*.2126+g*.7152+b*.0722;z=(r*.0193+g*.1192+b*.9505)/1.08883
    f=lambda t:t**(1/3) if t>.008856 else 7.787*t+16/116
    return (116*f(y)-16,500*(f(x)-f(y)),200*(f(y)-f(z)))
NL=[(n,lab(tuple(int(h[i:i+2],16) for i in (1,3,5)))) for n,h in NAMES.items()]
def name(c,used):
    L=lab(c);best=sorted(NL,key=lambda q:sum((a-b)**2 for a,b in zip(L,q[1])))
    for n,_ in best:
        if n not in used: used.add(n);return n
def file(k): return 'site/images/social/src/'+k[2:] if k.startswith('s/') else 'site/images/'+k
out={}
for key,(f,c,_) in arts.items():
    im=Image.open(file(f)).convert('RGB');W,H=im.size
    im=im.crop((int(W*.06),int(H*.06),int(W*.94),int(H*.94)));im.thumbnail((240,240))
    q=im.quantize(32,method=Image.MEDIANCUT);pal=q.getpalette();cnt=sorted(q.getcolors(),reverse=True)
    cols=[]
    for n,i in cnt:
        c3=tuple(pal[i*3:i*3+3]);L=lab(c3)
        if all(sum((a-b)**2 for a,b in zip(L,lab(o)))>90 for o in cols): cols.append(c3)
        if len(cols)==8: break
    cols.sort(key=lambda c:-lab(c)[0]);used=set()
    out[key]=[[hx(c),name(c,used)] for c in cols]
    if len(cols)<8: print('few',key,len(cols))
json.dump(out,open('tools/pins/scf2612t-cols.json','w'),indent=0)
print(len(out))
