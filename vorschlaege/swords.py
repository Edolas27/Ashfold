import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
GOLD='#d8b048'
def rays(cx,cy,r,n,L):
    o=[]
    for k in range(n):
        a=k*2*math.pi/n+0.3; ca,sa=math.cos(a),math.sin(a); o.append(P([(cx+ca*r-sa*1.8,cy+sa*r+ca*1.8),(cx+ca*(r+L),cy+sa*(r+L)),(cx+ca*r+sa*1.8,cy+sa*r-ca*1.8)],'#f0c858'))
    return o
bump=[E(42+k*9.6+(4 if k%2 else -4)*0.72,70-k*10.4+(4 if k%2 else -4)*0.69,5.4-k*0.5,4.4-k*0.4,'#ff8a30') for k in range(6)]
SW={'glut':[C(34,78,20,92,3.9,3.5,'#7a1a1a','wood')]+bump+[C(42,70,92,16,5.2,2.2,'#e0501c'),C(45,67,88,21,1.9,0.9,'#ffe080',flat=1),P([(89,19),(106,0),(99,22)],'#ffd060',flat=1),P([(92,16),(101,6),(97,19)],'#fff4c0',flat=1),
   P([(20,54),(30,48),(56,80),(48,90)],'#2a2228','plate'),P([(20,54),(12,46),(26,50)],'#4a4650'),P([(48,90),(52,100),(56,84)],'#4a4650'),G(15,97,4.6,(255,120,40)),G(38,69,2.2,(255,200,90))],
 'morgen':rays(38,72,8,8,6)+[C(32,80,20,92,3.7,3.3,'#2a4a8a','wood'),P([(38,72),(58,38),(100,4),(86,46),(52,84)],'#f4ecc8','plate'),P([(44,70),(60,42),(96,8),(60,48)],'#fffbe8',flat=1),C(48,72,92,16,1.5,0.7,'#5ae0ff',flat=1),
   P([(20,56),(30,46),(42,62),(30,62)],GOLD),P([(50,92),(58,80),(46,72),(44,84)],GOLD),E(38,72,8.4,8.4,GOLD),G(38,72,3.4,(90,224,255)),E(15,97,5.6,5.6,GOLD),G(15,97,2,(90,224,255)),G(101,5,2.2,(255,255,255)),G(72,30,1.4,(255,255,255))]}
out={}; S=Image.new('RGB',(3*150,140),(58,54,68))
for i,(nm,pr) in enumerate([('stahl',None)]+list(SW.items())):
    if pr is None: im=Image.open('items/sword.png')
    else:
        eng.setres(30,32/30,0); o,gl=render(pr,shadow=(56,200,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.5*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/sword_{nm}.png'); out[nm]=base64.b64encode(open(f'items/sword_{nm}.png','rb').read()).decode()
    b=im.resize((128,120),Image.NEAREST); S.paste(b,(i*150+10,10),b)
S.save('/tmp/sw.png'); json.dump(out,open('items/swords.json','w'))
