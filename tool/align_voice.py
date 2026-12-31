"""بيقسم تسجيل طويل على جُمل ملف نص بالترتيب، من السكتات وطول الكلام. python3 tool/align_voice.py تسجيل.wav جمل.txt out.json"""
import sys, re, json, subprocess, numpy as np
from scipy.fft import dct
SR = 16000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
def feats(x):
    n,h=400,160; fr=np.lib.stride_tricks.sliding_window_view(np.pad(x,(200,200)),n)[::h]*np.hanning(n); S=np.abs(np.fft.rfft(fr,512))**2
    m=lambda f:2595*np.log10(1+f/700); e=700*(10**(np.linspace(m(80),m(7600),28)/2595)-1); b=np.fft.rfftfreq(512,1/SR); B=np.array([np.clip(np.minimum((b-e[i])/(e[i+1]-e[i]),(e[i+2]-b)/(e[i+2]-e[i+1])),0,None) for i in range(26)])
    return dct(np.log(S@B.T+1e-7),axis=1,norm='ortho')[:,1:14]
def segs(x,th=-40,gap=.2):
    r=np.array([np.sqrt(np.mean(x[i:i+160]**2)+1e-12) for i in range(0,len(x)-160,160)]); on=20*np.log10(r)>th; out=[]
    i=0
    while i<len(on):
        if on[i]:
            j=i; last=i
            while j<len(on) and j-last<=gap*100:
                if on[j]: last=j
                j+=1
            if last-i>=5: out.append([i/100,(last+1)/100])
            i=last+1
        i+=1
    return out
def weight(t): return len(re.sub(r'[^\u0621-\u064A]','',t))+.6*len(re.findall('[اويىآ]',t))
def align(sg,L):
    N,M=len(L),len(sg); W=[weight(t) for t in L]; rate=sum(b-a for a,b in sg)/sum(W); D=np.full((N+1,M+1),1e9); D[0,0]=0; K=np.zeros((N+1,M+1),int)
    P=[len([q for q in re.split('[.!؟،]+',t) if q.strip()]) for t in L]; cum=np.concatenate([[0],np.cumsum([b-a for a,b in sg])])
    for i in range(1,N+1):
        for j in range(i,M+1):
            g=(sg[j][0]-sg[j-1][1]) if j<M else 1.5; e=-.5*min(g,1.2)
            for k in range(max(i-1,j-9),j):
                if D[i-1,k]>1e8: continue
                d=cum[j]-cum[k]; ex=W[i-1]*rate; c=D[i-1,k]+(np.log(d/ex)/.18)**2+.35*(j-k-P[i-1])**2*.5+e
                if c<D[i,j]: D[i,j]=c; K[i,j]=k
    out=[]; j=M
    for i in range(N,0,-1): k=K[i,j]; out.append((k,j)); j=k
    return out[::-1],rate,W
if __name__=='__main__':
    x=load(sys.argv[1]); L=[l.strip() for l in open(sys.argv[2],encoding='utf-8') if l.strip() and l.strip()[0]!='[']; sg=segs(x); al,rate,W=align(sg,L); R=[]
    for n,((a,b),t,w) in enumerate(zip(al,L,W)):
        s,e=sg[a][0],sg[b-1][1]; sp=sum(q-p for p,q in sg[a:b]); nx=sg[b][0]-e if b<len(sg) else 9; R.append([s,e]); print(n+1,f'{s:.2f}-{e:.2f}',f'ratio {sp/(w*rate):.2f} gap {nx:.2f} segs',[round(q-p,2) for p,q in sg[a:b]],t[:34])
    json.dump(R,open(sys.argv[3],'w'))
