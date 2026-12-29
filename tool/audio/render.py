# أصوات اللعبة: كلها متولّدة بالحساب أو من تسجيلات أصحاب اللعبة. مفيش أي تسجيل محمي
import numpy as np, subprocess, glob, os
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=32000; A='/home/claude/kahwety/assets/game/a/'; rng=np.random.default_rng(7)
def f(kind,fc,x,o=2): return sosfilt(butter(o,np.array(fc)/(SR/2),kind,output='sos'),x)
def save(n,x,peak=.7,br='64k'):
    x=np.asarray(x,float); x=x/max(1e-9,np.abs(x).max())*peak
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','32000','-b:a',br,A+n+'.mp3'],stdin=subprocess.PIPE);p.communicate(x.astype('<f4').tobytes());print(n,round(len(x)/SR,1),os.path.getsize(A+n+'.mp3')//1024,'KB')
def rev(x,t=1.1,w=.22,seed=1):
    n=int(SR*t);r=np.random.default_rng(seed).normal(size=n)*np.exp(-np.arange(n)/SR*6.9/t);r=f('lowpass',4200,f('highpass',180,r));r/=np.sqrt((r**2).sum());return np.concatenate([x,np.zeros(n)])+w*fftconvolve(np.concatenate([x,np.zeros(1)]),r)[:len(x)+n]
def mixin(b,x,t,g=1):
    i=int(t*SR)
    if i<0: x=x[-i:];i=0
    n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def modal(parts,d,att=.0008):  # [(تردد، قوة، زمن الخفوت)]
    t=T(d);x=sum(a*np.sin(2*np.pi*fr*t+rng.uniform(0,6))*np.exp(-t/tau) for fr,a,tau in parts);return x*np.minimum(1,t/att)
def tick(fc,d,bw=.5): n=rng.normal(size=int(d*SR))*np.exp(-T(d)/(d/5));return f('bandpass',[fc*(1-bw/2),min(SR*.48,fc*(1+bw/2))],n)
def pad(x,n): return np.concatenate([x,np.zeros(max(0,n-len(x)))])
# كوباية إزاز، طبق صيني، معلقة
def glass(b=2300,d=.5): r=[1,1.58,2.31,3.2,4.35];x=modal([(b*k*rng.uniform(.99,1.01),1/(i+1)**1.1,.09/(1+i*.6)) for i,k in enumerate(r) if b*k<SR*.47],d);y=tick(5200,.012);x[:len(y)]+=y*.5;return x
def china(b=1500,d=.35): x=modal([(b,1,.05),(b*2.2,.6,.03),(b*3.1,.4,.02),(b*4.3,.25,.012)],d);y=tick(3000,.02);x[:len(y)]+=y*.8;return x
def spoon(n=7):
    b=np.zeros(int(SR*(n*.17+.4)))
    for i in range(n): mixin(b,glass(rng.uniform(2700,3300),.25),i*.165+rng.uniform(-.015,.015),rng.uniform(.4,.8))
    return b
def wood(fc=900,d=.08): return modal([(fc,1,.016),(fc*1.7,.6,.01),(fc*2.9,.4,.006)],d)+pad(tick(2600,.02)*.7,int(d*SR))
def bubble():
    b=np.zeros(int(SR*2.6))
    t=0
    while t<2.2:
        d=rng.uniform(.02,.05);tt=T(d);f0=rng.uniform(170,420);x=np.sin(2*np.pi*(f0*tt+f0*rng.uniform(3,9)*tt**2))*np.exp(-tt/(d/3));mixin(b,x,t,rng.uniform(.4,1));t+=rng.uniform(.018,.06)
    e=np.minimum(1,np.arange(len(b))/SR/.4)*np.minimum(1,(2.6-np.arange(len(b))/SR)/.6);return f('lowpass',1400,b*e)
def dice():
    b=np.zeros(int(SR*.9));t=0
    for i in range(9): mixin(b,wood(rng.uniform(900,1700)),t,.9*.82**i);t+=rng.uniform(.03,.09)*(1+i*.12)
    return b
# همهمة الناس: من تسجيلات أصوات اللعبة نفسها، فوق بعض وبعيدة
def babble(d,seed,lp=1500,layers=9):
    r=np.random.default_rng(seed);C=[]
    for p in sorted(glob.glob(A+'v_*.mp3')):
        q=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4');C.append(q/np.sqrt((q**2).mean()))
    b=np.zeros(int(SR*d))
    for l in range(layers):
        t=-r.uniform(0,3);g=r.uniform(.5,1)
        while t<d:
            q=C[r.integers(len(C))];s=r.uniform(.82,1.12);n=int(len(q)/s);q=np.interp(np.arange(n)*s,np.arange(len(q)),q);a=r.integers(0,max(1,n//3));q=q[a:]*np.minimum(1,np.arange(n-a)/(.15*SR))*np.minimum(1,(n-a-np.arange(n-a))/(.2*SR));mixin(b,q,t,g);t+=len(q)/SR+r.uniform(.1,1.6)
    return rev(f('lowpass',lp,f('highpass',170,b)),1.3,.75,seed)[:len(b)]
def loop(x,d,c=2.0): # تكرار من غير قطعة
    n=int(d*SR);m=int(c*SR);y=x[:n].copy();w=np.linspace(0,1,m);y[:m]=y[:m]*np.sqrt(w)+x[n:n+m]*np.sqrt(1-w);return y
def ambience(sea,seed):
    d=46;D=d+2;b=babble(D,seed)*.05;r=np.random.default_rng(seed)
    n=r.normal(size=len(b));b+=f('lowpass',380,n)*.05
    for t in np.arange(1,D,1.05): mixin(b,[glass,china,wood][r.integers(3)](r.uniform(1300,2600)),t+r.uniform(-.5,.5),r.uniform(.01,.05))
    for t in (4,17,31,40): mixin(b,spoon(r.integers(5,9)),t+r.uniform(0,2),.035)
    for t in (9,22.5,36): mixin(b,bubble(),t+r.uniform(0,2),.09)
    for t in (12.5,27,43): mixin(b,dice(),t,.10)
    for t in (7,25,39):
        dur=5;tt=T(dur);e=np.exp(-((tt-2.5)/1.1)**2);m=f('lowpass',300,r.normal(size=len(tt)))*2+.3*np.sign(np.sin(2*np.pi*(62+6*e)*tt));mixin(b,f('lowpass',420,m)*e,t,.035) # عربية معدّية
    for t in (15,34.5): 
        for k in (0,.22): tt=T(.16);x=sum(np.sign(np.sin(2*np.pi*h*tt)) for h in (415,520))*np.minimum(1,tt/.01)*np.minimum(1,(.16-tt)/.02);mixin(b,f('lowpass',1100,x),t+k,.012) # كلاكس بعيد
    if sea:
        for t in np.arange(0,D,6.2): tt=T(6);e=np.sin(np.pi*tt/6)**2.2;mixin(b,f('bandpass',[250,2600],r.normal(size=len(tt)))*e,t,.05)
        for t in (5,19,33): 
            for k in range(3): tt=T(.32);x=np.sin(2*np.pi*(1750*tt-1500*tt**2+60*np.sin(2*np.pi*22*tt)/22))*np.sin(np.pi*tt/.32);mixin(b,x,t+k*.42,.012)
    return loop(b,d)
save('s_amb0',ambience(0,3),.75);save('s_amb1',ambience(1,5),.75)
save('s_clink',rev(np.concatenate([china(1700,.18),np.zeros(400)]),.4,.1),.6);save('s_glass',rev(glass(2500,.4)+pad(china(1200,.2)*.8,int(.4*SR)),.4,.1),.6);save('s_dice',rev(dice(),.4,.12),.7)
x=np.zeros(int(SR*.6));[mixin(x,modal([(k*h,a,.07) for h,a in ((1,1),(1.5,.7),(2.37,.5),(3.1,.3))],.3),t,g) for t,k,g in ((0,3100,.8),(.06,3600,.7),(.13,2800,.6),(.21,3900,.35))];save('s_coin',rev(x,.4,.1),.6)
x=f('bandpass',[1500,7000],rng.normal(size=int(.16*SR)))*np.sin(np.pi*T(.16)/.16)**.6;save('s_card',np.concatenate([x,wood(700,.05)*.6]),.4)
x=np.zeros(int(SR*1.3));tt=T(1.1);mixin(x,f('bandpass',[500,3200],rng.normal(size=len(tt)))*np.minimum(1,tt/.1)*np.minimum(1,(1.1-tt)/.2)*(.7+.3*np.sin(2*np.pi*13*tt)),0,.5);save('s_pour',x+pad(bubble()[:int(SR*1.1)]*.7,len(x)),.4)
save('s_spoon',rev(spoon(6),.4,.1),.45);save('s_shisha',bubble(),.5)
# ===== آلات =====
def ks(fr,d,br=.5,dec=.996,seed=0):
    N=max(4,int(round(SR/fr-.5)));n=int(d*SR*fr/(SR/(N+.5)))+8;r=np.random.default_rng(seed+int(fr*10));e=np.zeros(n);u=r.uniform(-1,1,N);u=lfilter([br],[1,-(1-br)],u);u-=u.mean();pk=max(2,int(N*.14));u=u-.8*np.roll(u,pk);e[:N]=u
    a=np.zeros(N+2);a[0]=1;a[N]=-dec*.5;a[N+1]=-dec*.5;y=lfilter([1],a,e);ratio=fr/(SR/(N+.5));m=int(d*SR);return np.interp(np.arange(m)*ratio,np.arange(n),y)
def body(x,peaks): return x*.55+sum(g*f('bandpass',[p*.86,p*1.16],x) for p,g in peaks)
def oud(fr,d,v=1,s=0): x=ks(fr*2**(2/1200),d,.42,.9945,s)+ks(fr*2**(-3/1200),d,.36,.9945,s+5);y=tick(1800,.012)*.25;x[:len(y)]+=y;x=body(x,[(110,.8),(210,1),(430,.55)]);return f('lowpass',3600,x)*v*np.minimum(1,(d-T(d))/.04)
def qanun(fr,d,v=1,s=0): x=ks(fr*1.0012,d,.85,.9965,s)+ks(fr*.9989,d,.8,.9965,s+3)+ks(fr*1.0003,d,.9,.9965,s+7);return body(f('highpass',200,x),[(520,.5),(1300,.35)])*v*.7*np.minimum(1,(d-T(d))/.05)
def vib(fr,d,r=5.6,c=22,dl=.22): t=T(d);return 2*np.pi*np.cumsum(fr*2**((c*np.minimum(1,np.maximum(0,t-dl)/.25)*np.sin(2*np.pi*r*t))/1200))/SR
def env(d,a,r): t=T(d);return np.minimum(1,t/a)*np.minimum(1,(d-t)/r)
def saw(ph,K): return sum(np.sin(k*ph)/k for k in range(1,K+1))
def strings(fr,d,v=1):
    x=0
    for c,rr in ((-9,5.1),(-3,5.7),(4,5.4),(10,6.0)): x=x+saw(vib(fr*2**(c/1200),d,rr,16)+rng.uniform(0,6),max(2,min(14,int(5200/fr))))
    x=x+f('bandpass',[1500,4500],rng.normal(size=len(x)))*.05;return f('lowpass',3000,x)*env(d,min(.09,d/4),min(.14,d/3))*v*.32
def ney(fr,d,v=1): p=vib(fr,d,5.2,26,.3);x=np.sin(p)+.42*np.sin(2*p)+.16*np.sin(3*p);n=f('bandpass',[fr*.8,min(SR*.45,fr*3.2)],rng.normal(size=len(x)));return (x+n*.5)*env(d,.07,.1)*v*.6
def acc(fr,d,v=1): x=saw(vib(fr*1.003,d,6,5),9)+saw(vib(fr*.997,d,5.8,5),9)-.5*saw(vib(fr*1.003,d,6,5)*2,5);return f('lowpass',3400,f('highpass',220,x))*env(d,.025,.05)*v*.35
def mizmar(fr,d,v=1): x=saw(vib(fr,d,6.3,30,.12),min(18,int(9000/fr)));x=x*.3+f('bandpass',[950,1500],x)*1.4+f('bandpass',[2500,3400],x)*1.1;return x*env(d,.02,.04)*v*.4
def dum(v=1): t=T(.38);return (np.sin(2*np.pi*(92*t+14*(1-np.exp(-t/.03))*.1+3.2*(1-np.exp(-t/.02))))*np.exp(-t/.11)+pad(tick(700,.02)*.4,len(t)))*v
def tek(v=1): return (modal([(1150,.6,.02),(2050,.5,.016),(3300,.4,.012)],.14)+pad(tick(4200,.05,.9)*1.0,int(.14*SR)))*v*.7
def riq(v=1): t=T(.16);return (f('highpass',6000,rng.normal(size=len(t)))*np.exp(-t/.035)+modal([(6300,.3,.05),(7900,.3,.04),(9100,.2,.03)],.16))*v*.32
MQ=dict(bayati=[0,150,300,500,700,800,1000],rast=[0,200,350,500,700,900,1050],hijaz=[0,100,400,500,700,800,1000],nahawand=[0,200,300,500,700,800,1100],ajam=[0,200,400,500,700,900,1100])
def nt(m,root,deg): o,i=divmod(deg,7);return root*2**(o+MQ[m][i]/1200)
def old(x): # راديو زمان
    x=f('bandpass',[170,4300],x);x=np.tanh(x/np.abs(x).max()*1.6);n=rng.normal(size=len(x));return x+f('bandpass',[900,5000],n)*.006+(rng.random(len(x))<.00006)*rng.uniform(-.12,.12,len(x))
def play(b,ins,m,root,seq,t,beat,v=1,leg=1.05,**k):
    for deg,L in seq:
        if deg is not None: mixin(b,ins(nt(m,root,deg),max(.08,L*beat*leg),v,**k),t)
        t+=L*beat
    return t
def drums(b,t0,bars,beat,pat,v=1,rq=1):
    n=len(pat)
    for k in range(bars):
        for i,c in enumerate(pat):
            t=t0+(k*n+i)*beat/2+rng.normal(0,.004)
            if c=='D':mixin(b,dum(.95),t,v)
            if c=='T':mixin(b,tek(.7),t,v)
            if c=='t':mixin(b,tek(.3),t,v)
            if rq:mixin(b,riq(.8 if i%2==0 else .4),t,v*.7)
MAQ='DT-TD-T-';BAL='DD-TD-Tt';WAH='D-TTD-T-'
# ١: تقسيم عود بياتي على دوكاه
R=146.83
b=np.zeros(int(SR*62));t=.4;rg=np.random.default_rng(11)
ph=[[(0,2),(1,.5),(2,.5),(3,2),(2,.4),(1,.4),(0,2.4)],[(3,.5),(4,1.4),(3,.3),(4,.3),(5,.5),(4,1.8),(3,.5),(2,.5),(1,.6),(0,2.2)],[(4,.35),(5,.35),(6,.35),(7,2.1),(6,.35),(5,.35),(4,1.6),(3,.35),(4,.35),(3,.35),(2,.35),(1,1),(0,2)],[(7,.8),(8,.35),(9,.35),(8,.35),(7,1.6),(6,.35),(7,.35),(6,.35),(5,.35),(4,1.8)],[(4,.3),(3,.3),(5,.3),(4,.3),(3,.3),(2,.3),(4,.3),(3,.3),(2,.3),(1,.3),(3,.3),(2,.3),(1,.3),(0,2.6)],[(-3,.6),(-2,.4),(-1,.4),(0,1.4),(1,.3),(0,.3),(-1,.4),(0,2.8)]]
for p in ph:
    for deg,L in p:
        fr=nt('bayati',R,deg);d=L*.62*rg.uniform(.93,1.1)
        if L>=1.6:
            mixin(b,oud(fr,2.2,1,3),t);n=int((d-.45)/.085)
            for i in range(n): mixin(b,oud(fr,.5,.34+.3*i/max(1,n),i),t+.45+i*.085)
        else: mixin(b,oud(fr,1.5,.85,2),t)
        t+=d
    mixin(b,oud(R/2,2.6,.7,9),t-.9);t+=.75
save('r_1',old(rev(b[:int((t+2)*SR)],1.6,.25)),.8,'56k')
# ٢: قعدة طرب، راست، مقدمة وترد عليها الآلات
R=130.81;q=.62;b=np.zeros(int(SR*82));t=.3
L1=[(4,1),(4,.5),(5,.5),(4,.5),(3,.5),(2,1),(3,.5),(2,.5),(1,1),(0,2)];L2=[(0,.5),(1,.5),(2,1),(3,.5),(4,.5),(5,1),(4,.5),(3,.5),(4,3)];L3=[(7,1.5),(6,.5),(5,.5),(6,.5),(7,1),(8,.5),(7,.5),(6,1),(5,.5),(4,.5),(4,1)];L4=[(4,.5),(5,.5),(4,.5),(3,.5),(2,.5),(3,.5),(2,.5),(1,.5),(0,.5),(1,.5),(2,.5),(1,.5),(0,2)];FL=[(4,.25),(5,.25),(6,.25),(7,.25),(6,.25),(5,.25),(4,.25),(3,.25),(2,.5),(1,.5),(0,1)]
st=t
for k,(p,ins) in enumerate([(L1,'s'),(L2,'s'),(L1,'o'),(FL,'q'),(L2,'n'),(L3,'s'),(L4,'s'),(L3,'q'),(L4,'o'),(FL,'q'),(L1,'s'),(L4,'s')]):
    s0=t
    if ins=='s': t=play(b,strings,'rast',R*2,p,s0,q,.85);play(b,strings,'rast',R,p,s0,q,.6);play(b,qanun,'rast',R*2,p,s0,q,.35)
    if ins=='o': t=play(b,oud,'rast',R*2,p,s0,q,1.0,1.8);play(b,strings,'rast',R,[(0,4),(4,4)],s0,q,.22)
    if ins=='q': t=play(b,qanun,'rast',R*4,p,s0,q,.9,2);
    if ins=='n': t=play(b,ney,'rast',R*4,p,s0,q,.6);play(b,strings,'rast',R,[(0,4),(2,2),(0,2)],s0,q,.22)
    play(b,oud,'rast',R/1,[(0,2),(4,2)]*int((t-s0)/q/4),s0,q,.38,1)
drums(b,st,int((t-st)/(q*4)),q,WAH,.5);save('r_2',old(rev(b[:int((t+1.6)*SR)],1.5,.28)),.8,'56k')
# ٣: بلدي، أكورديون وطبلة، حجاز
R=146.83;q=.5;b=np.zeros(int(SR*70));t=.2;st=t
B1=[(0,.5),(0,.25),(1,.25),(2,.5),(1,.5),(0,.5),(1,.25),(2,.25),(3,1)];B2=[(4,.5),(3,.25),(4,.25),(5,.5),(4,.5),(3,.5),(2,.25),(3,.25),(2,.5),(1,.5)];B3=[(7,1),(6,.25),(5,.25),(6,.5),(5,.25),(4,.25),(5,.25),(4,.25),(4,1)];B4=[(4,.25),(3,.25),(2,.25),(3,.25),(2,.25),(1,.25),(2,.25),(1,.25),(0,1),(None,.5),(0,.5)]
for r in range(4):
    for p,o in ((B1,1),(B4,1),(B2,2),(B4,1)) if r%2==0 else ((B3,2),(B2,2),(B3,2),(B4,1)):
        s0=t;t=play(b,acc,'hijaz',R*o*1.0*2,p,s0,q,.8,.98)
        if r>1: play(b,oud,'hijaz',R*o,p,s0,q,.5,1.5)
drums(b,st,int((t-st)/(q*4)),q,BAL,.75);save('r_3',old(rev(b[:int((t+1.2)*SR)],1.0,.18)),.8,'56k')
# ٤: ليلة على البحر، سمسمية وناي، عجم
R=174.61;q=.44;b=np.zeros(int(SR*66));t=.2;st=t
M1=[(0,.5),(2,.5),(4,.5),(2,.5),(3,.5),(4,.5),(3,.5),(1,.5)];M2=[(2,.5),(3,.5),(4,1),(5,.5),(4,.5),(3,.5),(2,.5)];M3=[(4,1),(3,.5),(2,.5),(1,.5),(2,.5),(0,1)]
for r in range(5):
    for p in (M1,M2,M1,M3):
        s0=t;t=play(b,qanun,'ajam',R*2,p,s0,q,.85,2.2);play(b,oud,'ajam',R,[(0,1),(4,1),(0,1),(4,1)],s0,q,.45,1)
        if r in(1,3,4): play(b,ney,'ajam',R*4,[(4,2),(2,2)] if p is M1 else [(5,1),(4,1),(2,2)] if p is M2 else [(1,2),(0,2)],s0,q,.4)
drums(b,st,int((t-st)/(q*4)),q,MAQ,.55);save('r_4',old(rev(b[:int((t+1.4)*SR)],1.4,.24)),.8,'56k')
# الافتتاح والفوز
R=146.83;q=.3;b=np.zeros(int(SR*8));s=play(b,oud,'hijaz',R*2,[(0,.5),(1,.5),(2,.5),(3,.5),(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(3,1)],.1,q,1,2);t=play(b,strings,'hijaz',R*2,[(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(1,.5),(2,.5),(0,3)],s,q,.8);play(b,qanun,'hijaz',R*4,[(4,1),(5,.5),(4,.5),(3,.5),(2,.5),(1,.5),(2,.5),(0,3)],s,q,.5,2);drums(b,.1,4,q,MAQ,.6);save('s_open',rev(b[:int((t+.6)*SR)],1.4,.25),.75)
b=np.zeros(int(SR*2.2));play(b,qanun,'ajam',R*4,[(0,.5),(2,.5),(4,.5),(7,2)],0,.2,.9,4);play(b,oud,'ajam',R*2,[(0,.5),(2,.5),(4,.5),(7,2)],0,.2,.9,4);[mixin(b,f('bandpass',[900,3200],tick(1700,.05,1.2)),.62+i*.11+rng.uniform(-.02,.02),1.4) for i in range(9)];save('s_win',rev(b,.9,.22),.7)
# الباعة
b=np.zeros(int(SR*3.4));[mixin(b,modal([(k,a,tau) for k,a,tau in ((820,1,.35),(1460,.8,.26),(2310,.6,.2),(3370,.4,.12),(4800,.3,.08))],1.0),t,g) for t,g in ((0,1),(.24,.7),(.38,.8),(.52,1),(.98,.7),(1.12,.9),(1.7,1),(1.94,.7),(2.08,.8))];save('s_gas',rev(b,.7,.18),.6)
b=np.zeros(int(SR*9));q=.42;s=play(b,mizmar,'hijaz',293.66,[(0,.5),(1,.25),(2,.25),(3,1),(2,.25),(3,.25),(4,.5),(3,.5),(2,.25),(1,.25),(2,1)],0,q,.8);s=play(b,mizmar,'hijaz',293.66,[(4,1),(3,.25),(4,.25),(5,.5),(4,.5),(3,.25),(2,.25),(1,.25),(2,.25),(1,.5),(0,1.25)],s,q,.8);drums(b,0,int(s/(q*4))+1,q,BAL,.9,0);save('s_hawi',rev(b[:int(s*SR)],.8,.2)[:int(s*SR)],.65)
b=np.zeros(int(SR*4));tt=0
for k,L in ((1180,.16),(1320,.16),(1180,.3),(0,.18),(1180,.16),(1320,.16),(1480,.16),(1320,.4)):
    if k: mixin(b,ney(k,L*1.05,1)*.9+pad(f('bandpass',[2500,6500],rng.normal(size=int(L*SR)))*.05,int(L*1.05*SR))[:int(L*1.05*SR)],tt)
    tt+=L
save('s_candy',rev(b[:int((tt+1.2)*SR)],.6,.15),.5)
b=np.zeros(int(SR*4));[mixin(b,wood(520+120*(i%2),.09)*(1 if i%4 in(0,2) else .7),i*.27+(.03 if i%2 else 0)) for i in range(14)];[mixin(b,modal([(2100,1,.3),(3480,.6,.2),(5200,.3,.12)],.8),t,.35) for t in(.5,1.6,2.7)];save('s_hoof',rev(b,.5,.12),.5)
b=np.zeros(int(SR*3));[mixin(b,modal([(k*2500,1,.5),(k*4100,.7,.35),(k*6300,.5,.2)],.9),t,g) for t,k,g in ((0,1,.8),(.17,1.06,.5),(.34,1,.8),(.68,1,.9),(.85,1.06,.5),(1.02,1,.8),(1.36,1,1),(1.7,1.06,.6),(1.87,1,.8))];save('s_erk',rev(b,.7,.18),.45)
b=np.zeros(int(SR*7));s=play(b,ney,'bayati',587.33,[(4,1),(3,.5),(2,.5),(3,1),(1,.5),(0,1.5),(None,1)],0,.5,.7);save('s_fol',rev(b[:int(s*SR)],1.5,.4),.4)
t=T(3.2);x=saw(2*np.pi*np.cumsum(np.full(len(t),46.)+1.5*np.sin(2*np.pi*3*t))/SR,20)+f('lowpass',500,rng.normal(size=len(t)))*.8;x=loop(f('lowpass',700,x),2.4,.6);save('s_motor',x,.4)
if __name__=='__main__' and os.environ.get('X'):
    x=np.zeros(int(SR*.35));y=f('bandpass',[700,5200],rng.normal(size=int(.09*SR)))*np.exp(-T(.09)/.016);x[:len(y)]+=y*2.2;z=modal([(240,1,.03),(420,.5,.02)],.2);x[:len(z)]+=z*.6;save('s_slap',rev(x,.35,.12),.75)
    b=np.zeros(int(SR*1.4));mixin(b,wood(210,.3)*2,0);[mixin(b,glass(rng.uniform(1800,4200),.3),.03+rng.exponential(.12),rng.uniform(.3,1)) for _ in range(22)];save('s_crash',rev(b,.6,.2),.7)

# تتر اللعبة: لحن أصلي، راست، قانون وعود وكمنجات وناي على مقسوم
R=146.83;q=.47;b=np.zeros(int(SR*80));t=.15
for i,g in enumerate((0,2,4,6,7,9,11,14)): mixin(b,qanun(nt('rast',R*2,g),1.8,.6,i),t+i*.075)
t+=.62;play(b,strings,'rast',R*2,[(7,1.5),(6,.5),(7,2)],t,q,.7);play(b,oud,'rast',R,[(0,1.5),(4,.5),(0,2)],t,q,.9,2);t+=4*q;st=t
A1=[(0,.5),(4,.5),(3,.25),(4,.25),(5,.5),(4,1),(2,.5),(3,.5)];A2=[(4,.25),(3,.25),(2,.5),(1,.5),(2,.25),(1,.25),(0,1),(-3,.5),(0,.5)]
C1=[(7,.75),(8,.25),(7,.5),(6,.5),(5,.5),(6,.5),(4,1)];C2=[(5,.5),(4,.25),(3,.25),(4,.5),(2,.5),(3,.25),(2,.25),(1,.5),(0,1)]
BS=[(0,1),(None,.5),(4,.5),(0,1),(4,1)];BS2=[(3,1),(None,.5),(1,.5),(4,.5),(3,.5),(0,1)]
def bar(p,k,s0,part):
    e=play(b,qanun if part!='c' else strings,'rast',R*2,p,s0,q,.85 if part!='c' else .8,2 if part!='c' else 1.02)
    play(b,oud,'rast',R,p if part=='c' else (BS if k%2==0 else BS2),s0,q,.6,1.6)
    if part=='b': play(b,strings,'rast',R*2,[(4,2),(5,1),(4,1)] if k%2==0 else [(2,2),(0,2)],s0,q,.38)
    if part=='c' and k%2: play(b,qanun,'rast',R*4,[(None,2),(4,.25),(3,.25),(2,.25),(1,.25),(0,1)],s0,q,.55,2)
    if part=='n': play(b,ney,'rast',R*4,[(4,1.5),(3,.5),(2,1),(3,1)] if k%2==0 else [(1,1),(2,.5),(1,.5),(0,2)],s0,q,.55)
    return e
for part,ps in (('a',(A1,A2,A1,A2)),('b',(A1,A2)),('c',(C1,C2,C1,C2)),('n',(A1,A2,A1,A2)),('c',(C1,C2)),('b',(A1,A2))):
    for k,pp in enumerate(ps): t=bar(pp,k,t,part)
drums(b,st,int(round((t-st)/(q*4))),q,MAQ,.8)
play(b,strings,'rast',R*2,[(0,.5),(1,.5),(2,.5),(4,.5),(7,3)],t,q,.8);play(b,qanun,'rast',R*2,[(0,.5),(1,.5),(2,.5),(4,.5),(7,3)],t,q,.9,3);play(b,oud,'rast',R,[(0,.5),(1,.5),(2,.5),(4,.5),(0,3)],t,q,.9,3);mixin(b,dum(1),t+2*q,1);t+=5*q
save('theme',rev(b[:int((t+1.4)*SR)],1.4,.22),.85,'80k')

# زفة سكندراني: لحن أصلي، مزمار وأكورديون وطبل بلدي، بيلف من غير قطعة
R=146.83;q=.31;b=np.zeros(int(SR*48));t=0
Z1=[(4,.5),(4,.25),(5,.25),(4,.5),(3,.5),(4,.5),(3,.25),(2,.25),(3,1)];Z2=[(3,.5),(3,.25),(4,.25),(3,.5),(2,.5),(1,.25),(2,.25),(1,.5),(0,1)]
Z3=[(7,1),(6,.25),(7,.25),(6,.5),(5,.5),(4,.5),(5,.5),(4,.5)];Z4=[(4,.25),(5,.25),(4,.25),(3,.25),(2,.5),(3,.5),(1,.25),(2,.25),(1,.25),(0,.25),(0,1)]
for ins,ps in ((mizmar,(Z1,Z2,Z1,Z2)),(acc,(Z3,Z4,Z3,Z4)),(mizmar,(Z3,Z4,Z1,Z2)),(acc,(Z1,Z2,Z3,Z4)),(mizmar,(Z3,Z4,Z3,Z2))):
    for p in ps:
        s0=t;t=play(b,ins,'hijaz',R*2,p,s0,q,.8 if ins is mizmar else .95,.97)
        if ins is mizmar: play(b,mizmar,'hijaz',R,[(0,4)],s0,q,.22,1)
        else: play(b,oud,'hijaz',R,[(0,.5),(4,.5)]*4,s0,q,.4,1)
drums(b,0,int(round(t/(q*4))),q,BAL,1.15);n=int(t*SR);x=rev(b[:n+int(1.2*SR)],.9,.2);y=x[:n].copy();k=min(len(x)-n,n);y[:k]+=x[n:n+k];save('s_zaffa',y,.75,'64k')
# بتاع الزيت بيخبط على الجراكن، وبتاع اللفت بيخبط على البرطمانات
b=np.zeros(int(SR*3.6));[mixin(b,modal([(150*k,1,.07),(265*k,.6,.05),(430*k,.4,.03)],.4)+pad(tick(900,.03,1)*.5,int(.4*SR)),t,v) for t,k,v in ((0,1,1),(.22,1.15,.7),(.44,1,.9),(.88,1.3,.8),(1.1,1.15,.7),(1.32,1,1),(1.98,1,1),(2.2,1.15,.7),(2.42,1,.9),(2.64,1.3,.8))];save('s_oil',rev(b,.4,.12),.6)
b=np.zeros(int(SR*3.6));[mixin(b,glass(k,.6),t,v) for t,k,v in ((0,1500,1),(.18,1900,.6),(.36,1500,.8),(.9,1900,.9),(1.08,1500,.6),(1.8,1500,1),(1.98,1900,.6),(2.16,1700,.8),(2.34,1500,.7))];save('s_lift',rev(b,.7,.18),.45)

# غنوة بدرية من غير كلام: نهاوند، كمنجات بترد على القانون
R=146.83;q=.58;b=np.zeros(int(SR*60));t=.1;st=t
G1=[(4,1.5),(3,.5),(4,1),(5,1)];G2=[(4,1),(3,.5),(2,.5),(1,1),(2,1)];G3=[(7,1.5),(6,.5),(5,1),(4,1)];G4=[(3,.5),(4,.5),(2,1),(1,.5),(2,.5),(0,1)];RP=[(None,3),(4,.25),(3,.25),(2,.25),(3,.25)]
for r in range(2):
    for i,p in enumerate((G1,G2,G1,G4,G3,G2,G3,G4)):
        s0=t;t=play(b,strings,'nahawand',R*2,p,s0,q,.85,1.02);play(b,qanun,'nahawand',R*2,RP,s0,q,.6,2);play(b,oud,'nahawand',R,[(0,1),(4,1),(0,1),(4,1)],s0,q,.5,1.2)
        if r: play(b,ney,'nahawand',R*4,p,s0,q,.3)
drums(b,st,int(round((t-st)/(q*4))),q,WAH,.75);save('song_b',rev(b[:int((t+.3)*SR)],1.4,.22),.8,'64k')
# مهرجان كاسيتا من غير كلام: سينث وطبلة تقيلة
def lead(fr,d,v=1): x=np.sign(np.sin(vib(fr,d,6.5,16,.05)))*.5+saw(vib(fr*1.006,d,6.5,16,.05),7)*.5;return f('lowpass',4200,f('highpass',260,x))*env(d,.008,.03)*v*.42
def boom(v=1): t=T(.42);return np.sin(2*np.pi*(52*t+34*(1-np.exp(-t/.035))*.09*9))*np.exp(-t/.16)*v
R=164.81;q=.33;b=np.zeros(int(SR*48));t=0
H1=[(4,.5),(4,.5),(3,.25),(4,.25),(5,.5),(4,.5),(3,.5),(2,1)];H2=[(2,.5),(2,.5),(1,.25),(2,.25),(3,.5),(2,.5),(1,.5),(0,1)];H3=[(7,.25),(7,.25),(6,.5),(7,.25),(7,.25),(6,.5),(5,.5),(4,.5),(5,.5),(4,.5)]
for r in range(3):
    for i,p in enumerate((H1,H2,H1,H2,H3,H2,H3,H2)):
        s0=t;t=play(b,lead if (i//2+r)%2==0 else mizmar,'hijaz',R*2,p,s0,q,.8,.92);[mixin(b,boom(1),s0+k*q*2,1.1) for k in range(2)];[mixin(b,boom(.8),s0+k*q,.9) for k in (1.5,3.5)];[mixin(b,tek(1),s0+k*q,1) for k in (1,2.5,3)];[mixin(b,riq(.9),s0+k*q*.5,.8) for k in range(8)]
        if i%4==3: [mixin(b,tek(.7),s0+(3+k*.25)*q,.9) for k in range(4)]
n=int(t*SR);x=rev(b[:n+SR],.5,.1);y=x[:n].copy();y[:SR]+=x[n:n+SR];save('song_dj',np.tanh(y/np.abs(y).max()*2.2),.8,'64k')
# تسقيف وهتاف الجون
def clap1(v=1): return pad(tick(1500,.03,1.1),int(.12*SR))*v
b=np.zeros(int(SR*4.0));[mixin(b,clap1(rng.uniform(.4,1)),k*.5+rng.uniform(0,.05)+j*.004,.5) for k in range(8) for j in range(9)];x=rev(b,.5,.15)[:int(4*SR)];save('s_clap',x,.55)
d=3.4;b=babble(d,11,2600,14)[:int(d*SR)];e=np.minimum(1,T(d)/.12)*np.exp(-np.maximum(0,T(d)-1.4)/.8);hh=sum(np.sin(vib(fr,d,4.5,30,.1))*g for fr,g in ((392,.3),(523,.25),(330,.3)));b=b/np.abs(b).max()+f('bandpass',[300,2600],rng.normal(size=len(b)))*.22+hh*.12;[mixin(b,clap1(.6),rng.uniform(.3,2.8),.5) for _ in range(50)];save('s_cheer',rev(b*e,.9,.2),.7)
