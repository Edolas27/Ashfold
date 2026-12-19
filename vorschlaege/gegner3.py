import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=7
RE=(255,70,70)
def bat(w):
    # w: 1 Flügel oben, 0 Mitte, -1 unten
    ty={1:22,0:50,-1:84}[w]; my={1:34,0:52,-1:70}[w]
    wing=[P([(44,48),(26,my-8),(4,ty),(10,ty+12),(18,ty+8),(22,ty+20),(30,ty+14),(36,my+16),(44,62)],'#4a3470','feather',m=1),C(44,50,26,my-8,2,1.4,'#2e2048',m=1),C(26,my-8,4,ty,1.6,0.8,'#2e2048',m=1)]
    return wing+[P([(42,34),(38,14),(52,30)],'#3c2a5a',m=1),P([(43,32),(41,20),(49,30)],'#c87a9a',flat=1,m=1),E(56,52,15,18,'#3c2a5a','fur'),E(56,42,13,12,'#4a3470','fur'),G(50,42,3.4,RE),G(62,42,3.4,RE),E(56,50,2,1.6,'#1a1020',flat=1),P([(51,54),(53,60),(55,54)],'#ffffff'),P([(57,54),(59,60),(61,54)],'#ffffff'),C(50,70,48,78,1.4,1,'#2e2048',m=1)]
def spuck(d):
    B='#e8824a'; body=[E(40,100,9,5,'#6a4020',m=1),E(56,62,32,34,B),E(44,44,10,7,'#ffc090',flat=1),C(50,28,44,8,3.4,1.6,'#3a9a3a'),C(56,28,56,4,3.6,1.6,'#4ab84a'),C(62,28,70,8,3.4,1.6,'#3a9a3a'),E(56,30,10,4,'#2a7a2a')]
    eye=lambda x,y:[E(x,y,6,7,'#ffffff',flat=1),E(x+1,y+1,3,4,'#1a1020',flat=1)]
    brow=lambda x,y,s:[C(x-6,y-9+s*2,x+6,y-9-s*2,1.6,1.6,'#6a3010',flat=1)]
    if d=='down': return body+eye(44,56)+eye(68,56)+brow(44,56,-1)+brow(68,56,1)+[E(56,82,12,10,'#f09a60'),E(56,84,7,6,'#3a1410',flat=1)]
    if d=='up': return body+[E(70,50,5,4,'#c86a38',flat=1),E(40,70,4,3,'#c86a38',flat=1),E(56,34,8,5,'#f09a60')]
    sx=1 if d=='right' else -1; X=lambda x:56+(x-56)*sx
    return body+eye(X(62),54)+brow(X(62),54,-sx)+[E(X(46),58,3,4,'#c86a38',flat=1),C(X(80),66,X(98),66,10,9,'#f09a60'),E(X(104),66,5,6,'#3a1410',flat=1)]
I={'bat1':bat(1),'batMid':bat(0),'bat2':bat(-1),'down':spuck('down'),'up':spuck('up'),'left':spuck('left'),'right':spuck('right')}
out={}; S=Image.new('RGB',(len(I)*130,134),(70,70,80))
for i,(k,pr) in enumerate(I.items()):
    eng.setres(32,1,0); o,gl=render(pr,shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/g3_{k}.png'); out[k]=base64.b64encode(open(f'items/g3_{k}.png','rb').read()).decode(); b=im.resize((128,128),Image.NEAREST); S.paste(b,(i*130+1,3),b)
json.dump(out,open('items/gegner3.json','w')); S.save('/tmp/neu3.png')
