# Edo 21.12. 23:18: Glaswurm der Gläsernen Ebene neu (vorher glatte Röhre): gegliederter Leib, Glasschuppen am Rücken, Zahnkranz, Sandhügel mit Scherben
import json,base64,io,math
from PIL import Image
W,H=32,40
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ton(c,k): return tuple(max(0,min(255,int(v*k))) for v in c)
def wurm(f):
    px={}
    S=hx('#d8c090'); G=hx('#8ad8f0'); GL=hx('#e8fbff'); M=hx('#7a1e34'); Z=hx('#fff6e0')
    sway=(-1,1)[f]
    # Leib: 6 Glieder von unten (breit) nach oben (schmaler), leicht geschwungen
    for y in range(8,35):
        t=(34-y)/26.0; cx=16+round(math.sin(t*2.6)*2.2*(1 if f==0 else -1)*0.8)+ (sway if y<14 else 0)*0
        half=7.2-2.2*t+ (0.8 if (y%5)==2 else 0)
        for x in range(W):
            d=(x-cx)/half
            if abs(d)<=1:
                v=1.12-0.42*(d*0.5+0.5)                      # Licht von links
                if y%5==4: v*=0.72                           # Gliedfuge
                if y%5==0: v*=1.08
                c=ton(S,v)
                if d>0.45 and y%5 in (1,2) : c=ton(G,0.9-0.2*d) # Glasschuppe an der rechten Flanke
                if d<-0.55 and y%5==1: c=GL
                px[(x,y)]=c
        if y%5==2:                                           # kleine Stacheln aussen
            px[(int(cx-half-1),y)]=G; px[(int(cx+half+1),y)]=ton(G,0.7)
    # Kopf mit Zahnkranz
    hy=7; hcx=16+ (1 if f==0 else -1)
    for y in range(2,11):
        for x in range(W):
            dx,dy=(x-hcx)/6.6,(y-6.5)/4.6
            if dx*dx+dy*dy<=1: px[(x,y)]=ton(S,1.15-0.4*(dx*0.5+0.5)-0.15*(dy*0.5+0.5))
    r=2.6 if f==0 else 3.6
    for y in range(2,11):
        for x in range(W):
            dx,dy=(x-hcx)/r/1.25,(y-6)/r
            if dx*dx+dy*dy<=1: px[(x,y)]=ton(M,1.0-0.5*(dx*dx+dy*dy)) if dx*dx+dy*dy>0.25 else hx('#2a0a14')
    for a in range(0,360,45):                                 # Zähne
        tx=hcx+math.cos(math.radians(a))*(r*1.25+0.3); ty=6+math.sin(math.radians(a))*(r+0.3); px[(round(tx),round(ty))]=Z
    for sx in (-1,1):                                         # zwei Glashörner
        bx=hcx+sx*5
        for k in range(4): px[(bx+sx*(k//2),3-k)]=GL if k>1 else G
    # Sandhügel und Scherben
    for y in range(32,39):
        for x in range(W):
            dx,dy=(x-16)/15.0,(y-36.5)/3.4
            if dx*dx+dy*dy<=1 and (x,y) not in px: px[(x,y)]=ton(S,0.95-0.35*(dy*0.5+0.5)-0.1*dx)
    for x,y,c in ((4,35,G),(5,34,GL),(27,35,G),(26,34,GL),(10,37,G),(22,37,ton(G,0.7)),(2,37,ton(S,0.6)),(29,37,ton(S,0.6))): px[(x,y)]=c
    im=Image.new('RGBA',(W,H),(0,0,0,0))
    for (x,y),c in px.items():
        if 0<=x<W and 0<=y<H: im.putpixel((x,y),(*c,255))
    O=(26,16,22,255); out=im.copy()
    for y in range(H):
        for x in range(W):
            if im.getpixel((x,y))[3]: continue
            if any(0<=x+a<W and 0<=y+b<H and im.getpixel((x+a,y+b))[3] for a,b in ((1,0),(-1,0),(0,1),(0,-1))): out.putpixel((x,y),O)
    return out
o={}; sh=Image.new('RGBA',(540,330),(214,190,150,255))
for f in (0,1):
    im=wurm(f); b=io.BytesIO(); im.save(b,'PNG'); o['w%d'%f]=base64.b64encode(b.getvalue()).decode(); z=im.resize((256,320),0); sh.paste(z,(f*266+5,5),z)
json.dump(o,open('items/glaswurm.json','w')); sh.save('glaswurm.png')
