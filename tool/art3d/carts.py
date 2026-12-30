from env import *
WD=lambda s:s.mat('#a86a38','#7a4420',.55,.03,0,1)
def wheel(s,x,y,z,r,t=5,spoke=0,c='#1c1a20',hub='#d8dce2'):
    s.tor(x,y,z,r-t*.8,t,s.mat(c,None,.7,.03),(90,0,0))
    if spoke:
        w=s.mat('#c9402f',None,.4,.05);[s.link((x,y,z),(x+(r-t)*math.cos(a*math.pi/spoke*2),y+(r-t)*math.sin(a*math.pi/spoke*2),z),2,1.6,w) for a in range(spoke)];s.tor(x,y,z,r-t*1.6,2,w,(90,0,0));s.cyl(x,y,z,6,6,5,s.mat('#e6b24a',None,.25,.4),1,(90,0,0))
    else:s.cyl(x,y,z,r-t*1.3,r-t*1.3,t*.7,s.mat(hub,None,.2,.35),1,(90,0,0))
def donkey(s,x,z,ph=0):
    g=s.mat('#a39a94','#857a74',.85,.01,0,9);d=s.mat('#4a403c',None,.8,.01);w=s.mat('#e8e0d6',None,.8,.01);b=[s.ell(x,84,z,46,28,25,g),s.ell(x-30,88,z,24,26,22,g),s.ell(x+34,88,z,22,26,23,g)]
    for q,a in((-34,1),(36,-1)):
        for zz,k in((-13,1),(13,-1)):sw=math.sin(ph)*a*k*16;b+=[s.link((x+q,76,z+zz),(x+q+sw*.5,40,z+zz),11,7,g),s.link((x+q+sw*.5,40,z+zz),(x+q+sw,10,z+zz),7,5.6,g)];s.cyl(x+q+sw,5,z+zz,7.5,6,5.5,d,1)
    b+=[s.link((x-42,96,z),(x-68,136,z),17,14,g),s.ell(x-76,144,z,20,17,15,g),s.link((x-80,142,z),(x-100,126,z),13,11,g)];s.grp(b,9);s.ell(x-103,123,z,11,10.5,12,w)
    [s.ell(x-110,126,z+q*5,1.8,2.4,1.8,d) for q in(-1,1)];[s.ell(x-84,150,z+q*12.5,5.4,6.4,4,s.mat('#fffaf0',None,.15,.06)) for q in(-1,1)];[s.ell(x-86,150,z+q*15.5,3,3.8,2,s.mat('#1a0c08',None,.1,.08)) for q in(-1,1)];[s.ell(x-66,174,z+q*10,5.5,20,4.5,g,(q*16,0,-16)) for q in(-1,1)];[s.ell(x-67,174,z+q*12.5,3.4,14,3,s.mat('#e0b0a0'),(q*16,0,-16)) for q in(-1,1)]
    [s.ell(x-62+i*7,160-i*13,z,6,8,4,d) for i in range(5)];s.link((x+54,94,z),(x+64,58,z),3.4,2.6,g);s.ell(x+65,52,z,5,10,5,d)
    r=s.mat('#c9302f',None,.5,.04);s.tor(x-92,134,z,14.5,2,r,(0,0,55));s.tor(x-56,118,z,18,2.6,r,(0,0,32));[s.ell(x-60+i*3,104+i*2,z+18-i*1.5,3.4,3.4,3.4,s.mat(['#ffd34d','#3f8fd0','#e6b24a'][i%3])) for i in range(4)];s.box(x+4,111,z,17,4,24,s.mat('#c9302f','#f0c23a',.8,.01,0,3,(6,0,0,0)),3)
def flat(s,x0,x1,y,z,d,c='#d9452e',c2='#f3bf4a'):
    w=WD(s);s.box((x0+x1)/2,y,z,(x1-x0)/2,4,d,w,1.4);p=s.mat(c,None,.45,.04);s.box((x0+x1)/2,y+9,z+d,(x1-x0)/2,8,2.4,p,1.4);n=int((x1-x0)/26);[s.box(x0+(i+.5)*(x1-x0)/n,y+9,z+d+2,5,5,1.4,s.mat(c2),1,(0,0,45)) for i in range(n)];[s.box(q,y+9,z,2.4,8,d,p,1.2) for q in(x0,x1)]
def carter(s,k,x,z,y=0,ry=-60,pose=None,sit=True,mood='h',k_=.64):
    i0=len(s.P);s.push(x,y,z);man(s,k,mood,ry=ry,pose=pose or dict(l=((-70,104,40),(-34,96,72)),r=((70,104,40),(34,96,72))),sit=sit,look=(0,2));s.pop();shrink(s,i0,(x,y,z),k_)
def shrink(s,i0,o,k):
    o=np.array(o,float)
    for i in range(i0,len(s.P)):t,c,R,q,m,fl,kd=s.P[i];s.P[i]=(t,o+(c-o)*k,R,[v*k for v in q],m,fl,kd)
def load(s,k,x0,x1,y,z):
    random.seed(5);X=lambda:random.uniform(x0+12,x1-12);wd=WD(s)
    if k=='karo':[s.ell(x0+20+i%6*24+(i//6)*12,y+14+(i//6)*21,z+(-14 if i%2 else 14)-(i//6)*3,16,14,14,s.mat('#3f9a3a','#1f5a24',.25,.06,0,10,(.5,.9,0,0))) for i in range(11)];s.push(x0+44,y+30,z+30,20);s.cyl(0,0,0,17,17,3,s.mat('#2f7a34'),1.4,(70,0,0));s.cyl(0,.6,1.6,15,15,3,s.mat('#e8404a'),1,(70,0,0));s.pop()
    if k in('veg','lift'):
        C=(['#d9402e','#f08a2a','#5fa84f','#8a4a9a','#f0c23a'] if k=='veg' else ['#e85a8a','#6ab04a','#f08a2a','#f6e4ec','#c93a6a'])
        for i in range(5):
            cx=x0+17+i*(x1-x0-24)/4.6
            for r_ in range(2):s.box(cx,y+14+r_*17,z+18-r_*32,14,9,15,wd,1.2);fruit(s,cx,y+25+r_*17,z+18-r_*32,C[(i+r_*2)%5],7,5.2)
        if k=='lift':[s.cyl(x0+20+i*30,y+70,z-14,10,10,15,s.mat(['#e85a8a','#f0a0b8','#b8d88a','#e85a8a'][i%4],None,.08,.09),3) for i in range(4)];[s.cyl(x0+20+i*30,y+87,z-14,8,8,3,s.mat('#d9402e'),1) for i in range(4)];s.box((x0+x1)/2,y+52,z-14,(x1-x0)/2-6,2.4,14,wd,1)
    if k=='roba':
        s.box(x0+34,y+30,z-8,22,26,18,s.mat('#f0ece4',None,.25,.06),4);s.box(x0+34,y+38,z+10.6,19,.8,.8,s.mat('#8a8a90'),.4);s.box(x0+44,y+44,z+11,1.6,7,2,s.mat('#8a8a90',None,.2,.4),1);s.box(x0+86,y+22,z+6,24,18,16,s.mat('#7a4422','#4c220f',.4,.05,0,1),3);s.box(x0+82,y+23,z+22.4,15,12.5,1,s.mat('#5a7a8a',None,.06,.1),3);s.link((x0+86,y+40,z+6),(x0+74,y+62,z+2),.9,.7,s.mat('#c0c4cc',None,.2,.4));s.link((x0+86,y+40,z+6),(x0+99,y+61,z+2),.9,.7,s.mat('#c0c4cc',None,.2,.4));s.tor(x0+124,y+34,z-4,20,3.6,s.mat('#2a2830'),(84,0,20));s.cyl(x0+120,y+16,z+20,12,9,9,s.mat('#b07038',None,.2,.42),2);s.cap(x0+60,y+64,z-14,7,5,16,s.mat('#d9b04a',None,.3,.3),(0,0,68))
def cart(s,k,ph):
    if k in('roba','karo','veg','lift'):
        who=k if k in K else dict(roba='n1',karo='seller',veg='n3',lift='coal')[k];z=0;x0,x1=(-20,168) if k!='lift' else (-10,160);donkey(s,-128,z,ph);flat(s,x0,x1,64,z,46,dict(roba='#2f7fb0',karo='#2f8a4a',veg='#d9452e',lift='#c9427a')[k]);load(s,k,x0+(46 if k!='lift' else 46),x1,68,z);[wheel(s,(x0+x1)/2+20,34,q*50,34,4.4,8) for q in(-1,1)];wd=WD(s);[s.link((x0,62,q*24),(-168,84,q*28),3.4,3,wd) for q in(-1,1)];carter(s,who,x0+20,16,46);s.link((x0+4,120,22),(-196,140,16),.9,.9,s.mat('#5b2f18'))
    if k in('lamp','bus','gas'):
        c=dict(lamp='#3f9ac0',bus='#f4f0e6',gas='#e06a2a')[k];p=s.mat(c,None,.18,.07);p2=s.mat('#1f6f9a' if k=='bus' else '#f3e6c8',None,.3,.06);gl=s.mat('#27404e',None,.04,.12);bl=s.mat('#23222a',None,.5,.05);cr=s.mat('#dfe3ea',None,.12,.5)
        if k=='bus':
            s.box(4,86,0,176,58,54,p,16);s.box(4,64,0,177,9,55,p2,5);s.box(-168,98,0,9,25,46,gl,6,(0,0,-10));[s.box(-112+i*56,102,54,24,19,1.6,gl,5) for i in range(5)];s.box(4,146,0,150,5,44,s.mat('#c9c2b4'),3);random.seed(1);[s.box(-90+i*48,162,0,21,12,28,s.mat(['#a8302a','#7a5a3a','#2f7fb0','#c99a4a'][i],None,.7,.02),4) for i in range(4)];s.box(-60,82,55,1,44,1.4,bl,.6);s.box(-12,82,55,1,44,1.4,bl,.6)
        else:
            s.box(-104,78,0,56,24,50,p,13);s.box(-88,116,0,38,24,46,p,12);s.box(-124,117,0,6,18,40,gl,4,(0,0,-20));s.box(-84,118,46.5,25,14,1.6,gl,5);s.box(56,62,0,108,8,52,bl,3);[s.box(56,82,q*50,108,14,3,p,2) for q in(-1,1)];s.box(163,82,0,3,14,50,p,2);[s.box(56,82,53.5,100,2,1,p2,.8)];s.box(-70,76,51,9,1.6,1.6,cr,1)
        s.box(-172 if k=='bus' else -160,46,0,9,8,52,cr,3)
        for q in(-1,1):s.ell(-171 if k=='bus' else -159,66 if k=='bus' else 74,q*36,5,8,8,s.mat('#fff2c0',emi=1.1));wheel(s,-112 if k=='bus' else -112,28,q*50,28,7);wheel(s,112,28,q*50,28,7)
        if k=='lamp':
            random.seed(3)
            for i in range(10):s.box(-32+i%5*41,86+(i//5)*30,(-12 if i//5 else 14),18.5,14,22,s.mat('#f0e2c0','#d8c49a',.8,.01,0,4),1.4);s.ell(-32+i%5*41,88+(i//5)*30,(-12 if i//5 else 14)+23,6,8,2,s.mat('#ffd34d',emi=1.))
            [s.ell(-40+i*30,142+(i%2)*4,-4,8,10,8,s.mat('#fff0a8',emi=1.6)) for i in range(7)];s.link((-44,134,-4),(146,134,-4),1.2,1.2,bl);carter(s,'seller',150,-2,48,-20,dict(l=((-70,120,30),(-26,150,54)),r=((76,150,20),(74,214,24))),False)
        if k=='gas':
            for i in range(12):
                x=-32+i%6*33;zz=24 if i<6 else -20;cg=s.mat(['#3f8fd0','#4aa86a','#e0a13a'][i%3],None,.2,.08);s.cap(x,104,zz,15,15,18,cg);s.tor(x,138,zz,9,2.2,cg);s.cyl(x,140,zz,3,3,5,cr,.8);s.cyl(x,74,zz,15.5,15.5,3,cg,1)
        if k=='gas':carter(s,'gas' if 'gas' in K else 'n1',150,-2,48,-20,dict(l=((-70,120,30),(-26,150,54)),r=((76,150,20),(74,214,24))),False)
    if k=='tuk':
        y=s.mat('#f2c12e',None,.2,.07);bl=s.mat('#1f1e26',None,.4,.06);gl=s.mat('#27404e',None,.04,.12);cr=s.mat('#dfe3ea',None,.12,.5)
        s.box(36,56,0,66,26,48,y,14);s.box(-56,52,0,28,20,30,y,12);s.box(12,150,0,92,5,50,bl,5);s.box(12,158,0,84,3,44,y,3);[s.link((-72,72,q*34),(-66,146,q*42),3,3,bl) for q in(-1,1)];[s.link((92,80,q*46),(94,146,q*46),3,3,bl) for q in(-1,1)];[s.link((20,82,q*46),(18,146,q*46),2.6,2.6,bl) for q in(-1,1)];s.box(-70,108,0,2,34,36,gl,3,(0,0,-6));s.box(52,96,-10,30,22,30,s.mat('#a8302a',None,.4,.05),8);s.ell(-85,62,0,5,9,9,s.mat('#fff2c0',emi=1.1));wheel(s,-66,24,0,24,6);[wheel(s,66,24,q*48,24,6) for q in(-1,1)];[s.box(36,60,48.5,56,3.4,1,s.mat('#d9452e'),1)];[s.ell(-20+i*22,142,51,3.4,5,3,s.mat(['#ff5f7a','#3fd0c4','#ffd34d'][i%3],emi=.5)) for i in range(5)];carter(s,'n6',-8,20,20,-70,k_=.52)
    if k=='bread':
        ir=s.mat('#2f7a9a',None,.25,.1);[wheel(s,q,36,0,36,3.6,0,hub='#b8bcc4') for q in(-62,62)];s.link((-62,36,0),(-46,98,0),2.6,2.6,ir);s.link((62,36,0),(20,88,0),2.4,2.4,ir);s.link((-46,90,0),(20,88,0),2.6,2.6,ir);s.link((-44,84,0),(2,36,0),2.6,2.6,ir);s.link((2,36,0),(20,92,0),2.6,2.6,ir);s.link((2,36,0),(62,36,0),2.2,2.2,ir);s.link((-46,98,-22),(-46,98,22),2.4,2.4,ir);s.ell(22,95,0,14,5,10,s.mat('#3a2018'))
        s.push(18,62,0);i0=len(s.P);man(s,'n6','h',ry=-74,pose=dict(l=((-60,120,30),(-22,88,62)),r=((70,170,10),(44,246,6))),sit=True,hat=False);s.pop();shrink(s,i0,(18,62,0),.8);s.push(0,-38,0);s.box(4,346-14,0,92,4,40,WD(s),2);br=s.mat('#e8b05a','#c98436',.7,.02,0,9);random.seed(2);[s.ell(4+(i%6-2.5)*28,342-14+(i//18)*9,(i//6%3-1)*24,15,6,13,br) for i in range(30)];s.pop()
    if k=='oil':
        s.box(26,62,0,92,5,44,WD(s),2);[wheel(s,40,34,q*46,34,4,8) for q in(-1,1)];[s.cap(-10+i*36,92,-6,17,17,15,s.mat(['#e8b830','#3f8fd0','#e8b830'][i],None,.15,.08)) for i in range(3)];[s.cyl(-10+i*36,122,-6,6,6,5,s.mat('#d9402e'),1) for i in range(3)];s.cyl(104,80,8,18,14,14,s.mat('#c0c6ce',None,.18,.42),2);[s.link((-62,64,q*30),(-108,96,q*30),3,3,WD(s)) for q in(-1,1)];i0=len(s.P);s.push(-128,0,0);man(s,'oil' if 'oil' in K else 'beg','h',ry=-62,pose=dict(l=((-64,112,26),(-30,96,60)),r=((64,112,26),(30,96,60))),legs=.9);s.pop();shrink(s,i0,(-128,0,0),.74)
def edge(im,f=.09):
    a=np.array(im).astype(float);H,W=a.shape[:2];x=np.minimum(np.arange(W),W-1-np.arange(W))/(W*f);y=np.minimum(np.arange(H),H-1-np.arange(H))/(H*f);m=np.clip(np.minimum(x[None,:],y[:,None]),0,1);d=a[...,:3].max(-1)<26;a[...,3]*=np.where(d,m,1);return Image.fromarray(a.astype(np.uint8),'RGBA')
SZ=dict(gas=(238,136),lamp=(223,136),roba=(255,136),karo=(255,136),veg=(255,136),oil=(213,136),lift=(255,136),tuk=(160,126),bus=(221,136),bread=(136,175))
def go(k,ph=0,sc=2,spp=26):
    w,h=SZ[k];K_=dict(gas=.55,lamp=.53,bus=.56,tuk=.66,bread=.5,oil=.52).get(k,.58);bot=30*SP if k!='bread' else 12
    def f(s):
        cart(s,k,ph);m=s.mat('#fff',pat=99,q=(200,0,0,0)) if 0 else s.mat('#ffffff',pat=99,q=(160,0,0,0));s.box(0,-1,0,900,1,300,m,.4)
    s=Sc();s.light('soft');f(s);a=s.render(w/K_,h/K_,-w/K_/2+dict(roba=-26,karo=-26,veg=-26,lift=-30,oil=-30).get(k,0),-h/K_+24,sc*K_,spp,4,24);return edge(tone(a,.84,.95))
if __name__=='__main__':
    ks=list(SZ);W=Image.new('RGBA',(5*300,2*220),(150,150,160,255))
    for i,k in enumerate(ks):im=go(k,1,1.1,12);W.alpha_composite(im,(i%5*300,i//5*220))
    W.save('out/_carts.png')
