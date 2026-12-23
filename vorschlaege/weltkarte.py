# Miras grosse Weltkarte auf dem Kartentisch (Edo 23.12. 10:33). Gezeichnet aus den echten Bildschirmen der Oberwelt (test/over.json).
# Ergebnis: items/weltkarte.png, 384x192 px (im Spiel 192x96 = 12x6 Felder), dazu items/weltkarte.json mit den Tor-Punkten.
from PIL import Image, ImageDraw, ImageFilter
import json,random,math,base64
R=json.load(open('/home/claude/test/over.json')); R.pop('9,9',None)
K={k:tuple(map(int,k.split(','))) for k in R}
X0=min(v[0] for v in K.values());X1=max(v[0] for v in K.values());Y0=min(v[1] for v in K.values());Y1=max(v[1] for v in K.values())
NX,NY=X1-X0+1,Y1-Y0+1; TW,TH=3,2; W,H=NX*16*TW,NY*12*TH
PERG=(226,206,160)
BIO={None:((150,170,96),(88,120,64)),'wald':((120,150,84),(58,96,52)),'frost':((214,224,226),(120,150,150)),'glas':((214,196,206),(150,126,150)),'schlacke':((176,140,110),(120,80,60)),'asche':((166,160,150),(96,92,88)),'grab':((158,164,134),(92,104,84)),'moor':((136,146,100),(70,92,62))}
WAS={None:(84,140,186),'frost':(150,196,232),'moor':(70,116,128),'glas':(130,160,206)}
rnd=random.Random(7)
im=Image.new('RGB',(W,H),PERG); px=im.load(); land=Image.new('L',(W,H),0); lp=land.load(); tore=[]
def cell(k):
    x,y=K[k]; return (x-X0)*16*TW,(y-Y0)*12*TH
for k,v in R.items():
    ox,oy=cell(k); b=v['b']; gr,tr=BIO.get(b,BIO[None]); wa=WAS.get(b,WAS[None])
    for ty,row in enumerate(v['rows']):
        for tx,ch in enumerate(row):
            for j in range(TH):
                for i in range(TW):
                    X,Y=ox+tx*TW+i,oy+ty*TH+j; lp[X,Y]=255
                    c=gr
                    if ch=='W' or ch=='w': c=wa if (i+j+tx)%5 else tuple(min(255,q+26) for q in wa)
                    elif ch=='s': c=(214,186,130)
                    elif ch=='=': c=(150,104,62)
                    elif ch=='T': c=tr if (i,j)!=(0,0) else tuple(max(0,q-22) for q in tr)
                    elif ch=='b': c=tr if (i+j)%2 else gr
                    elif ch=='M': c=((112,86,66) if j else (176,150,118)) if (tx+ty)%2 else ((128,100,76) if j else (158,132,104))
                    elif ch=='R' or ch=='X' or ch=='N': c=(150,146,140) if (i+j)%2==0 else gr
                    elif ch in 'hg': c=(176,74,54) if j==0 else (222,200,160)
                    elif ch==',': c=tuple(min(255,q+18) for q in gr) if (i,j)==(1,0) else gr
                    px[X,Y]=c
            if ch=='D': tore.append((k,ox+tx*TW+1,oy+ty*TH+1))
# Pergament-Ton über alles, Land leicht ausgewaschen
perg=Image.new('RGB',(W,H),PERG); im=Image.blend(im,perg,0.14)
# leere Flächen: Pergament mit Flecken
base=Image.new('RGB',(W,H),PERG); bp=base.load()
for _ in range(2600):
    x,y=rnd.randrange(W),rnd.randrange(H); d=rnd.choice((-10,-6,6,9)); c=bp[x,y]; bp[x,y]=tuple(max(0,min(255,q+d)) for q in c)
for _ in range(14):
    x,y,r=rnd.randrange(W),rnd.randrange(H),rnd.randrange(8,22); ImageDraw.Draw(base).ellipse([x-r,y-r,x+r,y+r],fill=tuple(q-rnd.randrange(4,10) for q in PERG))
base=base.filter(ImageFilter.GaussianBlur(0.6)); base.paste(im,(0,0),land)
d=ImageDraw.Draw(base); TINTE=(74,50,34)
# Küstenlinie um das Land, Bildschirmgrenzen als feine Punktlinie
lp=land.load()
for y in range(H):
    for x in range(W):
        if lp[x,y]:
            if x==0 or y==0 or x==W-1 or y==H-1 or not lp[x-1,y] or not lp[x+1,y] or not lp[x,y-1] or not lp[x,y+1]: base.putpixel((x,y),TINTE)
        else:
            near=any(0<=x+a<W and 0<=y+b<H and lp[x+a,y+b] for a,b in ((-2,0),(2,0),(0,-2),(0,2),(-1,0),(1,0),(0,1),(0,-1)))
            if near and (x+y)%2==0: base.putpixel((x,y),(168,140,100))
for k in R:
    ox,oy=cell(k)
    for i in range(0,16*TW,3):
        for (x,y) in ((ox+i,oy),(ox+i,oy+12*TH-1)):
            if 0<y<H-1 and lp[x,y] and lp[x,min(H-1,y+(1 if y==oy+12*TH-1 else -1))]: base.putpixel((x,y),(120,92,62))
    for j in range(0,12*TH,3):
        for (x,y) in ((ox,oy+j),(ox+16*TW-1,oy+j)):
            if 0<x<W-1 and lp[x,y] and lp[min(W-1,x+(1 if x==ox+16*TW-1 else -1)),y]: base.putpixel((x,y),(120,92,62))
# unfertige Ecken: Bleistiftgitter, Kompass, Titel
def gitter(x0,y0,x1,y1):
    for x in range(x0,x1,16*TW//2):
        for y in range(y0,y1,2):
            if not lp[min(W-1,x),min(H-1,y)]: base.putpixel((x,y),(196,174,132))
    for y in range(y0,y1,12*TH//2):
        for x in range(x0,x1,2):
            if not lp[min(W-1,x),min(H-1,y)]: base.putpixel((x,y),(196,174,132))
gitter(2*48+4,5*24+2,W-4,H-4)
def kompass(cx,cy,r):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=TINTE); d.ellipse([cx-r+3,cy-r+3,cx+r-3,cy+r-3],outline=(150,116,80))
    d.polygon([(cx,cy-r-5),(cx+3,cy),(cx,cy+r+5),(cx-3,cy)],fill=(226,206,160),outline=TINTE); d.polygon([(cx,cy-r-5),(cx+3,cy),(cx,cy)],fill=(176,60,44))
    d.polygon([(cx-r-5,cy),(cx,cy-3),(cx+r+5,cy),(cx,cy+3)],outline=TINTE); d.point((cx,cy),fill=TINTE)
    d.line([(cx-1,cy-r-11),(cx-1,cy-r-7)],fill=TINTE); d.line([(cx+2,cy-r-11),(cx+2,cy-r-7)],fill=TINTE); d.line([(cx-1,cy-r-11),(cx+2,cy-r-7)],fill=TINTE)
kompass(40,150,13)
# Titelband oben links
bx0,by0,bx1,by1=14,12,170,36
d.rectangle([bx0,by0,bx1,by1],fill=(236,220,180),outline=TINTE); d.polygon([(bx0,by0),(bx0-8,by0+4),(bx0-4,by0+12),(bx0-8,by1-2),(bx0,by1)],fill=(214,194,150),outline=TINTE); d.polygon([(bx1,by0),(bx1+8,by0+4),(bx1+4,by0+12),(bx1+8,by1-2),(bx1,by1)],fill=(214,194,150),outline=TINTE)
GL={'A':["01110","10001","10001","11111","10001","10001","10001"],'S':["01111","10000","10000","01110","00001","00001","11110"],'H':["10001","10001","10001","11111","10001","10001","10001"],'F':["11111","10000","10000","11110","10000","10000","10000"],'O':["01110","10001","10001","10001","10001","10001","01110"],'L':["10000","10000","10000","10000","10000","10000","11111"],'D':["11110","10001","10001","10001","10001","10001","11110"]}
tx=bx0+18
for chh in 'ASHFOLD':
    for j,row in enumerate(GL[chh]):
        for i,b in enumerate(row):
            if b=='1': d.rectangle([tx+i*2,by0+6+j*2,tx+i*2+1,by0+6+j*2+1],fill=(110,40,30))
    tx+=17
d.line([(bx0+10,by1+6),(bx1-10,by1+6)],fill=(150,116,80)); 
for i in range(5): d.line([(bx0+20+i*26,by1+11),(bx0+36+i*26,by1+11)],fill=(176,150,110))
# auf Tischgrösse bringen
MW,MH=364,160; karte=base.resize((MW,MH),Image.LANCZOS).quantize(72,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB')
T=Image.new('RGBA',(384,192)); td=ImageDraw.Draw(T)
HO=[(60,38,24),(96,62,36),(132,90,52),(168,120,72)]
td.rounded_rectangle([0,0,383,191],5,fill=(30,22,20)); td.rounded_rectangle([2,2,381,187],4,fill=HO[2]); td.rectangle([2,184,381,189],fill=HO[0]); td.line([(4,3),(379,3)],fill=HO[3]); td.rectangle([376,6,381,184],fill=HO[1])
for x in range(20,380,38): td.line([(x,4),(x,186)],fill=HO[1])
td.rectangle([8,8,375,181],fill=(120,96,64)); td.rectangle([9,9,374,180],fill=PERG)
pm=Image.new('RGB',(366,172),PERG); pp=pm.load()
for _ in range(1500):
    x,y=rnd.randrange(366),rnd.randrange(172); q=rnd.choice((-8,-5,6)); pp[x,y]=tuple(max(0,min(255,c+q)) for c in PERG)
T.paste(pm,(9,9)); T.paste(karte,(10,15))
# eingerollte Ecken, Gewichte
td=ImageDraw.Draw(T)
for (x,y) in ((9,9),(366,9),(9,172),(366,172)):
    td.rectangle([x,y,x+8,y+8],fill=(196,174,128)); td.line([(x,y+8),(x+8,y+8)],fill=(120,96,64)); td.line([(x+8,y),(x+8,y+8)],fill=(120,96,64))
for (x,y) in ((16,170),(360,18)):
    td.ellipse([x-6,y-5,x+6,y+6],fill=(30,22,20)); td.ellipse([x-5,y-5,x+5,y+4],fill=(110,116,130)); td.ellipse([x-3,y-4,x+1,y-1],fill=(176,182,196))
sx,sy=MW/W,MH/H
for k,x,y in tore:
    x,y=int(10+x*sx),int(15+y*sy); td.ellipse([x-5,y-5,x+5,y+5],outline=(150,30,26)); td.ellipse([x-4,y-4,x+4,y+4],outline=(214,64,44)); td.rectangle([x-1,y-1,x+1,y+1],fill=(120,26,22))
T.save('items/weltkarte.png')
sx,sy=MW/W,MH/H
P={k:[round((10+x*sx)/2,1),round((15+y*sy)/2,1)] for k,x,y in tore}
json.dump({'bild':'data:image/png;base64,'+base64.b64encode(open('items/weltkarte.png','rb').read()).decode(),'tore':P},open('items/weltkarte.json','w'))
import os; print(os.path.getsize('items/weltkarte.png'),P)
T.resize((1152,576),Image.NEAREST).save('/tmp/weltkarte.png')
