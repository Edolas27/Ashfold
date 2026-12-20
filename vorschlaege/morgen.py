import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
GOLD='#d8b048'; GH='#f0c858'
AX,AY,TX,TY=15,97,100,4; LEN=math.hypot(TX-AX,TY-AY); ux,uy=(TX-AX)/LEN,(TY-AY)/LEN; nx,ny=-uy,ux   # n zeigt nach unten rechts
def q(d,o): return (AX+ux*d+nx*o,AY+uy*d+ny*o)
def poly(pts,col,tex=None,flat=0): return P([q(d,o) for d,o in pts],col,tex,flat=flat) if tex else P([q(d,o) for d,o in pts],col,flat=flat)
def sym(pts): return pts+[(d,-o) for d,o in reversed(pts)]
GD=34   # Mitte der Parierscheibe auf der Achse
def strahlen():
    o=[]; cx,cy=q(GD,0)
    for k in range(8):
        a=math.atan2(uy,ux)+math.pi/8+k*math.pi/4; ca,sa=math.cos(a),math.sin(a); r,L=8,5.5
        o.append(P([(cx+ca*r-sa*1.7,cy+sa*r+ca*1.7),(cx+ca*(r+L),cy+sa*(r+L)),(cx+ca*r+sa*1.7,cy+sa*r-ca*1.7)],GH))
    return o
def klinge(bruch=False):
    b0=46 if bruch else 40
    rand=[(b0,-6.2),(58,-8.6),(98,-5.2),(126,0)]
    full=poly(sym(rand) if not bruch else [(46,-6.2),(58,-8.6),(98,-5.2),(126,0),(98,5.2),(58,8.6),(46,6.2),(42,3.2),(45,1.2),(41,-1.4),(45,-3.4)],'#f4ecc8','plate')
    hell=poly([(b0+1,-5.2),(58,-7.4),(98,-4.2),(122,0),(b0+1,0)],'#fffbe8',flat=1)
    dunkel=poly([(b0+1,0),(122,0),(98,4.2),(58,7.4),(b0+1,5.2)],'#d6c486',flat=1)
    x1,y1=q(b0+3,0); x2,y2=q(112,0)
    return [full,dunkel,hell,C(x1,y1,x2,y2,1.5,0.7,'#5ae0ff',flat=1),G(*q(125,0),2.2,(255,255,255)),G(*q(84,-3),1.4,(255,255,255))]
def parier():
    o=strahlen()
    for s in (-1,1):
        o.append(poly([(GD-4,s*5),(GD-2,s*17),(GD+1,s*20),(GD+5,s*16.5),(GD+4,s*6)],GOLD))
        o.append(E(*q(GD+1,s*19),2.6,2.6,GH))
    cx,cy=q(GD,0)
    return o+[E(cx,cy,8.4,8.4,GOLD),E(cx,cy,5,5,'#8a6a20',flat=1),G(cx,cy,3.4,(90,224,255))]
def griff(stumpf=False):
    x1,y1=q(7,0); x2,y2=q(27,0); o=[C(x2,y2,x1,y1,3.8,3.8,'#2a4a8a','wood')]
    for d in (11,17,23):
        a=q(d,-3.4); b=q(d,3.4); o.append(C(a[0],a[1],b[0],b[1],1.15,1.15,GOLD))
    px,py=q(0,0); o+=[E(px,py,5.8,5.8,GOLD),G(px,py,2.2,(90,224,255))]
    if stumpf: o.append(poly([(27,-2),(32,0),(27,2)],'#c8ccd8'))
    return o
def rend(pr,sh=200):
    eng.setres(30,32/30,0); o,gl=render(pr,shadow=(56,sh,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.5*(o[...,3:4]>0),0,255); return Image.fromarray(o.astype(np.uint8),'RGBA')
def b64(im,p): im.save(p); return base64.b64encode(open(p,'rb').read()).decode()
ganz=rend(griff()+klinge()+parier()); out={'morgen':b64(ganz,'items/sword_morgen.png')}
T={'K':klinge(True),'P':parier(),'G':griff(True)}
ZO={'K':(73,40,1.35,-6,6),'P':(q(GD,0)[0],q(GD,0)[1],1.9,0,0),'G':(24,88,2.5,0,0)}
def tf(p,z):
    cx,cy,s,dx,dy=z; f=lambda x,y:(56+dx+(x-cx)*s,56+dy+(y-cy)*s); k,a,col,tex,m,fl=p
    if k=='E': x,y=f(a[0],a[1]); a=(x,y,a[2]*s,a[3]*s,a[4])
    elif k=='C': x1,y1=f(a[0],a[1]); x2,y2=f(a[2],a[3]); a=(x1,y1,x2,y2,a[4]*s,a[5]*s)
    elif k=='P': a=([f(*w) for w in a[0]],)
    else: x,y=f(a[0],a[1]); a=(x,y,a[2]*s)
    return (k,a,col,tex,m,fl)
teile={}; S=Image.new('RGB',(8*140,130),(58,54,68)); big=ganz.resize((128,120),Image.NEAREST); S.paste(big,(6,5),big)
alt=Image.open('items/sword_morgen_alt.png') if __import__('os').path.exists('items/sword_morgen_alt.png') else None
for i,k in enumerate('GPK'):
    a=rend(T[k],300); b=rend([tf(p,ZO[k]) for p in T[k]],300); teile[k+'0']=b64(a,f'items/teil_{k}0.png'); teile[k+'1']=b64(b,f'items/teil_{k}1.png')
    for im,j in ((a,i+1),(b,i+4)):
        z=im.resize((128,120),Image.NEAREST); S.paste(z,(j*140+6,5),z)
if alt: z=alt.resize((128,120),Image.NEAREST); S.paste(z,(7*140+6,5),z)
json.dump(out,open('items/morgen.json','w')); json.dump(teile,open('items/teile.json','w')); S=S.resize((S.width*2,S.height*2),Image.NEAREST); S.save('/home/claude/test/z.png')
