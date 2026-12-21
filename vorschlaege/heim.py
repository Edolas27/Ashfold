# Edo 21.12. 23:09: Kaels Haus nach dem Ende: Zweig von Aldrics Stab im Topf, Korb der Dorfleute, Aldrics Brief
import json,base64,io
from PIL import Image
from chibi import Cv
from makeover import tri
def zweig():
    c=Cv(); T='#b8643a'; TL='#d88a58'; TD='#7a3e22'
    c.ell(16,29,8,2,'#2a1c14',True)
    p=c.rect(10,20,22,22,T); tri(c,(10,22),(22,22),(16,34),T,pid=p); c.rect(11,22,21,28,T,pid=p); c.rect(12,28,20,29,TD,True); c.px([(11,21),(12,21),(12,23),(12,24)],TL); c.rect(11,19,21,19,'#3a2a1c',True)
    c.line(16,19,16,8,'#7a5230',True); c.line(17,19,17,10,'#5a3a20',True); c.line(16,12,11,7,'#7a5230',True); c.line(17,14,22,9,'#7a5230',True); c.px([(16,7),(15,6)],'#e0b040')
    for x,y in ((10,6),(9,7),(11,5),(23,8),(22,7),(24,9),(14,10),(19,11),(13,4),(20,5),(17,4)): c.px([(x,y),(x+1,y)],'#4a9a48')
    for x,y in ((9,5),(24,7),(18,3),(12,3)): c.px([(x,y)],'#8ad46a')
    for x,y in ((11,4),(21,6),(16,3)): c.px([(x,y)],'#fff2c0'); 
    c.px([(22,5),(14,5)],'#ffd0e0')
    return c.img()
def korb():
    c=Cv(); K='#c89a5a'; KD='#8a6230'; KL='#e8c488'
    c.ell(16,28,10,2,'#2a1c14',True)
    p=c.rect(7,18,25,27,K); c.rect(8,27,24,28,KD,True)
    for y in (20,23,26): c.rect(7,y,25,y,KD,True)
    for x in range(8,25,4): c.px([(x,19),(x,21),(x,22),(x,24),(x,25)],KL)
    c.ell(12,16,4,3,'#c88a4a'); c.px([(10,15),(11,14)],'#e8b878'); c.px([(11,16),(13,16)],'#8a5a2a')          # Brot
    c.ell(19,16,2.6,2.6,'#c8453a'); c.px([(18,15)],'#ff8a7a'); c.px([(19,13)],'#3a7a3a')                         # Apfel
    c.ell(23,17,2.2,2.2,'#d8a83a'); c.px([(22,16)],'#ffe08a')
    c.line(7,18,10,9,KD,True); c.line(25,18,22,9,KD,True); c.line(10,9,22,9,KD,True); c.line(11,8,21,8,K,True)   # Henkel
    c.rect(14,20,19,24,'#f0e6d0'); c.px([(15,22),(16,22),(17,22),(18,22)],'#8a7a6a')                              # Zettel
    return c.img()
def brief():
    c=Cv(); c.rect(9,12,22,21,'#f0e6d0'); c.px([(9,12),(22,21)],'#d8c8a8')
    for y in (14,16,18): c.line(11,y,20-(y==18)*4,y,'#8a7a6a',True)
    c.ell(19,19,1.6,1.6,'#c8453a',True)
    return c.img()
out={}; sh=Image.new('RGBA',(400,130),(150,110,70,255))
for i,(k,f) in enumerate((('zweig',zweig),('korb',korb),('brief',brief))):
    im=f(); b=io.BytesIO(); im.save(b,'PNG'); out[k]=base64.b64encode(b.getvalue()).decode(); z=im.resize((128,128),0); sh.paste(z,(i*132,0),z)
json.dump(out,open('items/heim.json','w')); sh.save('heim.png')
