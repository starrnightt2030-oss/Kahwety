from man import *
def cat(s,ph,ry=56,sit=0):
    m=s.mat('#e8923c','#8a4218',.75,.02,0,10,(.36,.62,0,0));w=s.mat('#fff3e0',None,.8,.015);pk=s.mat('#f08a8a',None,.5,.04);dk_=s.mat('#1a0c08',None,.15,.08)
    s.push(0,0,0,ry);T=[]
    # الجسم على محور z
    b=[s.ell(0,44,-24,19,20,24,m),s.ell(0,46,4,17.5,18.5,28,m),s.ell(0,49,27,16,18,17,m)]
    for i,(q,z) in enumerate(((-1,28),(1,28),(-1,-28),(1,-28))):
        a=math.sin(ph+(0 if i in(0,3) else math.pi));dz=a*13;lift=max(0,math.cos(ph+(0 if i in(0,3) else math.pi)))*6;kn=(q*9,24,z+dz*.45+(4 if i>1 else 0));ft=(q*9,6+lift,z+dz)
        b+=[s.link((q*9,42,z),kn,9.5 if i>1 else 8,6.4,m),s.link(kn,ft,6.2,5.2,m)];s.ell(ft[0],ft[1]-1,ft[2]+4,6,4.6,8,w)
    p=np.array([0,54,-42.]);r=8
    for i in range(6):
        u=i/6;n=p+np.array([math.sin(ph*.5+u*3)*3*u,9*math.cos(u*2.2-.6)+2,-8*math.cos(u*2.4)]);b.append(s.link(tuple(p),tuple(n),7.2-u*2,7-u*2,m));p=n
    s.grp(b,7);s.ell(*p,6.2,7,6.2,w);s.grp([s.ell(0,36,30,12,13,13,w),s.ell(0,31,4,12,6,24,w)],4)
    hy,hz=78+math.sin(ph*2)*1.2,42
    s.grp([s.ell(0,hy,hz,24,21,21,m),s.ell(-11,hy-7,hz+10,12,10.5,11,m),s.ell(11,hy-7,hz+10,12,10.5,11,m)],7)
    for q in(-1,1):
        s.push(q*15,hy+19,hz-1,0,-6,-q*20);s.cyl(0,1,0,9.5,2,8.5,m,1.4);s.cyl(0,.4,3.2,6.4,1,6.4,pk,.7);s.pop()
        s.ell(q*9.8,hy+3.5,hz+16.5,7.4,8.4,6,s.mat('#d7f06a',None,.08,.09));s.ell(q*9.4,hy+3.5,hz+21,2.6,6,2.4,dk_);s.ell(q*9.4-1.4,hy+7,hz+22.6,1.4,1.6,1,s.mat('#ffffff',emi=1.4))
        [s.link((q*9,hy-7-i*2.4,hz+20),(q*30,hy-4-i*5,hz+15),.5,.3,s.mat('#fffaf0',None,.5,.03)) for i in range(3)]
    s.grp([s.ell(-5.5,hy-8.5,hz+20,8,6.4,6,w),s.ell(5.5,hy-8.5,hz+20,8,6.4,6,w),s.ell(0,hy-14,hz+16,7,5,6,w)],2.4);s.ell(0,hy-3.6,hz+25.4,3.6,2.6,2,pk)
    s.link((0,hy-7,hz+26),(-5,hy-10.5,hz+25),.8,.7,dk_);s.link((0,hy-7,hz+26),(5,hy-10.5,hz+25),.8,.7,dk_)
    s.tor(0,60,33,15.5,2.6,s.mat('#c9302f',None,.5,.04),(-38,0,0));s.ell(0,50,47,4,4,4,s.mat('#e6b24a',None,.2,.45));s.pop()
def go(sc=2,spp=30,n=4):
    return [shot(lambda s:cat(s,i*2*math.pi/n),150,130,-75,-116,sc,spp,16) for i in range(n)]
if __name__=='__main__':
    A=go(3,20);W=Image.new('RGBA',(450*4,390+0),(200,150,110,255));[W.alpha_composite(a,(i*450,0)) for i,a in enumerate(A)];W.resize((1200,260)).save('out/_cat.png')
