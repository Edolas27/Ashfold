# Inneneinrichtung, Fassung 2 (Edo 23.12. 16:44): «viel ist noch sehr zweifarbig und eckig. Nimm dir ein Beispiel am Sägewerk vom Artstyle.»
# Die Möbel werden jetzt mit derselben Zeichenmaschine gemalt wie das Sägewerk (eng.py: runde Körper, 9 Helligkeitsstufen, Holz-/Stein-/Eisenmuster).
# Aufbau des Raums (feste Flächen, Ansehtexte, Lichter, Bodenschicht mit Teppich) kommt weiter aus einrichten.py; hier entsteht nur das Bild.
import eng,json,base64,io,random,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
W,H=448,320; u=112.0/H
X=lambda p:56+(p-W/2)*u
Y=lambda p:p*u
eng.setres(H,W/float(H),0)
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0,r2=None): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,(r2 if r2 is not None else r)*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
WD='#8a5a30'; WD2='#5a3a1a'; WD3='#a8703a'; WDH='#c8a878'; DK='#4a3424'; ST='#6a6672'; ST2='#8a8692'; STH='#a8a4b4'; FE='#3a3640'; FE2='#5a5e6e'; KL='#b0b8c8'; GD='#d0a040'; LD='#8a4a2a'
rnd=random.Random(5)
def kasten(x,y,w,h,v,top=WD3,front=WD,tex='wood'): return [R(x,y+h-1,x+w,y+h+v,front,tex),R(x,y,x+w,y+h,top,tex)]
def tisch(x,y,w,h,v,top=WD3):
    return [R(x+2,y+h-2,x+w-2,y+h+5,WD2,'wood'),Cc(x+4,y+h,x+4,y+h+v-2,2.6,WD2,'wood'),Cc(x+w-4,y+h,x+w-4,y+h+v-2,2.6,WD2,'wood'),R(x,y,x+w,y+h,top,'wood')]
def fass(cx,cy,r=13,hb=22,col=WD,deckel=None):
    o=[Ee(cx,cy+hb,r,r*0.42,WD2,'wood'),R(cx-r,cy,cx+r,cy+hb,col,'wood'),Ee(cx,cy+hb*0.5,r+1.2,hb*0.62,col,'wood')]
    o+=[R(cx-r-1,cy+hb*f,cx+r+1,cy+hb*f+2.6,FE2,'plate') for f in (0.16,0.78)]
    o+=[Ee(cx,cy,r,r*0.45,WD2,'wood'),Ee(cx,cy,r-2,r*0.45-1.2,deckel or WD3,None if deckel else 'wood')]
    return o
def kiste(x,y,w,h,v,col=WD):
    return kasten(x,y,w,h,v,WD3 if col==WD else WD,col)+[Cc(x+3,y+h+2,x+w-3,y+h+v-2,0.6,'#2e2018',flat=1),Cc(x+w-3,y+h+2,x+3,y+h+v-2,0.6,'#2e2018',flat=1),R(x,y+h,x+2.4,y+h+v,WD2,'wood'),R(x+w-2.4,y+h,x+w,y+h+v,WD2,'wood'),R(x+3,y+3,x+w-3,y+h-3,WD,'wood',flat=1)]
def sack(cx,cy,col='#b09868'): return [Ee(cx,cy+3,12,11,col,'cloth'),Ee(cx-1,cy-2,9,8,col,'cloth'),Cc(cx-3,cy-10,cx+3,cy-11,2.6,col,'cloth'),R(cx-4,cy-8.4,cx+4,cy-6.6,'#5a4630',flat=1)]
def hocker(cx,cy): return [Cc(cx-5,cy+4,cx-6,cy+11,1.4,WD2,'wood'),Cc(cx+5,cy+4,cx+6,cy+11,1.4,WD2,'wood'),Ee(cx,cy+5,8,4.6,WD2,'wood'),Ee(cx,cy+2,8.4,5,WD3,'wood')]
def krug(x,y,col,schaum=True): return [R(x,y,x+7,y+10,col,'cloth'),Cc(x+7,y+3,x+10,y+6,0.9,col)]+([Ee(x+3.5,y,3.8,1.8,[250,246,230])] if schaum else [])
def feuer(x0,x1,y,hs):
    o=[R(x0,y-2,x1,y+8,[96,24,14])]
    for i in range(int((x1-x0)/3)): o.append(Gg(rnd.uniform(x0+2,x1-2),rnd.uniform(y,y+6),rnd.choice((0.9,1.2,1.5)),rnd.choice(((255,106,42),(255,170,60),(192,40,30),(255,226,130)))))
    for i,hh in enumerate(hs):
        fx=x0+(i+0.7)*(x1-x0)/(len(hs)+0.4)
        o+=[Pp([(fx-6,y+2),(fx-2,y-hh*0.5),(fx,y-hh),(fx+3,y-hh*0.45),(fx+6,y+2)],[255,120,40]),Pp([(fx-3,y+2),(fx,y-hh*0.6),(fx+3,y+2)],[255,214,120]),Ee(fx,y,2,2.4,[255,248,214])]
    return o

def schmiede():
    o=[]
    # --- Esse ---
    x0,w=128,176; CXe=x0+w/2; RV=(214,214,226)
    # gebaut nach dem Vorbild des Hochofens (ofen.py, Edo 16:46): sich verjüngender Quaderleib, Eisenbänder mit Nieten, Rundbogenmaul mit Eisenzarge
    o+=[Pp([(x0+2,72),(x0+12,12),(x0+w-12,12),(x0+w-2,72)],ST,'stone'),Pp([(x0+12,13),(x0+w-12,13),(x0+w-42,-6),(x0+42,-6)],'#55515c','stone')]
    o+=[R(x0+8,9,x0+w-8,16,FE,'plate')]+[Gg(xx,12.5,1.2,RV) for xx in range(x0+16,x0+w-10,14)]
    arc=lambda rx,ry:[(CXe-rx,68)]+[(CXe+rx*math.cos(math.radians(a_)),50-ry*math.sin(math.radians(a_))) for a_ in range(180,-1,-15)]+[(CXe+rx,68)]
    o+=[Pp(arc(58,30),FE,'plate'),Pp(arc(50,23),[20,12,16])]+[Gg(CXe+54*math.cos(math.radians(a_)),50-26.5*math.sin(math.radians(a_)),1.2,RV) for a_ in range(10,180,20)]
    o+=feuer(x0+42,x0+w-42,56,(12,19,13,17,10))
    o+=[Cc(CXe+k*16,60,CXe+k*16,68,0.9,[42,38,48],flat=1) for k in (-2,-1,0,1,2)]
    o+=[Ee(xx,34,6.5,6.5,FE,'plate') for xx in (x0+22,x0+w-22)]+[Ee(xx,34,4.2,4.2,[16,10,18]) for xx in (x0+22,x0+w-22)]+[Gg(xx,34.6,1.5,(255,150,60)) for xx in (x0+22,x0+w-22)]
    o+=[R(x0-2,68,x0+w+2,77,ST,'stone'),R(x0-2,63,x0+w+2,70,STH,'stone')]
    o+=[Cc(x0+w-12,40,x0+w-12,62,1,KL,'plate'),Cc(x0+w-7,40,x0+w-6,62,1,FE2,'plate')]
    # --- Blasebalg ---
    bx,by=64,20
    o+=[Cc(bx+10,by+38,bx+8,by+54,2.2,WD2,'wood'),Cc(bx+38,by+40,bx+40,by+56,2.2,WD2,'wood')]
    o+=[Pp([(bx,by+31),(bx+45,by+40),(bx+56,by+22),(bx+45,by+38)],WD2,'wood'),Pp([(bx+1,by+10),(bx+44,by+3),(bx+57,by+21),(bx+44,by+39),(bx+1,by+32)],LD,'cloth')]
    o+=[Cc(bx+7+i*8,by+11-i,bx+7+i*8,by+31+i,0.7,'#4a2414',flat=1) for i in range(5)]
    o+=[Pp([(bx-2,by+7),(bx+46,by-1),(bx+47,by+4),(bx-1,by+12)],WD3,'wood'),Cc(bx+54,by+21,bx+68,by+21,3,ST2,'plate',r2=1.6),Cc(bx-10,by-4,bx+6,by+9,1.8,WD3,'wood'),Ee(bx-10,by-4,2.6,2.6,WD)]
    # --- Kohlenverschlag ---
    kx=312
    o+=kasten(kx,26,60,28,18,DK,DK)+[R(kx+3,29,kx+57,52,[22,20,26])]
    for i in range(26):
        ax=rnd.uniform(kx+8,kx+52); ay=rnd.uniform(22,48)
        if (ax-kx-30)**2/700+(ay-40)**2/330<1: o.append(Ee(ax,ay,rnd.uniform(3,5),rnd.uniform(2.4,3.6),rnd.choice(('#2a2830','#3a3842','#22202a')),'stone'))
    o+=[Cc(kx+40,2,kx+52,36,1.6,WD3,'wood'),Pp([(kx+46,32),(kx+60,30),(kx+59,44),(kx+50,45)],FE2,'plate')]
    # --- Werkzeugwand, Löschwasserfass ---
    wx,wy=384,4
    o+=[R(wx,wy,wx+60,wy+30,DK,'wood'),R(wx,wy+4,wx+60,wy+8,WD3,'wood')]
    for i,typ in enumerate('hzhfzh'):
        tx=wx+7+i*9
        if typ=='h': o+=[Cc(tx,wy+9,tx,wy+26,1,WDH,'wood'),R(tx-4,wy+8,tx+4,wy+13,ST2,'plate')]
        elif typ=='z': o+=[Cc(tx-1.5,wy+8,tx+1,wy+27,0.8,KL,'plate'),Cc(tx+1.5,wy+8,tx-1,wy+27,0.8,FE2,'plate')]
        else: o+=[Cc(tx,wy+8,tx,wy+21,0.9,KL,'plate'),Cc(tx,wy+21,tx,wy+27,1.5,WD3,'wood')]
    o+=fass(410,56,13,22,WD,[70,116,160])+[Ee(406,54,4,1.4,[150,196,224])]
    # --- Waffenständer, Rüstungsständer ---
    o+=[R(4,4,56,50,DK,'wood'),R(4,40,56,50,WD,'wood')]
    for i,l in enumerate((40,46,36,44,40)):
        xx=12+i*10; o+=[Cc(xx,4,xx,l-26,1.3,KL,'plate',r2=1.7),R(xx-4.5,l-26,xx+4.5,l-23,GD,'plate'),Cc(xx,l-23,xx,l-15,1.3,WD2,'wood'),Ee(xx,l-14,1.6,1.6,GD)]
    ax,ay=10,84
    o+=[Ee(ax+17,ay+54,12,4,WD2,'wood'),Cc(ax+17,ay+20,ax+17,ay+53,1.8,WD2,'wood')]
    o+=[Pp([(ax,ay+15),(ax+34,ay+15),(ax+31,ay+34),(ax+27,ay+44),(ax+7,ay+44),(ax+3,ay+34)],'#7a8090','plate'),Cc(ax+17,ay+17,ax+17,ay+42,0.6,FE,flat=1),Ee(ax+1,ay+17,5,4,'#8a90a0','plate'),Ee(ax+33,ay+17,5,4,'#8a90a0','plate')]
    o+=[Ee(ax+17,ay+2,11,10,'#8a90a0','plate'),R(ax+7,ay+3,ax+27,ay+6,[30,30,40]),R(ax+15.6,ay+3,ax+18.4,ay+12,FE2,'plate')]
    # --- Schleifstein ---
    gx,gy=120,110
    o+=[Cc(gx+2,gy+26,gx-3,gy+42,2.2,WD2,'wood'),Cc(gx+44,gy+26,gx+49,gy+42,2.2,WD2,'wood'),R(gx-2,gy+18,gx+48,gy+26,WD3,'wood')]
    o+=[Ee(gx+23,gy+7,15,15,'#9896a6','stone'),Ee(gx+21,gy+5,9,9,'#b0aebc',flat=1),Ee(gx+23,gy+7,3.4,3.4,FE,'plate'),Cc(gx+26,gy+7,gx+48,gy+7,1.2,FE2,'plate'),Cc(gx+48,gy+7,gx+48,gy+16,1.2,FE2,'plate'),Cc(gx+46,gy+17,gx+51,gy+17,1.8,WD3,'wood')]
    # --- Amboss auf dem Klotz ---
    mx,my=196,112
    o+=[Ee(mx+22,my+32,19,9,WD2,'wood'),R(mx+3,my+18,mx+41,my+32,WD,'wood'),Ee(mx+22,my+18,19,9,WDH,'wood'),Ee(mx+22,my+18,12,5.4,'#b89868',flat=1),Ee(mx+22,my+18,5,2.2,'#8a6a40',flat=1)]
    o+=[Pp([(mx+10,my+16),(mx+34,my+16),(mx+31,my+10),(mx+13,my+10)],FE,'plate'),R(mx+15,my+5,mx+29,my+11,FE2,'plate')]
    o+=[Pp([(mx-8,my-2),(mx+43,my-2),(mx+52,my+2),(mx+41,my+6),(mx-8,my+6)],FE2,'plate'),Pp([(mx-8,my-3),(mx+43,my-3),(mx+50,my),(mx-8,my+1)],KL,'plate')]
    o+=[R(mx+8,my-6,mx+26,my-3,[255,170,60]),R(mx+8,my-6,mx+15,my-3,[255,244,200]),Gg(mx+12,my-4.5,1.6,(255,200,90))]
    o+=[Cc(mx+31,my-11,mx+47,my-5,1.5,WDH,'wood'),R(mx+23,my-17,mx+34,my-8,ST2,'plate')]
    # --- Löschtrog ---
    o+=kasten(264,114,60,18,20,DK,DK)+[R(268,117,320,130,[52,96,136]),R(268,117,320,120,[34,66,100]),R(272,122,292,123.4,[150,196,224]),R(300,126,314,127.4,[110,160,196]),R(264,139,324,142,FE2,'plate'),R(264,148,324,150.4,FE2,'plate')]
    # --- Werkbank ---
    o+=tisch(388,100,54,84,18)
    o+=[R(396,110,412,122,FE2,'plate'),R(399,115,409,122,FE,'plate'),Cc(389,116,397,116,1.2,KL,'plate'),Cc(420,112,432,150,1.7,KL,'plate',r2=2.2),R(427,150,437,153,GD,'plate'),Cc(432,153,433,161,1.5,WD2,'wood')]
    o+=[Ee(404,149,10,9,'#8a90a0','plate'),R(394,150,414,153,[30,30,40]),R(396,166,411,170,KL,'plate'),R(398,172,416,175.4,FE2,'plate'),R(420,168,436,171.4,ST2,'plate'),Ee(429,180,5,4,'#c8b080','cloth'),Ee(429,178.6,3.4,1.8,[90,60,40]),Ee(403,181,3,3,GD)]
    # --- Eisenlager, Kisten, Fass, Kohlesäcke ---
    o+=kiste(8,170,30,14,16)+kiste(44,176,26,12,14,DK)
    o+=kasten(6,212,70,18,26,DK,DK)+[Cc(9,214.5+i*2.6,73,214.5+i*2.6,1.2,(KL,FE2,ST2)[i%3],'plate') for i in range(6)]
    o+=[R(10+i*10,233,18+i*10,239,ST2,'plate') for i in range(6)]+[R(12+i*10,243,20+i*10,249,FE2,'plate') for i in range(6)]
    o+=fass(100,194,13,22,DK)+sack(96,240,'#4a4650')+sack(119,248,'#3e3a44')
    # --- Tresen ---
    o+=tisch(296,222,112,26,20)
    o+=[R(302,227,350,244,'#8a2a30','cloth'),R(304,229,348,242,'#a83a3a','cloth',flat=1)]+[Cc(309,232+i*4.4,309+l,232+i*4.4,1,KL,'plate',r2=0.5) for i,l in enumerate((36,30,38))]+[R(304,230.6+i*4.4,308,233.6+i*4.4,GD,'plate') for i in range(3)]
    o+=kasten(360,229,22,8,8,WD,WD2)+[R(369,238,373,242,GD,'plate'),Ee(395,238,7,5.4,ST2,'plate'),Ee(395,237,4.6,3,KL,flat=1)]
    o+=fass(432,234,12,22)
    return o

def gasthaus():
    o=[]
    # --- Fasswand ---
    o+=[R(4,3,214,40,'#3a281c','wood')]
    for i in range(5):
        cx=26+i*36; o+=[R(cx-17,7,cx+17,36,[26,18,16]),Ee(cx,21,15,14,WD,'wood'),Ee(cx,21,15,14,FE2,None,flat=1),Ee(cx,21,13.6,12.6,WD,'wood'),Ee(cx-1,20,10,9.4,WD3,'wood'),Cc(cx-8,21,cx+8,21,0.5,WD2,flat=1),Cc(cx,13,cx,29,0.5,WD2,flat=1),R(cx-2,27,cx+2,35,GD,'plate'),R(cx-4.4,33,cx+4.4,36,'#a07828','plate')]
    o+=[R(4,37,214,47,DK,'wood'),R(4,35,214,39,WD,'wood')]
    # --- Theke ---
    o+=kasten(184,40,16,20,4,WD3,WD)+kasten(4,58,196,18,22,WD3,WD)
    o+=[R(12+i*31,82,35+i*31,96,WD2,'wood') for i in range(6)]+[R(14+i*31,84,33+i*31,94,WD,'wood',flat=1) for i in range(6)]
    o+=krug(16,61,'#c8b080')+krug(40,61,'#8a90a0')+krug(96,61,'#c8b080')+krug(150,61,'#b0603a')
    o+=[Ee(71,69,11,6,'#c8904a','cloth'),Cc(66,68,74,71,0.6,[120,74,34],flat=1),R(118,64,139,74,[232,226,208]),R(121,67,135,68,[120,110,100]),R(121,70,131,71,[120,110,100]),Cc(172,62,172,72,3.4,'#46703e','plate'),Cc(172,56,172,61,1.4,'#46703e','plate')]
    for i in range(4): o+=hocker(32+i*44,104)
    # --- Kochkamin ---
    x0,w=272,128
    o+=[R(x0,0,x0+w,66,'#8a5a4a','stone'),R(x0+16,28,x0+w-16,64,[26,14,14]),Ee(x0+w/2,32,48,9,[26,14,14])]
    o+=feuer(x0+20,x0+w-20,56,(11,17,15,9))
    o+=[Cc(x0+16,30,x0+w-16,30,1.1,FE2,'plate'),Cc(x0+64,30,x0+64,38,0.8,FE2,'plate'),Ee(x0+64,48,16,11,'#3a3c48','plate'),Ee(x0+64,40,14.6,4.6,'#4a4c5a','plate'),Ee(x0+64,40,12,3.2,[166,104,52]),Ee(x0+60,39.4,3,1,[214,160,90])]
    o+=[R(px,22,px+16,72,'#a07060','stone') for px in (x0-2,x0+w-14)]+[R(x0+14,66,x0+w-14,74,ST,'stone'),R(x0+14,61,x0+w-14,67,STH,'stone')]
    o+=[R(x0+6+k,6,x0+14+k,15,c,'cloth') for k,c in ((2,'#b0603a'),(16,'#8a90a0'),(w-36,'#c8b080'),(w-22,'#5a8a5a'))]
    gxx=x0+64
    for sg in (-1,1):
        o+=[Cc(gxx+sg*a[0],a[1],gxx+sg*b[0],b[1],1.1,'#d6c6a6','bone',r2=0.7) for a,b in (((3,10),(9,6)),((9,6),(17,4)),((17,4),(24,0)),((9,6),(10,0)),((17,4),(20,-1)),((13,5),(14,9)))]
    o+=[Pp([(gxx-7,6),(gxx+7,6),(gxx+8,12),(gxx,16),(gxx-8,12)],WD2,'wood'),Ee(gxx,10,3.4,3.6,'#e2d6be','bone')]
    o+=[R(x0-5,14,x0+w+5,23,WD,'wood'),R(x0-5,13,x0+w+5,17,WD3,'wood')]
    # --- Holzstapel ---
    hx,hy=406,26
    o+=[R(hx,hy,hx+38,hy+38,[30,20,16])]
    for r_ in range(4):
        for c_ in range(4):
            cx=hx+5+c_*9.4+(4.6 if r_%2 else 0); cy=hy+5+r_*9.2
            if cx<hx+35: o+=[Ee(cx,cy,4.8,4.8,WD,'wood'),Ee(cx,cy,3.2,3.2,WDH,flat=1),Ee(cx,cy,1,1,'#8a6a40',flat=1)]
    # --- Treppe ---
    tx,ty=4,132
    o+=[R(tx,ty-8,tx+44,ty+84,[28,18,14])]
    cols=('#2e1e12','#3e2816','#52361c','#684622','#7e562a','#946632','#a8703a')
    for i in range(7):
        yy=ty+i*12; o+=[R(tx+2,yy+7,tx+42,yy+12,cols[max(0,i-2)],'wood'),R(tx+2,yy,tx+42,yy+8,cols[i],'wood')]
    o+=[R(tx,ty-9,tx+44,ty-1,DK,'wood'),R(tx,ty,tx+3,ty+84,WD2,'wood'),Cc(tx+46.5,ty-4,tx+46.5,ty+83,2.4,WD3,'wood'),Ee(tx+46.5,ty-8,4.4,4.4,WDH,'wood')]
    # --- lange Tafel ---
    o+=kasten(112,128,164,9,9,WD,DK)
    o+=tisch(104,148,180,30,18)
    for px_,c in ((118,[162,96,60]),(170,[176,120,60]),(248,[120,150,90])): o+=[Ee(px_+9,160,9,5.6,'#e6e0ce','bone'),Ee(px_+9,159.6,5.4,3,c)]
    o+=krug(146,151,'#c8b080')+krug(206,151,'#8a90a0')+krug(232,151,'#b0603a')
    o+=[Ee(178,173,6,2.2,GD,'plate'),Cc(178,158,178,172,2,'#ece6d6','bone'),Gg(178,153,1.8,(255,214,120)),R(152,166,170,175,'#c8a060','cloth'),Cc(156,168,166,173,0.5,[130,84,40],flat=1)]
    o+=[R(222+i*5,172-(i%2),225.6+i*5,176-(i%2),[236,230,212]) for i in range(5)]
    o+=kasten(112,200,164,9,9,WD,DK)
    # --- runder Tisch ---
    cx,cy=372,128
    o+=[Cc(cx,cy+6,cx,cy+22,4,WD2,'wood'),Ee(cx,cy+4,28,15,WD2,'wood'),Ee(cx,cy-2,28,14,WD3,'wood'),Ee(cx,cy-2,21,10,WD,None,flat=1),Ee(cx,cy-2,20,9.4,WD3,'wood',flat=1)]
    o+=krug(cx-11,cy-10,'#8a90a0',False)+krug(cx+6,cy-6,'#c8b080',False)+[Ee(cx-2,cy+4,3.4,2.4,GD)]
    o+=hocker(330,120)+hocker(418,122)+hocker(372,156)
    # --- Vorräte ---
    o+=kiste(8,226,30,14,14)+[Ee(22,228,10,5.6,'#e8c85a','cloth'),Pp([(22,228),(32,224),(32,231)],[110,74,40])]
    o+=fass(74,236,13,22)+fass(102,250,12,20,DK)+sack(72,288,'#c0aa7c')+sack(96,296,'#b09868')
    # --- Gästenische ---
    bx,by=392,212
    o+=kasten(bx,by,48,64,8,WD,WD2)+[R(bx+3,by+3,bx+45,by+61,'#d6cebe','cloth'),R(bx+3,by+22,bx+45,by+61,'#b0322c','cloth'),R(bx+3,by+22,bx+45,by+28,'#c8503e','cloth'),Ee(bx+24,by+12,16,7,'#f0ece0','cloth'),R(bx-1,by-12,bx+49,by+3,WD3,'wood')]
    o+=[Cc(343,228,343,296,2.4,WD2,'wood')]
    for i in range(2):
        px_=346+i*20; o+=[R(px_,230,px_+20,292,WD2,'wood'),R(px_+2.4,232.4,px_+17.6,289.6,'#bea882','cloth'),Cc(px_+6,252,px_+14,245,0.6,[110,140,84],flat=1),Ee(px_+10.5,262,2.6,2.6,[176,80,62])]
    o+=fass(300,260,12,22,WD,[222,214,198])+[R(294,246,306,250,[236,230,212])]
    return o


# ======================= weitere Häuser (Edo 23.12. 16:50: «jetzt noch die anderen Häuser inklusive Laden Beispiele erstellen») =======================
import einrichten as E1
ZG='#9a5a44'; HEU='#c8a848'; BUCH=((150,50,50),(60,96,150),(70,130,84),(176,140,60),(120,80,140),(190,180,160),(96,60,40))
class M:
    def __init__(s,key,rows=None): s.key=key; s.o=[]; s.fest=[]; s.texte=[]; s.licht=[]; s.rows=rows; s.nach=[]; s.b=E1.Raum(key)
    def a(s,prims,solid=None,text=None,tr=None):
        s.o+=prims
        if solid: s.fest.append([v/2.0 for v in solid])
        if text:
            x,y,w,h=tr or (solid[0]-4,solid[1]-6,solid[2]+8,solid[3]+16); s.texte.append({'x':x/2.0,'y':y/2.0,'w':w/2.0,'h':h/2.0,'t':text})
    def glut(s,x,y,r,c='255,150,60',a=0.45): s.licht.append({'x':x/2.0,'y':y/2.0,'r':r/2.0,'c':c,'a':a})
def regal(m,x,y,w,h,inh='buch',seed=1):
    r_=random.Random(seed); o=[R(x,y,x+w,y+h,WD2,'wood'),R(x+3,y+3,x+w-3,y+h-3,[30,20,16])]
    ys=list(range(int(y+16),int(y+h-2),14))
    o+=[R(x+2,yy,x+w-2,yy+3,WD3,'wood') for yy in ys]
    def mal(d,ys=ys):
        for yy in ys:
            xx=x+5
            while xx<x+w-9:
                if inh=='buch':
                    bw=r_.choice((3,3,4,5)); bh=r_.randrange(8,12); c=r_.choice(BUCH)
                    if r_.random()<0.12: xx+=5; continue
                    d.rectangle([xx,yy-bh,xx+bw-1,yy-1],fill=c); d.line([(xx,yy-bh),(xx,yy-1)],fill=tuple(min(255,v+46) for v in c)); d.line([(xx+bw-1,yy-bh+1),(xx+bw-1,yy-1)],fill=tuple(int(v*0.66) for v in c)); d.point((xx+1,yy-bh+2),fill=(236,206,120)); xx+=bw
                elif inh=='rolle':
                    d.ellipse([xx,yy-9,xx+7,yy-2],fill=(226,214,184),outline=(120,100,70)); d.ellipse([xx+2,yy-7,xx+5,yy-4],fill=(150,126,90)); xx+=9
                elif inh=='brot':
                    c=r_.choice(((206,150,84),(190,128,66),(226,176,104))); d.ellipse([xx,yy-8,xx+11,yy-1],fill=c,outline=(110,66,30)); d.arc([xx+1,yy-8,xx+10,yy-2],200,330,fill=(250,220,160)); d.line([(xx+4,yy-6),(xx+6,yy-3)],fill=(140,86,40)); xx+=14
                else:
                    c=r_.choice(((176,96,60),(140,150,160),(96,130,96),(206,180,130),(120,80,140))); w2=r_.choice((5,6,7)); h2=r_.randrange(6,10)
                    d.rounded_rectangle([xx,yy-h2,xx+w2,yy-1],2,fill=c,outline=tuple(int(v*0.5) for v in c)); d.line([(xx+1,yy-h2+1),(xx+1,yy-2)],fill=tuple(min(255,v+50) for v in c)); xx+=w2+r_.choice((2,3,5))
    m.nach.append(mal); return o
def bett(x,y,decke='#b0322c',w=48,h=64): return kasten(x,y,w,h,8,WD,WD2)+[R(x+3,y+3,x+w-3,y+h-3,'#d6cebe','cloth'),R(x+3,y+22,x+w-3,y+h-3,decke,'cloth'),Ee(x+w/2,y+12,w/2-8,7,'#f0ece0','cloth'),R(x-1,y-12,x+w+1,y+3,WD3,'wood')]
def stuhl(x,y): return [Cc(x+2,y+10,x+2,y+18,1.4,WD2,'wood'),Cc(x+14,y+10,x+14,y+18,1.4,WD2,'wood'),R(x,y-10,x+16,y+2,WD,'wood'),R(x,y+1,x+16,y+12,WD3,'wood')]
def kamin(x,w,hoch=62,stein=ZG):
    cx=x+w/2.0; arc=lambda rx,ry:[(cx-rx,hoch-4)]+[(cx+rx*math.cos(math.radians(a_)),hoch-20-ry*math.sin(math.radians(a_))) for a_ in range(180,-1,-20)]+[(cx+rx,hoch-4)]
    o=[R(x,0,x+w,hoch,stein,'stone'),Pp(arc(w/2.0-12,hoch-38),FE,'plate'),Pp(arc(w/2.0-17,hoch-43),[24,13,14])]
    o+=feuer(x+20,x+w-20,hoch-12,(10,15,9) if w<90 else (10,16,13,9))
    o+=[R(x-3,hoch-4,x+w+3,hoch+5,ST,'stone'),R(x-3,hoch-8,x+w+3,hoch-2,STH,'stone'),R(x-5,10,x+w+5,19,WD,'wood'),R(x-5,9,x+w+5,13,WD3,'wood')]
    return o
def topf(cx,cy,col='#b0603a'): return [Ee(cx,cy+4,8,7,col,'cloth'),Ee(cx,cy-3,5.4,2.6,col,'cloth'),Ee(cx,cy-3.4,3.6,1.5,[40,24,18])]
def korb(cx,cy,inh=None): return [Ee(cx,cy+3,11,7,'#a8824a','feather'),Ee(cx,cy,10,4.4,'#c8a060','feather'),Ee(cx,cy,8,3,inh or [70,48,28])]
LEER='______________'


def webteppich(bild,x,y,w,h,pal,muster):
    """Edo 23.12. 18:09: «die anderen Teppiche im selben Style aber anderen Mustern». Gleicher Aufbau wie prachtteppich (Fransen, Goldrand,
    Bordüre mit Rauten, Innenfeld), aber je Raum eigenes Muster: 'gitter' Rautengitter, 'streifen' Zickzackbänder, 'kreis' Rundmedaillon mit sieben Punkten, 'sterne' Sternreihe."""
    d=ImageDraw.Draw(bild); F,F2,F3,BD,GO,GO2,CR=pal      # Feld, Feld hell, Feld dunkel, Bordüre, Gold, Gold hell, Creme
    for yy in range(y+2,y+h-2,3): d.line([(x-5,yy),(x-1,yy)],fill=CR); d.line([(x+w,yy),(x+w+4,yy)],fill=CR); d.point((x-5,yy),fill=(170,150,110)); d.point((x+w+4,yy),fill=(170,150,110))
    d.rectangle([x,y,x+w-1,y+h-1],fill=F3); d.rectangle([x+2,y+2,x+w-3,y+h-3],fill=GO); d.rectangle([x+3,y+3,x+w-4,y+h-4],fill=BD)
    rau=lambda cx,cy,a,b,c:d.polygon([(cx-a,cy),(cx,cy-b),(cx+a,cy),(cx,cy+b)],fill=c)
    for xx in range(x+8,x+w-8,8):
        for yy in (y+6,y+h-7): rau(xx,yy,2,2,GO2)
    for yy in range(y+12,y+h-10,8):
        for xx in (x+6,x+w-7): rau(xx,yy,2,2,GO2)
    d.rectangle([x+9,y+9,x+w-10,y+h-10],fill=GO); d.rectangle([x+10,y+10,x+w-11,y+h-11],fill=F)
    x0,y0,x1,y1=x+11,y+11,x+w-12,y+h-12; cx,cy=(x0+x1)//2,(y0+y1)//2
    if muster=='gitter':
        n=max(3,(x1-x0)//22); m_=max(2,(y1-y0)//16); sx=(x1-x0)/float(n); sy=(y1-y0)/float(m_)
        for i in range(n):
            for j in range(m_):
                px=int(x0+sx*(i+0.5)); py=int(y0+sy*(j+0.5)); a=int(sx/2)-1; b=int(sy/2)-1
                rau(px,py,a,b,GO); rau(px,py,a-2,b-1,F2 if (i+j)%2 else F3); rau(px,py,max(2,a-6),max(1,b-4),CR if (i+j)%2 else BD); rau(px,py,2,1,GO2)
    elif muster=='streifen':
        bh=max(6,(y1-y0)//5); cols=(F2,BD,F3,BD,F2)
        for j in range(5):
            ya=y0+j*bh; yb=min(y1,ya+bh-1)
            d.rectangle([x0,ya,x1,yb],fill=cols[j]); d.line([(x0,ya),(x1,ya)],fill=GO)
            for xx in range(x0+3,x1-3,8):
                mid=(ya+yb)//2
                if j%2: d.line([(xx,mid+2),(xx+4,mid-2),(xx+8,mid+2)],fill=CR)
                else: rau(xx+2,mid,2,2,GO2)
    elif muster=='kreis':
        ry=(y1-y0)//2-2; rx=min((x1-x0)//2-4,int(ry*1.9))
        for k in (-1,1):
            for q in (-1,1): ex=cx+k*((x1-x0)//2-1); ey=cy+q*((y1-y0)//2-1); d.polygon([(ex,ey),(ex-k*14,ey),(ex,ey-q*10)],fill=F3); d.polygon([(ex-k*2,ey-q*2),(ex-k*8,ey-q*2),(ex-k*2,ey-q*6)],fill=GO)
        d.ellipse([cx-rx,cy-ry,cx+rx,cy+ry],fill=GO); d.ellipse([cx-rx+2,cy-ry+2,cx+rx-2,cy+ry-2],fill=BD); d.ellipse([cx-rx+5,cy-ry+4,cx+rx-5,cy+ry-4],fill=GO2); d.ellipse([cx-rx+6,cy-ry+5,cx+rx-6,cy+ry-5],fill=F2)
        for k in range(7):
            an=-1.5708+k*0.8976; px=cx+int((rx-12)*math.cos(an)); py=cy+int((ry-8)*math.sin(an)); rau(px,py,3,3,GO2); d.point((px,py),fill=CR)
        d.ellipse([cx-9,cy-6,cx+9,cy+6],fill=F3); d.ellipse([cx-6,cy-4,cx+6,cy+4],fill=CR); rau(cx,cy,3,2,BD)
    elif muster=='sterne':
        d.rectangle([x0+3,y0+3,x1-3,y1-3],outline=F3); n=max(2,(x1-x0)//26); sx=(x1-x0)/float(n)
        for i in range(n):
            px=int(x0+sx*(i+0.5)); rau(px,cy,7,max(3,(y1-y0)//2-4),GO); rau(px,cy,max(3,(y1-y0)//2-4),3,GO); rau(px,cy,4,3,CR); d.point((px,cy),fill=BD)
            if i<n-1: rau(int(px+sx/2),cy,2,2,F2)
ROTP=((122,28,34),(150,40,42),(96,20,28),(40,62,96),(214,170,80),(240,208,130),(232,216,180))
BLAUP=((36,62,104),(56,92,140),(26,44,78),(110,34,40),(214,170,80),(240,208,130),(232,216,180))
GRUENP=((44,84,56),(66,116,76),(30,60,42),(104,60,32),(214,170,80),(240,208,130),(232,216,180))
NACHTP=((30,52,66),(44,84,96),(20,34,48),(70,40,84),(214,170,80),(240,208,130),(232,216,180))
OCKERP=((150,84,36),(184,112,48),(112,58,28),(84,30,30),(214,170,80),(240,208,130),(232,216,180))

def fussmatte(bild,pal,x=195,y=270,w=58,h=16):
    """Matte vor der Tür im Stil der gewebten Teppiche (Edo 24.12. 14:57); ersetzt die alte Matte aus 23za in eingerichteten Häusern."""
    d=ImageDraw.Draw(bild); F,F2,F3,BD,GO,GO2,CR=pal
    for yy in range(y+1,y+h-1,3): d.line([(x-4,yy),(x-1,yy)],fill=CR); d.line([(x+w,yy),(x+w+3,yy)],fill=CR)
    d.rectangle([x,y,x+w-1,y+h-1],fill=F3); d.rectangle([x+1,y+1,x+w-2,y+h-2],fill=GO); d.rectangle([x+2,y+2,x+w-3,y+h-3],fill=BD); d.rectangle([x+4,y+4,x+w-5,y+h-5],fill=F)
    cy=y+h//2
    for i,xx in enumerate(range(x+9,x+w-6,8)):
        d.polygon([(xx-3,cy),(xx,cy-3),(xx+3,cy),(xx,cy+3)],fill=GO if i%2==0 else F2); d.point((xx,cy),fill=GO2 if i%2==0 else CR)
MATTE={'70,0':'ROTP','71,0':'BLAUP','72,0':'GRUENP','73,0':'OCKERP','74,0':'GRUENP','75,0':'OCKERP','76,0':'NACHTP'}

def prachtteppich(m,x,y,w,h):
    """Edo 23.12. 18:07: «beim Händler den roten Teppich besser machen» – ein einziger gewebter Teppich statt acht gleicher Kacheln."""
    d=ImageDraw.Draw(m.b.boden); RT=(122,28,34); RT2=(150,40,42); RT3=(96,20,28); GO=(214,170,80); GO2=(240,208,130); BL=(40,62,96); CR=(232,216,180)
    for yy in range(y+2,y+h-2,3): d.line([(x-5,yy),(x-1,yy)],fill=CR); d.line([(x+w,yy),(x+w+4,yy)],fill=CR); d.point((x-5,yy),fill=(170,150,110)); d.point((x+w+4,yy),fill=(170,150,110))
    d.rectangle([x,y,x+w-1,y+h-1],fill=RT3); d.rectangle([x+2,y+2,x+w-3,y+h-3],fill=GO); d.rectangle([x+3,y+3,x+w-4,y+h-4],fill=BL)
    for xx in range(x+8,x+w-8,8):
        for yy in (y+6,y+h-7): d.polygon([(xx,yy-2),(xx+2,yy),(xx,yy+2),(xx-2,yy)],fill=GO2)
    for yy in range(y+12,y+h-10,8):
        for xx in (x+6,x+w-7): d.polygon([(xx,yy-2),(xx+2,yy),(xx,yy+2),(xx-2,yy)],fill=GO2)
    d.rectangle([x+9,y+9,x+w-10,y+h-10],fill=GO); d.rectangle([x+10,y+10,x+w-11,y+h-11],fill=RT)
    cx,cy=x+w//2,y+h//2; a,b=w//2-16,h//2-13
    for (dx,dy) in ((1,1),(-1,1),(1,-1),(-1,-1)):                                   # Eckzwickel
        ex=x+w//2+dx*(w//2-11); ey=y+h//2+dy*(h//2-11); d.polygon([(ex,ey),(ex-dx*16,ey),(ex,ey-dy*12)],fill=RT3); d.polygon([(ex-dx*2,ey-dy*2),(ex-dx*10,ey-dy*2),(ex-dx*2,ey-dy*8)],fill=GO)
    d.polygon([(cx-a,cy),(cx,cy-b),(cx+a,cy),(cx,cy+b)],fill=GO); d.polygon([(cx-a+3,cy),(cx,cy-b+2),(cx+a-3,cy),(cx,cy+b-2)],fill=RT2)   # grosses Mittelfeld
    d.polygon([(cx-a+12,cy),(cx,cy-b+7),(cx+a-12,cy),(cx,cy+b-7)],fill=BL); d.polygon([(cx-a+16,cy),(cx,cy-b+9),(cx+a-16,cy),(cx,cy+b-9)],fill=CR)
    d.polygon([(cx-12,cy),(cx,cy-7),(cx+12,cy),(cx,cy+7)],fill=RT); d.polygon([(cx-5,cy),(cx,cy-3),(cx+5,cy),(cx,cy+3)],fill=GO2)
    for k in (-1,1):
        d.polygon([(cx+k*22,cy-3),(cx+k*25,cy),(cx+k*22,cy+3),(cx+k*19,cy)],fill=BL); d.polygon([(cx+k*(a+7),cy-4),(cx+k*(a+11),cy),(cx+k*(a+7),cy+4),(cx+k*(a+3),cy)],fill=GO2)
    for xx in range(x+14,x+w-14,6):
        if abs(xx-cx)>a-6: d.point((xx,cy-b+1),fill=GO2); d.point((xx,cy+b-1),fill=GO2)

def baeckerei():
    m=M('73,0',[LEER]*9+['t_____ee_____t'])
    # grosser gemauerter Backofen (wie der Hochofen: Kuppel, Eisenzarge, Nieten)
    x0,w=10,170; cx=x0+w/2.0; RV=(214,214,226)
    arc=lambda rx,ry,yb=70,yc=46:[(cx-rx,yb)]+[(cx+rx*math.cos(math.radians(a_)),yc-ry*math.sin(math.radians(a_))) for a_ in range(180,-1,-15)]+[(cx+rx,yb)]
    o=[Pp([(x0,74),(x0+6,26),(x0+34,2),(x0+w-34,2),(x0+w-6,26),(x0+w,74)],ZG,'stone'),R(x0+60,-8,x0+w-60,6,'#7a4a3a','stone'),R(x0+4,24,x0+w-4,30,FE,'plate')]+[Gg(xx,27,1.2,RV) for xx in range(x0+12,x0+w-6,14)]
    o+=[Pp(arc(44,24),FE,'plate'),Pp(arc(37,18),[22,12,14])]+[Gg(cx+40.5*math.cos(math.radians(a_)),46-21*math.sin(math.radians(a_)),1.1,RV) for a_ in range(15,180,25)]
    o+=feuer(cx-30,cx+30,60,(8,12,9))+[Ee(cx-12,58,8,4,'#c8904a','cloth'),Ee(cx+10,59,8,4,'#b87a3a','cloth')]
    o+=[R(x0-2,70,x0+w+2,79,ST,'stone'),R(x0-2,65,x0+w+2,72,STH,'stone'),Cc(x0+w+10,2,x0+w+16,70,1.6,WDH,'wood'),Ee(x0+w+17,74,9,5,WD3,'wood')]
    m.a(o,(x0,0,w,74),['Der Backofen, gemauert wie ein kleiner Hochofen. Drinnen liegen zwei Laibe auf dem heissen Stein.','Daneben lehnt der Brotschieber. Sein Stiel ist länger als du.'],(x0,0,w+24,88)); m.glut(cx,54,96); m.glut(cx,56,40,'255,226,130',0.5)
    # Holz, Brotregale
    o=[R(200,30,236,70,[30,20,16])]
    for r_ in range(4):
        for c_ in range(4):
            ax=205+c_*9+(4.4 if r_%2 else 0); ay=35+r_*9.4
            if ax<233: o+=[Ee(ax,ay,4.8,4.8,WD,'wood'),Ee(ax,ay,3.2,3.2,WDH,flat=1)]
    m.a(o,(200,30,36,38))
    m.a(regal(m,252,2,188,50,'brot',3),(252,0,188,48),['Brotregale bis unter die Decke: Roggenlaibe, Zöpfe und die kleinen Dinger mit Kümmel.','Ein Fach ist leer. Darauf klebt ein Zettel: «Für Oma. Nicht verkaufen!»'])
    # Knettisch in der Mitte
    o=tisch(116,116,190,40,18)+[Ee(150,132,13,9,'#ece0c4','cloth'),Ee(186,138,11,8,'#ece0c4','cloth'),Ee(182,128,9,6,'#e2d4b4','cloth'),Cc(214,126,256,136,3,WDH,'wood'),Cc(208,124.6,214,126,1.6,WD,'wood'),Cc(256,136,262,137.4,1.6,WD,'wood'),Ee(282,134,12,8,'#8a90a0','plate'),Ee(282,132,9.6,5,[236,228,206]),R(128,144,150,150,'#c8a060','cloth')]
    m.a(o,(116,118,190,54),['Der Knettisch. Drei Teiglinge gehen unter einem Tuch, das Nudelholz ist noch warm vom Rollen.','Die Platte ist so oft gescheuert worden, dass sie in der Mitte eine Mulde hat.']); m.b.fleck(100,150,230,40,(250,246,236,70)); m.b.fleck(150,170,90,26,(250,246,236,60))
    # Mehlsäcke links, Mehlfass, Backtrog
    m.a(sack(22,104,'#d8ccb0')+sack(46,110,'#cfc2a4')+sack(30,128,'#e0d6bc')+sack(56,134,'#d8ccb0')+sack(20,152,'#cfc2a4'),(6,96,64,70),['Mehlsäcke aus der Mühle. Auf jedem ist ein kleines Rad aufgestempelt.','Einer hat ein Loch. Die Mäuse wissen das auch.'])
    m.a(fass(88,150,13,22,WD,[240,234,220]),(75,146,26,32))
    m.a(kasten(8,226,96,20,18,WD3,WD)+[R(12,229,100,243,[226,214,186]),Ee(56,236,36,5,'#ece0c4','cloth')],(8,228,96,36),['Der Backtrog. Der Sauerteig darin ist älter als die Bäckerin, sagt sie.'])
    m.a(fass(128,246,12,20,DK,[70,116,160]),(116,242,24,30))
    # Verkaufstheke rechts mit Körben und Waage
    o=kasten(384,96,56,100,18,WD3,WD)+korb(410,116,'#c8904a')+korb(412,146,'#d8a860')+[Cc(398,170,426,170,0.9,GD,'plate'),Cc(412,164,412,184,1,GD,'plate'),Ee(399,176,6,2.6,GD,'plate'),Ee(425,176,6,2.6,GD,'plate'),Ee(412,186,7,2.6,'#a07828','plate')]
    m.a(o,(384,98,56,114),['Die Verkaufstheke. Zwei Körbe mit Brötchen und eine Waage, die immer ein bisschen zu deinen Gunsten lügt.'])
    # Auskühlgestell und Kisten
    o=[Cc(xx,224,xx,284,2,WD2,'wood') for xx in (318,404)]+sum([[R(316,yy,406,yy+5,WD3,'wood')]+[Ee(326+k*14,yy-1,6,3.4,('#c8904a','#b87a3a','#d8a860')[k%3],'cloth') for k in range(6)] for yy in (232,252,272)],[])
    m.a(o,(316,228,92,56),['Ein Gestell zum Auskühlen. Es duftet so, dass du kurz vergisst, warum du hier bist.'])
    m.a(kiste(250,36,30,14,14),None); m.fest.append([125,20,15,13])
    m.glut(412,130,50,'255,200,120',0.22)
    return m

def bauernhof():
    m=M('74,0',[LEER]*9+['t_____ee_____t'])
    # Heuboden links hinten mit Leiter und Gabel
    o=[Ee(60,52,66,34,'#a88a34','fur'),Ee(34,40,40,30,HEU,'fur'),Ee(96,44,46,30,HEU,'fur'),Ee(64,24,44,24,'#d8bc5c','fur'),Ee(120,62,30,18,'#b89a40','fur')]
    o+=[Cc(140,0,156,78,1.8,WD3,'wood'),Cc(160,0,176,78,1.8,WD3,'wood')]+[Cc(143+k*3.2,14+k*15,163+k*3.2,14+k*15,1.3,WD,'wood') for k in range(5)]
    o+=[Cc(92,74,76,26,1.6,WDH,'wood'),Cc(69,29,83,24,1.2,KL,'plate'),Cc(69,29,65,13,1,KL,'plate',r2=0.5),Cc(76,26.5,72,10,1,KL,'plate',r2=0.5),Cc(83,24,79,8,1,KL,'plate',r2=0.5)]
    m.a(o,(0,0,180,76),['Ein Berg Heu bis unter die Dachbalken. Irgendwo darin raschelt es.','Die Leiter führt auf den Heuboden. Eine Sprosse fehlt, und alle wissen welche.'])
    m.a(kamin(196,84,58,'#8a7a6a')+[Ee(238,42,11,8,'#3a3c48','plate'),Ee(238,36,10,3.4,'#4a4c5a','plate')],(194,0,88,62),['Die Feuerstelle. Im Kessel wärmt sich Milch, die Haut darauf ist dick wie Leder.']); m.glut(238,44,80)
    m.a(regal(m,292,2,72,48,'krug',5),(292,0,72,46),['Einmachgläser: Kirschen, Bohnen, Birnen. Und eines, in dem etwas schwimmt, das du lieber nicht erkennst.'])
    m.a(bett(388,14,'#5a7a4a'),(388,4,48,84),['Ein Bett mit Strohsack und grüner Wolldecke. Am Fussende schläft sonst die Katze.'])
    # Hühnergehege links
    o=[Ee(sx,sy,rx,ry,c,'fur') for (sx,sy,rx,ry,c) in ((30,150,20,9,'#b89a40'),(70,146,24,8,HEU),(100,160,16,8,'#a88a34'),(20,178,14,7,HEU),(104,190,16,7,'#b89a40'),(62,198,26,7,'#a88a34'),(60,172,18,8,'#d8bc5c'))]
    o+=[Cc(6,120,124,120,1.6,WD3,'wood'),Cc(6,130,124,130,1.6,WD,'wood'),Cc(124,118,124,216,2.2,WD2,'wood'),Cc(124,150,124,150,2.2,WD2,'wood')]
    o+=[Ee(88,172,15,7,'#8a6a3a','feather'),Ee(88,170,11,4.4,HEU,'fur'),Ee(84,169,2.6,2,[244,238,224]),Ee(90,170,2.6,2,[236,228,210]),Ee(87,167.4,2.4,1.9,[250,246,236])]
    for (hx,hy,c) in ((36,160,'#ece6d6'),(58,186,'#b0683a'),(30,192,'#ece6d6')):
        o+=[Ee(hx,hy,9,7,c,'feather'),Ee(hx-8,hy-4,4.4,4.4,c,'feather'),Pp([(hx-13,hy-4),(hx-16,hy-2.6),(hx-13,hy-1.6)],[230,170,60]),Gg(hx-8,hy-9,1.3,(200,40,40)),Pp([(hx+8,hy-2),(hx+14,hy-9),(hx+12,hy+1)],c,'feather'),Ee(hx-9.4,hy-5,0.8,0.8,[20,16,20])]
    o+=[Cc(6,206,124,206,1.6,WD3,'wood'),Cc(6,216,124,216,1.6,WD,'wood')]+[Cc(xx,200,xx,222,2,WD2,'wood') for xx in (8,46,86)]
    m.a(o,(0,118,128,104),['Das Hühnergehege. Drei Hennen, ein Nest und drei Eier. Die braune schaut dich an, als wüsste sie etwas.','«Irgendwo fehlt wieder ein Huhn» stimmt heute nicht. Es sind alle da.'],(0,110,136,124))
    # Tisch mit Bänken, Milchkannen, Käse
    o=kasten(190,112,110,8,8,WD,DK)+tisch(184,128,122,30,16)+[Ee(214,142,12,7,'#e8c85a','cloth'),Pp([(214,142),(226,138),(226,146)],[150,110,40]),Ee(252,140,9,5.6,'#e6e0ce','bone'),Ee(252,139.6,5.6,3,[236,230,214])]+krug(276,134,'#8a90a0',False)+[R(236,146,244,150,[236,230,212])]
    o+=kasten(190,176,110,8,8,WD,DK)
    m.a(o,(184,114,122,78),['Der Esstisch. Ein halber Käselaib, eine Schale Milch und ein Messer, das im Holz steckt.'])
    for (kx,ky) in ((330,150),(350,158)):
        m.a([Cc(kx,ky,kx,ky+18,8,'#8a90a0','plate'),Cc(kx,ky-8,kx,ky-2,4.4,'#9aa0b0','plate'),Ee(kx,ky-9,5,2,'#b0b8c8','plate'),Cc(kx-8,ky+2,kx-11,ky+8,1,FE2,'plate')],(kx-8,ky-2,16,28))
    # Spinnrad und Butterfass rechts
    o=[Cc(388,150,378,176,1.8,WD2,'wood'),Cc(426,150,434,176,1.8,WD2,'wood'),R(380,144,436,152,WD3,'wood'),Ee(396,126,17,17,WD,'wood'),Ee(396,126,13.4,13.4,[150,112,80])]+[Cc(396,126,396+13*math.cos(k*0.785),126+13*math.sin(k*0.785),0.7,WD2,flat=1) for k in range(8)]+[Ee(396,126,2.6,2.6,WDH),Cc(426,124,426,146,1.5,WD3,'wood'),Ee(426,120,5.4,7,'#ece6d6','fur')]
    m.a(o,(378,120,60,58),['Ein Spinnrad. Auf dem Rocken steckt noch ein Bausch Wolle, weich wie eine Wolke.'],(372,104,72,84))
    m.a([Pp([(408,214),(432,214),(428,246),(412,246)],WD,'wood'),R(407,220,433,223,FE2,'plate'),R(409,238,431,241,FE2,'plate'),Ee(420,214,12,4,WD3,'wood'),Cc(420,188,420,214,1.5,WDH,'wood'),Cc(414,188,426,188,1.5,WDH,'wood')],(408,212,24,36),['Das Butterfass. Stampfen, bis der Arm lahm wird, sagt der Bauer.'],(400,186,40,70))
    # Heuballen, Säcke, Futtertrog, Geräte
    hb=lambda x,y:[R(x,y+12,x+40,y+28,'#a88a34','fur'),R(x,y,x+40,y+14,HEU,'fur'),R(x+11,y,x+13.4,y+28,[120,84,40]),R(x+27,y,x+29.4,y+28,[120,84,40])]
    m.a(hb(40,244)+hb(84,250)+hb(60,226),(40,232,86,46),['Heuballen, mit Schnur gebunden. Sie riechen nach Sommer.'])
    m.a(sack(150,262,'#c0aa7c')+sack(172,270,'#b09868'),(138,256,46,30))
    m.a(kasten(280,248,110,14,12,WD,DK)+[R(284,251,386,260,[200,170,90]),Ee(310,255,14,3,HEU,'fur'),Ee(352,256,16,3,'#d8bc5c','fur')],(280,250,110,24),['Der Futtertrog. Körner, Rübenschnitz und ein Apfel, den jemand heimlich dazugelegt hat.'])
    m.a([Cc(8,84,8,108,1.2,WDH,'wood')],None)
    m.a(fass(150,208,12,20),(138,204,24,30))
    m.b.fleck(10,130,110,80,(200,170,80,60))
    dd=ImageDraw.Draw(m.b.boden)
    for _ in range(90):
        ax=rnd.uniform(6,118); ay=rnd.uniform(134,204); an=rnd.uniform(0,3.14); l=rnd.uniform(3,7); dd.line([(ax,ay),(ax+l*math.cos(an),ay+l*math.sin(an)*0.5)],fill=rnd.choice(((216,188,92),(184,154,64),(236,214,130),(150,120,50))))
    for _ in range(40):
        ax=rnd.uniform(130,430); ay=rnd.uniform(90,290); an=rnd.uniform(0,3.14); dd.line([(ax,ay),(ax+5*math.cos(an),ay+2.5*math.sin(an))],fill=rnd.choice(((216,188,92),(184,154,64))))
    m.b.fleck(150,90,60,20,(200,170,80,40)); m.b.fleck(300,200,70,26,(200,170,80,40))
    return m

def kartenstube():
    m=M('72,0',[LEER]*9+['t_____ee_____t'])
    # Der grosse Kartentisch bleibt (23zp). Eingerichtet wird die Rückwand und der Streifen vor der Tür; der Rundgang um den Tisch bleibt frei.
    m.a(regal(m,2,0,100,40,'rolle',2),(2,0,100,34),['Kartenrollen, Fach um Fach. Auf den Bändchen stehen Namen: Flüsterwald, Schilfhafen, Frostpass.'])
    m.a(regal(m,106,0,60,40,'buch',4),(106,0,60,34),['Reiseberichte und Vermessungsbücher. In fast jedem steckt ein Lesezeichen an der Stelle, wo jemand umgekehrt ist.'])
    o=[Cc(188,36,180,44,1.4,WD2,'wood'),Cc(188,36,196,44,1.4,WD2,'wood'),Cc(188,22,188,38,1.6,WD2,'wood'),Ee(188,14,12,12,'#4a7a9a','cloth'),Pp([(180,10),(186,6),(190,12),(186,18),(181,16)],[96,140,84]),Pp([(190,16),(197,12),(198,20),(193,23)],[96,140,84]),Cc(176,14,200,14,0.6,GD,flat=1)]
    m.a(o,(176,6,24,36),['Ein Globus. Das Tal ist ein Punkt, kleiner als ein Fliegendreck. Mira hat ihn trotzdem rot umkringelt.'])
    o=kasten(212,6,86,20,12,WD3,WD)+[Pp([(218,24),(292,24),(288,8),(222,8)],'#e6dcc0','cloth'),Cc(230,12,262,18,0.6,[110,90,70],flat=1),Cc(262,18,280,12,0.6,[110,90,70],flat=1),Ee(246,16,3,3,[170,60,50]),Cc(290,4,286,22,0.8,[40,36,50]),R(300,8,306,16,[36,34,48]),Cc(206,2,206,20,2,'#ece6d6','bone'),Gg(206,-1,1.6,(255,214,120))]
    m.a(o,(204,4,104,32),['Miras Zeichenpult. Die Tusche ist noch feucht, die Feder liegt quer über dem Blatt.','Sie zeichnet gerade den Südosten. Viel ist es noch nicht.']); m.glut(206,4,50,'255,214,130',0.3)
    o=[Cc(330,40,322,24,1.3,WD2,'wood'),Cc(330,40,338,24,1.3,WD2,'wood'),Cc(330,42,330,24,1.3,WD2,'wood'),Cc(316,20,346,6,3.4,GD,'plate',r2=2.4),Ee(347,5.4,3,3,'#6aa0c8','plate')]
    m.a(o,(318,8,30,34),['Ein Fernrohr auf drei Beinen. Es zeigt genau auf den Pass im Norden.'])
    m.a(bett(376,6,'#3a6a8a',44,28)+[R(424,0,436,40,'#7a3a4a','cloth')],(374,0,64,40),['Miras Bett. Es sieht aus, als würde sie selten darin schlafen.'])
    # vor der Tür (Edo 24.12.: grössere Stücke): links ein Planschrank mit flachen Schubladen, rechts ein langes Gestell mit Kartenköchern und dem Messgerät
    o=kasten(36,270,116,12,16,WD3,WD)+[R(40+k*37,285,73+k*37,290,WD2,'wood') for k in range(3)]+[R(40+k*37,292,73+k*37,297,WD2,'wood') for k in range(3)]+[Ee(56.5+k*37,287.5,1.2,1.2,GD) for k in range(3)]+[Ee(56.5+k*37,294.5,1.2,1.2,GD) for k in range(3)]
    o+=[Cc(46,275,84,277,3,'#e6dcc0','cloth'),Cc(50,271,80,272,2.6,'#d8ccac','cloth'),Ee(46,275,2.6,3,[150,126,90]),R(96,272,132,280,'#e6dcc0','cloth'),Cc(100,274,126,278,0.5,[110,90,70],flat=1),Ee(140,275,4,3,[60,60,80])]
    m.a(o,(36,274,116,30),['Ein Planschrank mit flachen Schubladen. In jeder liegt ein Stück vom Tal, sauber beschriftet.','Obenauf liegt eine verworfene Karte: «FALSCH. Der Fluss fliesst andersherum.»'],(32,262,124,44))
    o=kasten(264,274,96,10,14,WD3,WD)+[Cc(274+k*13,256+(k%2)*3,274+k*13,278,3.4,('#7a5a3a','#5a6a8a','#7a5a3a','#8a4a3a','#5a6a8a','#7a5a3a')[k],'cloth') for k in range(6)]+[Ee(274+k*13,255+(k%2)*3,3,1.6,'#e6dcc0','cloth') for k in range(6)]
    o+=[Cc(388,302,378,272,1.4,WD2,'wood'),Cc(388,302,398,272,1.4,WD2,'wood'),Cc(388,304,388,272,1.4,WD2,'wood'),R(374,262,402,272,GD,'plate'),Ee(388,259,6,3.4,'#6aa0c8','plate'),Cc(370,266,376,266,1.6,'#a07828','plate')]
    m.a(o,(264,276,140,28),['Kartenköcher aus Leder, einer für jede Himmelsrichtung und zwei für «weiss noch nicht».','Daneben das Messgerät mit der Wasserwaage. Damit hat Mira jeden Weg im Tal abgeschritten.'],(260,252,148,54))
    return m

def huette():
    # Kaels Hütte: Bett (Feld 3,1), Schal-Haken, Truhe und die Plätze für Becher, Zweig und Korb bleiben genau, wo sie sind.
    m=M('75,0',['__9_|_________',LEER,LEER,'___________C__',LEER,LEER,LEER,LEER,LEER,'t_____ee_____t'])
    m.a(kasten(4,4,50,18,14,WD3,WD)+[Ee(18,12,7,4.4,'#8a90a0','plate'),Ee(18,11,5,2.6,[110,160,196]),R(32,8,46,16,[236,230,212])],(4,4,50,30),['Dein Waschtisch. Die Schüssel hat einen Sprung, seit du sieben warst.'])
    m.a(kamin(164,62,48,'#8a7a6a'),(162,0,66,52),['Der kleine Kamin. Aldric hat dir hier beigebracht, wie man Feuer macht, ohne die Hütte anzuzünden.']); m.glut(195,36,70)
    m.a(kasten(232,8,40,12,10,WD3,WD),(232,8,40,20))
    m.a(kasten(292,-4,52,30,22,WD,WD2)+[Cc(318,28,318,46,0.6,[40,26,16],flat=1),Ee(313,38,1.6,1.6,GD),Ee(323,38,1.6,1.6,GD)],(292,0,52,46),['Dein Kleiderschrank. Drei Hemden, alle mit geflickten Ellbogen.'])
    m.a(regal(m,354,0,58,44,'buch',8),(354,0,58,38),['Dein Regal: zwei Bücher, ein Vogelnest, ein Stein, der aussieht wie ein Gesicht.'])
    m.a(tisch(62,100,70,34,16)+[Ee(84,114,8,5,'#e6e0ce','bone'),Ee(84,113.6,5,2.8,[176,120,60])]+krug(108,108,'#c8b080',False)+[R(90,124,104,130,[236,230,212])]+stuhl(40,112)+stuhl(138,112),(40,102,114,50),['Der Tisch, an dem du lesen gelernt hast. In die Kante hast du mit sechs Jahren ein K geschnitzt.'])
    webteppich(m.b.boden,170,140,150,76,OCKERP,'gitter')
    # Übungspuppe, Vorräte, Angel
    o=[Ee(40,258,13,5,WD2,'wood'),Cc(40,214,40,256,2.6,WD2,'wood'),Cc(22,224,58,224,2.4,WD3,'wood'),Ee(40,206,10,10,'#c8b080','cloth'),Pp([(28,222),(52,222),(50,246),(30,246)],'#b09868','cloth'),Cc(32,228,46,240,0.6,[90,60,40],flat=1),Cc(60,200,66,250,1.3,WDH,'wood')]
    m.a(o,(24,220,34,42),['Deine Übungspuppe aus Stroh. Sie hat mehr Hiebe abbekommen als jeder Käfer im Tal.','Daneben lehnt das Holzschwert, mit dem alles angefangen hat.'],(16,196,60,74))
    m.a(fass(100,252,12,20)+sack(128,266,'#b09868'),(88,248,52,36))
    m.a(kiste(8,150,30,14,14)+topf(24,146),(8,150,30,28))
    m.a([Cc(396,190,410,262,1,WDH,'wood'),Cc(396,190,388,230,0.4,[200,200,210],flat=1)]+korb(398,268,[110,140,170])+[Ee(366,270,8,5,'#5a4630','cloth'),Ee(378,273,7,4,'#5a4630','cloth')],(358,262,54,20),['Deine Angel, ein Korb und die Stiefel für den Bach. Im Korb liegt nichts. Wie immer.'],(354,186,64,100))
    o=[Ee(172,278,26,10,WD2,'wood'),R(146,258,198,278,WD,'wood'),Ee(172,258,26,10,WD3,'wood'),Ee(172,258,22,7.6,[70,116,160]),Ee(164,256,7,2,[150,196,224]),R(145,264,199,267,FE2,'plate'),R(145,274,199,277,FE2,'plate'),Cc(200,250,206,262,1.6,'#e6e0ce','cloth')]
    m.a(o,(146,254,52,32),['Der Badezuber. Samstags, ob du willst oder nicht. Das war Aldrics einzige feste Regel.'])
    m.a(kasten(406,168,34,70,10,WD3,WD)+[Ee(423,184,12,8,'#b0322c','cloth'),Ee(423,206,12,8,'#3a6a8a','cloth'),Ee(423,226,12,7,'#c8a848','cloth')],(406,170,34,80),['Die Bank am Fenster mit drei Kissen. Von hier sieht man bis zum Dorfbrunnen.'])
    o=[R(300,254,342,288,[30,20,16])]                                   # nicht bei Feld 8,2: dort steht nach dem Abspann der Zweig von Aldrics Stab
    for r_ in range(3):
        for c_ in range(4):
            ax=306+c_*9.6+(4.6 if r_%2 else 0); ay=260+r_*10
            if ax<339: o+=[Ee(ax,ay,4.8,4.8,WD,'wood'),Ee(ax,ay,3.2,3.2,WDH,flat=1)]
    m.a(o,(300,254,42,34),['Brennholz für den Winter. Die Hälfte hast du selbst gespalten, die schiefe Hälfte.'])
    o=tisch(6,56,40,30,12)+[Cc(12,62,30,66,2,WDH,'wood'),Ee(36,74,4,3,WDH,'wood'),Cc(14,76,26,78,0.8,KL,'plate'),Ee(22,68,3,2,[226,214,184])]
    m.a(o,(6,58,40,40),['Deine Werkbank. Ein halb geschnitzter Vogel, ein Messer und sehr viele Späne.'])
    webteppich(m.b.boden,70,170,76,40,GRUENP,'sterne'); m.b.fleck(8,90,36,12,(226,214,184,60))
    m.a(kasten(400,110,40,30,14,WD3,WD)+topf(412,120,'#5a8a5a')+[Ee(428,122,6,4,[236,230,212])],(400,112,40,42),['Eine Kommode. In der obersten Schublade liegen alle Zähne, die du je verloren hast. Aldric hat sie aufgehoben.'])
    return m

def aldric():
    # Aldrics Haus: Kaels Bild (Wand über Feld 7,1), Truhe (11,3) und Falltür (11,9) bleiben frei und erreichbar.
    m=M('76,0',[LEER,LEER,'__________C___',LEER,LEER,LEER,LEER,LEER,LEER,'t_____ee_____t'])
    m.a(regal(m,2,0,184,46,'buch',11)+[Cc(150,2,164,58,1.6,WD3,'wood'),Cc(168,2,182,58,1.6,WD3,'wood')]+[Cc(153+k*3.4,12+k*13,171+k*3.4,12+k*13,1.2,WD,'wood') for k in range(4)],(2,0,184,42),['Schriften über die sieben Siegel, vom Boden bis zur Decke. Viele Rücken sind von Hand beschriftet.','Eine Leiter lehnt am Regal. Auf der obersten Sprosse liegt ein aufgeschlagenes Buch.'],(0,0,190,60))
    m.a(kamin(228,66,50,'#7a6a70'),(226,0,70,54),['Der Kamin. Auf dem Sims steht nichts ausser Staub und einer einzelnen Kerze.']); m.glut(261,38,76)
    m.a(regal(m,302,0,98,46,'krug',12),(302,0,98,42),['Gläser mit Asche, jede Probe beschriftet: Ruine, Mühle, Höhlen. Aldric hat sie dreihundert Jahre lang gesammelt.'])
    o=[Cc(424,40,416,48,1.4,WD2,'wood'),Cc(424,40,432,48,1.4,WD2,'wood'),Cc(424,26,424,42,1.6,WD2,'wood'),Ee(424,16,13,13,'#4a7a9a','cloth'),Pp([(416,12),(422,8),(426,14),(421,20)],[96,140,84]),Cc(411,16,437,16,0.6,GD,flat=1)]
    m.a(o,(412,8,26,40),['Ein Globus, älter als das Dorf. Das Tal heisst darauf noch «Malgrims Grund».'])
    # Sessel am Feuer
    m.a([R(240,84,284,112,'#6a3a3a','cloth'),Ee(262,104,20,10,'#7a4444','cloth'),R(238,72,286,92,'#5a3030','cloth'),Ee(242,98,5,11,'#6a3a3a','cloth'),Ee(282,98,5,11,'#6a3a3a','cloth')],(240,80,44,34),['Aldrics Sessel. Die Armlehnen sind dort abgewetzt, wo seine Hände lagen.'])
    # grosser Schreibtisch
    o=tisch(30,92,110,38,16)+[Pp([(40,124),(90,124),(86,98),(44,98)],'#e6dcc0','cloth'),Cc(50,106,80,110,0.6,[110,90,70],flat=1),Cc(50,114,74,116,0.6,[110,90,70],flat=1),Cc(98,98,98,112,2,'#ece6d6','bone'),Gg(98,95,1.6,(255,214,120)),Ee(98,114,5,2,GD,'plate'),R(112,104,120,112,[36,34,48]),Cc(124,96,118,110,0.8,[236,230,212]),R(104,118,128,126,[120,60,50]),R(106,114,130,120,[60,96,150])]+stuhl(76,142)
    m.a(o,(30,94,110,66),['Aldrics Schreibtisch. Ein angefangener Brief, die Tinte längst trocken.','«Kael, wenn du das liest» steht da. Weiter ist er nie gekommen.']); m.glut(98,100,50,'255,214,130',0.3)
    # Siegeltisch in der Mitte
    webteppich(m.b.boden,134,126,196,112,NACHTP,'kreis')
    cx,cy=232,180
    o=[Cc(cx,cy+6,cx,cy+22,4,WD2,'wood'),Ee(cx,cy+4,34,17,WD2,'wood'),Ee(cx,cy-2,34,16,WD3,'wood'),Ee(cx,cy-2,26,11,'#3a3640','plate'),Ee(cx,cy-2,23,9.4,'#55515c','stone')]+[Gg(cx+17*math.cos(k*0.8976),cy-2+6.4*math.sin(k*0.8976),1.5,(255,215,90)) for k in range(7)]+[Ee(cx,cy-2,3,1.6,[20,16,24])]
    m.a(o,(cx-34,cy-12,68,34),['Ein runder Tisch mit einer Steinscheibe. Sieben kleine Lichter stehen im Kreis, eines für jedes Siegel.','In der Mitte ist ein Loch, schwarz wie ein Brunnen.']); m.glut(cx,cy-2,44,'255,215,90',0.3)
    # Bett, Nachttisch, Bücherstapel, Schild, Regal rechts
    m.a(bett(8,194,'#3a4a6a'),(8,184,48,84),['Aldrics Bett. Schmal und hart, wie für jemanden, der nicht gern schläft.'])
    m.a(kasten(62,196,22,16,12,WD3,WD)+[Cc(73,190,73,202,1.6,'#ece6d6','bone'),R(66,204,80,208,[120,60,50])],(62,198,22,26))
    stapel=lambda x,y,n:[R(x+((k*5)%3)-1,y-k*4,x+20+((k*5)%3),y-k*4+4.4,BUCH[(k*3+int(x))%7],None) for k in range(n)]
    m.a(stapel(150,138,3)+stapel(176,128,5),(150,120,48,24),['Bücherstapel auf dem Boden. Das Regal ist seit hundert Jahren voll.'])
    m.a(stapel(100,262,4),(100,250,22,18))
    m.a([Pp([(404,104),(440,104),(440,138),(422,156),(404,138)],'#7a8090','plate'),Pp([(410,110),(434,110),(434,136),(422,148),(410,136)],'#8a2a30','cloth'),Ee(422,126,5,5,GD,'plate'),Cc(398,96,398,160,1.6,WD2,'wood')],(400,106,40,50),['Ein alter Schild an der Wand, das Wappen fast abgegriffen. «Schildträger» nannten sie ihn einmal.'])
    m.a(regal(m,384,196,56,48,'buch',14),(384,198,56,44),['Noch mehr Bücher. In diesem Regal stehen nur solche, die er selbst geschrieben hat.'])
    m.a(topf(300,262,'#5a8a5a')+[Ee(300,250,9,7,[70,120,60]),Ee(294,246,5,5,[90,140,70])],(292,252,16,18))
    return m

def laden():
    # Oswins Laden: Theke, Wandregale, Verkaufsregale links und rechts und der Teppich bleiben. Dazu kommt Lager hinter der Theke und Ware im Raum.
    m=M('shop',['################','#HHHH#HHHH#HHHH#','#______________#','#______________#','#UJKKKKKKKKKKJU#','#______________#','#S____________S#','#S____________S#','#S____________S#','#p____________p#','#______________#','#######OO#######'])   # wie bisher, nur ohne die acht Teppichkacheln
    prachtteppich(m,152,184,144,80)
    m.a(fass(40,40,13,22)+fass(68,52,12,20,DK)+sack(28,76,'#b09868'),(26,36,56,48))
    m.a(kiste(360,34,34,16,16)+kiste(398,44,30,14,14,DK)+kiste(366,22,26,10,10,DK)+[Cc(340,30,346,84,1.6,WD3,'wood'),Cc(356,30,362,84,1.6,WD3,'wood')]+[Cc(342+k*1.6,40+k*12,358+k*1.6,40+k*12,1.2,WD,'wood') for k in range(4)],(340,30,90,50))
    # Warentische links und rechts vom Teppich
    o=tisch(84,168,56,66,14)+[Cc(92,178,132,178,4,'#8a2a30','cloth'),Cc(92,190,132,190,4,'#3a6a8a','cloth'),Cc(92,202,132,202,4,'#c8a848','cloth')]+topf(100,220,'#b0603a')+topf(122,222,'#8a90a0')
    m.a(o,(84,170,56,78),['Stoffballen in Rot, Blau und Gelb, dazu Töpfe in allen Grössen. «Greif zu, aber nur mit den Augen.»'])
    o=tisch(308,168,56,66,14)+[Ee(322,182,7,7,GD,'plate'),Ee(322,182,4,4,[255,236,170]),Ee(346,182,7,7,GD,'plate'),Ee(346,182,4,4,[255,236,170]),Cc(318,202,350,206,2.4,'#c8b080','cloth'),Cc(318,210,350,214,2.4,'#b09868','cloth'),R(318,222,332,230,[120,60,50]),R(336,220,352,228,[60,96,150])]
    m.a(o,(308,170,56,78),['Laternen, Seile und zwei Bücher mit Preisschild. Eine Laterne brennt, damit man sieht, dass sie es kann.']); m.glut(334,182,44,'255,226,150',0.3)
    # Fass mit Stäben und Besen, Kisten bei der Tür
    m.a(fass(170,292,12,18)+[Cc(164,262,166,290,1.2,WDH,'wood'),Cc(172,258,172,290,1.2,WD3,'wood'),Cc(178,264,176,290,1.2,WDH,'wood'),Pp([(160,254),(168,254),(167,264),(162,264)],HEU,'fur')],(158,288,24,24),['Besen, Wanderstäbe und ein Speer, den Oswin als «Stab mit Spitze» verkauft.'],(154,254,32,60))
    m.a(kiste(280,290,34,12,12)+[Ee(290,288,6,5,[200,60,50]),Ee(302,289,6,5,[210,80,50]),Ee(296,285,6,5,[190,50,50])],(280,290,34,24),['Eine Kiste Äpfel von Lenas Hof. Drei für einen Rubin, steht auf dem Zettel.'])
    m.a(sack(96,290,'#c0aa7c')+sack(118,296,'#b09868'),(84,286,46,24))
    return m

NEU={'73,0':baeckerei,'74,0':bauernhof,'72,0':kartenstube,'75,0':huette,'76,0':aldric,'shop':laden}
RAEUME={'70,0':schmiede,'71,0':gasthaus}
if __name__=='__main__':
    import sys
    D=json.load(open('raum/einrichtung.json')); nur=sys.argv[1:]
    try: ALT=json.load(open('raum/einrichtung2.json'))
    except Exception: ALT={}
    def fertig(k,prims,boden,nach=()):
        a,gl=render(prims,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA')
        d=ImageDraw.Draw(im)
        for f in nach: f(d)
        m=im.split()[3].point(lambda v:255 if v>160 else 0); aus=Image.new('RGBA',(W,H))
        for (dx,dy,al) in ((7,9,46),(4,5,50),(1,2,60)):
            sch=Image.new('RGBA',(W,H)); sch.paste((14,10,18,al),(dx,dy),m.crop((0,0,W-dx,H-dy))); aus.alpha_composite(sch)
        ges=Image.new('RGBA',(W,H)); ges.alpha_composite(boden); ges.alpha_composite(aus); ges.alpha_composite(im)
        ges.save('raum/raum2_%s.png'%k.replace(',','_')); b=io.BytesIO(); ges.save(b,'PNG'); print(k,len(b.getvalue())//1024,'KB',len(prims),'Teile'); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
    for k,f in RAEUME.items():
        if nur and k not in nur: D[k]=ALT.get(k,D[k]); continue
        bo=Image.open('raum/boden_%s.png'%k.replace(',','_')).convert('RGBA')
        if k=='71,0':
            rb=E1.Raum('x'); webteppich(rb.boden,92,118,204,106,BLAUP,'streifen'); rb.fleck(226,236,40,16,(60,30,20,50)); E1.spielstil(rb.boden); bo=rb.boden
        mt=E1.Raum('m'); fussmatte(mt.boden,globals()[MATTE[k]]); E1.spielstil(mt.boden); bo.alpha_composite(mt.boden)
        D[k]['bild']=fertig(k,f(),bo)
    for k,f in NEU.items():
        if nur and k not in nur:
            if k in ALT: D[k]=ALT[k]
            continue
        m=f()
        if k in MATTE: fussmatte(m.b.boden,globals()[MATTE[k]])
        E1.spielstil(m.b.boden); D[k]={'rows':m.rows,'bild':fertig(k,m.o,m.b.boden,m.nach),'fest':[[round(v,1) for v in r] for r in m.fest],'texte':m.texte,'licht':m.licht}
    json.dump(D,open('raum/einrichtung2.json','w'))
