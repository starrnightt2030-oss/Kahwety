// راسم أشعة صغير: كاميرا متوازية مايلة، شمس وسما ولمبات، وتنعيم
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <string>
#include <cstring>
#include <algorithm>
#include <thread>
#include <atomic>
#include <map>
using namespace std; typedef float F;
struct V{F x,y,z;V(F a=0,F b=0,F c=0):x(a),y(b),z(c){}};
static inline V operator+(V a,V b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V operator-(V a,V b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V operator*(V a,F s){return V(a.x*s,a.y*s,a.z*s);} static inline V operator*(V a,V b){return V(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline F len(V a){return sqrtf(dot(a,a));} static inline V nrm(V a){return a*(1/max(1e-9f,len(a)));}
static inline V cross(V a,V b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static inline F mx(F a,F b){return a>b?a:b;} static inline F mn(F a,F b){return a<b?a:b;}
static inline V mixv(V a,V b,F t){return a*(1-t)+b*t;} static inline F cl(F a,F l=0,F h=1){return a<l?l:a>h?h:a;} static inline F ss(F a,F b,F x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
struct Pr{int t;V c;F m[9];F p[6];int mat;int fl;vector<int>kids;F k;V lo,hi;};
struct Mt{V a,b;F rough,spec,emi;int pat;F q[4];};
struct Tex{int w,h;vector<unsigned char>d;}; vector<Tex>TX; vector<Pr>S; vector<Mt>M; struct Lt{V p;F r;V c;}; vector<Lt>LT;
static inline V loc(const Pr&o,V p){p=p-o.c;return V(o.m[0]*p.x+o.m[1]*p.y+o.m[2]*p.z,o.m[3]*p.x+o.m[4]*p.y+o.m[5]*p.z,o.m[6]*p.x+o.m[7]*p.y+o.m[8]*p.z);}
static inline V dirL(const Pr&o,V p){return V(o.m[0]*p.x+o.m[1]*p.y+o.m[2]*p.z,o.m[3]*p.x+o.m[4]*p.y+o.m[5]*p.z,o.m[6]*p.x+o.m[7]*p.y+o.m[8]*p.z);}
static F sdL(const Pr&o,V p){const F*a=o.p;
 switch(o.t){
 case 0:{F r=a[3];V q(fabsf(p.x)-a[0]+r,fabsf(p.y)-a[1]+r,fabsf(p.z)-a[2]+r);V m(mx(q.x,0),mx(q.y,0),mx(q.z,0));return len(m)+mn(mx(q.x,mx(q.y,q.z)),0)-r;}
 case 1:{V s(p.x/a[0],p.y/a[1],p.z/a[2]);F k0=len(s);V t(s.x/a[0],s.y/a[1],s.z/a[2]);F k1=len(t);return k0<1e-4?-mn(a[0],mn(a[1],a[2])):k0*(k0-1)/k1;}
 case 2:{F r1=a[0],r2=a[1],h=a[2]*2;F py=p.y+a[2];F qx=sqrtf(p.x*p.x+p.z*p.z),b=(r1-r2)/h,s=sqrtf(mx(0,1-b*b)),k=-qx*b+py*s;if(k<0)return sqrtf(qx*qx+py*py)-r1;if(k>s*h)return sqrtf(qx*qx+(py-h)*(py-h))-r2;return qx*s+py*b-r1;}
 case 3:{F R=a[3],h=a[2]-R,r1=a[0]-R,r2=a[1]-R,qx=sqrtf(p.x*p.x+p.z*p.z);F k1y=h,k2x=r2-r1,k2y=2*h;F cax=qx-mn(qx,p.y<0?r1:r2),cay=fabsf(p.y)-h;F t=cl(((r2-qx)*k2x+(k1y-p.y)*k2y)/(k2x*k2x+k2y*k2y));F cbx=qx-r2+k2x*t,cby=p.y-k1y+k2y*t;F sg=(cbx<0&&cay<0)?-1:1;return sg*sqrtf(mn(cax*cax+cay*cay,cbx*cbx+cby*cby))-R;}
 case 4:{F q=sqrtf(p.x*p.x+p.z*p.z)-a[0];return sqrtf(q*q+p.y*p.y)-a[1];}
 } return 1e9;}
static F sd(const Pr&o,V p,int*who=0){ if(o.t==6){F d=1e9,bd=1e9;for(int i:o.kids){F e=sdL(S[i],loc(S[i],p));if(e<bd){bd=e;if(who)*who=i;}F h=cl(.5f+.5f*(d-e)/o.k);d=(d>1e8)?e:d*(1-h)+e*h-o.k*h*(1-h);}return d;} return sdL(o,loc(o,p));}
struct Nd{V lo,hi;int l,r,s,n;};vector<Nd>B;vector<int>ID;
static void grow(V&lo,V&hi,V a,V b){lo=V(mn(lo.x,a.x),mn(lo.y,a.y),mn(lo.z,a.z));hi=V(mx(hi.x,b.x),mx(hi.y,b.y),mx(hi.z,b.z));}
static int build(int s,int n){int id=B.size();B.push_back(Nd());V lo(1e9,1e9,1e9),hi(-1e9,-1e9,-1e9);for(int i=s;i<s+n;i++)grow(lo,hi,S[ID[i]].lo,S[ID[i]].hi);B[id].lo=lo;B[id].hi=hi;B[id].n=0;if(n<=2){B[id].s=s;B[id].n=n;return id;}V e=hi-lo;int ax=e.x>e.y?(e.x>e.z?0:2):(e.y>e.z?1:2);auto ce=[&](int i){const Pr&o=S[i];return ax==0?o.lo.x+o.hi.x:ax==1?o.lo.y+o.hi.y:o.lo.z+o.hi.z;};nth_element(ID.begin()+s,ID.begin()+s+n/2,ID.begin()+s+n,[&](int a,int b){return ce(a)<ce(b);});int l=build(s,n/2),r=build(s+n/2,n-n/2);B[id].l=l;B[id].r=r;return id;}
static inline bool box(V lo,V hi,V o,V iv,F tm,F&t0,F&t1){F a=(lo.x-o.x)*iv.x,b=(hi.x-o.x)*iv.x;t0=mn(a,b);t1=mx(a,b);a=(lo.y-o.y)*iv.y;b=(hi.y-o.y)*iv.y;t0=mx(t0,mn(a,b));t1=mn(t1,mx(a,b));a=(lo.z-o.z)*iv.z;b=(hi.z-o.z)*iv.z;t0=mx(t0,mn(a,b));t1=mn(t1,mx(a,b));t0=mx(t0,0);t1=mn(t1,tm);return t0<=t1;}
struct Hit{F t;int o;};
static bool trace(V o,V d,F tm,Hit&h,bool prim,bool any){V iv(1/(fabsf(d.x)<1e-9?1e-9f:d.x),1/(fabsf(d.y)<1e-9?1e-9f:d.y),1/(fabsf(d.z)<1e-9?1e-9f:d.z));int st[64],sp=0;st[sp++]=0;h.t=tm;h.o=-1;while(sp){const Nd&n=B[st[--sp]];F a,b;if(!box(n.lo,n.hi,o,iv,h.t,a,b))continue;if(!n.n){st[sp++]=n.l;st[sp++]=n.r;continue;}
  for(int i=n.s;i<n.s+n.n;i++){const Pr&q=S[ID[i]];if(prim&&(q.fl&1))continue;if(!prim&&(q.fl&2))continue;if(!box(q.lo,q.hi,o,iv,h.t,a,b))continue;F t=a;int c=q.t==6?70:46;while(c--&&t<=b){F e=sd(q,o+d*t);if(e<.02f){h.t=t;h.o=ID[i];if(any)return true;break;}t+=e*(q.t==1||q.t==6?.85f:1);}}}
 return h.o>=0;}
static V norm(const Pr&o,V p){F e=.03f;return nrm(V(sd(o,p+V(e,0,0))-sd(o,p-V(e,0,0)),sd(o,p+V(0,e,0))-sd(o,p-V(0,e,0)),sd(o,p+V(0,0,e))-sd(o,p-V(0,0,e))));}
static F hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static F ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);F a=p.x-x,b=p.y-y,c=p.z-z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);F r=0;for(int i=0;i<8;i++)r+=hs(x+(i&1),y+(i>>1&1),z+(i>>2))*((i&1)?a:1-a)*((i&2)?b:1-b)*((i&4)?c:1-c);return r;}
static F fb(V p){return ns(p)*.55f+ns(p*2.1f)*.28f+ns(p*4.3f)*.17f;}
static F star8(F u,F v){F a=mx(fabsf(u),fabsf(v)),b=(fabsf(u)+fabsf(v))*.7071f;return mn(a,b);}
static V alb(const Pr&o,const Mt&m,V p,V n,F&sp,F&em){V l=loc(o,p),ln=dirL(o,n);
 switch(m.pat){
 case 1:{V s(o.p[0],o.p[1],o.p[2]);V q=l;if(o.t==0){if(s.x>=s.y&&s.x>=s.z)q=V(l.y,l.x,l.z);else if(s.z>=s.x&&s.z>=s.y)q=V(l.x,l.z,l.y);}q=q+V(o.c.x*.37f,o.c.z*.21f,o.c.y*.13f);F g=fb(V(q.x*.55f,q.y*.035f,q.z*.55f));F r=sinf(g*34)*.5f+.5f;F f=fb(V(q.x*3,q.y*.09f,q.z*3));return mixv(m.a,m.b,cl(r*.55f+f*.45f));}
 case 2:{F w=m.q[0]?m.q[0]:16,h=m.q[1]?m.q[1]:7;F u=fabsf(ln.x)>.7f?l.z:l.x,v=fabsf(ln.y)>.7f?l.z:l.y;int r=floorf(v/h);u+=(r&1)*w*.5f;int c=floorf(u/w);F a=u/w-c,b=v/h-r;F e=mn(mn(a,1-a)*w,mn(b,1-b)*h);V k=mixv(m.a,m.b,hs(c,r,3));k=k*(.86f+.28f*fb(p*.3f));return mixv(k*.62f,k,ss(.25f,.8f,e));}
 case 3:{F w=m.q[0];return (((int)floorf((l.x+1000*w)/w))&1)?m.a:m.b;}
 case 4:{F a=fb(p*.05f),b=fb(p*.4f);F k=ss(.38f,.72f,a);V c=mixv(m.a,m.b,k*.8f);return c*(.92f+.16f*b);}
 case 5:{F s=m.q[0]?m.q[0]:22;F u=fabsf(ln.y)>.7f?l.x:fabsf(ln.x)>.7f?l.z:l.x,v=fabsf(ln.y)>.7f?l.z:l.y;u=u/s-floorf(u/s)-.5f;v=v/s-floorf(v/s)-.5f;F d=star8(u,v);V g(.93f,.72f,.25f);if(d<.13f)return g;if(d<.17f)return m.b*.5f;if(d<.33f)return m.b;if(d<.37f)return V(.95f,.9f,.8f);F c=star8(.5f-fabsf(u),.5f-fabsf(v));if(c<.12f)return g;return m.a;}
 case 6:{int k=(int)m.q[0];if(ln.z>.6f&&k<(int)TX.size()){const Tex&t=TX[k];F u=(l.x/o.p[0]+1)*.5f,v=(1-l.y/o.p[1])*.5f;int x=cl(u)*(t.w-1),y=cl(v)*(t.h-1);const unsigned char*q=&t.d[(y*t.w+x)*4];F a=q[3]/255.f;V c(powf(q[0]/255.f,2.2f),powf(q[1]/255.f,2.2f),powf(q[2]/255.f,2.2f));return mixv(m.a,c,a);}return m.a;}
 case 7:{F s=m.q[0];F u=p.x/s+1000,v=p.z/s+1000;int i=floorf(u),j=floorf(v);u-=i;v-=j;F e=mn(mn(u,1-u),mn(v,1-v))*s;F x=u-.5f,y=v-.5f;F d=star8(x,y);F r=sqrtf(x*x+y*y);V base=((i+j)&1)?m.a:mixv(m.a,m.b,.16f);V c=base;V dk=m.b,ac(m.q[1],m.q[2],m.q[3]);F q=sqrtf((.5f-fabsf(x))*(.5f-fabsf(x))+(.5f-fabsf(y))*(.5f-fabsf(y)));
   if(d<.10f)c=ac;else if(d<.13f)c=V(.86f,.8f,.68f);else if(d<.27f)c=dk;else if(d<.295f)c=V(.86f,.8f,.68f);if(q<.17f)c=dk;if(q<.105f)c=ac;if(q>.17f&&q<.19f)c=V(.86f,.8f,.68f);if(fabsf(r-.42f)<.012f&&q>.2f)c=mixv(c,dk,.7f);
   F w=.84f+.2f*fb(p*.06f)+.1f*(hs(i,j,5)-.5f);c=c*w;sp*=.75f+.5f*fb(p*.09f);if(e<.55f){sp*=.2f;return c*.45f;}return c;}
 case 8:{F v=fb(p*.045f+V(fb(p*.03f)*3,0,0));F k=fabsf(sinf(v*16));return mixv(m.b,m.a,ss(.0f,.22f,k))*(.95f+.1f*fb(p*.5f));}
 case 9:{F a=fb(p*.9f),b=fb(p*.05f);return mixv(m.a,m.b,a*.6f+b*.4f);}
 case 10:{F q=sinf(l.x*m.q[0]+fb(p*.09f)*4+l.y*.25f);F k=ss(.05f,.75f,q)*m.q[1];V c=mixv(m.a,m.b,k);if(m.q[2]>0){}return c*(.9f+.2f*fb(V(p.x*2.2f,p.y*.8f,p.z*2.2f)));}
 case 12:{F w=m.q[0];return (((int)floorf((l.y+1000*w+m.q[1])/w))&1)?m.a:m.b;}
 case 13:{F w=m.q[0];F u=atan2f(l.x,l.z)*o.p[0]*.8f/w+100,v=l.y/w+100;int j=floorf(v);u+=(j&1)*.5f;u-=floorf(u)+.5f;v-=j+.5f;return u*u+v*v<m.q[1]?m.b:m.a;}
 case 14:{F u=l.x/(m.q[0]);u=fabsf(u-floorf(u)-.5f);return mixv(m.b,m.a,ss(.08f,.16f,u));}
 case 11:{F w=m.q[0]?m.q[0]:30,h=m.q[1]?m.q[1]:22;F u=p.x/w+1000,v=p.z/h+1000;int j=floorf(v);u+=(j&1)*.5f;int i=floorf(u);u-=i;v-=j;F e=mn(mn(u,1-u)*w,mn(v,1-v)*h);V c=mixv(m.a,m.b,hs(i,j,2)*.7f+.3f*fb(p*.2f));return mixv(c*.55f,c,ss(.3f,.9f,e));}
 }
 return m.a;}
struct Rn{unsigned s;F f(){s^=s<<13;s^=s>>17;s^=s<<5;return (s&0xffffff)/16777216.f;}};
static V sunD,sunC,skyT,skyB;static F sunR=.03f;static bool nightL;
static V sky(V d){F t=cl(d.y*.5f+.5f);return mixv(skyB,skyT,t);}
static V cosd(V n,Rn&r){F a=6.28318f*r.f(),b=r.f(),s=sqrtf(b);V u=nrm(cross(fabsf(n.x)>.5f?V(0,1,0):V(1,0,0),n)),v=cross(n,u);return nrm(u*(cosf(a)*s)+v*(sinf(a)*s)+n*sqrtf(1-b));}
static V direct(V p,V n,Rn&r){V L(0,0,0);Hit h;V j=nrm(sunD+V(r.f()-.5f,r.f()-.5f,r.f()-.5f)*(sunR*2));F c=dot(n,j);if(c>0&&!trace(p+n*.08f,j,4000,h,false,true))L=L+sunC*c;
 if(LT.size()){F tot=0;static thread_local vector<F>w;w.resize(LT.size());for(size_t i=0;i<LT.size();i++){V d=LT[i].p-p;F q=dot(d,d);w[i]=(LT[i].c.x+LT[i].c.y+LT[i].c.z)/(q+400);tot+=w[i];}F u=r.f()*tot;size_t i=0;while(i+1<LT.size()&&u>w[i]){u-=w[i];i++;}F pr=w[i]/tot;V q=LT[i].p+nrm(V(r.f()-.5f,r.f()-.5f,r.f()-.5f))*LT[i].r;V d=q-p;F D=len(d);d=d*(1/D);F k=dot(n,d);if(k>0&&!trace(p+n*.08f,d,D-LT[i].r-1.5f,h,false,true))L=L+LT[i].c*(k/((D*D+300)*pr));}
 return L;}
static V shade(V o,V d,Hit h,Rn&r,int dep,V*A,V*N,F*al){ // بيرجّع النور من غير لون السطح لأول ضربة
 const Pr&q=S[h.o];V p=o+d*h.t;V n=norm(q,p);if(dot(n,d)>0)n=n*-1;int w=h.o;if(q.t==6){sd(q,p,&w);}const Mt&m=M[S[w].mat];F sp=m.spec,em=0;V a=alb(S[w],m,p,n,sp,em);if(m.emi>0){if(A){*A=a;*N=n;}return a*m.emi;}
 V E=direct(p,n,r);if(dep>0){V b=cosd(n,r);Hit g;if(trace(p+n*.08f,b,4000,g,false,false))E=E+shade(p+n*.08f,b,g,r,dep-1,0,0,0);else E=E+sky(b);}else E=E+sky(n)*.35f;
 V c=a*E;if(sp>0&&(A||dep>0)){F f=sp+(1-sp)*.55f*powf(1-cl(-dot(n,d)),5);V R=d-n*(2*dot(n,d));R=nrm(R+cosd(n,r)*m.rough);V s;Hit g;if(dot(R,n)>0){if(trace(p+n*.08f,R,4000,g,false,false))s=dep>0?shade(p+n*.08f,R,g,r,0,0,0,0):V();else s=sky(R);F k=mx(0,dot(R,sunD));if(k>.9f&&!trace(p+n*.08f,sunD,4000,g,false,true))s=s+sunC*powf(k,2+40/(m.rough*m.rough*8+.05f))*1.2f;if(sp>.2f)s=s*V(mn(1,a.x*1.5f+.12f),mn(1,a.y*1.5f+.08f),mn(1,a.z*1.5f+.05f));c=c*(1-f)+s*f;}}
 if(A){*A=V(mx(a.x,.03f),mx(a.y,.03f),mx(a.z,.03f));*N=n;}
 return c;}
int main(int c,char**v){ // t scene out.png-raw w h spp x0 y0 scale pitch
 FILE*f=fopen(v[1],"r");const char*out=v[2];int W=atoi(v[3]),H=atoi(v[4]),spp=atoi(v[5]);F X0=atof(v[6]),Y0=atof(v[7]),sc=atof(v[8]),pit=atof(v[9])*3.14159265f/180;int dn=c>10?atoi(v[10]):4;char k[16];
 while(fscanf(f,"%15s",k)==1){if(k[0]=='m'){Mt m;fscanf(f,"%f%f%f%f%f%f%f%f%f%d%f%f%f%f",&m.a.x,&m.a.y,&m.a.z,&m.b.x,&m.b.y,&m.b.z,&m.rough,&m.spec,&m.emi,&m.pat,m.q,m.q+1,m.q+2,m.q+3);M.push_back(m);}
  else if(k[0]=='p'){Pr o;fscanf(f,"%d%f%f%f",&o.t,&o.c.x,&o.c.y,&o.c.z);for(int i=0;i<9;i++)fscanf(f,"%f",o.m+i);for(int i=0;i<6;i++)fscanf(f,"%f",o.p+i);fscanf(f,"%d%d",&o.mat,&o.fl);int g;fscanf(f,"%d",&g);o.k=0;for(int i=0;i<g;i++){int q;fscanf(f,"%d",&q);o.kids.push_back(q);}S.push_back(o);}
  else if(k[0]=='l'){Lt l;fscanf(f,"%f%f%f%f%f%f%f",&l.p.x,&l.p.y,&l.p.z,&l.r,&l.c.x,&l.c.y,&l.c.z);LT.push_back(l);}
  else if(k[0]=='s'){fscanf(f,"%f%f%f%f%f%f%f%f%f%f%f%f%f",&sunD.x,&sunD.y,&sunD.z,&sunC.x,&sunC.y,&sunC.z,&skyT.x,&skyT.y,&skyT.z,&skyB.x,&skyB.y,&skyB.z,&sunR);sunD=nrm(sunD);}
  else if(k[0]=='t'){char n[256];Tex t;fscanf(f,"%255s%d%d",n,&t.w,&t.h);t.d.resize(t.w*t.h*4);FILE*g=fopen(n,"rb");if(g){if(fread(t.d.data(),1,t.d.size(),g)){}fclose(g);}TX.push_back(t);}}
 for(auto&o:S){if(o.t==6)continue;V e;const F*a=o.p;if(o.t==0||o.t==1)e=V(a[0],a[1],a[2]);else if(o.t==2)e=V(mx(a[0],a[1]),a[2]+mx(a[0],a[1]),mx(a[0],a[1]));else if(o.t==3)e=V(mx(a[0],a[1]),a[2],mx(a[0],a[1]));else e=V(a[0]+a[1],a[1],a[0]+a[1]);V w(fabsf(o.m[0])*e.x+fabsf(o.m[3])*e.y+fabsf(o.m[6])*e.z,fabsf(o.m[1])*e.x+fabsf(o.m[4])*e.y+fabsf(o.m[7])*e.z,fabsf(o.m[2])*e.x+fabsf(o.m[5])*e.y+fabsf(o.m[8])*e.z);w=w+V(.05,.05,.05);o.lo=o.c-w;o.hi=o.c+w;}
 for(auto&o:S)if(o.t==6){o.k=o.p[0];o.lo=V(1e9,1e9,1e9);o.hi=V(-1e9,-1e9,-1e9);for(int i:o.kids){grow(o.lo,o.hi,S[i].lo,S[i].hi);S[i].t+=100;}V g(o.k*.3f,o.k*.3f,o.k*.3f);o.lo=o.lo-g;o.hi=o.hi+g;}
 for(size_t i=0;i<S.size();i++)if(S[i].t<100)ID.push_back(i);for(auto&o:S)if(o.t>=100)o.t-=100;build(0,ID.size());
 V fw(0,-sinf(pit),-cosf(pit)),up(0,cosf(pit),-sinf(pit)),rt(1,0,0);vector<V>C(W*H),A(W*H),N(W*H);vector<F>AL(W*H),Z(W*H);atomic<int>row(0);
 auto job=[&]{int y;while((y=row++)<H)for(int x=0;x<W;x++){Rn r{(unsigned)(x*73856093^y*19349663^83492791)|1};for(int i=0;i<8;i++)r.f();V cs,as,nn;F al=0,z=0,sh=0;int hit=0;for(int s=0;s<spp;s++){F u=X0+(x+(s%4+r.f())/4)/sc,w=Y0+(y+((s/4)%4+r.f())/4)/sc;V o=rt*u-up*w-fw*2600;Hit h;if(!trace(o,fw,9000,h,true,false))continue;const Mt&m=M[S[h.o].mat];if(m.pat==99){V p=o+fw*h.t,n(0,1,0);V E=direct(p,n,r);V b=cosd(n,r);Hit g;if(!trace(p+n*.08f,b,m.q[0]>0?m.q[0]:400,g,false,false))E=E+sky(b);V full=sunC*mx(0,sunD.y)+(skyT+skyB)*.5f+skyT*.12f;F k=1-cl((E.x+E.y+E.z)/(full.x+full.y+full.z));sh+=k;continue;}
    V a,n;V k=shade(o,fw,h,r,2,&a,&n,0);k=V(mn(k.x,6),mn(k.y,6),mn(k.z,6));cs=cs+V(k.x/a.x,k.y/a.y,k.z/a.z);as=as+a;nn=nn+n;z+=h.t;hit++;}
   int i=y*W+x;al=(F)hit/spp;if(hit){C[i]=cs*(1.f/hit);A[i]=as*(1.f/hit);N[i]=nrm(nn);Z[i]=z/hit;}AL[i]=al;sh/=spp;if(sh>0){AL[i]=al+(1-al)*mn(sh*.78f,.8f);if(!hit){A[i]=V(.03,.012,.03);C[i]=V(0,0,0);Z[i]=-1;}else{F t=al/mx(1e-4f,AL[i]);A[i]=A[i]*t;}}}};
 int T=max(1u,thread::hardware_concurrency());{vector<thread>t;for(int i=0;i<T;i++)t.emplace_back(job);for(auto&q:t)q.join();}
 // تنعيم بيحافظ على الحدود
 for(int it=0;it<dn;it++){int st=1<<it;vector<V>O(W*H);vector<F>SA;atomic<int>rw(0);auto g=[&]{int y;static const F kn[3]={.375f,.25f,.0625f};while((y=rw++)<H)for(int x=0;x<W;x++){int i=y*W+x;if(AL[i]<=0||Z[i]<0){O[i]=C[i];continue;}V s;F ws=0;F li=(C[i].x+C[i].y+C[i].z);for(int b=-2;b<=2;b++)for(int a=-2;a<=2;a++){int X=x+a*st,Y=y+b*st;if(X<0||Y<0||X>=W||Y>=H)continue;int j=Y*W+X;if(AL[j]<=0||Z[j]<0)continue;F w=kn[abs(a)]*kn[abs(b)];F nd=mx(0,dot(N[i],N[j]));w*=powf(nd,48);F dz=fabsf(dot(V((X-x)/sc,0,0),V())+Z[i]-Z[j]);w*=expf(-dz/(3+st*2.2f/sc*2));F lj=C[j].x+C[j].y+C[j].z;w*=expf(-fabsf(li-lj)/(.28f*(li+lj)*.5f*(3.0f/(1+it*.7f))+.08f));s=s+C[j]*w;ws+=w;}O[i]=ws>0?s*(1/ws):C[i];}};vector<thread>t;for(int i=0;i<T;i++)t.emplace_back(g);for(auto&q:t)q.join();C.swap(O);}
 FILE*g=fopen(out,"wb");vector<F>o(W*H*4);for(int i=0;i<W*H;i++){V k=C[i]*A[i];o[i*4]=k.x;o[i*4+1]=k.y;o[i*4+2]=k.z;o[i*4+3]=AL[i];}fwrite(o.data(),4,o.size(),g);fclose(g);}
