import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
u=112/80.0
X=lambda p:56+(p-256)*u
Y=lambda p:p*u
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0,r2=None): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,(r2 if r2 is not None else r)*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
GX=240
def gate(frame,glow,w=22,h=44,tex='stone'):
    return [Pp([(GX-w-8,64),(GX-w-8,64-h-4),(GX,64-h-22),(GX+w+8,64-h-4),(GX+w+8,64)],frame,tex),Pp([(GX-w,64),(GX-w,64-h),(GX,64-h-14),(GX+w,64-h),(GX+w,64)],'#0a0810',flat=1),Gg(GX,44,9,glow),
            Pp([(GX-w-14,64),(GX+w+14,64),(GX+w+20,72),(GX-w-20,72)],frame,tex),Pp([(GX-w-20,72),(GX+w+20,72),(GX+w+26,80),(GX-w-26,80)],frame,tex)]

# Jedes Tor hat seine eigene Form (Edo 01:03)
def mir(f,ds): return sum([f(GX-d,-1,d)+f(GX+d,1,d) for d in ds],[])
def bogen(kind,w,ys,e=0):
    w2=w+e; L=[]
    if kind=='round': L=[(GX+w2*math.cos(math.radians(a)),ys-w2*math.sin(math.radians(a))) for a in range(180,-1,-15)]
    elif kind=='lancet':
        R2=2*w; L=[(GX+w-(R2+e)*math.cos(math.radians(a)),ys-(R2+e)*math.sin(math.radians(a))) for a in range(0,61,10)]; L=L+[(2*GX-x,y) for x,y in L[-2::-1]]
    elif kind=='ogee': h=[(-1,0),(-0.97,-7),(-0.8,-14),(-0.5,-19),(-0.22,-23),(-0.08,-29),(0,-36)]; L=[(GX+a*w2,ys+b-e*(0.4+0.6*(b<-10))) for a,b in h]; L=L+[(2*GX-x,y) for x,y in L[-2::-1]]
    elif kind=='oct': L=[(GX-w2,ys),(GX-w2+10,ys-12-e),(GX+w2-10,ys-12-e),(GX+w2,ys)]
    elif kind=='trap': return [(GX-w2,64),(GX-w2*0.56,ys-e),(GX+w2*0.56,ys-e),(GX+w2,64)]
    elif kind=='rect': L=[(GX-w2,ys-e),(GX+w2,ys-e)]
    return [(GX-w2,64)]+L+[(GX+w2,64)]
def stufen(frame,tex,w=22): return [Pp([(GX-w-14,64),(GX+w+14,64),(GX+w+20,72),(GX-w-20,72)],frame,tex),Pp([(GX-w-20,72),(GX+w+20,72),(GX+w+26,80),(GX-w-26,80)],frame,tex)]
def oeff(kind,w,ys,frame,tex,glow,e=8): return [Pp(bogen(kind,w,ys,e),frame,tex),Pp(bogen(kind,w,ys),'#0a0810',flat=1),Gg(GX,44,9,glow)]
def tor(n):
    rad=math.radians
    if n==0: # Ruine: Rundbogen aus Keilsteinen
        return oeff('round',22,38,'#8a869c','stone',(255,120,50))+[Cc(GX+23*math.cos(rad(a)),38-23*math.sin(rad(a)),GX+29*math.cos(rad(a)),38-29*math.sin(rad(a)),0.6,'#5e5a70',flat=1) for a in (20,45,70,110,135,160)]+[Pp([(GX-6,5),(GX+6,5),(GX+4,17),(GX-4,17)],'#9a96ac','stone'),Gg(GX,11,2.4,(255,140,60))]+mir(lambda x,s,d:[R(x-5,38,x+5,42,'#9a96ac','stone')],[26])+stufen('#8a869c','stone')
    if n==1: # Mühle: Scheunentor mit Vordach
        return oeff('rect',22,26,'#8a5a30','wood',(90,220,230),7)+mir(lambda x,s,d:[Cc(x,42,x-9*s,27,1.8,'#5a3a1a','wood')],[41])+[R(GX-31,24,GX+31,29,'#6a4a2a','wood'),Pp([(GX-44,25),(GX,3),(GX+44,25),(GX+44,30),(GX,9),(GX-44,30)],'#7a3a2e','feather'),Ee(GX,18,3,3.6,'#3a2a1a',flat=1),Gg(GX,18,2.2,(255,220,120))]+mir(lambda x,s,d:[Gg(x,y,1,(60,40,30)) for y in (36,50)],[25])+stufen('#8a5a30','wood')
    if n==3: # Schmiede: achteckiges Ofenmaul, genietete Zarge, halbes Zahnrad
        return [Ee(GX,14,19,15,'#5a5660','plate')]+[Pp([(GX+math.cos(rad(a-6))*17,14-math.sin(rad(a-6))*13),(GX+math.cos(rad(a-4))*24,14-math.sin(rad(a-4))*19),(GX+math.cos(rad(a+4))*24,14-math.sin(rad(a+4))*19),(GX+math.cos(rad(a+6))*17,14-math.sin(rad(a+6))*13)],'#5a5660','plate') for a in (15,40,65,90,115,140,165)]+[Ee(GX,9,6,5,'#2a2630',flat=1),Gg(GX,9,2.6,(255,140,50))]+oeff('oct',24,36,'#5a5660','plate',(255,140,50))+mir(lambda x,s,d:[Gg(x,y,1.3,(200,200,210)) for y in (40,49,58)],[28])+mir(lambda x,s,d:[Gg(x,20,1.3,(200,200,210))],[8,18])+stufen('#5a5660','plate',24)
    if n==4: # Frostbau: hoher Spitzbogen aus Eis, Kristalle an den Seiten
        return mir(lambda x,s,d:[Pp([(x-6,64),(x+2*s,30),(x+7,64)],'#d8f4ff','frost'),Pp([(x+4*s,64),(x+10*s,44),(x+14*s,64)],'#b8e0f8','frost')],[36])+oeff('lancet',19,42,'#e0f6ff','frost',(170,240,255),7)+[Gg(GX,13,2.2,(255,255,255))]+stufen('#c8ecff','frost')
    if n==5: # Sternwarte: Kielbogen mit Goldrand und Stern
        return [Pp(bogen('ogee',22,46,11),GOLD,'plate')]+oeff('ogee',22,46,'#ece4f4',None,(255,226,120),8)+[Pp([(GX,1),(GX+2,5),(GX+6,6),(GX+2,7),(GX,11),(GX-2,7),(GX-6,6),(GX-2,5)],'#fff0b0'),Gg(GX,6,1.6,(255,250,200))]+stufen('#ece4f4','stone')
    if n==6: # Aschethron: nach oben enges Trapez mit Dornen und Krone
        return mir(lambda x,s,d:[Pp([(GX+s*(30-k*3.4),60-k*12),(GX+s*(44-k*3.4),50-k*12),(GX+s*(27-k*3.4),49-k*12)],'#16121c','plate') for k in range(4)],[0])+oeff('trap',24,14,'#3a3642','plate',(255,70,50),8)+[R(GX-20,6,GX+20,11,'#44404c','plate'),Gg(GX,8.5,2.2,(255,70,50))]+stufen('#3a3642','plate',24)
def wall(col,tex,base,trim): return [R(0,0,512,64,col,tex),R(0,54,512,64,base,tex),R(0,0,512,7,trim,tex)]
GOLD='#d8b048'
F={}
# Regeln (Edo 01:00): alles spiegelgleich um das Tor (GX), Bänder/Zinnen/Nieten liegen HINTER Säulen und Rohren, keine geraden Linien über runden Teilen
def mir(f,ds): return sum([f(GX-d,-1,d)+f(GX+d,1,d) for d in ds],[])
def dent(col,y=7,h=4,step=16,w=8): return mir(lambda x,s,d:[R(x-w/2,y,x+w/2,y+h,col,flat=1)],range(44,280,step))
def crack(x,s,pts,col='#1a1620'): return [Cc(x+a*s,b,x+c*s,d,0.7,col,flat=1) for (a,b),(c,d) in zip(pts,pts[1:])]
def nische(x,col,fig,glow=None,y=22,w=9,h=26): return [Pp([(x-w-2,y+h+2),(x-w-2,y+3),(x,y-7),(x+w+2,y+3),(x+w+2,y+h+2)],col,'stone'),Pp([(x-w,y+h),(x-w,y+4),(x,y-4),(x+w,y+4),(x+w,y+h)],'#14101a',flat=1),Ee(x,y+h-9,w*0.55,9,fig,'stone'),Ee(x,y+6,w*0.42,4.5,fig,'stone')]+([Gg(x,y+6,1.6,glow)] if glow else [])
def keyst(col,gem): return [Pp([(GX-7,6),(GX+7,6),(GX+5,18),(GX-5,18)],col,'plate'),Gg(GX,12,2.6,gem)]
def fackel(x,y=30): return [Cc(x,y,x,y+12,1.6,'#5a3a1a','wood'),Ee(x,y-1,3.4,2.4,'#3a3640','plate')]
def saeule(x,col,cap,tex='stone',y0=8,y1=56,r=7): return [Cc(x,y0,x,y1,r,col,tex),Ee(x,y0+2,r+3,4.5,cap,tex),Ee(x,y1,r+3,4,cap,tex)]
# 0 Ruine
F[0]=wall('#77738a','stone','#5e5a70','#8a869c')+dent('#5e5a70')+[R(0,48,512,50,'#5e5a70',flat=1)]+mir(lambda x,s,d:[Pp([(x-12,0),(x+12,0),(x+6*s,14),(x-6*s,9)],'#1e1a26',flat=1)],[168])+mir(lambda x,s,d:crack(x,s,[(0,14),(5,26),(-1,38),(6,46)]),[178])+mir(lambda x,s,d:saeule(x,'#8a869c','#9a96ac'),[104,200])+\
  mir(lambda x,s,d:nische(x,'#8a869c','#9a96ac',y=20),[152])+mir(lambda x,s,d:fackel(x),[80])+mir(lambda x,s,d:[R(x-9,29,x+9,45,'#8a869c','stone'),R(x-7,31,x+7,43,'#1e1a26',flat=1),Gg(x,37,4,(255,140,60))],[52])+mir(lambda x,s,d:[Ee(x,57,13,6,'#3a6a3a','fur'),Ee(x+10*s,60,8,4,'#4a7a40','fur')],[226])+mir(lambda x,s,d:[Ee(x,61,8,3.4,'#6a6676','stone'),Ee(x+9*s,62,4,2,'#77738a','stone')],[64])+\
  [Cc(GX-26,10,GX-34,-6,4,'#5a5666','stone',r2=1.5),Cc(GX+26,10,GX+34,-6,4,'#5a5666','stone',r2=1.5)]+tor(0)
# 1 Mühle: Fachwerk oben, Steinsockel unten; das Rad sitzt rechts (eine Mühle hat eines), mit Rinne darüber und Becken darunter
WX=448
F[1]=wall('#7e7a8c','stone','#646074','#8a5a30')+[R(0,7,512,30,'#8a5a30','wood'),R(0,30,512,33,'#6a4a2a','wood')]+mir(lambda x,s,d:[R(x-5,33,x+5,36,'#5a3a1a',flat=1)],range(40,280,48))+mir(lambda x,s,d:[Cc(x,7,x,30,2.4,'#5a3a1a','wood')],[40,88,136,184,232])+mir(lambda x,s,d:[Cc(x-22*s,29,x+22*s,8,1.6,'#5a3a1a','wood')],[112,208])+\
  mir(lambda x,s,d:[R(x-11,10,x+11,12,'#5a3a1a',flat=1),R(x-9,12,x+9,26,'#ffd070',flat=1),R(x-0.6,12,x+0.6,26,'#8a5a30',flat=1),R(x-9,18.4,x+9,19.6,'#8a5a30',flat=1),Gg(x,19,4,(255,230,150)),R(x-11,26,x+11,29,'#6a4a2a','wood'),Ee(x-6,26,3,2,'#d83a34',flat=1),Ee(x,26,3,2,'#f0c040',flat=1),Ee(x+6,26,3,2,'#d83a34',flat=1)],[64,160])+\
  mir(lambda x,s,d:[Cc(x,36,x,54,5,'#8a8698','stone'),R(x-7,52,x+7,56,'#8a8698','stone')],[44,132])+mir(lambda x,s,d:[Ee(x,58,13,6,'#3a6a3a','fur'),Ee(x+9*s,61,7,3.4,'#4a7a40','fur')],[88])+[Pp([(0,0),(512,0),(512,6),(0,6)],'#7a3a2e','feather'),R(WX-44,57,512,64,'#56525e','stone'),R(WX-40,59,512,64,'#3a8a9a',flat=1),R(WX+4,0,512,7,'#6a4a2a','wood'),R(WX+6,1.6,512,4.6,'#bfe8f0',flat=1),Cc(WX+20,7,WX+20,30,1.6,'#5a3a1a','wood')]+tor(1)
RAD=[Ee(256,40,34,34,'#5a3a1a','wood'),Ee(256,40,26,26,'#1a3a44',flat=1)]+[Cc(256,40,256+math.cos(k*0.785)*33,40+math.sin(k*0.785)*33,2.2,'#6a4a2a','wood') for k in range(8)]+[Cc(256+math.cos(k*0.785+0.39)*30,40+math.sin(k*0.785+0.39)*30,256+math.cos(k*0.785+0.39)*36,40+math.sin(k*0.785+0.39)*36,3,'#7a5a34','wood') for k in range(8)]+[Ee(256,40,6,6,'#3a2a1a')]
# 2 Höhlen: gewachsener Fels, aber links und rechts gleich
F[2]=[R(0,0,512,64,'#4e4a56','stone')]+mir(lambda x,s,d:[Ee(x,30,50,34,'#5e5a66','stone')],[200])+mir(lambda x,s,d:[Ee(x,44,44,28,'#565260','stone')],[110])+mir(lambda x,s,d:[Ee(x,8,56,18,'#66626e','stone')],[130])+mir(lambda x,s,d:[Ee(x,60,40,12,'#46424e','stone')],[224])+\
  mir(lambda x,s,d:[Pp([(x-6,0),(x+6,0),(x,14+(d%5)*3)],'#7a7682','stone')],[54,92,168,222,262])+mir(lambda x,s,d:[Ee(x,48,12,8,'#3a6a4a','fur'),Ee(x+8*s,54,7,4,'#4a7a50','fur')],[214])+mir(lambda x,s,d:[Ee(x,60,9,5,'#3a6a4a','fur')],[72])+mir(lambda x,s,d:[Pp([(x-6,64),(x,42),(x+6,64)],'#78c8e8','frost'),Pp([(x+4*s,64),(x+9*s,52),(x+13*s,64)],'#9adcf0','frost')],[140])+\
  mir(lambda x,s,d:[Gg(x,y,r,(120,230,255)) for y,r in ((52,3),)]+[Ee(x,55,1,3,'#c8c0b0',flat=1)],[176])+mir(lambda x,s,d:[Gg(x,57,2.2,(120,230,255))],[164,96])+mir(lambda x,s,d:[Gg(x,40,1.8,(120,230,255))],[204,236])+\
  [Ee(GX,40,44,40,'#66626e','stone'),Ee(GX,46,30,30,'#0a0810',flat=1),Gg(GX,46,8,(90,200,230))]+mir(lambda x,s,d:[Pp([(x-4.5,(46-30*math.sqrt(1-(d/30.0)**2))-2),(x+4.5,(46-30*math.sqrt(1-(d/30.0)**2))-2),(x,(46-30*math.sqrt(1-(d/30.0)**2))+{5:8,14:13,23:7}[d])],'#e8e0d0','bone')],[5,14,23])+mir(lambda x,s,d:[Pp([(x-4,64),(x+4,64),(x,64-{9:6,19:9}[d])],'#e8e0d0','bone')],[9,19])+mir(lambda x,s,d:[Ee(x,7,5,4,'#3a3640','stone'),Ee(x,7,3.4,2.6,'#0a0810',flat=1),Gg(x,7,1.8,(120,230,255))],[16])+[Pp([(GX-50,64),(GX+50,64),(GX+58,80),(GX-58,80)],'#56525e','stone')]
# 3 Schmiede
F[3]=wall('#44404a','plate','#34303a','#5a5660')+dent('#2a2630',7,4,20,10)+[R(0,21,512,23,'#2a2630',flat=1),R(0,39,512,41,'#2a2630',flat=1)]+mir(lambda x,s,d:[Gg(x,y,1.2,(190,190,200)) for y in (14,31,48)],range(64,270,28))+mir(lambda x,s,d:[R(x-(90 if s<0 else 122)*(s<0),60,x+(122 if s>0 else 0),64,'#e0601e',flat=1),R(x-90*(s<0),60,x+122*(s>0),61,'#ffd060',flat=1)],[150])+\
  mir(lambda x,s,d:[Cc(x,0,x,64,8,'#3a3640','plate'),Ee(x,12,10,3,'#5a5660','plate'),Ee(x,50,10,3,'#5a5660','plate')],[40,214])+mir(lambda x,s,d:[Cc(x,0,x,9,5,'#5a4a40','plate'),Ee(x,7,7,3,'#8a7a60','plate')],[92,168])+mir(lambda x,s,d:[Cc(x-50*s,10,x+50*s,10,4,'#6a5a48','plate'),Cc(x-50*s,10,x-50*s,26,4,'#6a5a48','plate'),Ee(x-50*s,10,5.4,5.4,'#8a7a60','plate'),Ee(x+50*s,10,5.4,5.4,'#8a7a60','plate')],[130])+\
  mir(lambda x,s,d:[Ee(x,38,26,22,'#2a2630','plate'),Ee(x,40,19,16,'#ff7a20',flat=1),Ee(x,44,12,9,'#ffd060',flat=1),Gg(x,42,6,(255,230,140)),R(x-30,56,x+30,60,'#5a5660','plate')]+[Gg(x+math.cos(k*0.785)*22.5,38+math.sin(k*0.785)*19,1.3,(190,190,200)) for k in range(8)],[130])+mir(lambda x,s,d:[Pp([(x-7,30),(x+7,30),(x,44)],'#2a2630',flat=1),Gg(x,35,2,(255,150,60))],[182])+mir(lambda x,s,d:[Cc(x,50,x+24*s,50,3,'#6a5a48','plate'),Ee(x+24*s,50,4,4,'#8a7a60','plate')],[60])+tor(3)
# 4 Frostbau
F[4]=wall('#a8d0f0','frost','#8ab8e0','#d8f0ff')+dent('#e8fcff',7,3,18,9)+mir(lambda x,s,d:[Pp([(x-5,7),(x+5,7),(x,18+(d%4)*4)],'#e8fcff','frost')],range(49,280,26))+mir(lambda x,s,d:saeule(x,'#c8ecff','#e0f6ff','frost',6,58,9),[100,204])+\
  mir(lambda x,s,d:[R(x-10,24,x+10,27,'#d8f0ff','frost'),R(x-8,27,x+8,44,'#4a7ab8',flat=1),R(x-8,27,x+8,30,'#6a9ad0',flat=1),R(x-10,44,x+10,46,'#d8f0ff','frost'),Pp([(x-4,46),(x+4,46),(x,54)],'#e8fcff','frost')],[52,168])+mir(lambda x,s,d:nische(x,'#c8ecff','#d8f4ff',(170,240,255),y=20),[128])+mir(lambda x,s,d:[Pp([(x-10,64),(x,26),(x+10,64)],'#d8f4ff','frost'),Pp([(x+6*s,64),(x+13*s,44),(x+19*s,64)],'#e8fcff','frost')],[230])+\
  mir(lambda x,s,d:[Ee(x,64,30,8,'#ffffff','frost')],[226])+mir(lambda x,s,d:[Ee(x,66,20,5,'#ffffff','frost')],[84])+mir(lambda x,s,d:[Gg(x,y,1,(255,255,255)) for y in ((d*7)%30+14,)],[30,76,150,186,220,250])+tor(4)
# 5 Sternwarte
F[5]=wall('#7a6aa4','stone','#62528c',GOLD)+dent('#b8903a',7,3,14,7)+[R(0,48,512,54,GOLD,'plate'),R(0,24,512,26,'#62528c',flat=1),R(0,58,512,60,'#8a7ab0',flat=1)]+mir(lambda x,s,d:saeule(x,'#ece4f4','#f8f2ff',None,10,48,6),[90,150,210])+\
  mir(lambda x,s,d:[Ee(x,28,13.5,15.5,GOLD),Ee(x,28,11,13,'#1a1440',flat=1),Gg(x,25,2,(255,250,220)),Gg(x-4,32,1.2,(255,250,220)),Gg(x+4,33,1.2,(255,250,220))],[120,180])+mir(lambda x,s,d:[Pp([(x,16),(x+2.4,21),(x+7,22),(x+2.4,23),(x,28),(x-2.4,23),(x-7,22),(x-2.4,21)],GOLD)],[60])+mir(lambda x,s,d:[Cc(x,34,x,48,1.2,GOLD),Ee(x,49,3,1.6,GOLD),Gg(x,30,3,(255,226,120))],[232])+\
  [Ee(GX,10,56,22,'#5a4a94','plate'),Cc(GX,-8,GX,12,1.6,GOLD),Cc(GX-30,-4,GX-36,12,1.6,GOLD),Cc(GX+30,-4,GX+36,12,1.6,GOLD),R(GX-58,11,GX+58,14,GOLD,'plate')]+tor(5)
# 6 Aschethron
F[6]=wall('#2c2832','plate','#201c26','#3a3642')+dent('#16121c',24,3,20,10)+mir(lambda x,s,d:[Pp([(x-7,7),(x+7,7),(x,22)],'#16121c','plate')],range(58,280,40))+mir(lambda x,s,d:[Gg(x,y,1.2,(120,110,130)) for y in (34,52)],range(82,270,34))+mir(lambda x,s,d:[Cc(x,8,x,60,8,'#34303c','plate'),Ee(x,11,11,4,'#44404c','plate'),Ee(x,58,11,4,'#44404c','plate')],[90,200])+\
  mir(lambda x,s,d:[R(x-8,21,x+8,49,'#16121c','plate'),R(x-5,24,x+5,46,'#ff5030',flat=1),Gg(x,35,4,(255,120,80))],[145])+mir(lambda x,s,d:nische(x,'#3a3642','#4a4652',(255,70,50),y=22),[176])+mir(lambda x,s,d:[Ee(x,60,7,3,'#3a3642','plate'),Cc(x,60,x,50,0.8,'#16121c',flat=1),Gg(x,49,2,(255,110,50))],[232])+\
  [Pp([(GX-12,4),(GX-18,-8),(GX-6,0),(GX,-12),(GX+6,0),(GX+18,-8),(GX+12,4)],'#16121c','plate')]+tor(6)
def vine(pts,col='#2e5a2a',r=3):
    o=[]
    for (a,b),(c,d) in zip(pts,pts[1:]): o+=[Cc(a,b,c,d,r,col),Pp([((a+c)/2,(b+d)/2-r),((a+c)/2+2,(b+d)/2-r-5),((a+c)/2+4,(b+d)/2-r)],'#c8d8a0')]
    return o
LK={}
LK[1]=vine([(170,64),(190,44),(214,34),(238,40),(262,26),(290,40),(312,64)],r=3.6)+vine([(196,64),(214,54),(232,58),(250,48),(272,60),(292,54)],'#3a6a30',3)+vine([(206,22),(224,12),(246,18),(268,8),(288,20)],'#2e5a2a',2.6)+vine([(120,64),(140,52),(160,58),(176,50)],'#3a6a30',2.4)+vine([(360,64),(340,52),(320,58),(304,50)],'#3a6a30',2.4)+[Gg(238,40,2,(230,90,120)),Gg(272,60,2,(230,90,120)),Gg(214,34,1.8,(230,90,120))]
LK[2]=[Ee(GX+dx,y,rx,ry,c) for dx,y,rx,ry,c in [(0,44,30,24,'#5a4630'),(-18,56,22,14,'#6a5438'),(20,58,24,13,'#4e3c28'),(0,66,44,12,'#5a4630'),(-34,70,22,8,'#6a5438'),(36,72,24,8,'#4e3c28'),(0,76,56,7,'#5a4630')]]+[Ee(GX-8,36,7,4,'#8a7450',flat=1),Ee(GX+14,52,6,3,'#8a7450',flat=1),Ee(GX-10,48,3,3,'#3a2c1c',flat=1),Ee(GX+8,60,2.4,2.4,'#3a2c1c',flat=1)]
LK[3]=[Ee(GX,46,26,24,'#2a2428',('crack',(160,70,30))),Ee(GX-14,58,16,10,'#342c30',('crack',(160,70,30))),Ee(GX+14,60,16,9,'#241e22','stone'),Ee(GX,68,34,8,'#2a2428','stone')]+[Ee(x,40,20,17,'#1c181c',flat=1) for x in (110,370)]+[Ee(x,44,12,8,'#2a2428','stone') for x in (110,390)]
LK[4]=[Pp([(GX-26,64),(GX-18,18),(GX-8,64)],'#c8ecff','frost'),Pp([(GX-10,64),(GX,6),(GX+12,64)],'#e0f6ff','frost'),Pp([(GX+8,64),(GX+18,22),(GX+28,64)],'#b8e0f8','frost'),Pp([(GX-34,72),(GX-28,46),(GX-20,72)],'#d8f4ff','frost'),Pp([(GX+20,72),(GX+30,44),(GX+36,72)],'#d8f4ff','frost'),Ee(GX,70,36,6,'#ffffff','frost'),Gg(GX,30,2.4,(255,255,255))]
LK[5]=[Pp(bogen('ogee',22,46),'#1a1440','plate'),Ee(GX,40,15,15,GOLD),Ee(GX,40,11.5,11.5,'#1a1440',flat=1),Pp([(GX,31),(GX+3,38),(GX+10,40),(GX+3,42),(GX,49),(GX-3,42),(GX-10,40),(GX-3,38)],GOLD),Gg(GX,40,2.4,(255,250,200)),Gg(GX-12,18,1.4,(255,250,220)),Gg(GX+12,22,1.4,(255,250,220)),Gg(GX-8,56,1.4,(255,250,220)),Gg(GX+10,58,1.4,(255,250,220))]
LK[6]=sum([[Ee(GX-30+k*6*math.copysign(1,dx)+(dx>0)*0, y0+k*dy,3.4,2.4,'#6a6672','plate') for k in range(11)] for dx,y0,dy in [(1,14,4.6),(1,60,-4.6)]],[])+[Ee(GX-30+k*6,38,3.4,2.4,'#7a7682','plate') for k in range(11)]+[Ee(GX,38,10,10,'#8a1c22'),Ee(GX,38,6,6,'#c8302e',flat=1),Gg(GX,38,3,(255,120,90))]
out={}; S=Image.new('RGB',(1040,7*88),(30,30,40))
for n in range(7):
    eng.setres(80,512/80,0); o,gl=render(F[n],shadow=(56,900,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); im=Image.fromarray(o.astype(np.uint8),'RGBA'); im.save(f'items/fas_{n}.png'); out['f%d'%n]=base64.b64encode(open(f'items/fas_{n}.png','rb').read()).decode(); S.paste(im,(4,n*88+4),im)
    if n in LK:
        o,gl=render(LK[n],shadow=(56,900,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.45*(o[...,3:4]>0),0,255); lk=Image.fromarray(o.astype(np.uint8),'RGBA'); lk.save(f'items/fas_l{n}.png'); out['l%d'%n]=base64.b64encode(open(f'items/fas_l{n}.png','rb').read()).decode(); c=im.copy(); c.alpha_composite(lk); S.paste(c,(524,n*88+4),c)
eng.setres(80,1,0); o,gl=render(RAD,shadow=(56,900,1,1)); Image.fromarray(o,'RGBA').save('items/fas_rad.png'); out['rad']=base64.b64encode(open('items/fas_rad.png','rb').read()).decode()
json.dump(out,open('items/fassade.json','w')); S.save('/tmp/fas.png'); print(sum(len(v) for v in out.values()))
