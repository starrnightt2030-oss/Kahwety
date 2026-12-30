from env import *
import env,sys,time
GD=dict(asl='fol',hlw='khz',fsk='smk',fkh='att',mnj='khod',atr='att',sma='smk',mbl='mak',kshk='fol',kbd='fol',trz='hal',khs='att',blh='khz',ztn='att',hmm='khz',bzr='hal',ghs='mak',qmr='khod',klm='hal',frk='hal',alb='att',krk='att',twb='att',mlh='ays')
_g=env.goods
env.goods=lambda s,k,x,y,z,w:_g(s,GD.get(k,k),x,y,z,w)
def water(s,x0,x1,y0,y1,c,c2,night): s.box((x0+x1)/2,-8,(Z(y0)+Z(y1))/2,(x1-x0)/2,2,(Z(y1)-Z(y0))/2,s.mat(c if not night else '#1f4a7a',c2 if not night else '#16305a',.12,.09,0,9),.4)
def land(s,x0,x1,y0,y1,c,c2,pat=9,q=(0,0,0,0)): s.box((x0+x1)/2,-6,(Z(y0)+Z(y1))/2,(x1-x0)/2,4,(Z(y1)-Z(y0))/2,s.mat(c,c2,.95,.008,0,pat,q),.5)
def pyramid(s,x,z,b,n=16,c='#e0b878',c2='#b88a4c',h=.62):
    m=s.mat(c,c2,.9,.01,0,2,(11,99,0,0));t=b*2*h/n
    for i in range(n):w=b*(1-i/n);s.box(x,t*(i+.5)-4,z,w,t/2,w,m,.8)
def felucca(s,x,y,k=1.,c='#f4ecd8'):
    z=Z(y);w=s.mat('#8a4a24','#5a2a12',.4,.04,0,1);s.grp([s.ell(x,0,z,30*k,8*k,10*k,w),s.ell(x,3*k,z,22*k,6*k,8*k,w)],3);s.link((x-4*k,4,z),(x-4*k,58*k,z),1.4*k,1*k,s.mat('#6b3a1c'));s.link((x-24*k,14*k,z),(x+20*k,86*k,z),1*k,.7*k,s.mat('#6b3a1c'))
    for i in range(12):
        u=i/11;w=(1-u)*20*k+1.5;s.box(x-20*k+u*38*k+w*.6,14*k+u*66*k,z,w,3.6*k,.7,s.mat(c,None,.9,.01),.6)
def boat(s,x,y,c,k=1.):
    z=Z(y);s.grp([s.ell(x,0,z,26*k,8*k,9*k,s.mat(c,None,.3,.06)),s.ell(x+4,4*k,z,20*k,6*k,7*k,s.mat(c,None,.3,.06))],3);s.box(x-2,14*k,z,9*k,8*k,6*k,s.mat('#fbf6ea',None,.4,.05),2);s.box(x-2,16*k,z+6.2*k,6*k,3*k,.8,s.mat('#2a4a5a',None,.05,.1),.5);s.link((x-10*k,10,z),(x-10*k,40*k,z),.9,.7,s.mat('#5b3a20'))
def ship(s,x,y,k=1.):
    z=Z(y);h=s.mat('#b8352a',None,.35,.05);s.box(x,10*k,z,92*k,14*k,17*k,h,5);s.box(x,24*k,z,94*k,2.4*k,18*k,s.mat('#f0e6d0',None,.5,.04),1)
    for i in range(9):
        for j in range(1+(i*7)%3+1):s.box(x-66*k+i*14.5*k,32*k+j*11*k,z,6.6*k,5.2*k,14*k,s.mat(['#2f7fb0','#e0a13a','#3f9a5a','#c9402f','#e8e2d2','#8a5ab0'][(i*3+j)%6],None,.45,.05,0,0),.8)
    s.box(x+76*k,46*k,z,10*k,24*k,14*k,s.mat('#fbf6ea',None,.4,.05),2);s.box(x+75*k,60*k,z+14.4*k,9*k,3*k,.6,s.mat('#2a4a5a',None,.05,.1),.4);s.cyl(x+80*k,78*k,z,5*k,5*k,9*k,h,1)
def mosque(s,x,y,k=1.,c='#efe2c4',night=0,dome='#3f9a7a'):
    z=Z(y);m=s.mat(c,'#cdb88c',.85,.015,0,4);g=s.mat(dome,None,.3,.08);gd=s.mat('#e6b24a',None,.2,.45);s.box(x,40*k,z,62*k,42*k,30*k,m,2);s.box(x,84*k,z,66*k,3*k,33*k,m,1.5);[s.box(x-54*k+i*18*k,90*k,z+30*k,5*k,5*k,3*k,m,2) for i in range(7)]
    s.cyl(x,92*k,z,30*k,30*k,8*k,m,1);s.ell(x,102*k,z,31*k,34*k,31*k,g);s.link((x,134*k,z),(x,150*k,z),1.4*k,1*k,gd);s.tor(x,156*k,z,5*k,1.2*k,gd,(90,0,0));dr=s.mat('#ffca70',emi=1.3) if night else s.mat('#5b3a24','#3a2212',.5,.03,0,1)
    for i in(-1,0,1):X=x+i*36*k;s.box(X,28*k,z+30*k,11*k,28*k,1.6,dr,1);s.cyl(X,56*k,z+30*k,11*k,11*k,1.6,dr,.5,(90,0,0))
    X=x+82*k;s.box(X,40*k,z,13*k,44*k,13*k,m,1.5);s.box(X,86*k,z,17*k,3*k,17*k,m,1);s.cyl(X,122*k,z,9*k,8*k,34*k,m,1);s.cyl(X,158*k,z,14*k,14*k,3*k,m,1);s.cyl(X,174*k,z,6.5*k,6*k,14*k,m,1);s.ell(X,192*k,z,8*k,12*k,8*k,g);s.link((X,202*k,z),(X,214*k,z),1.2*k,.9*k,gd)
    if night:s.lamp(x,70*k,z+60,6,'#ffb45a',9000);s.lamp(X,150*k,z+24,5,'#8affc0',5000)
def column(s,x,z,h,r,m,cap):
    s.cyl(x,4,z,r*1.35,r*1.25,4,m,1);s.cyl(x,h/2+6,z,r,r*.86,h/2,m,1);[s.tor(x,h*q,z,r*.95,1.6,cap) for q in(.82,.87,.92)];s.cyl(x,h+16,z,r*.8,r*1.6,11,s.mat('#d99a5a','#3f8a7a',.7,.02,0,12,(5,0,0,0)),2);s.box(x,h+30,z,r*1.1,4,r*1.1,m,1)
def temple(s,x,y,k=1.,ob=1,night=0,cols=1):
    z=Z(y);m=s.mat('#c98f58','#99653a',.9,.01,0,2,(17,9,0,0));c=s.mat('#c9743a',None,.7,.02);n=12
    for q in(-1,1):
        for i in range(n):u=i/n;s.box(x+q*(58-u*3)*k,(i+.5)*11*k,z,(42-u*9)*k,5.6*k,(20-u*6)*k,m,.8)
        s.box(x+q*55*k,136*k,z,38*k,4*k,17*k,m,2);[s.box(x+q*(40+j*14)*k,(40+i*30)*k,z+(19-i*2)*k,3*k,9*k,1.4,s.mat('#b06a34',None,.8,.01),1.2) for j in range(3) for i in range(3)]
        if cols:column(s,x+q*116*k,z+18,86*k,10*k,m,c)
    s.box(x,80*k,z-4,20*k,10*k,12*k,m,1.5);s.ell(x,84*k,z+9*k,9*k,9*k,2,s.mat('#e6b24a',None,.2,.4));[s.box(x+q*17*k,84*k,z+9*k,11*k,3.4*k,1.6,s.mat('#3f8fb0'),1,(0,0,q*8)) for q in(-1,1)]
    for q in((-1,) if ob==1 else (-1,1)) if ob else ():s.box(x+q*31*k,8*k,z+36,11*k,8*k,11*k,m,1);[s.box(x+q*31*k,(20+i*12)*k,z+36,(7.4-i*.35)*k,6.2*k,(7.4-i*.35)*k,s.mat('#d99a72','#b8744a',.6,.03,0,4),.6) for i in range(11)];s.ell(x+q*31*k,150*k,z+36,3.4*k,7*k,3.4*k,s.mat('#e6b24a',None,.2,.45))
    if night:[s.lamp(x+q*70*k,20,z+60,6,'#ffb050',12000) for q in(-1,1)]
def nubia(s,x,y,w,c,d,night,h=62):
    z=Z(y);m=s.mat(c,'#%02x%02x%02x'%tuple(int(int(c[i:i+2],16)*.86) for i in(1,3,5)),.9,.012,0,4);p=s.mat(d,None,.8,.015);wh=s.mat('#fbf4e2',None,.85,.012);s.box(x,h/2,z-26,w,h/2,28,m,3);s.cyl(x-w*.4,h+2,z-26,w*.42,w*.42,5,m,1);s.ell(x-w*.4,h+4,z-26,w*.42,w*.5,w*.42,wh);s.box(x+w*.45,h+8,z-26,w*.5,8,24,m,3);[s.box(x+w*.1+i*w*.17,h+20,z-4,4,5,4,wh,1.4) for i in range(5)]
    s.box(x,20,z+2,10,20,1.4,p,1);s.cyl(x,40,z+2,10,10,1.4,p,.5,(90,0,0));[s.box(x+q*w*.58,34,z+2,7,8,1.4,s.mat('#ffca70',emi=1.4) if night else p,1.4) for q in(-1,1)];[s.box(x-w+7+i*13,h-7,z+2,4,4,1.2,s.mat([d,'#ffffff','#f0c23a','#e0577a'][i%4],None,.8,.02),.8,(0,0,45)) for i in range(int(w*2/13))]
    if night:s.lamp(x,50,z+34,5,'#ffb45a',4200)
def saqia(s,x,y,k=1.):
    z=Z(y);w=s.mat('#8a5a34','#5b3a20',.75,.02,0,1);R=44*k;s.tor(x,R+6,z,R,3.4*k,w,(90,0,0));s.tor(x,R+6,z,R*.72,2.4*k,w,(90,0,0))
    for i in range(12):a=i*math.pi/6;s.link((x,R+6,z),(x+R*math.cos(a),R+6+R*math.sin(a),z),2*k,2*k,w);s.box(x+R*1.06*math.cos(a),R+6+R*1.06*math.sin(a),z,7*k,3*k,8*k,w,1,(0,0,math.degrees(a)))
    s.cyl(x,R+6,z,6*k,6*k,9*k,w,1,(90,0,0));[s.link((x+q*26*k,0,z+q2*13*k),(x,R+6,z+q2*13*k),3.4*k,3*k,w) for q in(-1,1) for q2 in(-1,1)]
def tower(s,x,y,k=1.):
    z=Z(y);m=s.mat('#c99a66','#a87644',.95,.008,0,4)
    for a,b,h in((0,0,150),(46,-10,122)):
        s.cyl(x+a*k,(h*.5)*k,z+b,22*k,13*k,h*.5*k,m,3);s.ell(x+a*k,h*k,z+b,13*k,12*k,13*k,m);[s.ell(x+a*k+(17-j*2)*k*math.sin(t),(h*(.45+j*.17))*k,z+b+(17-j*2)*k*math.cos(t),2.8*k,3.4*k,2.8*k,s.mat('#2a1810')) for j in range(4) for t in(-.9,-.3,.3,.9)];[s.link((x+a*k-20*k,h*q*k,z+b+4),(x+a*k+20*k,h*q*k,z+b+4),1.1*k,1.1*k,s.mat('#6b4426')) for q in(.4,.6,.8)]
    [s.ell(x+q,(156+abs(q)*.2)*k,z+4,4,3,5,s.mat('#f4f0ea',None,.7,.02)) for q in(-6,4)]
def field(s,x0,x1,trees='#3f8f3a',fruit_=None,y0=96):
    land(s,x0,x1,y0,222,'#7ab84a','#4f8f34')
    for i in range(8):
        y=112+i*13.5
        if y>y0:s.box((x0+x1)/2,0,Z(y),(x1-x0)/2-4,3.4,4.6,s.mat(['#5fa83f','#8ac850'][i%2],'#3f8030',.9,.01,0,9),2.6)
    random.seed(int(x0)+5)
    if fruit_:
        for i in range(7):
            x=x0+20+i*(x1-x0-40)/6;y=130+(i*37)%60;z=Z(y);s.link((x,0,z),(x,26,z),3.6,2.8,s.mat('#6b4426'));s.grp([s.ell(x+random.uniform(-10,10),38+random.uniform(-6,10),z+random.uniform(-8,8),14,13,14,s.mat(trees,'#2a6a2c',.7,.02,0,9)) for _ in range(5)],4);[s.ell(x+random.uniform(-17,17),36+random.uniform(-8,14),z+14+random.uniform(-2,4),3.4,3.4,3.4,s.mat(fruit_,None,.35,.05)) for _ in range(9)]
def mount(s,x0,x1,y,c,c2,seed=1,h=120):
    random.seed(seed);m=s.mat(c,c2,.95,.008,0,4);n=int((x1-x0)/34);s.grp([s.ell(x0+(i+.5)*(x1-x0)/n,-10,Z(y)-random.uniform(0,40),random.uniform(34,56),h*random.uniform(.55,1.15),random.uniform(30,44),m) for i in range(n)],7)
def umbrella(s,x,y,c):
    z=Z(y);s.link((x,0,z),(x,42,z),1.4,1.2,s.mat('#f4ecd8'));[s.box(x+11*math.cos(a),42,z+11*math.sin(a),12,1.2,6.4,s.mat(c if i%2 else '#fff8ea',None,.8,.01),1,(0,-math.degrees(a),-16)) for i,a in enumerate([k*math.pi/4 for k in range(8)])];s.box(x+18,8,z+6,15,2,7,s.mat('#fff8ea'),1.4,(0,0,10))
def dune(s,x0,x1):
    land(s,x0,x1,80,222,'#ecc88a','#d8a860',4);s.grp([s.ell(x0+20+i*(x1-x0)/6,-14,Z(110+(i*41)%70),60,30+i%3*8,34,s.mat('#eccb90','#d8aa64',.95,.006,0,4)) for i in range(7)],12)
def light_h(s,x,y,k=1.,night=0):
    z=Z(y);[s.cyl(x,(12+i*24)*k,z,(15-i*1.3)*k,(13.8-i*1.3)*k,12*k,s.mat('#d9402e' if i%2 else '#fbf6ea',None,.5,.04),.6) for i in range(7)];s.cyl(x,172*k,z,11*k,11*k,2.4*k,s.mat('#2a3440'),1);s.cyl(x,182*k,z,6.4*k,6.4*k,8*k,s.mat('#ffe9a0',emi=5 if night else 1.1),1);s.ell(x,192*k,z,8*k,6*k,8*k,s.mat('#d9402e'))
    if night:s.lamp(x,182*k,z+14,5,'#ffe6a0',16000)
def balloon(s,x,h,y,c,c2,k=1.):
    z=Z(y);[s.ell(x+math.sin(i*math.pi/4)*9*k,h,z+math.cos(i*math.pi/4)*9*k,19*k,30*k,19*k,s.mat(c if i%2 else c2,None,.6,.03)) for i in range(8)];s.box(x,h-44*k,z,6*k,5*k,6*k,s.mat('#8a5a34','#5b3a20',.8,.02,0,1),1.4);[s.link((x+q*5*k,h-40*k,z),(x+q*12*k,h-22*k,z),.5,.5,s.mat('#5b3a20')) for q in(-1,1)]
def whale(s,x,y):  # هيكل حوت
    z=Z(y);b=s.mat('#f4ecd8','#d8c8a0',.7,.02,0,4)
    for i in range(12):r=13*math.sin((i+1.5)/13.5*math.pi)+2;s.ell(x-60+i*11,3,z,5,3.4,3.6,b);[s.link((x-60+i*11,3,z),(x-60+i*11+3,3+r*1.5,z+q*r),1.3,.9,b) for q in(-1,1)]
    s.ell(x-78,6,z,17,7,9,b)
def shali(s,x,y,k=1.,night=0):  # شالي سيوة
    z=Z(y);m=s.mat('#c08a50','#99683a',.95,.006,0,4);dk=s.mat('#ffc26a',emi=1.2) if night else s.mat('#4a2e1a');random.seed(7)
    for i in range(16):
        a=(i%8-3.5)*21*k;l=i//8;h=(34+random.random()*26+l*46-abs(a)*.18)*k;zz=z-l*26;s.box(x+a+l*8,h/2,zz,12*k,h/2,13*k,m,4);[s.box(x+a+l*8+q*4*k,h*.7-j*14,zz+13.4*k,2,3,1,dk,.6) for q in(-1,1) for j in(0,1)]
RED=['#c9744a','#b8623c','#d08a5a','#c0704a','#d99a6a'];SAND=['#e0bc84','#d8a868','#e8caa0','#d0985c','#e6c08c'];MUD=['#c99a66','#b88654','#d4a878','#c08c58','#dcb68a'];SEA=['#f4ead6','#cfe4ea','#f6d8c0','#e4eee0','#fbe8b8'];WHT=['#fbf6ea','#eef4f4','#f8ecd8','#f4f8f4','#fdf2dc'];TOWN=['#e0b890','#d9a87a','#e6cba0','#cfb090','#dcc0a0'];NUB=['#5ab0d0','#f0c25a','#e8866a','#7ac0a0','#f4ead6']
def row(s,x0,x1,pal,sg,night,k,low=0,wid=(88,82,92,84,90)):
    x=x0;i=0;AW=['#d1452f','#5fa84f','#3f8fd0','#e0a02e','#8a5ab0','#24918a','#d9622a','#c9507a'];SG=['#a8302a','#2f7a4a','#2f5f8a','#c9702a','#5a3a7a','#2f7a74','#7a3a1c','#a83a5a'];SH=['#4f7a4a','#2f7a74','#6b3a24','#2f6a8a','#7a4a2a']
    while x<x1-40:
        w=wid[(i+k)%5];H=[266,226,288,244,258,216][(i*2+k)%6];H=[196,168,206,176,190,164][(i*2+k)%6] if low else H;a=(i*3+k)%8;building(s,x,w,H,pal[(i+k)%5],dict(n=sg[i%len(sg)],sg=SG[a],aw=AW[a],sh=SH[(i+k)%5],roof=[(14+(k*7+i*13)%20,'pigeon' if (i+k)%3==0 else 'dish')]+([(56,'tank')] if (i+k)%2 else [])),night,k*5+i+1);x+=w+3;i+=1
    return x
L0,L1=-50,268;NB='#3f98b8';NC='#2a7a9c'
def nile(s,n,a=70,b=212):water(s,L0,L1,a,b,NB,NC,n)
def grass(s,a=196,b=222):land(s,L0,L1,a,b,'#6fae48','#4a8a34')
def sand(s,a,b=222):land(s,L0,L1,a,b,'#f0d8a4','#e2c084',4)
P=lambda s,*l:[palm(s,x,Z(y),h,.7) for x,y,h in l]
GOV=dict(
 giza=dict(pal=SAND,sg=['kshk','bzr','asab'],f=lambda s,n:(land(s,L0,L1,40,222,'#e6c288','#d2a262',4),pyramid(s,96,Z(128),96),pyramid(s,214,Z(150),60),P(s,(48,214,84))),g=lambda s,n:(land(s,L0,L1,40,222,'#e6c288','#d2a262',4),pyramid(s,60,Z(150),64),P(s,(10,212,96)))),
 qalyub=dict(pal=RED,sg=['khod','fol','khz'],f=lambda s,n:field(s,L0,L1,'#4f9a3a','#ff9a2a'),g=lambda s,n:field(s,L0,L1,'#4f9a3a','#ff9a2a')),
 menof=dict(pal=RED,sg=['hmm','fol','khz'],f=lambda s,n:(field(s,L0,L1),tower(s,110,190,1.05),P(s,(66,206,110),(214,180,96))),g=lambda s,n:(field(s,L0,L1),tower(s,40,170,.8))),
 gharb=dict(pal=TOWN,sg=['hlw','trz','hlw'],f=lambda s,n:(land(s,L0,L1,70,222,'#d8c49a','#c4ac7e',11,(24,18,0,0)),mosque(s,116,168,1.02,night=n)),g=lambda s,n:(field(s,L0,L1),P(s,(30,200,120),(80,180,100)))),
 kafr=dict(pal=RED,sg=['sma','fsk','khz'],f=lambda s,n:(water(s,L0,L1,50,214,'#4aa8b8','#2f8aa0',n),boat(s,78,180,'#2f7fb0',1.2),boat(s,170,138,'#d9452e',1.1),boat(s,232,192,'#e0a13a'),boat(s,60,110,'#3f9a5a',.8)),g=lambda s,n:(water(s,L0,L1,50,214,'#4aa8b8','#2f8aa0',n),boat(s,40,176,'#e0577a',1.1))),
 daqah=dict(pal=TOWN,sg=['hlw','khod','mak'],f=lambda s,n:(nile(s,n,50,204),grass(s,200),felucca(s,90,166,1.2),felucca(s,200,140,1.1,'#ffffff'),P(s,(52,214,112),(240,214,100))),g=lambda s,n:(nile(s,n,50,204),grass(s,200),felucca(s,40,170,1.,'#ffe9c0'))),
 sharq=dict(pal=RED,sg=['fol','mnj','trz'],f=lambda s,n:(field(s,L0,L1),saqia(s,104,200,1.05),P(s,(200,190,112),(238,206,90))),g=lambda s,n:(field(s,L0,L1,'#4f9a3a','#f0b030'))),
 beheira=dict(pal=RED,sg=['fsk','khod','khs'],f=lambda s,n:(water(s,L0,160,50,212,NB,NC,n),field(s,162,L1,'#4f9a3a','#d9402e'),felucca(s,96,178,1.2),P(s,(168,212,118))),g=lambda s,n:field(s,L0,L1,'#4f9a3a','#d9402e')),
 domyat=dict(pal=SEA,sg=['mbl','hlw','mbl'],f=lambda s,n:(water(s,L0,L1,50,214,'#2f9fc9','#1f7fb0',n),boat(s,80,186,'#d9452e',1.15),boat(s,196,150,'#2f8a5a',1.1),light_h(s,140,120,.75,n)),g=lambda s,n:(water(s,L0,L1,50,214,'#2f9fc9','#1f7fb0',n),boat(s,44,176,'#2f7fb0',1.1))),
 port=dict(pal=SEA,sg=['bzr','sma','kbd'],f=lambda s,n:(water(s,L0,L1,40,214,'#2f9fc9','#1f7fb0',n),ship(s,150,130,.95),light_h(s,74,204,.95,n)),g=lambda s,n:(water(s,L0,L1,40,214,'#2f9fc9','#1f7fb0',n),boat(s,40,180,'#e0a13a',1.1))),
 ismail=dict(pal=WHT,sg=['mnj','sma','khod'],f=lambda s,n:(water(s,L0,L1,40,180,'#3aa4c0','#2484a8',n),grass(s,178),ship(s,150,126,.9),P(s,(70,206,110),(150,214,88),(230,204,112))),g=lambda s,n:(field(s,L0,L1,'#3f8a34','#f0a32e',120),)),
 suez=dict(pal=TOWN,sg=['sma','fol','kbd'],f=lambda s,n:(mount(s,L0,L1,60,'#b88a68','#8a6048',4,110),water(s,L0,L1,92,214,'#2f8fb8','#1f6f98',n),ship(s,150,164,1.02)),g=lambda s,n:(mount(s,L0,L1,60,'#b88a68','#8a6048',5,120),water(s,L0,L1,92,214,'#2f8fb8','#1f6f98',n),boat(s,44,176,'#d9452e',1.1))),
 arish=dict(pal=SAND,sg=['blh','sma','ztn'],f=lambda s,n:(water(s,L0,L1,40,150,'#3ab0d0','#2490b8',n),sand(s,148),P(s,(62,196,118),(126,176,104),(224,196,112)),umbrella(s,96,212,'#d9452e'),umbrella(s,176,196,'#2f8fd0')),g=lambda s,n:(water(s,L0,L1,40,150,'#3ab0d0','#2490b8',n),sand(s,148),P(s,(30,200,120),(84,186,100)))),
 sinai=dict(pal=WHT,sg=['ghs','bzr','sma'],f=lambda s,n:(mount(s,L0,L1,66,'#c97a54','#a0563a',2,140),water(s,L0,L1,104,188,'#2fb8d0','#1f98c0',n),sand(s,186),umbrella(s,84,208,'#e0a13a'),umbrella(s,176,206,'#d9452e'),boat(s,130,150,'#f4f0e6',1.)),g=lambda s,n:(mount(s,L0,L1,66,'#c97a54','#a0563a',3,150),water(s,L0,L1,104,188,'#2fb8d0','#1f98c0',n),sand(s,186),P(s,(40,208,108)))),
 fayoum=dict(pal=MUD,sg=['fkh','khs','hmm'],f=lambda s,n:(water(s,L0,L1,40,150,'#4aa8b8','#2f8aa0',n),land(s,L0,L1,148,222,'#7ab84a','#4f8f34'),saqia(s,86,200,1.),saqia(s,178,186,.86),P(s,(236,206,114))),g=lambda s,n:(land(s,L0,L1,60,222,'#ecc88a','#d8a860',4),whale(s,66,180))),
 bsuef=dict(pal=MUD,sg=['fol','trz','khod'],f=lambda s,n:(land(s,L0,L1,40,170,'#e6c288','#d2a262',4),pyramid(s,120,Z(118),62,12,'#d8a868','#b0804a',.8),water(s,L0,L1,168,214,NB,NC,n),felucca(s,206,196,.95),P(s,(56,216,110))),g=lambda s,n:(nile(s,n),felucca(s,40,170,1.1))),
 minya=dict(pal=MUD,sg=['asl','fol','mak'],f=lambda s,n:(mount(s,L0,L1,60,'#e0c090','#c8a068',6,92),nile(s,n,96,206),grass(s,204),felucca(s,92,160,1.1),felucca(s,206,176,1.),P(s,(150,214,112))),g=lambda s,n:(mount(s,L0,L1,60,'#e0c090','#c8a068',7,96),nile(s,n,96,206),grass(s,204),P(s,(40,214,120)))),
 asyut=dict(pal=MUD,sg=['trz','khz','qmr'],f=lambda s,n:(nile(s,n,40,140),land(s,L0,L1,138,222,'#d8b888','#c09a68',4),mosque(s,112,192,.9,'#e6c898',n,'#c98a4a')),g=lambda s,n:(mount(s,L0,L1,60,'#d8b080','#b88a5a',8,100),field(s,L0,L1,'#3f8a34','#c9302f',110))),
 sohag=dict(pal=MUD,sg=['klm','fol','khz'],f=lambda s,n:(land(s,L0,L1,40,222,'#e2c08c','#c8a068',4),temple(s,140,168,.82,0,n,0),P(s,(52,206,112),(240,206,104))),g=lambda s,n:(nile(s,n),felucca(s,40,170,1.1),)),
 qena=dict(pal=MUD,sg=['frk','fkh','asab'],f=lambda s,n:(land(s,L0,L1,40,222,'#e2c08c','#c8a068',4),[column(s,66+i*36,Z(176),92,11,s.mat('#c98f58','#99653a',.9,.01,0,2,(17,9,0,0)),s.mat('#3f8fb0',None,.7,.02)) for i in range(5)],s.box(138,136,Z(176),92,9,16,s.mat('#c98f58','#99653a',.9,.01,0,2,(17,9,0,0)),2),P(s,(240,208,104))),g=lambda s,n:(field(s,L0,L1),P(s,(30,190,120),(76,206,96)))),
 luxor=dict(pal=SAND,sg=['alb','bzr','krk'],f=lambda s,n:(land(s,L0,L1,40,222,'#e6c288','#d2a262',4),temple(s,140,160,.94,2,n,1)),g=lambda s,n:(mount(s,L0,L1,60,'#d8b080','#b88a5a',9,96),nile(s,n,96,206),grass(s,204),balloon(s,44,190,120,'#d9452e','#f0c23a',1.05),felucca(s,50,170,.95))),
 aswan=dict(pal=NUB,sg=['krk','twb','bzr'],f=lambda s,n:(nile(s,n,40,150),land(s,L0,L1,148,222,'#e0b880','#c89a60',4),nubia(s,86,206,40,'#5ab0d0','#e8866a',n,58),nubia(s,180,200,42,'#f0c25a','#2f8fb0',n,66),felucca(s,150,110,1.),P(s,(238,216,100))),g=lambda s,n:(nile(s,n,40,190),land(s,L0,L1,188,222,'#e0b880','#c89a60',4),felucca(s,46,160,1.25),nubia(s,120,214,36,'#e8866a','#f0c25a',n,56))),
 redsea=dict(pal=WHT,sg=['ghs','sma','bzr'],f=lambda s,n:(mount(s,L0,L1,50,'#b8705a','#8a4a3a',5,90),water(s,L0,L1,76,190,'#22b4d8','#1590c0',n),sand(s,188),boat(s,96,136,'#ffffff',1.25),boat(s,206,160,'#f0c23a',1.),umbrella(s,80,210,'#2f8fd0'),umbrella(s,166,208,'#e0577a'),P(s,(238,212,100))),g=lambda s,n:(water(s,L0,L1,40,190,'#22b4d8','#1590c0',n),sand(s,188),umbrella(s,40,208,'#e0a13a'),boat(s,60,140,'#d9452e',1.1))),
 wadi=dict(pal=SAND,sg=['blh','fkh','khs'],f=lambda s,n:(dune(s,L0,L1),P(s,(66,200,120),(110,184,104),(180,206,112),(226,186,124)),water(s,96,186,190,214,'#3ab0c0','#2490a8',n)),g=lambda s,n:(dune(s,L0,L1),P(s,(36,200,116),(84,206,96)))),
 matrouh=dict(pal=WHT,sg=['ztn','mlh','sma'],f=lambda s,n:(water(s,L0,L1,40,120,'#28c0d8','#189ac8',n),sand(s,118),shali(s,140,176,.98,n),P(s,(52,208,110),(238,210,104))),g=lambda s,n:(water(s,L0,L1,40,190,'#28c0d8','#189ac8',n),sand(s,188),umbrella(s,46,208,'#d9452e'))))
LOW='qalyub menof sharq beheira fayoum bsuef minya sohag qena aswan wadi matrouh arish kafr'.split()
def strip(k,night,sc,spp):
    o=GOV[k];i=list(GOV).index(k);s=Sc();s.light('night' if night else 'day');ground(s,0,night)
    s.push(56,0,0);o['f'](s,night);s.pop();e=row(s,318,560,o['pal'],o['sg'],night,i,k in LOW);s.push(e+22,0,0);o['g'](s,night);s.pop()
    for x in(214,590):lamppost(s,x,Z(229),night)
    a=s.render(780,366,0,-60,sc,spp,5);im=tone(a,.8 if not night else 1.12,1.04);W,H=im.size
    C=['#0c1236','#2c2560','#a8557a'] if night else {'giza':['#5ab0e0','#d8ecec','#ffe2b0'],'wadi':['#5ab0e0','#e0ecdc','#ffdca0']}.get(k,['#4aa3dc','#bfe3ee','#ffe6bd'])
    t=np.clip(np.linspace(0,1,H)[:,None]*H/(290*sc),0,1);A=[np.array([int(c[i:i+2],16) for i in(1,3,5)],float) for c in C];v=np.where(t<.5,A[0]+(A[1]-A[0])*t*2,A[1]+(A[2]-A[1])*(t*2-1));g=np.zeros((H,W,4),np.uint8);g[...,:3]=v[:,None,:];g[...,3]=255;B=Image.fromarray(g)
    if night:
        from PIL import ImageDraw
        d=ImageDraw.Draw(B);random.seed(2);[d.ellipse([x,y,x+r,y+r],fill=(255,243,200,255)) for x,y,r in((random.random()*W,random.random()*160*sc,random.random()*1.3*sc+.6) for _ in range(60))];d.ellipse([570*sc,-2*sc+30*sc*.2,598*sc,26*sc+30*sc*.2],fill=(255,244,206,255))
    B.alpha_composite(im);return B.convert('RGB')
if __name__=='__main__':
    q=sys.argv[1]=='q';ks=sys.argv[2].split(',') if sys.argv[2]!='all' else list(GOV)
    for k in ks:
        for n in map(int,sys.argv[3]):
            t=time.time();strip(k,n,*((.8,6) if q else (1.7,20))).save(f'out/{"_" if q else ""}gv_{k}_{n}.png');print(k,n,round(time.time()-t,1),flush=True)
