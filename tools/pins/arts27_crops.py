# Вырезки из печатных файлов для пинов №602–681: python tools/pins/arts27_crops.py <временная папка>
# Полли 2027 — Downloads/polly-2027-print (координаты в рамке 2200×1522), козы — печатный PDF календаря (рамка 1193×1677).
import sys,json,pathlib,glob,colorsys
from PIL import Image,ImageDraw;Image.MAX_IMAGE_PIXELS=None
T=pathlib.Path(sys.argv[1]);D=T/'crops';D.mkdir(parents=True,exist_ok=True)
P=dict(whole=(0,0,2200,1522),polly=(560,290,1130,1090),face=(660,300,1010,660),pair=(560,215,1420,1090),trio=(270,215,1480,1100),party=(270,0,1990,1100),goat=(1420,8,1920,870),goathead=(1450,8,1900,420),
robot=(910,325,1250,840),seagull=(1115,225,1475,850),cake=(1130,1180,1670,1475),lunch=(410,1165,1055,1515),toast=(1010,1055,1365,1225),tang=(1390,905,1620,1175),laptop=(1555,735,2065,1180),eggs=(1855,1230,2200,1480),
toys=(1105,20,1625,240),tea=(1880,390,2200,640),sign=(165,8,485,320),spark=(590,640,870,920),name=(850,705,980,805),food=(400,900,2200,1522),baubles=(1430,390,1870,870),lay=(1190,1190,1590,1420),wall=(0,300,300,1100),blanket=(1000,800,1560,1200),bedside=(170,640,720,1200))
P.update(signw=(40,0,620,345),laptopw=(1330,735,2140,1185),bedwide=(0,630,1000,1215),wide=(270,285,1480,1005),wide2=(0,285,1480,955),goatw=(1105,8,2055,600),tangw=(1230,885,1740,1190))
C=dict(whole=(0,126,1193,1545),knit=(0,440,142,690),tree=(185,445,290,625),winter=(0,128,395,690),snowroof=(20,625,410,905),clean=(380,335,600,525),suit=(400,515,595,680),cat=(612,235,770,350),fan=(630,330,905,548),
rain=(925,215,1193,440),read=(985,435,1193,655),roofgoats=(622,712,965,1012),yellow=(622,712,965,1300),guitar=(735,1005,925,1175),two=(135,880,470,1085),bird=(150,890,310,1080),teapot=(320,930,465,1080),shovel=(55,1090,410,1360),chimney=(395,1060,650,1320),
melon=(480,1290,730,1475),melonhouse=(385,1110,810,1540),rake=(800,1180,1193,1530),lemons=(1080,1160,1193,1330),furhat=(125,1375,290,1540),birds=(395,126,650,330),roofs=(350,126,960,345),top=(0,126,1193,700),autumn=(930,560,1193,1180),summer=(590,320,960,1020),blue=(350,330,625,700))
C.update(readw=(925,432,1193,632),winterw=(0,425,395,690),mid=(0,700,1193,1400),upper=(0,126,1193,1000),roofw=(560,700,1050,1002),shovelw=(8,1082,445,1350))
def go(im,W,B,pre):
    k=im.width/W
    for n,b in B.items():
        c=im.crop([round(v*k) for v in b]);c.thumbnail((2000,2000),1);c.save(D/f'{pre}-{n}.jpg',quality=94,subsampling=0)
go(Image.open(pathlib.Path.home()/'Downloads/polly-2027-print/Polly_meets_2027_MASTER_600dpi.png').convert('RGB'),2200,P,'p')
import pymupdf
f=glob.glob(str(pathlib.Path.home()/'OneDrive/Desktop/подарки*/Calendar_2027_A3_RGB*.pdf'))[0];d=pymupdf.open(f);x=d.extract_image(d[0].get_images()[0][0])
import io;go(Image.open(io.BytesIO(x['image'])).convert('RGB'),1193,C,'c')
fs=sorted(D.glob('*.jpg'));s=Image.new('RGB',(10*200,-(-len(fs)//10)*225),'white');dr=ImageDraw.Draw(s)
for i,f in enumerate(fs):
    im=Image.open(f);im.thumbnail((194,200));s.paste(im,(i%10*200,i//10*225));dr.text((i%10*200+4,i//10*225+203),f.stem,fill='black')
s.save(T/'crops.jpg',quality=90)
