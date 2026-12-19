from eng import *
EMB=(255,150,50); AMB=(255,200,90)
kaefer=[
('Hirschkäfer-Ritter',['Aufrecht, riesige Zangen wie Lanzen,','Plattenpanzer mit Nieten, Glutkern in der Brust'],[
 C(40,96,30,104,3,2,'#3a2c24',m=1),C(34,84,20,90,3,2,'#3a2c24',m=1),C(36,70,18,66,3.5,2,'#3a2c24',m=1),
 E(56,78,22,24,'#5a3a26','plate'),E(56,74,17,19,'#7a4a2a','plate'),P([(56,52),(54,100),(58,100)],'#2a1c18',flat=1),
 E(56,50,19,11,'#8a5a30','plate'),E(56,36,11,9,'#4a3024'),
 C(48,32,34,8,4.5,1.5,'#c8a060',m=1),C(34,8,44,4,2,1,'#c8a060',m=1),C(40,20,46,18,2,1,'#e0c080',m=1),
 E(56,72,6,7,'#3a1c10',flat=1),G(56,72,3.5,EMB),G(51,36,1.8,AMB,m=1),P([(56,42),(53,47),(59,47)],'#2a1c18',flat=1)]),
('Skarabäus der Asche',['Runder schwarzer Panzer mit Goldrand,','trägt eine brennende Sonnenscheibe zwischen den Hörnern'],[
 C(34,92,20,102,3,1.5,'#2a2228',m=1),C(30,76,14,78,3,1.5,'#2a2228',m=1),C(34,60,18,52,3,1.5,'#2a2228',m=1),
 E(56,74,29,27,'#c89a3a'),E(56,74,26,24,'#2c2630',('crack',(255,110,40))),P([(55,50),(55,99),(57,99),(57,50)],'#c89a3a',flat=1),
 E(56,48,18,9,'#3a3040','plate'),E(56,47,18,2.2,'#c89a3a',flat=1),E(56,38,10,7,'#2c2630'),
 C(48,34,40,18,3,1.5,'#c89a3a',m=1),E(56,16,11,11,'#e0a030',flat=1),G(56,16,7.5,(255,190,70)),G(52,38,1.6,EMB,m=1)]),
('Belagerungskäfer',['Breit und flach, ein einziges gewaltiges Horn,','trägt eine moosige Turmruine auf dem Rücken'],[
 C(30,94,14,102,3.5,2,'#3a3028',m=1),C(26,80,8,82,3.5,2,'#3a3028',m=1),C(32,66,12,60,3.5,2,'#3a3028',m=1),
 E(56,80,34,21,'#4a5a3a','scale'),E(56,76,30,17,'#5c6c44','scale'),
 P([(42,36),(42,70),(70,70),(70,36),(66,36),(66,41),(61,41),(61,36),(51,36),(51,41),(46,41),(46,36)],'#7a766e','stone'),E(56,56,4,6,'#1c1820',flat=1),E(45,66,6,3,'#4f8a3c',flat=1),E(68,52,4,2.5,'#4f8a3c',flat=1),
 E(56,92,15,9,'#6a5a3a','plate'),C(56,92,56,108,5,1.5,'#d8c8a0'),G(48,90,1.8,AMB,m=1),G(56,56,2.2,EMB)])]
sheet('Panzerkäfer','Boss 1 · Die Ruine · drei mögliche neue Gestalten',kaefer,(58,54,50),'Varianten-1-Panzerkaefer.png')
