# Bewohner im Stil von Aldric und Oswin: grosse Köpfe, klare Umrisse, jede Figur einzeln erkennbar (Edo 20.12. 03:08)
import numpy as np, colorsys, json, base64, io
from PIL import Image, ImageDraw, ImageFont
N=32; OUT=(26,20,32)
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def tone(c,k):
    r,g,b=[v/255.0 for v in c]; h,s,v=colorsys.rgb_to_hsv(r,g,b)
    if k>0: v=min(1,v+0.16*k+0.02); s=max(0,s-0.10*k); h=(h+0.015*k)%1
    else: v=max(0,v*(1+0.30*k)); s=min(1,s+0.10*(-k)); h=(h-0.02*(-k))%1
    return tuple(int(x*255) for x in colorsys.hsv_to_rgb(h,s,v))
class Cv:
    def __init__(s): s.c=np.zeros((N,N,3),int); s.p=np.zeros((N,N),int); s.f=np.zeros((N,N),bool); s.n=0
    def _put(s,x,y,col,pid,flat):
        if 0<=x<N and 0<=y<N: s.c[y,x]=col; s.p[y,x]=pid; s.f[y,x]=flat
    def part(s): s.n+=1; return s.n
    def rect(s,x0,y0,x1,y1,col,flat=False,pid=None):
        col=hx(col) if isinstance(col,str) else col; pid=pid or s.part()
        for y in range(int(y0),int(y1)+1):
            for x in range(int(x0),int(x1)+1): s._put(x,y,col,pid,flat)
        return pid
    def ell(s,cx,cy,rx,ry,col,flat=False,pid=None):
        col=hx(col) if isinstance(col,str) else col; pid=pid or s.part()
        for y in range(N):
            for x in range(N):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1.0: s._put(x,y,col,pid,flat)
        return pid
    def px(s,pts,col,flat=True,pid=None):
        col=hx(col) if isinstance(col,str) else col; pid=pid or s.part()
        for x,y in pts: s._put(int(x),int(y),col,pid,flat)
        return pid
    def line(s,x0,y0,x1,y1,col,flat=True,pid=None):
        n=int(max(abs(x1-x0),abs(y1-y0)))+1; return s.px([(round(x0+(x1-x0)*i/max(1,n-1)),round(y0+(y1-y0)*i/max(1,n-1))) for i in range(n)],col,flat,pid)
    def img(s):
        o=np.zeros((N,N,4),np.uint8); P=s.p
        for y in range(N):
            for x in range(N):
                if not P[y,x]: continue
                c=tuple(s.c[y,x]); me=P[y,x]
                if not s.f[y,x]:
                    L=P[y,x-1] if x>0 else 0; T=P[y-1,x] if y>0 else 0; R=P[y,x+1] if x<N-1 else 0; B=P[y+1,x] if y<N-1 else 0
                    if R!=me or B!=me: c=tone(c,-1)
                    elif L==0 or T==0 or (L!=me and T!=me): c=tone(c,1)
                o[y,x]=(*c,255)
        f=P>0
        for y in range(N):
            for x in range(N):
                if f[y,x]: continue
                if (x>0 and f[y,x-1]) or (x<N-1 and f[y,x+1]) or (y>0 and f[y-1,x]) or (y<N-1 and f[y+1,x]): o[y,x]=(*OUT,255)
        return Image.fromarray(o,'RGBA')
SKIN={'hell':'#f4c8a0','rosig':'#f0b898','braun':'#c88a5a','dunkel':'#8a5a3a','blass':'#e8dcd0','geist':'#f4fcff'}
def figur(o,f):
    c=Cv(); b=o.get('bau','n'); sk=SKIN[o.get('haut','hell')]; cl=o['kleid']; cl2=o.get('kleid2',None) or '#%02x%02x%02x'%tone(hx(cl),-1.4); hair=o.get('haar','#5a3a20')
    dy=2 if b=='kind' else 0; hy=10.5+f+dy+(1 if b=='alt' else 0); hx0=15.5
    bw={'n':5,'dick':7,'schmal':4,'kind':4,'alt':5}[b]; by0=17+dy; by1=26 if b!='kind' else 27; kleidtyp=o.get('typ','tunika')
    # Haare/Umhang hinten
    hs=o.get('frisur','kurz')
    if hs in('lang','zopf') : c.rect(hx0-7,hy-2,hx0+7,by0+4,hair)
    if o.get('umhang'): c.rect(hx0-bw-2,by0,hx0+bw+2,by1+2,o['umhang'])
    # Beine oder Rocksaum
    if kleidtyp in('kleid','robe'):
        c.rect(hx0-bw-1,by0+4,hx0+bw+1,29,cl); c.rect(hx0-bw-1,28,hx0+bw+1,29,cl2,flat=True)
        c.px([(hx0-3,30),(hx0-2,30),(hx0+2,30),(hx0+3,30)],o.get('schuh','#4a2e1a'))
    else:
        hose=o.get('hose','#5a4632'); c.rect(hx0-bw+1,by1,hx0-1,29,hose); c.rect(hx0+1,by1,hx0+bw-1,29,hose); c.rect(hx0-bw,29,hx0-1,30,o.get('schuh','#3a2616'),flat=True); c.rect(hx0+1,29,hx0+bw,30,o.get('schuh','#3a2616'),flat=True)
    # Rumpf
    body=c.rect(hx0-bw,by0,hx0+bw,by1,cl)
    if b=='dick': c.ell(hx0,by0+5,bw+1,5.5,cl,pid=body)
    if kleidtyp=='ruestung': c.rect(hx0-bw,by0,hx0+bw,by0+5,o.get('platte','#9aa2b2')); c.px([(hx0-2,by0+2),(hx0+2,by0+2)],'#e8eef8'); c.rect(hx0-bw,by0+6,hx0+bw,by0+6,'#3a3640',flat=True)
    if o.get('weste'): c.rect(hx0-bw,by0,hx0-bw+2,by1-1,o['weste']); c.rect(hx0+bw-2,by0,hx0+bw,by1-1,o['weste'])
    if o.get('schuerze'): c.rect(hx0-bw+1,by0+2,hx0+bw-1,by1+(2 if kleidtyp in('kleid','robe') else 0),o['schuerze']); c.px([(hx0-bw+1,by0+1),(hx0+bw-1,by0+1)],o['schuerze'])
    if o.get('guertel'): c.rect(hx0-bw,by0+6,hx0+bw,by0+6,o['guertel'],flat=True); c.px([(hx0,by0+6)],'#e8c050')
    if o.get('tuch'): c.rect(hx0-bw-1,by0,hx0+bw+1,by0+2,o['tuch']); c.px([(hx0-1,by0+3),(hx0,by0+4)],o['tuch'],flat=False)
    if o.get('kette'): c.px([(hx0-1,by0+1),(hx0,by0+2),(hx0+1,by0+1)],o['kette'])
    # Arme
    arm=o.get('aermel',cl); ay=by0+1+f; al=7 if b!='kind' else 6
    c.rect(hx0-bw-2,ay,hx0-bw-1,ay+al-2,arm); c.rect(hx0+bw+1,ay,hx0+bw+2,ay+al-2,arm); c.rect(hx0-bw-2,ay+al-1,hx0-bw-1,ay+al,sk); c.rect(hx0+bw+1,ay+al-1,hx0+bw+2,ay+al,sk)
    handx,handy=hx0+bw+2,ay+al
    # Kopf
    head=c.ell(hx0,hy,6.6,6.2,sk); c.px([(hx0-7,hy),(hx0-7,hy+1),(hx0+7,hy),(hx0+7,hy+1)],sk,flat=False)
    ey=int(hy+1)
    # Haare vorn: liegen am Kopf an (keine Kuppel), jede Frisur mit eigener Stirnlinie
    top=int(hy-6)
    def kappe(col,ylim,rx=7.0,ry=6.9,pid=None):
        pts=[(x,y) for y in range(N) for x in range(N) if ((x-hx0)/rx)**2+((y-(hy-0.4))/ry)**2<=1.0 and y<=ylim]
        return c.px(pts,col,flat=False,pid=pid)
    if hs=='glatze': c.px([(9,ey-2),(9,ey-1),(9,ey),(10,ey-2),(22,ey-2),(22,ey-1),(22,ey),(21,ey-2)],hair,flat=False)
    elif hs!='keine':
        if hs=='kurz': p=kappe(hair,hy-3.5); c.px([(9,ey-2),(9,ey-1),(22,ey-2),(22,ey-1)],hair,flat=False,pid=p)
        elif hs=='seite': p=kappe(hair,hy-3.5); c.px([(x,int(hy-3+(x-9)*0.0)) for x in range(9,15)]+[(9,ey-1),(10,ey-2),(11,ey-2),(22,ey-2)],hair,flat=False,pid=p)
        elif hs=='wild': p=kappe(hair,hy-3.5); c.px([(10,top),(11,top-1),(13,top-1),(14,top-2),(16,top-1),(18,top-2),(19,top-1),(21,top),(9,ey-2),(8,ey-3),(22,ey-2),(23,ey-3),(12,int(hy-3)),(15,int(hy-3)),(19,int(hy-3))],hair,flat=False,pid=p)
        elif hs=='pony': p=kappe(hair,hy-2.5); c.px([(9,ey-1),(22,ey-1)],hair,flat=False,pid=p)
        elif hs=='locken': p=kappe(hair,hy-3.5); c.px([(x,y) for cx,cy in ((10,top+1),(13,top-1),(16,top-1),(19,top-1),(21,top+1),(8,top+4),(23,top+4)) for x in (cx,cx+1) for y in (cy,cy+1)],hair,flat=False,pid=p)
        else:
            p=kappe(hair,hy-3.5)
            if hs in('lang','zopf','bob'): c.rect(hx0-7,hy-3,hx0-6,hy+(4 if hs!='bob' else 3),hair,pid=p); c.rect(hx0+6,hy-3,hx0+7,hy+(4 if hs!='bob' else 3),hair,pid=p); c.px([(10,int(hy-3)),(21,int(hy-3))],hair,flat=False,pid=p)
            if hs=='dutt': c.ell(hx0,top-1,2.6,2.2,hair); c.px([(9,ey-2),(22,ey-2)],hair,flat=False)
            if hs=='zopf': c.rect(hx0+6,hy+3,hx0+8,by0+5,hair); c.px([(hx0+7,by0+6)],o.get('schleife','#c8302e'))
    # Kopfbedeckung: jede Form deutlich anders
    k=o.get('kopf'); kc=o.get('kopff','#8a3a2a'); kd=tone(hx(kc),-1.2) if k else None
    if k=='tuch':
        p=kappe(kc,hy-2.5); c.px([(x,int(hy-2.5)) for x in range(9,23)],kd,flat=True); c.px([(22,int(hy-1)),(23,int(hy-1)),(23,int(hy)),(24,int(hy)),(24,int(hy+1)),(23,int(hy-2))],kc,flat=False)
        if o.get('punkte'): c.px([(12,int(hy-5)),(16,int(hy-6)),(19,int(hy-4)),(14,int(hy-4))],'#ffffff')
    elif k=='hut': c.rect(hx0-4,hy-9,hx0+4,hy-4,kc); c.rect(hx0-4,hy-5,hx0+4,hy-5,o.get('band','#e8c050'),flat=True); c.rect(hx0-9,hy-4,hx0+9,hy-3,kc)
    elif k=='spitz': c.rect(hx0-8,hy-3,hx0+8,hy-2,kc); c.px([(x,int(hy-3-d)) for d in range(1,8) for x in range(int(hx0-5+d*0.75),int(hx0+6-d*0.75)+1)],kc,flat=False); c.px([(hx0+1,int(hy-11)),(hx0+2,int(hy-10))],kc,flat=False)
    elif k=='stroh': c.rect(hx0-11,hy-3,hx0+11,hy-3,kc); c.rect(hx0-9,hy-4,hx0+9,hy-4,kc); c.rect(hx0-4,hy-7,hx0+4,hy-5,kc); c.px([(x,int(hy-5)) for x in range(12,20)],'#8a3a2a'); c.px([(x,int(hy-3)) for x in range(6,26,3)],kd)
    elif k=='helm': c.ell(hx0,hy-3.2,7.2,4.6,kc); c.rect(hx0-7,hy-2,hx0+7,hy-1,kc); c.rect(hx0,hy-2,hx0,hy+2,kc); c.rect(hx0-7,hy,hx0-6,hy+3,kc); c.rect(hx0+6,hy,hx0+7,hy+3,kc); c.px([(hx0,top-3),(hx0,top-2),(hx0+1,top-3),(hx0-1,top-2)],o.get('busch','#c8302e'),flat=False)
    elif k=='kapuze': c.ell(hx0,hy-1,8,7.6,kc); c.ell(hx0,hy+0.8,5.6,5,sk); c.px([(x,int(hy-4)) for x in range(12,20)],hair,flat=False); c.px([(hx0,int(hy-9)),(hx0+1,int(hy-9))],kc,flat=False)
    elif k=='muetze': p=kappe(kc,hy-3.5,7.2,7.2); c.ell(hx0+3,hy-7.4,3.4,2.2,kc,pid=p); c.rect(hx0-7,hy-3,hx0+7,hy-2,o.get('band',tone(hx(kc),1)),flat=False); c.px([(x,int(hy-3)) for x in range(9,23,2)],kd); c.px([(hx0+6,int(hy-9)),(hx0+7,int(hy-9)),(hx0+6,int(hy-8)),(hx0+7,int(hy-8))],o.get('bommel','#ffffff'),flat=False)
    elif k=='turban': c.ell(hx0,hy-5.2,7.6,4.2,kc); c.rect(hx0-7,hy-3,hx0+7,hy-2,kc); c.line(hx0-6,hy-4,hx0+2,hy-8,kd); c.line(hx0-2,hy-3,hx0+6,hy-7,kd); c.px([(hx0,int(hy-3))],o.get('stein','#3ad0e0')); c.px([(hx0+7,int(hy-1)),(hx0+8,int(hy)),(hx0+8,int(hy+1)),(hx0+8,int(hy+2))],kc,flat=False)
    elif k=='tonsur': c.ell(hx0,hy-5.6,3.6,1.6,sk)
    elif k=='koch': c.rect(hx0-5,hy-5,hx0+5,hy-3,kc); c.ell(hx0-3,hy-7.6,3.4,2.8,kc); c.ell(hx0+3,hy-7.6,3.4,2.8,kc); c.ell(hx0,hy-8.6,3.4,2.8,kc); c.rect(hx0-5,hy-3,hx0+5,hy-3,kd,flat=True)
    elif k=='feder': c.px([(x,int(hy-3-d)) for d in range(1,6) for x in range(int(hx0-5+d*0.9),int(hx0+5-d*0.5)+1)],kc,flat=False); c.rect(hx0-8,hy-3,hx0+7,hy-3,kc); c.rect(hx0-5,hy-4,hx0+5,hy-4,o.get('band','#8a2e2a'),flat=True); c.px([(hx0+4,int(hy-6)),(hx0+5,int(hy-7)),(hx0+6,int(hy-8)),(hx0+7,int(hy-9)),(hx0+7,int(hy-10))],'#f4f0e0',flat=False)
    elif k=='reif': c.rect(hx0-6,hy-4,hx0+6,hy-4,kc,flat=True); c.px([(hx0,int(hy-5))],o.get('stein','#3ad0e0'))
    elif k=='blume': c.px([(hx0+5,int(hy-5)),(hx0+6,int(hy-4)),(hx0+4,int(hy-4)),(hx0+5,int(hy-3))],kc); c.px([(hx0+5,int(hy-4))],'#f0d040')
    aug=o.get('augen','punkt')
    if aug=='froh': c.px([(12,ey),(13,ey-1),(14,ey),(17,ey),(18,ey-1),(19,ey)],'#2a1c1c')
    elif aug=='zu': c.px([(12,ey),(13,ey),(18,ey),(19,ey)],'#2a1c1c')
    else:
        c.px([(13,ey-1),(13,ey),(18,ey-1),(18,ey)],o.get('auge','#2a1c1c'))
    if o.get('wangen',1): c.px([(11,ey+2),(12,ey+2),(19,ey+2),(20,ey+2)],'#f09a8a' if o.get('haut','hell')!='geist' else '#a8d8f0')
    if o.get('mund'): c.px([(15,ey+3),(16,ey+3)],'#8a3a3a')
    if o.get('sommer'): c.px([(12,ey+1),(14,ey+2),(17,ey+2),(19,ey+1)],'#c8784a')
    if o.get('narbe'): c.px([(19,ey-3),(19,ey-2),(20,ey-1),(20,ey)],'#b04a4a')
    if o.get('brille'): c.px([(12,ey-1),(14,ey-1),(12,ey+1),(14,ey+1),(11,ey),(15,ey),(16,ey),(17,ey-1),(19,ey-1),(17,ey+1),(19,ey+1),(20,ey)],o['brille'])
    bt=o.get('bart'); bc=o.get('bartf',hair)
    if bt=='voll': c.ell(hx0,hy+5.2,5.6,2.9,bc); c.px([(10,ey+2),(21,ey+2),(10,ey+1),(21,ey+1)],bc,flat=False); c.px([(15,ey+3),(16,ey+3)],tone(hx(bc),-1.6))
    elif bt=='lang': c.ell(hx0,hy+5.4,5.6,3,bc); c.px([(10,ey+2),(21,ey+2)],bc,flat=False); c.rect(hx0-3,hy+6,hx0+3,by0+5,bc); c.px([(hx0-1,by0+6),(hx0,by0+7),(hx0+1,by0+6),(hx0,by0+6)],bc,flat=False)
    elif bt=='schnauz': c.px([(13,ey+3),(14,ey+2),(15,ey+2),(16,ey+2),(17,ey+2),(18,ey+3)],bc,flat=False)
    elif bt=='stoppel': c.px([(12,ey+3),(14,ey+4),(16,ey+4),(18,ey+4),(19,ey+3),(13,ey+4),(17,ey+3)],tone(hx(sk),-1.2))
    # Werkzeug in der rechten Hand
    w=o.get('ding'); X,Y=int(handx)+1,int(handy)
    if w=='hammer': c.line(X,Y+1,X,Y-9,'#8a5a34'); c.rect(X-2,Y-11,X+2,Y-9,'#7a7e8a')
    elif w=='krug': c.rect(X,Y-4,X+3,Y,'#b8a078'); c.rect(X,Y-5,X+3,Y-5,'#f4f0e0',flat=True); c.px([(X+4,Y-3),(X+4,Y-1)],'#b8a078')
    elif w=='sack': c.ell(X+1,Y+1,2.8,3.2,'#a8845a'); c.px([(X+1,Y-3)],'#6a4a2a')
    elif w=='stock': c.line(X,Y+6,X,Y-8,'#8a5a34'); c.px([(X-1,Y-9),(X,Y-9),(X+1,Y-8)],'#8a5a34')
    elif w=='stab': c.line(X,Y+6,X,Y-13,'#8a5a34'); c.ell(X,Y-15,1.9,2.2,o.get('stein','#6ae0a0')); c.px([(X,Y-16)],'#ffffff')
    elif w=='brot': c.ell(X+1,Y-1,3,2,'#d8a050'); c.px([(X,Y-2),(X+2,Y-2)],'#a86a2a')
    elif w=='gabel': c.line(X,Y+6,X,Y-10,'#8a5a34'); c.px([(X-2,Y-13),(X-2,Y-12),(X-2,Y-11),(X,Y-13),(X,Y-12),(X,Y-11),(X+2,Y-13),(X+2,Y-12),(X+2,Y-11),(X-1,Y-11),(X+1,Y-11)],'#9aa2b2')
    elif w=='rute': c.line(X,Y+2,X+3,Y-14,'#8a5a34'); c.line(X+3,Y-14,X+3,Y-6,'#e8e8f0'); c.px([(X+3,Y-5)],'#e04a4a')
    elif w=='speer': c.line(X,Y+6,X,Y-12,'#8a5a34'); c.px([(X,Y-15),(X,Y-14),(X-1,Y-13),(X,Y-13),(X+1,Y-13)],'#c8d0e0')
    elif w=='rolle': c.rect(X-1,Y-4,X+3,Y,'#f0e4c0'); c.px([(X,Y-3),(X+1,Y-2),(X+2,Y-3)],'#8a6a4a'); c.rect(X-1,Y-5,X+3,Y-5,'#c8a060',flat=True)
    elif w=='axt': c.line(X,Y+3,X,Y-9,'#8a5a34'); c.px([(X+1,Y-10),(X+2,Y-11),(X+2,Y-10),(X+2,Y-9),(X+1,Y-9),(X+3,Y-10)],'#9aa2b2')
    elif w=='besen': c.line(X,Y-2,X,Y-12,'#8a5a34'); c.rect(X-2,Y-1,X+2,Y+4,'#d8b060'); c.px([(X-2,Y+5),(X,Y+5),(X+2,Y+5)],'#a8843a')
    elif w=='linse': c.ell(X+1,Y-4,2.6,2.6,'#d8b048'); c.ell(X+1,Y-4,1.5,1.5,'#bfe8ff',flat=True); c.line(X+1,Y-1,X+1,Y+1,'#8a5a34')
    elif w=='laterne': c.line(X,Y-6,X,Y-3,'#3a3640'); c.rect(X-1,Y-2,X+1,Y+1,'#ffd070'); c.rect(X-1,Y-3,X+1,Y-3,'#3a3640',flat=True); c.rect(X-1,Y+2,X+1,Y+2,'#3a3640',flat=True)
    elif w=='netz': c.line(X,Y+6,X,Y-9,'#8a5a34'); c.px([(X+1,Y-9),(X+2,Y-8),(X+3,Y-7),(X+2,Y-6),(X+1,Y-5),(X+2,Y-7)],'#e8e0d0')
    elif w=='zange': c.line(X,Y+1,X+1,Y-8,'#5a5660'); c.line(X+2,Y+1,X+1,Y-8,'#5a5660'); c.px([(X,Y-10),(X+2,Y-10),(X,Y-9),(X+2,Y-9)],'#5a5660'); c.px([(X+1,Y-11)],'#ff8a2a')
    elif w=='buch': c.rect(X-1,Y-3,X+3,Y+1,o.get('buchf','#7a2a3a')); c.rect(X,Y-2,X+2,Y,'#f0e4c0',flat=True)
    elif w=='ball': c.ell(X+1,Y+1,2.2,2.2,'#e04a4a'); c.px([(X,Y)],'#ffffff')
    elif w=='tasche': c.rect(X-1,Y-1,X+3,Y+3,'#8a5a34'); c.rect(X-1,Y-1,X+3,Y,'#6a4226',flat=True); c.px([(X+1,Y+1)],'#e8c050'); c.line(X,Y-2,hx0+1,by0,'#6a4226')
    im=c.img()
    if o.get('haut')=='geist':
        a=np.array(im); m=a[...,3]>0; a[...,0]=np.where(m,(a[...,0]*0.7+60*0.3).astype(np.uint8),0); a[...,1]=np.where(m,(a[...,1]*0.75+150*0.25).astype(np.uint8),0); a[...,2]=np.where(m,(a[...,2]*0.7+235*0.3).astype(np.uint8),0); im=Image.fromarray(a,'RGBA')
    return im
F={
 'brenna':dict(name='Brenna',rolle='Schmiedin',kleid='#6a5a50',haar='#c0502a',frisur='zopf',kopf='tuch',kopff='#b03a30',punkte=1,schuerze='#3a2e28',aermel='#f4c8a0',ding='hammer',bau='n',sommer=1,schleife='#e8c050'),
 'wirt':dict(name='Wirt',rolle='Gasthaus',kleid='#8a4a32',haar='#3a2a20',frisur='glatze',bart='voll',schuerze='#f0e8d8',ding='krug',bau='dick',augen='froh'),
 'reisender':dict(name='Reisender',rolle='Wanderer',kleid='#4a6a58',haar='#6a5a40',kopf='feder',kopff='#5a4630',umhang='#3a4a40',weste='#3a4a40',ding='tasche',bart='stoppel',bau='schmal'),
 'oma':dict(name='Oma',rolle='Glockenturm',kleid='#7a5a8a',typ='kleid',haar='#d8d8e0',frisur='dutt',tuch='#c8a0c8',ding='stock',bau='alt',augen='froh',brille='#4a4a52'),
 'baeckerin':dict(frisur='locken',name='Bäckerin',rolle='Backstube',kleid='#d87a8a',typ='kleid',haar='#e0b860',kopf='koch',kopff='#f8f4ec',schuerze='#f8f4ec',ding='brot',bau='dick',mund=1),
 'kind':dict(frisur='wild',name='Kind',rolle='Käferkinder',kleid='#4a9ac0',haar='#e8c870',sommer=1,hose='#7a5a3a',ding='ball',bau='kind',mund=1),
 'bauer':dict(name='Bauer',rolle='Hof',kleid='#6a8a42',haar='#8a6a3a',kopf='stroh',kopff='#d8b858',weste='#7a5a34',hose='#5a4a8a',ding='gabel',bart='stoppel',bau='n'),
 'fischer':dict(name='Fischer',rolle='See',kleid='#3a6a9a',haar='#5a5a62',kopf='muetze',kopff='#e8c050',band='#c8a030',bommel='#e8c050',bart='voll',bartf='#8a8a92',weste='#e8c050',ding='rute',bau='n'),
 'lena':dict(kopf='blume',kopff='#e86a8a',name='Lena',rolle='Dorf',kleid='#c07a42',typ='kleid',haar='#8a4222',frisur='zopf',schuerze='#f0e4c8',schleife='#4a9ac0',bau='schmal',mund=1,kette='#4a9ac0'),
 'wache':dict(name='Wache',rolle='Dorftor',kleid='#4a5a8a',typ='ruestung',haar='#2a2a30',kopf='helm',kopff='#9aa2b2',busch='#c8302e',ding='speer',bau='n',bart='schnauz',augen='zu'),
 'mira':dict(name='Mira',rolle='Kartenzeichnerin',kleid='#2e7a7a',haar='#2a2a3a',frisur='zopf',kopf='tuch',kopff='#c84a3a',weste='#8a5a34',ding='rolle',bau='schmal',haut='braun',schleife='#e8c050',mund=1),
 'geistw':dict(name='Geisterwache',rolle='nachts am Dorfplatz',kleid='#4a7aa8',typ='ruestung',platte='#9ac8e8',haar='#d0ecf8',kopf='helm',kopff='#b8dcf0',busch='#e8f8ff',ding='speer',bau='n',haut='geist',augen='zu'),
 'bote':dict(name='Bote',rolle='Frostbriefe',kleid='#4a6a9a',haar='#e8e8f0',kopf='kapuze',kopff='#8a2a2a',umhang='#8a2a2a',ding='tasche',bau='schmal'),
 'meister':dict(name='Arenameister',rolle='Schlackeberge',kleid='#8a3a2a',haar='#2a2020',frisur='glatze',bart='voll',narbe=1,weste='#3a2a24',aermel='#c88a5a',haut='braun',guertel='#e8c050',bau='dick',augen='zu'),
 'vogt':dict(name='Vogt Harro',rolle='Dorfausbau',kleid='#3a4a8a',haar='#b8b0a0',kopf='hut',kopff='#2a3458',band='#e8c050',bart='schnauz',weste='#2a3458',kette='#e8c050',ding='stock',bau='dick',brille='#e8c050'),
 'runa':dict(name='Runa',rolle='Holzfällerlager',kleid='#5a7a3a',haar='#d0802a',frisur='zopf',kopf='tuch',kopff='#8a3a2a',aermel='#f4c8a0',weste='#6a4a2a',ding='axt',bau='n',sommer=1,schleife='#8a3a2a'),
 'odo':dict(frisur='locken',name='Odo',rolle='Holzfäller',kleid='#8a5230',haar='#4a3a2a',bart='voll',weste='#5a3a1a',hose='#4a5a3a',ding='sack',bau='dick'),
 'tobin':dict(name='Tobin',rolle='Müller',kleid='#d8d0b8',haar='#e0d8c8',kopf='muetze',kopff='#f0e8d8',bommel='#f0e8d8',schuerze='#f8f4ec',bart='schnauz',bartf='#e0d8c8',ding='sack',bau='dick',augen='froh'),
 'jorun':dict(name='Jorun',rolle='Älteste, Schilfhafen',kleid='#2e7a7a',typ='kleid',haar='#d0d0d8',frisur='lang',kopf='stroh',kopff='#9a8a52',tuch='#e8e0c8',ding='netz',bau='alt',augen='froh'),
 'pell':dict(frisur='pony',name='Pell',rolle='Fischer, Schilfhafen',kleid='#3a6a9a',haar='#5a4a3a',bart='stoppel',aermel='#f4c8a0',hose='#6a5a3a',weste='#7a8a4a',ding='rute',bau='schmal'),
 'hedda':dict(kopf='tuch',name='Hedda',rolle='Schmelzmeisterin',kleid='#7a4232',haar='#e0d8d0',frisur='dutt',kopff='#3a3640',schuerze='#3a2e28',aermel='#c88a5a',haut='braun',ding='zange',bau='dick'),
 'ruk':dict(frisur='seite',name='Ruk',rolle='Geselle, Schmelzer',kleid='#5a5660',haar='#2a2420',bart='voll',weste='#3a2e28',aermel='#f0b898',haut='rosig',ding='hammer',bau='n'),
 'abt':dict(name='Abt Sevrin',rolle='Kloster am Frostkamm',kleid='#c8702a',typ='robe',haar='#f0ece4',frisur='glatze',bart='lang',tuch='#8a3a2a',ding='stab',stein='#bfe8ff',bau='alt',augen='froh'),
 'ylva':dict(name='Schwester Ylva',rolle='Kloster',kleid='#d8862a',typ='robe',haar='#3a2a20',kopf='kapuze',kopff='#8a3a2a',guertel='#e8c050',ding='laterne',bau='schmal'),
 'halm':dict(frisur='kurz',name='Bruder Halm',rolle='Kloster',kleid='#b8642a',typ='robe',haar='#8a6a4a',kopf='tonsur',guertel='#6a4226',ding='besen',bau='dick',augen='zu',mund=1),
 'zahra':dict(kopf='reif',name='Zahra',rolle='Karawanenmeisterin',kleid='#9a2e3a',typ='kleid',haar='#2a1c14',frisur='lang',kopff='#d8b048',stein='#3ad0e0',kette='#d8b048',tuch='#d8b048',ding='stab',haut='braun',bau='n'),
 'milo':dict(name='Milo',rolle='Linsenschleifer',kleid='#2e5a9a',haar='#d0c8b8',frisur='glatze',bart='voll',schuerze='#8a6a4a',brille='#d8b048',ding='linse',haut='braun',bau='alt'),
 'tarik':dict(frisur='locken',kopf=None,name='Tarik',rolle='Hirte der Dünenböcke',kleid='#d0b080',haar='#3a2a1a',kopff='#f0e8d8',stein='#c8302e',weste='#8a2e3a',hose='#6a4a8a',ding='stock',haut='dunkel',bau='kind',mund=1),
 'corvin':dict(name='Corvin',rolle='Grabwächter',kleid='#3a3642',typ='robe',haar='#b8b0a8',frisur='lang',kopf='spitz',kopff='#2a2630',bart='lang',ding='laterne',bau='alt',haut='blass',augen='zu',wangen=0),
}
if __name__=='__main__':
    D={}
    for k,o in F.items():
        D[k]=[]
        for f in (0,1):
            im=figur(o,f); im.save('folk/%s_%d.png'%(k,f)); b=io.BytesIO(); im.save(b,'PNG'); D[k].append(base64.b64encode(b.getvalue()).decode())
    json.dump(D,open('items/folk.json','w'))
    ks=list(F); S=Image.new('RGB',(10*110,3*150),(104,136,88))
    for i,k in enumerate(ks):
        im=Image.open('folk/%s_0.png'%k).resize((96,96),Image.NEAREST); S.paste(im,((i%10)*110+7,(i//10)*150+10),im)
    S.save('/tmp/folk_neu.png'); print(len(ks))
