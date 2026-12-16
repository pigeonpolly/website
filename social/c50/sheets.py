import glob,sys
from PIL import Image,ImageDraw
ds=sorted(glob.glob('[0-9][0-9]-*/'));tw,th=200,250
for k in range(0,len(ds),10):
    part=ds[k:k+10];S=Image.new('RGB',(5*tw+150,len(part)*(th+6)),'#fff');d=ImageDraw.Draw(S)
    for r,dd in enumerate(part):
        d.text((4,r*(th+6)+4),dd[:-1],fill='black')
        for c,f in enumerate(sorted(glob.glob(dd+'slide-*.jpg'))):
            im=Image.open(f);im.thumbnail((tw-4,th));S.paste(im,(150+c*tw,r*(th+6)))
    S.save(f'/tmp/claude-0/s/840089671646/scratchpad/ov{k//10}.jpg',quality=85)
