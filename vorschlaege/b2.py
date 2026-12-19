from eng import *
import math
SK='#e8c8b0'; EMB=(255,150,50); CY=(120,230,255)
def dia(x,y,w,h,col,tex=None,m=0): return P([(x,y-h),(x+w,y),(x,y+h),(x-w,y)],col,tex,m)
def face(y=30,eye='#1a2a3a',lip='#b04a5a'): return [E(53.4,y+0.5,0.9,1.1,eye,flat=1,m=1),E(56,y+4,1.4,0.7,lip,flat=1)]
nerida=[
('Flussnymphe',['Steigt aus einer Wassersäule, langes fliessendes Haar, Muschelkrone, formt Wasserkugeln in den Händen.'],[
 E(56,96,26,9,'#2e7a9a',flat=1),C(56,98,56,64,17,9,'#3a9ac0','cloth'),E(56,97,20,5,'#8ad8f0',flat=1),
 C(48,30,36,74,5.5,2,'#1e8a7a','hair',m=1),C(56,64,56,45,8,7,SK),E(56,60,8.5,4,'#3a9ac0','scale'),E(56,49,8.5,4.5,'#2a7a8a','scale'),
 C(48,45,35,55,2.6,2.1,SK,m=1),C(35,55,28,40,2.1,1.8,SK,m=1),G(27,34,3.4,CY,m=1),
 E(56,30,6.5,7.5,SK),E(56,24.5,7.6,4.2,'#1e8a7a','hair'),P([(50,21),(52.5,13),(55,20),(56,12),(57,20),(59.5,13),(62,21)],'#f0e0c8'),G(56,41,1.1,(240,240,255))]+face()),
('Sirene mit Schlangenleib',['Frauenoberkörper auf einem aufgerollten Schuppenleib mit Flossen, Flossenohren, goldener Dreizack.'],[
 E(56,94,28,9,'#1e6a5a','scale'),E(54,85,20,8,'#2a8a6a','scale'),C(84,92,98,76,4.5,1.6,'#2a8a6a','scale'),P([(97,78),(108,66),(104,84)],'#5ad0b0','feather'),
 C(56,82,56,62,9.5,7.5,'#2a8a6a','scale'),C(49,28,37,60,5,2,'#24346a','hair'),C(63,28,73,52,4.5,2,'#24346a','hair'),
 C(56,62,56,45,7.6,6.6,SK),E(56,49,8.2,4.2,'#c8a040','scale'),C(48,46,41,58,2.5,2,SK),C(41,58,47,64,2,1.8,SK),
 C(78,100,78,12,1.1,1.1,'#c8a040'),C(78,20,71,9,1,0.7,'#e0c060'),C(78,20,85,9,1,0.7,'#e0c060'),C(72,21,84,21,1,1,'#c8a040'),C(64,46,76,56,2.5,2,SK),
 P([(49,30),(42,25),(47,35)],'#5ad0b0','feather',m=1),E(56,31,6.5,7.5,SK),E(56,25.5,7.6,4.2,'#24346a','hair'),G(56,23,1.3,CY)]+face(31)),
('Ertrunkene Königin',['Bleiche Königin in zerrissenem Gewand, schwebt, Haar treibt nach oben, Korallenkrone, Ketten und Anker.'],[
 C(50,26,38,8,4,1.4,'#d8e8e8','hair',m=1),C(53,24,49,4,3,1,'#e8f4f4','hair',m=1),
 P([(40,60),(32,100),(42,93),(48,103),(56,95),(64,103),(70,93),(80,100),(72,60)],'#3a4a6a','cloth'),E(56,60,13,7,'#3a4a6a','cloth'),C(56,62,56,45,8.5,7.5,'#4a5a8a','plate'),E(56,62,10,2.6,'#c8a040',flat=1),
 C(47,46,30,52,3.4,2.6,'#3a4a6a','cloth',m=1),E(29,53,2.4,2.4,'#b8d0d0',m=1),C(29,55,22,74,0.9,0.9,'#8a8a96'),C(22,74,22,92,1.5,1.5,'#6a6a78'),C(13,84,22,93,1.5,1.2,'#6a6a78'),C(31,84,22,93,1.5,1.2,'#6a6a78'),C(18,76,26,76,1.2,1.2,'#6a6a78'),
 C(83,55,88,70,0.9,0.9,'#8a8a96'),E(88,75,4,5,'#2a3a4a'),G(88,75,2.6,(140,255,230)),
 E(56,30,7,8,'#a8c4c4'),E(56,24.5,7.4,3.2,'#e8f4f4','hair'),E(53.4,30.5,2,2,'#2a3a4a',flat=1,m=1),C(50,22,46,13,1.3,0.7,'#e0604a',m=1),C(53,21,52,14,1.2,0.7,'#f08a6a',m=1),C(56,21,56,10,1.4,0.7,'#e0604a'),
 G(53.4,30.5,1,(140,255,230),m=1),E(56,34.5,1.6,0.6,'#3a4a6a',flat=1)])]
sheet('Nerida, die Ertrunkene','Boss 2 · Die versunkene Mühle · drei mögliche neue Gestalten',nerida,(30,58,66),'Varianten-2-Nerida.png')
teeth=[E(56+13*math.cos(a),58+13*math.sin(a),2.2,2.2,'#8a6a2a') for a in [k*math.pi/5 for k in range(10)]]
borvak=[
('Dampfkoloss',['Kesselbauch mit glühender Ofentür, zwei rauchende Schlote, Kolbenarme und Kettenlaufwerk.'],[
 E(34,10,6,4.5,'#6a6470',flat=1,m=1),E(30,5,4,3,'#8a8490',flat=1,m=1),C(40,42,37,16,4.2,4.2,'#4a4a52','plate',m=1),E(37,16,5,2,'#2a2a30',flat=1,m=1),
 E(38,98,13,7.5,'#3a3a40','plate',m=1),E(38,98,9,4,'#1c1c22',flat=1,m=1),E(56,64,24,26,'#8a5a30','plate'),E(56,42,16,5,'#b08a4a',flat=1),
 E(56,72,11,10,'#b08a4a'),E(56,72,9,8,'#2a1410',flat=1),G(56,73,5.5,(255,130,40)),C(49,69,63,69,0.8,0.8,'#2a1410'),C(49,73,63,73,0.8,0.8,'#2a1410'),C(49,77,63,77,0.8,0.8,'#2a1410'),
 E(56,36,9.5,7.5,'#6a6a72','plate'),G(56,36,3,(255,220,90)),E(28,52,9.5,9.5,'#6a6a72','plate',m=1),C(26,58,20,80,4.2,3.6,'#c8a050',m=1),C(26,66,20,74,5,5,'#8a5a30','plate',m=1),E(19,87,8.5,7.5,'#5a5a62','plate',m=1)]),
('Bohrkopf-Golem',['Felsleib voller Kristalle, ein Arm ist ein Bohrer, der andere eine Greifklaue, Grubenlampe als Auge.'],[
 C(46,84,44,100,6.5,5.5,'#5a5048','stone',m=1),P([(40,48),(35,32),(46,44)],'#5ad8c0','frost'),P([(66,46),(73,28),(76,46)],'#5ad8c0','frost'),P([(52,44),(55,32),(59,44)],'#7ae8d0','frost'),
 E(56,66,23,22,'#6a5e52','stone'),P([(44,74),(47,66),(51,75)],'#5ad8c0','frost'),P([(62,80),(66,71),(69,80)],'#7ae8d0','frost'),
 E(56,52,9,8,'#c8a040'),E(56,52,7,6,'#2a2420',flat=1),G(56,52,4,(255,230,120)),
 E(30,58,9,9,'#7a7a84','plate'),C(28,62,23,76,5.5,5.5,'#7a7a84','plate'),P([(13,73),(32,78),(19,102)],'#c8c8d4','plate'),
 E(82,58,9,9,'#7a7a84','plate'),C(84,62,90,78,5.5,4.5,'#7a7a84','plate'),C(89,80,84,93,2,0.7,'#d8d8e4'),C(92,80,98,93,2,0.7,'#d8d8e4'),C(90,81,91,95,2,0.7,'#d8d8e4')]),
('Uhrwerk-Titan',['Schlanker Messingriese, grosses Zahnrad in der Brust, Runenplatten, ein einzelnes leuchtendes Linsenauge.'],[
 C(48,78,46,100,3.6,3,'#b08a3a',m=1),E(45,103,6.5,3,'#8a6a2a',m=1),E(47,88,4,4,'#e0c060',m=1),
 P([(38,40),(74,40),(68,80),(44,80)],'#c89a3a',('rune',(90,220,255)))]+teeth+[E(56,58,12,12,'#8a6a2a'),E(56,58,8.5,8.5,'#e0c060'),E(56,58,3.2,3.2,'#5a4420',flat=1),G(56,58,1.6,CY),
 E(34,42,8.5,7.5,'#8a6a2a','plate',m=1),C(32,46,24,66,3.2,2.6,'#b08a3a',m=1),E(24,66,4,4,'#e0c060',m=1),C(24,66,26,86,2.6,2.2,'#b08a3a',m=1),E(26,90,5,5,'#8a6a2a','plate',m=1),
 P([(47,16),(65,16),(63,36),(49,36)],'#c89a3a','plate'),E(56,26,6,6,'#5a4420'),G(56,26,4,CY),C(56,16,56,7,0.9,0.9,'#8a6a2a'),G(56,6,1.6,(255,220,90))])]
sheet('Borvak, der Grubenmeister','Boss 3 · Die Kristallhöhlen · drei mögliche neue Gestalten',borvak,(52,44,58),'Varianten-3-Borvak.png')
