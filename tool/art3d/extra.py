from sprites import *
K.update(x1=dict(sk=B_,fem=1,hij='#e58aa8',hij2='#fff1d6',fit='gown',top='#5a4a8a',trim='#f3e2b0',bw=42),
 x2=dict(sk=C_,hair='sides',hc='#2a1a14',beard='#2a1a14',brc='#2a1a14',fit='shirt',top='#c9a24a',btn='#5b2f1c',pants='#3a3a48',bw=52,j=34),
 x3=dict(sk=F_,fem=1,hair='bob',hc='#1f1210',fit='tee',top='#e0577a',short=1,pants='#3f5a8a',bw=37,ear='#ffd34d',shoe='#ffffff'),
 x4=dict(sk=B_,fem=1,hij='#f4efe6',hij2='#d8c8a8',gl='#6b4a2a',fit='gown',top='#3a4a5a',trim='#c9b48a',bw=50,lip='#b8605a'),
 x5=dict(sk=A_,hat='cap',hatc='#c9302f',hair='sides',hc='#2a1512',fit='tee',top='#2f3a5c',short=1,pants='#8a7a5a',shoe='#f0f0ea',bw=43),
 x6=dict(sk=B_,hair='slick',hc='#2a1a14',must='thick',mc='#2a1a14',fit='suit',top='#3f5f7a',tie='#c9a24a',pants='#2f4458',bw=46),
 x7=dict(sk=F_,fem=1,hair='curly',hc='#8a3a1c',fit='shirt',top='#3fa08a',btn='#fff1d6',pants='#4a3a5a',bw=39,ear='#f5c04a',gl='#2a1a26'),
 x8=dict(sk=C_,hair='fade',hc='#14100e',fit='tee',top='#f0c23a',stripe='#2f2f3a',short=1,pants='#3a4a6a',shoe='#ffffff',bw=40))
XS=['x%d'%i for i in range(1,9)]
def hookah(s):
    br=s.mat('#dba63f','#a8701c',.18,.5);gl=s.mat('#1f8a84','#0f4a48',.08,.1,0,5,(16,0,0,0));s.ell(0,24,0,25,25,25,gl);s.cyl(0,4,0,17,14,4,br,1.5);s.cyl(0,50,0,9,7,8,br,1.5)
    for y,r in((64,6),(78,8.5),(92,5.5),(108,8),(122,5)):s.ell(0,y,0,r,8.5,r,br)
    s.cyl(0,134,0,19,21,2,br,.9);s.cyl(0,146,0,7,14,10,s.mat('#b0502c','#7a3018',.6,.03,0,4),1.5);[s.ell(6*math.cos(a),157,6*math.sin(a),6,4.6,6,s.mat('#ff7a20',emi=2.6)) for a in(0,1.3,2.6,3.9,5.2)];s.lamp(0,166,8,4,'#ff8a3a',2600)
    P=[(9,58,4),(34,78,14),(48,52,26),(38,22,34),(54,8,30),(70,30,26),(74,62,24)];h=s.mat('#c9302f','#f0c23a',.6,.03,0,12,(4,0,0,0));[s.link(P[i],P[i+1],4,4,h) for i in range(6)];s.link(P[-1],(80,84,22),3,2.4,br)
def props():
    spr('hookah.webp',64,128,24,122,.72,2.4,hookah,shadow=1)
    def plant(s):
        s.cyl(0,20,0,18,26,20,s.mat('#1f7a74','#a8302a',.2,.06,0,5,(15,0,0,0)),3);s.tor(0,39,0,25,3,s.mat('#dba63f',None,.2,.45));random.seed(5);g=s.mat('#4f9a46','#2a6a34',.55,.035,0,14,(5,0,0,0))
        for i in range(16):
            a=i*2.4;t=random.uniform(.5,1.1);L=random.uniform(44,70);x,y,z=0,40,0
            for j in range(4):u=(j+1)/4;q=(L*t*.7*u*math.cos(a),40+L*1.5*math.sin(u*1.9)*(1.25-t*.5),L*t*.7*u*math.sin(a));d=np.array(q)-np.array([x,y,z]);n=np.linalg.norm(d);s.ell(*( (np.array(q)+np.array([x,y,z]))/2),7*(1.1-u*.7)+1,1.6,n/2+2,g,(-math.degrees(math.asin(d[1]/n)),math.degrees(math.atan2(d[0],d[2])),0));x,y,z=q
    spr('d_plant.png',100,150,50,142,.92,2,plant,20,shadow=1)
    def lampst(s): s.cyl(0,6,0,20,14,6,s.mat('#26313a',None,.3,.1),2);s.link((0,10,0),(0,190,0),4,3,s.mat('#26313a',None,.3,.1));[s.tor(0,y,0,5,2,s.mat('#dba63f',None,.2,.45)) for y in(40,110,180)];lantern(s,0,214,0,0,2.2)
    spr('d_lamp.png',70,220,35,212,.86,2,lampst,14,shadow=1)
    def fount(s):
        t=s.mat('#1f7a74','#f0e6cf',.15,.07,0,5,(16,0,0,0));m=s.mat('#f6ecd8','#d8c8a8',.15,.05,0,8);w=s.mat('#5ac0e0','#8adcf0',.05,.12,0,9);s.cyl(0,16,0,76,76,16,t,3);s.tor(0,32,0,74,5,m);s.cyl(0,29,0,70,70,2,w,.6);s.cyl(0,52,0,9,7,24,m,2);s.cyl(0,78,0,14,38,7,m,2);s.cyl(0,83,0,34,34,1.6,w,.5);s.cyl(0,96,0,5,4,14,m,1);s.ell(0,113,0,9,9,9,m)
        for i in range(10):
            a=i*math.pi/5;[s.ell((38+u*20)*math.cos(a),82-u*u*50,(38+u*20)*math.sin(a),2.4,4.6,2.4,s.mat('#c8f0fa',None,.05,.12)) for u in(.1,.35,.6,.85)]
    spr('d_fount.png',150,150,75,128,.86,2,fount,30,shadow=1)
    def gram(s):
        wd=s.mat('#7e4122','#4c220f',.3,.05,0,1);b=s.mat('#e0a83c','#b0761e',.15,.5);s.box(0,34,0,34,3,30,wd,2);[s.link((q*28,0,z*24),(q*28,32,z*24),3,3.4,wd) for q in(-1,1) for z in(-1,1)];s.box(0,48,0,28,11,26,wd,3);s.cyl(0,61,0,23,23,1.6,s.mat('#17151c',None,.12,.08),.5);s.cyl(0,63,0,8,8,1,s.mat('#c9302f'),.4);s.link((24,60,-18),(26,96,-22),3,3,b);s.link((26,96,-22),(8,108,-10),4,6,b)
        s.push(-6,122,8,-30,-58,0)
        for i in range(12):a=i*math.pi/6;s.ell(24*math.cos(a),18,24*math.sin(a),12,16,3,b,(0,-math.degrees(a)+90,0))
        s.cyl(0,0,0,6,24,18,b,1);s.cyl(0,18,0,22,26,1.4,s.mat('#6a3a10',None,.3,.2),.5);s.pop()
    spr('d_gram.png',110,150,55,140,.86,2,gram,16,shadow=1)
    def rug(s):
        s.box(0,1,0,116,1.6,62,s.mat('#a8302a','#1f3a5c',.9,.008,0,5,(30,0,0,0)),1);[s.box(0,1.6,q*56,116,1.4,4,s.mat('#f0d8a0','#7a2432',.9,.008,0,3,(9,0,0,0)),.8) for q in(-1,1)];[s.box(q*110,1.6,0,4,1.4,60,s.mat('#f0d8a0'),.8) for q in(-1,1)];[s.box(q*121,1,-56+i*8,5,.9,1.2,s.mat('#f6ecd0'),.6) for q in(-1,1) for i in range(15)]
    spr('d_rug.png',190,76,95,40,.74,2,rug,42)
    def lights(s):
        pts=[(-390+i*26,150-22*math.sin(((i%6)/6)*math.pi)) for i in range(31)];w=s.mat('#2a2430');[s.link((*pts[i],0),(*pts[i+1],0),1,1,w) for i in range(30)];C=['#ff5a4a','#ffd34d','#3fd08a','#4aa8ff','#ff7ac0'];[(s.cyl(x,y-6,0,2.4,2.4,3,w,.6),s.ell(x,y-14,0,5,7,5,s.mat(C[i%5],emi=2.0))) for i,(x,y) in enumerate(pts)]
    spr('d_lights.png',780,64,390,172,1,1.5,lights,8)
    def sign(s):
        wd=s.mat('#7e4122','#4c220f',.35,.045,0,1);g=s.mat('#dba63f',None,.2,.45);s.box(0,0,0,92,24,5,wd,3);s.box(0,0,5,85,18,1.6,s.mat('#8a2420'),2);[s.box(0,q*20,6,88,1.4,2,g,.8) for q in(-1,1)];[s.box(q*88,0,6,1.4,20,2,g,.8) for q in(-1,1)];[s.ell(q*88,z*20,7,4,4,3,g) for q in(-1,1) for z in(-1,1)]
    spr('d_sign.png',168,46,84,23,.86,2,sign,6)
if __name__=='__main__':
    props();print('props',flush=True);seats(XS);walkers(XS);print('extras')
