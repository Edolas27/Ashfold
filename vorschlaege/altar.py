import eng,base64
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
GOLD='#d8b048'
pr=[E(56,99,43,11,'#4e4860','stone'),E(56,95,38,9,'#746e88','stone'),E(56,94,31,6.6,'#625c76',('rune',(255,170,70))),
 P([(43,58),(69,58),(74,92),(38,92)],'#6e6880','stone'),P([(56,63),(63,73),(56,83),(49,73)],'#2e2838',flat=1),G(56,73,3.6,(255,150,60)),
 P([(36,84),(76,84),(78,92),(34,92)],GOLD,'plate'),P([(41,55),(71,55),(71,61),(41,61)],GOLD,'plate'),
 C(31,46,23,28,2.6,1,GOLD,m=1),P([(28,40),(84,40),(73,57),(39,57)],'#3a2c30','plate'),E(56,40,28,6.4,GOLD),E(56,40,22.5,4.4,'#2a1410',flat=1),G(47,40,2.6,(255,120,40)),G(61,41,2.6,(255,190,70)),G(54,39,1.8,(255,230,140))]
eng.setres(40,32/40,0); o,gl=render(pr,shadow=(56,104,40,6)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.5*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save('items/altar.png'); print(im.size)
open('items/altar.b64','w').write(base64.b64encode(open('items/altar.png','rb').read()).decode())
