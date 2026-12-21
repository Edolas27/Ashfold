# Edo 21.12. 22:45: Enterhaken neu (Wurfanker mit drei Krallen, Holzgriff, Kettenring)
import json,base64,io,math
from PIL import Image
from chibi import Cv
from makeover import dick
I='#8e96a6'; L='#d4dae2'; D='#565e6c'; W='#8a5a34'; WL='#b07a48'; WD='#5a361c'; G='#e0b040'
def bogen(c,pts,col,w=2,pid=None):
    pid=pid or c.part()
    for a,b in zip(pts,pts[1:]): dick(c,a[0],a[1],b[0],b[1],col,False,w,pid)
    return pid
def haken():
    c=Cv()
    # Kettenring und zwei Glieder am Griffende
    c.ell(4,27,2.6,2.6,I); c.ell(4,27,1.1,1.1,'#1a1420',True)
    # Holzgriff mit Lederbändern
    g=c.part()
    for k in range(7):
        x,y=6+k,25-k
        c.px([(x,y),(x+1,y),(x,y-1),(x+1,y+1)],W,False,g)
    c.px([(7,23),(9,21),(11,19)],WL); c.px([(8,25),(10,23),(12,21)],WD)
    c.px([(8,23),(9,24)],G); c.px([(11,20),(12,21)],G)
    # Eisenschaft
    s=c.part()
    for k in range(9):
        x,y=13+k,18-k
        c.px([(x,y),(x+1,y),(x,y-1)],I,False,s)
    c.px([(14,16),(16,14),(18,12),(20,10)],L)
    # Nabe
    c.ell(22,9,2.6,2.6,I); c.px([(21,8),(22,7)],L)
    # Mittelspitze
    m=c.part(); c.px([(24,7),(25,6),(26,5),(27,4),(24,6),(25,5),(26,4),(25,7),(26,6)],I,False,m); c.px([(28,3)],L)
    # linke Kralle: nach oben, dann zurück zum Griff gebogen
    bogen(c,[(21,7),(20,4),(17,2),(13,3),(11,6)],I)
    c.px([(10,7),(10,8),(11,8),(10,9),(9,10)],I); c.px([(18,2),(15,2),(13,3)],L); c.px([(9,11)],L)
    # rechte Kralle: nach rechts, dann zurück gebogen
    bogen(c,[(24,10),(27,11),(29,14),(28,18),(25,20)],I)
    c.px([(24,21),(23,21),(24,20),(22,22),(21,22)],I); c.px([(28,13),(29,15)],L); c.px([(20,23)],L)
    return c.img()
im=haken()
b=io.BytesIO(); im.save(b,'PNG'); json.dump({'hook':base64.b64encode(b.getvalue()).decode()},open('items/haken.json','w'))
o=Image.new('RGBA',(32*10+32+40,320),(40,36,52,255)); o.paste(im.resize((320,320),0),(0,0),im.resize((320,320),0)); o.paste(im,(330,10),im); h=im.resize((16,16),Image.BOX); o.paste(h,(338,60),h); o.save('haken.png')
