# Falks Grabstein neu (Edo 23.12. 07:13: «Kannst du ihn neu designen?»). Vier Entwürfe, 32x48 px, im Spiel 16x24.
from PIL import Image, ImageDraw
import json,base64,io,sys
OUT=(30,30,44)
ST=[(72,76,92),(104,108,126),(138,142,160),(172,176,192),(206,210,222)]
MO=[(52,92,52),(78,126,66),(112,158,84)]
IR=[(60,66,82),(112,122,142),(176,186,204),(226,232,242)]
SC=[(150,44,36),(206,72,50),(238,126,52),(255,170,84)]
WD=[(74,48,30),(112,74,44),(150,104,62)]
def basis(d,y=44,w=11):
    d.ellipse([16-w-1,y-3,16+w,y+3],fill=(0,0,0,70))
def gras(d,xs,y=45):
    for x,h,c in xs:
        d.line([(x,y),(x,y-h)],fill=MO[c]); 
def stein(d,x0,y0,x1,y1,rund=4):
    # stehender Stein mit runder Kuppe, Licht von links oben
    d.rounded_rectangle([x0-1,y0-1,x1+1,y1+1],rund+1,fill=OUT)
    d.rounded_rectangle([x0,y0,x1,y1],rund,fill=ST[2])
    d.rectangle([x0,y0+rund,x0+1,y1],fill=ST[3]); d.line([(x0+rund-1,y0),(x1-rund,y0)],fill=ST[4]); d.point((x0+1,y0+rund-2),fill=ST[4])
    d.rectangle([x1-2,y0+rund,x1,y1],fill=ST[1]); d.line([(x0,y1),(x1,y1)],fill=ST[0])
def schwertRitz(d,x,y,c=ST[0]):
    d.line([(x,y),(x,y+11)],fill=c); d.line([(x-3,y+3),(x+3,y+3)],fill=c); d.point((x,y-1),fill=c)
def schal(d,x,y,lang=1):
    d.rectangle([x-3,y,x+3,y+2],fill=OUT); d.rectangle([x-2,y,x+2,y+1],fill=SC[1]); d.point((x-2,y),fill=SC[3]); d.point((x,y+1),fill=SC[2])
    if lang:
        d.polygon([(x+2,y+1),(x+7,y+3),(x+8,y+8),(x+5,y+7),(x+3,y+4)],fill=OUT)
        d.polygon([(x+3,y+2),(x+6,y+4),(x+7,y+7),(x+5,y+6),(x+4,y+4)],fill=SC[1]); d.point((x+6,y+5),fill=SC[2]); d.point((x+5,y+4),fill=SC[3]); d.point((x+7,y+7),fill=SC[0])
def A():
    # Stein mit geritztem Schwert, Helm obenauf, Moos
    im=Image.new('RGBA',(32,48)); d=ImageDraw.Draw(im); basis(d)
    stein(d,8,18,23,44,5); schwertRitz(d,16,24)
    for x,y in ((10,30),(11,36),(21,27),(20,40)): d.point((x,y),fill=ST[1])
    d.rectangle([9,41,13,44],fill=MO[0]); d.point((10,40),fill=MO[1]); d.point((12,41),fill=MO[2]); d.rectangle([19,42,22,44],fill=MO[0]); d.point((20,41),fill=MO[1])
    # Helm
    d.ellipse([9,8,22,20],fill=OUT); d.ellipse([10,9,21,19],fill=IR[1]); d.rectangle([9,16,22,19],fill=OUT); d.rectangle([10,17,21,18],fill=IR[0]); d.rectangle([12,11,13,14],fill=IR[3]); d.point((14,10),fill=IR[3]); d.rectangle([15,13,16,18],fill=IR[2]); d.rectangle([18,12,20,16],fill=IR[0])
    gras(d,[(5,3,1),(6,2,2),(26,3,1),(27,2,0)]); return im
def B():
    # Schwert im Boden, Schal am Griff, kleine Steinplatte davor
    im=Image.new('RGBA',(32,48)); d=ImageDraw.Draw(im); basis(d,44,10)
    # Klinge
    d.rectangle([14,14,18,40],fill=OUT); d.rectangle([15,15,17,39],fill=IR[2]); d.line([(15,15),(15,39)],fill=IR[3]); d.line([(17,15),(17,39)],fill=IR[1]); d.point((16,22),fill=IR[1]); d.point((16,31),fill=IR[1])
    # Parierstange und Griff
    d.rectangle([9,11,23,15],fill=OUT); d.rectangle([10,12,22,14],fill=(196,156,70)); d.line([(10,12),(22,12)],fill=(246,214,120)); d.rectangle([20,13,22,14],fill=(140,100,40))
    d.rectangle([14,3,18,11],fill=OUT); d.rectangle([15,5,17,11],fill=WD[1]); d.point((15,6),fill=WD[2]); d.point((15,9),fill=WD[2]); d.rectangle([14,2,18,5],fill=OUT); d.rectangle([15,3,17,4],fill=(196,156,70)); d.point((15,3),fill=(246,214,120))
    schal(d,16,16)
    # Platte
    d.rounded_rectangle([5,36,26,45],2,fill=OUT); d.rounded_rectangle([6,37,25,44],2,fill=ST[2]); d.line([(7,37),(24,37)],fill=ST[4]); d.line([(6,44),(25,44)],fill=ST[0]); d.rectangle([23,38,25,43],fill=ST[1])
    for x in (9,12,15,18): d.line([(x,40),(x+1,40)],fill=ST[0])
    d.line([(10,42),(20,42)],fill=ST[1]); d.rectangle([14,36,18,38],fill=ST[0])
    gras(d,[(3,3,1),(4,2,2),(28,3,1),(27,2,0)]); return im
def C():
    # Steinhaufen mit angelehntem Schild
    im=Image.new('RGBA',(32,48)); d=ImageDraw.Draw(im); basis(d,44,12)
    def br(x0,y0,x1,y1,c=2):
        d.rounded_rectangle([x0-1,y0-1,x1+1,y1+1],3,fill=OUT); d.rounded_rectangle([x0,y0,x1,y1],2,fill=ST[c]); d.line([(x0+1,y0),(x1-1,y0)],fill=ST[min(4,c+2)]); d.line([(x0+1,y1),(x1-1,y1)],fill=ST[max(0,c-2)]); d.rectangle([x1-1,y0+1,x1,y1-1],fill=ST[max(0,c-1)])
    br(4,36,14,44,2); br(15,37,27,44,1); br(8,28,19,36,2); br(19,30,25,37,2); br(11,21,20,28,3); br(13,15,18,21,2)
    d.point((9,40),fill=MO[1]); d.rectangle([5,42,8,44],fill=MO[0]); d.point((6,41),fill=MO[2])
    # Schild
    d.polygon([(17,24),(29,24),(29,36),(23,43),(17,36)],fill=OUT); d.polygon([(18,25),(28,25),(28,35),(23,41),(18,35)],fill=WD[1]); d.line([(18,25),(28,25)],fill=WD[2]); d.polygon([(25,26),(28,26),(28,35),(25,39)],fill=WD[0])
    d.line([(23,26),(23,40)],fill=IR[2]); d.line([(19,30),(27,30)],fill=IR[2]); d.rectangle([22,29,24,31],fill=IR[3]); d.point((23,30),fill=IR[1])
    d.rectangle([12,13,19,15],fill=OUT); d.rectangle([13,13,18,14],fill=SC[1]); d.point((13,13),fill=SC[3]); d.polygon([(12,15),(9,19),(11,21),(13,17)],fill=OUT); d.line([(12,15),(11,19)],fill=SC[1]); d.point((10,19),fill=SC[2])
    gras(d,[(2,3,1),(3,2,2),(29,2,0)]); return im
def Dv():
    # Hohe Stele mit Ordenszeichen (Flamme im Kreis), Kerze und Blumen
    im=Image.new('RGBA',(32,48)); d=ImageDraw.Draw(im); basis(d,44,12)
    d.rounded_rectangle([6,38,25,46],2,fill=OUT); d.rounded_rectangle([7,39,24,45],1,fill=ST[1]); d.line([(8,39),(23,39)],fill=ST[3]); d.rectangle([21,40,24,45],fill=ST[0])
    d.polygon([(9,39),(9,12),(12,6),(16,4),(20,6),(23,12),(23,39)],fill=OUT)
    d.polygon([(10,39),(10,12),(13,7),(16,5),(19,7),(22,12),(22,39)],fill=ST[2]); d.line([(10,13),(10,38)],fill=ST[3]); d.line([(11,10),(13,7)],fill=ST[4]); d.polygon([(20,10),(22,13),(22,39),(20,39)],fill=ST[1])
    d.ellipse([12,10,20,18],outline=ST[0]); d.polygon([(16,12),(18,15),(16,17),(14,15)],fill=SC[2]); d.point((16,13),fill=SC[3]); d.point((16,16),fill=SC[1])
    schwertRitz(d,16,22)
    for y in (36,): d.line([(12,y),(20,y)],fill=ST[0])
    # Kerze
    d.rectangle([3,38,6,45],fill=OUT); d.rectangle([4,39,5,44],fill=(236,228,204)); d.point((4,40),fill=(255,255,255)); d.rectangle([4,35,5,38],fill=(255,170,60)); d.point((4,36),fill=(255,236,150)); d.point((5,34),fill=(255,120,40))
    # Blumen
    for x,y,c in ((26,42,(236,236,246)),(28,40,(255,214,110)),(27,44,(236,236,246))):
        d.line([(x,y+1),(x,y+3)],fill=MO[0]); d.rectangle([x-1,y-1,x+1,y+1],fill=c); d.point((x,y),fill=(255,170,60))
    gras(d,[(2,2,1),(30,3,1)]); return im
V={'A':A,'B':B,'C':C,'D':Dv}
if __name__=='__main__':
    names={'A':'A  Stein mit Helm','B':'B  Schwert mit Schal','C':'C  Steinhaufen, Schild','D':'D  Stele, Kerze'}
    S=Image.new('RGB',(4*200+20,330),(86,122,70)); dd=ImageDraw.Draw(S)
    import random; random.seed(3)
    for i in range(900):
        x,y=random.randrange(S.size[0]),random.randrange(S.size[1]); dd.rectangle([x,y,x+5,y+2],fill=random.choice([(78,112,64),(96,134,76),(90,126,72)]))
    alt=Image.open('/tmp/falk_alt.png')
    for i,k in enumerate('ABCD'):
        im=V[k](); im.save('items/falkgrab_%s.png'%k); b=im.resize((32*5,48*5),Image.NEAREST); S.paste(b,(20+i*200,20),b); dd.rectangle([20+i*200,270,20+i*200+170,296],fill=(20,24,30)); dd.text((26+i*200,277),names[k],fill=(255,236,200))
    S.save('/tmp/falkgrab.png')
