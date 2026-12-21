# Edo 21.12. 23:46: Steine in der Kammer der Lasten als richtige Pixelbilder (vorher Klötzchen): Haufen aus 1 bis 5 Feldsteinen und eine Steinplatte mit Goldpunkten
import json,base64,io
from PIL import Image
from chibi import Cv
ST=['#8a8696','#7c8a94','#94887e','#868294','#7a8088']
def stein(c,cx,cy,rx,ry,col):
    p=c.ell(cx,cy,rx,ry,col); 
    c.px([(int(cx-rx*0.45),int(cy-ry*0.55)),(int(cx-rx*0.45)+1,int(cy-ry*0.55))],'#d0ccd8'); c.px([(int(cx-rx*0.6),int(cy-ry*0.25))],'#b8b4c4')
    c.px([(int(cx+rx*0.35),int(cy+ry*0.45)),(int(cx+rx*0.1),int(cy+ry*0.6))],'#4e4a5a'); c.line(int(cx+1),int(cy-1),int(cx+rx*0.5),int(cy+1),'#5e5a6a',True)
def haufen(n):
    c=Cv(); L={1:[(16,15,6.5,5.5)],2:[(11,16,5.2,4.6),(21,15,5.6,5)],3:[(10,18,5,4.4),(21,18,5.2,4.4),(16,10,5.2,4.6)],4:[(8,19,4.4,4),(16,19,4.6,4),(24,19,4.4,4),(16,11,5,4.4)],5:[(8,19,4.4,4),(16,19,4.6,4),(24,19,4.4,4),(12,11,4.6,4.2),(21,11,4.6,4.2)]}[n]
    for i,(x,y,rx,ry) in enumerate(L): stein(c,x,y,rx,ry,ST[(i+n)%5])
    return c.img()
def platte(n):
    c=Cv(); c.ell(16,27,14,3,'#1a1420',True); p=c.rect(3,17,28,24,'#8a94a6'); c.rect(3,17,28,18,'#c4ccd8',True,p); c.rect(3,24,28,27,'#5a6272',pid=c.part())
    c.px([(5,20),(9,21),(22,20),(26,22),(14,22)],'#727c8e')
    for i in range(5): c.rect(6+i*4,25,7+i*4,26,'#ffd070' if i<n else '#3a3848',True)
    return c.img()
out={}; sh=Image.new('RGBA',(5*100+10,210),(150,190,214,255))
for n in range(1,6):
    for k,f in (('h',haufen),('p',platte)):
        im=f(n); b=io.BytesIO(); im.save(b,'PNG'); out[k+str(n)]=base64.b64encode(b.getvalue()).decode()
    z=platte(n).resize((96,96),0); sh.paste(z,((n-1)*100+5,100),z); z=haufen(n).resize((96,96),0); sh.paste(z,((n-1)*100+5,100-36),z); sh.paste(z,((n-1)*100+5,2),z)
json.dump(out,open('items/lasten.json','w')); sh.save('lasten.png')
