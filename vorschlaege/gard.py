import eng,base64,json
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=7
GOLD='#d8b048'; RED=(255,70,60); A='#5a2a30'
def g(f):
    s=4 if f else 0
    return [P([(34,46),(26,96),(86,96),(78,46)],'#7a1c22','cloth'),
     C(92,102,92,14,2.2,2.2,'#6a5030','wood'),P([(92,2),(100,18),(92,26),(84,18)],'#d0d4e0','plate'),
     C(46,80,45,98-s,8,7,A,'plate'),C(66,80,67,96+s,8,7,A,'plate'),E(44,103-s,9,4.5,'#2a1418'),E(68,101+s,9,4.5,'#2a1418'),
     E(56,64,22,22,A,'plate'),C(40,76,72,76,2.4,2.4,GOLD),P([(49,52),(63,52),(56,70)],'#c8302e',flat=1),
     E(33,48,12,10,'#743840','plate',m=1),C(80,56,90,68,6.5,5.5,A,'plate'),E(91,70,6,6,'#8a4a50'),C(32,56,30,70,6.5,5.5,A,'plate'),
     C(56,8,72,24,6,2.5,'#e04038','hair'),C(56,8,56,18,5,5,'#e04038','hair'),E(56,32,15,15,'#743840','plate'),P([(43,29),(69,29),(67,38),(45,38)],'#0c0a10',flat=1),G(50.5,33.5,2.6,RED),G(61.5,33.5,2.6,RED),C(56,20,56,46,1.6,1.6,GOLD)]
sh=[P([(22,18),(90,18),(90,62),(56,102),(22,62)],'#2a2832','plate'),P([(30,26),(82,26),(82,60),(56,90),(30,60)],'#8a2a30','plate'),P([(56,34),(70,54),(56,78),(42,54)],GOLD),G(56,56,5,(255,150,60)),C(30,26,82,26,2,2,GOLD)]
D={}
for nm,pr,n in (('g0',g(0),32),('g1',g(1),32),('schild',sh,16)):
    eng.setres(n,1,0); o,gl=render(pr,shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/gard_{nm}.png'); D[nm]=base64.b64encode(open(f'items/gard_{nm}.png','rb').read()).decode()
json.dump(D,open('items/gard.json','w'))
S=Image.new('RGB',(420,140),(70,50,54))
for i,nm in enumerate(('g0','g1','schild')):
    im=Image.open(f'items/gard_{nm}.png'); im=im.resize((im.width*4,im.height*4),Image.NEAREST); S.paste(im,(i*140+6,6),im)
S.save('/tmp/gard.png')
