# Gesichter für ALLE Figuren (Edo 23.12. 11:51: «kannst du bitte wirklich alle machen?»).
# Die zehn Hauptfiguren kommen aus gesichter2.py/gesichter3.py; alle übrigen baut der Baukasten unten nach den Spielfiguren
# (Haut, Haare, Kopfbedeckung, Bart, Brille, Kleidung von der kleinen Figur abgenommen). Ergebnis: items/gesichter.json.
from PIL import Image, ImageDraw
import json,base64,io,math
from gesichter2 import *
import gesichter2 as G2, gesichter3 as G3
def pal(c,n=5,lo=0.5,hi=1.28):
    return [tuple(max(0,min(255,int(v*(lo+(hi-lo)*i/(n-1))))) for v in c) for i in range(n)]
HAUT={'h':HAUT_H,'m':HAUT_M,'o':HAUT_O,'d':[(70,42,30),(98,60,42),(124,80,56),(148,100,72),(170,120,90)],'b':[(214,150,120),(232,176,146),(244,198,170),(250,214,190),(255,228,208)]}
def kappe(L,p,y1=22,rx=14.5,ry=11,licht=None):
    return form(L,lambda x,y:(((x-32)/15),(y-17)/9,0) if (((x-32)/rx)**2+((y-20)/ry)**2<=1 and y<=y1) else None,p,licht or (lambda x,y,r:0.62-0.34*r[0]-0.22*r[1]))
def baue(p):
    im=rahmen(*p.get('bg',((70,84,100),(34,40,56)))); H=HAUT[p.get('haut','h')]; hp=pal(p['haar']) if p.get('haar') else None; kl=pal(p.get('kleid',(90,90,110)),4,0.55,1.25)
    hut=p.get('hut'); hc=pal(p['hutf'],4,0.55,1.3) if p.get('hutf') else None; jaw=p.get('kinn',0.3)
    def hinten(L,d):
        for k in p.get('dinge',()): hinten_ding(d,k)
        if p.get('schwert'):   # auf dem Rücken: Griff und Parierstange ragen schräg hinter der Schulter hervor (Edo 12:20)
            d.line([(41,52),(55,24)],fill=O,width=6); d.line([(41,52),(55,24)],fill=(120,84,50),width=3); d.line([(42,50),(55,25)],fill=(170,126,80))
            d.ellipse([52,19,59,26],fill=O); d.ellipse([53,20,58,25],fill=(214,168,72)); d.point((54,21),fill=(255,236,150))
            d.line([(40,36),(54,43)],fill=O,width=5); d.line([(41,36),(53,42)],fill=(190,196,210),width=2); d.line([(41,36),(52,41)],fill=(240,244,250))
        if p.get('frisur')=='lang': form(L,lambda x,y:(((x-32)/17),0,0) if (14<=y<=60 and ((x-32)/17)**2+((y-30)/28)**2<=1) else None,hp,lambda x,y,r:0.5-0.36*r[0]+(0.12 if (x+y*2)%7==0 else 0))
        if hut=='kapuze': form(L,lambda x,y:(((x-32)/18),(y-28)/20,0) if (((x-32)/17.5)**2+((y-27)/20)**2<=1) else None,hc,lambda x,y,r:0.5-0.36*r[0]-0.1*r[1])
    schicht(im,hinten)
    def koerper(L,d):
        G3.schulter(L,kl,breit=p.get('breit',12))
        if p.get('weste'):
            w=pal(p['weste'],4,0.55,1.25)
            for s in (-1,1): form(L,lambda x,y,s=s:(((x-32)/30),0,0) if rund(x,y,47,13) and s*(x-32)>=6 else None,w,lambda x,y,r:0.6-0.4*r[0])
        if p.get('schuerze'):
            a=pal(p['schuerze'],4,0.7,1.08); form(L,lambda x,y:(((x-32)/12),0,0) if (y>=51 and abs(x-32)<=10) else None,a,lambda x,y,r:0.7-0.3*r[0]); d.line([(23,47),(23,51)],fill=a[1]); d.line([(41,47),(41,51)],fill=a[0])
        if p.get('kragen'):
            g=pal(p['kragen'],4,0.6,1.25); form(L,lambda x,y:(((x-32)/14),0,0) if (47<=y<=52 and abs(x-32)<=12-(y-47)*1.3) else None,g,lambda x,y,r:0.62-0.36*r[0])
        if p.get('schal'):
            Sc=pal(p['schal'],4,0.62,1.25); form(L,lambda x,y:(((x-32)/18),(y-48)/6,0) if (43<=y<=53 and abs(x-32)<=15+(y-43)*0.4) else None,Sc,lambda x,y,r:0.62-0.34*r[0]-0.2*r[1]+(0.2 if (x//4)%2==0 else 0))
        if p.get('riemen'): d.line([(22,47),(42,63)],fill=O,width=4); d.line([(22,47),(42,63)],fill=p['riemen'],width=2)
        if p.get('ruestung'):
            for y in (52,57): d.line([(18,y),(46,y)],fill=kl[0])
            for x in (24,32,40): d.point((x,54),fill=kl[3])
    schicht(im,koerper)
    def kopf(L,d):
        if not p.get('schal'): G3.hals(d,H[2],H[1])
        form(L,ell(32,29,12,14,jaw),H,kugel); fr=p.get('frisur')
        if hp and fr=='kahl': form(L,lambda x,y:(((x-32)/15),0,0) if ((x<21 or x>43) and 23<=y<=33 and abs(x-32)<=14.5) else None,hp,lambda x,y,r:0.66-0.36*r[0])
        if hp and fr in('kurz','lang','struppig','locken') and hut not in('kapuze','helm'):
            kappe(L,hp,y1=p.get('stirn',21),licht=lambda x,y,r:0.6-0.34*r[0]-0.22*r[1]+(0.1 if (x*2+y)%6==0 else 0))
            if fr=='lang': d.rectangle([20,22,21,34],fill=hp[2]); d.rectangle([43,22,44,36],fill=hp[0])
            if fr=='kurz': d.rectangle([20,21,21,26],fill=hp[2]); d.rectangle([43,21,44,27],fill=hp[0])
            if fr=='struppig':
                for (bx,by,tx,ty,w) in ((21,15,15,9,3.6),(27,12,25,5,3.8),(34,11,37,4,3.8),(41,14,47,8,3.6)):
                    form(L,G3_strahl(bx,by,tx,ty,w),hp,lambda x,y,r:0.62-0.3*r[0]+0.2*r[1])
            if fr=='locken':
                for cx,cy in ((21,17),(25,12),(31,10),(37,11),(42,15),(45,20),(19,22)): form(L,ell(cx,cy,4,4),hp,lambda x,y,r:0.62-0.3*r[0]-0.3*r[1])
        # Kopfbedeckungen
        if hut=='bandana':
            kappe(L,hc); d.line([(19,22),(45,22)],fill=hc[0])
            if p.get('tupfen'):
                for x,y in ((23,14),(29,11),(36,12),(41,16),(26,18),(34,17)): d.rectangle([x,y,x+1,y+1],fill=(250,240,230))
            d.polygon([(44,17),(53,14),(55,21),(50,27),(46,22)],fill=O); d.polygon([(45,18),(52,16),(53,21),(50,25),(47,21)],fill=hc[1])
        if hut=='kapuze':
            form(L,lambda x,y:(((x-32)/15),(y-17)/9,0) if (((x-32)/14.8)**2+((y-21)/12.5)**2<=1 and (y<=18+2.5*abs((x-32)/14.0)**2*4 or abs(x-32)>=11)) and y<=36 else None,hc,lambda x,y,r:0.62-0.34*r[0]-0.2*r[1])
            form(L,kegel_f(32,6,11,4,0.8),hc,lambda x,y,r:0.6)
        if hut=='stroh':
            form(L,ell(32,14,10,8),hc,lambda x,y,r:0.66-0.3*r[0]-0.25*r[1]); form(L,ell(32,20,24,3.6),hc,lambda x,y,r:0.7-0.3*r[0]+(0.12 if x%3==0 else 0)); d.line([(23,17),(41,17)],fill=p.get('band',hc[0]))
        if hut=='spitz':
            form(L,lambda x,y:(((x-32)/14),(y-12)/12,0) if kegel(x,y,33,p.get('spitze',3),21,11.5,0.7,p.get('neig',1.5)) else None,hc,lambda x,y,r:0.56-0.4*r[0]-0.08*r[1])
            form(L,ell(32,22,p.get('krempe',22),2.8),hc,lambda x,y,r:0.6-0.4*r[0]); d.line([(22,19),(43,19)],fill=p.get('band',hc[0]))
        if hut=='hut':
            form(L,lambda x,y:(((x-32)/12),(y-13)/7,0) if (abs(x-32)<=11.5-0.12*(20-y) and 8<=y<=20 and ((x-32)/12.5)**6+((y-15)/7.5)**6<=1) else None,hc,lambda x,y,r:0.6-0.36*r[0]-0.2*r[1])
            form(L,ell(32,21,p.get('krempe',20),3),hc,lambda x,y,r:0.6-0.4*r[0]); d.line([(21,18),(43,18)],fill=p.get('band',hc[0])); d.line([(21,17),(43,17)],fill=p.get('band',hc[0]))
        if p.get('feder'):
            d.line([(41,16),(50,3)],fill=O,width=4); d.line([(41,16),(50,3)],fill=p['feder'],width=2); d.line([(44,12),(50,4)],fill=(255,255,255))
        if hut=='koch':
            W=pal((236,232,226),4,0.72,1.08)
            for cx,cy,rx,ry in ((24,10,7,7),(32,7,8,8),(40,10,7,7)): form(L,ell(cx,cy,rx,ry),W,lambda x,y,r:0.72-0.3*r[0]-0.25*r[1])
            form(L,lambda x,y:(0,0,0) if (15<=y<=20 and abs(x-32)<=13) else None,W,lambda x,y,r:0.66-0.02*(x-32))
        if hut=='zipfel':
            W=pal((236,232,226),4,0.72,1.08); kappe(L,W,y1=21)
            form(L,G3_strahl(36,12,50,16,5.5),W,lambda x,y,r:0.7-0.2*r[1]); form(L,ell(51,18,3,3),W,lambda x,y,r:0.8); d.line([(19,21),(45,21)],fill=W[0])
        if hut=='helm':
            E=pal((150,156,172),5,0.5,1.3); form(L,lambda x,y:(((x-32)/15),(y-16)/10,0) if (((x-32)/14.8)**2+((y-20)/13)**2<=1 and y<=23) else None,E,lambda x,y,r:0.62-0.36*r[0]-0.22*r[1])
            d.rectangle([17,22,47,24],fill=O); d.rectangle([18,22,46,23],fill=E[3]); d.rectangle([30,22,34,32],fill=O); d.rectangle([31,22,33,31],fill=E[2]); d.line([(31,22),(31,31)],fill=E[4])
            d.rectangle([19,24,21,34],fill=E[2]); d.rectangle([43,24,45,34],fill=E[0])
            if p.get('busch'): form(L,ell(32,5,3,4),pal(p['busch'],4),lambda x,y,r:0.6-0.3*r[0])
        if hut=='muetze':
            kappe(L,hc,y1=20); form(L,ell(27,21,10,2.4),hc,lambda x,y,r:0.4)
        if p.get('reif'):
            d.rectangle([18,19,46,21],fill=O); d.rectangle([19,19,45,20],fill=p['reif'])
        if p.get('blume'): 
            for a_,b_ in ((43,20),(45,18),(45,22),(47,20)): d.rectangle([a_,b_,a_+1,b_+1],fill=p['blume'])
            d.rectangle([45,20,46,21],fill=(255,230,120))
        # Gesicht
        br=p.get('braue',hp[1] if hp else (90,70,60)); n0,n1=H[1],H[4]
        augenpaar(d,p.get('blick','froh' if p.get('zu') else 'normal'),p.get('auge',(70,50,40)))
        brauen(d,p.get('br','gerade'),br,24,p.get('brauew',1))
        d.line([(32,27),(32,33)],fill=n0); d.line([(31,28),(31,32)],fill=n1); d.rectangle([30,33,34,33],fill=n0)
        if not p.get('bart') in('voll','lang','schnauz'):
            mund(d,p.get('mund','offen' if p.get('lacht') else 'neutral'),p.get('lippe',(170,96,96)))
        d.rectangle([23,33,26,34],fill=p.get('wange',(240,176,170))); d.rectangle([38,33,41,34],fill=tuple(max(0,c-20) for c in p.get('wange',(240,176,170))))
        for z in tuple(p.get('zug',()))+tuple(p.get('zug2',())): zug(d,z,H[1])
        # Bart
        b=p.get('bart'); bp=pal(p.get('bartf',p.get('haar',(120,90,70))))
        if b in('voll','lang'):
            tief=56 if b=='lang' else 47
            form(L,lambda x,y:(((x-32)/13),(y-42)/10,0) if (y>=33 and y<=tief-abs(x-32)*0.45 and abs(x-32)<=12.5-(max(0,y-40))*0.35 and not (35<=y<=36 and abs(x-32)<=3)) else None,bp,lambda x,y,r:0.6-0.34*r[0]-0.08*r[1]+(0.1 if (x*3+y)%5==0 else 0))
            d.line([(29,36),(35,36)],fill=(120,60,56)); d.rectangle([27,34,37,34],fill=bp[3])
        if b=='schnauz':
            form(L,lambda x,y:(((x-32)/8),0,0) if (34<=y<=37 and abs(x-32)<=7+(y-34)*0.6 and not (y>=36 and abs(x-32)<=1)) else None,bp,lambda x,y,r:0.66-0.3*r[0]); d.line([(29,39),(35,39)],fill=(150,80,76))
        if b=='stoppel':
            for y in range(34,42):
                for x in range(22,43):
                    if (x*7+y*5)%4==0 and ((x-32)/11.0)**2+((y-34)/9.0)**2<=1 and not (36<=y<=38 and abs(x-32)<=5): d.point((x,y),fill=bp[1]+(150,))
        g=p.get('brille')
        if g:
            for x in (25,37): d.ellipse([x-4,24,x+4,32],outline=g)
            d.line([(29,27),(33,27)],fill=g); d.line([(18,27),(21,27)],fill=g); d.line([(41,27),(45,27)],fill=g)
    schicht(im,kopf)
    schicht(im,lambda L,d:[(halte_ding(d,k,H[2]),vorn_ding(d,k)) for k in p.get('dinge',())])
    if p.get('geist'):
        leer=rahmen(*p.get('bg')); lp=leer.load(); px=im.load()
        for y in range(3,61):
            for x in range(3,61):
                r,g,b,a=px[x,y]
                if (r,g,b)==lp[x,y][:3]: continue
                l=(r*0.3+g*0.5+b*0.2)/255.0
                if p.get('schal') and 43<=y<=54 and r>g+40 and r>b+40: continue   # der Schal bleibt orange-rot (nur wer einen trägt; Edo 12:18: kein «Halsband» beim Grabgeist)
                c=(int(70+160*l),int(120+125*l),int(176+79*l)); h=lp[x,y]
                px[x,y]=tuple(int(c[i]*0.86+h[i]*0.14) for i in range(3))+(255,)
    return fertig(im)
def G3_strahl(bx,by,tx,ty,w):
    def f(x,y):
        dx,dy=tx-bx,ty-by; L2=dx*dx+dy*dy; q=((x-bx)*dx+(y-by)*dy)/L2
        if q<-0.1 or q>1: return None
        q=max(0,q); d=math.hypot(x-(bx+dx*q),y-(by+dy*q))
        return ((x-32)/16.0,q,0) if d<=w*(1-q)**0.75+0.3 else None
    return f
def kegel_f(cx,y0,y1,halb,bauch):
    return lambda x,y:((x-cx)/8.0,0,0) if kegel(x,y,cx,y0,y1,halb,bauch) else None
# ---- Edo 12:20: «Kannst du alle so detailliert wie Falk machen?» Werkzeug, Schmuck und Eigenheiten je Figur ----
HOLZ=(124,84,50); HOLZH=(176,128,80); EISEN=(170,176,192); EISENH=(232,236,244); GOLD=(214,168,72); GOLDH=(255,232,150)
def stange(d,x0,y0,x1,y1,c=HOLZ,h=HOLZH,w=3):
    d.line([(x0,y0),(x1,y1)],fill=O,width=w+3); d.line([(x0,y0),(x1,y1)],fill=c,width=w); d.line([(x0-1,y0),(x1-1,y1)],fill=h)
def faust(d,x,y,haut):
    d.rectangle([x-3,y-2,x+3,y+3],fill=O); d.rectangle([x-2,y-1,x+2,y+2],fill=haut); d.line([(x-2,y),(x+2,y)],fill=tuple(max(0,c-40) for c in haut))
def hinten_ding(d,k):
    """nur was die Figur wirklich auf dem Rücken trägt"""
    if k=='rucksack':
        d.rounded_rectangle([6,8,58,40],6,fill=O); d.rounded_rectangle([7,9,57,39],5,fill=(124,96,60)); d.rectangle([7,9,57,13],fill=(90,66,40)); d.line([(7,24),(57,24)],fill=(90,66,40))
        d.ellipse([3,26,12,36],fill=O); d.ellipse([4,27,11,35],fill=(150,156,172)); d.rectangle([52,4,58,12],fill=O); d.rectangle([53,5,57,11],fill=(255,196,84))
def halte_ding(d,k,haut):
    """was die Figur in der Hand hält: ganz VOR dem Körper, rechts am Bildrand, mit Faust am Stiel (Edo 12:25)"""
    X=57; STIEL=('gabel','angel','besen','harpune','speer','hammer','stock')
    if k in STIEL:
        oben={'gabel':16,'angel':5,'besen':18,'harpune':14,'speer':14,'hammer':22,'stock':12}[k]
        stange(d,X,63,X,oben,w=2)
    if k=='gabel':
        for x in (X-4,X,X+4): d.line([(x,5),(x,16)],fill=O,width=3); d.line([(x,6),(x,16)],fill=EISEN)
        d.line([(X-5,16),(X+5,16)],fill=O,width=3); d.line([(X-4,16),(X+4,16)],fill=EISENH)
    if k=='angel':
        d.line([(X,5),(X-5,26)],fill=(220,220,230)); d.ellipse([X-8,26,X-3,31],fill=O); d.rectangle([X-7,27,X-4,30],fill=(214,60,50)); d.point((X-7,27),fill=(255,255,255))
    if k=='besen':
        d.polygon([(X-5,18),(X+4,18),(X+4,5),(X-5,5)],fill=O); d.polygon([(X-4,17),(X+3,17),(X+3,6),(X-4,6)],fill=(206,170,84))
        for x in (X-3,X-1,X+1): d.line([(x,7),(x,16)],fill=(150,116,50))
        d.line([(X-4,17),(X+3,17)],fill=(120,60,40),width=2)
    if k in('harpune','speer'):
        d.polygon([(X,3),(X+4,14),(X-4,14)],fill=O); d.polygon([(X,6),(X+2,13),(X-2,13)],fill=EISENH if k=='harpune' else EISEN); d.line([(X-1,8),(X-1,12)],fill=EISENH)
        if k=='speer': d.rectangle([X-2,14,X+2,16],fill=(176,50,44))
    if k=='hammer':
        d.rectangle([X-6,13,X+4,22],fill=O); d.rectangle([X-5,14,X+3,21],fill=(112,118,134)); d.rectangle([X-5,14,X+3,15],fill=EISENH); d.rectangle([X+1,16,X+3,21],fill=(76,82,98))
    if k=='stock': d.rectangle([X-2,10,X+2,13],fill=O); d.rectangle([X-1,11,X+1,12],fill=HOLZH)
    if k in STIEL: faust(d,X,50,haut)
    if k=='axt':   # kurze Axt, tief in der Hand wie bei der Figur
        stange(d,X,63,X,40,w=2); d.polygon([(X-6,41),(X,39),(X,48),(X-6,46)],fill=O); d.polygon([(X-5,42),(X-1,40),(X-1,46),(X-5,45)],fill=EISEN); d.line([(X-5,42),(X-5,45)],fill=EISENH); faust(d,X,54,haut)
    if k=='schild':
        d.polygon([(3,36),(19,36),(19,53),(11,62),(3,53)],fill=O); d.polygon([(5,38),(17,38),(17,52),(11,59),(5,52)],fill=(150,170,200)); d.line([(11,39),(11,58)],fill=(232,100,50),width=2); d.line([(6,46),(16,46)],fill=(232,100,50),width=2)
    if k=='schieber':
        d.line([(46,58),(60,58)],fill=O,width=5); d.line([(46,58),(60,58)],fill=HOLZ,width=2); d.polygon([(56,52),(62,58),(56,63)],fill=O); d.polygon([(57,54),(61,58),(57,61)],fill=HOLZH); faust(d,47,58,haut)
    if k=='tasche':   # Umhängetasche an der Hüfte
        d.rounded_rectangle([42,50,58,63],3,fill=O); d.rounded_rectangle([43,51,57,63],2,fill=(150,104,62)); d.rectangle([43,51,57,54],fill=(116,78,44)); d.rectangle([49,54,51,57],fill=GOLD)
    if k=='kiste':    # Halm trägt eine Kiste vor sich
        d.rectangle([14,50,44,63],fill=O); d.rectangle([15,51,43,63],fill=(170,104,50)); d.rectangle([15,51,43,53],fill=(206,140,76)); d.line([(15,57),(43,57)],fill=(116,66,30)); d.rectangle([27,55,31,59],fill=GOLD); faust(d,14,56,haut); faust(d,44,56,haut)
    if k=='muenze': d.ellipse([6,48,14,56],fill=O); d.ellipse([7,49,13,55],fill=GOLD); d.point((9,50),fill=GOLDH); faust(d,10,58,haut)
def vorn_ding(d,k):
    if k=='krug':
        d.rounded_rectangle([46,47,59,63],2,fill=O); d.rectangle([47,48,58,63],fill=(150,110,70)); d.rectangle([47,48,49,63],fill=(196,150,100)); d.line([(47,53),(58,53)],fill=(90,64,40)); d.line([(47,59),(58,59)],fill=(90,64,40))
        d.rounded_rectangle([45,43,60,49],3,fill=O); d.rounded_rectangle([46,44,59,48],2,fill=(250,246,236)); d.rectangle([48,45,52,46],fill=(255,255,255)); d.arc([56,50,62,60],270,90,fill=O,width=3)
    if k=='lupe':
        d.line([(50,62),(54,54)],fill=O,width=5); d.line([(50,62),(54,54)],fill=HOLZ,width=2); d.ellipse([48,40,62,54],fill=O); d.ellipse([49,41,61,53],fill=GOLD); d.ellipse([51,43,59,51],fill=(170,214,236)); d.ellipse([52,44,55,47],fill=(240,250,255))
    if k=='brief':
        d.rectangle([46,49,61,60],fill=O); d.rectangle([47,50,60,59],fill=(244,238,220)); d.line([(47,50),(53,55)],fill=(190,180,150)); d.line([(60,50),(54,55)],fill=(190,180,150)); d.rectangle([52,53,55,56],fill=(190,50,44))
    if k=='sack':
        d.rounded_rectangle([45,46,62,63],5,fill=O); d.rounded_rectangle([46,47,61,63],4,fill=(206,180,130)); d.rectangle([50,44,57,48],fill=O); d.rectangle([51,45,56,47],fill=(170,140,96)); d.line([(49,52),(58,52)],fill=(170,140,96)); d.rectangle([47,49,49,62],fill=(232,212,170))
    if k=='windrad':
        d.line([(54,63),(54,46)],fill=O,width=3); d.line([(54,63),(54,46)],fill=HOLZH)
        for (a,b,c) in (((54,46),(46,42),(52,38)),((54,46),(58,38),(62,44)),((54,46),(62,50),(56,54)),((54,46),(50,54),(46,48))): d.polygon([a,b,c],fill=(214,60,50),outline=O)
        d.rectangle([53,45,55,47],fill=GOLDH)
    if k=='laterne':
        d.rectangle([49,44,60,61],fill=O); d.rectangle([50,45,59,60],fill=(70,60,44)); d.rectangle([52,47,57,58],fill=(255,196,84)); d.rectangle([53,50,56,57],fill=(255,240,180)); d.arc([51,38,58,46],180,360,fill=O,width=2)
    if k=='buch':
        d.rectangle([45,48,61,62],fill=O); d.rectangle([46,49,60,61],fill=(120,60,50)); d.rectangle([46,49,48,61],fill=(84,40,36)); d.rectangle([51,52,57,53],fill=GOLD); d.rectangle([51,56,57,56],fill=GOLD)
    if k=='tuch':
        d.polygon([(12,46),(22,46),(24,60),(10,60)],fill=O); d.polygon([(13,47),(21,47),(23,59),(11,59)],fill=(244,240,232)); d.line([(14,50),(21,50)],fill=(190,60,50)); d.line([(13,55),(22,55)],fill=(190,60,50))
    if k=='kette': d.arc([24,42,40,56],10,170,fill=GOLD,width=1); d.ellipse([30,53,34,57],fill=O); d.rectangle([31,54,33,56],fill=GOLDH)
    if k=='anhaenger': d.arc([25,42,39,54],10,170,fill=(90,80,70)); d.rectangle([30,52,34,56],fill=O); d.rectangle([31,53,33,55],fill=(80,190,220))
    if k=='perlen':
        for i,(x,y) in enumerate(((24,48),(26,51),(29,53),(32,54),(35,53),(38,51),(40,48))): d.rectangle([x,y,x+1,y+1],fill=(120,70,40) if i%2 else (176,120,70))
    if k=='ohrring': d.rectangle([19,33,20,36],fill=GOLD); d.point((19,33),fill=GOLDH)
    if k=='halstuch': d.polygon([(24,46),(40,46),(32,56)],fill=O); d.polygon([(25,46),(39,46),(32,54)],fill=(190,60,50)); d.point((30,48),fill=(250,240,230)); d.point((34,49),fill=(250,240,230))
    if k=='goldzahn': d.point((31,36),fill=GOLDH)
    if k=='flicken': d.rectangle([38,54,43,59],fill=(206,170,84)); d.rectangle([38,54,43,59],outline=(120,84,40))
    if k=='amtskette':
        for i,(x,y) in enumerate(((22,49),(25,52),(28,54),(31,55),(34,54),(37,52),(40,49))): d.rectangle([x,y,x+2,y+1],fill=GOLD if i%2 else GOLDH)
        d.ellipse([29,56,35,62],fill=O); d.ellipse([30,57,34,61],fill=GOLDH)
    if k=='schulterplatte':
        for x in (12,44): d.ellipse([x,44,x+10,52],fill=O); d.ellipse([x+1,45,x+9,51],fill=EISEN); d.arc([x+1,45,x+9,51],200,300,fill=EISENH)
BR=(110,74,44); BL=(226,186,96); GR=(150,150,158); SW=(40,34,36); WS=(232,232,238)
DEF={
 'baeckerin':dict(dinge=('schieber',),blick='froh',br='hoch',mund='laecheln',zug=('rot',),bg=((120,84,90),(60,40,50)),haar=BL,frisur='kurz',hut='koch',kleid=(206,110,140),schuerze=(244,240,232),auge=(80,110,150)),
 'bauer':dict(zug2=('falten','rot'),dinge=('gabel',),blick='schmal',br='gerade',mund='neutral',zug=('falten',),bg=((88,110,70),(40,54,40)),haar=BR,frisur='kurz',hut='stroh',hutf=(206,170,84),band=(120,84,40),bart='stoppel',kleid=(96,132,70),weste=(116,80,48)),
 'bote':dict(zug2=('sommer',),dinge=('tasche',),blick='wach',br='hoch',mund='klein',bg=((90,96,120),(40,44,64)),haar=(150,60,40),frisur='kurz',hut='kapuze',hutf=(160,44,44),kleid=(70,110,160),riemen=(140,96,56),auge=(60,90,120)),
 'fischer':dict(dinge=('angel',),blick='muede',br='buschig',zug=('falten',),bg=((70,110,130),(30,54,70)),haar=GR,frisur='kurz',hut='spitz',hutf=(214,176,60),krempe=17,spitze=5,neig=3,bart='voll',bartf=GR,kleid=(60,96,150),kragen=(214,176,60),haut='o'),
 'haendler':dict(dinge=('rucksack','muenze'),blick='schmal/wach',br='einehoch',mund='offen',bg=((96,84,60),(44,40,34)),haar=(90,60,40),frisur='kurz',hut='hut',hutf=(60,52,60),band=(176,50,44),krempe=22,kleid=(50,110,90),bart='stoppel',brauew=2,breit=15),
 'halm':dict(dinge=('besen','kiste'),blick='froh',br='hoch',mund='laecheln',bg=((120,96,70),(56,44,40)),frisur='kahl',kleid=(190,104,40),haut='h'),
 'jorun':dict(dinge=('harpune',),blick='froh',br='sanft',mund='klein',zug=('falten',),bg=((70,110,110),(30,54,60)),haar=WS,frisur='lang',hut='stroh',hutf=(150,150,90),band=(96,96,60),kleid=(40,120,120),haut='o',braue=(210,210,216)),
 'kind':dict(dinge=('windrad',),blick='gross',br='hoch',mund='offen',zug=('sommer','rot'),bg=((110,140,170),(60,80,110)),haar=(236,196,90),frisur='struppig',kleid=(70,150,200),haut='b',kinn=0.15,auge=(60,90,130)),
 'lena':dict(dinge=('anhaenger',),blick='gross',br='sanft',mund='laecheln',zug=('rot',),bg=((120,96,84),(60,44,44)),haar=(160,84,50),frisur='lang',blume=(240,120,160),kleid=(140,84,50),schuerze=(240,232,214),auge=(90,70,50)),
 'meister':dict(dinge=(),blick='schmal',br='streng',zug=('narbe',),bg=((110,70,60),(50,30,30)),frisur='kahl',haut='m',bart='voll',bartf=(36,30,32),braue=(36,30,32),brauew=2,kleid=(130,50,40),kragen=(206,160,66),breit=14),
 'milo':dict(zug2=('falten','mal'),dinge=('lupe',),blick='wach',br='hoch',zug=('falten',),bg=((80,96,130),(36,44,70)),haar=GR,frisur='kahl',bart='voll',bartf=GR,brille=(214,168,72),kleid=(50,90,160),schuerze=(150,110,76),haut='o'),
 'odo':dict(zug2=('rot','mal'),dinge=('sack',),blick='normal',br='buschig',zug=('rot',),bg=((96,84,64),(44,38,34)),haar=BR,frisur='kurz',bart='voll',bartf=(96,64,40),kleid=(124,84,50),breit=14),
 'oswin':dict(dinge=(),blick='froh',br='hoch',zug=('rot',),bg=((130,96,60),(64,44,36)),haar=(214,110,40),frisur='kurz',hut='hut',hutf=(170,50,60),band=(214,168,72),feder=(240,236,230),krempe=18,bart='voll',bartf=(214,110,40),brille=(120,96,60),kleid=(236,220,150),breit=15),
 'pell':dict(zug2=('mal',),dinge=('angel',),blick='halb',br='gerade',mund='klein',bg=((80,104,100),(36,50,54)),haar=(84,60,44),frisur='kurz',hut='muetze',hutf=(96,74,50),bart='stoppel',kleid=(70,110,160),weste=(100,130,80)),
 'reisender':dict(dinge=('tasche',),blick='schmal/normal',br='einehoch',mund='schmunzeln',bg=((84,100,84),(38,48,44)),haar=BR,frisur='kurz',hut='spitz',hutf=(60,90,66),krempe=18,spitze=6,neig=4,band=(120,60,40),feder=(200,196,180),bart='stoppel',kleid=(50,84,66),riemen=(140,96,56)),
 'ruk':dict(zug2=('russ',),dinge=('hammer',),blick='schmal',br='streng',bg=((84,80,90),(36,34,44)),haar=SW,frisur='kurz',bart='voll',bartf=SW,braue=SW,brauew=2,kleid=(96,94,104),weste=(60,50,46),breit=14),
 'runa':dict(dinge=('axt',),blick='wach',br='streng',mund='schmunzeln',zug=('sommer',),bg=((96,110,80),(44,54,44)),haar=(226,140,60),frisur='lang',hut='bandana',hutf=(176,60,50),kleid=(100,140,76),weste=(140,96,56),auge=(70,110,70)),
 'tarik':dict(zug2=('mal',),dinge=('stock',),blick='halb',br='einehoch',mund='schmunzeln',bg=((130,96,70),(60,44,40)),haar=(40,28,22),frisur='locken',haut='d',kleid=(236,226,206),weste=(150,40,50),kragen=(214,168,72),lippe=(120,60,56),wange=(160,96,80)),
 'tobin':dict(dinge=('sack',),blick='froh',br='buschig',zug=('falten','rot'),bg=((96,96,110),(44,44,60)),haar=WS,frisur='kahl',hut='zipfel',bart='schnauz',bartf=WS,kleid=(120,110,100),schuerze=(244,240,232),haut='o',braue=WS),
 'vogt':dict(dinge=('stock',),blick='schmal',br='streng',zug=('falten',),bg=((70,80,130),(30,36,70)),haar=GR,frisur='kurz',hut='hut',hutf=(50,60,120),band=(214,168,72),krempe=19,bart='schnauz',bartf=GR,brille=(214,168,72),kleid=(50,64,140),kragen=(214,168,72),haut='o'),
 'wache':dict(dinge=('speer',),blick='schmal',br='streng',zug=('narbe',),bg=((84,96,120),(38,44,64)),haar=GR,frisur='kurz',hut='helm',busch=(190,50,44),bart='schnauz',bartf=GR,kleid=(120,134,160),ruestung=1,braue=GR,brauew=2),
 'wirt':dict(dinge=('krug',),blick='froh',br='buschig',zug=('rot',),bg=((120,90,60),(56,40,34)),frisur='kahl',bart='voll',bartf=(70,46,30),braue=(70,46,30),brauew=2,kleid=(130,84,50),schuerze=(244,240,232),breit=15),
 'ylva':dict(zug2=('sommer',),dinge=('laterne',),blick='normal',br='sanft',mund='klein',bg=((120,96,70),(56,44,40)),haar=(150,70,40),frisur='kurz',hut='kapuze',hutf=(150,64,40),kleid=(214,140,50),auge=(90,60,40)),
 'ansgar':dict(zug2=('narbe',),dinge=('speer','schild'),blick='schmal',br='streng',bg=((40,60,96),(20,28,54)),hut='helm',kleid=(110,150,200),ruestung=1,schal=(232,100,50),geist=1,breit=14),
 'edda':dict(zug2=('falten',),dinge=('buch',),blick='halb',br='sanft',mund='klein',bg=((40,60,96),(20,28,54)),haar=(150,190,230),frisur='lang',hut='kapuze',hutf=(110,150,200),kleid=(110,150,200),schal=(232,100,50),geist=1),
 'geistw':dict(blick='schmal',br='streng',mund='fest',zug=('narbe','falten'),bg=((40,60,96),(20,28,54)),haar=(150,190,230),frisur='kurz',stirn=20,bart='voll',bartf=(150,190,230),reif=(232,100,50),kleid=(110,150,200),ruestung=1,schal=(232,100,50),schwert=1,geist=1,breit=14,kinn=0.2),
 'grabgeist':dict(dinge=('speer',),blick='hohl',br='sanft',mund='klein',bg=((40,60,96),(20,28,54)),hut='helm',kleid=(110,150,200),geist=1),
}
NAMEN=dict(G3.NAMEN); NAMEN.update({'baeckerin':'Bäckerin','bauer':'Bauer','bote':'Bote','fischer':'Fischer','haendler':'Tavin','halm':'Halm','jorun':'Jorun','kind':'Kind','lena':'Lena','meister':'Arenameister','milo':'Milo','odo':'Odo','oswin':'Oswin','pell':'Pell','reisender':'Reisender','ruk':'Ruk','runa':'Runa','tarik':'Tarik','tobin':'Tobin','vogt':'Vogt','wache':'Wache','wirt':'Wirt','ylva':'Ylva','ansgar':'Ansgar','edda':'Edda','geistw':'Falk','grabgeist':'Grabgeist'})
if __name__=='__main__':
    A=dict(G2.ALLE); A.update(G3.NEU); D={}; B={}
    for k,f in A.items(): B[k]=f()
    for k,p in DEF.items(): B[k]=baue(p)
    ks=list(B); n=len(ks); C=8; S=Image.new('RGB',(C*150+10,((n+C-1)//C)*176+10),(24,20,30)); dd=ImageDraw.Draw(S)
    for i,k in enumerate(ks):
        im=B[k]; im.save('items/gesicht2_%s.png'%k); b=io.BytesIO(); im.save(b,'PNG'); D[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
        g=im.resize((128,128),Image.NEAREST); x,y=10+(i%C)*150,10+(i//C)*176; S.paste(g,(x,y),g); dd.text((x+2,y+132),NAMEN.get(k,k),fill=(255,236,200))
        try:
            sp=Image.open('/home/claude/test/'+('spr_aldric.png' if k=='aldric' else 'spr_varek.png' if k=='varek' else 'folk_%s.png'%k)).convert('RGBA'); S.paste(sp,(x+128-sp.size[0]+8,y+128-sp.size[1]+30),sp)
        except Exception as e: pass
    json.dump(D,open('items/gesichter.json','w')); S.save('/tmp/gesichter5.png'); print(n,S.size)
