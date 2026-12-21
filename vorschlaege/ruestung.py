# Edo 21.12. 22:45: eigenes Zeichen für die Rüstung (vorher: Schild mit «R2»). Drei Stufen: Kettenhemd, Schuppenpanzer, Aschepanzer
import json,base64,io
from PIL import Image
from chibi import Cv
def hemd(stufe):
    c=Cv()
    F,L,D,T={1:('#8e96a6','#d4dae2','#565e6c','#e0b040'),2:('#5a8a7a','#9ad0b8','#2e5a4e','#e0b040'),3:('#4a3a44','#8a7482','#261c24','#e0582a')}[stufe]
    p=c.ell(16,7,6,3,F); c.rect(8,7,24,27,F,pid=p)                     # Rumpf
    c.rect(3,8,7,15,F,pid=p); c.rect(25,8,29,15,F,pid=p)               # Ärmel
    c.ell(16,6,3.4,2.6,'#1a1420',True)                                  # Halsausschnitt
    for y in range(9,27,3):                                             # Ringe oder Schuppen
        for x in range(9+(y//3)%2*2,24,4): c.px([(x,y),(x+1,y)],L); c.px([(x,y+1),(x+1,y+1)],D)
    c.rect(8,19,24,20,T,True); c.px([(15,19),(16,19),(15,20),(16,20)],'#fff2c0')   # Gürtel mit Schnalle
    c.rect(3,15,7,15,D,True); c.rect(25,15,29,15,D,True); c.rect(8,27,24,27,D,True)
    if stufe==3:
        for x,y in ((12,12),(20,13),(15,23),(21,24)): c.px([(x,y)],T)   # Glut in den Fugen
    return c.img()
out={}; o=Image.new('RGBA',(3*170,170),(40,36,52,255))
for s in (1,2,3):
    im=hemd(s); b=io.BytesIO(); im.save(b,'PNG'); out['r%d'%s]=base64.b64encode(b.getvalue()).decode(); z=im.resize((160,160),0); o.paste(z,((s-1)*170+5,5),z)
json.dump(out,open('items/ruestung.json','w')); o.save('ruestung.png')
