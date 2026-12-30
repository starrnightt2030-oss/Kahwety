from extra import *
import sprites
from govenv import *
K.update(star=dict(sk=B_,hair='slick',hc='#1a1210',gl='dark',must='thin',mc='#1a1210',fit='suit',top='#f7f1e2',tie='bow',pants='#f1e9d6',shoe='#2a1a12',bw=46,rose=1),
 fal=dict(sk=C_,hat='wool',hatc='#8a6a4a',must='thick',mc='#8a8078',brc='#7a7068',fit='gala',top='#3f8fb0',trim='#f3e2b0',bw=48),
 nwa=dict(sk=A_,fem=1,hij='#e0a13a',hij2='#fff1d6',fit='gown',top='#c9427a',dots='#ffe36a',trim='#3fb59a',bw=52,ear='#f5c04a'),
 sai=dict(sk=D_,hat='imma',hatc='#fbf6ea',must='thick',mc='#1a1010',brc='#1a1010',fit='gala',top='#4a5560',vs='#5f6b78',trim='#e6dcc4',bw=52),
 omh=dict(sk=C_,fem=1,hij='#1f1a26',hij2='#c9302f',fit='gown',top='#2f2a4a',dots='#e0577a',trim='#e6b24a',bw=50,ear='#f5c04a'),
 bed=dict(sk=C_,hat='imma',hatc='#e04a3a',beard='#2a1a14',brc='#2a1a14',fit='gala',top='#fbf4e4',trim='#c9a24a',bw=46),
 nub=dict(sk='#5b3420',hat='imma',hatc='#ffffff',must='thin',mc='#e8e2da',brc='#d8d0c8',fit='gala',top='#fdfaf0',trim='#3f9ac9',bw=47),
 nuf=dict(sk='#6b3e26',fem=1,hij='#f0c23a',hij2='#e8486a',fit='gown',top='#2f9fc9',dots='#fff1d6',trim='#f0863a',bw=43,ear='#f5c04a'),
 sea=dict(sk=G_,hat='cap',hatc='#fbf6ea',must='thick',mc='#3a2418',brc='#3a2418',stub=1,fit='tee',top='#fbf6ea',stripe='#2f5f9a',short=1,pants='#2f3f5a',bw=48))
if __name__=='__main__':
    N=['fal','nwa','sai','omh','bed','nub','nuf','sea'];w=sys.argv[1]
    if w=='t':
        for i,k in enumerate(N):
            for m,mo in(('a','a'),('b','h' if i%3==0 else 'a')):
                p={**DEF}
                if m=='b':p['mouth']='sing'
                spr(f't_{k}_{m}.png',260,300,130,346,1.02,1.5,lambda s:man(s,k,mo,-10,p,look=(4,1),ht=-3 if m=='b' else 0),spp=30)
    if w=='w':walkers(N)
    if w=='s':seats(N)
