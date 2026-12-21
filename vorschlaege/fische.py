# Edo 21.12. 11:16: «Die Fische müssen besser aussehen» – von Hand geformte Fische mit Schuppen, Flossenstrahlen, Kiemendeckel, Glanzauge; 2 Schwanzbilder
import json,base64,io,math,numpy as np
from PIL import Image
def sn(x): return max(0.0,math.sin(x))
def H(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
O=(20,16,24)
def fisch(W,Hh,pal,form,fr):
    # pal: [dunkel, mittel, hell, bauch, flosse, flosse_hell]
    a=np.zeros((Hh,W,4),np.uint8); cy=Hh/2-0.5
    x0,x1=W*0.22,W-2.5   # Rumpf von Schwanzwurzel bis Maul
    def prof(x):
        u=(x-x0)/(x1-x0)
        if u<0 or u>1: return None
        if form=='karpfen': o=sn(u**0.75*math.pi)**0.7*Hh*0.40; un=sn(u**0.8*math.pi)**0.8*Hh*0.34
        elif form=='barsch': o=sn(u**0.8*math.pi)**0.8*Hh*0.36; un=sn(u**0.85*math.pi)**0.9*Hh*0.30
        elif form=='gold': o=sn(u**0.8*math.pi)**0.85*Hh*0.33; un=sn(u**0.8*math.pi)**0.85*Hh*0.31
        else: o=(sn(u**0.7*math.pi)**0.45)*Hh*0.30*(0.6+0.4*u); un=(sn(u**0.7*math.pi)**0.5)*Hh*0.26*(0.65+0.35*u)
        return cy-max(o,1.2+u*0.5),cy+max(un,1.2+u*0.5)
    rumpf=np.zeros((Hh,W),bool)
    for i in range(W):
        p=prof(i+0.5)
        if p:
            for j in range(Hh):
                if p[0]<=j+0.5<=p[1]: rumpf[j,i]=True
    fl=np.zeros((Hh,W),bool); flh=np.zeros((Hh,W),bool)
    # Schwanzflosse (gegabelt oder rund), schlägt nach oben/unten
    sw=(1.6 if fr else -1.6)
    for i in range(0,int(x0)+2):
        t=(x0+1-i)/(x0+1); 
        if form=='grundel': half=1.5+sn(min(1,t*1.15)*math.pi*0.55)*Hh*0.34
        else: half=1.3+t*Hh*(0.44 if form!='karpfen' else 0.40)
        kerbe=0 if form=='grundel' else max(0,(t-0.45))*Hh*0.42
        for j in range(Hh):
            d=j+0.5-(cy+sw*t)
            if abs(d)<=half and abs(d)>=kerbe: fl[j,i]=True; flh[j,i]=(int(abs(d)*1.3+0.5)%2==0)
    # Rückenflosse
    def flosse(xa,xb,oben,hoch,stachel=False):
        for i in range(int(xa),int(xb)+1):
            p=prof(i+0.5)
            if not p: continue
            u=(i-xa)/max(1,(xb-xa)); h=hoch*sn(min(1,u*1.25+0.05)*math.pi)**0.6*(1.15-0.45*u)
            if stachel and i%3==0: h+=1.2
            rng=range(int(p[0]-h),int(p[0])+1) if oben else range(int(p[1]),int(p[1]+h)+1)
            for j in rng:
                if 0<=j<Hh and not rumpf[j,i]: fl[j,i]=True; flh[j,i]=((i-int(xa))%3==0)
    L=x1-x0
    if form=='karpfen': flosse(x0+L*0.30,x0+L*0.72,True,Hh*0.13); flosse(x0+L*0.20,x0+L*0.36,False,Hh*0.13); flosse(x0+L*0.52,x0+L*0.68,False,Hh*0.15)
    elif form=='barsch': flosse(x0+L*0.34,x0+L*0.70,True,Hh*0.24,True); flosse(x0+L*0.12,x0+L*0.30,True,Hh*0.15); flosse(x0+L*0.20,x0+L*0.36,False,Hh*0.15); flosse(x0+L*0.52,x0+L*0.68,False,Hh*0.17)
    elif form=='gold': flosse(x0+L*0.22,x0+L*0.70,True,Hh*0.22); flosse(x0+L*0.14,x0+L*0.40,False,Hh*0.22); flosse(x0+L*0.50,x0+L*0.70,False,Hh*0.20)
    else: flosse(x0+L*0.42,x0+L*0.66,True,Hh*0.22,True); flosse(x0+L*0.06,x0+L*0.38,True,Hh*0.16); flosse(x0+L*0.10,x0+L*0.40,False,Hh*0.15)
    D,M,HL,B,F,FH=[H(c) for c in pal]
    for j in range(Hh):
        for i in range(W):
            if fl[j,i] and not rumpf[j,i]: a[j,i]=(*(FH if flh[j,i] else F),255)
    for i in range(W):
        p=prof(i+0.5)
        if not p: continue
        for j in range(Hh):
            if not rumpf[j,i]: continue
            v=(j+0.5-p[0])/max(0.1,(p[1]-p[0])); u=(i-x0)/L
            c=D if v<0.22 else M if v<0.5 else HL if v<0.72 else B
            # Schuppen: versetzte Bögen im mittleren Band
            if 0.18<v<0.78 and u<0.74:
                sx=3 if form!='karpfen' else 4; row=int((j)/2); 
                if (i+ (row%2)*(sx//2+1))%sx==0 and j%2==0: c=D if v<0.5 else M
            if form=='barsch' and u<0.78 and v<0.62 and int((i-x0)/ (L/6.2))%2==0 and ((i-x0)%(L/6.2))<L/6.2*0.55: c=D
            if form=='grundel' and ((i*7+j*13)%11<2) and v<0.6: c=D
            if form=='gold' and ((i*5+j*3)%9==0) and 0.2<v<0.7: c=(255,250,220)
            if abs(v-0.48)<0.035 and 0.1<u<0.74 and i%2==0 and form!='gold': c=D   # Seitenlinie
            a[j,i]=(*c,255)
        # Kiemendeckel
    kx=x0+L*0.76
    for j in range(Hh):
        i=int(kx+abs(j+0.5-cy)**1.5*0.12)
        if 0<=i<W and rumpf[j,i]:
            p=prof(i+0.5); v=(j+0.5-p[0])/(p[1]-p[0])
            if 0.15<v<0.85: a[j,i]=(*D,255)
    # Brustflosse
    bx=int(x0+L*0.66); by=int(cy+Hh*0.08)
    for k in range(int(L*0.14)):
        for d in range(0,max(1,int(k*0.5))+1):
            i,j=bx-k,by+d+int(k*0.25)
            if 0<=i<W and 0<=j<Hh and rumpf[j,i]: a[j,i]=(*(FH if d==0 else F),255)
    # Auge mit Glanz, Maul
    ex=int(x0+L*0.87); ey=int(cy-Hh*0.07); r=2 if Hh>20 else 1
    for dj in range(-r,r+1):
        for di in range(-r,r+1):
            if di*di+dj*dj<=r*r+0.5 and 0<=ey+dj<Hh and ex+di<W: a[ey+dj,ex+di]=(*((244,224,150) if (di*di+dj*dj>(r-1)**2+0.5 and r>1) else O),255)
    a[ey-(1 if r>1 else 0),ex-(1 if r>1 else 0)]=(255,255,255,255) if r>1 else a[ey,ex]
    mx=int(x1)-1; my=int(cy+Hh*0.06)
    for k in range(3 if Hh>20 else 2):
        if rumpf[my,mx-k]: a[my,mx-k]=(*O,255)
    if form=='karpfen':
        for k in range(3):
            j=my+1+k; i=mx-2-k//2
            if 0<=j<Hh: a[j,i]=(*D,255)
    # Kontur
    al=a[...,3]>0; pad=np.pad(al,1); nb=pad[:-2,1:-1]|pad[2:,1:-1]|pad[1:-1,:-2]|pad[1:-1,2:]
    a[(~al)&nb]=(*O,255)
    return Image.fromarray(a,'RGBA')
def stiefel():
    W,Hh=30,28; a=np.zeros((Hh,W,4),np.uint8); c=[H(x) for x in ('#2a1a10','#4a3020','#6a4830','#8e6a44','#b08a5a')]
    for j in range(Hh):
        for i in range(W):
            sch=10<=i<=21 and 2<=j<=18; fuss=17<=j<=23 and 3<=i<=21+ (0); zeh=17<=j<=23 and (i-9)**2/49+(j-21)**2/16<=1 and i<=10; soh=24<=j<=25 and 3<=i<=22; abs_=j>=24 and 17<=i<=22 and j<=26
            if not(sch or fuss or zeh or soh or abs_): continue
            if soh or abs_: col=c[0]
            else:
                col=c[2] if i>14 else c[3]
                if sch and i<=12: col=c[4]
                if j in (2,3) and sch: col=c[4] if j==2 else c[1]
                if (zeh or fuss) and j<=18: col=c[4] if i<12 else c[3]
                if sch and j in (7,11,15) and 13<=i<=15: col=c[0]
                if sch and j in (8,12,16) and 14<=i<=17: col=(200,190,170)
            a[j,i]=(*col,255)
    # Loch und Flicken, Algenfaden
    for (i,j) in ((6,20),(7,20),(6,21)): a[j,i]=(*O,255)
    for k in range(7): a[3+k,22+ (k%2)]=(46,106,54,255)
    al=a[...,3]>0; pad=np.pad(al,1); nb=pad[:-2,1:-1]|pad[2:,1:-1]|pad[1:-1,:-2]|pad[1:-1,2:]; a[(~al)&nb]=(*O,255)
    return Image.fromarray(a,'RGBA')
ART=[('grundel',42,18,['#3a3a22','#6a6a36','#a09a58','#e4dca8','#5a5a30','#8a8a4a'],'grundel'),
     ('barsch',46,26,['#1e3a2a','#3e7a4a','#86c070','#f0ecc0','#c8452a','#f08a4a'],'barsch'),
     ('karpfen',58,32,['#34303a','#665a66','#a09298','#e6dccc','#5a4a52','#8a7a80'],'karpfen'),
     ('gold',50,28,['#9a6214','#e0a030','#ffd468','#fff2c0','#e87a2a','#ffc060'],'gold')]
D={}; sheet=Image.new('RGB',(4*250,2*150+150),(24,62,88))
for n,(idn,W,Hh,pal,form) in enumerate(ART):
    D[idn]=[]
    for fr in (0,1):
        im=fisch(W,Hh,pal,form,fr); b=io.BytesIO(); im.save(b,'PNG'); D[idn].append(base64.b64encode(b.getvalue()).decode()); z=im.resize((W*4,Hh*4),Image.NEAREST); sheet.paste(z,(n*250+8,fr*150+8),z)
im=stiefel(); b=io.BytesIO(); im.save(b,'PNG'); D['stiefel']=[base64.b64encode(b.getvalue()).decode()]*2; z=im.resize((120,112),Image.NEAREST); sheet.paste(z,(8,308),z)
D['_mass']={a[0]:[a[1],a[2]] for a in ART}; D['_mass']['stiefel']=[30,28]
json.dump(D,open('items/fische.json','w')); sheet.save('/home/claude/test/z.png')
