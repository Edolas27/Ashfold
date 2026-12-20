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

WOOD='#7a4e28'; WD2='#5a3a1a'; GOLD='#d8b048'; BR='#b8862e'; RED='#c8502e'; CRM='#f0e0b8'; BLU='#2e5a9a'; DK='#1a1420'
o=[]
# Boden: Teppiche und Schatten unter dem Lager
o+=[Ee(CX,124,62,6,'#3a2a3a',flat=1),R(CX-26,114,CX+26,128,'#8a2e3a','cloth'),R(CX-22,117,CX+22,125,'#d8b048','cloth'),R(CX-18,119,CX+18,123,'#8a2e3a','cloth')]
# Sternrohr-Wagen links: Karren, Gestell, grosses Messingrohr mit drei Linsenringen (die Linsen leuchten im Spiel)
WX=52
o+=[R(WX-40,98,WX+40,108,WOOD,'wood'),R(WX-42,95,WX+42,99,WD2,'wood'),Cc(WX+40,103,WX+56,110,1.8,WD2,'wood')]
o+=[Cc(WX-22,98,WX-10,70,2.4,WD2,'wood'),Cc(WX+2,98,WX-10,70,2.4,WD2,'wood'),Cc(WX+10,98,WX+20,56,2.4,WD2,'wood'),Cc(WX+30,98,WX+20,56,2.4,WD2,'wood')]
o+=[Cc(WX-34,84,WX+38,40,9,BR,'plate'),Cc(WX-38,86,WX-30,81,10.5,GOLD,'plate'),Cc(WX+36,41,WX+42,37,11,GOLD,'plate'),Ee(WX+43,36,8,10,DK,flat=1)]
o+=[Ee(WX-34+k*24,84-k*14.7,4.4,11.5,GOLD,'plate') for k in (1,2)]+[Ee(WX-34+k*24,84-k*14.7,2.6,9,DK,flat=1) for k in (1,2)]
o+=[Ee(x,112,11,11,WD2,'wood') for x in (WX-26,WX+26)]+[Ee(x,112,8,8,'#3a2416',flat=1) for x in (WX-26,WX+26)]+sum([[Cc(x,112,x+8*math.cos(k*0.785),112+8*math.sin(k*0.785),0.9,WOOD,flat=1) for k in range(8)]+[Ee(x,112,2.4,2.4,GOLD)] for x in (WX-26,WX+26)],[])
# grosses Zelt in der Mitte: gestreifte Wand, Kegeldach mit Bogenkante, Eingang mit warmem Licht
o+=[Pp([(CX-52,118),(CX-48,62),(CX+48,62),(CX+52,118)],CRM,'cloth')]+[Pp([(CX-52+k*13+ (0),118),(CX-48+k*12,62),(CX-48+k*12+6,62),(CX-52+k*13+6.5,118)],RED,'cloth') for k in range(0,8)]
o+=[Pp([(CX-60,64),(CX-22,26),(CX,8),(CX+22,26),(CX+60,64)],RED,'cloth'),Pp([(CX-22,26),(CX,8),(CX+22,26),(CX+30,64),(CX-30,64)],'#d8603a','cloth'),Pp([(CX-8,20),(CX,8),(CX+8,20),(CX+10,64),(CX-10,64)],CRM,'cloth')]
o+=[Ee(CX-60+k*12+6,66,6.4,5,(RED if k%2 else CRM),'cloth') for k in range(10)]+[R(CX-60,62,CX+60,65,GOLD,'plate')]
o+=[Pp([(CX-14,118),(CX-14,86),(CX,74),(CX+14,86),(CX+14,118)],DK,flat=1),Pp([(CX-14,118),(CX-14,86),(CX-2,76),(CX-7,100),(CX-11,118)],'#8a2e3a','cloth'),Pp([(CX+14,118),(CX+14,86),(CX+2,76),(CX+7,100),(CX+11,118)],'#8a2e3a','cloth'),Gg(CX,104,7,(255,200,110)),Cc(CX,2,CX,10,1.2,GOLD),Ee(CX,2,2.6,2.6,GOLD)]
o+=mir(lambda x,s,d:[Cc(x,118,x,84,1.4,WD2,'wood'),Pp([(x-4,84),(x+4,84),(x+3,94),(x-3,94)],'#3a2c1c','plate'),R(x-2,86,x+2,92,'#ffc860',flat=1),Pp([(x-5,84),(x,79),(x+5,84)],'#3a2c1c','plate')],[70])
# Vorratswagen rechts mit Sonnensegel, Kisten und Krügen
VX=268
o+=[R(VX-34,98,VX+34,108,WOOD,'wood'),R(VX-36,95,VX+36,99,WD2,'wood'),Cc(VX-30,96,VX-30,60,1.6,WD2,'wood'),Cc(VX+30,96,VX+30,60,1.6,WD2,'wood'),Pp([(VX-38,62),(VX+38,62),(VX+34,52),(VX-34,52)],BLU,'cloth'),Pp([(VX-38,62),(VX+38,62),(VX+38,66),(VX-38,66)],CRM,'cloth')]
o+=[R(VX-26,78,VX-8,96,'#9a6a3a','wood'),R(VX-26,86,VX-8,88,WD2,flat=1),R(VX-4,70,VX+12,96,'#8a5a30','wood'),R(VX-4,82,VX+12,84,WD2,flat=1),Ee(VX+22,88,7,9,'#b8642a','stone'),Ee(VX+22,79,4,2,'#8a4a1a'),Ee(VX-16,74,6,5,CRM,'cloth')]
o+=[Ee(x,112,11,11,WD2,'wood') for x in (VX-22,VX+22)]+[Ee(x,112,8,8,'#3a2416',flat=1) for x in (VX-22,VX+22)]+sum([[Cc(x,112,x+8*math.cos(k*0.785),112+8*math.sin(k*0.785),0.9,WOOD,flat=1) for k in range(8)]+[Ee(x,112,2.4,2.4,GOLD)] for x in (VX-22,VX+22)],[])
# zwei Dünenböcke (Lasttiere) vorne rechts und links aussen
def bock(x,f=1,c='#c8a878'):
    d='#a88858'
    return [Cc(x-9*f,112,x-9*f,126,2.2,d),Cc(x+9*f,112,x+9*f,126,2.2,d),Cc(x-5*f,112,x-5*f,126,2.2,c),Cc(x+13*f,112,x+13*f,126,2.2,c),Ee(x+2*f,106,16,9,c,'fur'),Ee(x-3*f,98,6,6,c,'fur'),Ee(x+8*f,98,6,6,c,'fur'),Pp([(x-8*f,99),(x+12*f,99),(x+14*f,110),(x-10*f,110)],'#8a2e3a','cloth'),R(x-8*f if f>0 else x-12,103,x+12*f if f>0 else x+8,105,GOLD,flat=1),
            Cc(x+15*f,104,x+22*f,90,3.4,c,'fur'),Ee(x+24*f,88,5.4,4,c,'fur'),Ee(x+28*f,89,2.4,2,d),Ee(x+25*f,87,0.9,0.9,DK,flat=1),Pp([(x+21*f,85),(x+20*f,79),(x+23*f,84)],d),Cc(x-14*f,104,x-18*f,112,1,d)]
o+=bock(212,1)+bock(14,1,'#b89868')
eng.setres(H,W/float(H),0); a,gl=render(o,shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/karawane.png')
out={'kara':base64.b64encode(open('items/karawane.png','rb').read()).decode()}
SAND='#d8c8a0'; SD='#b8a478'
def wurm(f):
    y=6 if f else 0; m=10 if f else 6
    return [E(56,100,26,7,'#8a7a5a',flat=1),C(56,100,56,52+y,15,13,SAND,'scale'),E(56,48+y,15,13,SAND,'scale'),E(56,44+y,10,m,'#3a1420',flat=1),E(56,45+y,5,m*0.5,'#8a2e3a',flat=1)]+[P([(56+12*math.cos(k*1.047)-2,44+y+(m+1)*math.sin(k*1.047)),(56+12*math.cos(k*1.047)+2,44+y+(m+1)*math.sin(k*1.047)),(56+5*math.cos(k*1.047),44+y+m*0.4*math.sin(k*1.047))],'#f4f0e0','bone') for k in range(6)]+[C(42,60+y+k*12,70,60+y+k*12,1.2,1.2,SD,flat=1) for k in range(3)]+[E(46,34+y,3,3,'#bfe8ff','frost'),E(66,34+y,3,3,'#bfe8ff','frost'),G(46,34+y,1.4,(255,255,255)),G(66,34+y,1.4,(255,255,255)),E(34,98,8,5,SAND,'stone'),E(78,99,9,5,SD,'stone')]
linse=[E(40,62,25,25,GOLD,'plate'),E(40,62,20,20,'#bfe8ff','frost'),E(40,62,14,14,'#e0f6ff',flat=1),E(33,54,5,7,'#ffffff',flat=1),G(46,68,4,(190,230,255)),G(40,62,2,(255,255,255))]+[G(40+22.5*math.cos(k*0.785),62+22.5*math.sin(k*0.785),1.4,(255,240,170)) for k in range(8)]
S=im.resize((W*3,H*3),Image.NEAREST); T=Image.new('RGB',(W*3,H*3+130),(200,186,170)); T.paste(S,(0,0),S)
for i,(k,hh,pr) in enumerate([('w0',40,wurm(0)),('w1',40,wurm(1)),('linse',30,linse)]):
    eng.setres(hh,32.0/hh,0); a,gl=render(pr,shadow=(56,300,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); q=Image.fromarray(a.astype(np.uint8),'RGBA'); q.save('items/r5f_%s.png'%k); out[k]=base64.b64encode(open('items/r5f_%s.png'%k,'rb').read()).decode(); b=q.resize((q.width*3,q.height*3),Image.NEAREST); T.paste(b,(10+i*120,H*3+5),b)
json.dump(out,open('items/karawane.json','w')); T.save('/tmp/kara.png'); print(im.size)
