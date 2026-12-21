# Edo 21.12. 11:55: Makeover für 10 Gegner und 9 Objekte/Gegenstände (Liste in PLAN.md). Alles 32x32 im Stil der übrigen Figuren (chibi.Cv: Kontur + Kantenlicht).
import json,base64,io,math
from PIL import Image
from chibi import Cv
def tri(c,a,b,d,col,flat=False,pid=None):
    pts=[]; xs=[a[0],b[0],d[0]]; ys=[a[1],b[1],d[1]]
    for y in range(int(min(ys)),int(max(ys))+1):
        for x in range(int(min(xs)),int(max(xs))+1):
            def s(p,q): return (x+0.5-q[0])*(p[1]-q[1])-(p[0]-q[0])*(y+0.5-q[1])
            d1,d2,d3=s(a,b),s(b,d),s(d,a)
            if not((d1<0 or d2<0 or d3<0) and (d1>0 or d2>0 or d3>0)): pts.append((x,y))
    return c.px(pts,col,flat,pid)
def dick(c,x0,y0,x1,y1,col,flat=False,w=2,pid=None):
    pid=pid or c.part()
    for k in range(w):
        dx,dy=(0,k) if abs(x1-x0)>=abs(y1-y0) else (k,0); c.line(x0+dx,y0+dy,x1+dx,y1+dy,col,flat,pid)
    return pid
def blob():
    c=Cv(); c.ell(16,28,10,2,'#2a1a4a',True)
    p=c.ell(16,19,10,8,'#7a4ad0'); c.ell(16,24,11,4.5,'#7a4ad0',pid=p); c.ell(16,27.4,10,1.6,'#5a34a8',True)
    c.px([(6,28),(9,29),(22,29),(26,28)],'#5a34a8')
    c.ell(19,22,4,3.6,'#5a34a8',True); c.ell(19,22,2,1.8,'#4a2a8a',True)        # Kern
    c.ell(11.5,15.5,3,2,'#c8a8ff',True); c.px([(9,18),(10,19)],'#c8a8ff')          # Glanz
    for ex in (12,20): c.ell(ex,20,2.2,2.6,'#f4f0ff',True); c.rect(ex,20,ex+1,22,'#1a1024',True); c.px([(ex,19)],'#ffffff')
    c.px([(15,24),(16,25),(17,24)],'#2a1a4a'); c.px([(24,13),(25,12)],'#c8a8ff')
    return c.img()
def wolf():
    c=Cv(); F='#5e6a7c'; H='#aab6c4'; D='#3a4454'
    for x in (9,21): c.rect(x,22,x+1,28,D); c.px([(x+2,28)],D)                     # hintere Beine
    c.ell(4,13,2.6,3.8,F); c.px([(3,9),(4,9),(2,11)],H); c.line(6,16,8,18,F,False) # buschiger Schwanz
    c.ell(14,19,8.5,4.8,F); c.ell(19,20.5,4,4.2,H)                                 # Rumpf, helle Brust
    c.px([(8,14),(11,14),(14,14),(17,14)],D); c.px([(9,23),(12,24),(15,24)],H)
    for x in (12,18): c.rect(x,22,x+1,28,F); c.px([(x+2,28)],F); c.px([(x,28)],H)
    c.ell(23.5,13.5,4.6,4.2,F); c.rect(25,14,29,17,H); c.px([(30,14),(30,15)],'#141018'); c.px([(27,18),(29,18)],'#ffffff'); c.rect(25,18,29,18,'#3a1014',True)
    tri(c,(20,10),(21,5),(23,9),F); tri(c,(24,9),(26,5),(27,10),F); c.px([(21,7),(25,7)],'#d88a8a')
    c.rect(24,12,25,13,'#ffd040',True); c.px([(25,13)],'#141018'); c.px([(23,11),(24,11),(25,11)],D)
    c.px([(21,16),(22,17),(20,17)],H)
    return c.img()
def kraehe(fr):
    c=Cv(); B='#2c2c40'; F='#44445e'; L='#6a6a8c'
    for s in (-1,1):
        sx=16+s*3; tip=(16+s*13,7 if fr==0 else 23); mid=(16+s*9,11 if fr==0 else 20)
        tri(c,(sx,13),tip,(sx,19),F); tri(c,(sx,13),mid,(16+s*11,16),B)
        for k in range(3):
            fx=tip[0]-s*k*3; fy=tip[1]+(k*2 if fr==0 else -k*2); c.px([(fx,fy),(fx-s,fy+(1 if fr==0 else -1))],L)
        c.line(sx,14,tip[0]-s,tip[1]+(1 if fr==0 else -1),'#1a1a28',True)
    c.rect(14,21,18,25,B); c.px([(13,26),(16,27),(19,26)],F)                       # Schwanzfächer
    c.ell(16,17,4,5.2,B); c.ell(16,18,2.2,3,F,True)
    c.ell(16,10.5,3.6,3.3,B); c.px([(14,8),(15,7),(17,7)],L)
    tri(c,(14.5,12),(17.5,12),(16,16),'#e8a030',True); c.px([(16,12)],'#ffd070')
    c.px([(13,10),(19,10)],'#ff4a3a'); c.px([(13,9),(19,9)],'#ffffff')
    c.px([(14,24),(18,24)],'#e8a030')
    return c.img()
def irrlicht(fr):
    c=Cv(); A='#58e0c8'; B='#a8fff0'; K='#f0fffc'; s=1 if fr else -1
    c.ell(16,19,5.6,6.2,A); tri(c,(12,15),(20,15),(16+s*2,6),A); c.px([(16+s*2,5),(16+s*3,4)],A)
    c.px([(9,13+fr),(23,10-fr),(8,22),(24,20+fr)],B)
    c.ell(16,20,3.6,4.2,B,True); tri(c,(14,17),(18,17),(16+s,10),B,True); c.ell(16,21,2,2.4,K,True)
    c.rect(13,18,14,20,'#0e3a3a',True); c.rect(18,18,19,20,'#0e3a3a',True); c.px([(13,18),(18,18)],'#ffffff'); c.px([(15,22),(16,23),(17,22)],'#0e3a3a')
    c.px([(12,26),(16,27),(20,26)],A)
    return c.img()
def glutling(fl):
    c=Cv(); R='#3c3034'; D='#261e22'; G='#ffb040' if fl else '#ef7d32'; Y='#fff0a0' if fl else '#ffcd75'
    c.rect(9,25,12,28,D); c.rect(20,25,23,28,D)
    c.ell(16,19.5,9.5,7.5,R); tri(c,(8,15),(11,8),(14,14),R); tri(c,(14,13),(17,6),(20,13),R); tri(c,(19,14),(23,9),(25,16),R)
    c.px([(11,11),(17,9),(23,12)],'#5a4a4e')
    for a,b in (((10,18),(14,22)),((14,22),(13,26)),((18,15),(21,20)),((21,20),(19,25)),((14,22),(18,21))): c.line(a[0],a[1],b[0],b[1],G,True)
    c.px([(14,22),(21,20)],Y)
    for ex in (12,19): c.rect(ex,17,ex+2,18,Y,True); c.px([(ex+1,18)],'#ffffff')
    c.rect(13,23,19,24,'#1a0c0c',True); c.px([(14,23),(16,23),(18,23)],G)
    if fl:
        tri(c,(14,8),(16,1),(18,8),'#ef7d32',True); tri(c,(15,8),(16,4),(17,8),'#ffcd75',True); c.px([(10,6),(22,5),(7,12),(25,10)],'#ffcd75')
    return c.img()
def wurm(fr):
    c=Cv(); s=1.6 if fr else -1.6; S='#c88e62'; L='#ecc49a'; D='#8a5a3a'
    c.ell(16,28,11,3,'#5a3a22'); c.px([(6,27),(9,29),(23,29),(26,27),(13,30),(19,30)],'#3a2414'); c.px([(8,26),(24,26)],'#86603c')
    seg=[(16+s*0.9,24.5,4.8,3.2),(16+s*0.3,20,4.5,3.2),(16-s*0.5,15.5,4.3,3.2),(16-s*1.0,11,4.2,3.2)]
    for (x,y,rx,ry) in seg: c.ell(x,y,rx,ry,S); c.ell(x-1,y-0.5,1.6,1.4,L,True); c.line(x-rx+1,y+ry-0.6,x+rx-1,y+ry-0.6,D,True)
    hx_=16-s*1.4; c.ell(hx_,6.5,4.6,3.8,S); c.ell(hx_,6.2,2.8,2.3,'#3a0c10',True); c.ell(hx_,6.4,1.3,1,'#0e0406',True)
    for (dx,dy) in ((-3,-1),(-2,1),(0,2),(2,1),(3,-1),(-1,-2),(1,-2)): c.px([(round(hx_+dx),round(6.2+dy))],'#fff6e0')
    c.px([(round(hx_-5),5),(round(hx_+5),5)],D); c.px([(round(hx_-6),4),(round(hx_+6),4)],'#fff6e0')
    return c.img()
def laeufer():
    c=Cv(); T='#2e7c7c'; H='#6ac8c0'; B='#16323a'
    for s in (-1,1):
        for (a,k,e) in (((12,13),(7,9),(4,13)),((12,16),(6,16),(3,20)),((12,19),(7,23),(5,27))):
            A=(16+s*(16-a[0])*-1,a[1]); K=(16-s*(16-k[0]),k[1]); E=(16-s*(16-e[0]),e[1])
            dick(c,16-s*4,a[1],K[0],K[1],B,True,2); dick(c,K[0],K[1],E[0],E[1],B,True,2); c.px([K],'#3a6a72'); c.px([E,(E[0],E[1]+1)],'#6ac8c0')
    c.ell(16,17,5,6.2,T); c.line(16,12,16,22,B,True); c.ell(13.5,14.5,1.6,2.2,H,True); c.px([(12,19),(20,15),(19,20)],'#1e5a5a')
    c.ell(16,10,3.4,2.8,B); c.px([(14,9),(18,9)],'#ff4a3a'); c.px([(14,8),(18,8)],'#ffb0a0')
    c.px([(13,7),(12,6),(19,7),(20,6),(12,5),(20,5)],B); c.px([(15,12),(17,12)],'#fff6e0')
    return c.img()
def schemen():
    c=Cv(); C='#4c3a5c'; T='#7c6a92'; D='#2a1e36'
    c.ell(16,29,7,1.6,'#1a1024',True)
    tri(c,(9,14),(23,14),(16,30),C); c.rect(10,13,22,22,C)
    for x,y in ((10,25),(11,27),(13,29),(19,29),(21,27),(22,25),(16,30)): c.px([(x,y)],C)
    c.px([(12,23),(14,26),(18,25),(20,22)],D)
    c.ell(16,11,6.6,6.4,C); c.px([(10,7),(11,6),(12,5),(13,5)],T); c.line(10,14,22,14,T,True)
    c.ell(16,12,3.8,4.2,'#0c0812',True)
    for ex in (14,18): c.px([(ex,12),(ex,11)],'#ff5a3a'); c.px([(ex,10)],'#ffb090')
    for s in (-1,1):
        hx_=16+s*9; c.line(16+s*6,16,hx_,19,C,False); c.ell(hx_,20,1.8,1.8,'#cdbfa8'); c.px([(hx_-1,22),(hx_,23),(hx_+1,22)],'#cdbfa8')
    c.px([(7,10),(25,8),(6,24),(26,22)],T)
    return c.img()
def bat(fr):
    c=Cv(); B='#4a2a5c'; M='#7a4690'; K='#2a1438'
    tip={0:(3,5),1:(2,14),2:(6,24)}[fr]; el={0:(8,9),1:(8,12),2:(9,18)}[fr]
    for s in (-1,1):
        X=lambda x: 16+s*(16-x)*-1 if False else (16-s*(16-x))
        sh=(X(13),13); T=(X(tip[0]),tip[1]); E=(X(el[0]),el[1]); low=(X(12),20 if fr<2 else 22)
        tri(c,sh,T,low,M); tri(c,sh,E,T,M)
        for k in (0.33,0.66):                                               # Fingerknochen
            px_=T[0]+(low[0]-T[0])*k; py_=T[1]+(low[1]-T[1])*k; c.line(sh[0],sh[1],round(px_),round(py_),K,True)
        c.line(sh[0],sh[1],T[0],T[1],K,True); c.px([T],'#e8d0f0')
        for k in (0.2,0.5,0.8): c.px([(round(T[0]+(low[0]-T[0])*k),round(T[1]+(low[1]-T[1])*k)+ (1 if fr<2 else 0))],K)
    c.ell(16,17,3.6,4.8,B); c.ell(16,18,1.8,2.6,'#6a3a7c',True)
    c.ell(16,11.5,3.8,3.3,B); tri(c,(12,10),(12,5),(15,9),B); tri(c,(17,9),(20,5),(20,10),B); c.px([(13,7),(19,7)],'#d88ab0')
    c.px([(14,11),(18,11)],'#ff3a3a'); c.px([(14,10),(18,10)],'#ffb0a0'); c.px([(15,14),(17,14)],'#ffffff'); c.px([(16,13)],'#1a0c20')
    c.px([(15,22),(17,22)],K)
    return c.img()
# ---------- Objekte ----------
def steinkopf():
    c=Cv(); S='#7c7888'; L='#a8a4b4'; D='#4a4656'
    c.rect(3,4,28,29,S); c.rect(3,4,28,6,L,True); c.rect(3,27,28,29,D,True); c.rect(3,4,4,29,L,True); c.rect(27,6,28,29,D,True)
    for x,y in ((5,6),(26,6),(5,27),(26,27)): c.px([(x,y)],'#d8d4e0')
    c.rect(7,9,13,10,D,True); c.rect(18,9,24,10,D,True); c.px([(13,11),(18,11)],D)                # Brauen
    for ex in (8,19): c.rect(ex,12,ex+4,15,'#141018',True); c.rect(ex+1,13,ex+2,14,'#ff3a3a',True); c.px([(ex+1,13)],'#ffb0a0')
    c.rect(15,13,16,19,D,True); c.px([(14,19),(17,19)],D); c.px([(15,13),(15,14)],L)
    c.rect(9,22,22,25,'#141018',True)
    for x in (10,13,16,19): c.rect(x,22,x+1,23,'#d8d4e0',True)
    for x in (11,14,17,20): c.px([(x,25)],'#d8d4e0')
    c.line(22,7,25,12,D,True); c.px([(24,13),(6,20),(7,21)],D)
    c.px([(4,26),(5,27),(6,28),(25,28),(24,27)],'#4a8a4a'); c.px([(5,26),(26,27)],'#6ab05a')
    return c.img()
def ofen():
    c=Cv(); Z='#8a4a3a'; ZD='#5a2a24'; ZL='#b86a4e'
    c.rect(3,3,28,30,Z)
    for y in range(4,30,4):
        c.line(3,y,28,y,ZD,True)
        for x in range(5+(y//4%2)*3,28,6): c.px([(x,y+1),(x,y+2),(x,y+3)],ZD)
    for x,y in ((6,6),(18,10),(24,18),(8,22)): c.px([(x,y),(x+1,y)],ZL)
    c.rect(1,7,30,9,'#8a5a30'); c.rect(1,7,30,7,'#c8904e',True)                                   # Sims
    c.ell(16,20,8.5,8,'#3a2a2a'); c.rect(8,20,24,30,'#3a2a2a',pid=None); c.ell(16,21,7,6.5,'#140c0e',True); c.rect(9,21,23,30,'#140c0e',True)
    c.rect(9,28,23,30,'#2a1a14',True); c.px([(11,28),(15,29),(20,28)],'#ef7d57')                   # Glutbett
    tri(c,(11,29),(13,20),(16,29),'#ef7d57',True); tri(c,(15,29),(18,18),(21,29),'#ef7d57',True); tri(c,(13,29),(16,22),(19,29),'#ffcd75',True); c.px([(16,27),(16,26),(15,28),(17,28)],'#fff6d0')
    c.px([(12,17),(20,15),(14,13)],'#ffcd75')
    c.rect(12,3,20,5,'#4a4654',True); c.px([(13,2),(16,2),(19,2)],'#4a4654')
    return c.img()
def kohlehaufen():
    c=Cv(); K='#2c2832'; L='#5a5666'; c.ell(16,29,13,2,'#141018',True)
    for (x,y,rx,ry) in ((9,24,5.5,4.5),(23,24,5.5,4.5),(16,25,6,4.5),(12,18,5,4.5),(20,18,5,4.5),(16,12,5,4.5)):
        c.ell(x,y,rx,ry,K); c.px([(int(x-2),int(y-2)),(int(x-1),int(y-3))],L); c.px([(int(x+2),int(y+1))],'#16121a')
    for x,y in ((13,22),(19,21),(16,16),(10,26),(22,27)): c.px([(x,y)],'#ef7d32'); c.px([(x+1,y)],'#ffcd75')
    c.px([(14,9),(18,10)],'#8a8698')
    return c.img()
def fels():
    c=Cv(); S='#767684'; L='#a6a6b6'; D='#4a4a58'
    c.ell(16,29,13,2,'#1a1a22',True)
    c.ell(16,18,12.5,11,S); tri(c,(6,13),(15,6),(19,13),L); tri(c,(6,13),(19,13),(11,19),L); c.px([(9,10),(12,8)],'#d0d0dc')
    tri(c,(19,13),(27,16),(22,27),D); c.line(15,6,19,13,D,True); c.line(19,13,22,27,'#32323e',True); c.line(11,19,19,13,D,True); c.line(11,19,13,28,D,True)
    c.px([(24,22),(25,20),(8,24),(16,24),(17,25)],'#32323e')
    c.ell(5,27,2.6,2.2,S); c.ell(27,27,2.2,1.8,S); c.px([(4,26),(26,26)],L)
    c.px([(9,26),(10,27),(11,27),(21,28),(22,28)],'#4a8a4a'); c.px([(10,26)],'#6ab05a')
    return c.img()
def kreuz():
    c=Cv(); R='#b4342a'; L='#e8604e'; D='#6e1c18'
    c.ell(16,17,12,10,'#6a4a2c',True); c.ell(16,17,10,8,'#7c5834',True)                            # aufgewühlte Erde
    for x,y in ((6,14),(25,13),(8,24),(24,23),(16,8),(15,27),(11,10),(22,26)): c.px([(x,y)],'#4a3220'); c.px([(x+1,y-1)],'#9a7448')
    p1=dick(c,7,8,24,25,R,False,4); p2=dick(c,24,8,7,25,R,False,4)
    for k in range(0,17,4): c.px([(8+k,8+k)],L); c.px([(25-k,9+k)],L)
    c.px([(8,9),(25,9),(8,27),(25,27),(16,18)],'#d8d4e0'); c.line(9,11,22,24,D,True); c.line(23,12,10,25,D,True)
    return c.img()
def grube():
    c=Cv(); S='#5e5868'; L='#8a8496'; D='#2e2a38'
    c.rect(0,0,31,31,S)
    for k in range(0,32,8):
        c.px([(k,0),(k,1),(k,2),(k+4,29),(k+4,30),(k+4,31),(0,k+4),(1,k+4),(2,k+4),(29,k),(30,k),(31,k)],D)
    c.rect(0,0,31,0,L,True); c.rect(0,0,0,31,L,True); c.rect(0,31,31,31,D,True); c.rect(31,0,31,31,D,True)
    c.rect(3,3,28,28,'#1c1824',True); c.rect(3,3,28,4,'#0c0a10',True); c.rect(3,3,4,28,'#0c0a10',True)
    c.rect(5,7,28,28,'#131019',True); c.rect(7,11,28,28,'#0b0910',True); c.rect(10,16,28,28,'#050408',True)
    for x in range(6,28,5): c.px([(x,5),(x+1,5),(x,6)],'#2a2634')                                  # Mauerfugen der Innenwand
    for y in range(8,28,5): c.px([(5,y),(5,y+1)],'#221e2c')
    c.px([(24,26),(25,26),(26,27),(22,27)],'#2a2634'); c.px([(25,25)],'#4a4458'); c.px([(12,24),(13,24)],'#1a1622')
    return c.img()
def heu():
    c=Cv(); H='#d6ae4a'; L='#f4d880'; D='#9a7428'
    c.ell(16,29,13,2,'#2a2010',True)
    c.rect(4,10,27,27,H); c.rect(3,12,28,25,H,pid=None)
    for y in range(11,27,2):
        for x in range(5+(y%4),27,5): c.line(x,y,x+3,y,D if (x+y)%3 else L,True)
    for x,y in ((6,11),(13,10),(22,11),(9,17),(19,20),(25,15)): c.px([(x,y),(x+1,y)],L)
    for x in (10,21): c.rect(x,10,x+1,27,'#8a5a30'); c.px([(x,10),(x,13),(x,18),(x,23)],'#c8904e')
    c.px([(3,9),(2,8),(8,8),(9,7),(18,8),(19,7),(27,9),(29,8),(29,20),(30,19),(2,22),(1,21),(12,28),(23,28)],L)
    c.px([(5,28),(16,28),(26,28)],D)
    return c.img()
def scherbe():
    c=Cv(); S='#c2cedc'; L='#ffffff'; D='#7888a0'
    for t in range(0,22):
        x=10+t*0.55; y=27-t; w=3.6 if t<15 else max(0.6,3.6-(t-15)*0.55)
        c.line(round(x-w/2),y,round(x+w/2),y,S,True,pid=1 if t else None)
    for t in range(0,22):
        x=10+t*0.55; y=27-t; w=3.6 if t<15 else max(0.6,3.6-(t-15)*0.55); c.px([(round(x-w/2),y)],L); c.px([(round(x+w/2),y)],D)
    for t in range(2,16): c.px([(round(10+t*0.55),27-t)],'#9aaabe')
    c.px([(8,28),(9,29),(11,28),(12,30),(13,28)],S); c.px([(9,28),(12,29)],D)                         # gezackte Bruchkante
    c.px([(25,6),(25,4),(25,8),(23,6),(27,6),(25,5),(25,7),(24,6),(26,6)],L); c.px([(6,20),(6,19),(6,21),(5,20),(7,20)],L)
    return c.img()
def kohle():
    c=Cv(); K='#2a2630'; M='#484452'; L='#8a8698'
    c.ell(16,28,9,1.8,'#141018',True)
    tri(c,(6,20),(12,10),(20,9),K); tri(c,(6,20),(20,9),(27,17),K); tri(c,(6,20),(27,17),(22,27),K); tri(c,(6,20),(22,27),(10,26),K)
    tri(c,(12,10),(20,9),(15,16),M,True); tri(c,(8,19),(12,11),(15,16),'#383440',True); c.line(12,10,15,16,L,True); c.line(15,16,20,9,'#5e5a6a',True); c.line(15,16,22,26,'#16121a',True); c.line(15,16,7,20,'#16121a',True)
    c.px([(13,12),(14,11),(18,11)],L); c.px([(19,20),(20,21),(12,22)],'#ef7d32'); c.px([(20,20)],'#ffcd75')
    return c.img()
if __name__=='__main__':
    G={'blob':[blob()],'WOLF':[wolf()],'KRAEHE':[kraehe(0),kraehe(1)],'IRR':[irrlicht(0),irrlicht(1)],'GLUTL':[glutling(0),glutling(1)],'WURM':[wurm(0),wurm(1)],'LAEUFER':[laeufer()],'SCHEMEN':[schemen()],'BAT':[bat(0),bat(1),bat(2)],
       'O_X':[steinkopf()],'O_?':[ofen()],'O_)':[kohlehaufen()],'O_x':[fels()],'O_8':[kreuz()],'O_A':[grube()],'O_<':[heu()],'I_shard':[scherbe()],'I_kohle':[kohle()]}
    D={}; sheet=Image.new('RGB',(9*150,3*150),(74,96,60)); n=0
    for k,L in G.items():
        D[k]=[]
        for im in L:
            b=io.BytesIO(); im.save(b,'PNG'); D[k].append(base64.b64encode(b.getvalue()).decode()); z=im.resize((128,128),Image.NEAREST); sheet.paste(z,((n%9)*150+11,(n//9)*150+11),z); n+=1
    json.dump(D,open('items/makeover.json','w')); sheet.save('/home/claude/test/z.png'); print(n)
    
