import eng,base64,json
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
W='#6a4a2a'; GOLD='#d8a838'
frame=[E(56,101,34,8,'#6e6a7c','stone'),E(56,97,28,6,'#8a8698','stone'),
 C(30,96,30,30,4,4,W,'wood',m=1),C(30,44,42,30,2.4,2.4,'#553a20','wood',m=1),C(22,30,90,30,4.2,4.2,W,'wood'),
 P([(14,28),(56,5),(98,28),(92,32),(56,13),(20,32)],'#8a3a2e','feather'),E(56,6,3.5,3.5,GOLD),C(56,30,56,36,1.6,1.6,'#3a3038')]
bell=[C(50,36,62,36,2.6,2.6,'#8a6a2a'),P([(47,40),(65,40),(69,56),(77,73),(35,73),(43,56)],GOLD,'plate'),E(56,42,9.5,5,GOLD),E(56,74,21.5,4.6,'#e8c050'),E(56,75,17,2.6,'#5a3a14',flat=1),
 C(43,60,69,60,0.9,0.9,'#9a7420',flat=1),C(40,67,72,67,0.9,0.9,'#9a7420',flat=1),E(56,81,3.8,3.8,'#7a5a22'),C(49,46,46,64,1.2,1.2,'#fff0b0',flat=1)]
D={}
for nm,pr,sh in (('rahmen',frame,(56,106,38,5)),('glocke',bell,(56,300,1,1))):
    eng.setres(44,32/44,0); o,gl=render(pr,shadow=sh); im=Image.fromarray(o,'RGBA'); im.save(f'items/glocke_{nm}.png'); D[nm]=base64.b64encode(open(f'items/glocke_{nm}.png','rb').read()).decode()
json.dump(D,open('items/glocke.json','w'))
a=Image.open('items/glocke_rahmen.png'); b=Image.open('items/glocke_glocke.png'); a.alpha_composite(b); bg=Image.new('RGB',(192,264),(86,120,70)); a=a.resize((192,264),Image.NEAREST); bg.paste(a,(0,0),a); bg.save('/tmp/gl.png')
