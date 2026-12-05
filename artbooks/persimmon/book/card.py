"""Cut a postcard/paper object (with its paper) out of the table background via GrabCut.
usage: card.py name x0 y0 x1 y1  (rect in 0..1 fractions, a bit outside the card)"""
import sys, cv2, numpy as np
from PIL import Image, ImageFilter
P='/tmp/claude-0/s/125358087111/scratchpad/ab/prep/'; O='/tmp/claude-0/s/125358087111/cut/'
def card(n, r, out=None):
    im=cv2.imread(P+n+'.jpg'); H,W=im.shape[:2]; s=1000/max(H,W)
    sm=cv2.resize(im,(int(W*s),int(H*s)))
    h,w=sm.shape[:2]; rect=(int(r[0]*w),int(r[1]*h),int((r[2]-r[0])*w),int((r[3]-r[1])*h))
    m=np.zeros((h,w),np.uint8); bg=np.zeros((1,65),np.float64); fg=np.zeros((1,65),np.float64)
    cv2.grabCut(sm,m,rect,bg,fg,8,cv2.GC_INIT_WITH_RECT)
    mm=np.where((m==1)|(m==3),255,0).astype(np.uint8)
    # keep largest components, fill holes
    k=np.ones((9,9),np.uint8); mm=cv2.morphologyEx(mm,cv2.MORPH_CLOSE,k); mm=cv2.morphologyEx(mm,cv2.MORPH_OPEN,k)
    cnts,_=cv2.findContours(mm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    big=[c for c in cnts if cv2.contourArea(c)>0.05*w*h]
    mm=np.zeros_like(mm); cv2.drawContours(mm,big,-1,255,-1)
    M=Image.fromarray(mm).resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
    rgb=Image.open(P+n+'.jpg').convert('RGB'); rgb.putalpha(M)
    bb=M.point(lambda v:255 if v>20 else 0).getbbox(); rgb=rgb.crop(bb)
    rgb.save(O+(out or n)+'.png'); return rgb.size
if __name__=='__main__':
    print(card(sys.argv[1],[float(x) for x in sys.argv[2:6]]))
