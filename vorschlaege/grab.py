import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
def stein(efeu):
    o=[E(56,100,30,7,'#5a5666','stone'),P([(34,100),(34,52),(42,38),(56,32),(70,38),(78,52),(78,100)],'#8a869c','stone'),P([(38,96),(38,54),(45,43),(56,38),(67,43),(74,54),(74,96)],'#77738a','stone'),C(56,50,56,76,1.6,1.6,'#4a4658',flat=1),C(47,58,65,58,1.6,1.6,'#4a4658',flat=1),C(44,84,68,84,0.8,0.8,'#5e5a70',flat=1),C(46,89,62,89,0.8,0.8,'#5e5a70',flat=1),
       E(88,98,8,4,'#5a5666','stone'),P([(84,98),(84,84),(92,84),(92,98)],'#e8e0d0','bone'),C(88,84,88,80,0.6,0.6,'#2a2420',flat=1),E(24,102,7,3.4,'#6a6676','stone')]
    if efeu: o+=[E(40,60,10,8,'#3a6a3a','fur'),E(70,48,9,8,'#2e5a2e','fur'),E(60,76,12,8,'#3a6a3a','fur'),E(44,90,10,6,'#2e5a2e','fur'),E(74,82,8,7,'#4a7a40','fur'),C(34,100,50,44,1.2,1.2,'#2e5a2a'),C(78,100,66,56,1.2,1.2,'#2e5a2a')]
    return o
D={}; S=Image.new('RGB',(300,140),(110,130,90))
for i,(k,pr) in enumerate((('grab',stein(0)),('grabe',stein(1)))):
    eng.setres(40,32/40.0,0); o,gl=render(pr,shadow=(56,300,1,1)); im=Image.fromarray(o,'RGBA'); im.save('items/%s.png'%k); D[k]=base64.b64encode(open('items/%s.png'%k,'rb').read()).decode(); b=im.resize((96,120),Image.NEAREST); S.paste(b,(10+i*140,10),b)
json.dump(D,open('items/grab.json','w')); S.save('/tmp/grab.png')
