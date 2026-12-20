import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
W,H=200,40; u=112.0/H; CX=160
X=lambda p:56+(p-W/2)*u
Y=lambda p:p*u
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,r*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
def mir(f,ds): return sum([f(CX-d,-1,d)+f(CX+d,1,d) for d in ds],[])

GOLD='#d8b048'; CX=100
def bed(): return [R(26,12,174,28,'#0c0810',flat=1),R(28,14,172,26,'#1a0c10',flat=1)]
def raute(x,y,r,col,tex='plate'): return [Pp([(x-r,y),(x,y-r),(x+r,y),(x,y+r)],col,tex)]
M=[R(20,9,180,31,'#5a5660','plate'),R(20,9,180,12,'#8a8692','plate'),R(20,28,180,31,'#2a2630','plate')]+mir(lambda x,s,d:[Gg(x,10.5,1,(210,210,220)),Gg(x,29.5,1,(210,210,220))],range(12,76,14))+mir(lambda x,s,d:raute(x,20,13,'#3a3640')+raute(x,20,9.5,GOLD)+raute(x,20,6,'#1a161c')+[Pp([(x+s*10,20),(x+s*19,14),(x+s*16,20),(x+s*19,26)],'#3a3640','plate')],[84])+[Pp([(CX-8,5),(CX+8,5),(CX+5,12),(CX-5,12)],'#8a8692','plate'),Ee(CX,8.5,2.4,2.4,'#1a161c',flat=1)]+bed()
BONE='#e8e0d0'; ASH='#3a2e3a'
V=[R(20,9,180,31,ASH,'stone'),R(20,9,180,12,'#5a4a5a','stone'),R(20,28,180,31,'#1e161e','stone')]+mir(lambda x,s,d:[Pp([(x-3,31),(x+3,31),(x+s*1.5,37+(d%3))],BONE,'bone')],range(14,78,12))+mir(lambda x,s,d:[C(X(x),Y(20),X(x+s*18),Y(8),3.4*u,1*u,BONE,'bone'),C(X(x),Y(20),X(x+s*20),Y(20),3.4*u,1*u,BONE,'bone'),C(X(x),Y(20),X(x+s*18),Y(32),3.4*u,1*u,BONE,'bone'),Ee(x,20,7,7,'#2a1e2a','stone'),Gg(x,20,2.4,(200,48,46))],[86])+mir(lambda x,s,d:[Pp([(x-4,9),(x+4,9),(x+s*3,2)],'#1e161e','feather')],[30,48,66])+\
  [Ee(CX,9,8,8.5,BONE,'bone'),Pp([(CX-6,12),(CX+6,12),(CX+3.6,19),(CX-3.6,19)],BONE,'bone'),Ee(CX-3,8,2,2.4,'#1a1014',flat=1),Ee(CX+3,8,2,2.4,'#1a1014',flat=1),Gg(CX-3,8,0.9,(220,60,50)),Gg(CX+3,8,0.9,(220,60,50)),Pp([(CX-6,2),(CX-9,-5),(CX-3,1)],BONE,'bone'),Pp([(CX+6,2),(CX+9,-5),(CX+3,1)],BONE,'bone')]+bed()
out={}; S=Image.new('RGB',(W*4+8,2*(H*4+8)),(70,70,80))
for n,(k,pr) in enumerate((('mini',M),('varek',V))):
    eng.setres(H,W/float(H),0); a,gl=render(pr,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/bar_%s.png'%k); out[k]=base64.b64encode(open('items/bar_%s.png'%k,'rb').read()).decode(); b=im.resize((W*4,H*4),Image.NEAREST); S.paste(b,(4,n*(H*4+8)+4),b)
json.dump(out,open('items/minibar.json','w')); S.save('/tmp/mb.png'); print('ok')
