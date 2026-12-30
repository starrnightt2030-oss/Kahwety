from carts import *
K.update(gas=dict(sk=A_,hat='cap',hatc='#e06a2a',hair='sides',hc='#2a1512',must='thick',mc='#2a1512',fit='shirt',top='#3f6fa8',btn='#fff1d6',pants='#2f3a5c',bw=47),
 roba=dict(sk=C_,hat='wool',hatc='#5a6a7a',must='thin',mc='#8a8078',brc='#6a6058',stub=1,fit='shirt',top='#7a6a4a',pants='#4a4038',bw=45),
 karo=dict(sk=G_,hat='imma',hatc='#f3ecd8',must='thick',mc='#2a1512',fit='gala',top='#3f8a5a',trim='#f3e2b0',bw=48),
 veg=dict(sk=A_,hat='wool',hatc='#a8302a',must='thick',mc='#4a3a30',brc='#4a3a30',fit='gala',top='#c98a4a',trim='#5b2f1c',bw=48),
 erk=dict(sk=C_,hat='fez',hatc='#b0202a',hair='short',hc='#1f1210',must='thick',mc='#1f1210',fit='gala',top='#fbf4e4',trim='#c9302f',bw=46),
 fol=dict(sk=B_,fem=1,hij='#f7f3ea',hij2='#f0a0b8',fit='gown',top='#4f9a5a',trim='#fff1d6',bw=46),
 candy=dict(sk=A_,hat='cap',hatc='#f27fb0',hair='sides',hc='#2a1512',fit='tee',top='#fff1f6',stripe='#f27fb0',short=1,pants='#5b6a8a',bw=43),
 oil=dict(sk=C_,hat='wool',hatc='#5b7a4a',beard='#4a3a30',brc='#3a2a20',fit='gala',top='#6a7a8a',trim='#2f3a4a',bw=48),
 lift=dict(sk=G_,hat='imma',hatc='#f7ecd0',beard='#e8e2da',brc='#d8d0c8',fit='gala',top='#b0507a',trim='#fff1d6',bw=46))
import carts
O='/home/claude/kahwety/assets/game/a/';FOLK=['miser','hurry','regular','dither','guest','dj','seller','groom','n1','n2','n3','n4','n5','n6','amthal','beg']
def save(im,n,q=88): im.save(O+n,'WEBP',quality=q,method=6,alpha_quality=90)
def spr(n,w,h,ox,oy,k,d,f,pit=13,spp=26,shadow=None,ex=1.,post=None,path=None):
    def g(s):
        f(s)
        if shadow: s.box(0,-1,0,400,1,400,s.mat('#ffffff',pat=99,q=(140,0,0,0)),.4)
    im=shot(g,w/k,h/k,-ox/k,-oy/k,k*d,spp,pit,ex)
    if shadow:im=edge(im,.1)
    if post:im=post(im)
    if path:im.save(path)
    else:save(im,n)
    return im
W4=[math.sin(i*math.pi/2+.4) for i in range(4)]
def walkp(a): return dict(l=((-64,112,-a*16),(-54,80,-a*34+8)),r=((64,112,a*16),(54,80,a*34+8)))
def mic(s,x,y,z): s.link((x,y-20,z),(x,y,z),3.4,4.4,s.mat('#2a2830',None,.3,.1));s.ell(x,y+6,z,8.5,9.5,8.5,s.mat('#c8ccd6','#8a8e9a',.3,.3,0,9))
def box90(s,x,y,z,rz=-6):
    s.push(x,y,z,0,0,rz);b=s.mat('#c9ccd6',None,.25,.2);d=s.mat('#25232c',None,.4,.06);s.box(0,0,0,58,30,17,b,6);s.box(0,24,0,58.5,5,17.5,d,2)
    for q in(-1,1):s.cyl(q*34,-4,16.5,19,19,2.4,d,1.4,(90,0,0));s.cyl(q*34,-4,18.4,13,9,2,s.mat('#8a8e9c',None,.3,.25),1,(90,0,0));s.ell(q*34,-4,20,4.6,4.6,2.6,d)
    s.box(0,-2,17.5,12.5,10,1.4,d,1.4);[s.cyl(q*5.6,-2,19,3.4,3.4,.8,s.mat('#fff6e0'),.4,(90,0,0)) for q in(-1,1)];[s.box(-12+i*6,-17,17.6,2.4,2.4,1.4,s.mat(c,None,.3,.05),.8) for i,c in enumerate(('#ff4f93','#ffe36a','#3fd0c0','#fff','#ff8a3a')) if len(c)>4];s.link((-40,30,0),(-40,44,0),2.6,2.6,d);s.link((40,30,0),(40,44,0),2.6,2.6,d);s.link((-40,44,0),(40,44,0),3,3,d);s.link((52,30,-8),(74,84,-10),1,.7,b);s.pop()
def tray(s,x,y,z): s.cyl(x,y,z,31,33,2.6,s.mat('#e0a83c','#a8701c',.18,.5),1.2);s.tor(x,y+2,z,31.5,1.8,s.mat('#f0c860',None,.18,.5))
def drumP(s): s.push(12,98,52,-24,0,76);s.cyl(0,0,0,30,30,26,s.mat('#c9302f','#f3e2b0',.4,.05,0,12,(17,0,0,0)),3);[s.cyl(0,q*27,0,31,31,3,s.mat('#f6ecd6',None,.5,.03),2) for q in(-1,1)];s.pop()
def horn(s): s.link((0,196,48),(18,150,104),4,7,s.mat('#7a4422','#4c220f',.3,.05,0,1));s.push(20,144,112,20,55,0);s.cyl(0,0,0,20,8,9,s.mat('#e6b24a',None,.2,.45),1);s.pop()
def seats(ks):
    side=dict(l=((-70,100,20),(-34,72,54)),r=((66,110,30),(34,98,66)));far=dict(l=((-72,104,34),(-26,94,66)),r=((72,104,34),(26,94,66)))
    for k in ks:
        for m in 'amh':
            spr(f'g_{k}_{m}.webp',130,160,65,148,.44,2,lambda s:man(s,k,m,42,{**side,'eye':(2.6,-1)},True,look=(-14,3),ht=3 if m=='h' else 0))
            spr(f'gf_{k}_{m}.webp',130,160,65,148,.44,2,lambda s:man(s,k,m,0,{**far,'eye':(0,-1.4)},True,look=(0,4),ht=-3 if m=='h' else 0))
        spr(f'gb_{k}.webp',130,160,65,148,.44,2,lambda s:man(s,k,'a',180,far,True))
def walkers(ks):
    for k in ks:
        spr(f'k_{k}.png',120,170,60,160,.47,2,lambda s:man(s,k,'a',-8),shadow=1)
        for i,a in enumerate(W4):spr(f'r_{k}_{i}.webp',120,170,60,160,.47,2,lambda s:man(s,k,'a',58,walkp(a),legs=a,look=(-16,2)),shadow=1)
def waiter():
    P=lambda a:dict(l=((-66,112,-a*14),(-50,82,-a*30+14)),r=((84,176,14),(68,232,22)))
    for i,a in enumerate(W4):
        def f(s,a=a):man(s,'waiter','a',14,P(a),legs=a*.95,look=(-8,2));tray(s,70,262,8)
        spr(f'w_{i}.webp',150,200,66,190,.5,2,f,shadow=1)
    def f(s):man(s,'waiter','h',10,dict(l=((-78,112,8),(-46,92,40)),r=((84,176,14),(68,232,22))),look=(-6,2));tray(s,70,262,8)
    spr('w_a.png',150,200,66,190,.5,2,f,shadow=1);spr('w_b.png',150,200,66,190,.5,2,f,shadow=1)
def dancers():
    up=((-90,186,6),(-78,246,12));lo=((-76,118,10),(-54,96,44));R=lambda p:tuple((-a,b,c) for a,b,c in p)
    B=dict(n='',w=140,h=180,ox=70,oy=170,k=.47)
    def d(n,fs,w=140,h=180,ox=70,oy=170):
        for i,f in enumerate(fs):spr(f'z_{n}_{i}.png',w,h,ox,oy,.47,2,f,shadow=1)
    d('groom',[lambda s:man(s,'groom','h',14,dict(l=up,r=R(lo)),legs=.5,ht=6),lambda s:man(s,'groom','h',-14,dict(l=lo,r=R(up)),legs=-.5,ht=-6)])
    d('bride',[lambda s:man(s,'bride','h',-14,dict(l=lo,r=R(up)),ht=-5),lambda s:man(s,'bride','h',14,dict(l=up,r=R(lo)),ht=5)])
    def dr(s,q):man(s,'drum','h',10*q,dict(l=((-80,130,20),(-40,124+q*10,76)),r=((80,130,20),(52,124-q*14,78))),ht=5*q);drumP(s)
    d('drum',[lambda s:dr(s,1),lambda s:dr(s,-1)])
    def mz(s,q):man(s,'miz','h',14,dict(l=((-66,146,34),(4,166,82)),r=((66,146,34),(16,150,92)),mouth='sing'),ht=4*q);s.push(0,0,0,14);horn(s);s.pop()
    d('miz',[lambda s:mz(s,1),lambda s:mz(s,-1)])
    def gu(s,q):man(s,'guest','h',12*q,dict(l=((-88,170,10),(-90-6*q,226,24)),r=((62,140,40),(20,184,58)),mouth='sing' if q>0 else 'grin'),ht=6*q);s.push(0,0,0,12*q);mic(s,14,200,62);s.pop()
    d('guest',[lambda s:gu(s,1),lambda s:gu(s,-1)])
    def dj(s,q):man(s,'dj','h',12*q,dict(l=((-84,150,10),(-92,208+q*14,30)) if q>0 else ((-80,112,20),(-46,100,54)),r=((86,178,6),(70,226,20))),legs=.5*q,ht=4*q);box90(s,84,262,6)
    d('dj',[lambda s:dj(s,1),lambda s:dj(s,-1)],176,190,76,180)
TP=dict(waiter=dict(l=((-78,112,8),(-46,92,40)),r=((84,136,26),(76,190,40))),boss=dict(l=((-84,112,10),(-52,92,40)),r=((86,140,26),(74,196,44))),guest=dict(l=((-84,112,10),(-52,92,40)),r=((84,150,20),(80,206,34))))
DEF=dict(l=((-78,112,10),(-48,92,42)),r=((84,136,26),(74,188,44)))
def portraits():
    ks=['waiter','boss','coal','regular','miser','hurry','dither','guest','groom','bride','dj','seller','n1','n2','n3','n4','n5','n6','amthal','beg','hawi','gas','roba','karo','veg','erk','fol','candy','oil','lift']
    for i,k in enumerate(ks):
        for m,mo in(('a','a'),('b','h' if i%3==0 else 'a')):
            p={**TP.get(k,DEF)}
            if m=='b':p['mouth']='sing'
            spr(f't_{k}_{m}.png',260,300,130,346,1.02,1.5,lambda s:man(s,k,mo,-10,p,look=(4,1),ht=-3 if m=='b' else 0),spp=34)
    for k,c in(('coal','#c9803a'),('waiter','#2f8a80'),('regular','#c96a45'),('boss','#e0a13a')):
        im=shot(lambda s:man(s,k,'h' if k!='regular' else 'a',-8),130,130,-65,-300,2,34);B=Image.new('RGBA',im.size,c);B.alpha_composite(im)
        if os.path.exists(O+f'f_{k}.jpg'):B.convert('RGB').resize((256,256),Image.LANCZOS).save(O+f'f_{k}.jpg',quality=90)
def fighters():
    P=dict(ready=(dict(l=((-66,130,40),(-20,170,74)),r=((66,130,30),(38,176,66))),'a',0),punch=(dict(l=((-62,124,30),(-22,152,62)),r=((60,170,60),(66,180,128)),mouth='grin'),'a',4),block=(dict(l=((-52,160,50),(-18,214,72)),r=((52,160,50),(18,216,72)),mouth='frown'),'h',-3),hurt=(dict(l=((-88,160,0),(-104,214,10)),r=((82,160,0),(78,214,20)),mouth='sing'),'m',-14),slip=(dict(l=((-68,120,24),(-44,92,44)),r=((78,190,30),(90,222,84)),mouth='grin'),'a',6))
    for k in('waiter','n5','n6','dither','dj','n3','seller','n1'):
        for m,(p,mo,t) in P.items():
            if m=='slip' and k!='waiter':continue
            def f(s):
                man(s,k,mo,52,p,legs=.8,ht=t,look=(-20,2))
                if m=='slip':s.push(0,0,0,52);s.push(94,238,104,0,60,20);s.box(0,0,0,15,3.4,36,s.mat('#2f7fb0',None,.5,.05),3.3);s.tor(0,4,-14,12,3,s.mat('#ffcf4a'),(90,0,0));s.pop();s.pop()
            spr(f'q_{k}_{m}.png',190,200,80,188,.54,1.8,f,shadow=1)
def vendors():
    def erk(s):man(s,'erk','h',10,dict(l=((-70,116,40),(-30,104,72)),r=((76,130,30),(52,150,70))));s.push(0,0,0,10);s.cyl(-22,96,66,20,14,32,s.mat('#d9a441','#a8701c',.15,.5),4);s.cyl(-22,134,66,8,12,7,s.mat('#d9a441',None,.15,.5),2);s.link((-22,100,86),(-6,130,108),4,2.4,s.mat('#d9a441',None,.15,.5));s.box(0,112,46,42,5,4,s.mat('#c9302f'),2);glass(s,54,160,76,'#3a1a10',2.2);s.pop()
    def fol(s):man(s,'fol','a',10,dict(l=((-78,130,26),(-64,160,60)),r=((74,112,30),(40,104,66))));s.push(0,0,0,10);random.seed(2);w=s.mat('#fffdf6',None,.6,.03);[[s.ell(-64+q*9+math.sin(i)*1.5,156-i*9,66,4.6,4.6,4.6,w) for i in range(10)] for q in(-1,0,1)];[s.ell(-64+q*9,64,66,5,5,5,s.mat('#d9304a')) for q in(-1,0,1)];s.cyl(38,96,76,30,22,10,s.mat('#c99a5a','#8a5a2a',.8,.02,0,11,(8,6,0,0)),2);[s.ell(38+random.uniform(-22,22),110+random.uniform(0,8),76+random.uniform(-18,18),6,5,6,w) for _ in range(16)];s.pop()
    def candy(s):man(s,'candy','h',10,dict(l=((-72,112,24),(-46,92,46)),r=((78,140,26),(62,176,54))));s.push(0,0,0,10);s.link((62,60,58),(62,330,50),3,3,s.mat('#a8683a'));random.seed(4);[s.grp([s.ell(62+x+random.uniform(-6,6),y+random.uniform(-8,8),52+random.uniform(-6,6),13,14,10,s.mat(c,'#ffffff',.95,.01,0,9)) for _ in range(5)],8) for x,y,c in((-26,312,'#f9a8cc'),(24,306,'#9fd4f0'),(-24,266,'#9fd4f0'),(26,260,'#f9a8cc'),(0,340,'#f9a8cc'),(-22,222,'#f9a8cc'),(26,214,'#f6e08a'))];s.pop()
    def hawi(s,i):
        man(s,'hawi','h',0,dict(l=((-78,128,34),(-44,112+i*20,80)),r=((78,128,34),(44,132-i*20,80))));s.box(0,66,84,62,4,28,s.mat('#8a2a6a','#f3bf4a',.6,.03,0,3,(12,0,0,0)),2);[s.link((q*50,0,84),(q*50,64,84),3,3,s.mat('#5b2f18')) for q in(-1,1)];[s.cyl(q*36,82,88,11,8,12,s.mat('#e6b24a',None,.2,.45),1.4) for q in(-1,0,1)];s.ell(16-i*30,76,106,6,6,6,s.mat('#e0283a',None,.2,.06))
    for n,f,w in(('v_erk',erk,170),('v_fol',fol,170),('v_candy',candy,170),('v_hawi',lambda s:hawi(s,0),170),('v_hawi1',lambda s:hawi(s,1),170)):spr(n+'.png',170,210,85,200,.54,2,f,shadow=1)
def cartsA():
    m=dict(roba='roba',karo='karo',veg='veg',lift='lift')
    for k in SZ:
        for i in range(2 if k in('roba','karo','veg','lift') else 1):save(go(k,1.2+i*math.pi,2.2,30),f'c_{k}.png' if not i else f'c_{k}_1.webp')
def home():
    def f(s):
        for k,x,z,ry,m,p in(('n3',-150,-150,8,'h',DEF),('regular',150,-150,-8,'a',DEF),('dj',-182,-60,14,'a',dict(l=((-84,150,10),(-92,208,30)),r=((76,112,20),(46,96,50)))),('n4',160,-40,-14,'h',DEF),('boss',88,30,-10,'h',dict(l=((-84,112,10),(-52,92,40)),r=((80,112,14),(48,92,42)))),('waiter',-40,60,6,'h',dict(l=((-90,170,14),(-92,232,30)),r=((78,112,8),(46,92,40))))):
            s.push(x,0,z);man(s,k,m,ry,p,look=(0,1));
            if k=='waiter':tray(s,-96,262,26);[glass(s,-96+q,266,26+abs(q)*.2,c,2.5) for q,c in((-19,'#b8441c'),(3,'#3a1a0c'),(22,'#b8441c'))]
            s.pop()
    spr('hm_people.png',390,330,195,356,.98,2,f,9,40)
def misc():
    A=cat_go()
    for i,a in enumerate(A):save(a,f'cat_{i}.webp')
    im=shot(lambda s:__import__('cat').cat(s,.6,24),150,150,-75,-122,1.7,40,14);save(im,'ic_cat.png')
def cat_go():
    import cat;return cat.go(2,34)
if __name__=='__main__':
    a=sys.argv[1]
    if a=='test':
        o='out/_s_';spr('',150,200,66,190,.5,2,lambda s:(man(s,'waiter','a',14,dict(l=((-66,112,-10),(-50,82,-20)),r=((84,176,14),(68,232,22))),legs=.9,look=(-8,2)),tray(s,70,262,8)),shadow=1,path=o+'0.png',spp=12);sys.exit()
    for q in a.split(','):{'seats':lambda:seats(FOLK),'walk':lambda:walkers(FOLK+['bride','hawi','waiter','boss']),'waiter':waiter,'dance':dancers,'por':portraits,'fight':fighters,'ven':vendors,'carts':cartsA,'home':home,'misc':misc}[q]();print(q,flush=True)
