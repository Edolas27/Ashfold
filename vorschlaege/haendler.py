import eng,base64,json
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=7
GOLD='#d8b048'
def h(f):
    s=3 if f else 0
    return [P([(20,30),(92,30),(98,84),(14,84)],'#7a5a34','cloth'),C(20,34,92,34,5,5,'#4a6a8a','cloth'),C(22,24,90,24,4,4,'#a8482e','cloth'),C(16,60,16,80,2,2,'#5a4020','wood'),E(16,86,6,8,'#f0c040'),G(16,87,3,(255,220,120)),
     C(96,40,104,22,2,2,'#8a8a96'),E(104,20,5,5,'#b8b8c4','plate'),C(96,62,100,78,3,3,'#3a8a5a'),
     C(47,90,46,102-s,7,6,'#4a3a2a'),C(65,90,66,100+s,7,6,'#4a3a2a'),E(45,106-s,8,4,'#2a2018'),E(67,104+s,8,4,'#2a2018'),
     P([(36,58),(76,58),(82,96),(30,96)],'#3a6a5a','cloth'),C(42,62,34,80,5,4.5,'#3a6a5a','cloth'),C(70,62,78,80,5,4.5,'#3a6a5a','cloth'),E(33,83,4.5,4.5,'#e6c2a4'),E(79,83,4.5,4.5,'#e6c2a4'),C(40,78,72,78,2.4,2.4,'#6a4a2a'),E(56,78,3.6,3.6,GOLD),
     E(40,50,3.2,4,'#d8a888'),E(72,50,3.2,4,'#d8a888'),E(56,48,16,15,'#e6c2a4'),
     P([(32,36),(80,36),(71,24),(41,24)],'#5a4a2a','cloth'),E(56,24,13.5,7,'#6a5a34','cloth'),C(41,32,71,32,1.7,1.7,'#c8302e'),E(74,26,2.2,5,'#e8e0d0')]
def gesicht(im):
    px=im.load();H=lambda c:tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,)
    DK=H('#2a1a14');WS=H('#ffffff');BR=H('#6a4424');BH=H('#9a6a3a');RO=H('#ee9c8c');NS=H('#d09a7a');MU=H('#8a2a26');SK=H('#e6c2a4');SL=H('#f4d8bc')
    def p(x,y,c): px[x,y]=c
    for x in (16,17,18): p(x,15,BR)
    for x in (22,23,24): p(x,15,BR)
    p(15,16,BR); p(25,16,BR)                       # hochgezogene, freundliche Brauen
    for ex in (17,22):
        p(ex,17,DK); p(ex+1,17,DK); p(ex,18,DK); p(ex+1,18,DK); p(ex,17,WS)   # Augen mit Glanzpunkt
    p(16,19,RO); p(15,19,RO); p(24,19,RO); p(25,19,RO)   # rote Wangen
    p(20,19,NS); p(21,19,NS); p(20,18,SL)               # Nase
    for x in range(17,25): p(x,20,BR)                   # Schnurrbart
    p(19,20,BH); p(22,20,BH); p(16,20,BR); p(25,20,BR); p(16,19,BR) if False else None
    for x in (19,20,21,22): p(x,21,MU)                  # lachender Mund
    p(20,21,WS); p(21,21,WS)
    p(18,21,SK); p(23,21,SK); p(18,22,SK) if px[18,22][3] else None
    for x in (19,20,21,22):
        if px[x,22][3]: p(x,22,SK)
D={}; S=Image.new('RGB',(340,190),(86,120,70))
for f in (0,1):
    eng.setres(44,40/44,0); o,gl=render(h(f),shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA').copy(); gesicht(im); im.save(f'items/haendler_{f}.png'); D[str(f)]=base64.b64encode(open(f'items/haendler_{f}.png','rb').read()).decode(); b=im.resize((160,176),Image.NEAREST); S.paste(b,(f*170+5,7),b)
json.dump(D,open('items/haendler.json','w')); S.save('/tmp/hw.png')
