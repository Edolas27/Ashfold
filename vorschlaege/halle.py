import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
W,H=320,128; u=112.0/H; CX=160
X=lambda p:56+(p-W/2)*u
Y=lambda p:p*u
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,r*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
def mir(f,ds): return sum([f(CX-d,-1,d)+f(CX+d,1,d) for d in ds],[])

ST='#4a4652'; ST2='#3a3640'; LT='#6a6672'; DK='#0e0c14'; GOLD='#b8903a'
def nische(x):
    w=19
    pts=lambda e:[(x-w-e,104)]+[(x-w-e,52)]+[(x+(w+e)*math.cos(math.radians(a)),52-(w+e)*1.25*math.sin(math.radians(a))*(1 if abs(a-90)>20 else 1.08)) for a in range(180,-1,-15)]+[(x+w+e,52),(x+w+e,104)]
    return [Pp(pts(5),LT,'stone'),Pp(pts(0),DK,flat=1),Pp([(x-5,18),(x+5,18),(x+3.4,27),(x-3.4,27)],'#8a8692','plate'),Ee(x,22,2.2,2.2,'#1a1620',flat=1),
            R(x-17,104,x+17,118,LT,'stone'),R(x-19,101,x+19,105,'#8a8692','stone'),R(x-19,116,x+19,120,'#8a8692','stone'),R(x-10,108,x+10,113,GOLD,'plate'),R(x-8,110,x+8,111,'#5a4410',flat=1)]
o=[R(0,0,W,H,ST,'stone'),R(0,0,W,8,ST2,'stone'),R(0,120,W,H,ST2,'stone'),R(0,12,W,14,ST2,flat=1)]
o+=mir(lambda x,s,d:[R(x-5,8,x+5,13,'#2a2630',flat=1)],range(14,160,20))
o+=mir(lambda x,s,d:[Cc(x,14,x,118,5.5,'#5a5660','stone'),Ee(x,16,8.5,4,LT,'stone'),Ee(x,118,8.5,4,LT,'stone'),Pp([(x-5,24),(x+5,24),(x+5,52),(x+2,46),(x,54),(x-2,47),(x-5,53)],'#5a1a20','cloth'),Gg(x,32,1.6,(200,150,60))],[28,84,140])
for d in (-112,-56,0,56,112): o+=nische(CX+d)
o+=mir(lambda x,s,d:[Cc(x,118,x+s*5,106,0.7,'#1a1620',flat=1),Cc(x+s*5,106,x+s*2,96,0.7,'#1a1620',flat=1)],[42,98])+mir(lambda x,s,d:[Ee(x,124,10,4,'#2e2a34','stone'),Ee(x+s*9,125,5,2.4,ST,'stone')],[70,152])
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/halle.png')
json.dump({'halle':base64.b64encode(open('items/halle.png','rb').read()).decode()},open('items/halle.json','w')); im.resize((W*3,H*3),Image.NEAREST).convert('RGB').save('/tmp/halle.png'); print(im.size)
