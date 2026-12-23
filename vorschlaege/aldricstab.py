# Aldrics Stab am Ende (Edo 23.12. 13:23, Weg 1): derselbe Stab wie in seiner Hand, brauner Schaft, grüner Kristall in Goldfassung.
# 16x44 px wie das bisherige Bild STAB (im Spiel 8x22); schreibt src/23zt-stab.js.
from PIL import Image, ImageDraw
import base64,io
O=(26,22,34)
im=Image.new('RGBA',(16,44)); d=ImageDraw.Draw(im)
# Edo 13:25: «der Stab in Aldrics Hand ist gewellt und nicht gerade, ausserdem muss man den grossen besser schattieren»
import math
HO=[(84,52,28),(112,72,40),(140,94,54),(172,124,76),(206,160,104)]
def mitte(y): return 5.6+1.5*math.sin((y-12)/31.0*2*math.pi*1.2)
px=im.load()
# Umriss, dann Schaft mit vier Tönen von links (Licht) nach rechts (Schatten)
for y in range(12,44):
    c=mitte(y)
    for x in range(16):
        if abs(x+0.5-c)<=3.0: px[x,y]=O+(255,)
for y in range(12,43):
    c=mitte(y)
    for x in range(16):
        r=(x+0.5-c)/2.0
        if abs(r)<=1.0:
            v=3 if r<-0.45 else 2 if r<0.1 else 1 if r<0.6 else 0
            if (y-15)%9==0: v=max(0,v-1)                      # Astringe
            if (y-15)%9==1 and r<0: v=min(4,v+1)
            px[x,y]=HO[v]+(255,)
    if y%7==3: px[int(c-1.6),y]=HO[4]+(255,)                # Glanzpunkte
d=ImageDraw.Draw(im)
d.rectangle([3,42,9,43],fill=O); d.rectangle([4,41,8,42],fill=HO[1]); d.point((4,41),fill=HO[3])
# Goldfassung mit Krallen
G=[(120,84,28),(170,126,46),(214,168,72),(246,212,112),(255,240,170)]
d.rectangle([1,9,11,14],fill=O); d.rectangle([2,10,10,13],fill=G[2]); d.line([(2,10),(10,10)],fill=G[4]); d.line([(2,11),(6,11)],fill=G[3]); d.rectangle([8,11,10,13],fill=G[1]); d.line([(2,13),(10,13)],fill=G[0])
for x in (1,10): d.rectangle([x,6,x+1,9],fill=O)
d.point((2,8),fill=G[3]); d.point((2,9),fill=G[2]); d.point((10,8),fill=G[1]); d.point((10,9),fill=G[1])
# Kristall mit Facetten
K=[(30,104,62),(52,150,86),(96,200,120),(150,232,166),(214,252,222)]
d.polygon([(5,-1),(7,-1),(11,4),(10,10),(2,10),(1,4)],fill=O)
d.polygon([(6,1),(9,4),(9,9),(3,9),(2,4)],fill=K[2])
d.polygon([(6,1),(6,9),(3,9),(2,4)],fill=K[3]); d.polygon([(6,1),(4,4),(2,4)],fill=K[4]); d.polygon([(6,1),(9,4),(7,4)],fill=K[2]); d.polygon([(7,4),(9,4),(9,9),(7,9)],fill=K[1]); d.line([(8,7),(9,9)],fill=K[0])
d.line([(2,4),(9,4)],fill=K[1]); d.rectangle([3,5,4,7],fill=K[4]); d.point((5,2),fill=(255,255,255)); d.point((4,5),fill=(255,255,255))
im.save('items/aldricstab.png'); b=io.BytesIO(); im.save(b,'PNG')
JS='''/* ---------------- Edo 23.12. 13:23: Aldrics Stab am Ende ist derselbe wie in seiner Hand ----------------
   Vorher hatte der zurückgelassene Stab einen goldenen Krummkopf, Aldric trägt aber einen Stab mit grünem Kristall in Goldfassung.
   Hier wird das Bild STAB (23a-ende.js) ersetzt; das Leuchten ist dort grün-golden. Erzeugt von vorschlaege/aldricstab.py. */
(()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(STAB,c);};im.src='data:image/png;base64,%s';})();
'''%base64.b64encode(b.getvalue()).decode()
open('/home/claude/ashfold-src/src/23zt-stab.js','w',encoding='utf8').write(JS); print('ok')
