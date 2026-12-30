from s3 import *
import sys
def chair(s,st,x,z,ry):
    w=s.mat('#8a4a22','#5a2a12',.35,.045,0,1) if not st else s.mat('#2f86b4','#1d5f8c',.4,.045,0,1);seat=s.mat('#e2b56a','#b98238',.7,.02,0,11,(5,5,0,0)) if not st else s.mat('#fbf3df','#dcc9a0',.7,.02,0,11,(5,5,0,0));br=s.mat('#d9a441','#d9a441',.25,.5)
    s.push(x,0,z,ry)      # ضهر الكرسي ناحية -z
    for a in(-14,14):
        s.cap(a,15,13,2.3,2.9,15,w,(3,0,0));s.link((a,0,-15),(a*.96,36,-14),2.3,2.7,w);s.link((a*.96,36,-14),(a*1.02,74,-19),2.7,2.2,w)
        s.link((a,11,13),(a,11,-14),1.4,1.4,w)
    s.link((-14,14,13),(14,14,13),1.4,1.4,w)
    s.box(0,31,0,18,2.6,17,w,2.4);s.box(0,33.4,0,14.5,1.7,13.5,seat,1.5)
    s.box(0,71,-18.6,17.5,5.4,2.1,w,2);s.box(0,55,-16.6,15,2.6,1.6,w,1.5)
    for a in(-7,0,7):s.link((a,56,-16.6),(a,68,-18.4),1.3,1.3,w)
    s.ell(0,71.5,-16.6,3.2,3.2,.9,br);s.pop()
def table(s,st):
    top=s.mat('#f6ecd8','#cdbb9d',.12,.05,0,8);br=s.mat('#d9a441','#b8802a',.22,.45);ir=s.mat('#2b2a33','#2b2a33',.35,.08) if not st else s.mat('#f4ead2','#d9c8a4',.4,.05,0,1);wd=s.mat('#7a3c1a','#4c2210',.3,.05,0,1) if not st else s.mat('#2f86b4','#1d5f8c',.35,.05,0,1)
    s.box(0,49,0,45,2.6,45,wd,2.4);s.box(0,51.4,0,42.5,1.6,42.5,top,1.4)
    pt=s.mat('#a8302a' if not st else '#1f6f9a','#1f7a74' if not st else '#e0855a',.15,.05,0,5,(11,0,0,0));s.box(0,51.9,0,16,1.5,16,pt,.5,(0,45,0))
    for k in range(4):
        a=k*90;s.push(0,0,0,a);s.box(0,49,45.2,45,1.1,.8,br,.7);s.pop()
    for x in(-36,36):
        for z in(-36,36): s.link((x*.9,0,z*.9),(x,47,z),2.6,3.4,ir);s.cyl(x*.9,1.2,z*.9,3.6,3.2,1.4,br)
    for a,b in(((-34,18,-34),(34,18,34)),((-34,18,34),(34,18,-34))): s.link(a,b,1.6,1.6,ir)
    s.tor(0,18,0,9,1.5,br)
CH=[(0,-64,0),(-72,0,90),(72,0,-90),(0,66,180)]
def floor(s): m=s.mat('#ffffff',pat=99,q=(260,0,0,0));s.box(0,-1,0,600,1,600,m,.5)
def go(st,sc=2.6,spp=32,only=None):
    o={}
    for k in('base','table','near'):
        s=Sc();s.light('soft')
        def part(on,f): s.fl=0 if on else (1 if k=='base' else 3);f();s.fl=0
        for i,(x,z,r) in enumerate(CH):
            near=i==3
            if k=='base' or near: part((k=='near')==near,lambda:chair(s,st,x,z,r))
        part(k=='table',lambda:table(s,st))
        if k=='base': floor(s)
        a=s.render(260,200,-130,-130,sc,spp);o[k]=tone(a,1.02)
    return o
if __name__=='__main__':
    q=len(sys.argv)>1
    for st in((0,) if q else (0,1)):
        o=go(st,2 if q else 2.6,12 if q else 40)
        for k in o:o[k].save(f'{D}/out/tb_{k}_{st}.png')
        bg=Image.new('RGBA',o['base'].size,(214,170,120,255))
        for k in o:bg.alpha_composite(o[k])
        bg.save(f'{D}/out/_t{st}.png')
