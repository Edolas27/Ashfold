import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=7
GOLD='#d8b048'; EMB=(255,150,50); ICE=(150,230,255); RED=(255,70,60); GRN=(190,255,90)
def tri(x,y,w,h,col,tex=None,m=0,rot=0):
    ca,sa=math.cos(rot),math.sin(rot); R=lambda px,py:(x+px*ca-py*sa,y+px*sa+py*ca)
    return P([R(-w,0),R(0,-h),R(w,0)],col,tex,m=m)
def schreck(f):  # Höhlenschrecken: zottiges Höhlenwesen, viele Augen, Riesenmaul, Klauenarme
    B='#44305e'; up=6 if f else 0
    return [tri(30,40,6,20,'#8a80a0','stone',m=1,rot=-0.5),tri(42,30,6,22,'#8a80a0','stone',m=1,rot=-0.2),tri(56,26,6,20,'#8a80a0','stone'),
     C(30,58,12,70-up*2,7,5,B,'fur',m=1),tri(9,76-up*2,3,11,'#e8dcc0',m=1,rot=3.5),tri(15,78-up*2,3,11,'#e8dcc0',m=1,rot=3.1),tri(4,70-up*2,3,10,'#e8dcc0',m=1,rot=4.0),
     E(56,64,31,36,B,'fur'),E(56,90,30,12,'#2e2044','fur'),
     E(56,76,20,13+up*0.4,'#16060e',flat=1),P([(38,70),(44,80),(50,70)],'#f0e8d8'),P([(50,70),(56,81),(62,70)],'#f0e8d8'),P([(62,70),(68,80),(74,70)],'#f0e8d8'),
     P([(42,86),(47,77),(52,86)],'#e0d6c0'),P([(60,86),(65,77),(70,86)],'#e0d6c0'),E(56,84,6,3,'#a02a3a',flat=1),
     G(56,46,5.2,GRN),G(41,52,4,GRN,m=1),G(47,38,3,GRN,m=1),G(32,42,2.4,GRN,m=1)]
def koloss(f):  # Schlackekoloss: Basaltkörper mit Glutadern, Riesenfäuste, Schlackezacken
    B='#3c343c'; s=3 if f else -3
    return [tri(22,36,7,18,'#5a4a48','stone',rot=-0.6),tri(34,28,6,16,'#5a4a48','stone',rot=-0.2),tri(90,36,7,18,'#5a4a48','stone',rot=0.6),tri(78,28,6,16,'#5a4a48','stone',rot=0.2),
     C(44,86,42,100,9,8,B,('crack',EMB),m=1),E(56,62,30,28,B,('crack',EMB)),
     E(24,44,15,13,'#4a4046',('crack',EMB),m=1),C(22,52,16,76+s,9,8,B,('crack',EMB)),E(15,84+s,13,12,'#4e444a','stone'),C(90,52,96,76-s,9,8,B,('crack',EMB)),E(97,84-s,13,12,'#4e444a','stone'),
     E(56,66,11,11,'#1c0c08',flat=1),G(56,66,7.5,EMB),E(56,36,13,11,'#4a4046','stone'),E(56,38,9,4,'#1c0c08',flat=1),G(51,38,2.6,(255,210,90)),G(61,38,2.6,(255,210,90)),
     G(16,84+s,2.5,EMB),G(96,84-s,2.5,EMB)]
def rudel(f):  # Rudelführer: grosser Eiswolf von vorn, Eiszackenmähne, Narbe, gefletschte Zähne
    F='#c4d0e2'; D='#8a9ab8'; s=4 if f else 0
    return [C(84,74,100,50,8,3,F,'fur'),E(101,48,5,6,'#f4f8ff'),
     tri(26,46,6,20,'#bfe8ff','frost',m=1,rot=-0.9),tri(34,36,6,22,'#bfe8ff','frost',m=1,rot=-0.5),tri(46,30,6,20,'#bfe8ff','frost',m=1,rot=-0.15),
     E(56,74,27,22,D,'fur'),C(40,84,38,102-s,7,6,F,'fur'),C(72,84,74,98+s,7,6,F,'fur'),E(37,104-s,8,4.5,'#f4f8ff'),E(75,100+s,8,4.5,'#f4f8ff'),
     E(56,70,20,15,'#f0f4fc','fur'),
     P([(34,44),(28,16),(46,34)],F,'fur',m=1),P([(35,40),(31,24),(42,35)],'#d89aa0',flat=1,m=1),
     E(56,50,22,19,F,'fur'),E(56,60,12,10,'#f4f8ff','fur'),E(56,54,5,3.6,'#20202c',flat=1),
     E(56,66,8,4,'#30101a',flat=1),P([(49,63),(51.5,69),(54,63)],'#ffffff'),P([(58,63),(60.5,69),(63,63)],'#ffffff'),
     P([(38,41),(50,45),(50,48),(38,45)],'#3a4660',flat=1,m=1),G(45,47,3.2,ICE,m=1),C(64,36,71,56,1.3,1.3,'#b02a3a',flat=1)]
def glas(f):  # Glaskönig: Glasskorpion mit Krone, Riesenscheren, Stachel über dem Kopf
    B='#6ac4dc'; s=5 if f else 0
    return [C(56,60,56,34,8,7,B,'frost'),C(56,34,50,18,7,6,B,'frost'),C(50,18,58,8,6,4,'#9adcf0','frost'),P([(56,4),(68,12),(58,16)],'#f0c040'),G(64,11,3,(255,200,80)),
     C(34,72,14,62-s,3,2.4,'#3a8aa8',m=1),C(34,80,10,78,3,2.4,'#3a8aa8',m=1),C(36,88,14,96+s,3,2.4,'#3a8aa8',m=1),
     C(40,66,22,48-s,6,5,B,'frost',m=1),E(18,38-s,11,13,'#8ad8ec','frost',m=1),P([(10,34-s),(8,14-s),(18,28-s)],'#c8f0ff','frost',m=1),P([(20,28-s),(26,12-s),(28,32-s)],'#c8f0ff','frost',m=1),
     E(56,80,24,20,B,'frost'),C(36,74,76,74,1.2,1.2,'#2a7a98',flat=1),C(34,84,78,84,1.2,1.2,'#2a7a98',flat=1),C(40,93,72,93,1.2,1.2,'#2a7a98',flat=1),
     E(56,64,15,11,'#8ad8ec','frost'),G(49,65,3,(255,120,200)),G(63,65,3,(255,120,200)),
     P([(44,56),(44,44),(50,51),(56,42),(62,51),(68,44),(68,56)],GOLD,'plate'),G(56,52,2,(255,80,90))]
def haupt(f):  # Hauptmann der Aschegarde: schwarze Plattenrüstung, roter Umhang und Helmbusch, Hellebarde, Turmschild
    A='#34323e'; s=3 if f else 0
    return [P([(34,44),(24,100),(88,100),(78,44)],'#a0262c','cloth'),
     C(92,104,92,10,1.8,1.8,'#6a5030','wood'),P([(92,2),(98,16),(92,22),(86,16)],'#c8ccd8','plate'),P([(93,18),(108,14),(106,32),(93,30)],'#b0b4c2','plate'),
     C(47,82,46,100-s,7,6,A,'plate'),C(65,82,66,98+s,7,6,A,'plate'),E(45,104-s,8,4,'#22202a'),E(67,102+s,8,4,'#22202a'),
     E(56,64,21,22,A,'plate'),C(42,76,70,76,2,2,GOLD),P([(50,52),(62,52),(56,70)],'#c8302e',flat=1),G(56,58,2.4,RED),
     E(34,46,12,10,'#44424e','plate',m=1),tri(28,38,4,12,'#8a8a96','plate',m=1,rot=-0.6),C(34,54,34,56,2,2,GOLD,m=1),
     C(80,54,90,66,6,5,A,'plate'),E(91,68,5.5,5.5,'#5a5866'),
     P([(8,52),(40,52),(40,84),(24,100),(8,84)],'#2a2832','plate'),P([(12,56),(36,56),(36,82),(24,94),(12,82)],'#44424e','plate'),P([(24,60),(32,72),(24,86),(16,72)],'#c8302e',flat=1),G(24,72,3,EMB),
     C(56,10,70,26,5,2,'#d83a34','hair'),C(56,8,56,18,4,4,'#d83a34','hair'),E(56,32,14,14,'#44424e','plate'),P([(44,30),(68,30),(66,37),(46,37)],'#0c0a10',flat=1),G(51,33.5,2.2,RED),G(61,33.5,2.2,RED),C(56,22,56,44,1.4,1.4,GOLD)]
def ritter(f):  # Gefallener Ritter: angelaufener Stahl, Hörnerhelm, zerfetzter Umhang, Zweihänder
    A='#7a8494'; s=3 if f else 0
    return [P([(36,44),(26,84),(34,80),(38,100),(48,88),(56,102),(64,88),(74,100),(78,80),(86,84),(76,44)],'#2c3a5e','cloth'),
     C(47,82,46,100-s,7,6,'#5a6474','plate'),C(65,82,66,98+s,7,6,'#5a6474','plate'),E(45,104-s,8,4,'#3a4250'),E(67,102+s,8,4,'#3a4250'),
     E(56,64,20,22,A,'plate'),C(40,74,72,74,2,2,'#5a4a30'),P([(52,50),(60,50),(60,72),(52,72)],'#34466e',flat=1),E(56,60,3.5,3.5,'#b08a3a'),
     E(35,46,11,9,'#8a94a6','plate',m=1),C(30,54,26,70,5.5,5,A,'plate'),E(25,73,5,5,'#4a5260'),
     C(82,54,88,66,5.5,5,A,'plate'),C(90,92,90,74,2,2,'#5a4020','wood'),C(80,72,100,72,2.6,2.6,'#b08a3a'),P([(85,70),(95,70),(94,16),(90,6),(86,16)],'#c4ccda','plate'),C(90,66,90,20,0.9,0.9,'#7a8494',flat=1),E(90,94,3.5,3.5,'#b08a3a'),E(89,68,5.5,5.5,'#4a5260'),
     P([(44,26),(32,22),(26,6),(38,16),(46,20)],'#d8d0b8','bone',m=1),E(56,32,14,14,'#8a94a6','plate'),P([(45,30),(67,30),(65,36),(58,36),(58,44),(54,44),(54,36),(47,36)],'#0c0a10',flat=1),G(50.5,33,2.2,RED),G(61.5,33,2.2,RED)]
out={}
for nm,fn in [('schatten',schreck),('golem',koloss),('wolf',rudel),('skorpion',glas),('gardist',haupt),('ritter',ritter)]:
    for f in (0,1):
        eng.setres(48,1,0); o,gl=render(fn(f),shadow=(56,106,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/mini_{nm}_{f}.png')
        out[f'{nm}{f}']=base64.b64encode(open(f'items/mini_{nm}_{f}.png','rb').read()).decode()
json.dump(out,open('items/minis.json','w'))
sh=Image.new('RGB',(6*200,2*200),(40,36,52))
for i,nm in enumerate(['schatten','golem','wolf','skorpion','gardist','ritter']):
    for f in (0,1):
        im=Image.open(f'items/mini_{nm}_{f}.png').resize((192,192),Image.NEAREST); sh.paste(im,(i*200+4,f*200+4),im)
sh.save('/tmp/minis.png')
