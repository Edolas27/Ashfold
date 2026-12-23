# Aldrics Stab am Ende (Edo 23.12. 13:23, Weg 1): derselbe Stab wie in seiner Hand, brauner Schaft, grüner Kristall in Goldfassung.
# 16x44 px wie das bisherige Bild STAB (im Spiel 8x22); schreibt src/23zt-stab.js.
from PIL import Image, ImageDraw
import base64,io
O=(26,22,34)
im=Image.new('RGBA',(16,44)); d=ImageDraw.Draw(im)
# Schaft
d.rectangle([3,12,8,43],fill=O); d.rectangle([4,12,7,42],fill=(134,90,50)); d.line([(4,12),(4,42)],fill=(176,126,74)); d.line([(7,13),(7,42)],fill=(96,62,34))
for y in (18,26,34): d.line([(4,y),(7,y)],fill=(96,62,34)); d.point((4,y+1),fill=(200,150,96))
# Goldfassung
d.rectangle([1,9,10,13],fill=O); d.rectangle([2,10,9,12],fill=(214,168,72)); d.line([(2,10),(9,10)],fill=(255,232,150)); d.rectangle([8,11,9,12],fill=(150,110,40))
d.point((1,8),fill=O); d.point((10,8),fill=O); d.point((2,9),fill=(214,168,72)); d.point((9,9),fill=(214,168,72))
# Kristall
d.polygon([(5,-1),(6,-1),(11,4),(10,9),(1,9),(0,4)],fill=O)
d.polygon([(5,1),(6,1),(9,4),(8,8),(3,8),(2,4)],fill=(96,200,120)); d.polygon([(5,1),(6,3),(5,8),(3,8),(2,4)],fill=(150,232,166)); d.polygon([(7,3),(9,4),(8,8),(6,8)],fill=(56,150,86))
d.rectangle([4,2,5,4],fill=(230,255,236)); d.point((5,1),fill=(255,255,255))
im.save('items/aldricstab.png'); b=io.BytesIO(); im.save(b,'PNG')
JS='''/* ---------------- Edo 23.12. 13:23: Aldrics Stab am Ende ist derselbe wie in seiner Hand ----------------
   Vorher hatte der zurückgelassene Stab einen goldenen Krummkopf, Aldric trägt aber einen Stab mit grünem Kristall in Goldfassung.
   Hier wird das Bild STAB (23a-ende.js) ersetzt; das Leuchten ist dort grün-golden. Erzeugt von vorschlaege/aldricstab.py. */
(()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(STAB,c);};im.src='data:image/png;base64,%s';})();
'''%base64.b64encode(b.getvalue()).decode()
open('/home/claude/ashfold-src/src/23zt-stab.js','w',encoding='utf8').write(JS); print('ok')
