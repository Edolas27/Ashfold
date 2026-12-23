# Truhen neu (Edo 23.12. 19:47: «können wir die Truhen neu designen und auch die Bosstruhe und die Dungeonitemtruhe besser designen?»)
# Drei Arten statt einer: gewöhnliche Truhe, Truhe mit dem grossen Schlüssel (Boss), Truhe mit dem Gegenstand des Dungeons. Je zu und offen, je zwei Vorschläge.
# Gemalt mit eng.py wie Sägewerk, Hochofen und die Möbel.
import eng,math,sys
from eng import *
eng.ANG=False; eng.WARP=False; eng.NSH=9
def mal(W,H,fn):
    u=112.0/H; eng.setres(H,W/float(H),0)
    X=lambda p:56+(p-W/2.0)*u; Y=lambda p:p*u
    k={'R':lambda x0,y0,x1,y1,col,tex=None,flat=0:P([(X(x0),Y(y0)),(X(x1),Y(y0)),(X(x1),Y(y1)),(X(x0),Y(y1))],col,tex,flat=flat),
       'Pp':lambda pts,col,tex=None,flat=0:P([(X(a),Y(b)) for a,b in pts],col,tex,flat=flat),
       'Ee':lambda x,y,rx,ry,col,tex=None,flat=0:E(X(x),Y(y),rx*u,ry*u,col,tex,flat=flat),
       'Cc':lambda x1,y1,x2,y2,r,col,tex=None,flat=0,r2=None:C(X(x1),Y(y1),X(x2),Y(y2),r*u,(r2 if r2 is not None else r)*u,col,tex,flat=flat),
       'Gg':lambda x,y,r,rgb:G(X(x),Y(y),r*u,rgb)}
    a,gl=render(fn(**k),shadow=(56,900,1,1)); a=a.astype(float); a[...,:3]=np.clip(a[...,:3]+gl*0.5*(a[...,3:4]>0),0,255)
    return Image.fromarray(a.astype(np.uint8),'RGBA')
WD='#8a5a30'; WD2='#5a3a1a'; WD3='#a8703a'; FE='#3a3640'; FE2='#5a5e6e'; KL='#b0b8c8'; GD='#d0a040'; GD2='#a07828'; DUNKEL=[24,14,14]
def kiste(R,Pp,Ee,Cc,Gg,W=32,y0=0,korpus=WD,deckel=WD3,band=FE2,tex='wood',offen=False,rund=True,innen=[40,22,18],fuell=None,schloss=None,extra=None,bandx=(5,20),btex='plate'):
    """y0 = Oberkante des geschlossenen Deckels; Korpus reicht bis y0+26."""
    x0=(W-28)/2.0; x1=x0+28; o=[]
    if not offen:
        o+=[R(x0+1,y0+13,x1-1,y0+26,korpus,tex)]
        o+=[Ee(W/2.0,y0+8,14,8,deckel,tex),R(x0,y0+8,x1,y0+15,deckel,tex)] if rund else [R(x0,y0+3,x1,y0+15,deckel,tex)]
        o+=[R(x0-0.5,y0+13,x1+0.5,y0+15.6,band,btex)]
        o+=[R(x0+bx,y0+(2 if rund else 3),x0+bx+3,y0+26,band,btex) for bx in bandx]
    else:
        # Edo 20:03: «die offenen Truhen müssen realistisch offen aussehen». Der Deckel ist nach hinten geklappt: man sieht seine Innenseite
        # (Rahmen + Futter, bei gewölbtem Deckel als Bogen), darunter schaut man schräg in den Kasten (Rückwand dunkel, Seitenränder laufen
        # nach hinten zusammen), vorn die Oberkante der Vorderwand. Der Inhalt liegt im Kasten, nicht davor.
        hb=y0+7.5; ht=y0-7; dunk=lambda c,f:[int(v*f) for v in c]
        if rund:
            bog=lambda ein:[(x0+2+ein,hb)]+[(W/2.0+(12.2-ein)*math.cos(math.radians(a_)),ht+7.5+ein*0.2-(7.5-ein)*math.sin(math.radians(a_))) for a_ in range(180,-1,-18)]+[(x1-2-ein,hb)]
            o+=[Pp(bog(0),deckel,tex),Pp(bog(2),innen),Pp([(x0+5,hb),(x1-5,hb),(x1-5.5,hb-4),(x0+5.5,hb-4)],dunk(innen,0.6)),Ee(W/2.0,ht+7,7,3,dunk(innen,1.35),None,1)]
        else:
            o+=[Pp([(x0+2,hb),(x0+3,ht+2),(x1-3,ht+2),(x1-2,hb)],deckel,tex),Pp([(x0+4,hb),(x0+5,ht+4),(x1-5,ht+4),(x1-4,hb)],innen),Pp([(x0+5,hb),(x1-5,hb),(x1-5.5,hb-4),(x0+5.5,hb-4)],dunk(innen,0.6)),R(x0+7,ht+5,x1-7,ht+7,dunk(innen,1.35),None,1)]
        o+=[R(x0+2,hb-1,x1-2,hb+0.6,band,btex)]                                                                    # Scharnierleiste
        o+=[Pp([(x0+2,hb),(x1-2,hb),(x1,y0+13),(x0,y0+13)],DUNKEL),Pp([(x0+3.4,hb+0.6),(x1-3.4,hb+0.6),(x1-3,hb+2.6),(x0+3,hb+2.6)],dunk(innen,0.8))]   # Blick in den Kasten, Rückwand
        if fuell: o+=fuell(x0,y0-2.6)
        o+=[Pp([(x0,y0+13.4),(x0+2,hb),(x0+3.2,hb),(x0+1.6,y0+13.4)],deckel,tex),Pp([(x1,y0+13.4),(x1-2,hb),(x1-3.2,hb),(x1-1.6,y0+13.4)],deckel,tex)]     # Seitenränder
        o+=[R(x0+0.5,y0+13.6,x1-0.5,y0+26,korpus,tex),R(x0-0.5,y0+12.4,x1+0.5,y0+14.8,deckel,tex)]                # Vorderwand mit Oberkante
        o+=[R(x0+bx,y0+12.4,x0+bx+3,y0+26,band,btex) for bx in bandx]
    if schloss: o+=schloss(W/2.0,y0+(15 if not offen else 19),offen)
    if extra: o+=extra(x0,x1,y0,offen)
    return o
gold=lambda Ee,Gg:lambda x0,y0:[Ee(x0+9,y0+14.6,4,1.6,[236,196,80]),Ee(x0+17,y0+14,5,1.8,[250,220,110]),Gg(x0+14,y0+13.4,1,(255,250,214))]
def normalA(offen):
    def f(R,Pp,Ee,Cc,Gg):
        s=lambda cx,cy,o:[R(cx-2.6,cy-2.4,cx+2.6,cy+4,GD,'plate'),Ee(cx,cy+0.4,0.9,0.9,[30,22,20]),R(cx-0.4,cy+0.6,cx+0.4,cy+2.6,[30,22,20])]
        return kiste(R,Pp,Ee,Cc,Gg,32,10,offen=offen,schloss=s,fuell=gold(Ee,Gg))
    return mal(32,38,f)
def normalB(offen):
    def f(R,Pp,Ee,Cc,Gg):
        s=lambda cx,cy,o:[Ee(cx,cy+0.6,2.8,2.8,KL,'plate'),Ee(cx,cy+0.6,1,1,[30,22,20])]
        ex=lambda x0,x1,y0,o:[Gg(x0+1.6,y0+24.4,0.8,(214,220,232)),Gg(x1-1.6,y0+24.4,0.8,(214,220,232))]+([] if o else [Gg(x0+1.6,y0+10,0.8,(214,220,232)),Gg(x1-1.6,y0+10,0.8,(214,220,232))])
        return kiste(R,Pp,Ee,Cc,Gg,32,10,korpus='#7a5a3a',deckel='#96704a',band='#6a3a22',btex='cloth',offen=offen,rund=False,schloss=s,extra=ex,fuell=gold(Ee,Gg),bandx=(4,21))
    return mal(32,38,f)
def bossA(offen):
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o): return [Ee(cx,cy+0.8,4.4,4.6,GD2,'plate'),Ee(cx,cy+0.8,3,3.2,[120,20,24]),Gg(cx-0.6,cy,1.3,(255,90,70)),Pp([(cx-1,cy+3),(cx+1,cy+3),(cx,cy+6.4)],GD2,'plate')]
        def ex(x0,x1,y0,o):
            oo=[Pp([(x0-1,y0+(9 if not o else -1)),(x0+3,y0+(8 if not o else -2)),(x0-3,y0+(1 if not o else -10))],'#d6c6a6','bone'),Pp([(x1+1,y0+(9 if not o else -1)),(x1-3,y0+(8 if not o else -2)),(x1+3,y0+(1 if not o else -10))],'#d6c6a6','bone')]
            return oo+[Gg(x0+2,y0+24,0.9,(214,170,80)),Gg(x1-2,y0+24,0.9,(214,170,80))]
        fu=lambda x0,y0:[Gg(x0+14,y0+14,2.4,(255,90,70)),Gg(x0+9,y0+14.6,1.2,(255,150,90)),Gg(x0+19,y0+14.6,1.2,(255,150,90))]
        return kiste(R,Pp,Ee,Cc,Gg,36,12,korpus='#3a3640',deckel='#4a4652',band=GD2,tex='plate',offen=offen,schloss=s,extra=ex,fuell=fu,innen=[70,16,22],bandx=(5,20))
    return mal(36,40,f)
def bossB(offen):
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o): return [Ee(cx,cy-0.4,4.2,4,'#e2d6be','bone'),R(cx-2.4,cy+2,cx+2.4,cy+5,'#d6c6a6','bone'),Ee(cx-1.6,cy-0.6,1.1,1.3,[20,12,16]),Ee(cx+1.6,cy-0.6,1.1,1.3,[20,12,16]),R(cx-0.3,cy+2.6,cx+0.3,cy+5,[60,40,40]),Gg(cx-1.6,cy-0.6,0.5,(255,60,50)),Gg(cx+1.6,cy-0.6,0.5,(255,60,50))]
        def ex(x0,x1,y0,o):
            if o: return []
            return [Cc(x0,y0+6,x1,y0+24,0.9,KL,'plate'),Cc(x1,y0+6,x0,y0+24,0.9,'#8a90a0','plate')]
        fu=lambda x0,y0:[Gg(x0+14,y0+14,2.4,(190,90,255)),Gg(x0+8,y0+14.6,1.1,(150,90,220)),Gg(x0+20,y0+14.6,1.1,(150,90,220))]
        return kiste(R,Pp,Ee,Cc,Gg,36,12,korpus='#2e2030',deckel='#40283e',band='#5a5e6e',tex='wood',offen=offen,schloss=s,extra=ex,fuell=fu,innen=[60,20,70],bandx=(5,20))
    return mal(36,40,f)
def itemA(offen):
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o): return [Pp([(cx-4.4,cy+0.6),(cx,cy-4.4),(cx+4.4,cy+0.6),(cx,cy+5.6)],GD,'plate'),Pp([(cx-2.6,cy+0.6),(cx,cy-2.4),(cx+2.6,cy+0.6),(cx,cy+3.6)],[60,200,190]),Gg(cx-0.6,cy-0.2,1.2,(190,255,240))]
        def ex(x0,x1,y0,o):
            oo=[Ee(x0+2.6,y0+27,3,2,GD2,'plate'),Ee(x1-2.6,y0+27,3,2,GD2,'plate')]
            if not o: oo+=[Gg(x0+7.5+k*13,y0+4.4,0.9,(255,240,190)) for k in (0,1)]+[Ee(x0+14,y0+1,3,2.2,GD,'plate')]
            return oo
        fu=lambda x0,y0:[Gg(x0+14,y0+13.6,3.4,(190,255,240)),Gg(x0+14,y0+13.6,1.6,(255,255,255)),Gg(x0+7,y0+14.6,1,(120,230,220)),Gg(x0+21,y0+14.6,1,(120,230,220))]
        return kiste(R,Pp,Ee,Cc,Gg,40,10,korpus='#2a4a7a',deckel='#3a62a0',band=GD,tex='plate',offen=offen,schloss=s,extra=ex,fuell=fu,innen=[30,60,90],bandx=(5,20))
    return mal(40,40,f)
def itemB(offen):
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o):
            st=[(cx+4.6*math.cos(a)*(1 if i%2==0 else 0.45),cy+0.6+4.6*math.sin(a)*(1 if i%2==0 else 0.45)) for i,a in enumerate([-1.5708+k*0.6283 for k in range(10)])]
            return [Ee(cx,cy+0.6,5,5,'#7a1a22','cloth'),Pp(st,GD,'plate'),Gg(cx,cy+0.6,1,(255,250,214))]
        def ex(x0,x1,y0,o):
            oo=[Ee(x0+2.6,y0+27,3,2,GD2,'plate'),Ee(x1-2.6,y0+27,3,2,GD2,'plate')]
            if not o: oo+=[Pp([(x0+6+k*5.4,y0+2.6),(x0+8.7+k*5.4,y0-3),(x0+11.4+k*5.4,y0+2.6)],GD,'plate') for k in range(3)]+[Gg(x0+8.7+k*5.4,y0-2,0.8,(255,90,90)) for k in range(3)]
            return oo
        fu=lambda x0,y0:[Gg(x0+14,y0+13.6,3.4,(255,226,130)),Gg(x0+14,y0+13.6,1.6,(255,255,255)),Gg(x0+7,y0+14.6,1,(255,200,90)),Gg(x0+21,y0+14.6,1,(255,200,90))]
        return kiste(R,Pp,Ee,Cc,Gg,40,12,korpus='#8a2a30',deckel='#a83a3a',band=GD,tex='cloth',offen=offen,rund=True,schloss=s,extra=ex,fuell=fu,innen=[90,60,20],bandx=(5,20))
    return mal(40,45,f)

def itemC(offen):
    # Ordenstruhe: heller Stein mit Goldkappen, sieben leuchtende Punkte im Kreis (die Siegel), auf einem Sockel
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o):
            oo=[Ee(cx,cy+0.4,5.6,5.6,GD,'plate'),Ee(cx,cy+0.4,4.2,4.2,[30,44,70])]+[Gg(cx+3*math.cos(-1.5708+k*0.8976),cy+0.4+3*math.sin(-1.5708+k*0.8976),0.6,(150,240,255)) for k in range(7)]+[Gg(cx,cy+0.4,0.9,(255,255,255))]
            return oo
        def ex(x0,x1,y0,o):
            oo=[R(x0-3,y0+25,x1+3,y0+29,'#8a8692','stone'),R(x0-1.5,y0+23.4,x1+1.5,y0+26,'#a8a4b4','stone')]
            for (cx_,sg) in ((x0,1),(x1,-1)):
                oo+=[Pp([(cx_,y0+20),(cx_+sg*5,y0+26),(cx_,y0+26)],GD,'plate')]
                if not o: oo+=[Pp([(cx_,y0+8),(cx_+sg*6,y0+8),(cx_,y0+14)],GD,'plate')]
            if not o: oo+=[R(x0+12,y0-1.4,x0+16,y0+2,GD,'plate'),Gg(x0+14,y0+0.2,0.9,(150,240,255))]
            return oo
        fu=lambda x0,y0:[Gg(x0+14,y0+13.4,3.6,(150,240,255)),Gg(x0+14,y0+13.4,1.8,(255,255,255)),Gg(x0+7,y0+14.6,1,(110,200,255)),Gg(x0+21,y0+14.6,1,(110,200,255)),Gg(x0+14,y0+9,1.2,(190,250,255)),Gg(x0+14,y0+5,0.8,(190,250,255))]
        return kiste(R,Pp,Ee,Cc,Gg,40,13,korpus='#b8b4c4',deckel='#d0ccd8',band=GD,tex='stone',offen=offen,schloss=s,extra=ex,fuell=fu,innen=[36,52,84],bandx=(5,20))
    return mal(40,45,f)
def itemD(offen):
    # Prunktruhe: smaragdgrün mit breiten Goldbeschlägen, Sonnen-Emblem, Deckel mit Goldgrat, auf Löwenfüssen
    def f(R,Pp,Ee,Cc,Gg):
        def s(cx,cy,o):
            oo=[Cc(cx+5.6*math.cos(k*0.7854),cy+0.6+5.6*math.sin(k*0.7854),cx-5.6*math.cos(k*0.7854),cy+0.6-5.6*math.sin(k*0.7854),0.6,GD,'plate') for k in range(4)]
            return oo+[Ee(cx,cy+0.6,3.8,3.8,GD,'plate'),Ee(cx,cy+0.6,2.2,2.2,[255,226,130]),Gg(cx-0.5,cy,0.8,(255,255,230))]
        def ex(x0,x1,y0,o):
            oo=[Ee(x0+3,y0+27.4,3.6,2.4,GD2,'plate'),Ee(x1-3,y0+27.4,3.6,2.4,GD2,'plate'),R(x0-1,y0+22.6,x1+1,y0+25.4,GD,'plate')]
            if not o: oo+=[Cc(x0+2,y0+3.4,x1-2,y0+3.4,1.2,GD,'plate'),Ee(x0+14,y0+1.6,2.6,2.6,GD,'plate'),Gg(x0+14,y0+1.2,1,(120,255,170)),Gg(x0+6.5,y0+19.6,0.8,(255,240,190)),Gg(x1-6.5,y0+19.6,0.8,(255,240,190))]
            return oo
        fu=lambda x0,y0:[Gg(x0+14,y0+13.4,3.6,(255,226,130)),Gg(x0+14,y0+13.4,1.8,(255,255,255)),Gg(x0+7,y0+14.6,1,(120,255,170)),Gg(x0+21,y0+14.6,1,(120,255,170)),Gg(x0+14,y0+9,1.2,(255,240,190)),Gg(x0+14,y0+5,0.8,(255,240,190))]
        return kiste(R,Pp,Ee,Cc,Gg,40,13,korpus='#1e6a4a',deckel='#2a8a5e',band=GD,tex='plate',offen=offen,schloss=s,extra=ex,fuell=fu,innen=[20,60,44],bandx=(5,20))
    return mal(40,45,f)
ALLE={'normalA':normalA,'normalB':normalB,'bossA':bossA,'bossB':bossB,'itemC':itemC,'itemD':itemD}
if __name__=='__main__':
    from PIL import ImageDraw
    Z=5; B=Image.new('RGB',(6*230+20,2*250+40),(96,78,60))
    for i,(n,f) in enumerate(ALLE.items()):
        for j,off in enumerate((False,True)):
            im=f(off); im.save('items/truhe_%s_%s.png'%(n,'auf' if off else 'zu'))
            q=im.resize((im.width*Z,im.height*Z),Image.NEAREST); B.paste(q,(20+i*230+(210-q.width)//2,30+j*250+(225-q.height)),q)
    B.save('/tmp/truhen.png'); print('ok')
