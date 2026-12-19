from eng import *
import math
SK='#e8c8b0'; EMB=(255,150,50); CY=(120,230,255); YE=(255,220,90); LAV=(255,120,40)
RED='#c83a28'
ignar=[
('Gehörnter Schmiedeteufel',['Muskulöser roter Teufel mit Lederschürze, langen Hörnern, Fledermausflügeln und erhobenem Schmiedehammer.'],[
 P([(42,44),(8,18),(15,46),(9,60),(22,57),(26,72),(42,62)],'#5a1a1a','feather',m=1),C(64,82,86,96,2.2,1,'#a02a20'),P([(85,96),(94,91),(91,103)],'#a02a20'),
 C(48,78,44,100,5.8,4.2,'#a02a20',m=1),E(43,104,5.5,3,'#2a1a1a',m=1),P([(36,40),(76,40),(68,80),(44,80)],RED),E(48,50,8,6.4,'#d84a30',m=1),C(56,58,56,74,0.7,0.7,'#8a2018'),
 P([(46,66),(66,66),(68,94),(44,94)],'#4a3424','cloth'),E(56,66,11,2,'#2a1c14',flat=1),E(32,46,8.5,8.5,RED,m=1),C(30,50,24,72,5.2,4.2,RED),E(24,75,4.5,4.5,'#a02a20'),
 C(92,46,92,6,1.6,1.6,'#8a6a3a'),P([(81,3),(103,3),(103,17),(81,17)],'#6a6a74','plate'),C(80,46,92,40,5.2,4.4,'#d84a30'),E(92,40,4.6,4.6,'#a02a20'),
 C(49,24,37,5,3.6,0.8,'#e8dcc0',m=1),E(56,30,8.2,9.2,RED),G(52.4,29,1.4,YE,m=1),P([(50,34.5),(62,34.5),(56,38.5)],'#fff0d0',flat=1),P([(53.5,39),(58.5,39),(56,46)],'#2a1414',flat=1)]),
('Lava-Satyr',['Bocksbeine und Widderhörner, schwarze Haut voller Glutrisse, brennende Mähne, Kettenpeitsche mit Glutkopf.'],[
 P([(45,28),(39,7),(49,18),(53,1),(58,16),(65,3),(64,18),(73,9),(67,28)],'#ff7a20',flat=1),P([(49,27),(46,14),(53,20),(56,9),(60,20),(65,14),(63,27)],'#ffd060',flat=1),
 C(48,74,41,88,5.4,3.6,'#3a2a2a','fur',m=1),C(41,88,46,102,3,2,'#3a2a2a','fur',m=1),E(46,104,4.5,2.6,'#1a1214',m=1),
 E(56,58,15.5,18.5,'#2c2428',('crack',LAV)),C(43,48,28,60,4.6,3.6,'#2c2428',('crack',LAV),m=1),G(25,62,4,(255,170,60)),
 C(84,60,99,78,1,1,'#8a8a96'),C(99,78,91,97,1,1,'#8a8a96'),G(90,99,3,LAV),
 E(56,31,8.2,9.2,'#2c2428',('crack',LAV)),E(44,31,6.2,6.2,'#b8a888','bone',m=1),E(44,32,3,3,'#2c2428',flat=1,m=1),G(52.4,30,1.4,YE,m=1),P([(51,36),(61,36),(56,39)],'#ffb040',flat=1)]),
('Aschendämon',['Hager und schwarz, die Flügel wie ein Mantel um den Leib gelegt, brennende Krone, glühender Brustkorb.'],[
 C(50,98,45,107,2.2,0.8,'#d8d0c0',m=1),P([(56,34),(30,40),(21,97),(40,88),(56,101),(72,88),(91,97),(82,40)],'#2a2230','feather'),C(31,41,24,25,2.2,0.7,'#d8d0c0',m=1),
 E(56,60,10.5,14,'#140e16',flat=1),G(56,60,5.5,LAV),C(47.5,53,64.5,53,0.9,0.9,'#d8d0c0'),C(47,57,65,57,0.9,0.9,'#d8d0c0'),C(47.5,61,64.5,61,0.9,0.9,'#d8d0c0'),C(48.5,65,63.5,65,0.9,0.9,'#d8d0c0'),C(56,48,56,70,1,1,'#d8d0c0'),
 P([(48,22),(50,9),(53,19),(56,5),(59,19),(62,9),(64,22)],'#ff9a30',flat=1),P([(51,21),(52.5,14),(54.5,20),(56,11),(57.5,20),(59.5,14),(61,21)],'#ffe080',flat=1),
 E(56,31,6.8,8.8,'#3a3040'),G(53.2,30,1.3,(255,200,120),m=1),P([(53,36),(59,36),(56,40)],'#140e16',flat=1)])]
sheet('Ignar, der Schmiedefürst','Boss 4 · Die Glutschmiede · drei mögliche neue Gestalten',ignar,(66,34,30),'Varianten-4-Ignar.png')
PALE='#d8e4f0'
wings=[]
for ang,L in [(-150,40),(-118,46),(-86,34)]:
    a=math.radians(ang);cx,cy=56,52;ex,ey=cx+math.cos(a)*L,cy+math.sin(a)*L;px,py=-math.sin(a)*5,math.cos(a)*5;mx,my=cx+math.cos(a)*L*0.55,cy+math.sin(a)*L*0.55
    wings.append(P([(cx,cy),(mx+px,my+py),(ex,ey),(mx-px,my-py)],'#9ad8f8','frost',m=1))
ysolde=[
('Eisbraut',['Geisterhafte Frau in Schleier und langem Kleid, das im Nebel verweht, Eiskrone, trägt eine kalte Laterne.'],[
 P([(48,22),(35,72),(46,63),(50,40)],'#e8f4ff','cloth',m=1),P([(44,56),(29,100),(40,95),(48,104),(56,97),(64,104),(72,95),(83,100),(68,56)],'#a8c8e8','cloth'),E(56,103,27,4.5,'#d8e8f8',flat=1),
 E(56,58,12,6,'#a8c8e8','cloth'),C(56,60,56,45,7.6,6.6,'#c8e0f4','frost'),C(48,46,40,62,2.4,2,PALE),C(64,46,77,56,2.4,2,PALE),C(78,57,78,66,0.8,0.8,'#6a7a9a'),E(78,71,4.2,5.2,'#3a4a6a'),G(78,71,2.7,(140,220,255)),
 E(56,30,6.5,7.5,PALE),E(56,25,7.6,4.4,'#f0f8ff','hair'),P([(49,22),(51,10),(53,20),(56,7),(59,20),(61,10),(63,22)],'#8ad0f8','frost'),G(53.4,30.5,1,(160,230,255),m=1),E(56,34.3,1.3,0.6,'#6a8ab0',flat=1)]),
('Frostritterin',['Geist in Eisrüstung mit Stachelschultern, Schneeumhang, Helm mit schmalem Sehschlitz, Eislanze und Schild.'],[
 P([(40,40),(27,97),(56,89),(85,97),(72,40)],'#e8f0f8','cloth'),C(49,76,47,100,5.2,4.2,'#7a9ac0','plate',m=1),E(46,103,6,3,'#5a7aa0',m=1),
 P([(40,40),(72,40),(66,78),(46,78)],'#8ab0d8','plate'),G(56,54,2.4,CY),E(56,78,11,3,'#5a7aa0',flat=1),
 C(86,102,91,3,1.7,0.4,'#d0ecff','frost'),C(74,46,86,62,3.6,3,'#7a9ac0','plate'),E(87,64,4,4,'#a8c8e8'),
 C(38,46,30,58,3.6,3,'#7a9ac0','plate'),E(27,63,11.5,14.5,'#6a8ab8','plate'),P([(27,52),(33,63),(27,74),(21,63)],'#d0ecff','frost'),
 P([(30,40),(25,27),(37,37)],'#d0ecff','frost',m=1),E(36,42,8.5,6.5,'#a8c8e8','frost',m=1),C(56,20,67,7,3,1,'#f0f8ff','hair'),
 E(56,28,8.2,9.2,'#8ab0d8','plate'),E(56,29,5.4,1.4,'#0c1830',flat=1),G(53.4,29,0.9,CY,m=1),C(56,31,56,37,0.7,0.7,'#0c1830')]),
('Schneeweberin',['Schwebender Geist mit sechs Eiskristall-Flügeln, Haar strömt nach oben, lange dünne Arme mit Eisklauen.'],
 wings+[C(52,26,45,3,3.6,1,'#ffffff','hair',m=1),C(56,24,56,1,3.2,1,'#ffffff','hair'),
 C(56,60,56,100,7.5,1.6,'#c8e0f8','cloth'),C(56,62,56,45,6.8,5.8,'#e0f0ff','frost'),C(49,46,31,70,2.2,1.6,PALE,m=1),C(31,70,25,81,1.1,0.4,'#9ad8f8',m=1),C(31,70,29,83,1.1,0.4,'#9ad8f8',m=1),C(31,70,34,82,1.1,0.4,'#9ad8f8',m=1),
 E(56,31,6.2,7.2,PALE),E(56,26,6.8,3.4,'#ffffff','hair'),G(53.4,31,1.1,CY,m=1),G(56,52,2.2,CY),G(18,84,1.2,(220,244,255)),G(92,90,1.2,(220,244,255)),G(100,40,1,(220,244,255)),G(12,36,1,(220,244,255))])]
sheet('Ysolde, die Frostritterin','Boss 5 · Der Frostbau · drei mögliche neue Gestalten',ysolde,(40,58,82),'Varianten-5-Ysolde.png')
