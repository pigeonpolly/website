"""Инста-пины: фото целиком (3:4…1.91:1), ширина 1080 → site/images/social/card-NNNN.jpg.
python3 tools/pins/igtwin.py 509   (первый номер; данные — igtwin.json)"""
import json,sys
from PIL import Image
start=int(sys.argv[1]);d=json.load(open('tools/pins/igtwin.json'))
for i,r in enumerate(d):
  im=Image.open('site/images/'+r[0]).convert('RGB');w,h=im.size;a=w/h
  if a<0.75: nh=int(w/0.75);t=(h-nh)//2;im=im.crop((0,t,w,t+nh))
  elif a>1.91: nw=int(h*1.91);l=(w-nw)//2;im=im.crop((l,0,l+nw,h))
  w,h=im.size;im=im.resize((1080,round(1080*h/w)),Image.LANCZOS)
  im.save(f'site/images/social/card-{start+i:04d}.jpg',quality=88)
