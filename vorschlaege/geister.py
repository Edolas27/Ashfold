# Die drei Geister des Ordens (Edo 22.12. 12:41: zuerst Designs zeigen): Ansgar, Edda, Falk. Roter Schal bleibt rot, der Rest ist geisterblau.
import numpy as np, json, base64, io
from PIL import Image, ImageDraw
import chibi
from chibi import figur, SKIN
SKIN['g2']=SKIN['geist']
ROT=(224,88,42); ROTD=(168,52,32); ROTH=(255,138,74); OUT=(26,28,44)   # Kaels Schal: HC.scarf, scarfL, scarfH, Umriss #1a1c2c
G={
 'ansgar':dict(name='Ansgar',rolle='Torwache, Nacht des Banns',kleid='#4a6a98',typ='ruestung',platte='#a8c8e0',haar='#d0ecf8',kopf='helm',kopff='#b8dcf0',busch='#e8f8ff',bart='voll',bartf='#e4f4fc',ding='speer',bau='dick',haut='g2',augen='zu',wangen=0),
 'edda':dict(name='Edda',rolle='Lehrmeisterin, vor 200 Jahren',kleid='#5a86b0',typ='robe',haar='#7aa8d0',frisur='lang',kopf='reif',kopff='#f4fcff',stein='#ce3a32',ding='buch',buchf='#2a4a70',bau='alt',haut='g2',augen='froh',guertel='#2a4460',wangen=0),
 # Edo 23.12. 12:37: Falk wie sein Gesicht: alter Wächter mit kurzem Haar, Stirnband, Vollbart, Narbe; das Schwert trägt er auf dem Rücken
 'falk':dict(name='Falk',rolle='letzter Schwur, vor 100 Jahren',kleid='#4a7aa8',haar='#7aa4cc',frisur='kurz',kopf='reif',kopff='#e8f4fc',stein='#e8f4fc',bart='voll',bartf='#7aa4cc',weste='#34587c',hose='#3a5a80',schuh='#24405c',bau='n',haut='g2',narbe=1,wangen=0),
}
def schild(a,f):   # Ansgars Turmschild am linken Arm
    d=ImageDraw.Draw(a); x,y=3,17+f
    d.rectangle([x-1,y-1,x+6,y+10],fill=OUT); d.rectangle([x,y,x+5,y+8],fill=(150,190,220)); d.rectangle([x+1,y+9,x+4,y+9],fill=(150,190,220)); d.rectangle([x,y,x+5,y],fill=(200,228,244)); d.rectangle([x,y,x,y+8],fill=(200,228,244))
    d.rectangle([x+2,y+2,x+3,y+6],fill=ROT); d.rectangle([x+1,y+4,x+4,y+4],fill=ROT)
def schwert(a,f):  # Falks Schwert, Spitze nach unten, beide Hände darauf wäre zu breit: rechts gehalten
    d=ImageDraw.Draw(a); x,y=24,13+f
    d.rectangle([x-1,y-1,x+1,y+15],fill=OUT); d.rectangle([x-3,y+3,x+3,y+5],fill=OUT)
    d.rectangle([x,y,x,y+2],fill=(120,150,180)); d.rectangle([x-2,y+4,x+2,y+4],fill=(220,190,90)); d.rectangle([x,y+5,x,y+14],fill=(214,236,250))
def schwert_ruecken(f):  # Falks Schwert auf dem Rücken: Griff ragt schräg über die rechte Schulter, die Spitze unten links hervor
    im=Image.new('RGBA',(32,32)); d=ImageDraw.Draw(im); y=f
    d.line([(4,29+y),(27,5+y)],fill=OUT,width=3)
    d.line([(5,28+y),(20,12+y)],fill=(214,236,250)); d.line([(21,11+y),(26,6+y)],fill=(150,110,70))
    d.line([(18,8+y),(24,14+y)],fill=OUT,width=3); d.line([(19,9+y),(23,13+y)],fill=(232,196,90))
    d.rectangle([26,3+y,29,6+y],fill=OUT); d.rectangle([27,4+y,28,5+y],fill=(232,196,90))
    return im
def schal(a,o,f):   # gestreift wie Kaels Schal: abwechselnd Orange und Dunkelrot
    d=ImageDraw.Draw(a); bw={'n':5,'dick':7,'schmal':4,'alt':5}[o['bau']]; y=16+f+(1 if o['bau']=='alt' else 0)
    x0,x1=15-bw-1,16+bw+1
    d.rectangle([x0,y-1,x1,y+2],fill=OUT)
    for x in range(x0+1,x1):
        c=ROT if ((x-x0-1)//2)%2==0 else ROTD; d.point((x,y),fill=ROTH if c is ROT and (x-x0)%4==1 else c); d.point((x,y+1),fill=c)
    ex=x0+2; L=7 if o.get('typ')!='robe' else 9
    def xx(i): return ex-(1 if (i>3 and f) else 0)-(1 if i>5 else 0)
    for i in range(L): d.rectangle([xx(i)-1,y+2+i,xx(i)+2,y+3+i],fill=OUT)
    for i in range(L):
        c=ROTD if (i//2)%2==0 else ROT; d.rectangle([xx(i),y+2+i,xx(i)+1,y+2+i],fill=c)
        if c is ROT and i%2==0: d.point((xx(i),y+2+i),fill=ROTH)
def geist(o,f,key):
    im=figur(o,f).convert('RGBA')
    a=np.array(im).astype(float); m=a[...,3]>0
    a[...,0]=np.where(m,a[...,0]*0.7+60*0.3,0); a[...,1]=np.where(m,a[...,1]*0.75+150*0.25,0); a[...,2]=np.where(m,a[...,2]*0.7+235*0.3,0)
    im=Image.fromarray(a.astype(np.uint8),'RGBA')
    if key=='ansgar': schild(im,f)
    if key=='falk': hinten=schwert_ruecken(f); hinten.alpha_composite(im); im=hinten
    schal(im,o,f)
    if key=='falk':   # der Vollbart liegt über dem Schal, sonst sieht man ihn bei der kleinen Figur nicht
        d=ImageDraw.Draw(im); B=(132,170,208); BD=(96,134,178)
        d.rectangle([11,13+f,20,14+f],fill=B); d.rectangle([12,15+f,19,16+f],fill=B); d.rectangle([14,17+f,17,17+f],fill=B); d.rectangle([18,13+f,20,14+f],fill=BD); d.rectangle([17,15+f,19,16+f],fill=BD)
        d.rectangle([15,13+f,16,13+f],fill=(60,84,120)); d.point((12,15+f),fill=(170,200,228)); d.point((13,13+f),fill=(170,200,228))
    # Saum löst sich auf: unterste Zeilen gerastert durchsichtig
    a=np.array(im)
    for y in range(27,32):
        for x in range(32):
            if (x+y)%2==0 or y>=30: a[y,x,3]=0 if y>=29 else a[y,x,3]
    return Image.fromarray(a,'RGBA')
if __name__=='__main__':
    D={}
    for k,o in G.items():
        D[k]=[]
        for f in (0,1):
            im=geist(o,f,k); im.save('orden/%s_%d.png'%(k,f)); b=io.BytesIO(); im.save(b,'PNG'); D[k].append(base64.b64encode(b.getvalue()).decode())
    json.dump(D,open('items/orden.json','w'))
    S=Image.new('RGB',(3*230,250),(22,28,44)); d=ImageDraw.Draw(S)
    for i,k in enumerate(G):
        for f in (0,1):
            im=Image.open('orden/%s_%d.png'%(k,f)).resize((192,192) if f==0 else (64,64),Image.NEAREST)
            g=Image.new('RGBA',im.size,(0,0,0,0)); g.paste(im,(0,0)); al=g.split()[3].point(lambda v:int(v*0.88)); g.putalpha(al)
            S.paste(g,(i*230+6,8) if f==0 else (i*230+160,180),g)
    S.save('/tmp/geister.png')
