import math,subprocess,os,numpy as np
from PIL import Image
PIT=42.;SP=math.sin(math.radians(PIT));CP=math.cos(math.radians(PIT))
D=os.path.dirname(os.path.abspath(__file__))
def hx(c):
    if isinstance(c,(tuple,list)): return tuple(c)
    c=c.lstrip('#');return tuple(((int(c[i:i+2],16)/255)**2.2) for i in(0,2,4))
def rot(rx=0,ry=0,rz=0):
    rx,ry,rz=[math.radians(a) for a in(rx,ry,rz)];cx,sx,cy,sy,cz,sz=math.cos(rx),math.sin(rx),math.cos(ry),math.sin(ry),math.cos(rz),math.sin(rz)
    X=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]);Y=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);Z=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]]);return Y@X@Z
class Sc:
    def __init__(s): s.M=[];s.P=[];s.L=[];s.T=[];s.mk={};s.org=np.zeros(3);s.R=np.eye(3);s.stk=[];s.fl=0;s.sun=None
    def push(s,x=0,y=0,z=0,ry=0,rx=0,rz=0): s.stk.append((s.org,s.R));s.org=s.org+s.R@np.array([x,y,z],float);s.R=s.R@rot(rx,ry,rz);return s
    def pop(s): s.org,s.R=s.stk.pop()
    def mat(s,a,b=None,rough=.6,spec=.03,emi=0,pat=0,q=(0,0,0,0)):
        k=(hx(a),hx(b or a),rough,spec,emi,pat,tuple(q))
        if k not in s.mk: s.mk[k]=len(s.M);s.M.append(k)
        return s.mk[k]
    def add(s,t,x,y,z,p,m,r=(0,0,0),kids=()):
        c=s.org+s.R@np.array([x,y,z],float);R=(s.R@rot(*r)).T;s.P.append((t,c,R.flatten(),list(p)+[0]*(6-len(p)),m,s.fl,kids));return len(s.P)-1
    def box(s,x,y,z,a,b,c,m,rd=1.,r=(0,0,0)): return s.add(0,x,y,z,(a,b,c,min(rd,a,b,c)*.98),m,r)       # نص الأبعاد
    def ell(s,x,y,z,a,b,c,m,r=(0,0,0)): return s.add(1,x,y,z,(a,b,c),m,r)
    def cap(s,x,y,z,r1,r2,h,m,r=(0,0,0)): return s.add(2,x,y,z,(r1,r2,h),m,r)
    def cyl(s,x,y,z,r1,r2,h,m,rd=.8,r=(0,0,0)): return s.add(3,x,y,z,(r1,r2,h,min(rd,h*.9,max(.1,min(r1,r2)*.9))),m,r)
    def tor(s,x,y,z,R,q,m,r=(0,0,0)): return s.add(4,x,y,z,(R,q),m,r)
    def link(s,p,q,r1,r2,m):
        p=np.array(p,float);q=np.array(q,float);d=q-p;L=np.linalg.norm(d);u=d/L;rx=math.degrees(math.acos(max(-1,min(1,u[1]))));ry=math.degrees(math.atan2(u[0],u[2]));c=(p+q)/2;return s.cap(*c,r1,r2,L/2,m,(rx,ry,0))
    def grp(s,ids,k): 
        return s.add(6,0,0,0,(k,),0,(0,0,0),tuple(ids))
    def lamp(s,x,y,z,r,c,pw): p=s.org+s.R@np.array([x,y,z],float);c=hx(c);s.L.append((*p,r,*[q*pw for q in c]))
    def tex(s,im):
        n=f'{D}/tx{len(s.T)}_{os.getpid()}.raw';im=im.convert('RGBA');open(n,'wb').write(im.tobytes());s.T.append((n,*im.size));return len(s.T)-1
    def light(s,k):
        s.sun={'day':((-.55,.95,.62),(3.3,2.75,2.05),(.62,.8,1.05),(.62,.5,.4),.05),'night':((-.5,.9,.6),(.34,.38,.62),(.20,.21,.42),(.20,.13,.17),.08),'soft':((-.5,1,.6),(2.5,2.15,1.7),(.8,.88,1.),(.7,.6,.5),.12)}[k]
    def render(s,w,h,x0,y0,sc,spp=24,dn=4,pit=None):
        f=f'{D}/sc_{os.getpid()}.txt';d,c,t,b,r=s.sun
        with open(f,'w') as o:
            o.write('s '+' '.join(map(str,(*d,*c,*t,*b,r)))+'\n')
            for n,a,b in s.T:o.write(f't {n} {a} {b}\n')
            for a,b,ro,sp,em,pt,q in s.M:o.write('m '+' '.join('%.5g'%v for v in(*a,*b,ro,sp,em))+f' {pt} '+' '.join('%.5g'%v for v in q)+'\n')
            for l in s.L:o.write('l '+' '.join('%.5g'%v for v in l)+'\n')
            for t,c,R,p,m,fl,kd in s.P:o.write(f'p {t} '+' '.join('%.5g'%v for v in(*c,*R,*p))+f' {m} {fl} {len(kd)} '+' '.join(map(str,kd))+'\n')
        W,H=round(w*sc),round(h*sc);g=f'{D}/o_{os.getpid()}.bin';subprocess.run([f'{D}/t',f,g,str(W),str(H),str(spp),str(x0),str(y0),str(sc),str(PIT if pit is None else pit),str(dn)],check=True);a=np.fromfile(g,np.float32).reshape(H,W,4);os.remove(g);os.remove(f);return a
def tone(a,ex=1.,sat=1.12):
    c=np.clip(a[...,:3]*ex,0,None);x=c*.62;c=np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1);g=c.mean(-1,keepdims=True);c=np.clip(g+(c-g)*sat,0,1)**(1/2.2);return Image.fromarray((np.dstack([c,np.clip(a[...,3:],0,1)])*255+.5).astype(np.uint8),'RGBA')
Z=lambda ys:ys/SP
