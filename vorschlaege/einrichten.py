# Inneneinrichtung der Häuser (Edo 23.12. 16:23): «richte alle Häuser sehr detailhaft ein … viel Möblierung, auch grosse Elemente,
# so dass man nicht frei im Raum herumlaufen kann, sondern wirklich das Gefühl hat, dass eingerichtet wurde.»
# Jeder Raum wird hier als ein Bild gemalt (448x320 px = 14x10 Felder Innenraum, im Spiel halb so gross) und bekommt dazu
# feste Flächen (wo man nicht durchkommt), Ansehtexte und Lichtpunkte. einrichten_einbauen.py schreibt daraus src/23zv-einrichtung.js.
from PIL import Image, ImageDraw
import json,base64,io,math,random
O=(26,20,24)   # Arbeitsfarbe für Konturen; spielstil() macht daraus die Kontur des Spiels (26,28,44) bzw. weiche Innenkanten
HOLZ=[(70, 42, 22), (94, 58, 30), (120, 76, 40), (146, 94, 50), (172, 116, 64), (196, 140, 84)]   # P_WOOD des Spiels
DKL =[(41, 29, 20), (56, 39, 27), (70, 49, 34), (85, 60, 41), (101, 71, 49)]   # R_DK des Spiels
STEIN=[(46, 44, 54), (68, 66, 78), (92, 90, 104), (120, 118, 134), (152, 150, 166), (192, 190, 206)]   # P_STONE2 des Spiels
EISEN=[(60, 63, 70), (85, 90, 100), (114, 120, 133), (142, 150, 166), (168, 177, 196), (193, 204, 226)]   # R_ST des Spiels
GLUT=[(120,24,16),(190,50,20),(238,104,30),(255,170,60),(255,226,130),(255,250,214)]
WASSER=[(38,74,110),(56,104,146),(84,140,180),(130,180,210),(190,224,240)]
STOFF_R=[(96,22,26),(138,34,34),(176,50,44),(208,80,62)]
GOLD=[(130,92,30),(180,134,48),(220,176,76),(250,220,130)]

B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
def spielstil(im):
    """Edo 23.12. 16:31: «Stil etwas mehr dem Game anpassen, was die Schattierung angeht». Das Spiel malt Flächen mit
    gerasterten Verläufen (pick + B4) und nur eine Aussenkontur in (26,28,44). Hier: jede einfarbige Fläche bekommt einen
    gerasterten Verlauf von links oben (hell) nach rechts unten (dunkel); Innenkonturen werden zu dunklen Tönen der Nachbarfarbe."""
    W,H=im.size; p=im.load(); src=[[p[x,y] for x in range(W)] for y in range(H)]; seen=[[False]*W for _ in range(H)]
    keine=set(GLUT)|{O}
    for y0 in range(H):
        for x0 in range(W):
            c=src[y0][x0]
            if seen[y0][x0] or c[3]<255 or c[:3] in keine: continue
            st=[(x0,y0)]; seen[y0][x0]=True; comp=[]
            while st:
                x,y=st.pop(); comp.append((x,y))
                for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    a,b=x+dx,y+dy
                    if 0<=a<W and 0<=b<H and not seen[b][a] and src[b][a]==c: seen[b][a]=True; st.append((a,b))
            n=len(comp)
            if n<8: continue
            xa=min(q[0] for q in comp); xb=max(q[0] for q in comp); ya=min(q[1] for q in comp); yb=max(q[1] for q in comp)
            amp=0.42*min(1,n/90+0.35)
            for x,y in comp:
                t=((x-xa)/max(1,xb-xa)+(y-ya)/max(1,yb-ya))/2
                v=(0.5-t)*amp+(B4[(y&3)*4+(x&3)]/16-0.47)*0.13
                lv=max(-2,min(2,round(v/0.09))); f=1+lv*0.09
                p[x,y]=(min(255,round(c[0]*f)),min(255,round(c[1]*f)),min(255,round(c[2]*f)),255)
    for y in range(H):
        for x in range(W):
            if src[y][x][:3]!=O or src[y][x][3]<255: continue
            aussen=False; nb=[]
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
                a,b=x+dx,y+dy
                if not(0<=a<W and 0<=b<H): continue
                q=src[b][a]
                if q[3]<160:
                    if dx==0 or dy==0: aussen=True
                elif q[:3]!=O: nb.append(p[a,b])
            if aussen or not nb: p[x,y]=(26,28,44,255)
            else: p[x,y]=tuple(round(sum(q[i] for q in nb)/len(nb)*0.46+(10,11,18)[i]) for i in range(3))+(255,)
    return im
class Raum:
    def __init__(s,key,seed=1):
        s.key=key; s.im=Image.new('RGBA',(448,320)); s.d=ImageDraw.Draw(s.im); s.boden=Image.new('RGBA',(448,320)); s.rows=None; s.fest=[]; s.texte=[]; s.licht=[]; s.r=random.Random(seed)
    def solid(s,x,y,w,h): s.fest.append([x/2,y/2,w/2,h/2])        # in Bildpixeln angeben, gespeichert in Spielpixeln
    def text(s,x,y,w,h,zeilen): s.texte.append({'x':x/2,'y':y/2,'w':w/2,'h':h/2,'t':zeilen})
    def glut(s,x,y,r,c='255,150,60',a=0.45): s.licht.append({'x':x/2,'y':y/2,'r':r/2,'c':c,'a':a})
    # ---------- Grundformen ----------
    def schatten(s,x,y,w,h,a=70):
        L=Image.new('RGBA',(448,320)); ImageDraw.Draw(L).ellipse([x,y,x+w,y+h],fill=(0,0,0,int(a*0.5))); s.boden.alpha_composite(L)
    def block(s,x,y,w,h,vorn,P,solid=True,rund=0):
        """Kasten in Schrägsicht: Deckfläche (h hoch) und Vorderseite (vorn hoch). x,y = linke obere Ecke der Deckfläche."""
        d=s.d; s.schatten(x+2,y+h+vorn-5,w+2,9,60); d=s.d
        d.rectangle([x-1,y-1,x+w,y+h+vorn],fill=O)
        d.rectangle([x,y,x+w-1,y+h-1],fill=P[3]); d.line([(x,y),(x+w-1,y)],fill=P[4]); d.line([(x,y),(x,y+h-1)],fill=P[4]); d.line([(x+w-1,y+1),(x+w-1,y+h-1)],fill=P[2])
        d.rectangle([x,y+h,x+w-1,y+h+vorn-1],fill=P[2]); d.line([(x,y+h),(x+w-1,y+h)],fill=P[1]); d.line([(x,y+h+vorn-1),(x+w-1,y+h+vorn-1)],fill=P[0]); d.rectangle([x+w-3,y+h+1,x+w-1,y+h+vorn-1],fill=P[1])
        if vorn>=8: d.rectangle([x,y+h+1,x+w-1,y+h+2],fill=P[0]); d.rectangle([x,y+h+vorn-max(2,vorn//4),x+w-1,y+h+vorn-1],fill=P[1]); d.line([(x,y+h-1),(x+w-1,y+h-1)],fill=P[5] if len(P)>5 else P[4]); d.line([(x,y+h+1),(x,y+h+vorn-1)],fill=P[3])
        if solid: s.solid(x,y+2,w,h+vorn-2)
    def bretter(s,x,y,w,h,P,quer=False,n=None):
        d=s.d; st=16
        if quer:
            for yy in range(y+st,y+h,st): d.line([(x,yy),(x+w-1,yy)],fill=P[2])
        else:
            for xx in range(x+st,x+w,st): d.line([(xx,y),(xx,y+h-1)],fill=P[2])
        for _ in range(max(2,w*h//900)):
            a=s.r.randrange(x+2,x+w-6); b=s.r.randrange(y+2,max(y+3,y+h-2)); d.line([(a,b),(a+s.r.randrange(2,5),b)],fill=P[2])
    def tisch(s,x,y,w,h,P=HOLZ,beine=10):
        s.block(x,y,w,h,beine,P); s.bretter(x,y,w,h,P,quer=h<w)
        d=s.d; d.rectangle([x+3,y+h+3,x+w-4,y+h+beine-1],fill=(0,0,0,0)); 
        d.rectangle([x,y+h+2,x+4,y+h+beine-1],fill=P[1]); d.rectangle([x+w-5,y+h+2,x+w-1,y+h+beine-1],fill=P[1]); d.rectangle([x+5,y+h+2,x+w-6,y+h+beine-1],fill=(0,0,0,90))
    def fass(s,x,y,P=HOLZ,r=14,deckel=None,solid=True):
        d=s.d; s.schatten(x-r,y+r+10,2*r+2,10,70); d=s.d
        d.rounded_rectangle([x-r-1,y-6,x+r,y+r+16],5,fill=O); d.rounded_rectangle([x-r,y-5,x+r-1,y+r+15],4,fill=P[2])
        d.rectangle([x-r,y+2,x-r+3,y+r+12],fill=P[4]); d.rectangle([x+r-5,y+2,x+r-1,y+r+13],fill=P[1])
        for xx in range(x-r+6,x+r-5,6): d.line([(xx,y+4),(xx,y+r+14)],fill=P[1])
        for yy in (y+6,y+r+9): d.rectangle([x-r,yy,x+r-1,yy+2],fill=EISEN[2]); d.line([(x-r,yy),(x+r-1,yy)],fill=EISEN[4])
        d.ellipse([x-r-1,y-11,x+r,y+3],fill=O); d.ellipse([x-r,y-10,x+r-1,y+2],fill=deckel or P[4]); d.ellipse([x-r+3,y-8,x+r-4,y],fill=deckel and tuple(min(255,c+24) for c in deckel) or P[3])
        if solid: s.solid(x-r,y-4,2*r,r+18)
    def kiste(s,x,y,w=28,h=16,vorn=16,P=HOLZ,solid=True):
        s.block(x,y,w,h,vorn,P,solid); d=s.d; d.rectangle([x+2,y+2,x+w-3,y+h-3],outline=P[2]); d.line([(x,y+h+vorn//2),(x+w-1,y+h+vorn//2)],fill=P[1]); d.line([(x+3,y+h+2),(x+w-4,y+h+vorn-2)],fill=P[1]); d.line([(x+w-4,y+h+2),(x+3,y+h+vorn-2)],fill=P[1])
    def sack(s,x,y,c=(176,150,110),solid=True):
        d=s.d; s.schatten(x-12,y+10,26,8,60); d=s.d; dk=tuple(int(v*0.7) for v in c); hl=tuple(min(255,int(v*1.2)) for v in c)
        d.ellipse([x-13,y-9,x+12,y+15],fill=O); d.ellipse([x-12,y-8,x+11,y+14],fill=c); d.ellipse([x-9,y-6,x+1,y+4],fill=hl); d.pieslice([x-12,y-8,x+11,y+14],-30,80,fill=dk)
        d.polygon([(x-5,y-8),(x+4,y-8),(x+6,y-15),(x-7,y-15)],fill=O); d.polygon([(x-4,y-9),(x+3,y-9),(x+4,y-14),(x-5,y-14)],fill=c); d.line([(x-5,y-9),(x+4,y-9)],fill=dk)
        if solid: s.solid(x-11,y-4,22,18)
    def regal(s,x,y,w,P=HOLZ,inhalt='buch',faecher=2,solid=True):
        """Wandregal, steht an der Rückwand: y = Oberkante"""
        d=s.d; H=18*faecher+8; s.schatten(x,y+H-3,w,8,60); d=s.d
        d.rectangle([x-1,y-1,x+w,y+H],fill=O); d.rectangle([x,y,x+w-1,y+H-1],fill=P[1]); d.rectangle([x,y,x+w-1,y+3],fill=P[3]); d.line([(x,y),(x+w-1,y)],fill=P[4])
        d.rectangle([x,y,x+2,y+H-1],fill=P[3]); d.rectangle([x+w-3,y,x+w-1,y+H-1],fill=P[2])
        for f in range(faecher):
            fy=y+5+f*18; d.rectangle([x+3,fy,x+w-4,fy+14],fill=P[0]); d.rectangle([x+3,fy+15,x+w-4,fy+17],fill=P[3]); d.line([(x+3,fy+15),(x+w-4,fy+15)],fill=P[4])
            xx=x+4
            while xx<x+w-8:
                if inhalt=='buch':
                    bw=s.r.choice((3,3,4,5)); bh=s.r.randrange(9,14); c=s.r.choice(((150,50,50),(60,96,150),(70,130,84),(176,140,60),(120,80,140),(190,180,160)))
                    d.rectangle([xx,fy+14-bh,xx+bw-1,fy+14],fill=c); d.line([(xx,fy+14-bh),(xx,fy+14)],fill=tuple(min(255,v+40) for v in c)); d.point((xx+bw-1,fy+14-bh+2),fill=GOLD[3]); xx+=bw+(1 if s.r.random()<0.8 else 4)
                elif inhalt=='krug':
                    c=s.r.choice(((176,96,60),(140,150,160),(96,130,96),(206,180,130))); w2=s.r.choice((6,7,8)); h2=s.r.randrange(7,12)
                    d.rounded_rectangle([xx,fy+14-h2,xx+w2,fy+14],2,fill=c); d.line([(xx+1,fy+14-h2+1),(xx+1,fy+12)],fill=tuple(min(255,v+50) for v in c)); d.rectangle([xx+1,fy+13-h2,xx+w2-1,fy+14-h2],fill=tuple(int(v*0.7) for v in c)); xx+=w2+s.r.choice((2,3,5))
                elif inhalt=='brot':
                    c=s.r.choice(((206,150,84),(190,128,66),(226,176,104))); d.ellipse([xx,fy+6,xx+10,fy+14],fill=c); d.line([(xx+3,fy+8),(xx+5,fy+11)],fill=(140,86,40)); d.arc([xx,fy+6,xx+10,fy+14],200,320,fill=(250,214,150)); xx+=13
                else: xx+=10
        if solid: s.solid(x,y+6,w,H-6)
    def stuhl(s,x,y,P=HOLZ,richt='u',solid=True):
        d=s.d; s.schatten(x-1,y+14,18,7,50); d=s.d
        if richt=='hocker':
            d.ellipse([x-1,y+1,x+16,y+15],fill=O); d.ellipse([x,y+5,x+15,y+14],fill=P[1]); d.ellipse([x,y+2,x+15,y+11],fill=P[4]); d.ellipse([x+3,y+4,x+12,y+9],fill=P[3]); s.solid(x+1,y+3,14,11); return
        if richt=='u': d.rectangle([x-1,y-11,x+16,y+2],fill=O); d.rectangle([x,y-10,x+15,y+1],fill=P[2]); d.rectangle([x+2,y-8,x+13,y-1],fill=P[1]); d.line([(x,y-10),(x+15,y-10)],fill=P[4])
        d.rectangle([x-1,y+1,x+16,y+17],fill=O); d.rectangle([x,y+2,x+15,y+11],fill=P[3]); d.line([(x,y+2),(x+15,y+2)],fill=P[4]); d.rectangle([x,y+12,x+15,y+16],fill=P[1]); d.rectangle([x+3,y+13,x+12,y+16],fill=(0,0,0,80))
        if solid: s.solid(x,y+2,16,14)
    def teppich(s,x,y,w,h,P=STOFF_R,rand=GOLD):
        d=ImageDraw.Draw(s.boden); d.rectangle([x,y,x+w-1,y+h-1],fill=P[1]); d.rectangle([x+3,y+3,x+w-4,y+h-4],outline=rand[2]); d.rectangle([x+6,y+6,x+w-7,y+h-7],fill=P[2])
        for xx in range(x+12,x+w-12,12): d.polygon([(xx,y+h//2-3),(xx+3,y+h//2),(xx,y+h//2+3),(xx-3,y+h//2)],fill=rand[3])
        for xx in range(x,x+w,4): d.line([(xx,y-2),(xx,y)],fill=P[3]); d.line([(xx,y+h-1),(xx,y+h+1)],fill=P[3])
    def fleck(s,x,y,w,h,c=(0,0,0,46)):
        L=Image.new('RGBA',(448,320)); ImageDraw.Draw(L).ellipse([x,y,x+w,y+h],fill=c); s.boden.alpha_composite(L)
    def fertig(s):
        spielstil(s.im); spielstil(s.boden)
        s.boden.save('raum/boden_%s.png'%s.key.replace(',','_'))
        a=s.im.split()[3].point(lambda v:255 if v>160 else 0); aus=Image.new('RGBA',(448,320))
        for (dx,dy,al) in ((7,9,46),(4,5,50),(1,2,60)):
            sch=Image.new('RGBA',(448,320)); sch.paste((14,10,18,al),(dx,dy),a.crop((0,0,448-dx,320-dy))); aus.alpha_composite(sch)
        ges=Image.new('RGBA',(448,320)); ges.alpha_composite(s.boden); ges.alpha_composite(aus); ges.alpha_composite(s.im); s.im=ges
        b=io.BytesIO(); s.im.save(b,'PNG'); s.im.save('raum/raum_%s.png'%s.key.replace(',','_'))
        return {'rows':s.rows,'bild':'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(),'fest':[[round(v,1) for v in r] for r in s.fest],'texte':s.texte,'licht':s.licht}

# ================= Schmiede (70,0) =================
def schmiede():
    R=Raum('70,0',7); d=R.d
    # Bodenspuren: Russ vor der Esse, Aschespur zum Amboss
    R.fleck(120,70,210,70,(20,14,14,70)); R.fleck(180,110,90,60,(20,14,14,50)); R.fleck(60,200,70,40,(20,14,14,40)); d=R.d
    # ---- die grosse Esse an der Rückwand (Felder 4..8) ----
    x0,y0,w=128,0,176
    R.schatten(x0,58,w,14,80); d=R.d
    d.rectangle([x0-1,y0+8,x0+w,y0+66],fill=O); d.rectangle([x0,y0+8,x0+w-1,y0+65],fill=STEIN[2])
    for yy in range(y0+8,y0+66,10):                      # Mauerwerk
        off=6 if (yy//10)%2 else 0
        d.line([(x0,yy),(x0+w-1,yy)],fill=STEIN[1])
        for xx in range(x0+off,x0+w,18): d.line([(xx,yy),(xx,yy+9)],fill=STEIN[1]); d.point((xx+2,yy+2),fill=STEIN[4])
    d.rectangle([x0,y0+8,x0+3,y0+65],fill=STEIN[4]); d.rectangle([x0+w-5,y0+8,x0+w-1,y0+65],fill=STEIN[0])
    # Rauchhaube mit Eisenband, Kamin geht in die Wand
    d.polygon([(x0+22,y0+26),(x0+w-23,y0+26),(x0+w-46,y0),(x0+45,y0)],fill=O); d.polygon([(x0+25,y0+24),(x0+w-26,y0+24),(x0+w-48,y0+1),(x0+47,y0+1)],fill=STEIN[1]); d.polygon([(x0+25,y0+24),(x0+47,y0+1),(x0+60,y0+1),(x0+44,y0+24)],fill=STEIN[3])
    d.rectangle([x0+20,y0+24,x0+w-21,y0+30],fill=O); d.rectangle([x0+21,y0+25,x0+w-22,y0+29],fill=EISEN[2]); d.line([(x0+21,y0+25),(x0+w-22,y0+25)],fill=EISEN[4])
    for xx in range(x0+28,x0+w-24,16): d.rectangle([xx,y0+26,xx+1,y0+27],fill=EISEN[5])
    # Feuerraum mit Bogen und Glutbett
    d.rounded_rectangle([x0+34,y0+32,x0+w-35,y0+62],10,fill=O); d.rounded_rectangle([x0+37,y0+35,x0+w-38,y0+61],8,fill=(34,16,14)); d.rectangle([x0+37,y0+50,x0+w-38,y0+61],fill=(60,22,14))
    for i in range(46):
        xx=R.r.randrange(x0+40,x0+w-42); yy=R.r.randrange(y0+49,y0+60); c=R.r.choice(GLUT[1:5]); d.rectangle([xx,yy,xx+R.r.choice((1,2,3)),yy+1],fill=c)
    for (fx,fh) in ((x0+60,14),(x0+78,20),(x0+92,12),(x0+108,18),(x0+70,9)):
        d.polygon([(fx-5,y0+52),(fx,y0+52-fh),(fx+5,y0+52)],fill=GLUT[2]); d.polygon([(fx-3,y0+52),(fx,y0+56-fh),(fx+3,y0+52)],fill=GLUT[4])
    d.rectangle([x0+20,y0+30,x0+w-21,y0+33],fill=STEIN[0])                                                   # Schatten der Haube auf dem Mauerwerk
    for px0 in (x0,x0+w-22):                                                                                    # Seitenpfeiler springen vor
        d.rectangle([px0-1,y0+26,px0+22,y0+72],fill=O); d.rectangle([px0,y0+27,px0+21,y0+71],fill=STEIN[3]); d.rectangle([px0,y0+27,px0+3,y0+71],fill=STEIN[5]); d.rectangle([px0+17,y0+27,px0+21,y0+71],fill=STEIN[1])
        for yy in range(y0+36,y0+70,11): d.line([(px0+4,yy),(px0+16,yy)],fill=STEIN[2])
        d.rectangle([px0-2,y0+24,px0+23,y0+29],fill=O); d.rectangle([px0-1,y0+25,px0+22,y0+28],fill=STEIN[4])
    d.rectangle([x0+21,y0+60,x0+w-22,y0+74],fill=O); d.rectangle([x0+22,y0+61,x0+w-23,y0+65],fill=STEIN[5]); d.rectangle([x0+22,y0+66,x0+w-23,y0+73],fill=STEIN[2]); d.rectangle([x0+22,y0+66,x0+w-23,y0+67],fill=STEIN[1])   # Herdplatte mit Vorderkante
    for xx in range(x0+30,x0+w-24,20): d.line([(xx,y0+67),(xx,y0+73)],fill=STEIN[1])
    # Schürhaken und Zange an der Esse
    d.line([(x0+w-22,y0+34),(x0+w-22,y0+60)],fill=EISEN[3],width=2); d.arc([x0+w-27,y0+56,x0+w-19,y0+64],0,180,fill=EISEN[3]); d.line([(x0+w-14,y0+34),(x0+w-12,y0+60)],fill=EISEN[4]); d.line([(x0+w-10,y0+34),(x0+w-12,y0+60)],fill=EISEN[2])
    R.solid(x0,y0,w,72); R.text(x0,y0,w,84,['Die grosse Esse. Unter der Rauchhaube liegt das Glutbett, so heiss, dass die Luft darüber flimmert.','Brenna sagt, das Feuer sei seit vier Generationen nie ausgegangen.']); R.glut(x0+w/2,y0+50,110); R.glut(x0+w/2,y0+52,46,'255,226,130',0.5)
    # ---- Blasebalg links daneben (Felder 2..3), Düse zeigt zur Esse ----
    bx,by=64,20
    R.schatten(bx-2,by+44,62,10,70); d=R.d
    d.polygon([(bx,by+10),(bx+44,by+2),(bx+58,by+20),(bx+44,by+40),(bx,by+32)],fill=O); d.polygon([(bx+2,by+11),(bx+43,by+4),(bx+55,by+20),(bx+43,by+38),(bx+2,by+31)],fill=(120,70,40))
    for i in range(5): d.line([(bx+6+i*8,by+11-i*1),(bx+6+i*8,by+31+i*1)],fill=(84,46,28)); d.line([(bx+8+i*8,by+11-i*1),(bx+8+i*8,by+30+i*1)],fill=(160,100,60))
    d.polygon([(bx-2,by+8),(bx+46,by),(bx+46,by+4),(bx-2,by+12)],fill=O); d.polygon([(bx,by+9),(bx+45,by+1),(bx+45,by+3),(bx,by+11)],fill=HOLZ[4])
    d.polygon([(bx-2,by+30),(bx+46,by+38),(bx+46,by+42),(bx-2,by+34)],fill=O); d.polygon([(bx,by+31),(bx+45,by+39),(bx+45,by+41),(bx,by+33)],fill=HOLZ[2])
    d.rectangle([bx+54,by+17,bx+66,by+23],fill=O); d.rectangle([bx+55,by+18,bx+65,by+22],fill=EISEN[3]); d.line([(bx+55,by+18),(bx+65,by+18)],fill=EISEN[5])
    d.line([(bx-8,by-4),(bx+6,by+10)],fill=O,width=5); d.line([(bx-8,by-4),(bx+6,by+10)],fill=HOLZ[3],width=2); d.rectangle([bx+8,by+40,bx+12,by+52],fill=HOLZ[1]); d.rectangle([bx+36,by+42,bx+40,by+54],fill=HOLZ[1])
    R.solid(bx-4,by+6,66,46); R.text(bx-8,by,72,60,['Ein Blasebalg aus Ochsenleder, grösser als du. Die Düse steckt in der Seitenwand der Esse.'])
    # ---- Kohlenverschlag rechts der Esse (Felder 9.5..11) ----
    kx,ky=312,10
    R.block(kx,ky+18,60,26,18,DKL); d=R.d
    d.rectangle([kx+3,ky+20,kx+56,ky+41],fill=(24,20,24))
    for i in range(70):
        xx=R.r.randrange(kx+4,kx+54); yy=R.r.randrange(ky+10,ky+40)
        if (xx-kx-30)**2/900+(yy-ky-34)**2/520<1: c=R.r.choice(((30,28,34),(46,44,52),(62,60,70),(20,18,22))); d.rectangle([xx,yy,xx+3,yy+2],fill=c)
    d.line([(kx+40,ky),(kx+52,ky+30)],fill=O,width=4); d.line([(kx+40,ky),(kx+52,ky+30)],fill=HOLZ[3],width=2); d.polygon([(kx+48,ky+26),(kx+60,ky+26),(kx+58,ky+38),(kx+50,ky+38)],fill=EISEN[2],outline=O)
    R.text(kx-4,ky,70,66,['Der Kohlenverschlag. Holzkohle aus dem Flüsterwald, in Säcken hergetragen.'])
    # ---- Werkzeugwand ganz rechts (Felder 11.5..13.5) ----
    wx,wy=384,4
    d.rectangle([wx-1,wy-1,wx+60,wy+30],fill=O); d.rectangle([wx,wy,wx+59,wy+29],fill=HOLZ[1]); d.line([(wx,wy),(wx+59,wy)],fill=HOLZ[3]); d.rectangle([wx,wy+5,wx+59,wy+7],fill=HOLZ[3])
    for i,(typ) in enumerate(('hammer','zange','hammer','feile','zange','hammer')):
        tx=wx+6+i*9; d.rectangle([tx,wy+5,tx+1,wy+7],fill=EISEN[5])
        if typ=='hammer': d.line([(tx,wy+8),(tx,wy+26)],fill=HOLZ[4]); d.rectangle([tx-3,wy+8,tx+4,wy+12],fill=EISEN[3]); d.line([(tx-3,wy+8),(tx+4,wy+8)],fill=EISEN[5])
        elif typ=='zange': d.line([(tx-1,wy+8),(tx+1,wy+27)],fill=EISEN[3]); d.line([(tx+2,wy+8),(tx,wy+27)],fill=EISEN[2]); d.rectangle([tx-1,wy+12,tx+2,wy+13],fill=EISEN[5])
        else: d.line([(tx,wy+8),(tx,wy+24)],fill=EISEN[4]); d.rectangle([tx-1,wy+20,tx+1,wy+26],fill=HOLZ[3])
    R.solid(wx,wy,60,22); R.text(wx,wy,60,44,['Hämmer, Zangen und Feilen, jedes Werkzeug an seinem Haken. Die Stiele sind vom Greifen blank.'])
    R.fass(410,58,HOLZ,13,WASSER[2]); R.text(394,40,34,50,['Ein Fass mit Löschwasser. Ein Schöpfer hängt am Rand.'])
    # ---- Waffenständer an der linken Wand (Felder 0..1, Reihen 0..3) ----
    R.block(4,6,52,10,34,DKL); d=R.d
    for i,(c,l) in enumerate(((EISEN[4],40),(EISEN[5],46),(EISEN[3],36),(EISEN[4],44),(EISEN[5],40))):
        xx=11+i*10; d.rectangle([xx-1,2,xx+2,2+l-28],fill=O); d.rectangle([xx,3,xx+1,l-26],fill=c)
        d.rectangle([xx-4,l-26,xx+5,l-23],fill=O); d.rectangle([xx-3,l-25,xx+4,l-24],fill=GOLD[2]); d.rectangle([xx,l-23,xx+1,l-15],fill=HOLZ[2]); d.point((xx,l-14),fill=GOLD[3])
    R.text(0,0,60,64,['Fünf fertige Klingen im Ständer. An jeder hängt ein Zettel mit einem Namen aus dem Dorf.'])
    # Rüstungsständer und Schilde
    ax,ay=10,84
    R.schatten(ax-2,ay+50,40,10,70); d=R.d
    d.rectangle([ax+15,ay+20,ax+19,ay+54],fill=HOLZ[1]); d.rectangle([ax+6,ay+52,ax+28,ay+56],fill=O); d.rectangle([ax+7,ay+53,ax+27,ay+55],fill=HOLZ[2])
    d.ellipse([ax+6,ay-8,ax+28,ay+12],fill=O); d.ellipse([ax+7,ay-7,ax+27,ay+11],fill=EISEN[3]); d.ellipse([ax+9,ay-5,ax+17,ay+2],fill=EISEN[5]); d.rectangle([ax+6,ay+4,ax+28,ay+7],fill=O); d.rectangle([ax+7,ay+5,ax+27,ay+6],fill=EISEN[1]); d.rectangle([ax+15,ay+4,ax+18,ay+12],fill=EISEN[2])
    d.polygon([(ax,ay+14),(ax+34,ay+14),(ax+30,ay+44),(ax+4,ay+44)],fill=O); d.polygon([(ax+2,ay+15),(ax+32,ay+15),(ax+28,ay+42),(ax+6,ay+42)],fill=EISEN[2]); d.polygon([(ax+2,ay+15),(ax+14,ay+15),(ax+14,ay+42),(ax+6,ay+42)],fill=EISEN[3]); d.line([(ax+17,ay+16),(ax+17,ay+42)],fill=EISEN[1])
    for yy in (ay+22,ay+30,ay+38): d.line([(ax+5,yy),(ax+29,yy)],fill=EISEN[1]); d.point((ax+9,yy-2),fill=EISEN[5])
    R.solid(ax,ay+10,34,46); R.text(ax-6,ay-8,48,70,['Ein Brustpanzer auf einem Holzständer, noch ohne Riemen. Der Helm darauf hat eine frische Delle.'])
    # ---- Amboss auf dem Eichenklotz, mitten vor der Esse ----
    mx,my=196,112
    R.schatten(mx-6,my+30,56,12,80); d=R.d
    d.ellipse([mx+2,my+14,mx+42,my+40],fill=O); d.ellipse([mx+3,my+15,mx+41,my+39],fill=HOLZ[2]); d.rectangle([mx+3,my+20,mx+41,my+34],fill=HOLZ[2]); d.ellipse([mx+3,my+8,mx+41,my+28],fill=O); d.ellipse([mx+4,my+9,mx+40,my+27],fill=HOLZ[4]); d.ellipse([mx+10,my+12,mx+34,my+24],outline=HOLZ[2]); d.ellipse([mx+16,my+15,mx+28,my+21],outline=HOLZ[2])
    d.polygon([(mx-8,my-2),(mx+44,my-2),(mx+52,my+4),(mx+40,my+8),(mx+34,my+16),(mx+12,my+16),(mx+6,my+8),(mx-8,my+6)],fill=O)
    d.polygon([(mx-6,my),(mx+43,my),(mx+49,my+4),(mx+39,my+6),(mx+33,my+14),(mx+13,my+14),(mx+8,my+6),(mx-6,my+5)],fill=EISEN[2]); d.polygon([(mx-6,my),(mx+43,my),(mx+47,my+3),(mx-6,my+3)],fill=EISEN[4]); d.line([(mx-6,my),(mx+43,my)],fill=EISEN[5]); d.rectangle([mx+14,my+8,mx+18,my+13],fill=EISEN[3])
    d.rectangle([mx+8,my-6,mx+26,my-2],fill=O); d.rectangle([mx+9,my-5,mx+25,my-3],fill=GLUT[3]); d.rectangle([mx+9,my-5,mx+16,my-3],fill=GLUT[5]); d.rectangle([mx+22,my-5,mx+25,my-3],fill=GLUT[1])
    d.line([(mx+30,my-12),(mx+46,my-6)],fill=O,width=5); d.line([(mx+30,my-12),(mx+46,my-6)],fill=HOLZ[4],width=2); d.rectangle([mx+24,my-16,mx+34,my-8],fill=O); d.rectangle([mx+25,my-15,mx+33,my-9],fill=EISEN[3]); d.line([(mx+25,my-15),(mx+33,my-15)],fill=EISEN[5])
    R.solid(mx-4,my,52,36); R.text(mx-10,my-18,64,62,['Der Amboss, auf einen Eichenklotz geschraubt. Darauf liegt ein Stück Eisen, das noch glüht.','Die Bahn ist in der Mitte blank geschlagen wie ein Spiegel.']); R.glut(mx+17,my-4,26,'255,170,60',0.35)
    # ---- Löschtrog rechts vom Amboss ----
    R.block(264,114,60,18,20,DKL); d=R.d; d.rectangle([268,117,319,129],fill=WASSER[1]); d.rectangle([268,117,319,119],fill=WASSER[0]); d.line([(270,122),(290,122)],fill=WASSER[3]); d.line([(296,126),(314,126)],fill=WASSER[2]); d.line([(300,122),(312,122)],fill=WASSER[4]); d.rectangle([264,138,323,140],fill=EISEN[2]); d.rectangle([264,148,323,149],fill=EISEN[1])
    for (sx,sy) in ((284,112),(294,104),(302,110)): d.ellipse([sx,sy,sx+8,sy+6],fill=(230,236,244,70))
    R.text(260,108,68,46,['Der Löschtrog. Das Wasser ist grau vom Zunder und noch lauwarm.'])
    # ---- Schleifstein links vom Amboss ----
    gx,gy=120,110
    R.schatten(gx-4,gy+34,56,10,70); d=R.d
    d.rectangle([gx-2,gy+18,gx+48,gy+26],fill=O); d.rectangle([gx-1,gy+19,gx+47,gy+25],fill=HOLZ[3]); d.line([(gx-1,gy+19),(gx+47,gy+19)],fill=HOLZ[5])
    d.polygon([(gx,gy+26),(gx+6,gy+26),(gx+2,gy+42),(gx-4,gy+42)],fill=HOLZ[1],outline=O); d.polygon([(gx+40,gy+26),(gx+46,gy+26),(gx+50,gy+42),(gx+44,gy+42)],fill=HOLZ[1],outline=O)
    d.ellipse([gx+8,gy-8,gx+38,gy+22],fill=O); d.ellipse([gx+9,gy-7,gx+37,gy+21],fill=STEIN[3]); d.ellipse([gx+12,gy-4,gx+30,gy+14],fill=STEIN[4]); d.ellipse([gx+19,gy+3,gx+27,gy+11],fill=STEIN[1]); d.ellipse([gx+21,gy+5,gx+25,gy+9],fill=EISEN[4]); d.arc([gx+9,gy-7,gx+37,gy+21],20,120,fill=STEIN[1],width=2)
    d.line([(gx+37,gy+7),(gx+48,gy+7)],fill=EISEN[3],width=2); d.line([(gx+48,gy+7),(gx+48,gy+16)],fill=EISEN[3],width=2); d.rectangle([gx+46,gy+15,gx+51,gy+18],fill=HOLZ[4])
    R.solid(gx-2,gy+6,52,36); R.text(gx-6,gy-10,60,58,['Ein Schleifstein mit Kurbel. Am Rand klebt feiner, grauer Schlamm.'])
    # ---- lange Werkbank an der rechten Wand (Felder 11.5..13.5, Reihen 3..6) ----
    R.tisch(388,100,54,84,HOLZ,18); d=R.d
    d.rectangle([396,110,412,122],fill=O); d.rectangle([397,111,411,121],fill=EISEN[2]); d.rectangle([397,111,411,113],fill=EISEN[4]); d.rectangle([401,116,407,121],fill=EISEN[1]); d.line([(390,116),(396,116)],fill=EISEN[4],width=2)   # Schraubstock
    d.polygon([(418,112),(424,110),(434,150),(430,152)],fill=O); d.polygon([(420,113),(423,112),(432,150),(430,150)],fill=EISEN[5]); d.rectangle([428,150,436,153],fill=GOLD[2]); d.rectangle([431,153,434,160],fill=HOLZ[2])     # Klinge in Arbeit
    d.ellipse([394,140,414,158],fill=O); d.ellipse([395,141,413,157],fill=EISEN[3]); d.ellipse([398,143,406,149],fill=EISEN[5]); d.rectangle([394,150,414,152],fill=EISEN[1])                       # Helm
    d.rectangle([396,166,410,170],fill=EISEN[4]); d.rectangle([398,172,416,175],fill=EISEN[3]); d.rectangle([420,168,436,171],fill=EISEN[2]); d.ellipse([424,176,434,184],fill=(206,180,130)); d.ellipse([400,178,406,184],fill=GOLD[2])
    R.text(380,100,68,104,['Die Werkbank. Im Schraubstock steckt ein Türband, daneben liegt eine Klinge ohne Griff.','Zwischen den Feilspänen steht ein Becher mit kaltem Tee.'])
    # ---- Eisenlager unten links: Stangenregal, Kisten, Fässer ----
    R.block(6,212,70,18,26,DKL); d=R.d
    for i in range(7):
        yy=214+i*2; d.rectangle([8,yy,72,yy+1],fill=EISEN[2+(i%3)]); 
    for i in range(6): d.rectangle([10+i*10,232,17+i*10,238],fill=EISEN[3]); d.point((11+i*10,233),fill=EISEN[5]); d.rectangle([12+i*10,242,19+i*10,248],fill=EISEN[2])
    R.text(0,206,82,56,['Stabeisen aus dem Schmelzerlager, gebündelt und nach Stärke sortiert.'])
    R.kiste(8,170,30,14,16); R.kiste(44,176,26,12,14,P=DKL); R.sack(96,238,(60,56,60)); R.sack(118,246,(52,48,54)); d=R.d
    R.fass(100,196,DKL,13)
    # ---- Verkaufstresen unten rechts mit Auslage ----
    R.tisch(296,222,112,26,HOLZ,20); d=R.d
    d.rectangle([302,230,348,246],fill=STOFF_R[1]); d.rectangle([302,230,348,246],outline=GOLD[2])
    for i,(l) in enumerate((36,30,40)):
        yy=233+i*5; d.rectangle([306,yy,306+l,yy+1],fill=EISEN[5]); d.rectangle([304,yy-1,306,yy+2],fill=GOLD[2])
    d.rectangle([360,230,382,246],fill=O); d.rectangle([361,231,381,245],fill=HOLZ[2]); d.rectangle([361,231,381,235],fill=HOLZ[4]); d.rectangle([369,236,373,240],fill=GOLD[3]); d.rectangle([361,240,381,241],fill=EISEN[2])     # Geldkassette
    d.ellipse([388,232,402,244],fill=O); d.ellipse([389,233,401,243],fill=EISEN[4]); d.ellipse([392,235,397,239],fill=EISEN[5])
    R.text(290,220,124,52,['Brennas Tresen. Auf rotem Tuch liegen drei Messer, daneben steht die Geldkassette.','Ein Schild sagt: «Schärfen 2 Rubine. Wunder kosten extra.»'])
    R.fass(432,236,HOLZ,12)
    # Hufeisen, Nägel, Zunder auf dem Boden
    for (hx,hy) in ((172,176),(250,206),(150,232)):
        d.arc([hx,hy,hx+12,hy+12],160,380,fill=EISEN[3],width=2)
    for i in range(26):
        xx=R.r.randrange(150,300); yy=R.r.randrange(150,290); d.point((xx,yy),fill=R.r.choice((EISEN[2],EISEN[4],(30,26,30))))
    R.rows=['______________']*9+['t_____ee_____t']; R.glut(414,120,70,'255,200,120',0.3); R.glut(40,40,60,'255,190,110',0.25)
    return R.fertig()

# ================= Gasthaus «Zur Glut» (71,0) =================
def gasthaus():
    R=Raum('71,0',11); d=R.d
    # ---- Fasswand hinter der Theke (Felder 0..6) ----
    d.rectangle([3,3,214,40],fill=O); d.rectangle([4,4,213,39],fill=DKL[1]); d.rectangle([4,4,213,7],fill=DKL[3]); d.rectangle([4,36,213,39],fill=DKL[3]); d.line([(4,36),(213,36)],fill=DKL[4])
    for i in range(5):
        cx=26+i*36; d.rectangle([cx-17,8,cx+17,35],fill=(24,16,14)); d.ellipse([cx-15,7,cx+15,35],fill=O); d.ellipse([cx-14,8,cx+14,34],fill=HOLZ[2]); d.ellipse([cx-13,9,cx+11,31],fill=HOLZ[3]); d.ellipse([cx-10,12,cx+10,30],fill=HOLZ[4]); d.ellipse([cx-14,8,cx+14,34],outline=EISEN[2]); d.line([(cx-9,21),(cx+9,21)],fill=HOLZ[2]); d.line([(cx,13),(cx,29)],fill=HOLZ[2])
        d.rectangle([cx-2,28,cx+1,35],fill=GOLD[2]); d.rectangle([cx-4,33,cx+3,35],fill=GOLD[1]); d.point((cx-1,29),fill=GOLD[3])
    for i in range(4):
        cx=44+i*36; d.rectangle([cx-3,10,cx+2,12],fill=(206,180,130))
    d.rectangle([4,36,213,37],fill=DKL[4]); d.rectangle([4,38,213,45],fill=DKL[2]); d.rectangle([4,44,213,45],fill=DKL[0])
    for xx in (8,80,152,206): d.rectangle([xx,38,xx+3,45],fill=DKL[1])
    R.solid(4,0,210,40)
    # ---- lange Theke davor (L-Form), dahinter ein Gang für die Wirtin ----
    R.block(4,58,196,18,22,HOLZ); R.bretter(4,58,196,18,HOLZ,quer=True); d=R.d
    R.block(184,40,16,22,2,HOLZ,solid=True); d=R.d; d.rectangle([184,40,199,62],fill=HOLZ[3]); d.line([(184,40),(199,40)],fill=HOLZ[5])
    for i in range(6): d.rectangle([12+i*31,81,34+i*31,95],fill=HOLZ[1]); d.rectangle([13+i*31,82,33+i*31,94],fill=HOLZ[2]); d.line([(13+i*31,82),(33+i*31,82)],fill=HOLZ[0]); d.line([(13+i*31,82),(13+i*31,94)],fill=HOLZ[0])
    for (kx,c) in ((16,(206,180,130)),(40,(140,150,160)),(96,(206,180,130)),(150,(176,96,60))):     # Krüge
        d.rectangle([kx-1,61,kx+8,72],fill=O); d.rectangle([kx,62,kx+7,71],fill=c); d.rectangle([kx,62,kx+7,63],fill=(250,246,230)); d.line([(kx+1,64),(kx+1,70)],fill=tuple(min(255,v+40) for v in c)); d.arc([kx+6,64,kx+11,70],-90,90,fill=O)
    d.ellipse([60,63,82,75],fill=O); d.ellipse([61,64,81,74],fill=(206,170,110)); d.ellipse([64,65,78,72],fill=(190,128,66)); d.line([(68,66),(72,70)],fill=(140,86,40))      # Brotlaib
    d.rectangle([118,64,138,74],fill=(230,224,206)); d.rectangle([118,64,138,74],outline=O); d.line([(121,67),(134,67)],fill=(120,110,100)); d.line([(121,70),(130,70)],fill=(120,110,100))   # Anschreibtafel
    d.rectangle([168,60,176,74],fill=O); d.rectangle([169,61,175,73],fill=(70,110,70)); d.rectangle([171,57,173,61],fill=(60,90,60)); d.point((170,63),fill=(150,200,150))
    R.text(0,40,204,60,['Die Theke im Gasthaus «Zur Glut». Das Holz ist dunkel von hundert Jahren Ellbogen.','Hinter der Theke liegen fünf Fässer im Gestell: Dünnbier, Most, Apfelwein, Met und eines ohne Aufschrift.'])
    for i in range(4): R.stuhl(24+i*44,100,HOLZ,'hocker')
    # ---- grosser Kochkamin an der Rückwand rechts (Felder 8.5..12.5) ----
    x0,w=272,128
    R.schatten(x0,60,w,14,80); d=R.d
    d.rectangle([x0-1,0,x0+w,66],fill=O); d.rectangle([x0,0,x0+w-1,65],fill=(124,96,84))
    for yy in range(0,66,9):
        off=7 if (yy//9)%2 else 0; d.line([(x0,yy),(x0+w-1,yy)],fill=(92,68,60))
        for xx in range(x0+off,x0+w,16): d.line([(xx,yy),(xx,yy+8)],fill=(92,68,60)); d.point((xx+2,yy+2),fill=(160,130,116))
    d.rectangle([x0,0,x0+3,65],fill=(160,130,116)); d.rectangle([x0+w-5,0,x0+w-1,65],fill=(84,62,56))
    d.rectangle([x0-4,14,x0+w+3,22],fill=O); d.rectangle([x0-3,15,x0+w+2,21],fill=HOLZ[2]); d.line([(x0-3,15),(x0+w+2,15)],fill=HOLZ[4])          # Sims
    for (sx,c) in ((x0+8,(176,96,60)),(x0+22,(140,150,160)),(x0+w-30,(206,180,130)),(x0+w-14,(96,130,96))): d.rectangle([sx,7,sx+7,14],fill=c,outline=O)
    gx=x0+64                                                                                                                       # Hirschgeweih auf Wappenbrett
    for sg in (-1,1):
        for (a,b) in (((3,11),(9,6)),((9,6),(17,4)),((17,4),(24,1)),((9,6),(10,1)),((17,4),(19,0)),((13,5),(14,9))):
            d.line([(gx+sg*a[0],a[1]),(gx+sg*b[0],b[1])],fill=O,width=3)
    for sg in (-1,1):
        for (a,b) in (((3,11),(9,6)),((9,6),(17,4)),((17,4),(24,1)),((9,6),(10,1)),((17,4),(19,0)),((13,5),(14,9))):
            d.line([(gx+sg*a[0],a[1]),(gx+sg*b[0],b[1])],fill=(214,198,166))
    d.polygon([(gx-6,7),(gx+6,7),(gx+7,12),(gx,15),(gx-7,12)],fill=HOLZ[1],outline=O); d.ellipse([gx-3,8,gx+3,13],fill=(226,214,190))   # Geweih über dem Sims
    d.rectangle([x0-3,22,x0+w+2,25],fill=(64,44,40))                                                         # Schatten unter dem Sims
    for px0 in (x0-2,x0+w-14):
        d.rectangle([px0-1,22,px0+16,72],fill=O); d.rectangle([px0,23,px0+15,71],fill=(150,116,100)); d.rectangle([px0,23,px0+2,71],fill=(184,150,132)); d.rectangle([px0+12,23,px0+15,71],fill=(100,74,66)); d.rectangle([px0,23,px0+15,26],fill=(84,60,54))
        for yy in range(34,70,10): d.line([(px0+3,yy),(px0+11,yy)],fill=(112,84,74))
    d.rectangle([x0+14,62,x0+w-15,72],fill=O); d.rectangle([x0+15,63,x0+w-16,66],fill=(176,170,170)); d.rectangle([x0+15,67,x0+w-16,71],fill=(110,104,108))     # Herdstein
    d.rounded_rectangle([x0+14,24,x0+w-15,64],12,fill=O); d.rounded_rectangle([x0+17,27,x0+w-18,64],10,fill=(30,16,14)); d.rectangle([x0+17,54,x0+w-18,64],fill=(56,22,14))
    for i in range(34):
        xx=R.r.randrange(x0+20,x0+w-22); yy=R.r.randrange(54,63); d.rectangle([xx,yy,xx+2,yy+1],fill=R.r.choice(GLUT[1:5]))
    for (fx,fh) in ((x0+40,12),(x0+56,18),(x0+76,16),(x0+90,10)): d.polygon([(fx-5,56),(fx,56-fh),(fx+5,56)],fill=GLUT[2]); d.polygon([(fx-3,56),(fx,60-fh),(fx+3,56)],fill=GLUT[4])
    d.line([(x0+18,30),(x0+w-19,30)],fill=EISEN[3],width=2); d.line([(x0+64,30),(x0+64,38)],fill=EISEN[3])                                              # Kesselhaken
    d.ellipse([x0+48,36,x0+80,58],fill=O); d.ellipse([x0+49,37,x0+79,57],fill=(52,54,66)); d.ellipse([x0+50,36,x0+78,44],fill=(84,88,104)); d.ellipse([x0+53,37,x0+75,42],fill=(150,96,50)); d.point((x0+60,39),fill=(206,150,84)); d.arc([x0+49,37,x0+79,57],100,170,fill=EISEN[3])
    R.solid(x0-2,0,w+4,70); R.text(x0,0,w,84,['Der Kochkamin. Im Kessel blubbert der Eintopf, der dem Haus seinen Namen gab.','Über dem Sims hängt ein Geweih. Niemand weiss mehr, wer den Hirsch erlegt hat.']); R.glut(x0+w/2,50,100); R.glut(x0+w/2,52,40,'255,226,130',0.5)
    # Holzstapel und Speisekammer-Ecke rechts
    hx,hy=406,26
    d.rectangle([hx-1,hy-1,hx+38,hy+38],fill=O)
    for r_ in range(4):
        for c_ in range(4):
            cx=hx+4+c_*9+(4 if r_%2 else 0); cy=hy+4+r_*9
            if cx<hx+34: d.ellipse([cx-4,cy-4,cx+4,cy+4],fill=HOLZ[2]); d.ellipse([cx-3,cy-3,cx+3,cy+3],fill=HOLZ[4]); d.point((cx,cy),fill=HOLZ[1])
    R.solid(hx,hy,38,36); R.text(hx-4,hy,46,50,['Buchenscheite, sauber gestapelt bis unter das Fenster.'])
    # ---- Treppe nach oben, ganz links unter der Theke ----
    tx,ty=4,132
    d.rectangle([tx-1,ty-1,tx+44,ty+84],fill=O); d.rectangle([tx,ty,tx+43,ty+83],fill=DKL[1])
    for i in range(7):
        yy=ty+i*12; d.rectangle([tx+2,yy,tx+41,yy+7],fill=HOLZ[4-min(3,i//2)]); d.line([(tx+2,yy),(tx+41,yy)],fill=HOLZ[5]); d.rectangle([tx+2,yy+8,tx+41,yy+11],fill=HOLZ[1])
    for i,al in enumerate((150,105,60,25)):
        L=Image.new('RGBA',(448,320)); ImageDraw.Draw(L).rectangle([tx+2,ty+i*12,tx+41,ty+i*12+11],fill=(12,8,10,al)); R.im.alpha_composite(L)
    d=R.d=ImageDraw.Draw(R.im); d.rectangle([tx,ty,tx+3,ty+83],fill=HOLZ[1]); d.rectangle([tx-1,ty-8,tx+44,ty-1],fill=O); d.rectangle([tx,ty-7,tx+43,ty-2],fill=DKL[3]); d.line([(tx,ty-7),(tx+43,ty-7)],fill=DKL[4])
    d.rectangle([tx+44,ty-6,tx+49,ty+84],fill=O); d.rectangle([tx+45,ty-5,tx+48,ty+83],fill=HOLZ[3])
    for yy in range(ty+4,ty+80,14): d.rectangle([tx+45,yy,tx+48,yy+1],fill=HOLZ[1])
    d.ellipse([tx+42,ty-12,tx+52,ty-2],fill=O); d.ellipse([tx+43,ty-11,tx+51,ty-3],fill=HOLZ[4])
    R.solid(tx,ty-4,50,88); R.text(tx,ty-8,56,96,['Die Treppe zu den Gästekammern. Oben schnarcht jemand, obwohl es mitten am Tag ist.'])
    # ---- lange Tafel mit Bänken in der Mitte ----
    R.teppich(96,136,196,76,[(40,60,96),(52,80,124),(66,100,150),(96,130,176)])
    for by in (128,200): R.block(112,by,164,9,9,DKL); d=R.d
    R.tisch(104,148,180,30,HOLZ,18); d=R.d
    for (px_,c) in ((118,(230,224,206)),(152,(230,224,206)),(248,(230,224,206))):
        d.ellipse([px_,154,px_+18,166],fill=O); d.ellipse([px_+1,155,px_+17,165],fill=c); d.ellipse([px_+4,157,px_+14,163],fill=R.r.choice(((158,96,60),(146,110,60),(120,146,90))))
    for (kx,c) in ((146,(206,162,130)),(206,(140,146,146)),(232,(158,96,60))):
        d.rectangle([kx-1,150,kx+7,162],fill=O); d.rectangle([kx,151,kx+6,161],fill=c); d.rectangle([kx,151,kx+6,152],fill=(250,246,230))
    d.rectangle([172,152,180,168],fill=(230,224,206)); d.polygon([(172,152),(174,145),(180,152)],fill=GLUT[4]); d.rectangle([168,168,184,171],fill=GOLD[2])                       # Kerze
    d.rectangle([152,166,168,174],fill=(206,166,110),outline=O); d.line([(156,168),(164,172)],fill=(140,86,40))
    for i in range(5): d.rectangle([222+i*5,168-(i%2),225+i*5,171-(i%2)],fill=(230,224,206),outline=(120,110,100))                                                              # Spielkarten
    R.text(100,132,188,84,['Die lange Tafel. Hier isst das halbe Dorf, wenn der Schnee kommt.','Jemand hat mitten im Kartenspiel aufgehört. Das Blatt war nicht gut.']); R.glut(178,152,30,'255,226,130',0.3)
    # ---- runder Tisch rechts mit drei Hockern ----
    cx,cy=372,128
    R.schatten(cx-28,cy+14,58,14,70); d=R.d
    d.ellipse([cx-29,cy-17,cx+29,cy+19],fill=O); d.ellipse([cx-28,cy-12,cx+28,cy+18],fill=HOLZ[2]); d.ellipse([cx-28,cy-16,cx+28,cy+12],fill=HOLZ[4]); d.ellipse([cx-22,cy-12,cx+22,cy+8],outline=HOLZ[3]); d.arc([cx-28,cy-16,cx+28,cy+12],180,300,fill=HOLZ[5])
    d.rectangle([cx-10,cy-8,cx-3,cy+2],fill=(140,150,160),outline=O); d.rectangle([cx+6,cy-4,cx+13,cy+5],fill=(206,180,130),outline=O); d.ellipse([cx-6,cy+2,cx+2,cy+7],fill=GOLD[3])
    R.solid(cx-28,cy-10,56,28); R.stuhl(322,116,HOLZ,'hocker'); R.stuhl(410,118,HOLZ,'hocker'); R.stuhl(364,152,HOLZ,'hocker')
    R.text(cx-32,cy-20,64,44,['Ein runder Tisch am Feuer. Zwei Becher, ein Würfel, eine offene Rechnung.'])
    # ---- Vorratsecke unten links: Fässer, Säcke, Käse ----
    R.fass(74,238,HOLZ,13); R.fass(102,252,DKL,12); R.sack(72,286,(196,170,124)); R.sack(96,294,(176,150,110)); R.kiste(8,226,30,14,14); d=R.d
    d.ellipse([12,222,32,234],fill=O); d.ellipse([13,223,31,233],fill=(236,200,90)); d.pieslice([13,223,31,233],-40,20,fill=(120,82,46)); d.point((18,226),fill=(250,230,150))
    R.text(4,220,116,92,['Die Vorräte der Wirtin: Mehl, Rüben, ein angeschnittener Käselaib und Fässer, auf die niemand sitzen darf.'])
    # ---- Gästenische unten rechts: Bett, Truhe, Paravent ----
    bx,by=392,212
    R.block(bx,by,48,64,8,HOLZ); d=R.d
    d.rectangle([bx+3,by+3,bx+44,by+60],fill=(214,206,190)); d.rectangle([bx+3,by+22,bx+44,by+60],fill=STOFF_R[2]); d.rectangle([bx+3,by+22,bx+44,by+26],fill=STOFF_R[3]); d.rectangle([bx+3,by+56,bx+44,by+60],fill=STOFF_R[1])
    d.rounded_rectangle([bx+8,by+5,bx+39,by+18],4,fill=(244,240,230),outline=(170,164,150)); d.rectangle([bx-1,by-13,bx+48,by+2],fill=O); d.rectangle([bx,by-12,bx+47,by-6],fill=HOLZ[4]); d.rectangle([bx,by-5,bx+47,by+1],fill=HOLZ[2]); d.line([(bx,by-12),(bx+47,by-12)],fill=HOLZ[5]); d.rectangle([bx+8,by+18,bx+39,by+20],fill=(170,164,150)); d.rectangle([bx+3,by+27,bx+44,by+29],fill=STOFF_R[1]); d.rectangle([bx+40,by+22,bx+44,by+60],fill=STOFF_R[1])
    R.text(bx-4,by-8,56,84,['Ein Gästebett mit schwerer Wolldecke. Für müde Wanderer ist es frei.'])
    d.rectangle([340,226,346,296],fill=O); d.rectangle([341,227,345,295],fill=HOLZ[3])                       # Paravent
    for i in range(2):
        px_=346+i*20; d.rectangle([px_,230,px_+20,292],fill=O); d.rectangle([px_+1,231,px_+19,291],fill=(190,170,130)); d.rectangle([px_+3,234,px_+17,288],outline=HOLZ[3]); d.line([(px_+6,250),(px_+14,244)],fill=(120,150,90)); d.ellipse([px_+8,260,px_+13,265],fill=(176,80,62))
    R.solid(340,234,46,62)
    R.fass(300,262,HOLZ,12,(214,206,190)); d=R.d; d.rectangle([294,246,306,250],fill=(230,224,206))
    # Krümel und Flecken
    R.fleck(226,236,40,16,(60,30,20,50)); R.fleck(140,118,26,10,(60,30,20,40)); d=R.d
    R.rows=['______________']*9+['t_____ee_____t']; R.glut(110,30,90,'255,200,120',0.3); R.glut(40,170,60,'255,200,120',0.22)
    return R.fertig()

RAEUME={'70,0':schmiede,'71,0':gasthaus}
if __name__=='__main__':
    D={k:f() for k,f in RAEUME.items()}
    json.dump(D,open('raum/einrichtung.json','w')); print({k:(len(v['bild'])//1024,len(v['fest']),len(v['texte'])) for k,v in D.items()})
