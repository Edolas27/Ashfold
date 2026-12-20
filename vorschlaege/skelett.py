import json,base64,numpy as np
from PIL import Image
import chibi
from chibi import Cv
BO='#e8e0cc'; BH='#fff8e8'; BD='#b0a48a'; DK='#1a1020'; RO='#8a5236'; EI='#8e94a0'; HO='#6a4424'; TU='#8a2a2a'
def skel(f):
    c=Cv(); s=1 if f else 0
    # Beine (hinten), wechseln den Schritt
    c.line(14,25,13-s,29,BO,False); c.line(18,25,19+s,29,BO,False); c.rect(11-s,30,14-s,30,BD); c.rect(18+s,30,21+s,30,BD)
    # Becken, Wirbelsäule, Rippen
    c.ell(16,25,4.2,1.9,BO); c.rect(15,17,16,24,BD)
    for y in (18,20,22):
        w=5 if y<22 else 4; c.line(16-w,y,16+w,y,BO,False); c.px([(16-w,y+1),(16+w,y+1)],BD)
    c.rect(10,16,22,17,BO)                       # Schlüsselbein
    c.px([(13,24),(14,25),(18,24),(19,25),(16,26)],TU)   # Stofffetzen
    # Schildarm (links im Bild) mit rundem Holzschild
    c.line(10,17,7,21,BO,False); p=c.ell(6.5,22,4.4,4.6,HO); c.ell(6.5,22,1.6,1.6,EI); c.px([(3,20),(4,25),(9,19),(10,24)],RO)
    # Schwertarm (rechts im Bild) mit rostiger Klinge
    c.line(22,17,25,21+s,BO,False); c.rect(24,21+s,26,22+s,BO)
    # die Klinge zeichnet das Spiel selbst (Ausholen, Stoss)
    # Schädel
    c.ell(16,9,6.6,6.2,BO); c.rect(12,13,20,16,BO); c.px([(11,5),(12,4),(13,3)],BH)
    c.ell(13,9,2.0,2.2,DK,True); c.ell(19,9,2.0,2.2,DK,True); c.px([(13,9),(19,9)],'#ff5a3a'); c.px([(13,10),(19,10)],'#a02a1a')
    c.px([(16,11),(16,12),(15,12)],DK); c.px([(12,15),(14,15),(16,15),(18,15),(20,15)],DK); c.rect(12,14,20,14,BH,True)
    c.px([(18,4),(19,5),(19,6),(20,7)],BD)        # Sprung im Schädel
    # verbeulter Eisenreif
    c.rect(10,5,22,6,EI); c.px([(10,4),(13,4),(16,3),(16,4),(19,4),(22,4)],EI); c.px([(11,6),(17,5),(21,6)],RO)
    return c.img()
D={}; S=Image.new('RGB',(2*340,340),(74,58,46))
for f in (0,1):
    im=skel(f); im.save(f'items/skel_{f}.png'); D[str(f)]=base64.b64encode(open(f'items/skel_{f}.png','rb').read()).decode(); z=im.resize((320,320),Image.NEAREST); S.paste(z,(f*340+10,10),z)
json.dump(D,open('items/skel.json','w')); S.save('/home/claude/test/z.png'); print(im.size)
