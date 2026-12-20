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
RV=(200,200,210); IR='#3a3640'; PIPE='#6a5a48'
def bw(y): return 50+(y-44)*12/84.0   # halbe Breite des Ofenleibs auf Höhe y
o=[R(0,0,W,H,'#3a3238','stone'),R(0,0,W,7,'#2a2428','stone'),R(0,118,W,H,'#2e282c','stone')]
o+=mir(lambda x,s,d:[R(x-5,7,x+5,12,'#2a2428',flat=1)],range(20,160,22))
# Stützpfeiler aus Quadern, Holzbühne davor, Blasebalg-Gestell (der Balg selbst bewegt sich im Spiel)
o+=mir(lambda x,s,d:[R(x-22,26,x+22,H,'#5a5660','stone'),R(x-25,22,x+25,29,'#6a6670','stone'),R(x-25,112,x+25,H,'#4a4650','stone'),R(x-14,40,x+14,58,'#14101a',flat=1),R(x-16,38,x+16,41,'#6a6670','stone'),R(x-16,58,x+16,61,'#6a6670','stone')]+[Cc(x+k*7,41,x+k*7,58,0.9,IR,flat=1) for k in (-1,0,1)],[126])
o+=mir(lambda x,s,d:[Cc(x-s*10,96,x+s*26,96,4,PIPE,'plate'),Ee(x-s*10,96,5.4,5.4,'#8a7a60','plate'),Ee(x+s*26,96,5.4,5.4,'#8a7a60','plate'),R(x-14,104,x+14,108,'#5a3a1a','wood'),Cc(x-12,108,x-12,H,1.8,'#5a3a1a','wood'),Cc(x+12,108,x+12,H,1.8,'#5a3a1a','wood')],[88])
# Ofenleib, Schacht, Gicht
o+=[Pp([(CX-bw(128),128),(CX-50,44),(CX+50,44),(CX+bw(128),128)],'#6a6670','stone'),Pp([(CX-50,44),(CX+50,44),(CX+38,12),(CX-38,12)],'#55515c','stone'),Ee(CX,12,40,7,IR,'plate'),Ee(CX,11,31,4.4,'#0a0810',flat=1)]
# Eisenbänder mit Nieten, hinter Bullaugen und Maul
for y,h in ((44,7),(84,6)):
    o+=[Pp([(CX-bw(y)-3,y),(CX+bw(y)+3,y),(CX+bw(y+h)+3,y+h),(CX-bw(y+h)-3,y+h)],IR,'plate')]+mir(lambda x,s,d:[Gg(x,y+h/2.0,1.3,RV)],range(8,int(bw(y)),12))
o+=[R(CX-44,24,CX+44,29,IR,'plate')]+mir(lambda x,s,d:[Gg(x,26.5,1.2,RV)],range(8,44,12))
# Bullaugen (Windformen), Kette mit Erzkübel, Wappen
o+=mir(lambda x,s,d:[Ee(x,68,7.5,7.5,IR,'plate'),Ee(x,68,5,5,'#0a0810',flat=1)]+[Gg(x+math.cos(k*1.571+0.785)*6.4,68+math.sin(k*1.571+0.785)*6.4,0.9,RV) for k in range(4)],[34])
o+=mir(lambda x,s,d:[Cc(x,7,x,30,0.8,'#1a161c',flat=1),Pp([(x-7,30),(x+7,30),(x+5,42),(x-5,42)],IR,'plate'),Ee(x,30,7,2.6,'#4a3e46','stone'),Ee(x-2,29,3,2,'#5a4a50','stone')],[66])
o+=[Pp([(CX-9,56),(CX+9,56),(CX+9,70),(CX,78),(CX-9,70)],'#8a7a60','plate'),Cc(CX,60,CX,71,1.2,'#3a2a1a',flat=1),R(CX-4.5,59,CX+4.5,63.5,'#3a3640',flat=1)]
# Ofenmaul: Rundbogen mit Eisenzarge, Rost davor, Abstichrinne
arc=lambda r:[(CX-r,128)]+[(CX+r*math.cos(math.radians(a)),104-r*math.sin(math.radians(a))) for a in range(180,-1,-15)]+[(CX+r,128)]
o+=[Pp(arc(27),IR,'plate'),Pp(arc(20),'#0a0810',flat=1)]+[Gg(CX+23.5*math.cos(math.radians(a)),104-23.5*math.sin(math.radians(a)),1.3,RV) for a in range(15,180,25)]+mir(lambda x,s,d:[Gg(x,y,1.3,RV) for y in (110,120)],[23.5])
o+=[Cc(CX+k*6,108,CX+k*6,128,0.9,'#2a2630',flat=1) for k in (-2,-1,0,1,2)]+[Ee(CX,125,15,3.4,'#4a464e','stone')]
out,gl=None,None
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/ofen_gross.png')
json.dump({'ofen':base64.b64encode(open('items/ofen_gross.png','rb').read()).decode()},open('items/ofen.json','w')); im.resize((W*3,H*3),Image.NEAREST).convert('RGB').save('/tmp/ofen.png'); print(im.size)
