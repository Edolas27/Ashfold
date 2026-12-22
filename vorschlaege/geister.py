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
 'falk':dict(name='Falk',rolle='letzter Schwur, vor 100 Jahren',kleid='#4a7aa8',haar='#c0e0f4',frisur='wild',weste='#34587c',hose='#3a5a80',schuh='#24405c',bau='schmal',haut='g2',narbe=0,wangen=0),
}
def schild(a,f):   # Ansgars Turmschild am linken Arm
    d=ImageDraw.Draw(a); x,y=3,17+f
    d.rectangle([x-1,y-1,x+6,y+10],fill=OUT); d.rectangle([x,y,x+5,y+8],fill=(150,190,220)); d.rectangle([x+1,y+9,x+4,y+9],fill=(150,190,220)); d.rectangle([x,y,x+5,y],fill=(200,228,244)); d.rectangle([x,y,x,y+8],fill=(200,228,244))
    d.rectangle([x+2,y+2,x+3,y+6],fill=ROT); d.rectangle([x+1,y+4,x+4,y+4],fill=ROT)
def schwert(a,f):  # Falks Schwert, Spitze nach unten, beide Hände darauf wäre zu breit: rechts gehalten
    d=ImageDraw.Draw(a); x,y=24,13+f
    d.rectangle([x-1,y-1,x+1,y+15],fill=OUT); d.rectangle([x-3,y+3,x+3,y+5],fill=OUT)
    d.rectangle([x,y,x,y+2],fill=(120,150,180)); d.rectangle([x-2,y+4,x+2,y+4],fill=(220,190,90)); d.rectangle([x,y+5,x,y+14],fill=(214,236,250))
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
    if key=='falk': schwert(im,f)
    schal(im,o,f)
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
