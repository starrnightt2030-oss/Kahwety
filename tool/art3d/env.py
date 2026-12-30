from man import *
import sys
def txtbox(s,x,y,z,a,b,d,n,base,r=(0,0,0)): return s.box(x,y,z,a,b,d,s.mat(base,None,.35,.05,0,6,(s.tex(Image.open(f'{D}/sg_{n}.png')),0,0,0)),1.2,r)
def fruit(s,x,y,z,c,n=5,r=4.2):
    M=s.mat(c,None,.3,.06);random.seed(int(x*7+z));[s.ell(x+(i%3-1)*r*1.7+random.random(),y+(i//3)*r*.9,z+(i%2)*r*1.2-(i//3)*2,r,r,r,M) for i in range(n+2)]
def goods(s,k,x,y,z,w):
    wd=s.mat('#a8683a','#7a4422',.6,.03,0,1)
    cols=dict(khod=['#d9452e','#f0a32e','#5fa84f','#c9302f'],fol=['#e0a13a','#7ab04a','#d9452e','#e8c07a'],asab=['#a8c04a','#8fb03a','#c8d86a','#a8c04a'],khz=['#e0a050','#d08a3a','#e8b868','#c97a2a'],smk=['#b8c8d4','#8fa8b8','#d8e0e4','#e88a6a'],baq=['#d9452e','#2f7fb0','#f0c23a','#4f9a56'],att=['#c9602a','#e0a13a','#7a8a3a','#8a3a2a'],mak=['#2f5f8a','#a8302a','#e0a13a','#2f7a4a'],hal=['#8a5ab0','#e0719a','#3f9ac9','#f0e4cc'],ays=['#f27fb0','#fff1d6','#a8683a','#8ac6d8'],gel=['#ffb52e','#f27fb0','#8ad8b0','#fff1d6']).get(k)
    for i in range(3):
        X=x+(i-1)*w*.31;s.box(X,y+9,z+10,w*.14,8.5,9,wd,1,(14,0,0));
        if k in('mak','baq','hal'):
            for j in range(5):s.box(X-w*.1+j*w*.05,y+22,z+8,w*.022,9-j%2*1.5,6,s.mat(cols[(i+j)%4],None,.5,.04),.8)
        else: fruit(s,X,y+19,z+10,cols[i],6,4.1)
def window(s,x,y,z,sh,lit,night,arch=0,w=15,h=23):
    fr=s.mat('#e9dcc2',None,.7,.02);s.box(x,y,z+1,w+3.5,h+3.5,2.4,fr,1)
    gl=s.mat('#ffd98a',emi=1.25 if lit else 0) if night and lit else s.mat('#33505c' if not night else '#1a2238',None,.08,.09);s.box(x,y,z+2.4,w,h,1.6,gl,.5);wd=s.mat(sh,None,.55,.03);s.box(x,y,z+4,1,h,.8,wd,.4);s.box(x,y+h*.25,z+4,w,1,.8,wd,.4);s.box(x,y-h-4,z+4,w+6,1.8,4.5,fr,1)
    for q in(-1,1):
        s.push(x+q*(w+1.5),y,z+3.5,q*28 if q>0 else -28);s.box(q*w*.5,0,0,w*.5,h,1.3,wd,.8);[s.box(q*w*.5,-h+4+i*(2*h-8)/7,1.6,w*.38,1.1,.8,wd,.4) for i in range(8)];s.pop()
def balcony(s,x,y,z,w,wash,night):
    st=s.mat('#e2d3b6','#c8b48e',.8,.02,0,4);ir=s.mat('#2c2830',None,.35,.07);s.box(x,y,z+15,w,2.6,16,st,1.2);n=int(w*2/7)
    for i in range(n+1):s.cap(x-w+i*2*w/n,y+13,z+30,.8,.8,10,ir)
    for q in(-1,1):[s.cap(x+q*w,y+13,z+6+i*8,.8,.8,10,ir) for i in range(3)]
    s.box(x,y+25,z+30,w+1.5,1.4,1.5,ir,.8);[s.box(x+q*w,y+25,z+16,1.4,1.3,15,ir,.8) for q in(-1,1)]
    if wash:
        for i in range(int(w*2/13)):
            c=['#d9452e','#fff1d6','#3f8fd0','#f3bf4a','#7ac08a'][(i*2+wash)%5];s.box(x-w+7+i*13,y+13-(i%2)*2,z+34,5,11+(i%3)*2,.9,s.mat(c,None,.9,.01),.8,(0,0,(i%3-1)*3))
def building(s,x,w,H,c,o,night,k):
    z=Z(222);dp=70;random.seed(k);wall=s.mat(c,'#%02x%02x%02x'%tuple(int(int(c[i:i+2],16)*.8) for i in(1,3,5)),.9,.012,0,4);X=x+w/2;hw=w/2-1;sf=86;cor=s.mat('#efe3c8','#d8c49a',.8,.02,0,4)
    s.box(X,(H+sf)/2,z-dp,hw,(H-sf)/2,dp,wall,1.5);s.box(X,H+3,z-dp,hw+4,4,dp+4,cor,2);[s.box(x+4+i*7,H-6,z+2.5,2,3,3,cor,.8) for i in range(int(w/7))];s.box(X,sf+2,z+1,hw+1.5,2.4,3.5,cor,1.2)
    s.box(X,H+7,z-dp,hw-4,.8,dp-4,s.mat('#a88a6a','#8a6a4a',.95,.01,0,4),.5)
    # المحل: فتحة وجوّاها نور ورفوف وبضاعة
    fr=s.mat(o['sg'],None,.5,.04);inn=s.mat('#ffc56a',emi=1.5) if night else s.mat('#e8c89a','#c99a62',.9,.01,0,4)
    for q in(-1,1):s.box(X+q*(hw-5),sf/2,z-10,5.5,sf/2,12,fr,1.4);s.box(X+q*(hw-5),sf/2,z+3,3,sf/2-8,1.2,s.mat('#f3e2b8',None,.5,.04),.8)
    s.box(X,sf/2,z-34,hw-9,sf/2,1.5,inn,.5);s.box(X,2,z-14,hw-9,2,22,s.mat('#b89468','#8a6440',.8,.02,0,8),.6)
    wd=s.mat('#8a5230','#5b2f18',.5,.03,0,1)
    for y in(34,54):
        s.box(X,y,z-27,hw-12,1.4,6,wd,.8)
        for i in range(int((w-28)/9)):s.cyl(x+16+i*9,y+7.5,z-27,3.1,2.7,5.5,s.mat(['#d9822a','#4f9a56','#c9402f','#e0b04a','#2f7fb0'][(i*3+k)%5],None,.15,.07),1)
    goods(s,o['n'],X,2,z+6,w*.86)
    txtbox(s,X,sf-4,z+8,hw-3,10.5,2.6,o['n'],o['sg']);gd=s.mat('#e6b24a',None,.25,.4);[s.box(X,sf-4+q*11,z+9,hw-2,1,2.8,gd,.7) for q in(-1,1)]
    n=int(w/11);aw=s.mat(o['aw'],None,.85,.012);aw2=s.mat('#fff3dc',None,.85,.012)
    for i in range(n):
        ax=x+3+(i+.5)*(w-6)/n;M=aw if i%2 else aw2;b=(w-6)/n/2;s.box(ax,sf-25,z+24,b,1.1,19,M,.8,(27,0,0));s.ell(ax,sf-35.5,z+41,b,5.5,1.3,M)
    for q in(-1,1):s.link((X+q*(hw-4),sf-36,z+40),(X+q*(hw-4),sf-22,z+4),.9,.9,s.mat('#3a3440',None,.4,.06))
    if night:s.lamp(X,sf-30,z-6,5,'#ffb45a',5200)
    # الأدوار
    rows=max(1,round((H-sf-12)/70));cols=max(2,int(w/44))
    for r_ in range(rows):
        y=sf+40+r_*70
        if y+28>H-6:break
        for i in range(cols):
            wx=x+w*(i+.5)/cols;bal=(r_+k)%2==0 and i==(k%cols);window(s,wx,y,z,o['sh'],(r_*3+i*5+k)%3!=0,night)
            if bal or ((r_+k)%2==0 and cols==2 and i==(k+1)%2 and k%3==0): balcony(s,wx,y-29,z,w/cols/2-3,(r_+k)%3,night)
            elif (r_+i+k)%3==0:ac=s.mat('#e6e4dc',None,.5,.04);s.box(wx+2,y-34,z+8,10,6.5,6,ac,1.6);s.cyl(wx-2,y-34,z+14,4.6,4.6,.8,s.mat('#6a6a70',None,.5,.05),.4,(90,0,0))
    for q,t in o['roof']:
        rx=x+q
        if t=='dish':s.link((rx,H+4,z-20),(rx,H+22,z-20),1.2,1.2,s.mat('#777',None) if 0 else s.mat('#777777'));s.ell(rx+3,H+27,z-17,12,12,3,s.mat('#eceae4',None,.35,.06),(-35,25,0));s.link((rx+3,H+27,z-17),(rx+8,H+34,z-6),.7,.7,s.mat('#777777'))
        if t=='tank':s.cyl(rx+10,H+24,z-34,12,12,13,s.mat('#c9d4da','#9fb0ba',.3,.12,0,12,(5,0,0,0)),3);[s.cap(rx+10+a,H+8,z-34+b,1.2,1.2,6,s.mat('#6b4a3a')) for a in(-8,8) for b in(-8,8)]
        if t=='pigeon':
            for a in(0,30):
                for b in(-46,-22):s.cap(rx+a,H+20,z+b,1.5,1.5,16,wd)
            s.box(rx+15,H+48,z-34,19,14,15,s.mat('#b8784a','#8a5230',.6,.03,0,1),1);[s.box(rx+5+i*10,H+52-j*12,z-18.6,3,3.6,1,s.mat('#2a1612'),.8) for i in range(3) for j in range(2)];s.box(rx+15,H+65,z-34,23,2,19,s.mat('#d1452f'),1,(0,0,0));[s.ell(rx-2+i*12,H+70,z-22,4,3,5,s.mat('#f0eee8',None,.7,.02)) for i in range(3)]
def palm(s,x,z,h=150,k=1.):
    t=s.mat('#9a7048','#6b4426',.9,.01,0,12,(7,0,0,0));s.link((x,0,z),(x+6,h,z),7*k,4.6*k,t);lf=s.mat('#4f9a46','#2f6a34',.6,.03,0,14,(4,0,0,0));random.seed(int(x))
    for i in range(13):
        a=i*2*math.pi/13;pr=(x+6,h+2,z)
        for j in range(5):
            u=(j+1)/5;R=54*k*u;q=(x+6+R*math.cos(a),h+2+24*k*math.sin(u*2.5)-26*k*u*u,z+R*math.sin(a));dx=[q[t]-pr[t] for t in range(3)];L=math.sqrt(sum(d*d for d in dx));s.box((pr[0]+q[0])/2,(pr[1]+q[1])/2,(pr[2]+q[2])/2,8*k*(1.15-u*.8),.9,L/2+1.5,lf,.7,(-math.degrees(math.asin(dx[1]/L)),math.degrees(math.atan2(dx[0],dx[2])),0));pr=q
    for i in range(6):s.ell(x+6+8*math.cos(i),h-6-i%2*4,z+8*math.sin(i),3.4,4.4,3.4,s.mat('#a8461c',None,.35,.05))
BC=[(-20,110,300,'#d9b07a',dict(n='fol',sg='#a8302a',aw='#d1452f',sh='#4f7a4a',roof=[(14,'tank'),(70,'dish')])),(92,96,262,'#c98a5a',dict(n='asab',sg='#2f7a4a',aw='#5fa84f',sh='#6b3a24',roof=[(30,'pigeon')])),(190,112,318,'#e6cba0',dict(n='mak',sg='#2f5f8a',aw='#3f8fd0',sh='#2f7a74',roof=[(20,'dish'),(80,'tank')])),(304,88,246,'#e0b890',dict(n='khod',sg='#4f8a3a',aw='#6aa84f',sh='#2f7a74',roof=[(60,'dish')])),(394,102,292,'#d8a07a',dict(n='hal',sg='#5a3a7a',aw='#8a5ab0',sh='#7a4a2a',roof=[(20,'tank'),(76,'dish')])),(498,92,330,'#ecd6b0',dict(n='baq',sg='#c9702a',aw='#f0a32e',sh='#4f7a4a',roof=[(20,'pigeon')])),(592,110,272,'#c9966a',dict(n='khz',sg='#7a3a1c',aw='#d9822a',sh='#2f6a74',roof=[(30,'dish'),(70,'tank')])),(704,104,310,'#dcb88a',dict(n='att',sg='#2f7a74',aw='#24918a',sh='#6b3a24',roof=[(20,'dish')]))]
BA=[(-20,118,290,'#f0e4d0',dict(n='smk',sg='#1f6f9a',aw='#2f9fd0',sh='#2f7fb0',roof=[(30,'dish'),(70,'tank')])),(100,104,240,'#e8c8a8',dict(n='ays',sg='#c9507a',aw='#e88aa8',sh='#4a8a7a',roof=[(60,'dish')])),(208,86,268,'#dfe8e4',dict(n='mak',sg='#2f6a4a',aw='#4f9a56',sh='#2f6a8a',roof=[(20,'tank')])),(590,96,274,'#f3dcc0',dict(n='gel',sg='#d1652f',aw='#ffb52e',sh='#2f7fb0',roof=[(30,'pigeon')])),(690,120,302,'#e0d4c8',dict(n='fol',sg='#a8302a',aw='#d1452f',sh='#5a8a6a',roof=[(20,'dish'),(76,'tank')]))]
def lamppost(s,x,z,night):
    ir=s.mat('#26313a',None,.35,.09);s.cyl(x,6,z,6,4,6,ir,1.5);s.link((x,6,z),(x,150,z),2.4,1.8,ir);s.link((x,150,z),(x+20,160,z),1.6,1.4,ir);s.cyl(x+20,152,z,8,3,4,ir,1);s.ell(x+20,146,z,5.5,5,5.5,s.mat('#ffe2a0',emi=5) if night else s.mat('#fff4d8',None,.1,.08))
    if night:s.lamp(x+20,138,z+2,5,'#ffc070',14000)
def ground(s,al,night):
    s.box(390,-6,Z(250),620,6,Z(24),s.mat('#5c5c66','#4a4a54',.85,.02,0,9),.3);[s.box(i*78+10,.2,Z(250),17,.35,1.6,s.mat('#f0e2b8',None,.8,.02),.2) for i in range(11)]
    pv=s.mat('#d8c39c','#b89c70',.8,.02,0,11,(26,20,0,0)) if not al else s.mat('#e4d8c4','#c4b49a',.8,.02,0,11,(26,20,0,0));cb=s.mat('#efe6d2','#cfc0a0',.7,.02,0,4)
    s.box(390,-1.5,Z(226),620,3.6,Z(5.5),pv,.8);s.box(390,-1.5,Z(230.8),620,3.8,1.6,cb,1);s.box(390,-1.5,Z(289.5),620,3.4,Z(16.5),pv,.8);s.box(390,-1.5,Z(271.5),620,3.8,2.2,cb,1)
def bg(al,night,sc,spp):
    s=Sc();s.light('night' if night else 'day');ground(s,al,night)
    for i,(x,w,H,c,o) in enumerate(BA if al else BC):building(s,x,w,H,c,o,night,i+3)
    if al:
        s.box(445,-8,Z(150),160,2,Z(76),s.mat('#2f9fc9' if not night else '#1f4a7a','#1f7fb0' if not night else '#16305a',.12,.09,0,9),.4)
        rl=s.mat('#f6efe0',None,.6,.03);[s.cyl(300+i*9,14,Z(221),2,2,11,rl,.8) for i in range(33)];s.box(444,26,Z(221),150,2.4,3.4,rl,1.2)
        for bx,by,c,sl in((370,168,'#d1452f','#fff3df'),(470,140,'#2f7fb0','#ffffff'),(530,186,'#e0a13a','#ffe9c0')):
            z=Z(by);s.grp([s.ell(bx,-1,z,24,8,9,s.mat(c,None,.3,.06)),s.ell(bx,2,z,18,6,7,s.mat(c,None,.3,.06))],3);s.link((bx,4,z),(bx,64,z),1.1,.8,s.mat('#6b3a1c'));[s.box(bx+4+i*3.2,14+i*4+ (46-i*4)/2-6,z,1.9,(46-i*4)/2,.8,s.mat(sl,None,.9,.01),.7) for i in range(9)]
        palm(s,332,Z(228),130,.95);palm(s,566,Z(228),118,.88)
    else: palm(s,389,Z(227),96,.62)
    for x in(178,486,694):lamppost(s,x,Z(229),night)
    fl=[('#dcbd92','#9a5236',hx('#3f7a72')),('#d9e4e2','#4a8ea6',hx('#d09058'))][al];s.box(390,-1,Z(306)+700,620,1,700,s.mat(fl[0],fl[1],.22,.035,0,7,(50,*fl[2])),.3)
    if night:
        for x,y in((150,430),(390,620),(620,430),(200,800),(560,820),(390,1020)):s.lamp(x,190,Z(y),16,'#ffa552',30000)
    a=s.render(780,1230,0,-60,sc,spp,5);im=tone(a,.8 if not night else 1.08,1.04);W,H=im.size;g=np.zeros((H,W,4),np.uint8)
    C=dict(d=['#4aa3dc','#bfe3ee','#ffe6bd'],n=['#0c1236','#2c2560','#a8557a'],ad=['#3f9fe0','#a8dcf4','#e8f4f0'],an=['#081230','#16306a','#3a5a96'])['a'*al+('n' if night else 'd')];t=np.linspace(0,1,H)[:,None]*H/(290*sc);A=[np.array([int(c[i:i+2],16) for i in(1,3,5)],float) for c in C];t=np.clip(t,0,1);v=np.where(t<.5,A[0]+(A[1]-A[0])*t*2,A[1]+(A[2]-A[1])*(t*2-1));g[...,:3]=v[:,None,:];g[...,3]=255;B=Image.fromarray(g)
    if night:
        from PIL import ImageDraw,ImageFilter
        d=ImageDraw.Draw(B);random.seed(2);[d.ellipse([x,y,x+r,y+r],fill=(255,243,200,255)) for x,y,r in((random.random()*W,random.random()*200*sc,random.random()*1.3*sc+.6) for _ in range(70))];d.ellipse([428*sc,-20*sc+60*sc*.2,456*sc,8*sc+60*sc*.2],fill=(255,244,206,255))
    B.alpha_composite(im);return B.convert('RGB')
def lantern(s,x,y,z,night,k=1.):
    b=s.mat('#c98f3a','#8a5a1c',.25,.4);s.link((x,y+18*k,z),(x,y+44*k,z),.6,.6,b);s.cyl(x,y+13*k,z,8*k,1.5*k,5*k,b,.8);s.cyl(x,y-10*k,z,6*k,8*k,2.2*k,b,.8);s.cyl(x,y,z,5.4*k,6.2*k,8.5*k,s.mat('#ffb84a',emi=3.6 if night else 1.5),2);[s.cap(x+6.6*k*math.cos(a),y,z+6.6*k*math.sin(a),.8*k,.8*k,8*k,b) for a in(.4,1.45,2.5,3.5,4.6,5.6)]
    if night:s.lamp(x,y-16*k,z+10,5,'#ffa84f',9000)
def front(al,sc,spp):
    s=Sc();s.light('soft');wd=s.mat('#7e4122','#4c220f',.35,.045,0,1) if not al else s.mat('#2a7fae','#195a84',.4,.045,0,1);wl=s.mat('#94512c','#5e2c14',.35,.045,0,1) if not al else s.mat('#f6eeda','#dccba6',.5,.04,0,1);br=s.mat('#dba63f','#b27a24',.22,.45);tl=s.mat('#1f7a74','#a8302a',.2,.06,0,5,(15,0,0,0)) if not al else s.mat('#f0e6cf','#1f6f9a',.2,.06,0,5,(15,0,0,0));z=Z(304)
    for a,b in((-14,258),(382,794)):
        X=(a+b)/2;w=(b-a)/2;s.box(X,24,z,w,24,6,tl,1);s.box(X,3,z,w,5,8.5,wl,2);s.box(X,52,z,w+2,4.4,10,wl,2.6);n=round(w*2/52);[s.box(a+i*2*w/n,26,z,3.4,28,8.6,wd,1.6) for i in range(n+1)]
    for x in(24,150,226,420,528,650):
        s.cyl(x,63,z,9,12.5,9,s.mat('#c4633a','#9a4424',.6,.03,0,4),2);s.tor(x,71,z,12,1.8,s.mat('#c4633a'));random.seed(int(x));g=[s.ell(x+random.uniform(-11,11),80+random.uniform(-4,9),z+random.uniform(-8,8),6.5,6.5,6.5,s.mat('#5aa548','#2f7434',.6,.03,0,9)) for _ in range(10)];s.grp(g,2);[s.ell(x+random.uniform(-13,13),84+random.uniform(-3,9),z+8+random.uniform(-2,5),2.8,2.8,2.8,s.mat(random.choice(['#ff5f8a','#ffd34d','#ffffff','#ff8a3a']),None,.5,.03)) for _ in range(9)]
    HT=(304-84)/CP
    for x,r in((-4,12),(784,12),(520,8)):
        s.cyl(x,HT/2,z,r,r*.86,HT/2,wl,1);s.cyl(x,8,z,r+5,r+2,8,wd,2);s.cyl(x,HT-10,z,r,r+7,10,wd,2);[s.tor(x,y,z,r+.6,1.5,br) for y in(20,HT-24,HT*.5)]
    s.box(390,HT+9,z,410,9,12,wd,2.5);s.box(390,HT+20,z,412,2.6,15,wl,1.6);n=66;[s.cap(-10+i*12.3,HT-6,z+9,1.2,3.2,5,wl) for i in range(n)]
    # الباب: عواميد محفورة وعقد وزجاج ملوّن وضلفتين
    cx=320;R=58;yA=150
    for q in(-1,1):
        x=cx+q*(R+8);s.box(x,yA/2+4,z,8.5,yA/2+4,10,wd,2);s.box(x,yA/2+6,z+9.5,4.2,yA/2-16,2,tl,1);s.box(x,9,z,11.5,9,13,wl,2);s.box(x,yA+6,z,11.5,6,13,wl,2);s.box(x,yA+14,z,9.5,3,11,br,1.2)
    N=22
    for i in range(N):
        a=math.pi*(i+.5)/N;s.box(cx+(R+8)*math.cos(a),yA+14+(R+8)*math.sin(a),z,(R+8)*math.pi/N/2+1,8,10,wd if i%2 else wl,1.4,(0,0,math.degrees(a)-90))
        s.box(cx+(R+18)*math.cos(a),yA+14+(R+18)*math.sin(a),z,(R+18)*math.pi/N/2+1,2.4,12,br,1,(0,0,math.degrees(a)-90))
    s.box(cx,yA+13,z,R+2,3.6,6,wd,1.4);cols=['#e0483a','#f0b030','#2fa58a','#3f8fd0','#e0719a','#f0b030','#2fa58a','#e0483a']
    for i in range(8):
        a=math.pi*(i+.5)/8;s.box(cx+R*.62*math.cos(a),yA+16+R*.62*math.sin(a),z,R*.115*(1),R*.27,1.6,s.mat(cols[i],emi=.95),3,(0,0,math.degrees(a)-90));b=math.pi*i/8
        s.link((cx,yA+16,z+1),(cx+R*math.cos(b),yA+16+R*math.sin(b),z+1),1.6,1.6,wd)
    s.ell(cx,yA+18,z+2,11,11,4,br);txtbox(s,cx,yA+107,z+5,60,14.5,3.4,'qah','#8a2420' if not al else '#14587f');[s.box(cx,yA+107+q*15.5,z+5,62,1.6,4.6,br,1) for q in(-1,1)];[s.box(cx+q*62,yA+107,z+5,1.6,17,4.6,br,1) for q in(-1,1)]
    for q in(-1,1):
        s.push(cx+q*(R-1),0,z+4,-q*(90-28));s.box(-q*26,yA/2+3,0,26,yA/2,2.8,wl,1.2)
        for y,h in((30,20),(74,16)):s.box(-q*26,y,2.4,18,h,2,wd,1.4);s.box(-q*26,y,4,11,h-7,1.6,wl,2.4,(0,0,0));s.ell(-q*26,y,5,4,4,2,br)
        s.box(-q*26,122,1.6,18,22,2.4,wd,1.2);[s.box(-q*26+a,122+b,3.4,7,9,1.2,s.mat(c,emi=.85),1) for a,b,c in((-8.5,10.5,'#f0b030'),(8.5,10.5,'#2fa58a'),(-8.5,-10.5,'#3f8fd0'),(8.5,-10.5,'#e0483a'))]
        s.tor(-q*45,82,6,4.6,1.2,br,(90,0,0));s.ell(-q*45,87,4.4,2.4,2.4,2.4,br);s.pop()
    s.box(cx,1,z+4,R+8,1.6,13,s.mat('#e8dcc4','#c9b994',.3,.05,0,8),1)
    for x in(92,196,452,600,716):lantern(s,x,HT-52,z+8,0,1.15)
    a=s.render(780,360,0,0,sc,spp,4);return tone(a,.84,1.02)
def tilt(s,k,x,ys,sc_,mood,ry,pose,lift=0):
    s.push(x,lift,Z(ys),0,-(PIT-15));p=s.P;i0=len(p);man(s,k,mood,ry=ry,pose=pose,look=(0,4));s.pop();o=np.array([x,lift,Z(ys)],float)
    for i in range(i0,len(p)):
        t,c,R,q,m,fl,kd=p[i];p[i]=(t,o+(c-o)*sc_,R,[v*sc_ for v in q],m,fl,kd)
    # النقش بيتقاس بحجم الشخص
def kanaka(s,x,y,z,k=1.):
    c=s.mat('#d08a4a','#a85a24',.22,.4);s.cyl(x,y+5*k,z,5*k,3.6*k,5*k,c,1);s.cyl(x,y+11*k,z,3.6*k,4.6*k,1.5*k,c,.6);s.link((x+4*k,y+9*k,z),(x+17*k,y+14*k,z+3),1*k,1*k,s.mat('#5b2f18'))
def glass(s,x,y,z,c,k=1.): s.cyl(x,y+5*k,z,2.6*k,3.6*k,5*k,s.mat(c,None,.05,.09),.6);s.cyl(x,y+.6,z,5*k,5.4*k,.7,s.mat('#fff6e4',None,.15,.07),.4)
def bar(al,sc,spp):
    s=Sc();s.light('soft');tw=s.mat('#1f7a74','#0f4a48',.2,.06,0,5,(17,0,0,0)) if not al else s.mat('#f0e6cf','#1f6f9a',.2,.06,0,5,(17,0,0,0));wd=s.mat('#7e4122','#4c220f',.35,.045,0,1) if not al else s.mat('#2a7fae','#195a84',.4,.045,0,1);mr=s.mat('#fbf2df','#d8c8a8',.1,.055,0,8);br=s.mat('#dba63f','#b27a24',.2,.45);cu=s.mat('#d08a4a','#a85a24',.2,.42);brk=s.mat('#c0694a','#9a4a32',.85,.015,0,2,(17,7.5,0,0)) if not al else s.mat('#5aa6cc','#3a86b0',.6,.03,0,2,(17,7.5,0,0))
    zb=Z(172);H=165/CP;s.box(156,H/2,zb,62,H/2,4,brk,1);s.box(96,H/2,zb+4,3.6,H/2,5,wd,1.5);s.box(156,H-3,zb+4,64,4,8,wd,2)
    for i,y in enumerate((H-52,H-92)):
        s.box(156,y,zb+14,56,2,10,wd,1);random.seed(i+al)
        for j in range(8):
            x=106+j*14
            if i==0:glass(s,x,y+2,zb+14,['#b8441c','#3a1a0c','#e0a13a','#b8441c'][j%4],.95)
            else:s.cyl(x,y+11,zb+14,5.2,5.2,8.5,s.mat(['#d9822a','#4f9a56','#c9402f','#e0b04a','#7a3a1c'][j%5],None,.12,.07),1.4);s.cyl(x,y+21,zb+14,4.6,4.6,1.8,br,.7)
    tilt(s,'boss',108,214,.45,'a',12,dict(l=((-78,112,20),(-40,112,58)),r=((72,118,24),(66,178,34)),mouth='grin'));tilt(s,'coal',170,204,.42,'h',-14,dict(l=((-74,106,30),(-22,104,62)),r=((74,106,30),(20,112,64))))
    # الرخامة على شكل L
    zc=Z(258);cx=108;ch=60
    s.box(cx,ch/2-3,zc-2,97,ch/2-3,15,tw,1);s.box(cx,4,zc,99,5,17,wd,1.6);s.box(cx,ch,zc-4,102,3.6,22,mr,2.4);[s.box(14+i*37.6,ch/2-2,zc+13.5,2.6,ch/2-4,2,wd,1) for i in range(6)];s.box(cx,ch-6,zc+14,99,1.5,2,br,.8)
    s.box(30,ch/2-3,Z(205),17,ch/2-3,Z(38),tw,1);s.box(30,ch,Z(203),22,3.6,Z(44),mr,2.4)
    # بابور الرملة والكنك والسماور
    y=ch+3.6;s.box(30,y+4,Z(190),15,4.6,15,cu,2);s.box(30,y+8,Z(190),12.5,1,12.5,s.mat('#c9a878','#8a6a44',.95,.01,0,9),.5);kanaka(s,24,y+9,Z(186));kanaka(s,36,y+9,Z(194),.9)
    s.cyl(28,y+4,Z(232),9,7,4,br,1);s.ell(28,y+20,Z(232),12.5,14,12.5,br);s.cyl(28,y+35,Z(232),8,5,3,br,1);s.cyl(28,y+41,Z(232),3,3,4,cu,1);s.link((28,y+15,Z(232)+11),(28,y+14,Z(232)+20),1.6,1.6,cu);[s.tor(28+q*13,y+22,Z(232),4,1.2,br,(0,0,90)) for q in(-1,1)]
    # الراديو القديم
    rx=180;s.box(rx,y+15,zc-6,21,15,10,wd,6);s.box(rx-6,y+17,zc+4.6,11,9.5,.8,s.mat('#e6c98a','#b8935a',.9,.01,0,14,(3,0,0,0)),1);s.box(rx+12,y+20,zc+4.6,5,6,.8,s.mat('#ffe2a0',emi=1.1),.8);[s.cyl(rx+12-3+q*6,y+8,zc+5,2.3,2.3,1.4,br,.5,(90,0,0)) for q in(0,1)];s.link((rx+16,y+29,zc-12),(rx+26,y+58,zc-16),.7,.5,s.mat('#c8ccd4',None,.2,.4))
    for i,c in enumerate(('#b8441c','#3a1a0c','#b8441c')):glass(s,132+i*12-2,y,zc-10,c,1.)
    a=s.render(212,290,-3,0,sc,spp,4);return tone(a,.86,1.02)
if __name__=='__main__':
    w=sys.argv[1];q=len(sys.argv)>2;sc,spp=(1.2,10) if q else (2.6,30);O='out/'+('_' if q else '')
    for v in w.split(','):
        k,n=v[:-1],int(v[-1])
        if k=='bg':bg(n>1,n%2,sc,spp).save(O+f'bg{n}.png')
        if k=='fw':front(n,sc,spp).save(O+f'fw{n}.png')
        if k=='bar':bar(n,sc if q else 3.6,spp).save(O+f'bar{n}.png')
