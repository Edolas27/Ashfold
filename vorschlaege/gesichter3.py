# Gesichter, Teil 2 (Edo 23.12. 11:30 «Zeig mir alle Bilder»): Kael, Brenna, Abt Sevrin, Zahra, Hedda, Corvin im Stil von gesichter2.py.
from PIL import Image, ImageDraw
import json,base64,io
from gesichter2 import *
import gesichter2 as G2
def schulter(L,pal,breit=12,ab=47,steil=1.15):
    return form(L,lambda x,y:(((x-32)/30),0,0) if rund(x,y,ab,breit,steil) else None,pal,lambda x,y,r:0.58-0.36*r[0])
def hals(d,h,hs):
    d.rectangle([27,40,37,49],fill=O); d.rectangle([28,40,36,49],fill=h); d.rectangle([33,40,36,49],fill=hs)
def gesicht(d,iris,braue,lippe=(170,96,96),nase=None,y0=0,wange=(240,176,170),blick='normal',br='gerade',mnd='neutral',brw=1):
    augenpaar(d,blick,iris,28+y0); brauen(d,br,braue,24+y0,brw)
    n=nase or ((206,156,134),(252,226,206))
    d.line([(32,27+y0),(32,33+y0)],fill=n[0]); d.line([(31,28+y0),(31,32+y0)],fill=n[1]); d.rectangle([30,33+y0,34,33+y0],fill=n[0])
    mund(d,mnd,lippe,37+y0)
    d.rectangle([23,33+y0,26,34+y0],fill=wange); d.rectangle([38,33+y0,41,34+y0],fill=tuple(max(0,c-20) for c in wange))
def kael(schal=True):
    # schal=False: Kael am Spielanfang, bevor er den Schal bekommt (Edo 24.12. 15:43) – sonst gleich
    im=rahmen((70,84,110),(34,40,60))
    def koerper(L,d):
        T=[(30,78,84),(44,108,112),(64,138,138),(92,166,160)]; schulter(L,T)
        d.line([(15,50),(13,63)],fill=(214,168,72)); d.line([(49,50),(51,63)],fill=(214,168,72))
        if not schal:   # Kragen des Wamses mit Goldborte und Schnürung
            d.polygon([(24,47),(32,58),(40,47),(43,49),(32,63),(21,49)],fill=O); d.polygon([(25,48),(32,58),(39,48),(41,49),(32,61),(23,49)],fill=(214,168,72)); d.polygon([(27,48),(32,55),(37,48)],fill=(206,156,134)); d.line([(30,58),(34,58)],fill=(250,214,130)); d.line([(31,61),(33,61)],fill=(250,214,130))
    schicht(im,koerper)
    def kopf(L,d):
        hals(d,(230,186,160),(206,156,134)); form(L,ell(32,29,12,14,0.4),HAUT_H,kugel)
        # weisses, struppiges Haar
        W=[(150,154,172),(190,194,208),(222,224,234),(242,242,248),(255,255,255)]
        form(L,lambda x,y:(((x-32)/16),(y-16)/9,0) if (((x-32)/15.5)**2+((y-19)/11)**2<=1 and y<=23-(1 if 26<x<38 else 0)*2+ (2 if x<22 or x>42 else 0)) else None,W,lambda x,y,r:0.68-0.34*r[0]-0.2*r[1]+(0.1 if (x*2+y)%5==0 else 0))
        def strahl(bx,by,tx,ty,w):
            def f(x,y):
                dx,dy=tx-bx,ty-by; L2=dx*dx+dy*dy; q=((x-bx)*dx+(y-by)*dy)/L2
                if q<-0.1 or q>1: return None
                q=max(0,q); px_,py_=bx+dx*q,by+dy*q; dist=math.hypot(x-px_,y-py_)
                return ((x-32)/16.0,q,0) if dist<=w*(1-q)**0.75+0.3 else None
            return f
        for (bx,by,tx,ty,w) in ((20,15,12,7,4.2),(26,12,23,2,4.4),(33,11,37,1,4.4),(40,13,48,5,4.2),(45,17,53,13,3.6),(18,20,10,18,3.4)):
            form(L,strahl(bx,by,tx,ty,w),W,lambda x,y,r:0.66-0.3*r[0]+0.2*r[1])
        for (cx,cy,rx,ry,v) in ((24,22,4,4,0.6),(32,21,4,5,0.8),(40,22,4,4,0.45)):
            form(L,lambda x,y,cx=cx,cy=cy,rx=rx,ry=ry:(0,0,0) if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1 else None,W,lambda x,y,r,v=v:v,umriss=False)
        gesicht(d,(206,140,40),(150,154,172),lippe=(176,100,90),y0=1,blick='gross',br='streng',mnd='fest',brw=2)
        if schal:
            # Schal in Orange und Rot
            Sc=[(150,44,36),(198,62,46),(232,110,50),(250,150,70)]
            form(L,lambda x,y:(((x-32)/18),(y-48)/6,0) if (43<=y<=53 and abs(x-32)<=15+(y-43)*0.4) else None,Sc,lambda x,y,r:0.62-0.34*r[0]-0.2*r[1]+(0.2 if (x//4)%2==0 else 0))
            d.polygon([(40,50),(50,52),(52,62),(44,60)],fill=O); d.polygon([(41,51),(49,53),(50,60),(45,59)],fill=(232,110,50)); d.line([(43,53),(47,58)],fill=(198,62,46))
    schicht(im,kopf); return fertig(im)
def brenna():
    im=rahmen((104,66,50),(50,30,28))
    def haar(L,d):
        Hh=[(120,40,20),(160,60,26),(198,84,34),(226,116,50)]
        form(L,lambda x,y:(((x-32)/17),0,0) if (16<=y<=58 and ((x-32)/17)**2+((y-30)/27)**2<=1) else None,Hh,lambda x,y,r:0.52-0.36*r[0]+(0.14 if (x+y*2)%6==0 else 0))
    schicht(im,haar)
    def koerper(L,d):
        A=[(40,32,30),(60,48,44),(84,68,60),(108,90,78)]; schulter(L,A,breit=12)
        d.rectangle([20,47,23,63],fill=(150,104,62)); d.rectangle([41,47,44,63],fill=(116,76,44))
    schicht(im,koerper)
    def kopf(L,d):
        hals(d,(240,196,160),(222,168,134)); form(L,ell(32,29,12,14,0.3),HAUT_H,kugel)
        Rt=[(120,30,28),(160,44,36),(198,62,46),(226,92,66),(246,130,100)]
        form(L,lambda x,y:(((x-32)/15),(y-17)/9,0) if (((x-32)/14.5)**2+((y-20)/11)**2<=1 and y<=22) else None,Rt,lambda x,y,r:0.62-0.34*r[0]-0.25*r[1])
        for x,y in ((23,14),(29,11),(36,12),(41,16),(26,18),(34,17)): d.rectangle([x,y,x+1,y+1],fill=(250,240,230))
        d.line([(19,22),(45,22)],fill=(96,22,22)); d.rectangle([20,23,21,33],fill=(198,84,34)); d.rectangle([43,23,44,34],fill=(120,40,20))
        gesicht(d,(70,110,70),(140,56,24),lippe=(176,84,76),blick='normal',br='streng',mnd='schmunzeln',brw=2); zug(d,'russ')
        for x,y in ((27,31),(29,30),(35,30),(37,31),(32,30)): d.point((x,y),fill=(206,150,120))
        d.point((22,36),fill=(60,48,44)); d.point((23,37),fill=(60,48,44))
    schicht(im,kopf)
    def hammer(L,d):
        d.rectangle([52,30,55,63],fill=O); d.rectangle([53,31,54,63],fill=(134,90,50)); d.rectangle([46,22,61,31],fill=O); d.rectangle([47,23,60,30],fill=(120,126,142)); d.rectangle([47,23,60,24],fill=(190,196,210)); d.rectangle([57,25,60,30],fill=(80,86,102))
    schicht(im,hammer); return fertig(im)
def abt():
    im=rahmen((70,96,120),(34,48,70))
    def koerper(L,d):
        R=[(140,62,20),(176,88,28),(206,116,44),(230,146,70)]; schulter(L,R)
        d.line([(24,47),(32,56)],fill=(140,62,20)); d.line([(40,47),(32,56)],fill=(140,62,20))
        d.rectangle([54,18,58,63],fill=O); d.rectangle([55,19,57,63],fill=(134,90,50)); d.line([(55,19),(55,63)],fill=(176,126,74)); d.ellipse([51,8,61,19],fill=O); d.ellipse([52,9,60,18],fill=(160,206,236)); d.ellipse([53,10,56,13],fill=(236,248,255))
    schicht(im,koerper)
    def kopf(L,d):
        form(L,ell(31,27,13,15,0.2),HAUT_H,kugel)
        W=[(170,170,180),(206,206,214),(230,230,236),(246,246,250),(255,255,255)]
        form(L,lambda x,y:(((x-31)/15),0,0) if ((x<20 or x>42) and 22<=y<=32 and abs(x-31)<=15) else None,W,lambda x,y,r:0.7-0.35*r[0])
        # kurzer, eckiger Bart
        form(L,lambda x,y:(((x-31)/12),(y-40)/8,0) if (32<=y<=50 and abs(x-31)<=11-(max(0,y-44))*0.8) else None,W,lambda x,y,r:0.7-0.34*r[0]-0.1*r[1]+(0.08 if (x*3+y)%5==0 else 0))
        d.rectangle([26,33,36,35],fill=(240,240,246)); d.line([(27,37),(35,37)],fill=(176,104,96))
        # lächelnde, schmale Augen und buschige Brauen
        for x in (24,36): d.arc([x-3,24,x+3,30],200,340,fill=O); d.line([(x-3,22),(x+3,21 if x<30 else 22)],fill=(255,255,255),width=2)
        for x in (24,36): d.ellipse([x-4,23,x+4,31],outline=(70,60,60))
        d.line([(28,26),(32,26)],fill=(70,60,60)); d.line([(17,26),(20,26)],fill=(70,60,60)); d.line([(40,26),(44,26)],fill=(70,60,60))
        d.line([(31,24),(31,31)],fill=(206,150,120)); d.line([(30,25),(30,30)],fill=(250,216,186)); d.rectangle([29,31,33,32],fill=(206,150,120))
        d.rectangle([21,30,24,31],fill=(240,170,160)); d.rectangle([38,30,41,31],fill=(214,140,130)); d.line([(25,15),(37,15)],fill=(222,168,134)); d.line([(26,18),(36,18)],fill=(206,150,120))
    schicht(im,kopf); return fertig(im)
def zahra():
    im=rahmen((120,84,60),(60,38,36))
    def haar(L,d):
        Hh=[(20,14,12),(36,26,20),(56,40,30),(78,58,44)]
        form(L,lambda x,y:(((x-32)/17),0,0) if (12<=y<=60 and ((x-32)/17)**2+((y-30)/29)**2<=1) else None,Hh,lambda x,y,r:0.5-0.36*r[0]+(0.12 if (x+y*2)%7==0 else 0))
    schicht(im,haar)
    def koerper(L,d):
        C=[(92,22,36),(126,34,50),(158,48,64),(188,72,86)]; schulter(L,C)
        Gd=[(150,104,34),(196,150,56),(226,186,84),(250,220,130)]
        form(L,lambda x,y:(((x-32)/14),0,0) if (47<=y<=53 and abs(x-32)<=13-(y-47)*1.2) else None,Gd,lambda x,y,r:0.62-0.36*r[0])
        d.rectangle([54,16,58,63],fill=O); d.rectangle([55,17,57,63],fill=(134,90,50)); d.polygon([(56,4),(61,10),(56,17),(51,10)],fill=O); d.polygon([(56,6),(59,10),(56,15),(53,10)],fill=(56,196,206)); d.polygon([(56,6),(57,10),(55,13),(53,10)],fill=(190,246,246))
    schicht(im,koerper)
    def kopf(L,d):
        hals(d,(172,114,78),(140,88,60)); form(L,ell(32,29,12,14,0.35),HAUT_M,kugel)
        Hh=[(20,14,12),(36,26,20),(56,40,30),(78,58,44)]
        form(L,lambda x,y:(((x-32)/15),(y-17)/9,0) if (((x-32)/14.5)**2+((y-20)/11)**2<=1 and y<=21) else None,Hh,lambda x,y,r:0.5-0.34*r[0]-0.2*r[1])
        d.line([(32,10),(32,20)],fill=(20,14,12))
        d.rectangle([18,19,46,21],fill=O); d.rectangle([19,19,45,20],fill=(226,186,84)); d.line([(19,19),(45,19)],fill=(250,220,130)); d.rectangle([30,17,34,22],fill=O); d.rectangle([31,18,33,21],fill=(56,196,206)); d.point((31,18),fill=(220,255,255))
        d.rectangle([20,22,21,34],fill=(36,26,20)); d.rectangle([43,22,44,36],fill=(20,14,12))
        gesicht(d,(50,30,20),(30,20,16),lippe=(140,50,56),nase=((160,104,72),(218,164,120)),wange=(206,128,104),blick='halb',br='hoch',mnd='laecheln')
        d.line([(23,27),(22,26)],fill=(30,20,16)); d.line([(41,27),(42,26)],fill=(30,20,16)); d.line([(29,38),(35,38)],fill=(188,96,96))
        d.rectangle([19,33,20,36],fill=(226,186,84)); d.rectangle([44,33,45,36],fill=(196,150,56))
    schicht(im,kopf); return fertig(im)
def hedda():
    im=rahmen((110,70,54),(46,30,30))
    def koerper(L,d):
        A=[(34,28,28),(52,42,40),(74,60,54),(98,82,72)]; schulter(L,A,breit=13)
        for s in (-1,1):
            form(L,lambda x,y,s=s:(((x-32)/30),0,0) if rund(x,y,47,14) and s*(x-32)>=13 else None,HAUT_M,lambda x,y,r:0.6-0.4*r[0])
        d.line([(19,47),(45,47)],fill=(116,48,36)); d.line([(19,48),(45,48)],fill=(84,34,28))
    schicht(im,koerper)
    def kopf(L,d):
        hals(d,(172,114,78),(140,88,60)); form(L,ell(32,30,13,14,0.25),HAUT_M,kugel)
        # dunkles, spitz gebundenes Kopftuch mit heller Spitze
        K=[(30,28,36),(46,44,54),(66,64,76),(92,90,104)]
        form(L,lambda x,y:(((x-32)/16),(y-14)/10,0) if kegel(x,y,32,4,23,16,0.6) else None,K,lambda x,y,r:0.58-0.38*r[0]-0.1*r[1])
        d.polygon([(32,4),(35,9),(29,9)],fill=(214,210,206)); d.line([(17,23),(47,23)],fill=O); d.line([(17,22),(47,22)],fill=(92,90,104))
        d.polygon([(46,20),(53,24),(51,31),(46,26)],fill=O); d.polygon([(47,22),(51,25),(50,29),(47,25)],fill=(46,44,54))
        gesicht(d,(46,30,22),(30,22,20),lippe=(130,60,54),nase=((160,104,72),(218,164,120)),y0=1,wange=(206,128,104),blick='schmal',br='streng',mnd='grimmig',brw=2); zug(d,'russ')
        d.point((38,37),fill=(52,42,40)); d.line([(22,39),(24,41)],fill=(60,48,44))
    schicht(im,kopf)
    def zange(L,d):
        d.line([(55,34),(53,63)],fill=O,width=3); d.line([(55,34),(53,63)],fill=(70,72,86)); d.line([(51,34),(53,48)],fill=O,width=3); d.line([(51,34),(53,48)],fill=(96,98,114)); d.rectangle([51,30,55,34],fill=O); d.rectangle([52,31,54,33],fill=(255,150,50)); d.point((52,31),fill=(255,236,150))
    schicht(im,zange); return fertig(im)
def corvin():
    im=rahmen((58,62,84),(22,22,36))
    def koerper(L,d):
        M=[(22,22,30),(36,36,48),(54,54,70),(78,78,98)]; schulter(L,M,breit=13)
        d.rectangle([55,42,57,52],fill=O); d.line([(56,42),(56,52)],fill=(120,110,90)); d.rectangle([51,50,61,62],fill=O); d.rectangle([52,51,60,61],fill=(70,60,44)); d.rectangle([54,53,58,60],fill=(255,196,84)); d.rectangle([55,55,57,59],fill=(255,240,180))
    schicht(im,koerper)
    def kopf(L,d):
        Gh=[(120,116,112),(156,152,146),(188,184,176),(212,208,200),(232,228,220)]
        form(L,ell(32,31,12,13,0.3),Gh,kugel)
        W=[(130,128,128),(164,162,160),(194,192,188),(218,216,212),(238,236,232)]
        form(L,lambda x,y:(((x-32)/13),(y-48)/14,0) if (y>=36 and abs(x-32)<=12-(max(0,y-48))*0.7 and y<=62-abs(x-32)*0.4) else None,W,lambda x,y,r:0.64-0.36*r[0]-0.1*r[1]+(0.08 if (x*3+y)%5==0 else 0))
        for x in (27,32,37): d.line([(x,42),(x+(x-32)//5,56)],fill=(150,148,146))
        d.rectangle([27,37,37,38],fill=(218,216,212)); d.line([(28,40),(36,40)],fill=(110,90,90))
        form(L,lambda x,y:(((x-32)/15),0,0) if ((x<22 or x>42) and 24<=y<=40 and abs(x-32)<=14) else None,W,lambda x,y,r:0.6-0.36*r[0])
        # hoher, spitzer schwarzer Hut mit breiter Krempe
        Ht=[(16,16,22),(28,28,38),(44,44,58),(64,64,82)]
        form(L,lambda x,y:(((x-32)/14),(y-12)/12,0) if kegel(x,y,33,3,22,11.5,0.7,1.5) else None,Ht,lambda x,y,r:0.56-0.4*r[0]-0.08*r[1])
        form(L,lambda x,y:(((x-32)/24),0,0) if (((x-32)/23.0)**2+((y-23)/2.6)**2<=1) else None,Ht,lambda x,y,r:0.6-0.4*r[0]-(0.2 if y>23 else 0))
        d.line([(22,20),(43,20)],fill=(96,70,50))
        ein_auge(d,'hohl',24,30,(255,214,120),-1,weiss=(236,232,226)); ein_auge(d,'hohl',36,30,(255,214,120),1,weiss=(236,232,226))
        d.line([(23,27),(29,28)],fill=(238,236,232),width=2); d.line([(35,28),(41,27)],fill=(218,216,212),width=2)
        d.line([(32,29),(32,35)],fill=(156,152,146)); d.line([(31,30),(31,34)],fill=(232,228,220)); d.rectangle([30,35,34,36],fill=(156,152,146))
        d.line([(22,33),(24,36)],fill=(156,152,146)); d.line([(42,33),(40,36)],fill=(120,116,112))
    schicht(im,kopf); return fertig(im)
NEU={'kael':kael,'kael0':lambda:kael(False),'brenna':brenna,'abt':abt,'zahra':zahra,'hedda':hedda,'corvin':corvin}
NAMEN={'aldric':'Aldric','mira':'Mira','oma':'Grossmutter','varek':'Varek','kael':'Kael','kael0':'Kael','brenna':'Brenna','abt':'Abt Sevrin','zahra':'Zahra','hedda':'Hedda','corvin':'Corvin'}
if __name__=='__main__':
    A=dict(G2.ALLE); A.update(NEU); D={}
    S=Image.new('RGB',(5*236+20,2*262+10),(24,20,30)); dd=ImageDraw.Draw(S)
    for i,(k,f) in enumerate(A.items()):
        im=f(); im.save('items/gesicht2_%s.png'%k); b=io.BytesIO(); im.save(b,'PNG'); D[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
        g=im.resize((216,216),Image.NEAREST); x,y=20+(i%5)*236,12+(i//5)*262; S.paste(g,(x,y),g); dd.text((x+2,y+222),NAMEN[k],fill=(255,236,200))
    json.dump(D,open('items/gesichter.json','w')); S.save('/tmp/gesichter3.png')
