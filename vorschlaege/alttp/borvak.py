from common import *
def borvak(a,s):
    setres(104); c=52
    eye=('#606070' if s else YE); fire=('#5a3020' if s else '#ff8a20')
    smoke=[] if s else [E(38,5,4,3,'#c8c4cc',flat=1,lv=3,ol=0,nocast=1),E(41,2,3,2.4,'#e8e4ec',flat=1,lv=3,ol=0,nocast=1),E(66,6,3.4,2.6,'#c8c4cc',flat=1,ol=0,nocast=1)]
    if a:  # Keule hoch, Bohrer vorgestreckt
        mace=[C(26,50,18,34,5,4.5,'iron'),C(18,34,14,24,4.5,4,'iron'),C(13,30,21,28,1.6,1.6,'brass')]+spikes(12,14,7,8,6,'steel',w=2.6)+[E(12,14,8,8,'dkiron'),D(9,11,'#d8d8e0'),D(10,10,'#d8d8e0')]
        drill=[C(80,52,86,62,5,4.5,'iron'),C(78,66,94,66,4,4,'brass'),P([(77,68),(95,68),(86,96)],'steel',R=4),L(79,73,93,75,'#4a4858',0.8),L(81,80,91,82,'#4a4858',0.8),L(83,87,89,89,'#4a4858',0.8)]+([] if s else [L(74,80,70,82,'#ffffff',0.4),L(98,80,102,82,'#ffffff',0.4),L(76,90,72,94,'#ffffff',0.4)])
    else:
        mace=[C(26,52,22,66,5,4.5,'iron'),C(22,66,20,74,4.5,4,'iron'),C(16,70,25,70,1.6,1.6,'brass')]+spikes(18,86,7,8,6,'steel',w=2.6)+[E(18,86,8,8,'dkiron'),D(15,83,'#d8d8e0'),D(16,82,'#d8d8e0')]
        drill=[C(82,52,86,66,5,4.5,'iron'),C(78,70,94,70,4,4,'brass'),P([(77,72),(95,72),(86,100)],'steel',R=4),L(79,77,93,79,'#4a4858',0.8),L(81,84,91,86,'#4a4858',0.8),L(83,91,89,93,'#4a4858',0.8)]
    return smoke+[
     C(38,34,38,8,4.2,4.2,'dkiron',R=4),C(66,34,66,8,4.2,4.2,'dkiron',R=4),E(38,8,4.8,1.8,'iron',flat=1,lv=3),E(66,8,4.8,1.8,'iron',flat=1,lv=3),C(33.8,18,42.2,18,0.9,0.9,'brass',flat=1,lv=3),C(61.8,18,70.2,18,0.9,0.9,'brass',flat=1,lv=3),
     # Beine
     C(42,78,40,92,6,5.5,'dkiron',mi=1),E(40.5,86,5,4.5,'brass',mi=1),P([(30,92),(50,92),(51,100),(28,100)],'iron',mi=1,R=3),L(30,99,50,99,'#3a3640'),
     # Körper
     E(c,58,25,24,'brass',R=14),
     L(c-24,58,c+24,58,'#6a4a18',0.55),L(c,35,c,47,'#6a4a18',0.55),
     E(c,62,12,12,'dkiron',R=5),E(c,62,9,9,'#2a1008',flat=1,ol=0,raw=1),E(c,64,7.5,6.5,fire,flat=1,ol=0,raw=1)]+([] if s else [E(c,65,4.5,3.5,'#ffd060',flat=1,ol=0,raw=1)])+[
     L(c-4,54,c-4,70,'#3a2a24',0.6),L(c,53,c,71,'#3a2a24',0.6),L(c+4,54,c+4,70,'#3a2a24',0.6),
     # Nieten
     *[D(c+math.cos(t)*20.5,58+math.sin(t)*19.5,'#fff4c0') for t in [i*0.52+0.3 for i in range(12)] if abs(math.sin(t)+0.0)<0.97],
     # Rohre
     C(36,42,30,52,1.6,1.6,'copper'),C(68,42,74,52,1.6,1.6,'copper'),
     # Kopf
     E(c,40,13,3.4,'dkiron',flat=1,lv=2),E(c,31,11,10,'brass',R=8),E(c,32,6,6,'dkiron',R=3),E(c,32,4.2,4.2,eye,flat=1,ol=0,raw=1)]+([] if s else [E(c-1,31,1.8,1.8,'#ffffff',flat=1,ol=0,raw=1)])+[
     C(45,22,43,18,0.9,0.9,'copper'),C(59,22,61,18,0.9,0.9,'copper'),
     # Schultern
    ]+spikes(24,44,9,10,6.5,'steel',w=2.4,ph=0.3)+[E(24,44,10,10,'iron',R=6),E(24,44,4,4,'brass',R=3),D(24,44,'#2a2028')]+spikes(80,44,9,10,6.5,'steel',w=2.4,ph=0.1)+[E(80,44,10,10,'iron',R=6),E(80,44,4,4,'brass',R=3),D(80,44,'#2a2028')]+mace+drill
if __name__=='__main__':
    o=[render(borvak(a,s),shadow=(52,99,26,4)) for a,s in [(0,0),(0,1),(1,0)]]; o[1]=stunify(o[1]); show(o,'borvak.png')
