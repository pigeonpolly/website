# caption.txt в каждой папке: текст поста + сайт + хэштеги
import os,sys,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from spec import C
TAGS='#artistlife #watercolor #sketchbook #rigaartist #artist #pigeonpolly'
def caption(c):
    t=c['cap'].strip()
    if c['link'] not in t: t+=f"\n\nMore: {c['link']}"
    return t+'\n\n'+TAGS
if __name__=='__main__':
    for i,c in enumerate(C,1):
        open(f"{i:02d}-{c['slug']}/caption.txt",'w').write(caption(c)+'\n')
    print(open(f"01-{C[0]['slug']}/caption.txt").read())
