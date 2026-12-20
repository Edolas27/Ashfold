import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
W,H=512,128; u=112.0/H; CX=256
X=lambda p:56+(p-W/2)*u
Y=lambda p:p*u
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,r*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
def mir(f,ds): return sum([f(CX-d,-1,d)+f(CX+d,1,d) for d in ds],[])

WD='#8a5a30'; WD2='#5a3a1a'; WD3='#a8703a'; BARK='#4a3424'; LEAF='#2e5a2e'; LEAF2='#3a6a3a'
def wald(x0,x1):
    o=[R(x0,0,x1,70,'#1e3a22','fur')]
    n=int((x1-x0)/26)
    for k in range(n+1):
        x=x0+8+k*(x1-x0-16)/float(max(1,n)); h=(k*37)%14
        o+=[Cc(x,70,x,30+h,5,BARK,'wood'),Ee(x,24+h,17,15,LEAF,'fur'),Ee(x-7,14+h,12,10,LEAF2,'fur'),Ee(x+8,18+h,11,9,LEAF2,'fur')]
    return o
o=[]  # Edo 20.12. 15:15: kein eigener Wald mehr im Bild, den Hintergrund liefert die Karte
# links: riesiger gefällter Stamm auf Böcken, Stumpf, Äxte, Bretterstapel
o+=[Ee(40,116,26,9,'#6a4a2a','wood'),Ee(40,112,22,7,'#c8a878','wood'),Ee(40,112,14,4.4,'#b89868',flat=1),Ee(40,112,7,2.2,'#a88858',flat=1),Cc(52,104,62,90,1.4,WD2,'wood'),Pp([(58,86),(70,90),(64,96)],'#8a8692','plate')]
o+=[Ee(206,96,8,21,BARK,'wood'),R(70,75,206,117,BARK,'wood'),Ee(70,96,9,21,'#c8a878','wood'),Ee(70,96,6.4,15,'#b89868',flat=1),Ee(70,96,3.8,9,'#c8a878',flat=1),Ee(70,96,1.6,3.6,'#8a6a40',flat=1)]+[Cc(x,78,x+3,114,1,'#2e2018',flat=1) for x in (96,124,152,180)]+[Cc(120,80,112,62,5,BARK,'wood'),Ee(112,60,5,3,'#c8a878'),Cc(170,80,180,64,4,BARK,'wood'),Ee(180,62,4,2.6,'#c8a878'),Ee(140,76,9,4,LEAF2,'fur')]
o+=[Cc(x,110,x-8,126,3,WD2,'wood') for x in (96,176)]+[Cc(x,110,x+8,126,3,WD2,'wood') for x in (96,176)]+[R(86,108,106,112,WD,'wood'),R(166,108,186,112,WD,'wood')]
o+=[Cc(150,74,164,58,1.4,WD3,'wood'),Pp([(160,52),(172,58),(166,64),(158,60)],'#8a8692','plate')]
# rechts: Sägewerk-Schuppen mit Dach auf Pfosten, Sägegatter (das Blatt bewegt sich im Spiel), Stamm auf dem Wagen, Bretterstapel, Kamin
SX=400
o+=[R(SX-92,112,SX+96,128,'#6a5a48','stone'),R(SX-92,108,SX+96,113,'#8a7a60','stone')]
o+=[Cc(x,108,x,44,3.4,WD2,'wood') for x in (SX-84,SX-28,SX+28,SX+88)]+[R(SX-92,58,SX+96,64,WD,'wood')]
o+=[Pp([(SX-102,46),(SX-80,14),(SX+84,14),(SX+106,46)],'#7a3a2e','feather'),Pp([(SX-102,46),(SX+106,46),(SX+106,52),(SX-102,52)],WD2,'wood'),R(SX-80,12,SX+84,16,WD3,'wood')]+[Cc(SX-102+k*26,46,SX-80+k*20.5,14,0.7,'#5a2a22',flat=1) for k in range(1,8)]
o+=[R(SX+52,0,SX+68,20,'#6a6672','stone'),R(SX+49,-2,SX+71,3,'#8a8692','stone')]
# Sägegatter: Rahmen (ohne Blatt)
o+=[Cc(SX-12,108,SX-12,62,2.6,'#3a3640','plate'),Cc(SX+12,108,SX+12,62,2.6,'#3a3640','plate'),R(SX-16,62,SX+16,67,'#3a3640','plate'),Ee(SX,56,8,8,'#3a3640','plate'),Ee(SX,56,5.6,5.6,'#6a6672','plate'),Ee(SX,56,2,2,'#2a2630',flat=1)]
# Stamm auf dem Sägewagen, links schon zu Brettern
o+=[R(SX-80,100,SX+80,105,'#3a3640','plate')]+[Ee(x,106,5,5,'#3a3640','plate') for x in (SX-70,SX-40,SX+40,SX+70)]
o+=[R(SX+4,79,SX+76,101,BARK,'wood'),R(SX+2,79,SX+5,101,'#d8b888','wood'),Ee(SX+76,90,5,11,'#c8a878','wood'),Ee(SX+76,90,3.2,7,'#b89868',flat=1),Ee(SX+76,90,1.2,2.6,'#8a6a40',flat=1)]+[R(SX-76,82+k*5,SX-6,86+k*5,('#d8b888','#c8a878','#d8b888','#c8a878')[k],'wood') for k in range(4)]
# Bretterstapel ganz rechts und Sägemehl
o+=[R(470,96+k*5,508,100+k*5,('#d8b888','#c8a878')[k%2],'wood') for k in range(5)]+[R(476,92,502,96,'#d8b888','wood'),Ee(SX-20,112,16,4,'#e8d0a0','stone'),Ee(SX+26,113,12,3,'#e8d0a0','stone'),]
o+=[R(294,84,306,116,WD2,'wood'),R(290,80,310,86,WD,'wood'),Gg(300,98,2,(255,220,120))]
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/saege.png')
json.dump({'saege':base64.b64encode(open('items/saege.png','rb').read()).decode()},open('items/saege.json','w')); B=Image.new('RGB',(W*2,H*2),(90,130,70)); q=im.resize((W*2,H*2),Image.NEAREST); B.paste(q,(0,0),q); B.save('/tmp/saege.png'); print(im.size)
