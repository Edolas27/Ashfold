import eng,base64,json
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
W='#8a5a30'
def crow(f):
    wy=26 if f else 78
    return [P([(46,50),(22,wy-6 if f else 56),(2,wy),(14,wy+10 if f else wy-14),(26,wy+12 if f else wy-6),(40,64)],'#2a2634','feather',m=1),P([(8,wy+4),(2,wy-8 if f else wy+10),(14,wy)],'#5a8a3a',m=1),
     P([(46,74),(56,98),(66,74)],'#1e1a26','feather'),E(56,60,15,18,'#2a2634','feather'),E(56,44,12,11,'#34303e','feather'),P([(50,48),(62,48),(56,62)],'#e0b040'),G(50,42,3,(255,70,60)),G(62,42,3,(255,70,60)),P([(52,32),(56,22),(60,32)],'#5a8a3a')]
I={'zelt':(44,[P([(56,8),(100,96),(12,96)],'#b89a6a','cloth'),P([(56,8),(74,96),(38,96)],'#8a7048','cloth'),P([(56,34),(66,96),(46,96)],'#2a1c14',flat=1),C(56,2,56,14,2,2,W,'wood'),C(12,96,100,96,2,2,'#6a5030'),C(30,60,24,74,1,1,'#6a5030',flat=1),C(82,60,88,74,1,1,'#6a5030',flat=1)]),
 'holz':(32,[C(18,86,94,86,12,12,W,'wood'),C(26,62,86,62,11,11,'#9a6a3a','wood'),C(40,40,74,40,10,10,W,'wood'),E(94,86,8,11,'#d8b480'),E(94,86,4,6,'#a8804a',flat=1),E(86,62,7,10,'#d8b480'),E(86,62,3.4,5,'#a8804a',flat=1),E(74,40,6.5,9,'#d8b480'),E(74,40,3,4.6,'#a8804a',flat=1)]),
 'feuer':(32,[E(56,84,40,18,'#5a5666','stone'),E(56,82,30,12,'#2a2024',flat=1),E(24,78,9,7,'#8a8698','stone'),E(40,94,9,7,'#7a7688','stone'),E(72,94,9,7,'#8a8698','stone'),E(88,78,9,7,'#7a7688','stone'),E(34,68,8,6,'#8a8698','stone'),E(78,68,8,6,'#7a7688','stone'),C(42,84,70,74,4,4,'#4a3018','wood'),C(44,74,70,86,4,4,'#3a2410','wood'),G(56,80,4,(255,150,50))]),
 'k0':(32,crow(0)),'k1':(32,crow(1))}
D={}; S=Image.new('RGB',(5*140,190),(86,120,70))
for i,(k,(hh,pr)) in enumerate(I.items()):
    eng.setres(hh,32/hh,0); o,gl=render(pr,shadow=(56,106,34,4) if k in('zelt','holz') else (56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/r5b_{k}.png'); D[k]=base64.b64encode(open(f'items/r5b_{k}.png','rb').read()).decode(); b=im.resize((128,hh*4),Image.NEAREST); S.paste(b,(i*140+6,6),b)
json.dump(D,open('items/r5b.json','w')); S.save('/tmp/r5b.png')
