from extra import *
import cat as C
def op(s,k,m):
    man(s,k,m,0,dict(l=((-74,112,40),(-34,104,84)),r=((74,112,40),(34,104,84)),eye=(0,-2.4),mouth=dict(a='smirk' if 0 else 'smile',h='grin',m='frown')[m]),True,look=(0,5),ht=4 if m=='h' else 0)
    w=s.mat('#8a4a24','#5a2a12',.3,.05,0,1);s.box(0,52,118,190,9,14,w,4);s.box(0,60,112,186,1.6,10,s.mat('#dba63f',None,.2,.45),1)
def ops():
    for k in('miser','regular','coal'):
        for m in 'ahm':spr(f'op_{k}_{m}.webp',330,230,165,262,.98,1.8,lambda s:op(s,k,m),10,34)
def eat():
    def f(s):
        C.cat(s,.4,56);z=s.mat('#c9302f','#f3e2b0',.3,.05,0,12,(5,0,0,0));s.push(0,0,0,56);s.cyl(0,7,84,22,17,7,z,2);s.cyl(0,13,84,18,18,2,s.mat('#8a5a34','#5b3a20',.8,.02,0,9),.8);[s.ell(q*6,17,84+q*4,7,3.4,3,s.mat('#9ab0c0',None,.2,.15),(0,30*q,0)) for q in(-1,0,1)];s.pop()
    save(shot(f,150,130,-75,-116,2,34,16),'cat_eat.webp')
if __name__=='__main__':
    ops();eat();props();print('props',flush=True);seats(XS);walkers(XS);print('x',flush=True);walkers(['gas','roba','karo','veg','erk','fol','candy','oil','lift','seller']);print('all')
