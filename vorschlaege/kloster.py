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

ST='#8a94a8'; ST2='#727c92'; DK='#14182a'; ROOF='#8a3a30'; SN='#f4f8ff'; WOOD='#6a4428'; GOLD='#d8b048'
def roof(x0,x1,y0,y1,over=8):  # Pultdach mit Schneedecke und Eiszapfen
    o=[Pp([(x0-over,y1),(x0+6,y0),(x1-6,y0),(x1+over,y1)],ROOF,'feather'),Pp([(x0-over,y1-5),(x0+6,y0-3),(x1-6,y0-3),(x1+over,y1-5),(x1+over-3,y1-9),(x1-8,y0+2),(x0+8,y0+2),(x0-over+3,y1-9)],SN,'frost'),R(x0-over,y1,x1+over,y1+3,'#5a2a24','wood')]
    n=int((x1-x0+2*over)//9)
    for k in range(n+1):
        x=x0-over+3+k*(x1-x0+2*over-6)/float(n); h=4+((k*7)%3)*2+(2 if k in(0,n) else 0)
        o.append(Pp([(x-1.6,y1+3),(x+1.6,y1+3),(x,y1+3+h)],'#e0f4ff','frost'))
    return o
def fenster(x,y,w=6,h=16): return [Pp([(x-w-2,y+h+2),(x-w-2,y-1),(x,y-w-5),(x+w+2,y-1),(x+w+2,y+h+2)],'#a8b0c4','stone'),Pp([(x-w,y+h),(x-w,y),(x,y-w-1),(x+w,y),(x+w,y+h)],'#ffc860',flat=1),R(x-0.6,y-w,x+0.6,y+h,'#6a4428',flat=1),R(x-w,y+6,x+w,y+7.2,'#6a4428',flat=1),R(x-w-3,y+h+2,x+w+3,y+h+5,SN,'frost')]
o=[R(0,0,W,H,'#56607a','stone'),R(0,0,W,6,SN,'frost'),R(0,118,W,H,'#4a546c','stone')]
o+=mir(lambda x,s,d:[Ee(x,8,22,6,SN,'frost')],[40,110,150])
# Seitenflügel
o+=mir(lambda x,s,d:[R(x-44,66,x+44,H,ST2,'stone'),R(x-44,112,x+44,H,'#626c82','stone'),R(x-44,84,x+44,86,'#626c82',flat=1)]+fenster(x-22,90)+fenster(x+2,90)+fenster(x+26,90)+roof(x-44,x+44,48,66,5)+[R(x+s*30-5,34,x+s*30+5,50,ST,'stone'),R(x+s*30-7,31,x+s*30+7,35,SN,'frost')],[108])
# Torhaus in der Mitte
o+=[R(CX-56,50,CX+56,H,ST,'stone'),R(CX-56,112,CX+56,H,ST2,'stone'),R(CX-56,72,CX+56,75,ST2,flat=1)]
o+=mir(lambda x,s,d:[Cc(x,58,x,116,5,'#a8b0c4','stone'),Ee(x,58,8,3.6,'#c0c8d8','stone'),Ee(x,116,8,3.6,'#c0c8d8','stone')],[30,50])
o+=mir(lambda x,s,d:[Cc(x,76,x,84,0.7,DK,flat=1),Pp([(x-3.4,84),(x+3.4,84),(x+2.6,93),(x-2.6,93)],'#3a2c1c','plate'),R(x-2,85.5,x+2,91.5,'#ffc860',flat=1),Pp([(x-4.4,84),(x,80.5),(x+4.4,84)],'#3a2c1c','plate')],[40])
arc=lambda r,ys:[(CX-r,128)]+[(CX+r*math.cos(math.radians(a)),ys-r*math.sin(math.radians(a))) for a in range(180,-1,-15)]+[(CX+r,128)]
o+=[Pp(arc(24,100),'#c0c8d8','stone'),Pp(arc(18,100),WOOD,'wood'),R(CX-0.7,82,CX+0.7,128,'#2a1c10',flat=1)]+mir(lambda x,s,d:[R(x-7,104,x+7,106,'#3a3640',flat=1),R(x-7,118,x+7,120,'#3a3640',flat=1)],[9])+mir(lambda x,s,d:[Ee(x,111,2.6,2.6,GOLD,'plate'),Ee(x,111,1.3,1.3,WOOD,flat=1)],[5])
o+=[Ee(CX,64,9.5,9.5,'#c0c8d8','stone'),Ee(CX,64,7,7,'#ffc860',flat=1)]+[Cc(CX,64,CX+7*math.cos(k*0.785),64+7*math.sin(k*0.785),0.55,'#6a4428',flat=1) for k in range(8)]+[Ee(CX,64,2,2,GOLD)]
o+=roof(CX-56,CX+56,30,50,7)
# Glockenturm (die Glocke selbst schwingt im Spiel)
o+=[R(CX-20,4,CX+20,34,ST,'stone'),Pp([(CX-12,34),(CX-12,16),(CX,7),(CX+12,16),(CX+12,34)],DK,flat=1),R(CX-22,22,CX-12,24,ST2,flat=1),R(CX+12,22,CX+22,24,ST2,flat=1),Pp([(CX-27,6),(CX,-8),(CX+27,6),(CX+27,9),(CX-27,9)],ROOF,'feather'),Pp([(CX-27,4),(CX,-10),(CX+27,4),(CX+22,3),(CX,-5),(CX-22,3)],SN,'frost'),R(CX-12,12,CX+12,13.4,WOOD,flat=1)]
o+=mir(lambda x,s,d:[Pp([(x-1.5,9),(x+1.5,9),(x,14+d%3)],'#e0f4ff','frost')],[24,17])
# Stufen und Schneewehen
o+=[Pp([(CX-30,122),(CX+30,122),(CX+34,128),(CX-34,128)],'#c0c8d8','stone')]+mir(lambda x,s,d:[Ee(x,128,24,7,SN,'frost')],[70,150])
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/kloster.png')
eng.setres(30,32/30.0,0); L=[C(40,30,40,44,1,1,'#3a2c1c'),P([(26,44),(54,44),(58,50),(22,50)],GOLD,'plate'),P([(26,50),(54,50),(52,84),(28,84)],'#bfe8ff','frost'),P([(22,84),(58,84),(54,92),(26,92)],GOLD,'plate'),E(40,68,8,11,'#fff4c0',flat=1),G(40,68,7,(255,240,170)),C(27,50,27,84,1,1,GOLD),C(53,50,53,84,1,1,GOLD),E(40,28,5,5,GOLD)]
a2,g2=render(L,shadow=(56,300,1,1)); a2=a2.astype(float); a2[...,:3]=np.clip(a2[...,:3]+g2*0.45*(a2[...,3:4]>0),0,255); i2=Image.fromarray(a2.astype(np.uint8),'RGBA'); i2.save('items/taulicht.png')
json.dump({'kloster':base64.b64encode(open('items/kloster.png','rb').read()).decode(),'tau':base64.b64encode(open('items/taulicht.png','rb').read()).decode()},open('items/kloster.json','w'))
S=im.resize((W*3,H*3),Image.NEAREST).convert('RGB'); b=i2.resize((96,90),Image.NEAREST); S.paste(b,(4,4),b); S.save('/tmp/kloster.png'); print(im.size)
