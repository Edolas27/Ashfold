# Gebetslampen im Klosterhof (Edo 22.12. 21:35: «die lampen beim kloster müssen besser aussehen»). 16x28 im Spiel (32x56 px), an und aus.
from PIL import Image, ImageDraw
import json,base64,io
OUT=(26,28,44)
ST=[(70,78,98),(98,108,130),(132,142,164),(170,180,198),(206,214,228)]
RO=[(96,30,30),(138,44,38),(176,62,48),(206,92,66)]
SN=[(190,206,226),(226,236,246),(255,255,255)]
GO=[(150,104,34),(214,168,72),(255,226,140)]
def lampe(an):
    im=Image.new('RGBA',(32,56)); d=ImageDraw.Draw(im)
    d.ellipse([4,49,27,55],fill=(0,0,0,60))
    # Sockel in zwei Stufen
    d.rectangle([7,47,24,52],fill=OUT); d.rectangle([8,48,23,51],fill=ST[1]); d.rectangle([8,48,23,48],fill=ST[3]); d.rectangle([20,49,23,51],fill=ST[0])
    d.rectangle([10,43,21,48],fill=OUT); d.rectangle([11,44,20,47],fill=ST[2]); d.rectangle([11,44,20,44],fill=ST[4]); d.rectangle([18,45,20,47],fill=ST[1])
    # Säule, leicht tailliert
    d.rectangle([12,27,19,44],fill=OUT); d.rectangle([13,28,18,43],fill=ST[2]); d.rectangle([13,28,14,43],fill=ST[3]); d.rectangle([17,28,18,43],fill=ST[0]); d.point((13,30),fill=ST[4]); d.point((13,36),fill=ST[4])
    for y in (33,39): d.line([(13,y),(18,y)],fill=ST[1])
    # Tragplatte
    d.rectangle([8,24,23,28],fill=OUT); d.rectangle([9,25,22,27],fill=ST[3]); d.rectangle([9,25,22,25],fill=ST[4]); d.rectangle([19,26,22,27],fill=ST[1])
    # Lichthaus mit vier Pfosten und Fenster
    d.rectangle([9,13,22,25],fill=OUT); d.rectangle([10,14,21,24],fill=(74,48,30)); d.rectangle([10,14,11,24],fill=(112,74,44)); d.rectangle([20,14,21,24],fill=(52,34,22))
    if an:
        d.rectangle([12,15,19,23],fill=(255,196,84)); d.rectangle([13,16,18,22],fill=(255,226,140)); d.rectangle([14,18,17,22],fill=(255,246,206)); d.rectangle([15,17,16,19],fill=(255,150,60)); d.point((15,16),fill=(255,150,60))
    else:
        d.rectangle([12,15,19,23],fill=(34,40,62)); d.rectangle([12,15,19,16],fill=(48,56,84)); d.rectangle([15,20,16,22],fill=(200,196,180)); d.point((15,19),fill=(60,50,44))
    d.line([(15,14),(15,24)],fill=(74,48,30)); d.line([(16,14),(16,24)],fill=(52,34,22)); d.line([(12,19),(19,19)],fill=(74,48,30))
    # geschwungenes Dach mit hochgezogenen Ecken
    d.polygon([(3,13),(5,10),(10,7),(21,7),(26,10),(28,13),(28,15),(3,15)],fill=OUT)
    d.polygon([(5,13),(7,11),(11,9),(20,9),(24,11),(26,13)],fill=RO[1]); d.line([(11,9),(20,9)],fill=RO[3]); d.line([(7,11),(24,11)],fill=RO[2]); d.line([(5,13),(26,13)],fill=RO[0])
    for x in (9,13,18,22): d.point((x,12),fill=RO[0])
    d.point((3,12),fill=OUT); d.point((28,12),fill=OUT); d.point((4,12),fill=RO[2]); d.point((27,12),fill=RO[2]); d.point((3,11),fill=OUT); d.point((28,11),fill=OUT)
    # Schneehaube und Goldknauf
    d.polygon([(9,8),(12,5),(19,5),(22,8),(22,9),(9,9)],fill=OUT); d.polygon([(10,8),(12,6),(19,6),(21,8)],fill=SN[1]); d.line([(12,6),(18,6)],fill=SN[2]); d.line([(18,8),(21,8)],fill=SN[0])
    d.rectangle([14,1,17,5],fill=OUT); d.rectangle([15,2,16,5],fill=GO[1]); d.point((15,2),fill=GO[2]); d.point((16,4),fill=GO[0])
    # Schnee am Sockel
    d.rectangle([6,51,10,53],fill=OUT); d.rectangle([7,51,9,52],fill=SN[1]); d.rectangle([21,51,26,53],fill=OUT); d.rectangle([22,51,25,52],fill=SN[1]); d.point((23,51),fill=SN[2])
    return im
if __name__=='__main__':
    D={}
    for n,an in (('aus',0),('an',1)):
        im=lampe(an); im.save('orden/klosterlampe_%s.png'%n); b=io.BytesIO(); im.save(b,'PNG'); D[n]=base64.b64encode(b.getvalue()).decode()
    json.dump(D,open('items/klosterlampe.json','w'))
    S=Image.new('RGB',(2*200+20,340),(206,214,232))
    for i,n in enumerate(('aus','an')):
        a=Image.open('orden/klosterlampe_%s.png'%n).resize((192,336),Image.NEAREST); S.paste(a,(10+i*200,2),a)
    S.save('/tmp/lampe.png')
    # Montage in den Hof
    H=Image.open('/home/claude/test/kl2.png').convert('RGBA'); s=1200/256
    for (lx,ly),n in zip(((40,88),(216,88),(200,138),(56,138)),('an','aus','an','aus')):
        a=Image.open('orden/klosterlampe_%s.png'%n).resize((int(16*s),int(28*s)),Image.NEAREST)
        x=int((lx-8)*s); y=int((ly+2-28)*s)
        # alte Lampe mit Schnee übermalen
        bg=Image.new('RGBA',(int(16*s),int(26*s)),(214,221,236,255)); H.paste(bg,(int((lx-8)*s),int((ly-21)*s)))
        H.paste(a,(x,y),a)
    H.convert('RGB').resize((800,600)).save('/tmp/hof.png')
