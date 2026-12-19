import eng,base64,json,math
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=8
GOLD='#d8b048'
def rays(cx,cy,r,n,L):
    o=[]
    for k in range(n):
        a=k*2*math.pi/n+0.3; ca,sa=math.cos(a),math.sin(a); o.append(P([(cx+ca*r-sa*1.8,cy+sa*r+ca*1.8),(cx+ca*(r+L),cy+sa*(r+L)),(cx+ca*r+sa*1.8,cy+sa*r-ca*1.8)],'#f0c858'))
    return o
T={'K':[P([(45,64),(58,38),(100,4),(86,46),(59,77),(57,68),(52,73),(51,64)],'#f4ecc8','plate'),P([(52,60),(60,42),(96,8),(62,50)],'#fffbe8',flat=1),C(55,64,92,16,1.5,0.7,'#5ae0ff',flat=1),G(101,5,2.2,(255,255,255)),G(72,30,1.4,(255,255,255))],
 'P':rays(38,72,8,8,6)+[P([(20,56),(30,46),(42,62),(30,62)],GOLD),P([(50,92),(58,80),(46,72),(44,84)],GOLD),E(38,72,8.4,8.4,GOLD),E(38,72,5,5,'#8a6a20',flat=1),G(38,72,3.4,(90,224,255))],
 'G':[C(33,79,20,92,3.9,3.4,'#2a4a8a','wood'),C(30.5,77,35.5,82,1.2,1.2,GOLD),C(25,83,30,88,1.1,1.1,GOLD),C(20.5,87.5,25.5,92.5,1.1,1.1,GOLD),E(15,97,5.8,5.8,GOLD),G(15,97,2.2,(90,224,255)),P([(33,74),(38,77),(36,82)],'#c8ccd8')]}
ZO={'K':(73,40,1.35,-6,6),'P':(39,69,2.0,0,0),'G':(24,88,2.5,0,0)}
def tf(p,z):
    cx,cy,s,dx,dy=z; f=lambda x,y:(56+dx+(x-cx)*s,56+dy+(y-cy)*s); k,a,col,tex,m,fl=p
    if k=='E': x,y=f(a[0],a[1]); a=(x,y,a[2]*s,a[3]*s,a[4])
    elif k=='C': x1,y1=f(a[0],a[1]); x2,y2=f(a[2],a[3]); a=(x1,y1,x2,y2,a[4]*s,a[5]*s)
    elif k=='P': a=([f(*q) for q in a[0]],)
    else: x,y=f(a[0],a[1]); a=(x,y,a[2]*s)
    return (k,a,col,tex,m,fl)
out={}; S=Image.new('RGB',(6*140,130),(58,54,68))
def rend(pr):
    eng.setres(30,32/30,0); o,gl=render(pr,shadow=(56,300,1,1)); o=o.astype(float); o[...,:3]=np.clip(o[...,:3]+gl*0.5*(o[...,3:4]>0),0,255); return Image.fromarray(o.astype(np.uint8),'RGBA')
for i,k in enumerate('GPK'):
    a=rend(T[k]); b=rend([tf(p,ZO[k]) for p in T[k]])
    for nm,im,j in ((k+'0',a,i+3),(k+'1',b,i)):
        im.save(f'items/teil_{nm}.png'); out[nm]=base64.b64encode(open(f'items/teil_{nm}.png','rb').read()).decode(); big=im.resize((128,120),Image.NEAREST); S.paste(big,(j*140+6,5),big)
json.dump(out,open('items/teile.json','w')); S.save('/tmp/teile.png')
