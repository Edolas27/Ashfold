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

WD='#7a4e28'; WD2='#4a2e18'; REED='#6a7a3a'; RD2='#8a9a4a'; THATCH='#b8a058'; TH2='#8a7838'; WAT='#2a4a48'
o=[]  # Edo 20.12. 15:15: kein eigener Hintergrund mehr, Wasser und Ufer liefert die Karte
o+=[Cc(6+k*9.6,96,6+k*9.6+((k*7)%5-2),40+((k*13)%22),1.2,(REED if k%2 else RD2),flat=1) for k in range(33)]+[Ee(6+k*9.6+((k*7)%5-2),38+((k*13)%22),1.8,4.4,'#5a3a1a') for k in range(0,33,2)]
# Pfähle, Plattform, Langhaus
o+=[Cc(x,126,x,84,3,WD2,'wood') for x in range(64,260,24)]+[R(54,82,266,90,WD,'wood'),R(54,88,266,91,WD2,'wood')]
o+=[R(66,50,254,84,'#9a6a3a','wood')]+[Cc(x,50,x,84,1,WD2,flat=1) for x in range(78,254,12)]+[R(66,66,254,68,WD2,flat=1)]
o+=[Pp([(52,52),(84,14),(236,14),(268,52)],THATCH,'feather'),Pp([(52,52),(268,52),(268,57),(52,57)],TH2,'feather'),R(84,11,236,16,WD2,'wood')]+[Cc(52+k*18,52,84+k*12.7,14,0.7,TH2,flat=1) for k in range(1,12)]+[Cc(84,16,74,4,1.4,WD2,'wood'),Cc(84,16,94,4,1.4,WD2,'wood'),Cc(236,16,226,4,1.4,WD2,'wood'),Cc(236,16,246,4,1.4,WD2,'wood')]
o+=[Pp([(148,84),(148,62),(160,54),(172,62),(172,84)],'#1a1410',flat=1),Pp([(148,84),(148,62),(156,57),(153,72),(151,84)],'#2e6a6a','cloth'),Gg(160,76,5,(255,200,110))]
o+=mir(lambda x,s,d:[R(x-8,60,x+8,74,'#ffd070',flat=1),R(x-0.6,60,x+0.6,74,WD2,flat=1),R(x-8,66.4,x+8,67.6,WD2,flat=1),R(x-10,58,x+10,60,WD2,'wood'),R(x-10,74,x+10,76,WD2,'wood'),Gg(x,67,3,(255,230,150))],[40,72])
o+=mir(lambda x,s,d:[Cc(x,84,x,66,1.2,WD2,'wood'),Pp([(x-3,66),(x+3,66),(x+2.4,74),(x-2.4,74)],'#3a2c1c','plate'),R(x-1.6,67.5,x+1.6,72.5,'#ffc860',flat=1)],[20])
# Steg nach vorn und Querstege
o+=[R(146,90,174,128,WD,'wood')]+[R(146,92+k*6,174,93+k*6,WD2,flat=1) for k in range(6)]+[Cc(x,128,x,96,2,WD2,'wood') for x in (146,174)]
# Schleuse links: Mauer mit Tor (das Rad dreht im Spiel), rechts Netzgestell und Fässer
o+=[R(4,70,44,128,'#6a6672','stone'),R(2,66,46,72,'#8a8692','stone'),R(14,84,34,128,'#2a3a3a',flat=1),R(14,84,34,104,'#5a3a1a','wood'),R(14,92,34,94,'#3a3640',flat=1),Ee(24,58,4,4,'#3a3640','plate')]
o+=[Cc(280,96,280,52,2.2,WD2,'wood'),Cc(314,96,314,52,2.2,WD2,'wood'),Cc(278,54,316,54,1.8,WD2,'wood'),Ee(288,104,7,9,'#8a5a30','wood'),Ee(288,96,6,2.4,'#5a3a1a'),R(281,102,295,103.4,'#3a3640',flat=1),Ee(304,106,6,8,'#9a6a3a','wood'),Ee(304,99,5,2,'#5a3a1a')]
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/hafen.png')
json.dump({'hafen':base64.b64encode(open('items/hafen.png','rb').read()).decode()},open('items/hafen.json','w')); im.resize((W*3,H*3),Image.NEAREST).convert('RGB').save('/tmp/hafen.png'); print(im.size)
