from s3 import *
import json,random
A_='#d08a55';B_='#e3a673';C_='#a8683c';D_='#8a5030';F_='#eab48a';G_='#c47d4a'
K=dict(
 waiter=dict(sk=A_,hair='curly',hc='#2e1510',stub=1,fit='vest',vest='#b5321f',top='#fff6e2',pants='#2d3346',bw=42),
 boss=dict(sk=B_,fem=1,hij='#e8702f',hij2='#ffb35c',fit='gown',top='#1f7a74',trim='#f3bf4a',apron='#fbeccb',bw=50),
 coal=dict(sk=C_,hat='imma',hatc='#f1e6cf',beard='#e8e2da',brc='#d8d0c8',eye='happy',fit='gala',top='#4a6a86',trim='#24344a',bw=48),
 regular=dict(sk=B_,fem=1,hij='#7a4a9a',hij2='#e9d9f3',gl='#b9791f',fit='gown',top='#4a2a5e',trim='#d9b45a',dots='#c79be0',bw=50,lip='#c2605a'),
 miser=dict(sk=B_,w=40,j=22,ch=6,hair='sides',hc='#c9c2ba',gl='#6b4a2a',must='thin',mc='#d8d0c8',fit='suit',top='#7a6a4a',tie='#7a2432',pants='#5b5040',bw=38,nose='hook'),
 hurry=dict(sk=F_,fem=1,hair='bob',hc='#5a2416',fit='suit',top='#d8a11f',pants='#2f3a5c',shoe='#a8302a',bw=40,ear='#24a59c'),
 dither=dict(sk=A_,hair='short',hc='#3a1d12',gl='#2a1a26',fit='tee',top='#2f9c96',stripe='#fff1d6',short=1,pants='#5b6a8a',shoe='#f0f0ea',bw=42),
 guest=dict(sk=F_,fem=1,hair='updo',hc='#8a2a18',fit='gown',top='#c22a55',dots='#ffd98a',trim='#f3bf4a',bw=42,ear='#f5c04a',flower=1),
 seller=dict(sk=G_,hat='cap',hatc='#2f7fb0',hair='sides',hc='#3a1d12',stub=1,fit='shirt',top='#e88a2a',btn='#fff1d6',pants='#4a5a3a',bw=47),
 dj=dict(sk=A_,hair='curly',hc='#1f1210',gl='dark',must='thin',mc='#1f1210',fit='track',top='#17a2a0',pants='#5a2a9a',shoe='#ffffff',bw=46,band='#ff4f93'),
 n1=dict(sk=C_,j=34,hair='short',hc='#1f1210',must='thick',mc='#1f1210',fit='shirt',top='#5b8a4a',bw=50,pants='#4a4038'),
 n2=dict(sk=B_,fem=1,hij='#2f9c96',hij2='#c8efe6',fit='gown',top='#a8432f',trim='#f3bf4a',bw=44),
 n3=dict(sk=A_,hat='wool',hatc='#a8302a',fit='gala',top='#8a9aa6',vs='#e9eef0',trim='#4a5a66',brc='#8a8078',must='thick',mc='#9a9088',bw=46),
 n4=dict(sk=G_,fem=1,hair='curly',hc='#3a1a14',fit='tee',top='#f0a33a',pants='#7a2c50',short=1,bw=38,ear='#fff1d6'),
 n5=dict(sk=B_,hair='slick',hc='#6a3a1a',beard='#6a3a1a',brc='#5a3016',fit='shirt',top='#3a5a9a',bw=46,pants='#3a4048'),
 n6=dict(sk=C_,hair='fade',hc='#1a1010',fit='tee',top='#d9452e',stripe='#f6e9d0',short=1,bw=42,pants='#33415a',shoe='#f0f0ea'),
 groom=dict(sk=A_,hair='slick',hc='#1f1210',stub=1,fit='suit',top='#23263a',tie='bow',pants='#1c1f30',shoe='#15121a',bw=48,rose=1),
 bride=dict(sk=F_,fem=1,hair='updo',hc='#4a2014',fit='bride',top='#fffdf8',trim='#e6c25a',bw=38,ear='#f7e6b0',lip='#c9303c',veil=1),
 amthal=dict(sk=C_,fem=1,hij='#2a2030',hij2='#f0a32e',fit='gown',top='#d13a6a',trim='#f3bf4a',dots='#ffd98a',bw=52,ear='#f5c04a',pom=1),
 beg=dict(sk=G_,hat='wool',hatc='#7a6a55',beard='#cfc8c0',brc='#b8b0a8',fit='gala',top='#8a7a60',trim='#5b4a38',bw=42),
 hawi=dict(sk=C_,hat='fez',hatc='#b0202a',must='thick',mc='#1f1210',fit='suit',top='#6a2a8a',tie='bow',pants='#2a1a3a',bw=46,hair='short',hc='#1f1210'),
 drum=dict(sk=G_,hat='imma',hatc='#f7ecd0',must='thick',mc='#2a1512',fit='gala',top='#f3e6cc',trim='#a8302a',bw=48),
 miz=dict(sk=C_,hat='imma',hatc='#f7ecd0',must='thin',mc='#2a1512',fit='gala',top='#3f7a5a',trim='#f3bf4a',bw=46),
 kid=dict(sk=A_,hair='short',hc='#2e1510',fit='tee',top='#d9452e',short=1,pants='#2f6f9c',bw=34),
)
def man(s,k,mood='a',ry=0,pose=None,sit=False,hat=True,look=(0,0),ht=0,legs=0.):
    o=k if isinstance(k,dict) else K[k];p=pose or {};fem=o.get('fem');m=lambda c,r=.55,sp=.035,**q:s.mat(c,None,r,sp,**q)
    sk=m(o['sk'],.5,.03);skd=s.mat('#%02x%02x%02x'%tuple(int(int(o['sk'][i:i+2],16)*f) for i,f in((1,.86),(3,.72),(5,.68))),None,.5,.03);ink=m('#23100e',.4,.05);wh=m('#fffaf0',.2,.05)
    s.push(0,0,0,ry);dy=-22 if sit else 0;bw=o['bw'];fit=o['fit'];top=o['top']
    if o.get('stripe'):tm=s.mat(top,o['stripe'],.8,.01,0,12,(8.5,0,0,0))
    elif o.get('vs'):tm=s.mat(top,o['vs'],.8,.01,0,14,(11,0,0,0))
    elif o.get('dots'):tm=s.mat(top,o['dots'],.6,.03,0,13,(13,.035,0,0))
    else:tm=m(top,.75,.015)
    sl=m(o.get('sl',top),.75,.015) if not o.get('stripe') else m(top,.75,.015)
    pm=m(o.get('pants','#33415a'),.8,.012);sh=m(o.get('shoe','#3a2018'),.3,.05);tr=m(o.get('trim','#f3bf4a'),.4,.08)
    gown=fit in('gown','gala','bride');hip=78+dy
    # رجلين
    if not gown:
        for q in(-1,1):
            X=q*bw*.44
            if sit:
                s.link((X,hip+4,0),(X*1.12,hip-1,34),16,14.5,pm);s.link((X*1.12,hip-2,34),(X*1.1,14,36),14,11,pm);s.ell(X*1.12,8,43,12,8,19,sh)
            else:
                dz=q*legs*20;s.link((X,hip,0),(X,13,dz),16.5,12,pm);s.ell(X*1.05,8,dz+8,12.5,8.5,20,sh)
        s.grp([s.ell(-bw*.3,hip+3,0,bw*.62,17,24,pm),s.ell(bw*.3,hip+3,0,bw*.62,17,24,pm)],8)
    else:
        f=bw*(1.18 if fit=='gown' else 1.02)
        if sit:
            s.grp([s.cap(0,hip+8,2,bw*.86,bw*.7,14,tm),s.cap(-bw*.36,hip+2,18,22,21,10,tm,(80,0,0)),s.cap(bw*.36,hip+2,18,22,21,10,tm,(80,0,0)),s.cyl(0,(hip+6)/2+2,30,f*.98,f*.82,(hip+4)/2,tm,9)],10)
            s.tor(0,8,30,f*.93,2.6,tr)
        elif fit=='bride':
            s.cyl(0,54,0,86,28,52,tm,8);[s.tor(0,y,0,r,4,m('#ffffff',.8,.02)) for y,r in((8,84),(34,69),(60,54))]
        else:
            s.cyl(0,50,0,f*1.02,bw*.72,48,tm,8);s.tor(0,9,0,f*.96,3,tr)
        if not sit:
            for q in(-1,1):s.ell(q*bw*.4,6,f*.62,12,8,18,sh)
    # جسم
    y=dy;tor=[s.cap(0,120+y,0,bw*.80,bw*.86,26,tm),s.ell(-bw*.62,158+y,-1,16,15,17,tm),s.ell(bw*.62,158+y,-1,16,15,17,tm),s.ell(0,100+y,3,bw*(.86 if not fem else .8),26,29,tm)]
    for i in tor[:1]: pass
    s.grp(tor,12);Zf=bw*.86
    if not gown and not sit: s.cyl(0,84+y,2,bw*.88,bw*.80,11,m(top,.75,.015) if fit!='vest' else tm,4)
    s.cap(0,176+y,0,15,14,10,skd)
    if fit=='vest':
        v=m(o['vest'],.6,.04);[s.cap(q*18,118+y,9,bw*.68,bw*.66,27,v) for q in(-1,1)];s.box(0,120+y,Zf-2,2.2,44,4.5,ink,2);[s.ell(0,h+y,Zf+3,3,3,2.4,tr) for h in(98,112,126)]
    if fit=='suit':
        w=m('#fff6e2',.7,.02);s.box(0,146+y,Zf*.78,11,23,9,w,5);[s.box(q*13,146+y,Zf*.86,6.5,25,5,m(top,.7,.03),3,(0,q*20,q*-18)) for q in(-1,1)];[s.ell(0,h+y,Zf+1,2.4,2.4,2,ink) for h in(98,110)]
        if o.get('tie')=='bow': [s.ell(q*8,165+y,Zf*.86+6,8,6,4,m('#c42a3a')) for q in(-1,1)]
        elif o.get('tie'): s.box(0,146+y,Zf+3,4.5,20,2.5,m(o['tie']),2)
        if o.get('rose'): s.ell(-24,150+y,Zf*.86,7,7,6,m('#ffd9e0'));s.ell(-24,150+y,Zf*.86+4,3.5,3.5,4,m('#e0607a'))
    if fit in('shirt',): [s.box(q*9,170+y,20,9,5,9,m(top,.6,.03),3,(0,q*-25,q*-22)) for q in(-1,1)];[s.ell(0,h+y,Zf+.5,2.3,2.3,1.8,m(o.get('btn','#fff1d6'))) for h in(96,112,128,144)]
    if fit=='track':
        a,b=m('#ff4f93',.6,.04),m('#ffe36a',.6,.04);s.grp([s.cap(0,143+y,0,bw*.875,bw*.9,7,a)],1);s.tor(0,129+y,0,bw*.78,5,b);s.box(0,122+y,Zf+1.5,1.8,40,1.5,m('#e6e8ee',.2,.4),1)
    if gown and o.get('trim'):
        s.tor(0,170+y,2,19,3,tr)
        if fit=='gala': s.box(0,142+y,Zf-1.5,3.6,24,3,tr,2);[s.ell(0,h+y,Zf+1.6,2.2,2.2,1.6,wh) for h in(130,144,156)]
        if fit=='bride': s.tor(0,104,0,31,3,tr)
    if o.get('apron'): s.grp([s.cap(q*9,104+y,9,bw*.66,bw*.62,26,m(o['apron'],.8,.01)) for q in(-1,1)],14);s.box(0,100+y,Zf+4.5,14,10,1.8,m('#e2cf9f',.8,.01),2);[s.link((q*18,134+y,Zf-4),(q*15,168+y,16),3.4,3.4,m(o['apron'],.8,.01)) for q in(-1,1)]
    # دراعات
    for q,n in((-1,'l'),(1,'r')):
        e,h=p.get(n,((q*(bw+24),112,8),(q*(bw+6),76,20)));S0=(q*bw*.78,156+y,0);e=(e[0],e[1]+y,e[2]);h=(h[0],h[1]+y,h[2])
        s.link(S0,e,13.5,12,sl);s.link(e,h,(9.5 if o.get('short') else 12),(8.5 if o.get('short') else 10),sk if o.get('short') else sl);H=np.array(h);d=H-np.array(e);d=d/np.linalg.norm(d);c=H+d*8;s.grp([s.ell(*c,11,11,10,sk)]+[s.cap(*(c+d*9+np.array([w,0,w*.3])),3.6,3.2,4,sk,(0,0,0)) for w in(-6,-2,2,6)]+[s.ell(*(c+np.array([-q*8,3,3])),4.5,7,4.5,sk)],3)
    # راس
    s.push(0,184+y,2,look[0],look[1],ht);W=o.get('w',43);j=o.get('j',28);ch=o.get('ch',0);cy=46
    hd=[s.ell(0,cy+4,0,W,44,40,sk),s.ell(0,cy-22,5,j+6,27+ch,29,sk),s.ell(-20,cy-12,17,17,16,16,sk),s.ell(20,cy-12,17,17,16,16,sk)];s.grp(hd,12)
    if not o.get('hij'): [s.ell(q*(W+1),cy-3,-2,7,13,9,sk) for q in(-1,1)];[s.ell(q*(W+3.5),cy-3,1,3.5,8,5,skd) for q in(-1,1)]
    nz=m('#%02x%02x%02x'%tuple(min(255,int(int(o['sk'][i:i+2],16)*f)) for i,f in((1,1.02),(3,.84),(5,.80))),.42,.045)
    if fem: s.grp([s.ell(0,cy-8,40,6,7,8,nz),s.cap(0,cy,37,3,5,6,nz)],5)
    elif o.get('nose')=='hook': s.grp([s.ell(0,cy-13,44,8,8,10,nz),s.cap(0,cy,40,7,5,9,nz,(18,0,0)),s.ell(0,cy-19,40,6,6,6,nz)],6)
    else: s.grp([s.ell(0,cy-11,45,11.5,10,11,nz),s.ell(-9,cy-13,39,6,6,7,nz),s.ell(9,cy-13,39,6,6,7,nz),s.cap(0,cy+2,38,7,5,9,nz)],5)
    ey=cy+5;ek=o.get('eye') or 'open'
    if mood=='h':ek='happy'
    br=m(o.get('brc') or o.get('hc') or '#2a1512',.7,.02)
    for q in(-1,1):
        X=q*16.5
        if ek=='happy':
            P=[(X+a,ey-1+5.5*(1-(a/9.5)**2),39.6-abs(X+a)*.2) for a in(-9.5,-5,0,5,9.5)];[s.link(P[i],P[i+1],2.1,2.1,ink) for i in range(4)]
        else:
            s.ell(X,ey,30.5,10.5,11.5,9,wh);dx,dyy=p.get('eye',(1.5,-.5));s.ell(X+dx,ey+dyy,37.6,5.8,6.2,3,m('#5b2c12',.15,.06));s.ell(X+dx,ey+dyy,39.2,3.3,3.6,2.2,m('#120807',.1,.08));s.ell(X+dx-1.8,ey+dyy+2.4,41,1.3,1.4,.9,s.mat('#ffffff',emi=1.6))
            s.grp([s.ell(X,ey+(5.5 if mood!='m' else 7),30.6,11.6,9.5 if mood!='m' else 9.8,9.4,m('#a85a6a',.5,.03) if fem else skd)],1) if (fem or mood=='m') else None
            if fem: s.link((X-9*1,ey+4.5,38),(X+9,ey+4.5,38),1.5,1.5,ink);s.link((X+q*9,ey+4.5,37),(X+q*14,ey+8,33),1.4,.8,ink)
        ti=(5 if mood=='m' else -2)*1.;by=ey+17;r=2.4 if fem else 3.8;s.link((X-q*9,by-ti,38.5),(X+q*1,by+2.5,38),r,r,br);s.link((X+q*1,by+2.5,38),(X+q*11,by-1+ti*.4,31.5),r,r*.7,br)
    lip=m(o.get('lip','#c42f35'),.25,.06) if fem else None;my=cy-29;mr=m('#4a0c12',.5,.02);op=p.get('mouth') or ({'a':'smile','m':'frown','h':'grin'}[mood])
    if op in('grin','sing'):
        a,b=(16,9.5) if op=='grin' else (9.5,11.5);z0=31
        if lip:s.ell(0,my,z0-1,a+3.5,b+3,8,lip)
        s.ell(0,my,z0,a,b,8.6,mr);s.ell(0,my+b*.45,z0+2.6,a*.82,b*.42,6.6,wh);s.ell(0,my-b*.5,z0+3,a*.55,b*.35,5.5,m('#e0574a',.4,.03))
    else:
        f=-1 if op=='frown' else 1;P=[(a,my-f*4.5*(1-(a/13)**2)+f*2,37.5-abs(a)*.28) for a in(-13,-7,0,7,13)];[s.link(P[i],P[i+1],2.7 if lip else 1.8,2.7 if lip else 1.8,lip or mr) for i in range(4)]
    if o.get('stub'):s.grp([s.ell(0,cy-27,6,j+5.5,21,28.8,s.mat(o['sk'],'#6a4a3a',.8,.01,0,9))],1)
    if o.get('must')=='thick':[s.link((q*2,cy-20,41),(q*20,cy-24,33),6,3.6,m(o['mc'],.8,.01)) for q in(-1,1)]
    if o.get('must')=='thin':[s.link((q*2,cy-20,40),(q*17,cy-23,34),2.8,1.8,m(o['mc'],.8,.01)) for q in(-1,1)]
    if o.get('beard'):
        b=s.mat(o['beard'],'#%02x%02x%02x'%tuple(int(int(o['beard'][i:i+2],16)*.7) for i in(1,3,5)),.9,.01,0,9);s.grp([s.ell(0,cy-42,14,j+3,20,24,b)]+[s.ell(q*30,cy-24,8,12,22,18,b) for q in(-1,1)]+[s.ell(q*20,cy-38,15,14,16,18,b) for q in(-1,1)],7);[s.link((q*2,cy-19,41),(q*18,cy-25,35),5,4,b) for q in(-1,1)]
    hm=s.mat(o.get('hc','#2a1512'),'#%02x%02x%02x'%tuple(min(255,int(int(o.get('hc','#2a1512')[i:i+2],16)*1.5)+6) for i in(1,3,5)),.45,.05,0,9);H=o.get('hair')
    if H=='curly':
        random.seed(4);g=[]
        for a in range(46):
            u=random.uniform(-.15,1);t=random.uniform(0,6.283);c=math.sqrt(1-min(1,u*u));x,yy,z=c*math.cos(t),u,c*math.sin(t)
            if z>.35 and yy<.62: continue
            if yy<.05 and z>-.1: continue
            g.append(s.ell(x*(W+3),cy+8+yy*46,z*42-4,13,13,13,hm))
        s.grp(g,4)
        if fem: [s.ell(q*(W+2),cy-4,-10,12,17,14,hm) for q in(-1,1)]
    if H in('short','slick','fade'):
        g=[s.ell(0,cy+14,-7,W+4,39,40,hm),s.ell(0,cy+43,8,W-7,13,27,hm)]
        if H=='slick':g+=[s.ell(-10,cy+47,14,28,12,22,hm),s.ell(16,cy+42,16,22,11,20,hm)]
        if H=='short':g+=[s.ell(x,cy+41,25,12,9,11,hm) for x in(-24,-8,9,25)]
        if H=='fade':g=[s.ell(0,cy+36,-2,W-2,22,38,hm)]
        s.grp(g,5);[s.ell(q*(W-1),cy+8,2,4,14,11,hm) for q in(-1,1)] if H!='fade' else 0
    if H=='sides': s.grp([s.ell(q*(W-2),cy+2,-10,9,20,24,hm) for q in(-1,1)]+[s.ell(0,cy-2,-27,34,20,14,hm)],6)
    if H=='bob': s.grp([s.ell(0,cy+14,-8,W+7,41,42,hm),s.ell(-W+1,cy-18,-4,15,36,24,hm),s.ell(W-1,cy-18,-4,15,36,24,hm),s.ell(0,cy-15,-24,38,34,18,hm),s.ell(-16,cy+37,24,22,11,15,hm,(0,0,20)),s.ell(17,cy+38,23,21,10,15,hm,(0,0,-20))],6)
    if H=='updo': s.grp([s.ell(0,cy+13,-8,W+4,39,40,hm),s.ell(-14,cy+39,17,24,11,19,hm,(0,0,20)),s.ell(17,cy+39,16,22,11,19,hm,(0,0,-20))],6);s.grp([s.ell(0,cy+66,-8,21,18,20,hm),s.ell(-10,cy+74,-6,12,12,13,hm),s.ell(11,cy+73,-6,12,12,13,hm)],5)
    if o.get('flower'): [s.ell(34+6.5*math.cos(a),cy+36+6.5*math.sin(a),20,6,6,5,m('#ff5f7a')) for a in(0,1.26,2.5,3.77,5.03)];s.ell(34,cy+36,24,4,4,4,m('#f5c04a'))
    if o.get('band'): s.grp([s.tor(0,cy+25,-1,W-2,6.5,m(o['band'],.7,.03),(8,0,0))],1);s.tor(0,cy+25,-.5,W+2.2,2.8,m('#ffe36a',.7,.03),(8,0,0))
    if o.get('hij'):
        c=m(o['hij'],.85,.02);s.grp([s.ell(0,cy+10,-9,W+9,46,43,c),s.ell(0,cy-24,-14,W+5,42,36,c),s.ell(-W+2,cy-14,3,13,38,22,c),s.ell(W-2,cy-14,3,13,38,22,c),s.ell(0,cy+44,12,34,14,26,c),s.ell(0,-14,6,W+4,20,35,c),s.ell(0,-10,24,27,15,15,c)],9)
        if o.get('hij2'):s.grp([s.link((-31,cy+24,26),(-14,cy+36,33),4,4,m(o['hij2'],.8,.02)),s.link((-14,cy+36,33),(14,cy+36,33),4,4,m(o['hij2'],.8,.02)),s.link((14,cy+36,33),(31,cy+24,26),4,4,m(o['hij2'],.8,.02))],4)
        if o.get('pom'):[s.ell(38*math.sin(a),cy+38*math.cos(a)+6,33*math.cos(a*.7)+3,5.5,5.5,5.5,m(q)) for a,q in((-1.1,'#ff5f7a'),(-.7,'#3fd0c4'),(-.25,'#ffd34d'),(.25,'#ff5f7a'),(.7,'#3fd0c4'),(1.1,'#ffd34d'))]
    ht_=o.get('hat') if hat else None;hc=o.get('hatc')
    if ht_=='imma': c=m(hc,.9,.01);s.grp([s.ell(0,cy+42,-4,W+1,22,41,c)]+[s.tor(0,cy+33+i*8.5,-3,W+2-i*5,9.5-i,c,(8-i*7,0,(i%2*2-1)*7)) for i in range(4)],3)
    if ht_=='cap': c=m(hc,.7,.03);s.grp([s.ell(0,cy+30,-4,W+4,31,43,c)],1);s.box(0,cy+31,42,27,2.6,18,m(hc,.6,.04),2.5,(10,0,0));s.box(0,cy+42,33,13,9,3,m('#fff1d6'),2,(-35,0,0))
    if ht_=='wool': c=s.mat(hc,'#%02x%02x%02x'%tuple(min(255,int(int(hc[i:i+2],16)*1.35)+10) for i in(1,3,5)),.95,.01,0,12,(9,0,0,0));s.grp([s.ell(0,cy+33,-4,W+4,32,43,c)],1);s.tor(0,cy+28,-3,W+1,7,m(hc,.95,.01),(6,0,0));s.ell(0,cy+68,-5,9,8,9,m('#fff1d6',.9,.01))
    if ht_=='fez': s.cyl(0,cy+52,-3,31,25,17,m(hc,.8,.02),3);s.link((0,cy+69,-3),(26,cy+58,4),1.2,1.2,ink);s.ell(27,cy+50,5,4,9,4,ink)
    if o.get('ear'): [s.ell(q*(W+(3 if not o.get('hij') else 6)),cy-22,6,4,8,4,m(o['ear'],.2,.3)) for q in(-1,1)]
    g=o.get('gl')
    if g=='dark': [s.box(q*16.5,ey,39,13,10,3,m('#17121c',.08,.1),5,(0,q*12,0)) for q in(-1,1)];s.link((-5,ey+4,42),(5,ey+4,42),1.6,1.6,ink);[s.link((q*29,ey+3,36),(q*(W+3),ey+2,2),1.6,1.6,ink) for q in(-1,1)]
    elif g: G=m(g,.2,.2);[s.tor(q*16.5,ey,41,13.5,1.7,G,(90,0,q*0)) for q in(-1,1)];s.link((-3,ey+1,43),(3,ey+1,43),1.6,1.6,G);[s.link((q*30,ey+2,39),(q*(W+3),ey+2,2),1.4,1.4,G) for q in(-1,1)]
    if o.get('veil'):
        v=m('#f6f1f4',.9,.02);s.grp([s.ell(0,cy+34,-16,W-4,24,30,v),s.ell(0,cy-20,-40,W+8,62,12,v),s.ell(0,-70,-52,W+20,80,12,v)],14);s.tor(0,cy+44,6,28,3,m('#ffd97a',.15,.5),(10,0,0));[s.ell(x,cy+53,32-abs(x)*.4,3.6,6,3.6,m('#ffe9a8',.15,.5)) for x in(-20,-10,0,10,20)]
    s.pop();s.pop()
def shot(fn,w,h,x0,y0,sc,spp=28,pit=13,ex=1.0,cat=False,light='soft'):
    s=Sc();s.light(light);fn(s)
    return tone(s.render(w,h,x0,y0,sc,spp,4,pit),ex*.84,.93)
if __name__=='__main__':
    ks=list(K);W=Image.new('RGBA',(8*190,3*330),(190,140,100,255))
    for i,k in enumerate(ks):
        im=shot(lambda s:man(s,k,'amh'[i%3],ry=18 if i%2 else -18),190,330,-95,-318,1,20);W.alpha_composite(im,(i%8*190,i//8*330))
    W.save('out/_men.png')
