from PIL import Image,ImageFilter
import numpy as np
R='/home/claude/r3/out/';A='/home/claude/kahwety/assets/game/a/';s=2.6;per=50*0.66913*s
for i,k in enumerate(('day','night','aday','anight')):
    a=np.asarray(Image.open(R+f'bg{i}.png').convert('RGB')).astype(np.float32);H,W=a.shape[:2];T=int(1760*s);o=np.zeros((T,W,3),np.float32);o[:H]=a;n=12;sh=int(round(per*n));y=H-60
    while y<T:
        L=min(sh,T-y);src=a[H-60-sh:H-60-sh+L];b=min(60,L);w=np.linspace(0,1,b)[:,None,None]
        o[y:y+b]=o[y:y+b]*(1-w)+src[:b]*w if y+b<=H or y>H else src[:b];o[y+b:y+L]=src[b:];y+=sh-0
    f=int((306+60)*s);im=Image.fromarray(o[f:].clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(26*s));m=np.asarray(im).astype(np.float32);g=np.clip(np.arange(T-f)/(30*s),0,1)[:,None,None]*.42;o[f:]=o[f:]*(1-g)+m*g
    im=Image.fromarray(o.clip(0,255).astype(np.uint8));im.save(A+f'u_{k}.jpg',quality=88,optimize=True,progressive=True);im.resize((1170,2640),Image.LANCZOS).save(A+f'g_{k}.jpg',quality=86,optimize=True);im.resize((780,1760),Image.LANCZOS).save(A+f'l_{k}.jpg',quality=80,optimize=True)
