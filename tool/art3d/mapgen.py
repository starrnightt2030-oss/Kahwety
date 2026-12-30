import govenv as E,sys
from govenv import *
TP=dict(giza='sand',qalyub='green',menof='green',gharb='green',kafr='sea',daqah='nile',sharq='green',beheira='nile',domyat='sea',port='sea',ismail='sea',suez='sea',arish='sand',sinai='rock',fayoum='green',bsuef='nile',minya='nile',asyut='nile',sohag='nile',qena='nile',luxor='nile',aswan='nubia',redsea='rock',wadi='sand',matrouh='sea')
NX=[150,250,135,255,140,250,150,260,130,245,150,215]
def tent(s,x,y,c):
    z=Z(y);s.box(x,22,z,30,1.6,20,s.mat(c,'#fff1d6',.9,.01,0,3,(9,0,0,0)),1,(0,0,16));s.box(x,8,z-16,28,10,1.4,s.mat(c,None,.9,.01),.8);[s.link((x+q*26,0,z+17),(x+q*26,22+q*7,z+17),1.4,1.2,s.mat('#6b4426')) for q in(-1,1)]
def tree(s,x,y,f='#ff9a2a'):
    z=Z(y);random.seed(int(x+y));s.link((x,0,z),(x,26,z),3.6,2.8,s.mat('#6b4426'));s.grp([s.ell(x+random.uniform(-10,10),38+random.uniform(-6,10),z+random.uniform(-8,8),14,13,14,s.mat('#4f9a3a','#2a6a2c',.7,.02,0,9)) for _ in range(5)],4);[s.ell(x+random.uniform(-17,17),36+random.uniform(-8,14),z+14,3.2,3.2,3.2,s.mat(f,None,.35,.05)) for _ in range(7)]
def go(k,sc=1.7,spp=16):
    t=TP[k];s=Sc();s.light('day');E.L0,E.L1=-100,320;s.push(86,0,0);GOV[k]['f'](s,0);s.pop();E.L0,E.L1=-50,268
    C=dict(green=('#86b858','#6aa044',9),sea=('#ecd9b0','#dcc294',4),nile=('#86b858','#6aa044',9),sand=('#ecca90','#dcb070',4),rock=('#ecca90','#dcb070',4),nubia=('#e6c08a','#d0a468',4))[t];s.box(195,-6,Z(900),240,4,Z(680),s.mat(C[0],C[1],.95,.008,0,C[2]),.5)
    wat=t in('sea','nile','nubia','rock');wc=('#2f9fc9','#1f7fb0') if t in('sea','rock') else (NB,NC)
    if wat:s.box(404,-3,Z(900),52,4,Z(680),s.mat(*wc,.12,.09,0,9),.6);s.box(352,-2,Z(900),3,4.6,Z(680),s.mat('#f0e2c0','#d8c49a',.8,.02,0,4),1)
    random.seed(4)
    for i,x in enumerate(NX):
        y=1452-112*i;L=x<195;a=40 if L else 350
        if wat and not L:
            (boat(s,376,y+20,['#d9452e','#2f7fb0','#e0a13a'][i%3],.62) if t in('sea','rock') else felucca(s,376,y+24,.62));continue
        q=(i//2+list(GOV).index(k))%3
        if t in('green','nile'):
            if q==0:tree(s,a,y+26,{'qalyub':'#ff9a2a','beheira':'#d9402e','asyut':'#c9302f','sharq':'#f0b030'}.get(k,'#ffd34d'))
            elif q==1:palm(s,a,Z(y+30),78,.55)
            else:[s.box(a,0,Z(y+j*9),36,3.4,3.6,s.mat(['#5fa83f','#a0cc58'][j%2],'#3f8030',.9,.01,0,9),2.4) for j in range(5)]
        elif t=='nubia':nubia(s,a,y+36,28,NUB[i%4],NUB[(i+2)%4],0,40) if q else palm(s,a,Z(y+30),78,.55)
        elif t=='sea':umbrella(s,a-6,y+24,['#d9452e','#2f8fd0','#e0a13a'][i%3]) if q else palm(s,a,Z(y+30),78,.55)
        else:
            if q==0:tent(s,a,y+26,['#a8302a','#2f7a74','#8a5ab0'][i%3])
            elif q==1:palm(s,a,Z(y+30),78,.55)
            else:random.seed(i);m=s.mat('#c9835a' if t=='rock' else '#e0b878','#a0603f' if t=='rock' else '#c89a5c',.95,.008,0,4);s.grp([s.ell(a+random.uniform(-22,22),4,Z(y+20)+random.uniform(-14,14),15,random.uniform(14,30),14,m) for _ in range(5)],6)
    a=s.render(390,1560,0,0,sc,spp,5);im=tone(a,.74,1.02);W,H=im.size;g=np.zeros((H,W,4),np.uint8);A=[np.array(c,float) for c in((74,163,220),(255,226,184))];t_=np.clip(np.linspace(0,1,H)[:,None]*H/(140*sc),0,1);v=A[0]+(A[1]-A[0])*t_;g[...,:3]=v[:,None,:];g[...,3]=255;B=Image.fromarray(g);B.alpha_composite(im);return B.convert('RGB')
OUT='/home/claude/kahwety/assets/game/a/'
if __name__=='__main__':
    w=sys.argv[1];ks=list(GOV) if len(sys.argv)<3 or sys.argv[2]=='all' else sys.argv[2].split(',')
    if w=='map':
        for k in ks:go(k).save(OUT+f'mp_{k}.jpg',quality=82);print(k,flush=True)
    if w=='gv':
        for k in ks:
            for n in(0,1):strip(k,n,1.6,22).save(OUT+f'gv_{k}_{n}.jpg',quality=84);print(k,n,flush=True)
    if w=='sh':
        AW=['#d1452f','#5fa84f','#3f8fd0','#e0a02e','#8a5ab0','#24918a','#d9622a','#c9507a']
        for i,n in enumerate('fol asab mak khod hal baq khz att smk ays gel asl hlw fsk fkh mnj atr sma mbl kshk kbd trz khs blh ztn hmm bzr ghs qmr klm frk alb krk twb mlh'.split()):
            s=Sc();s.light('day');building(s,0,112,176,(TOWN+SEA+MUD)[i*4%15],dict(n=n,sg=['#a8302a','#2f7a4a','#2f5f8a','#7a3a1c','#5a3a7a'][i%5],aw=AW[i%8],sh=['#4f7a4a','#2f7a74','#6b3a24'][i%3],roof=[(20,['dish','pigeon'][i%2])]),0,6*i+1)
            im=tone(s.render(140,156,-14,80,2,26,4),.84,1.04);im.save(OUT+f'sh_{n}.webp','WEBP',quality=86,method=6)
