# Aldrics Stab am Ende (Edo 23.12. 13:23, Weg 1): derselbe Stab wie in seiner Hand, brauner Schaft, grüner Kristall in Goldfassung.
# 16x44 px wie das bisherige Bild STAB (im Spiel 8x22); schreibt src/23zt-stab.js.
from PIL import Image, ImageDraw
import base64,io
O=(26,22,34)
im=Image.new('RGBA',(16,44)); d=ImageDraw.Draw(im)
# Edo 13:26 «findest du die sehen gleich aus?» – nein. Jetzt Pixel für Pixel der Stab aus Aldrics Hand, nur grösser:
# eiförmiger Kristall (oben links weiss, unten rechts grün), Goldrand rechts am Kristall, kleiner Goldkelch darunter,
# schlanker Schaft (hell/dunkel) mit denselben leichten Versätzen und den hellen Astpunkten.
d=ImageDraw.Draw(im)
HELL=(176,126,74); DUNK=(112,72,40); MITT=(140,94,54); GELB=(226,180,84); GOLDD=(170,120,44); GOLDH=(255,236,160)
def mitte(y):   # Versätze wie bei der Figur: gerade, kurz nach links, gerade, kurz nach links, gerade
    return 5 if (20<=y<=23 or 33<=y<=36) else 6
for y in range(13,44):
    c=mitte(y); d.rectangle([c-2,y,c+2,y],fill=O)
for y in range(13,43):
    c=mitte(y); d.point((c-1,y),fill=HELL); d.point((c,y),fill=MITT); d.point((c+1,y),fill=DUNK)
for y in (19,24,26,29,37): d.point((mitte(y)-1,y),fill=GELB)          # helle Astpunkte
for y in (16,31,40): d.point((mitte(y),y),fill=DUNK)
d.rectangle([3,42,9,43],fill=O); d.rectangle([4,42,8,42],fill=MITT); d.point((4,42),fill=HELL)
# Goldkelch
d.rectangle([2,10,10,13],fill=O); d.rectangle([3,11,9,12],fill=GELB); d.point((3,11),fill=GOLDH); d.point((9,11),fill=GOLDH); d.rectangle([5,11,7,12],fill=GOLDD); d.line([(4,12),(8,12)],fill=GOLDD); d.point((6,11),fill=GELB)
# Kristall: Ei, Licht von links oben
px=im.load()
for y in range(0,11):
    for x in range(0,13):
        dx=(x+0.5-6.0)/5.2; dy=(y+0.5-5.6)/5.9
        if dx*dx+dy*dy<=1.0: px[x,y]=O+(255,)
for y in range(0,11):
    for x in range(0,13):
        dx=(x+0.5-6.0)/4.2; dy=(y+0.5-5.6)/4.9; r=dx*dx+dy*dy
        if r<=1.0:
            l=-dx*0.75-dy*0.65          # hell oben links
            c=(255,255,255) if l>0.28 else (214,250,222) if l>0.0 else (140,226,160) if l>-0.4 else (82,186,110) if l>-0.75 else (50,140,80)
            px[x,y]=c+(255,)
# Goldrand rechts am Kristall, wie bei der Figur
for y in range(3,10):
    x=10 if 4<=y<=7 else 9
    if px[x,y][3] and px[x,y][:3]!=O: px[x,y]=GELB+(255,)
px[10,5]=GOLDH+(255,); px[9,9]=GOLDD+(255,)
im.save('items/aldricstab.png'); b=io.BytesIO(); im.save(b,'PNG')
JS='''/* ---------------- Edo 23.12. 13:23: Aldrics Stab am Ende ist derselbe wie in seiner Hand ----------------
   Vorher hatte der zurückgelassene Stab einen goldenen Krummkopf, Aldric trägt aber einen Stab mit grünem Kristall in Goldfassung.
   Hier wird das Bild STAB (23a-ende.js) ersetzt; das Leuchten ist dort grün-golden. Erzeugt von vorschlaege/aldricstab.py. */
(()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(STAB,c);};im.src='data:image/png;base64,%s';})();
'''%base64.b64encode(b.getvalue()).decode()
open('/home/claude/ashfold-src/src/23zt-stab.js','w',encoding='utf8').write(JS); print('ok')
