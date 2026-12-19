# Pixel-Engine im SNES/ALttP-Stil: klare Flächen, 4 Farbstufen + Kontur je Material, dunkler Aussenumriss, kein Rauschen
import numpy as np, colorsys
from PIL import Image
N=104; XX=YY=None
def setres(n):
    global N,XX,YY
    N=n; YY,XX=np.mgrid[0:n,0:n].astype(float); XX+=0.5; YY+=0.5
setres(104)
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
def hsl(rgb,dl,dh=0,ds=0):
    r,g,b=rgb/255; h,l,s=colorsys.rgb_to_hls(r,g,b)
    return np.array(colorsys.hls_to_rgb((h+dh)%1,min(0.97,max(0.02,l+dl)),min(1,max(0,s+ds))))*255
def ramp(base,shine=False):
    b=hx(base) if isinstance(base,str) else np.array(base,float)
    # 0 Kontur, 1 Schatten, 2 Grund, 3 Licht, 4 Glanz  (Schatten Richtung blau/lila, Licht Richtung gelb)
    def shift(dl,toward):
        c=hsl(b,dl); t=np.array(toward,float); return c*0.82+t*0.18 if dl!=0 else c
    return [shift(-0.40,(40,10,60))*0.95, shift(-0.17,(40,30,110)), b, shift(0.14,(255,240,170)), shift(0.30 if shine else 0.22,(255,255,230))]
MAT={}
def mat(name,base,shine=False,ol=None):
    MAT[name]=ramp(base,shine)
    if ol: MAT[name][0]=hx(ol)
    MAT[name+'_s']=shine
# Formen
def sdE(cx,cy,rx,ry,rot=0):
    x=XX-cx;y=YY-cy
    if rot: c,s=np.cos(rot),np.sin(rot); x,y=x*c+y*s,-x*s+y*c
    k=np.hypot(x/rx,y/ry); return (k-1)*min(rx,ry)
def sdC(x1,y1,x2,y2,r1,r2=None):
    r2=r1 if r2 is None else r2; dx,dy=x2-x1,y2-y1; L=dx*dx+dy*dy+1e-9; t=np.clip(((XX-x1)*dx+(YY-y1)*dy)/L,0,1)
    return np.hypot(XX-(x1+dx*t),YY-(y1+dy*t))-(r1+(r2-r1)*t)
def sdP(pts):
    pts=np.array(pts,float); d=np.full(XX.shape,1e9); ins=np.zeros(XX.shape,bool); n=len(pts)
    for i in range(n):
        a=pts[i]; b=pts[(i+1)%n]; e=b-a; w0=XX-a[0]; w1=YY-a[1]; t=np.clip((w0*e[0]+w1*e[1])/(e@e+1e-9),0,1); d=np.minimum(d,np.hypot(w0-e[0]*t,w1-e[1]*t))
        c=((a[1]<=YY)&(b[1]>YY))|((b[1]<=YY)&(a[1]>YY)); xs=a[0]+(YY-a[1])/(e[1]+1e-9)*e[0]; ins^=c&(XX<xs)
    return np.where(ins,-d,d)
# Primitive: (sd-Funktion+Args, Material, Optionen)
def E(cx,cy,rx,ry,m,rot=0,**o): return ('E',(cx,cy,rx,ry,rot),m,o)
def C(x1,y1,x2,y2,r1,r2=None,m='x',**o): return ('C',(x1,y1,x2,y2,r1,r2),m,o)
def P(pts,m,**o): return ('P',(pts,),m,o)
def L(x1,y1,x2,y2,col,w=0.55): w=max(w,0.56); return ('C',(x1,y1,x2,y2,w,w),col,{'flat':1,'ol':0,'raw':1})   # Linie / Detail in fester Farbe
def D(x,y,col): return ('C',(x,y,x,y,0.55,0.55),col,{'flat':1,'ol':0,'raw':1})            # einzelnes Pixel
def mirx(k,a):
    if k=='E': return (N-a[0],a[1],a[2],a[3],-a[4])
    if k=='C': return (N-a[0],a[1],N-a[2],a[3],a[4],a[5])
    return ([(N-x,y) for x,y in a[0]][::-1],)
LX,LY=-0.6,-0.8
OUT=np.array([20,12,26],float)
def render(prims,shadow=None,cast=True):
    img=np.zeros((N,N,3)); al=np.zeros((N,N),bool); oid=np.full((N,N),-1)
    sid=0
    for k,a,m,o in prims:
        for a2 in ([a,mirx(k,a)] if o.get('mi') else [a]):
            sid+=1
            sd={'E':sdE,'C':sdC,'P':sdP}[k](*a2); msk=sd<0
            if not msk.any(): continue
            if o.get('raw') or (isinstance(m,str) and m.startswith('#')) or not isinstance(m,str):
                c=hx(m) if isinstance(m,str) else np.array(m,float); img[msk]=c; al|=msk; oid[msk]=sid; continue
            R=MAT[m]
            if o.get('flat'):
                lev=np.full(XX.shape,o.get('lv',2))
            else:
                Rd=max(1.5,min(o.get('R',9.0),-sd.min())); h=np.sqrt(np.clip(1-np.clip(1+sd/Rd,0,1)**2,0,1))
                gy,gx=np.gradient(h*Rd); nl=np.clip(-(gx*LX+gy*LY),-1.5,1.5)
                ys=YY[msk]; v=0.5+0.5*nl-o.get('vg',0.18)*(YY-ys.min())/max(5,ys.max()-ys.min())+o.get('b',0)
                lev=np.where(v<0.30,1,np.where(v<0.68,2,np.where(v<0.95,3,3)))
                if MAT.get(m+'_s'): lev=np.where(v>1.02,4,lev)
            if cast and not o.get('nocast'):
                sh=np.roll(np.roll(msk,2,0),1,1)&~msk&al
                # Schlagschatten: dahinterliegende Pixel eine Stufe dunkler (nur wo nicht Kontur)
                img[sh]=img[sh]*0.72+np.array([30,20,60])*0.1
            col=np.array(R)[np.clip(lev,0,4).astype(int)]
            if o.get('ol',1):
                edge=msk&(sd>-1.0)
                col[edge]=R[0]
            img[msk]=col[msk]; al|=msk; oid[msk]=sid
    # Einzelpixel bereinigen (Pixel, deren 4 Nachbarn alle gleich und anders sind)
    q=img.copy()
    for y in range(1,N-1):
        for x in range(1,N-1):
            if not al[y,x]: continue
            n=[tuple(img[y-1,x]),tuple(img[y+1,x]),tuple(img[y,x-1]),tuple(img[y,x+1])]
            if all(al[yy,xx] for yy,xx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1))) and n.count(n[0])==4 and n[0]!=tuple(img[y,x]) and not (img[y,x].sum()>600):
                q[y,x]=n[0]
    img=q
    out=np.zeros((N,N,4),np.uint8)
    if shadow is not None:
        sh=(sdE(*shadow)<0)&~al; out[sh]=(10,6,20,100)
    ol=np.zeros_like(al); ol[1:]|=al[:-1]; ol[:-1]|=al[1:]; ol[:,1:]|=al[:,:-1]; ol[:,:-1]|=al[:,1:]; ol&=~al
    out[al,:3]=np.clip(img[al],0,255); out[al,3]=255; out[ol,:3]=OUT; out[ol,3]=255
    return out
def stunify(o):
    o=o.astype(float); g=o[...,:3].mean(-1,keepdims=True); o[...,:3]=(o[...,:3]*0.55+g*0.45)*0.82+np.array([10,10,30])*0.18; return o.astype(np.uint8)
def save(o,fn): Image.fromarray(o,'RGBA').save(fn)
