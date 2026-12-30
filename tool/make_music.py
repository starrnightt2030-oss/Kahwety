# مزيكا أصلية للحفلات، متألّفة ومتولّدة هنا بالكامل. python3 make_music.py <مجلد الإخراج>
import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt
SR=32000;rg=np.random.default_rng(5)
def env(n,a,d,s=0,r=.05):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)*(1-s)+s*np.minimum(1,t/max(a,1e-4));k=min(n,int(r*SR));e[-k:]*=np.linspace(1,0,k);return e
def dum(v=1):
    n=int(.42*SR);t=np.arange(n)/SR;f=58+75*np.exp(-t/.03);return v*(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.14)+.12*rg.standard_normal(n)*np.exp(-t/.008))
def tek(v=1):
    n=int(.16*SR);t=np.arange(n)/SR;x=rg.standard_normal(n);x=sosfilt(butter(2,[1500,6500],'band',fs=SR,output='sos'),x);return v*.8*(x*np.exp(-t/.022)+.5*np.sin(2*np.pi*620*t)*np.exp(-t/.03))
def riq(v=1):
    n=int(.12*SR);t=np.arange(n)/SR;x=sosfilt(butter(2,6000,'high',fs=SR,output='sos'),rg.standard_normal(n));return v*.35*x*np.exp(-t/.03)
def clap(v=1):
    n=int(.18*SR);t=np.arange(n)/SR;x=sosfilt(butter(2,[900,3200],'band',fs=SR,output='sos'),rg.standard_normal(n));e=sum(np.exp(-np.maximum(0,t-d)/.018)*(t>=d) for d in(0,.011,.024));return v*.5*x*e
def pluck(f,L,v=1): # عود: وتر كاربلس
    n=int((L+.5)*SR);p=int(SR/f);b=rg.uniform(-1,1,p);b=np.convolve(b,[.25,.5,.25],'same');o=np.empty(n)
    for i in range(0,n,p):
        m=min(p,n-i);o[i:i+m]=b[:m];b=.996*(.5*b+.5*np.roll(b,1))
    return v*.75*o*env(n,.002,.9,0,.1)
def reed(f,L,v=1,br=.5): # مزمار/ناي: موجة غنية باهتزاز
    n=int(L*SR);t=np.arange(n)/SR;vb=1+.007*np.sin(2*np.pi*5.6*t)*np.minimum(1,t/.18);ph=2*np.pi*np.cumsum(f*vb)/SR;x=sum(np.sin(k*ph)*a for k,a in((1,1),(2,.6*br),(3,.75*br),(4,.35*br),(5,.4*br),(7,.18*br)));return v*.28*x*env(n,.025,9,.9,.05)*(1+.12*np.sin(2*np.pi*5.6*t))
def pad(f,L,v=1):
    n=int(L*SR);t=np.arange(n)/SR;return v*.1*sum(np.sin(2*np.pi*f*r*t+i) for i,r in enumerate((1,1.004,.5,2.002)))*env(n,.15,9,.9,.25)
def bell(f,L,v=1):
    n=int((L+.6)*SR);t=np.arange(n)/SR;return v*.3*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t/.12)+.3*np.sin(2*np.pi*2*f*t))*np.exp(-t/.45)
def zagh(v=1): # زغروطة
    n=int(1.5*SR);t=np.arange(n)/SR;f=1150+170*np.sign(np.sin(2*np.pi*13*t))*.5+60*np.sin(2*np.pi*.7*t);ph=2*np.pi*np.cumsum(f)/SR;x=np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph);return v*.13*x*(.55+.45*np.sin(2*np.pi*13*t+1))*env(n,.08,9,.9,.25)
class S:
    def __init__(s,bpm,beats):s.b=60/bpm;s.x=np.zeros(int((beats*s.b+3)*SR));s.n=beats
    def put(s,at,y):i=int(at*s.b*SR);m=min(len(y),len(s.x)-i);s.x[i:i+m]+=y[:m]
    def rhythm(s,p,step=.5,v=1,a=0,z=None):
        i=0;t=a
        while t<(z or s.n)-.01:
            c=p[i%len(p)];h=.9+.2*rg.random()
            if c=='D':s.put(t,dum(v*h))
            if c=='T':s.put(t,tek(v*h*.9))
            if c=='t':s.put(t,tek(v*h*.45))
            if c=='C':s.put(t,clap(v*h));
            i+=1;t+=step
    def mel(s,at,notes,inst,root,sc,v=1,**k):
        for d,L in notes:
            if d is not None:o,q=divmod(d,len(sc));s.put(at,inst(root*2**(o+sc[q]/12),L*s.b*.95,v,**k))
            at+=L
        return at
    def out(s,f,rev=.22):
        x=s.x
        for d,g in((.029,.5),(.047,.4),(.083,.3),(.131,.22),(.19,.15)):
            k=int(d*SR);y=np.zeros_like(x);y[k:]=x[:-k]*g*rev;x=x+y
        e=int(s.n*s.b*SR);tail=x[e:e+2*SR].copy();x=x[:e];x[:len(tail)]+=tail;x=np.tanh(x*.9) # لفة من غير قطع
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-15:TP=-1.5','-ar',str(SR),'-b:a','80k','-map_metadata','-1',f],input=x.astype(np.float32).tobytes(),check=True);print(f,round(len(x)/SR,1))
HJ=[0,1,4,5,7,8,10];BY=[0,1.5,3,5,7,8,10];AJ=[0,2,4,5,7,9,11];NB=[0,2,4,7,9]
O=sys.argv[1]+'/'
# الغوريلا: صعيدي تقيل ومزمار بيهرّج
s=S(112,64);s.rhythm('DT.DDtT.',.5);s.rhythm('..C...C.',.5,.7,16)
A=[(0,.5),(2,.5),(3,1),(2,.5),(1,.5),(0,1),(None,.5),(0,.5),(3,.5),(4,.5),(3,1),(2,1)];Bm=[(4,.5),(4,.5),(5,.5),(4,.5),(3,.5),(2,.5),(3,1),(2,.5),(1,.5),(0,.5),(1,.5),(0,2)]
for i in range(8):s.mel(i*8,A if i%4<2 else Bm,reed,233,HJ,.9,br=.9)
for i in range(16):s.mel(i*4,[(0,1),(0,.5),(0,.5),(-3 if i%2 else 0,1),(-1,1)],reed,58.3,HJ,.75,br=.35)
s.out(O+'m_gor.mp3',.15)
# الزفة النوبي: خماسي ودفوف وتصقيف وكورال نداء ورد
s=S(104,64);s.rhythm('D.tD.tD.TtTt',1/3,.95);s.rhythm('.C..C.',2/3,.6)
c1=[(0,1),(1,.5),(2,.5),(3,1),(2,1),(1,.5),(2,.5),(1,.5),(0,.5),(0,2)];c2=[(3,.5),(4,.5),(3,1),(2,1),(1,1),(2,.5),(1,.5),(0,1),(-1,1),(0,1)]
for i in range(8):
    q=c1 if i%2==0 else c2;s.mel(i*8,q,pluck,196,NB,1);
    if i>1:s.mel(i*8,q,reed,392,NB,.42,br=.18)
    if i>3:s.mel(i*8,q,reed,196,NB,.4,br=.3)
s.put(30,zagh());s.out(O+'m_nuba.mp3',.3)
# الفرح: مقسوم سريع وأكورديون
s=S(132,96);s.rhythm('DT.TD.T.',.5);s.rhythm('tttttttt',.5,.4);s.rhythm('..C...C.',.5,.6,32)
v1=[(0,.5),(0,.5),(2,.5),(3,.5),(4,1),(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(3,2)];v2=[(4,.5),(5,.5),(6,.5),(5,.5),(4,1),(3,1),(2,.5),(3,.5),(2,.5),(1,.5),(0,2)];v3=[(7,1),(6,.5),(5,.5),(6,1),(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(1,1),(0,1)]
for i in range(12):s.mel(i*8,[v1,v2,v1,v2,v3,v2][i%6],reed,294,HJ,.8,br=.55);s.mel(i*8,[(0,1),(4,1)]*4,pluck,73.5,HJ,.9)
for t in(30,62,93):s.put(t,zagh())
s.out(O+'m_farah.mp3')
# عيد الميلاد: لحن أصلي مرح
s=S(120,64);s.rhythm('D.T.DDT.',.5,.8);s.rhythm('..C...C.',.5,.7)
b1=[(2,.5),(2,.5),(4,1),(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(3,1),(1,2)];b2=[(1,.5),(1,.5),(3,1),(3,1),(4,.5),(3,.5),(2,.5),(1,.5),(2,1),(0,2)];b3=[(5,1),(5,.5),(6,.5),(7,1),(5,1),(4,.5),(5,.5),(4,.5),(3,.5),(4,2)]
for i in range(8):
    q=[b1,b2,b3,b2][i%4];s.mel(i*8,q,bell,523,AJ,1);i>3 and s.mel(i*8,q,reed,262,AJ,.45,br=.3)
    for j,r in enumerate([0,3,4,0] if i%2 else [0,5,3,4]):s.mel(i*8+j*2,[(r,1),(r+4,1)],pluck,130.8,AJ,.7)
s.put(29,zagh(.8));s.out(O+'m_birth.mp3')
# عيد الأم: هادي بناي وعود
s=S(76,48);s.rhythm('D...t.D.t...',.5,.4)
m1=[(4,1.5),(3,.5),(2,1),(1,1),(2,2)];m2=[(2,1),(3,1),(4,1.5),(5,.5),(4,2)];m3=[(5,1.5),(4,.5),(3,1),(2,1),(3,2)];m4=[(3,1),(2,.5),(1,.5),(0,1),(1,1),(0,2)]
for i in range(8):
    s.mel(i*6,[m1,m2,m3,m4][i%4],reed,440,[0,2,3,5,7,8,10],.55,br=.12);r=[0,5,3,0,0,5,4,0][i]
    s.mel(i*6,[(r,1),(r+2,1),(r+4,1),(r+7,1),(r+4,1),(r+2,1)],pluck,110,[0,2,3,5,7,8,10],.8)
    for d in(0,2,4):s.put(i*6,pad(220*2**([0,2,3,5,7,8,10][(r+d)%7]/12),6*s.b*1.05,.8))
s.out(O+'m_mom.mp3',.4)
# السبوع: هون وزغاريد
s=S(126,64);s.rhythm('DDT.D.T.',.5,.9);s.rhythm('..C...C.',.5,.8)
for t in range(0,64,2):s.put(t,bell(1244,.3,.55));s.put(t+1.5,bell(932,.2,.4))
w1=[(0,.5),(2,.5),(2,.5),(3,.5),(2,1),(0,1),(0,.5),(2,.5),(3,.5),(2,.5),(1,1),(0,1)];w2=[(4,1),(3,.5),(2,.5),(3,1),(2,1),(1,.5),(2,.5),(1,.5),(0,.5),(0,2)]
for i in range(8):s.mel(i*8,w1 if i%2==0 else w2,reed,262,BY,.7,br=.4);s.mel(i*8,[(0,1),(4,1)]*4,pluck,65.4,BY,.8)
for t in(14,30,46,60):s.put(t,zagh())
s.out(O+'m_sebou.mp3')
