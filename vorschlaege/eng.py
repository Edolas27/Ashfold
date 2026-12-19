import numpy as np, colorsys
from PIL import Image, ImageDraw, ImageFont
N=112; ANG=False; RES=112; PX=1.0; WARP=False; NSH=10
def setres(n,wide=1.0,top=0):
    global RES,PX,XX,YY,PI,PJ
    RES=n; PX=N/n; nw=int(round(n*wide/2))*2; PJ,PI=np.mgrid[0:n+top,0:nw]; XX=(PI+0.5)*PX-(nw-n)/2*PX; YY=(PJ+0.5)*PX-top*PX
    if WARP:
        y1=41*1.34; ys=np.where(YY<y1,YY/1.34,41+(YY-y1)*(112-41)/(112-y1)); sx=1.34-0.34*np.clip((ys-35)/12,0,1); XX=56+(XX-56)/sx; YY=ys
setres(112)
def ramp(hx,n=None):
    n=n or NSH
    r,g,b=[int(hx[i:i+2],16)/255 for i in (1,3,5)]; h,l,s=colorsys.rgb_to_hls(r,g,b); out=[]
    for k in range(n):
        t=k/(n-1); L=max(0.03,min(0.97,l*(0.28+1.5*t) if t<0.5 else l+(1-l)*(t-0.5)*1.25*0.9+l*0.03)); L=min(0.96,max(0.04,l*0.3+ (l*1.0-l*0.3)*min(1,t/0.55) + (0.93-l)*max(0,(t-0.55)/0.45)*0.8))
        H=(h+(0.5-t)*0.07*(1 if 0.1<h<0.6 else -1)-(0.04 if t<0.3 else 0)*(1 if h<0.7 else -1))%1; S=min(1,(s*(1.15-0.35*t) if t>0.6 else s*(0.85+0.3*t))*(1.18 if NSH<=6 else 1))
        out.append([int(c*255) for c in colorsys.hls_to_rgb(H,L,S)])
    return np.array(out)
BAY=np.array([[0,2],[3,1]])/4.0
def sdE(cx,cy,rx,ry,rot=0):
    x=XX-cx;y=YY-cy
    if rot: c,s=np.cos(rot),np.sin(rot); x,y=x*c+y*s,-x*s+y*c
    if ANG:
        ax,ay=np.abs(x)/rx,np.abs(y)/ry; return (np.maximum(np.maximum(ax,ay),(ax+ay)/1.38)-1)*min(rx,ry)
    return (np.hypot(x/rx,y/ry)-1)*min(rx,ry)
def sdC(x1,y1,x2,y2,r1,r2):
    dx,dy=x2-x1,y2-y1; L=dx*dx+dy*dy+1e-9; t=np.clip(((XX-x1)*dx+(YY-y1)*dy)/L,0,1)
    return np.hypot(XX-(x1+dx*t),YY-(y1+dy*t))-(r1+(r2-r1)*t)
def sdP(pts):
    pts=np.array(pts,float); d=np.full(XX.shape,1e9); inside=np.zeros(XX.shape,bool); n=len(pts)
    for i in range(n):
        a=pts[i]; b=pts[(i+1)%n]; e=b-a; w0=XX-a[0]; w1=YY-a[1]; t=np.clip((w0*e[0]+w1*e[1])/(e@e+1e-9),0,1); d=np.minimum(d,np.hypot(w0-e[0]*t,w1-e[1]*t))
        c=((a[1]<=YY)&(b[1]>YY))|((b[1]<=YY)&(a[1]>YY)); xs=a[0]+(YY-a[1])/(e[1]+1e-9)*e[0]; inside^=c&(XX<xs)
    return np.where(inside,-d,d)
def E(cx,cy,rx,ry,col,tex=None,m=0,rot=0,flat=0): return ('E',(cx,cy,rx,ry,rot),col,tex,m,flat)
def C(x1,y1,x2,y2,r1,r2,col,tex=None,m=0,flat=0): return ('C',(x1,y1,x2,y2,r1,r2),col,tex,m,flat)
def P(pts,col,tex=None,m=0,flat=0): return ('P',(pts,),col,tex,m,flat)
def G(cx,cy,r,rgb,m=0): return ('G',(cx,cy,r),rgb,None,m,0)
def mir(kind,a):
    if kind=='E': return (N-a[0],a[1],a[2],a[3],-a[4])
    if kind=='C': return (N-a[0],a[1],N-a[2],a[3],a[4],a[5])
    if kind=='P': return ([(N-x,y) for x,y in a[0]][::-1],)
    return (N-a[0],a[1],a[2])
LX,LY=-0.62,-0.74
def render(prims,shadow=(56,104,30,6)):
    img=np.zeros(XX.shape+(3,)); al=np.zeros(XX.shape,bool); glow=np.zeros(XX.shape+(3,))
    for kind,a,col,tex,m,flat in prims:
        for a2 in ([a,mir(kind,a)] if m else [a]):
            if kind=='G':
                d=np.hypot(XX-a2[0],YY-a2[1]); c=np.array(col,float); k=d<a2[2]; img[k]=np.minimum(255,c*1.0); img[d<a2[2]*0.45]=np.minimum(255,c*0.4+255*0.6); al|=k
                glow+=np.clip(1-d/(a2[2]*3.2),0,1)[...,None]**2*c*0.55; continue
            sd={'E':sdE,'C':sdC,'P':sdP}[kind](*a2); k=sd<0
            if not k.any(): continue
            R=min(11.0,max(2.0,-sd.min())); h=np.sqrt(np.clip(1-np.clip(1+sd/R,0,1)**2,0,1)); gy,gx=np.gradient(h*R); gy=gy/PX; gx=gx/PX; nl=np.clip(-(gx*LX+gy*LY),-1,1)
            ys=YY[k]; v=0.54+0.4*nl-0.2*(YY-ys.min())/max(6,(ys.max()-ys.min()))
            if not flat:
                shd=np.roll(np.roll(k,2,axis=0),1,axis=1)&~k&al; img[shd]*=0.66
            if flat: v=0.5+0.15*nl
            em=None
            t=tex[0] if isinstance(tex,tuple) else tex; xi=PI; yi=PJ
            if t=='scale': v=v-0.08*((((xi+(yi//3%2)*2)%4==0)&(yi%3!=0))|(yi%3==0)&((xi+(yi//3%2)*2)%4!=2))
            elif t=='plate': v=v-0.1*((xi%9==0)|(yi%8==0))+0.22*((xi%9==4)&(yi%8==4))+0.38*np.clip(nl,0,1)**5
            elif t=='fur': v=v+0.12*np.sin(XX*2.3+YY*0.9+np.sin(YY*0.6)*2)
            elif t=='cloth': v=v+0.1*np.sin(XX*0.85+np.sin(YY*0.22)*2.2)
            elif t=='hair': v=v+0.15*np.sin(XX*1.7+np.sin(YY*0.3)*1.5)
            elif t=='wood': v=v-0.12*(xi%4==0)+0.05*np.sin(YY*0.8)
            elif t=='stone': v=v-0.14*(((xi+(yi//6%2)*4)%9==0)|(yi%6==0))+0.05*np.sin(XX*1.3)*np.sin(YY*1.7)
            elif t=='frost': v=v+0.35*(((xi*73+yi*151)%37)==0)+0.06*np.sin((XX+YY)*0.9)
            elif t=='feather': v=v-0.15*((yi+ (xi//3))%5==0)
            elif t=='bone': v=v-0.1*(yi%4==0)
            if t in('crack','rune','vein'):
                n=np.sin(XX*0.37+np.sin(YY*0.23)*2.3)+np.sin(YY*0.33+np.sin(XX*0.29)*2.1)
                emk=(np.abs(n)<(0.13 if t!='rune' else 0)) if t!='rune' else (((xi*7+yi*13)%19==0)|((xi*7+yi*13)%19==1)&(yi%2==0))
                em=(emk&k&(sd<-1.2*PX),np.array(tex[1],float))
            edge=(sd>-1.05*PX); v=np.where(edge&(nl>0.35),v+0.14,np.where(edge,v-0.2,v)); rim=edge&(nl<-0.45)
            rp=ramp(col) if isinstance(col,str) else np.tile(np.array(col,float),(NSH,1))
            idx=np.clip(np.floor(v*NSH+BAY[yi%2,xi%2]*(0.7 if NSH>6 else 1.0)-0.2),0,NSH-1).astype(int); c=rp[idx].astype(float); c[rim]=c[rim]*0.8+np.array([50,60,105])*0.2
            img[k]=c[k]; al|=k
            if em is not None and em[0].any(): img[em[0]]=em[1]; glow+=em[0][...,None]*em[1]*0.0
    out=np.zeros(XX.shape+(4,),np.uint8)
    sh=sdE(*shadow)<0; out[sh&~al]=(0,0,0,90)
    img=np.clip(img,0,255)
    ol=np.zeros_like(al); ol[1:]|=al[:-1]; ol[:-1]|=al[1:]; ol[:,1:]|=al[:,:-1]; ol[:,:-1]|=al[:,1:]; ol&=~al
    out[al,:3]=img[al]; out[al,3]=255; out[ol]=(16,10,20,255)
    return out,np.clip(glow,0,255)
def panel(prims,bg,S=5):
    out,glow=render(prims); W=N*S
    base=Image.new('RGB',(W,W),bg); d=ImageDraw.Draw(base)
    b=np.array(base).astype(float); yy,xx=np.mgrid[0:W,0:W]; r=np.hypot(xx-W/2,yy-W*0.55)/(W*0.75); b*= (1.15-0.6*np.clip(r,0,1))[...,None]
    for gy in range(0,W,S*8): b[gy:gy+1]*=0.9
    for gx in range(0,W,S*8): b[:,gx:gx+1]*=0.9
    spr=np.kron(out,np.ones((S,S,1),np.uint8)).astype(float); gl=np.kron(glow,np.ones((S,S,1)))
    a=spr[...,3:4]/255; b=b*(1-a)+spr[...,:3]*a; b=np.clip(b+gl*0.9,0,255)
    return Image.fromarray(b.astype(np.uint8))
def font(sz,bold=False):
    for p in (['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else [])+['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        try: return ImageFont.truetype(p,sz)
        except Exception: pass
    return ImageFont.load_default()
def sheet(boss,sub,variants,bg,fn):
    S=5;W=N*S;pad=30;Wt=pad+3*(W+pad);H=150+W+170
    im=Image.new('RGB',(Wt,H),(16,12,22)); d=ImageDraw.Draw(im)
    d.text((pad,24),boss,font=font(54,True),fill=(255,205,117)); d.text((pad,92),sub,font=font(24),fill=(184,200,232))
    for i,(name,lines,prims) in enumerate(variants):
        x=pad+i*(W+pad); im.paste(panel(prims,bg,S),(x,150)); d.rectangle([x-2,148,x+W+1,150+W+1],outline=(90,80,110),width=2)
        d.text((x,150+W+12),f'{"ABC"[i]}  {name}',font=font(30,True),fill=(255,236,190))
        f=font(21); words=' '.join(lines).split(); cur=''; out=[]
        for w in words:
            if f.getlength((cur+' '+w).strip())>W-6: out.append(cur); cur=w
            else: cur=(cur+' '+w).strip()
        out.append(cur)
        for k,l in enumerate(out[:4]): d.text((x,150+W+54+k*28),l,font=f,fill=(214,206,222))
    im.save(fn); return im
