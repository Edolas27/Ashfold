import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
GOLD='#d8b048'; RED='#c8502e'; CRM='#f0e0b8'; BLU='#2e5a9a'; WD='#7a4e28'; WD2='#5a3a1a'
def zelt(c1,c2):
    o=[P([(14,100),(56,22),(98,100)],c1,'cloth')]+[P([(56,22),(56+dx,100),(56+dx+9,100)],c2,'cloth') for dx in (-36,-14,8,30)]
    o+=[P([(44,100),(56,56),(68,100)],'#1a1420',flat=1),P([(44,100),(56,56),(52,100)],'#8a2e3a','cloth'),C(56,22,56,10,1.2,1.2,WD2),P([(56,10),(70,14),(56,18)],GOLD),G(56,90,3,(255,200,110)),C(14,100,6,104,0.8,0.8,WD2,flat=1),C(98,100,106,104,0.8,0.8,WD2,flat=1)]
    return o
glas=[C(18,100,18,34,2.4,2.4,WD,'wood'),C(94,100,94,34,2.4,2.4,WD,'wood'),P([(14,32),(98,32),(98,38),(14,38)],WD2,'wood'),P([(14,66),(98,66),(98,71),(14,71)],WD2,'wood'),P([(14,96),(98,96),(98,102),(14,102)],WD2,'wood')]+\
     [E(x,52,9,11,GOLD,'plate') for x in (34,56,78)]+[E(x,52,6.4,8.4,'#bfe8ff','frost') for x in (34,56,78)]+[E(x-2,49,1.6,3,'#ffffff',flat=1) for x in (34,56,78)]+[P([(24+k*18,74),(36+k*18,74),(38+k*18,94),(22+k*18,94)],c,'frost') for k,c in enumerate(('#bfe8ff','#d8c8f0','#bfe8ff','#c8f0e0'))]+[G(56,52,2,(255,255,255)),G(30,84,1.6,(255,255,255)),G(84,84,1.6,(255,255,255))]
kiste=[P([(12,64),(58,64),(58,100),(12,100)],'#9a6a3a','wood'),P([(12,78),(58,78),(58,82),(12,82)],WD2,flat=1),P([(32,64),(36,64),(36,100),(32,100)],WD2,flat=1),P([(40,36),(78,36),(78,64),(40,64)],'#8a5a30','wood'),P([(40,48),(78,48),(78,51),(40,51)],WD2,flat=1),E(82,84,15,18,'#b8642a','stone'),E(82,66,8,3.4,'#8a4a1a'),P([(70,78),(94,78),(94,82),(70,82)],BLU,flat=1),E(58,32,12,6,RED,'cloth'),E(60,28,9,5,CRM,'cloth'),E(98,96,7,8,'#2e5a9a','stone'),E(98,88,4,2,'#1a3a6a')]
I={'z1':(44,zelt(BLU,CRM)),'z2':(44,zelt('#8a2e3a',GOLD)),'glas':(32,glas),'kiste':(32,kiste)}
D={}; S=Image.new('RGB',(4*140,160),(216,196,160))
for i,(k,(hh,pr)) in enumerate(I.items()):
    eng.setres(hh,32.0/hh,0); o,gl=render(pr,shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/k2_{k}.png'); D[k]=base64.b64encode(open(f'items/k2_{k}.png','rb').read()).decode(); b=im.resize((im.width*3,im.height*3),Image.NEAREST); S.paste(b,(i*140+6,6),b)
json.dump(D,open('items/kara2.json','w')); S.save('/tmp/k2.png')
