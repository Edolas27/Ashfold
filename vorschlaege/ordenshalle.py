# Ordenshalle: Rückwand mit 14 Haken (Edo 22.12. 12:41). 2x-Auflösung: 448x64 px = 224x32 im Spiel. Dazu Emrik und die Lichtfassungen fürs Ende.
import numpy as np, json, base64, io, random
from PIL import Image, ImageDraw
import geister, chibi
from chibi import figur, SKIN
OUT=(26,28,44)
def h2(a,b,c=0): 
    random.seed(a*7349+b*913+c*31); return random.random()
def wand(zustand='vor'):
    W,H=448,64; im=Image.new('RGBA',(W,H)); p=im.load()
    for y in range(H):
        for x in range(W):
            row=y>>3; s=(y%8==0) or ((x+(row%2)*8)%16==0); v=(0.30 if s else 0.56)+h2((x+(row%2)*8)>>4,row)*0.16
            v*=0.82+0.18*min(1,y/20)          # oben dunkler
            if y>58: v*=0.55
            p[x,y]=(int(104*v+18),int(108*v+18),int(124*v+22),255)
    d=ImageDraw.Draw(im)
    # Holzleiste mit Eisenbändern
    d.rectangle([4,9,W-5,15],fill=(58,36,22)); d.rectangle([4,10,W-5,13],fill=(122,80,46)); d.rectangle([4,10,W-5,10],fill=(160,110,66)); d.rectangle([4,16,W-5,16],fill=(30,24,34))
    for x in (4,150,296,W-9): d.rectangle([x,8,x+4,16],fill=(60,58,70)); d.point((x+2,10),fill=(150,150,165))
    # 14 Haken: 0 Emrik leer, 1 Aldric leer, 2 V ausgekratzt, 3 Ansgar, 4..8, 9 Edda, 10,11, 12 Falk, 13 frei
    for i in range(14):
        cx=16+i*32; leer=i in (0,1,2,13)
        # Haken aus Messing
        d.rectangle([cx-2,12,cx+1,20],fill=OUT); d.rectangle([cx-1,13,cx,19],fill=(206,168,72)); d.rectangle([cx-4,19,cx+1,22],fill=OUT); d.rectangle([cx-3,20,cx,21],fill=(206,168,72)); d.point((cx-1,13),fill=(250,226,150))
        if not leer:
            alt=1-(i-3)/9.0                    # 1 = dreihundert Jahre, 0 = hundert
            grau=np.array([112,104,112]); k8=alt*0.78
            mix=lambda c:tuple(int(v) for v in np.array(c)*(1-k8)+grau*k8)
            A,B,Hh=mix((224,88,42)),mix((168,52,32)),mix((255,138,74))      # Kaels Farben, mit dem Alter ergraut
            L1=int(26-alt*9+h2(i,1)*5); L2=int(20-alt*8+h2(i,2)*6)
            for (x0,L) in ((cx-8,L1),(cx+1,L2)):
                d.rectangle([x0-1,17,x0+6,19+L],fill=OUT)
                for yy in range(18,19+L):
                    c=A if ((yy-18)//4)%2==0 else B; d.rectangle([x0,yy,x0+5,yy],fill=c)
                    if c is A: d.point((x0,yy),fill=Hh)
                    d.point((x0+5,yy),fill=B if c is A else tuple(int(v*0.8) for v in B))
                for k in range(6):
                    if h2(i,x0,k)<0.35+alt*0.5: d.point((x0+k,18+L),fill=(0,0,0,0)); d.point((x0+k,19+L),fill=(0,0,0,0)); d.point((x0+k,17+L),fill=OUT)
                for k in range(int(1+alt*4)):
                    hx=x0+1+int(h2(i,x0,k+9)*4); hy=22+int(h2(i,x0,k+19)*(L-6)); d.rectangle([hx,hy,hx+1,hy+1],fill=OUT)
            d.rectangle([cx-9,16,cx+7,20],fill=OUT)
            for xq in range(cx-8,cx+7):
                c=A if ((xq-cx+8)//4)%2==0 else B; d.rectangle([xq,17,xq,19],fill=c)
                if c is A: d.point((xq,17),fill=Hh)
        # Namensschild
        y=50; d.rectangle([cx-10,y-1,cx+9,y+7],fill=OUT)
        if i==13 and zustand=='vor': d.rectangle([cx-9,y,cx+8,y+6],fill=(96,74,44)); d.rectangle([cx-9,y,cx+8,y],fill=(124,98,60))
        else:
            neu=(i==13); d.rectangle([cx-9,y,cx+8,y+6],fill=(214,178,84) if neu else (150,122,62)); d.rectangle([cx-9,y,cx+8,y],fill=(255,236,160) if neu else (190,160,90))
            for k in range(-7,7,2):
                if h2(i,k,5)<0.8: d.point((cx+k,y+3),fill=(60,44,24)); d.point((cx+k,y+4 if h2(i,k,6)<0.5 else y+2),fill=(60,44,24))
            if i==2:
                for k in range(-8,8): d.point((cx+k,y+1+((k+8)*5)//16),fill=(236,226,200)); d.point((cx+k,y+5-((k+8)*5)//16),fill=(236,226,200))
            if neu: d.point((cx-7,y+1),fill=(255,255,255)); d.point((cx-6,y+1),fill=(255,255,255))
    return im
def licht(im,a=1.0):     # warmes Aschelicht statt Geisterblau; Schal bleibt rot
    A=np.array(im).astype(float); r,g,b=A[...,0],A[...,1],A[...,2]; rot=(r>150)&(b<85)&((r-b)>100)
    lum=(r*0.3+g*0.5+b*0.2)/255.0
    for c,(lo,hi) in enumerate(((120,255),(96,240),(70,200))):
        A[...,c]=np.where(rot,A[...,c],lo+(hi-lo)*np.clip(lum*1.25-0.1,0,1))
    dunkel=(r<40)&(g<40)&(b<50); 
    for c,v in enumerate((92,70,56)): A[...,c]=np.where(dunkel,v,A[...,c])
    return Image.fromarray(A.astype(np.uint8),'RGBA')
EMRIK=dict(name='Emrik',kleid='#6a7a9a',typ='ruestung',platte='#b8c4d8',haar='#3a3038',frisur='seite',umhang='#4a5a80',hose='#4a4a5a',bau='n',haut='hell',wangen=0)
STILL=[dict(kleid='#7a7a8a',typ='robe',haar='#888888',kopf='kapuze',kopff='#6a6a7a',bau='n',haut='hell',wangen=0),dict(kleid='#7a7a8a',typ='ruestung',haar='#888888',kopf='helm',kopff='#9a9aa8',bau='dick',haut='hell',wangen=0,ding='speer'),dict(kleid='#7a7a8a',haar='#888888',frisur='zopf',bau='schmal',haut='hell',wangen=0),dict(kleid='#7a7a8a',typ='robe',haar='#888888',frisur='glatze',bart='lang',bau='alt',haut='hell',wangen=0,ding='stock')]
def umriss(im):          # namenlose Ordensleute: nur Umriss im Licht, Schal rot
    A=np.array(im); m=A[...,3]>0; r,g,b=A[...,0].astype(int),A[...,1].astype(int),A[...,2].astype(int); rot=(r>150)&(b<85)&((r-b)>100); dk=(r<40)&(g<40)&(b<50)
    for c,v in enumerate((236,214,170)): A[...,c]=np.where(m&~rot&~dk,v,A[...,c])
    for c,v in enumerate((150,120,96)): A[...,c]=np.where(dk,v,A[...,c])
    return Image.fromarray(A,'RGBA')
if __name__=='__main__':
    D={}
    for z in ('vor','nach'):
        im=wand(z); im.save('orden/wand_%s.png'%z); b=io.BytesIO(); im.save(b,'PNG'); D['wand_'+z]=base64.b64encode(b.getvalue()).decode()
    def put(k,im): im.save('orden/%s.png'%k); b=io.BytesIO(); im.save(b,'PNG'); D[k]=base64.b64encode(b.getvalue()).decode()
    for f in (0,1):
        e=figur(EMRIK,f).convert('RGBA'); geister.schal(e,EMRIK,f); put('emrik_%d'%f,licht(e))
        for k,o in geister.G.items():
            o2=dict(o); o2['haut']='hell'; g=figur(o2,f).convert('RGBA')
            if k=='ansgar': geister.schild(g,f)
            if k=='falk': h=geister.schwert_ruecken(f); h.alpha_composite(g); g=h
            geister.schal(g,o,f)
            if k=='falk':
                dd=ImageDraw.Draw(g); dd.rectangle([11,13+f,20,14+f],fill=(150,150,160)); dd.rectangle([12,15+f,19,16+f],fill=(150,150,160)); dd.rectangle([14,17+f,17,17+f],fill=(150,150,160)); dd.rectangle([15,13+f,16,13+f],fill=(80,70,70))
            put('%s_licht_%d'%(k,f),licht(g))
        for n,o in enumerate(STILL):
            g=figur(o,f).convert('RGBA'); geister.schal(g,o,f); put('still%d_%d'%(n,f),umriss(g))
    json.dump(D,open('items/ordenshalle.json','w'))
    S=Image.new('RGB',(896+20,128+20+150),(22,28,44)); w=Image.open('orden/wand_nach.png').resize((896,128),Image.NEAREST); S.paste(w,(10,10))
    for i,k in enumerate(['emrik_0','ansgar_licht_0','edda_licht_0','falk_licht_0','still0_0','still1_0','still2_0','still3_0']):
        im=Image.open('orden/%s.png'%k).resize((96,96),Image.NEAREST); S.paste(im,(10+i*110,150),im)
    S.save('/tmp/halle.png')

def pult():     # Lesepult mit dem Schwurbuch, 16x20 im Spiel (32x40 px)
    im=Image.new('RGBA',(32,40)); d=ImageDraw.Draw(im); W1,W2,W3=(122,80,46),(84,52,30),(160,110,66)
    d.rectangle([11,18,20,37],fill=OUT); d.rectangle([12,19,19,36],fill=W1); d.rectangle([17,19,19,36],fill=W2); d.rectangle([12,19,12,36],fill=W3)
    d.rectangle([7,35,24,39],fill=OUT); d.rectangle([8,36,23,38],fill=W1); d.rectangle([8,38,23,38],fill=W2)
    d.polygon([(3,10),(28,10),(30,21),(1,21)],fill=OUT); d.polygon([(4,11),(27,11),(29,20),(2,20)],fill=W1); d.line([(2,20),(29,20)],fill=W2)
    d.polygon([(6,6),(15,8),(15,18),(5,16)],fill=OUT); d.polygon([(16,8),(25,6),(26,16),(16,18)],fill=OUT)
    d.polygon([(7,7),(15,9),(15,17),(6,15)],fill=(240,228,196)); d.polygon([(16,9),(24,7),(25,15),(16,17)],fill=(226,212,176))
    for y in (10,12,14): d.line([(8,y),(13,y+1)],fill=(120,96,70)); 
    d.line([(18,11),(23,10)],fill=(120,96,70)); d.line([(18,13),(21,12)],fill=(120,96,70))
    d.line([(15,9),(15,17)],fill=(150,60,40)); d.rectangle([15,17,16,22],fill=(224,88,42)); d.point((15,22),fill=(168,52,32))
    return im
def luke():     # offene Falltür im Dielenboden, 16x16 im Spiel
    im=Image.new('RGBA',(32,32)); d=ImageDraw.Draw(im)
    d.rectangle([2,6,29,29],fill=OUT); d.rectangle([4,8,27,27],fill=(14,10,18))
    for i,y in enumerate((10,15,20,25)): d.rectangle([8+i,y,23-i,y+1],fill=(96,64,38) if i<3 else (60,40,26)); d.rectangle([8+i,y,23-i,y],fill=(140,96,58) if i<2 else (84,56,34))
    d.rectangle([7+0,9,8,27],fill=(70,46,28)); d.rectangle([23,9,24,27],fill=(70,46,28))
    d.rectangle([2,1,29,6],fill=OUT); d.rectangle([3,2,28,5],fill=(122,80,46)); d.rectangle([3,2,28,2],fill=(160,110,66)); d.rectangle([14,3,17,4],fill=(60,58,70))
    for x in (9,16,23): d.line([(x,2),(x,5)],fill=(84,52,30))
    return im
if __name__=='__main__':
    D=json.load(open('items/ordenshalle.json'))
    for k,im in (('pult',pult()),('luke',luke())):
        im.save('orden/%s.png'%k); b=io.BytesIO(); im.save(b,'PNG'); D[k]=base64.b64encode(b.getvalue()).decode()
    json.dump(D,open('items/ordenshalle.json','w'))
    S=Image.new('RGB',(300,170),(90,70,50)); a=Image.open('orden/pult.png').resize((128,160),Image.NEAREST); S.paste(a,(5,5),a); a=Image.open('orden/luke.png').resize((128,128),Image.NEAREST); S.paste(a,(150,20),a); S.save('/tmp/pult.png')

def falkstein():   # Falks Grabstein am Wegrand, 16x16 im Spiel
    im=Image.new('RGBA',(32,32)); d=ImageDraw.Draw(im)
    d.ellipse([3,24,28,31],fill=(0,0,0,70))
    d.polygon([(8,28),(8,10),(11,6),(20,6),(23,10),(23,28)],fill=OUT)
    d.polygon([(10,27),(10,11),(12,8),(19,8),(21,11),(21,27)],fill=(132,136,146)); d.polygon([(10,27),(10,11),(12,8),(13,8),(11,11),(11,27)],fill=(176,180,188)); d.rectangle([19,11,20,26],fill=(98,102,114))
    d.line([(15,11),(15,21)],fill=(58,60,72)); d.line([(16,11),(16,21)],fill=(58,60,72)); d.line([(13,13),(18,13)],fill=(58,60,72)); d.point((15,10),fill=(58,60,72))
    for x in (12,14,16,18): d.point((x,24),fill=(58,60,72))
    for x,y in ((9,26),(10,27),(11,25),(22,27),(21,26),(13,28),(18,28)): d.rectangle([x,y,x+1,y+1],fill=(74,128,60))
    d.point((10,25),fill=(120,176,84)); d.point((21,25),fill=(120,176,84)); d.rectangle([20,8,21,9],fill=(74,128,60))
    return im
if __name__=='__main__':
    D=json.load(open('items/ordenshalle.json')); im=Image.open('items/falkgrab_A.png')   # Edo 23.12. 07:15: neuer Stein, Entwurf A aus falkgrab.py (statt falkstein())
    im.save('orden/falkstein.png'); b=io.BytesIO(); im.save(b,'PNG'); D['falkstein']=base64.b64encode(b.getvalue()).decode(); json.dump(D,open('items/ordenshalle.json','w'))
    im.resize((160,160),Image.NEAREST).save('/tmp/stein.png')

def becher():   # Bord mit drei Holzbechern in Kaels Hütte (Edo 22.12. 14:59, Herkunft Fassung A)
    im=Image.new('RGBA',(32,32)); d=ImageDraw.Draw(im); W1,W2,W3=(122,80,46),(84,52,30),(160,110,66)
    d.rectangle([2,14,29,30],fill=OUT); d.rectangle([3,15,28,29],fill=W2); d.rectangle([3,15,28,18],fill=W1); d.rectangle([3,15,28,15],fill=W3)
    d.rectangle([5,21,26,27],fill=(58,36,22)); d.rectangle([15,20,16,28],fill=W1); d.point((13,24),fill=(206,168,72)); d.point((18,24),fill=(206,168,72))
    for x,h,c in ((5,8,(176,128,74)),(13,8,(168,120,70)),(22,5,(190,144,88))):
        w=6 if h==8 else 4; y=14-h
        d.rectangle([x-1,y-1,x+w,14],fill=OUT); d.rectangle([x,y,x+w-1,13],fill=c); d.rectangle([x+w-2,y,x+w-1,13],fill=tuple(int(v*0.72) for v in c)); d.rectangle([x,y,x+w-1,y],fill=(226,190,130)); d.rectangle([x,y+2,x+w-1,y+2],fill=(110,74,44))
    return im
if __name__=='__main__':
    D=json.load(open('items/ordenshalle.json')); im=becher(); im.save('orden/becher.png'); b=io.BytesIO(); im.save(b,'PNG'); D['becher']=base64.b64encode(b.getvalue()).decode(); json.dump(D,open('items/ordenshalle.json','w'))
    im.resize((160,160),Image.NEAREST).save('/tmp/becher.png')
