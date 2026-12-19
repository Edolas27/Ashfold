from px import *
import px, math
mat('brass','#c08a30',True); mat('iron','#7a7670',True); mat('dkiron','#4c4850',True); mat('copper','#b8683a',True)
mat('fireM','#ff9a28'); mat('skin','#f0c0a0'); mat('redskin','#c8382c'); mat('redskin2','#a82a24'); mat('horn','#d8c8a0'); mat('leather','#6a4428'); mat('cloth_br','#7a6040')
mat('gold','#e0b040',True); mat('teal','#28b0a0'); mat('blue','#2a5cc0'); mat('veil','#48b8d0'); mat('veil2','#2a88b0')
mat('icew','#e8f0fc'); mat('ice','#a8d8f8',True); mat('iceb','#6aa8e8',True); mat('paleskin','#a8c4f0')
mat('purple','#5a2aa0'); mat('beard','#e4e4ec'); mat('paper','#f0e4c0'); mat('bookc','#7a3a22'); mat('boot','#5a3a24')
mat('armor','#3e3a46',True); mat('armor2','#2c2a34',True); mat('cape','#8a1a24'); mat('wing','#8a2a2a'); mat('wingbone','#4a1a1c')
mat('scale','#34303c',True); mat('belly','#b02c24'); mat('bone','#e8dcb8'); mat('steel','#9a98a8',True); mat('rune','#3a3040',True)
mat('black','#2a2630'); mat('shade','#000000')
YE='#ffe070'; WH='#ffffff'; ORc='#ff7a20'
def glow(x,y,r,col,core=WH):
    return [E(x,y,r,r,col,flat=1,ol=0,raw=1,nocast=1),E(x-r*0.25,y-r*0.25,max(0.6,r*0.45),max(0.6,r*0.45),core,flat=1,ol=0,raw=1,nocast=1)]
def spikes(cx,cy,r,n,L,m,w=2.2,ph=0):
    o=[]
    for k in range(n):
        a=ph+k*2*math.pi/n; ca,sa=math.cos(a),math.sin(a)
        o.append(P([(cx+ca*r-sa*w,cy+sa*r+ca*w),(cx+ca*(r+L),cy+sa*(r+L)),(cx+ca*r+sa*w,cy+sa*r-ca*w)],m,flat=1,lv=3 if (ca*-0.6+sa*-0.8)>0 else 2))
    return o
def batwing(sx,sy,span,drop,m,bone,up=0,side=-1):
    # sx,sy Schulteransatz; side -1 links
    f=lambda x,y:(sx+side*x,sy+y)
    if not up: tip=[(4,-14),(span*0.55,-22),(span,-14),(span*0.92,drop*0.55),(span*0.7,drop*0.35),(span*0.62,drop*0.8),(span*0.4,drop*0.45),(span*0.28,drop*0.9),(span*0.1,drop*0.5),(0,6)]
    else: tip=[(4,-6),(span*0.5,-4),(span,6),(span*0.95,drop*0.9),(span*0.74,drop*0.6),(span*0.64,drop*1.05),(span*0.42,drop*0.7),(span*0.3,drop*1.1),(span*0.1,drop*0.6),(0,6)]
    pts=[f(*p) for p in tip]; j=pts[1]
    o=[P(pts,m,vg=0.3,R=6)]
    o.append(C(*f(0,0),*j,2.0,1.6,bone))
    for q in (2,3,5,7): o.append(C(*j,*pts[q],1.2,0.6,bone))
    o.append(P([j,(j[0]+side*-1,j[1]-6),(j[0]+side*2.5,j[1]-1)],'horn',flat=1,lv=3))
    return o
def face_eyes(cx,cy,dx,col,stun,w=1.6):
    if stun: return [L(cx-dx-1,cy-1,cx-dx+1,cy+1,'#201018',0.45),L(cx-dx-1,cy+1,cx-dx+1,cy-1,'#201018',0.45),L(cx+dx-1,cy-1,cx+dx+1,cy+1,'#201018',0.45),L(cx+dx-1,cy+1,cx+dx+1,cy-1,'#201018',0.45)]
    return [E(cx-dx,cy,w,w*0.9,col,flat=1,ol=0,raw=1),E(cx+dx,cy,w,w*0.9,col,flat=1,ol=0,raw=1)]
def show(imgs,fn,S=4,bg=(46,40,56)):
    W=sum(i.shape[1] for i in imgs)*S+10*(len(imgs)+1); H=max(i.shape[0] for i in imgs)*S+20
    sh=Image.new('RGB',(W,H),bg); x=10
    for o in imgs:
        im=Image.fromarray(o,'RGBA'); im=im.resize((im.width*S,im.height*S),Image.NEAREST); sh.paste(im,(x,10),im); x+=im.width+10
    sh.save(fn)
