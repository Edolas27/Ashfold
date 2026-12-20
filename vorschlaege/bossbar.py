import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
W,H=320,48; u=112.0/H; CX=160
X=lambda p:56+(p-W/2)*u
Y=lambda p:p*u
def R(x0,y0,x1,y1,col,tex=None,flat=0): return P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat)
def Pp(pts,col,tex=None,flat=0): return P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat)
def Ee(x,y,rx,ry,col,tex=None,flat=0): return E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat)
def Cc(x1,y1,x2,y2,r,col,tex=None,flat=0): return C(X(x1),Y(y1),X(x2),Y(y2),r*u,r*u,col,tex,flat=flat)
def Gg(x,y,r,rgb): return G(X(x),Y(y),r*u,rgb)
def mir(f,ds): return sum([f(CX-d,-1,d)+f(CX+d,1,d) for d in ds],[])

GOLD='#d8b048'; BED='#1a0c10'
def bed(): return [R(38,14,282,32,'#0c0810',flat=1),R(40,16,280,30,BED,flat=1)]
def cog(x,y,r,col):
    return [Ee(x,y,r,r,col,'plate')]+[Pp([(x+math.cos(a-0.16)*(r-1),y+math.sin(a-0.16)*(r-1)),(x+math.cos(a-0.1)*(r+4),y+math.sin(a-0.1)*(r+4)),(x+math.cos(a+0.1)*(r+4),y+math.sin(a+0.1)*(r+4)),(x+math.cos(a+0.16)*(r-1),y+math.sin(a+0.16)*(r-1))],col,'plate') for a in [k*0.785 for k in range(8)]]+[Ee(x,y,r*0.42,r*0.42,'#1a161c',flat=1)]
def star(x,y,r,col): return [Pp([(x+math.cos(k*0.785)*(r if k%2==0 else r*0.38),y+math.sin(k*0.785)*(r if k%2==0 else r*0.38)) for k in range(8)],col)]
T={}
T[0]=[R(26,10,294,36,'#8a869c','stone'),R(26,10,294,13,'#a09cb2','stone'),R(26,33,294,36,'#5e5a70','stone'),Pp([(26,10),(40,10),(30,20)],'#00000000' if 0 else '#5e5a70',flat=1),Pp([(294,36),(280,36),(290,26)],'#5e5a70',flat=1)]+mir(lambda x,s,d:[C(X(x),Y(22),X(x+s*14),Y(4),4*u,1.2*u,'#5a5666','stone'),C(X(x),Y(26),X(x+s*14),Y(44),4*u,1.2*u,'#5a5666','stone'),Ee(x-s*2,24,8,8,'#77738a','stone'),Ee(x-s*18,36,6,4,'#4a7a40','fur'),Ee(x-s*40,11,5,3,'#3a6a3a','fur')],[138])+[Cc(96,10,100,14,0.7,'#1a1620',flat=1),Cc(214,36,218,31,0.7,'#1a1620',flat=1),Pp([(152,6),(168,6),(165,15),(155,15)],'#a09cb2','stone'),Gg(160,10,2.4,(255,140,60))]+bed()
T[1]=[R(28,10,292,36,'#8a5a30','wood'),R(28,10,292,13,'#a8703a','wood'),R(28,33,292,36,'#5a3a1a','wood')]+mir(lambda x,s,d:[R(x-3,9,x+3,37,'#3a3640','plate'),Gg(x,12,1.2,(200,200,210)),Gg(x,34,1.2,(200,200,210))],[60,112])+mir(lambda x,s,d:[Ee(x,23,15,15,'#5a3a1a','wood'),Ee(x,23,11,11,'#2a6a7a',flat=1)]+[Cc(x,23,x+14*math.cos(k*0.785),23+14*math.sin(k*0.785),1.5,'#7a5a34','wood') for k in range(8)]+[Ee(x,23,3.4,3.4,'#3a2a1a')],[140])+[Pp([(152,5),(168,5),(165,14),(155,14)],'#a8703a','wood'),Gg(160,9.5,2.4,(90,220,230))]+bed()
T[2]=[Ee(40+k*24,23,17,15+(k%3)*1.5,('#5e5a66','#565260','#66626e')[k%3],'stone') for k in range(11)]+mir(lambda x,s,d:[Pp([(x-5,30),(x+s*4,2),(x+6,30)],'#78c8e8','frost'),Pp([(x+s*8-4,32),(x+s*13,12),(x+s*8+5,32)],'#9adcf0','frost'),Gg(x-s*14,38,2,(120,230,255))],[136])+mir(lambda x,s,d:[Pp([(x-3,13),(x+3,13),(x,19)],'#e8e0d0','bone')],[20,60,100])+mir(lambda x,s,d:[Pp([(x-3,33),(x+3,33),(x,27)],'#e8e0d0','bone')],[40,80])+[Pp([(157,13),(163,13),(160,19)],'#e8e0d0','bone'),Gg(160,7,2.4,(120,230,255))]+bed()
T[3]=[R(28,9,292,37,'#44404a','plate'),R(28,9,292,12,'#5a5660','plate'),R(28,34,292,37,'#2a2630','plate')]+mir(lambda x,s,d:[Gg(x,10.5,1.2,(200,200,210)),Gg(x,35.5,1.2,(200,200,210))],range(10,124,16))+mir(lambda x,s,d:cog(x,23,13,'#6a6672')+[Gg(x,23,2.2,(255,150,60))],[140])+mir(lambda x,s,d:[Cc(x,4,x,9,2.6,'#6a5a48','plate')],[40,90])+[Pp([(152,4),(168,4),(165,13),(155,13)],'#5a5660','plate'),Gg(160,8.5,2.4,(255,140,50))]+bed()
T[4]=[R(28,10,292,36,'#a8d0f0','frost'),R(28,8,292,13,'#f4f8ff','frost'),R(28,33,292,36,'#6a9ac8','frost')]+mir(lambda x,s,d:[Pp([(x-2.4,36),(x+2.4,36),(x,40+(d%4)*2)],'#e0f6ff','frost')],range(8,128,12))+mir(lambda x,s,d:[Pp([(x-8,36),(x+s*2,-2),(x+8,36)],'#d8f4ff','frost'),Pp([(x+s*8-5,38),(x+s*14,12),(x+s*8+6,38)],'#b8e0f8','frost'),Pp([(x-s*10-4,12),(x-s*10,2),(x-s*10+4,12)],'#e8fcff','frost')],[138])+[Pp([(154,13),(160,1),(166,13)],'#e0f6ff','frost'),Gg(160,8,2,(255,255,255))]+bed()
T[5]=[R(28,9,292,37,GOLD,'plate'),R(32,12,288,34,'#5a4a94','plate'),R(28,9,292,11,'#f0d070',flat=1)]+mir(lambda x,s,d:star(x,23,15,GOLD)+star(x,23,8,'#fff0b0')+[Gg(x,23,2,(255,250,200))],[140])+mir(lambda x,s,d:star(x,6,4,'#fff0b0'),[50,100])+mir(lambda x,s,d:star(x,40,3,GOLD),[30,75,115])+[Ee(160,7,9,6,'#5a4a94','plate'),R(150,8,170,10,GOLD,flat=1)]+star(160,5,4.4,'#fff0b0')+bed()
T[6]=[R(28,9,292,37,'#2c2832','plate'),R(28,9,292,12,'#44404c','plate'),R(28,34,292,37,'#16121c','plate')]+mir(lambda x,s,d:[Pp([(x-4,9),(x+4,9),(x+s*2,1)],'#16121c','plate'),Pp([(x-4,37),(x+4,37),(x+s*2,45)],'#16121c','plate')],range(22,128,18))+mir(lambda x,s,d:[Pp([(x-6,9),(x+s*16,23),(x-6,37)],'#16121c','plate'),Ee(x-4,23,7,7,'#3a3642','plate'),Gg(x-4,23,2.6,(255,70,50))]+[Ee(x+s*(14+k*5),23+((k%2)*2-1)*1.2,3,2,'#6a6672','plate') for k in range(1,3)],[136])+[Pp([(146,10),(142,0),(152,6),(160,-3),(168,6),(178,0),(174,10)],'#16121c','plate'),Gg(160,6.5,2.2,(255,70,50))]+bed()
out={}; S=Image.new('RGB',(W*3+8,7*(H*3+6)),(60,60,70))
for n in range(7):
    eng.setres(H,W/float(H),0); a,gl=render(T[n],shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.45*(a[...,3:4]>0),0,255); im=Image.fromarray(a.astype(np.uint8),'RGBA'); im.save('items/bar_%d.png'%n); out[str(n)]=base64.b64encode(open('items/bar_%d.png'%n,'rb').read()).decode(); b=im.resize((W*3,H*3),Image.NEAREST); S.paste(b,(4,n*(H*3+6)+3),b)
json.dump(out,open('items/bossbar.json','w')); S.save('/tmp/bars.png'); print('ok')
