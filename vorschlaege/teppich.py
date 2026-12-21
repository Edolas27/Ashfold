# Edo 21.12. 23:03: Teppiche und Sitzkissen im Karawanenlager neu (gewebt, mit Rauten, Bordüre und Fransen statt glatter Rechtecke)
import json,base64,io,random
from PIL import Image
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ton(c,k): return tuple(max(0,min(255,int(v*k))) for v in c)
def teppich(w,h,haupt,bord,akz,seed):
    W,H=w*2,h*2; hoch=H>W; F=3                                  # Fransen an den kurzen Seiten
    im=Image.new('RGBA',(W+(0 if hoch else 2*F),H+(2*F if hoch else 0)),(0,0,0,0)); px=im.load(); r=random.Random(seed)
    A,B,C=hx(haupt),hx(bord),hx(akz); D=ton(A,0.55); ox,oy=(0,F) if hoch else (F,0)
    for y in range(H):
        for x in range(W):
            d=min(x,y,W-1-x,H-1-y)
            c=D if d<1 else A if d<3 else B if d<5 else D if d<6 else A
            if d>=6:
                u,v=(y,x) if hoch else (x,y); L=(H if hoch else W); Q=(W if hoch else H)
                m=(u-6)%10; t=abs(m-4.5)+abs(v-Q/2+0.5)                # Rautenreihe in der Mitte
                if t<=3.2: c=C if t>1.6 else B
                elif abs(v-Q/2+0.5)>Q/2-9 and (u+v)%4==0: c=ton(A,1.25)  # kleine Punkte am Rand des Feldes
            if d in (3,4) and (x+y)%6<2: c=ton(B,0.72)                  # Bordüre gestückelt
            if (x*7+y*13+seed)%5==0: c=ton(c,0.93)                       # Webstruktur
            if y>H*0.6: c=ton(c,0.96)
            px[x+ox,y+oy]=(*c,255)
    cr=hx('#f0e0b8')
    for k in range(1,(W if hoch else H)-1,2):                           # Fransen
        for f in range(F):
            c=ton(cr,1-0.12*f)+(255 if f<2 or r.random()<0.6 else 0,)
            if hoch: px[k,F-1-f]=c; px[k,H+F+f]=c
            else: px[F-1-f,k]=c; px[W+F+f,k]=c
    return im,(-F if not hoch else 0,-F if hoch else 0)
def kissen(farbe,seed):
    im=Image.new('RGBA',(18,13),(0,0,0,0)); px=im.load(); A=hx(farbe)
    for y in range(13):
        for x in range(18):
            dx,dy=(x-8.5)/8.6,(y-6)/6.2; q=abs(dx)**2.6+abs(dy)**2.6
            if q<=1:
                c=ton(A,1.18-0.35*(dy*0.5+0.5)-0.12*(dx*0.5+0.5))
                if q>0.72: c=ton(A,0.6)
                px[x,y]=(*c,255)
    for x,y in ((8,6),(9,6)): px[x,y]=(*hx('#f0e0b8'),255)
    for x,y in ((4,3),(5,3),(4,4)): px[x,y]=(*ton(A,1.45),255)
    for x,y in ((0,1),(17,1),(0,11),(17,11)): px[x,y]=(*hx('#d8b048'),255)   # Quasten
    return im
def b64(im): b=io.BytesIO(); im.save(b,'PNG'); return base64.b64encode(b.getvalue()).decode()
if __name__=="__main__":
    T=[(121,66,14,30,'#8a2e3a','#d8b048','#f0e0b8'),(80,112,20,12,'#2e5a8a','#d8b048','#f0e0b8'),(108,112,20,12,'#8a2e3a','#f0e0b8','#d8b048'),(92,90,24,10,'#3a6a52','#d8b048','#f0e0b8'),(180,120,22,12,'#7a2e4a','#d8b048','#f0e0b8'),(36,136,20,12,'#2e5a8a','#f0e0b8','#d8b048')]
    K=[(84,124,'#c89a3c'),(124,122,'#3a6a52'),(98,101,'#8a2e3a'),(190,131,'#2e5a8a')]
    out={'t':[],'k':[]}; sheet=Image.new('RGBA',(520,150),(214,180,130,255)); X=6
    for i,(x,y,w,h,a,b,c) in enumerate(T):
        im,(dx,dy)=teppich(w,h,a,b,c,i*7+1); out['t'].append([x+dx/2,y+dy/2,im.width/2,im.height/2,b64(im)]); z=im.resize((im.width*2,im.height*2),0); sheet.paste(z,(X,8),z); X+=z.width+8
    X=6
    for i,(x,y,c) in enumerate(K):
        im=kissen(c,i); out['k'].append([x-4.5,y-3.2,9,6.5,b64(im)]); z=im.resize((54,39),0); sheet.paste(z,(X+300,100),z); X+=60
    json.dump(out,open('items/teppich.json','w')); sheet.save('teppich.png')

