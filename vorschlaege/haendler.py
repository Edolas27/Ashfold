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
     E(56,46,14,14,'#e6c2a4'),E(51,46,1.8,2.2,'#2a2018',flat=1),E(61,46,1.8,2.2,'#2a2018',flat=1),P([(46,52),(66,52),(60,62),(52,62)],'#8a6a4a','hair'),
     P([(34,40),(78,40),(70,30),(42,30)],'#5a4a2a','cloth'),E(56,30,13,7,'#6a5a34','cloth'),C(42,36,70,36,1.6,1.6,'#c8302e')]
D={}; S=Image.new('RGB',(340,190),(86,120,70))
for f in (0,1):
    eng.setres(44,40/44,0); o,gl=render(h(f),shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/haendler_{f}.png'); D[str(f)]=base64.b64encode(open(f'items/haendler_{f}.png','rb').read()).decode(); b=im.resize((160,176),Image.NEAREST); S.paste(b,(f*170+5,7),b)
json.dump(D,open('items/haendler.json','w')); S.save('/tmp/hw.png')
