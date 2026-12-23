# Gesichter für Gespräche, zweite Fassung (Edo 23.12. 11:23: «etwas realistischer und so, dass sie den momentanen Figuren gerecht werden»).
# Brustbilder 64x64 px (im Spiel 32x32), mit Licht von links oben; Kleidung, Haare und Farben von den Spielfiguren abgenommen.
from PIL import Image, ImageDraw
import json,base64,io,math
O=(24,20,32)
def ton(pal,v): 
    v=max(0,min(0.999,v)); return pal[int(v*len(pal))]
def form(im,inside,pal,licht=None,umriss=True):
    """füllt alle Pixel, für die inside(x,y)->(tiefe 0..1 oder None) gilt, schattiert nach Licht von links oben.
    Edo 11:37 «noch etwas kantig»: Ränder werden 3x3 abgetastet und weich in den Untergrund gemischt."""
    px=im.load(); M=set(); OFF=(-0.33,0.0,0.33)
    for y in range(64):
        for x in range(64):
            n=0; r0=None
            for oy in OFF:
                for ox in OFF:
                    r=inside(x+ox,y+oy)
                    if r is not None:
                        n+=1
                        if r0 is None or (ox==0 and oy==0): r0=r
            if not n: continue
            v=licht(x,y,r0) if licht else r0; c=ton(pal,v); a=n/9.0
            if n>=5: M.add((x,y))
            alt=px[x,y]
            if a>=0.99 or alt[3]==0: px[x,y]=c+(255 if n>=5 else int(255*a),)
            else: px[x,y]=tuple(int(c[i]*a+alt[i]*(1-a)) for i in range(3))+(255,)
    if umriss:
        for (x,y) in list(M):
            for a_,b_ in ((1,0),(-1,0),(0,1),(0,-1)):
                q=(x+a_,y+b_)
                if q not in M and 0<=q[0]<64 and 0<=q[1]<64 and px[q][3]<200: px[q]=O+(max(px[q][3],170),)
    return M
def rund(x,y,ab,breit,steil=1.15):
    """runde Schultern statt gerader Schrägen"""
    if y<ab: return False
    t=min(1.0,(y-ab)/(63.0-ab)); return abs(x-32)<=breit+(63-ab)*steil*math.sin(t*math.pi/2)*0.92
def kegel(x,y,cx,y0,y1,halb,bauch=0.62,neig=0.0):
    """Hut oder Tuch mit gewölbter Flanke statt geradem Dreieck"""
    if y<y0 or y>y1: return False
    t=(y-y0)/(y1-y0); return abs(x-(cx+neig*(1-t)))<=0.8+halb*(t**bauch)
def ell(cx,cy,rx,ry,jaw=0.0):
    def f(x,y):
        dx=(x-cx)/rx; dy=(y-cy)/ry
        if dy>0: dx=dx*(1+jaw*dy*dy)
        d=dx*dx+dy*dy
        return None if d>1 else (dx,dy,d)
    return f
def kugel(x,y,r):
    dx,dy,d=r; return 0.62-0.34*dx-0.22*dy-0.18*d
def rahmen(bg1,bg2):
    im=Image.new('RGBA',(64,64)); d=ImageDraw.Draw(im)
    for y in range(64):
        t=y/63; c=tuple(int(bg1[i]*(1-t)+bg2[i]*t) for i in range(3)); d.line([(0,y),(63,y)],fill=c)
    return im
def fertig(im):
    d=ImageDraw.Draw(im); d.rectangle([0,0,63,63],outline=O); d.rectangle([1,1,62,62],outline=(206,160,66)); d.rectangle([2,2,61,61],outline=O); d.point((1,1),fill=(255,226,140)); d.point((62,1),fill=(255,226,140)); return im
def schicht(base,f):
    L=Image.new('RGBA',(64,64)); f(L,ImageDraw.Draw(L)); base.alpha_composite(L)
def auge(d,x,y,iris,lid=O,w=4,alt=False,weiss=(240,234,226)):
    d.rectangle([x,y,x+w-1,y+1],fill=weiss); d.rectangle([x+1,y,x+2,y+1],fill=iris); d.point((x+1,y),fill=(255,255,255)); d.line([(x-1,y-1),(x+w,y-1)],fill=lid)
    if alt: d.line([(x,y+3),(x+w-1,y+3)],fill=(0,0,0,40))
# ---- Edo 12:14: «Die Augen sind überall gleich, versuche die Charakterzüge in die Gesichter einzubringen» ----
def ein_auge(d,typ,x,y,iris,aussen,lid=O,weiss=(240,234,226)):
    """ein Auge, 4 breit ab x; aussen = -1 (linkes Auge, Aussenseite links) oder +1"""
    xa=x if aussen<0 else x+3; xi=x+3 if aussen<0 else x
    if typ=='gross':
        d.rectangle([x-1,y-1,x+4,y+1],fill=weiss); d.rectangle([x+1,y-1,x+2,y+1],fill=iris); d.point((x+1,y-1),fill=(255,255,255)); d.point((x+2,y),fill=O)
        d.line([(x-1,y-2),(x+4,y-2)],fill=lid); d.point((xa+aussen,y-1),fill=lid)
    elif typ=='schmal':
        d.rectangle([x,y,x+3,y],fill=weiss); d.rectangle([x+1,y,x+2,y],fill=iris); d.line([(x-1,y-1),(x+4,y-1)],fill=lid); d.line([(x,y+1),(x+3,y+1)],fill=(0,0,0,60))
    elif typ=='muede':
        d.rectangle([x,y,x+3,y+1],fill=weiss); d.rectangle([x+1,y,x+2,y+1],fill=iris); d.line([(xi,y-1),(xa,y)],fill=lid); d.line([(x-1,y-1),(x+4,y-1)],fill=lid)
        d.line([(x,y+3),(x+3,y+3)],fill=(0,0,0,55)); d.point((xa,y+2),fill=(0,0,0,55))
    elif typ=='halb':
        d.rectangle([x,y,x+3,y+1],fill=weiss); d.rectangle([x+1,y+1,x+2,y+1],fill=iris); d.rectangle([x-1,y-1,x+4,y],fill=lid); d.point((xa+aussen,y-1),fill=lid); d.point((xa+2*aussen,y-2),fill=lid)
    elif typ=='froh':
        d.line([(x-1,y+1),(x,y),(x+3,y),(x+4,y+1)],fill=lid); d.point((x+1,y-1),fill=lid); d.point((x+2,y-1),fill=lid)
    elif typ=='hohl':
        d.rectangle([x-1,y-1,x+4,y+2],fill=(0,0,0,150)); d.rectangle([x+1,y,x+2,y+1],fill=weiss); d.point((x+1,y),fill=iris)
    elif typ=='wach':
        d.rectangle([x,y-1,x+3,y+1],fill=weiss); d.rectangle([x+1,y-1,x+2,y+1],fill=iris); d.point((x+1,y-1),fill=(255,255,255)); d.line([(x-1,y-2),(x+4,y-2)],fill=lid)
    else:
        d.rectangle([x,y,x+3,y+1],fill=weiss); d.rectangle([x+1,y,x+2,y+1],fill=iris); d.point((x+1,y),fill=(255,255,255)); d.line([(x-1,y-1),(x+4,y-1)],fill=lid)
def augenpaar(d,typ,iris,y=28,lid=O,weiss=(240,234,226)):
    l,r=(typ.split('/')+[typ])[:2] if '/' in typ else (typ,typ)
    ein_auge(d,l,24,y,iris,-1,lid,weiss); ein_auge(d,r,36,y,iris,1,lid,weiss)
def brauen(d,typ,c,y=24,w=1):
    """gerade, streng (innen tief), sanft (innen hoch), hoch (beide gehoben), einehoch (rechte gehoben), buschig"""
    L={'gerade':((23,y),(28,y)),'streng':((23,y-1),(28,y+1)),'sanft':((23,y+1),(28,y-1)),'hoch':((23,y-1),(28,y-2)),'einehoch':((23,y),(28,y)),'buschig':((22,y),(28,y))}[typ]
    R={'gerade':((35,y),(40,y)),'streng':((35,y+1),(40,y-1)),'sanft':((35,y-1),(40,y+1)),'hoch':((35,y-2),(40,y-1)),'einehoch':((35,y-3),(40,y-2)),'buschig':((35,y),(41,y))}[typ]
    d.line(L,fill=c,width=w); d.line(R,fill=c,width=w)
    if typ=='buschig': d.line([(22,y-1),(27,y-1)],fill=c); d.line([(36,y-1),(41,y-1)],fill=c)
def mund(d,typ,lp,y=37):
    if typ=='laecheln': d.line([(29,y),(35,y)],fill=lp); d.point((28,y-1),fill=lp); d.point((36,y-1),fill=lp); d.point((27,y-2),fill=lp+(150,) if len(lp)==3 else lp); d.point((37,y-2),fill=lp+(150,) if len(lp)==3 else lp)
    elif typ=='grimmig': d.line([(29,y),(35,y)],fill=lp); d.point((28,y+1),fill=lp); d.point((36,y+1),fill=lp)
    elif typ=='offen': d.rectangle([28,y-1,36,y+1],fill=(90,36,40)); d.line([(29,y-1),(35,y-1)],fill=(250,246,240)); d.point((27,y-2),fill=lp); d.point((37,y-2),fill=lp); d.line([(29,y+2),(35,y+2)],fill=lp)
    elif typ=='schmunzeln': d.line([(28,y),(35,y)],fill=lp); d.point((36,y-1),fill=lp); d.point((37,y-2),fill=lp)
    elif typ=='klein': d.line([(30,y),(34,y)],fill=lp)
    elif typ=='fest': d.line([(28,y),(36,y)],fill=lp); d.line([(29,y+1),(35,y+1)],fill=(0,0,0,40))
    else: d.line([(28,y),(36,y)],fill=lp); d.point((27,y-1),fill=lp); d.point((37,y-1),fill=lp)
def zug(d,was,haut=(206,150,120)):
    """kleine Eigenheiten: narbe, sommer (Sommersprossen), russ, falten, rot (rote Backen), mal (Muttermal)"""
    if was=='narbe': d.line([(38,22),(41,31)],fill=(150,70,70)); d.point((39,25),fill=(236,190,180)); d.point((40,28),fill=(236,190,180))
    if was=='sommer':
        for x,y in ((25,32),(27,31),(29,32),(35,32),(37,31),(39,32),(32,31)): d.point((x,y),fill=haut)
    if was=='russ':
        for x,y in ((22,35),(23,36),(24,35),(40,31),(41,32),(27,21),(28,22)): d.point((x,y),fill=(40,34,34,170))
    if was=='falten':
        d.line([(26,35),(24,38)],fill=haut); d.line([(38,35),(40,38)],fill=haut); d.line([(21,29),(22,31)],fill=haut); d.line([(42,31),(43,29)],fill=haut); d.line([(26,21),(38,21)],fill=haut)
    if was=='rot': d.rectangle([22,32,26,35],fill=(240,150,140,170)); d.rectangle([38,32,42,35],fill=(226,130,120,170))
    if was=='mal': d.point((38,35),fill=(90,56,44))
HAUT_H=[(150,96,78),(190,132,104),(222,168,134),(240,196,160),(250,216,186)]
HAUT_M=[(104,62,44),(140,88,60),(172,114,78),(198,140,98),(218,164,120)]
HAUT_O=[(170,120,104),(206,156,134),(230,186,160),(244,208,184),(252,226,206)]
def aldric():
    im=rahmen((54,62,96),(30,34,58)); 
    def koerper(L,d):
        R=[(40,50,84),(62,76,116),(90,106,146),(118,134,170),(150,164,194)]
        form(L,lambda x,y:(((x-32)/30),(y-52)/14,0) if rund(x,y,46,13) else None,R,lambda x,y,r:0.55-0.3*r[0]-0.1*r[1])
        d.line([(15,47),(49,47)],fill=(214,168,72)); d.line([(15,48),(49,48)],fill=(150,110,40))
        for x in (12,52): d.line([(x,50),(x+(1 if x>32 else -1)*3,62)],fill=(214,168,72))
    schicht(im,koerper)
    def stab(L,d):
        d.rectangle([54,16,58,63],fill=O); d.rectangle([55,17,57,63],fill=(134,90,50)); d.line([(55,17),(55,63)],fill=(176,126,74)); d.line([(57,20),(57,63)],fill=(96,62,34))
        d.rectangle([53,13,59,17],fill=O); d.rectangle([54,14,58,16],fill=(214,168,72)); d.point((54,14),fill=(255,236,150))
        d.polygon([(56,2),(61,8),(59,14),(53,14),(51,8)],fill=O); d.polygon([(56,4),(59,8),(58,13),(54,13),(53,8)],fill=(96,200,120)); d.polygon([(56,4),(57,8),(55,12),(53,8)],fill=(190,246,204)); d.point((55,6),fill=(255,255,255))
    schicht(im,stab)
    def kopf(L,d):
        form(L,ell(31,25,13,15,0.25),HAUT_H,kugel)
        # Haarkranz, hohe Stirn
        W=[(150,154,172),(190,194,208),(220,222,232),(240,240,246),(255,255,255)]
        form(L,lambda x,y:(((x-31)/15),(y-22)/10,0) if ((x<21 or x>41) and 14<=y<=30 and ((x-31)/15)**2+((y-24)/12)**2<=1) else None,W,lambda x,y,r:0.7-0.35*r[0])
        # Bart
        form(L,lambda x,y:(((x-31)/14),(y-44)/18,0) if (y>=30 and ((x-31)/(14-(max(0,y-44))*0.55 if y>44 else 14))**2<=1 and y<=60-abs(x-31)*0.5) else None,W,lambda x,y,r:0.68-0.36*r[0]-0.1*r[1]+(0.08 if (x*3+y)%5==0 else 0))
        for x in (25,29,33,37): d.line([(x,38),(x+(x-31)//6,52)],fill=(176,180,196))
        d.rectangle([26,32,36,34],fill=(232,234,242)); d.line([(27,35),(35,35)],fill=(150,96,86)); d.line([(22,31),(26,33)],fill=(200,204,216)); d.line([(36,33),(40,31)],fill=(176,180,196))
        # Augenpartie
        d.rectangle([22,22,27,25],fill=(196,140,112)); d.rectangle([34,22,39,25],fill=(176,120,96))
        ein_auge(d,'muede',23,23,(70,96,140),-1); ein_auge(d,'muede',35,23,(70,96,140),1)
        d.line([(21,20),(27,18)],fill=(255,255,255),width=2); d.line([(34,18),(40,20)],fill=(236,236,242),width=2); d.line([(22,18),(26,17)],fill=(255,255,255)); d.line([(35,17),(39,18)],fill=(236,236,242))
        # Nase, Falten, Wangen
        d.line([(31,22),(31,29)],fill=(206,150,120)); d.line([(30,23),(30,28)],fill=(250,216,186)); d.rectangle([29,29,33,30],fill=(206,150,120)); d.point((29,30),fill=(150,96,78)); d.point((33,30),fill=(150,96,78))
        d.line([(24,14),(36,14)],fill=(206,150,120)); d.line([(26,17),(35,17)],fill=(222,168,134)); d.line([(20,27),(22,29)],fill=(190,132,104)); d.line([(40,29),(42,27)],fill=(150,96,78))
        d.rectangle([22,28,25,29],fill=(240,170,160)); d.rectangle([37,28,40,29],fill=(214,140,130))
    schicht(im,kopf); return fertig(im)
def mira():
    im=rahmen((62,92,80),(30,48,44))
    def haar(L,d):
        Hh=[(20,18,30),(34,30,46),(52,46,66),(74,68,92)]
        form(L,lambda x,y:(((x-32)/17),(y-34)/24,0) if (14<=y<=60 and ((x-32)/17)**2+((y-30)/26)**2<=1) else None,Hh,lambda x,y,r:0.5-0.35*r[0]+(0.12 if (x+y*2)%7==0 else 0))
    schicht(im,haar)
    def koerper(L,d):
        T=[(26,74,74),(38,104,100),(54,134,126),(78,160,150)]
        form(L,lambda x,y:(((x-32)/30),0,0) if rund(x,y,47,12) else None,T,lambda x,y,r:0.55-0.35*r[0])
        B=[(84,52,30),(116,76,44),(146,100,60),(172,124,80)]
        for s in (-1,1):
            form(L,lambda x,y,s=s:(((x-32)/30),0,0) if rund(x,y,47,13) and s*(x-32)>=6 else None,B,lambda x,y,r:0.6-0.4*r[0])
        d.polygon([(27,47),(37,47),(32,54)],fill=(206,150,104)); d.line([(27,47),(32,54)],fill=O); d.line([(37,47),(32,54)],fill=O)
    schicht(im,koerper)
    def kopf(L,d):
        d.rectangle([27,40,37,49],fill=O); d.rectangle([28,40,36,49],fill=(172,114,78)); d.rectangle([33,40,36,49],fill=(140,88,60)); d.line([(28,44),(36,44)],fill=(140,88,60))
        form(L,ell(32,29,12,14,0.35),HAUT_M,kugel)
        # Kopftuch
        Rt=[(120,30,28),(160,44,36),(198,62,46),(226,92,66),(246,130,100)]
        form(L,lambda x,y:(((x-32)/15),(y-17)/9,0) if (((x-32)/14.5)**2+((y-20)/11)**2<=1 and y<=22) else None,Rt,lambda x,y,r:0.62-0.34*r[0]-0.25*r[1])
        d.line([(19,21),(45,21)],fill=(120,30,28)); d.line([(19,22),(45,22)],fill=(96,22,22))
        d.polygon([(44,17),(53,14),(55,21),(50,27),(46,22)],fill=O); d.polygon([(45,18),(52,16),(53,21),(50,25),(47,21)],fill=(160,44,36)); d.line([(46,18),(51,17)],fill=(226,92,66))
        d.rectangle([20,23,21,32],fill=(34,30,46)); d.rectangle([43,23,44,34],fill=(20,18,30))
        augenpaar(d,'wach',(58,36,24)); brauen(d,'einehoch',(40,28,24),25)
        d.line([(32,27),(32,33)],fill=(160,104,72)); d.line([(31,28),(31,32)],fill=(218,164,120)); d.rectangle([30,33,34,33],fill=(140,88,60))
        mund(d,'schmunzeln',(120,54,48)); d.line([(29,38),(35,38)],fill=(198,112,96))
        d.rectangle([23,33,26,34],fill=(206,128,104)); d.rectangle([38,33,41,34],fill=(176,104,84))
        for x,y in ((27,31),(29,30),(35,30),(37,31)): d.point((x,y),fill=(160,104,72))
    schicht(im,kopf)
    def karte(L,d):
        d.rectangle([51,40,59,63],fill=O); d.rectangle([52,41,58,63],fill=(232,216,176)); d.line([(52,41),(52,63)],fill=(255,244,214)); d.line([(58,42),(58,63)],fill=(190,170,128)); d.rectangle([52,47,58,48],fill=(160,44,36)); d.ellipse([51,38,59,43],fill=O); d.ellipse([52,39,58,42],fill=(206,188,146))
        for y in (52,56,60): d.line([(54,y),(56,y)],fill=(150,120,84))
    schicht(im,karte); return fertig(im)
def oma():
    im=rahmen((92,72,98),(48,36,58))
    def koerper(L,d):
        V=[(84,56,104),(112,78,134),(142,104,162),(170,134,188)]
        form(L,lambda x,y:(((x-32)/30),0,0) if rund(x,y,47,12) else None,V,lambda x,y,r:0.58-0.36*r[0])
        d.polygon([(26,47),(38,47),(32,53)],fill=(232,222,236)); d.line([(26,47),(32,53)],fill=O); d.line([(38,47),(32,53)],fill=O); d.line([(30,56),(32,58)],fill=(84,56,104)); d.line([(34,56),(32,58)],fill=(84,56,104))
        d.rectangle([54,30,58,63],fill=O); d.rectangle([55,31,57,63],fill=(150,104,62)); d.line([(55,31),(55,63)],fill=(190,140,90)); d.rectangle([50,28,58,32],fill=O); d.rectangle([51,29,57,31],fill=(150,104,62))
    schicht(im,koerper)
    def kopf(L,d):
        G=[(132,134,152),(170,172,188),(204,206,218),(230,232,240),(250,250,254)]
        # runder Dutt oben auf dem Kopf, Haare straff nach oben gekämmt (Edo 11:46: «die Frisur der Oma ist komisch»)
        form(L,ell(32,9,7,6),G,lambda x,y,r:0.7-0.3*r[0]-0.25*r[1])
        d.arc([27,5,37,14],200,330,fill=(250,250,254)); d.line([(30,12),(34,12)],fill=(150,152,170))
        form(L,ell(32,30,13,14,0.28),HAUT_O,kugel)
        form(L,lambda x,y:(((x-32)/15),(y-19)/8,0) if (((x-32)/14.2)**2+((y-23)/11)**2<=1 and y<=24-3.2*math.cos((x-32)/14.0*1.45)) else None,G,lambda x,y,r:0.68-0.32*r[0]-0.2*r[1])
        for x0,x1 in ((22,27),(26,30),(32,32),(38,34),(42,37)): d.line([(x0,21),(x1,14)],fill=(170,172,188))
        d.rectangle([19,23,20,31],fill=(204,206,218)); d.rectangle([44,23,45,31],fill=(150,152,170))
        # Brille mit dunklem Rand
        for x in (25,38):
            d.rectangle([x-4,25,x+3,31],outline=(60,56,70)); d.rectangle([x-3,26,x+2,30],fill=(214,226,236,150)); 
        d.line([(29,27),(33,27)],fill=(60,56,70)); d.line([(18,27),(21,27)],fill=(60,56,70)); d.line([(41,27),(45,27)],fill=(60,56,70))
        ein_auge(d,'froh',23,28,(84,74,96),-1,lid=(70,56,66)); ein_auge(d,'froh',36,28,(84,74,96),1,lid=(70,56,66))
        d.point((22,26),fill=(255,255,255)); d.point((35,26),fill=(255,255,255))
        d.line([(32,29),(32,34)],fill=(206,156,134)); d.rectangle([30,34,34,34],fill=(206,156,134)); d.line([(31,30),(31,33)],fill=(252,226,206))
        mund(d,'laecheln',(170,96,96),38); d.line([(30,39),(34,39)],fill=(230,170,160))
        d.rectangle([22,33,25,34],fill=(240,176,170)); d.rectangle([39,33,42,34],fill=(220,156,150))
        for (a,b) in (((26,35),(24,38)),((38,35),(40,38)),((24,22),(29,22)),((35,22),(40,22))): d.line([a,b],fill=(206,156,134))
    schicht(im,kopf); return fertig(im)
def varek():
    """Edo 12:27: «Varek muss noch besser werden. Der hat ja auch Rüstung an und so»: Plattenpanzer mit Halsberge, Stachelschultern,
    roter Stein in Goldfassung, Umhang mit rotem Futter, zerfetztes Banner mit dem Auge, Dorn hinter dem kahlen Schädel."""
    im=rahmen((62,30,38),(20,12,20)); E=[(12,12,18),(24,24,34),(40,40,54),(60,60,78),(90,90,112),(156,156,178)]
    def banner(L,d):
        d.rectangle([56,3,59,63],fill=O); d.rectangle([57,4,58,63],fill=(104,76,52)); d.line([(57,4),(57,63)],fill=(150,112,76)); d.polygon([(57,0),(61,4),(57,7),(54,4)],fill=O); d.polygon([(57,1),(60,4),(57,6),(55,4)],fill=(206,160,66))
        d.polygon([(39,6),(57,6),(57,34),(53,30),(49,35),(45,29),(41,34),(39,30)],fill=O)
        d.polygon([(40,7),(56,7),(56,31),(53,28),(49,32),(45,27),(41,31),(40,29)],fill=(146,30,34)); d.rectangle([40,7,56,9],fill=(206,62,54)); d.polygon([(52,10),(56,10),(56,31),(53,28),(52,29)],fill=(98,20,28))
        d.ellipse([43,13,53,23],fill=O); d.ellipse([44,14,52,22],fill=(214,120,40)); d.ellipse([46,16,50,20],fill=(255,206,90)); d.rectangle([47,15,48,21],fill=O); d.point((46,16),fill=(255,250,220))
    schicht(im,banner)
    def umhang(L,d):
        R=[(70,14,22),(104,22,30),(140,32,38),(176,48,50)]
        form(L,lambda x,y:(((x-30)/30),0,0) if (y>=40 and abs(x-30)<=26+(y-40)*0.5) else None,R,lambda x,y,r:0.5-0.4*r[0]+(0.15 if x%5==0 else 0))
    schicht(im,umhang)
    def ruest(L,d):
        # Brustpanzer mit Mittelgrat
        form(L,lambda x,y:(((x-30)/22),(y-54)/12,0) if rund(x+2,y,44,13,0.95) else None,E,lambda x,y,r:0.5-0.34*r[0]-0.1*r[1]+(0.1 if abs(x-30)<=1 else 0))
        d.line([(30,48),(30,63)],fill=E[5]); d.line([(31,48),(31,63)],fill=E[0])
        for y in (55,60): d.arc([14,y-8,46,y+4],20,160,fill=E[0])
        # Schulterplatten in zwei Lagen, mit Stacheln
        for s_,cx in ((-1,12),(1,48)):
            form(L,ell(cx,49,11,7),E,lambda x,y,r:0.6-0.3*r[0]-0.35*r[1]); form(L,ell(cx+s_*2,53,10,5),E,lambda x,y,r:0.5-0.3*r[0]-0.3*r[1])
            d.arc([cx-10,43,cx+10,55],200,340,fill=E[5])
            for (bx,by,tx,ty) in ((cx-6*s_,45,cx-9*s_ if s_<0 else cx-3,33),(cx,43,cx+s_*3,31),(cx+6*s_,45,cx+s_*11,35)):
                d.polygon([(bx-2,by),(bx+2,by),(tx,ty)],fill=O); d.line([(bx,by),(tx,ty+1)],fill=E[5]); d.line([(bx+1,by),(tx,ty+2)],fill=E[2])
            for q in (-4,0,4): d.point((cx+q,50),fill=E[5])
        # Halsberge
        form(L,lambda x,y:(((x-30)/11),(y-44)/5,0) if (39<=y<=48 and abs(x-30)<=10+(y-39)*0.5) else None,E,lambda x,y,r:0.62-0.34*r[0]-0.2*r[1])
        d.line([(21,43),(39,43)],fill=E[0]); d.line([(21,42),(39,42)],fill=E[5])
        for x in (23,27,33,37): d.point((x,45),fill=E[5])
        # roter Stein in Goldfassung, Gurt
        d.polygon([(30,46),(36,51),(30,58),(24,51)],fill=O); d.polygon([(30,47),(35,51),(30,57),(25,51)],fill=(206,160,66)); d.polygon([(30,49),(33,51),(30,55),(27,51)],fill=(214,40,36)); d.point((29,50),fill=(255,170,150)); d.point((30,53),fill=(120,14,20))
        d.rectangle([18,60,42,62],fill=O); d.rectangle([19,60,41,61],fill=(206,160,66)); d.line([(19,60),(41,60)],fill=(255,226,140))
    schicht(im,ruest)
    def kopf(L,d):
        # Dorn hinter dem Schädel
        K=[(104,96,90),(142,134,122),(178,170,152),(206,200,182),(230,226,212)]
        form(L,ell(30,26,12,13.5,0.55),K,kugel)
        # Dorn mitten auf dem Schädel, wie bei der Figur (Edo 12:29)
        d.polygon([(30,2),(34,13),(26,13)],fill=O); d.polygon([(30,4),(32,12),(28,12)],fill=E[3]); d.line([(30,4),(29,11)],fill=E[5]); d.line([(31,7),(31,11)],fill=E[1]); d.rectangle([26,12,34,14],fill=O); d.rectangle([27,12,33,13],fill=E[4])
        # Risse, Schläfenschatten
        d.line([(26,15),(25,18),(27,20)],fill=K[1]); d.line([(35,15),(36,19)],fill=K[1]); d.line([(19,24),(21,30)],fill=K[1]); d.line([(41,24),(39,30)],fill=K[0])
        # Augenhöhlen mit Glut
        for x in (24,35):
            d.polygon([(x-4,21),(x+3,21),(x+4,25),(x+2,28),(x-2,28),(x-4,25)],fill=O); d.rectangle([x-1,23,x+1,25],fill=(176,30,30)); d.rectangle([x-1,24,x,25],fill=(255,110,50)); d.point((x-1,24),fill=(255,226,150))
        d.line([(19,20),(27,22)],fill=K[0],width=2); d.line([(32,22),(41,20)],fill=K[0],width=2)
        d.polygon([(30,26),(32,31),(28,31)],fill=O); d.point((30,29),fill=(70,56,56))
        # Wangenknochen, Kiefer, Zähne
        d.line([(21,30),(24,33)],fill=K[1]); d.line([(39,30),(36,33)],fill=K[0])
        d.rectangle([24,34,36,37],fill=O)
        for x in range(25,36,2): d.rectangle([x,34,x,35],fill=K[4]); d.rectangle([x,36,x,37],fill=K[2])
        d.line([(24,38),(36,38)],fill=K[1]); d.line([(26,39),(34,39)],fill=K[0])
    schicht(im,kopf); return fertig(im)
ALLE={'aldric':aldric,'mira':mira,'oma':oma,'varek':varek}
if __name__=='__main__':
    D={}; S=Image.new('RGB',(4*290+20,440),(24,20,30)); dd=ImageDraw.Draw(S)
    for i,(k,f) in enumerate(ALLE.items()):
        im=f(); im.save('items/gesicht2_%s.png'%k); b=io.BytesIO(); im.save(b,'PNG'); D[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
        g=im.resize((256,256),Image.NEAREST); S.paste(g,(20+i*290,16),g)
        sp=Image.open('/home/claude/test/spr_%s.png'%k).convert('RGBA'); sp=sp.resize((sp.size[0]*4,sp.size[1]*4),Image.NEAREST); S.paste(sp,(20+i*290+60,285),sp)
    json.dump(D,open('items/gesichter.json','w')); S.save('/tmp/gesichter2.png')
