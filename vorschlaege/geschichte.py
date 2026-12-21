# Edo 21.12. 21:36: Bilder für die Geschichts-Erweiterung: Schal (Gegenstand), Dornenhecke, Emriks Grab (ohne und mit Namen), Ernennungstafel
import json,base64,io
from PIL import Image
from chibi import Cv
from makeover import tri,dick
def schal():
    c=Cv(); R='#e0582a'; H='#ff8a4a'; D='#a83420'; G='#8a8088'
    p=c.ell(16,11,9,5,R); c.ell(16,11,5,2.4,'#1a1420',True)                 # Schlaufe
    c.rect(8,13,24,16,R,pid=p); c.px([(9,12),(10,11),(12,9),(14,8)],H); c.line(9,15,23,15,D,True)
    tri(c,(12,15),(18,15),(11,28),R); tri(c,(17,15),(22,15),(23,27),R)       # zwei Enden
    c.line(13,17,12,26,H,True); c.line(20,17,22,25,D,True)
    for x,y in ((10,28),(12,29),(22,27),(24,28),(11,27),(23,26)): c.px([(x,y)],G)   # Ränder grau von alter Asche
    c.px([(15,13),(16,14),(17,13)],D); c.rect(14,13,18,16,D); c.px([(15,14),(16,13)],H)   # Knoten
    return c.img()
def hecke():
    c=Cv(); A='#1e4a2a'; B='#2e6a36'; L='#4a9a48'; D='#12301e'
    for (x,y,rx,ry) in ((8,22,8,9),(24,22,8,9),(16,16,10,11),(7,11,6,7),(25,11,6,7),(16,7,8,6)): c.ell(x,y,rx,ry,A)
    for (x,y,rx,ry) in ((12,12,4,3),(22,17,4,3),(8,20,3,2.5),(18,6,3,2)): c.ell(x,y,rx,ry,B,True)
    for x,y in ((10,10),(13,11),(20,15),(23,16),(7,19),(17,5),(26,9),(5,13)): c.px([(x,y)],L)
    for a,b in (((3,28),(9,17)),((12,30),(15,14)),((20,30),(18,12)),((29,27),(23,15)),((6,8),(12,20)),((26,6),(20,22))): c.line(a[0],a[1],b[0],b[1],'#3a2414',True)
    for x,y in ((6,22),(10,15),(14,24),(17,10),(21,20),(25,24),(8,5),(24,4),(13,18),(19,26)): c.px([(x,y),(x+1,y-1)],'#c8b8a0')   # Dornen
    for x,y in ((9,25),(22,9),(15,20)): c.px([(x,y)],'#c8453a')
    c.rect(0,29,31,31,D,True)
    return c.img()
def grab(name):
    im=Image.new('RGBA',(32,40),(0,0,0,0)); c=Cv(); S='#8a8696'; L='#b8b4c4'; D='#565262'
    c.ell(16,29,13,2.4,'#1a2a1a',True)
    c.ell(16,9,9,8,S); c.rect(7,9,25,27,S); c.rect(7,9,8,27,L,True); c.rect(24,10,25,27,D,True); c.px([(10,4),(12,3),(9,6)],L)
    c.line(20,5,22,11,D,True); c.px([(21,12),(10,22)],D)
    if name:
        # eingemeisselter Name EMRIK, 3x5-Schrift
        Z={'E':['###','#..','##.','#..','###'],'M':['#.#','###','###','#.#','#.#'],'R':['##.','#.#','##.','#.#','#.#'],'I':['#','#','#','#','#'],'K':['#.#','#.#','##.','#.#','#.#']}
        x=8
        for ch in 'EMRIK':
            for j,row in enumerate(Z[ch]):
                for i,v in enumerate(row):
                    if v=='#': c.px([(x+i,8+j)],'#2a2634')
            x+=len(Z[ch][0])+ (1 if ch!='I' else 1)
        c.px([(12,15),(13,15),(18,15),(19,15),(15,15),(16,15)],'#2a2634')
    else:
        c.px([(12,10),(13,10),(18,11),(19,11),(14,13),(15,13),(16,13)],'#6e6a7a')     # verwitterte, unlesbare Spuren
    # verblichener Schal um den Stein geknotet
    F='#b4604a'; FH='#d48a6a'; FD='#7a3a30'
    c.rect(6,18,26,21,F); c.rect(6,18,26,18,FH,True); c.rect(6,21,26,21,FD,True); c.rect(14,18,18,22,FD); c.px([(15,19),(16,19)],FH)
    tri(c,(14,22),(17,22),(12,30),F); c.line(14,23,13,28,FH,True); c.px([(12,30),(13,31)],'#8a8088')
    # Moos, Blumen, Kerze
    c.px([(7,26),(8,27),(9,27),(23,27),(24,26),(25,27)],'#4a8a4a'); c.px([(8,26),(24,27)],'#6ab05a')
    for fx,col in ((4,'#f4f0e0'),(27,'#ffd070'),(21,'#f4f0e0')): c.px([(fx,27),(fx,28)],'#3f7a3a'); c.px([(fx,26)],col); c.px([(fx-1,26),(fx+1,26),(fx,25)],col)
    c.rect(19,24,20,28,'#e8e0cc'); c.px([(19,23)],'#ffcd75' if name else '#3a3640')
    k=c.img(); im.alpha_composite(k,(0,8)); return im
def tafel():
    c=Cv(); S='#6e6a7a'; L='#9a96a8'; D='#3e3a4a'; G='#b8862e'
    c.rect(4,5,27,27,S); c.rect(4,5,27,6,L,True); c.rect(4,5,5,27,L,True); c.rect(26,7,27,27,D,True); c.rect(4,26,27,27,D,True)
    for x,y in ((6,7),(25,7),(6,25),(25,25)): c.px([(x,y)],G)
    tri(c,(13,9),(18,9),(15.5,12),G,True); c.px([(13,8),(15,7),(16,7),(18,8)],G)          # Krone
    for y,(a,b) in zip((14,16,18,20),((8,23),(8,21),(8,23),(8,18))): c.line(a,y,b,y,D,True)
    c.line(8,23,14,23,'#8a3a30',True); c.ell(21,23,2,2,'#8a2a2a',True); c.px([(21,23)],'#c8453a')   # Unterschrift, Siegel
    return c.img()
D={}
for k,im in (('schal',schal()),('hecke',hecke()),('grab',grab(False)),('grabN',grab(True)),('tafel',tafel())):
    b=io.BytesIO(); im.save(b,'PNG'); D[k]=base64.b64encode(b.getvalue()).decode()
json.dump(D,open('items/geschichte.json','w'))
sh=Image.new('RGB',(5*150,180),(60,90,60)); 
for n,k in enumerate(D):
    im=Image.open(io.BytesIO(base64.b64decode(D[k]))); z=im.resize((im.width*4,im.height*4),Image.NEAREST); sh.paste(z,(n*150+10,10),z)
sh.save('/home/claude/test/z.png')
