# Edo 21.12. 23:48: Häuser von aussen neu. Jedes Gebäude hat ein eigenes Gesicht: Dachart, Wand, Schild, Details.
import json,base64,io,random,math
from PIL import Image
W,H=96,112
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ton(c,k): return tuple(max(0,min(255,int(v*k))) for v in c)
def mix(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
OUT=hx('#2a1a14')
class B:
    def __init__(s): s.p={}
    def px(s,x,y,c):
        if 0<=x<W and 0<=y<H: s.p[(int(x),int(y))]=c if not isinstance(c,str) else hx(c)
    def rect(s,x0,y0,x1,y1,c):
        c=hx(c) if isinstance(c,str) else c
        for y in range(int(y0),int(y1)+1):
            for x in range(int(x0),int(x1)+1): s.px(x,y,c)
    def img(s):
        im=Image.new('RGBA',(W,H),(0,0,0,0))
        for (x,y),c in s.p.items(): im.putpixel((x,y),(*c,255))
        o=im.copy()
        for y in range(H):
            for x in range(W):
                if im.getpixel((x,y))[3]: continue
                if any(0<=x+a<W and 0<=y+b<H and im.getpixel((x+a,y+b))[3] for a,b in ((1,0),(-1,0),(0,1),(0,-1))): o.putpixel((x,y),(*OUT,255))
        return o
SCHILD={'amboss':['.........','.#####...','.######..','..####...','...##....','..####...','.######..'],'krug':['.........','.####....','.#..###..','.#..#.#..','.#..###..','.####....','.........'],'karte':['.........','.#######.','.#.....#.','.#.#.#.#.','.#..#..#.','.#######.','.........'],
 'brezel':['.........','..##.##..','.#..#..#.','.#.....#.','..#...#..','...###...','.........'],'aehre':['....#....','...###...','..#.#.#..','...###...','..#.#.#..','....#....','....#....'],'rubin':['.........','...###...','..#####..','.#######.','..#####..','...###...','.........'],
 'buch':['.........','.###.###.','.#.#.#.#.','.#.#.#.#.','.###.###.','....#....','.........'],'schwert':['......#..','.....#...','....#....','.#.#.....','..#......','.#.#.....','.........']}
def haus(st,seed):
    r=random.Random(seed); b=B(); R=hx(st['dach']); art=st.get('art','ziegel'); WD=hx(st.get('holz','#6a4428')); WA=hx(st['wand']); wart=st.get('wandart','fachwerk')
    # --- hinteres Dach, First, vorderes Dach ---
    for y in range(8,18):
        for x in range(6,91): b.px(x,y,ton(R,0.55+0.02*(y-8)))
    for y in range(18,63):
        t=(y-18)/44.0
        for x in range(4,93):
            lf=1.14-0.30*((x-4)/88.0)-0.10*t; c=R
            if art=='ziegel':
                row=(y-18)//6; inr=(y-18)%6; off=(row%2)*4; k=(x+off)%8
                v=1.0+(0.14 if inr==0 else -0.2 if inr==5 else 0)+(-0.16 if k==7 else 0.06 if k==1 and inr<3 else 0)
                if inr>=4 and k in (0,6): v-=0.12
                v*=0.94+0.1*(((row*7+(x+off)//8*13)%5)/4.0)
            elif art=='schiefer':
                row=(y-18)//5; inr=(y-18)%5; off=(row%2)*5; k=(x+off)%10
                v=1.0+(0.12 if inr==0 else -0.22 if inr==4 else 0)+(-0.2 if k==9 else 0)+(0.05 if (k+inr)%7==0 else 0)
                v*=0.92+0.12*(((row*5+(x+off)//10*11)%4)/3.0)
            elif art=='stroh':
                lage=(y-18)//11; inr=(y-18)%11
                v=0.96+0.10*math.sin(x*1.7+lage*2.1)+0.06*((x*7+y*3)%5==0)-(0.26 if inr==10 else 0)+(0.10 if inr==0 else 0)-(0.10 if (x*3+lage)%6==0 else 0)
            else:  # holz
                row=(y-18)//7; inr=(y-18)%7; off=(row%2)*3; k=(x+off)%6
                v=1.0+(0.10 if inr==0 else -0.22 if inr==6 else 0)+(-0.18 if k==5 else 0)+0.05*((x+row)%3==0)
            b.px(x,y,ton(c,v*lf))
    for x in range(4,93): b.px(x,17,ton(R,1.35)); b.px(x,18,ton(R,1.2)); b.px(x,19,ton(R,0.8))            # First
    if art=='stroh':
        for x in range(4,93,5): b.px(x,17,ton(WD,1.2)); b.px(x,16,ton(WD,0.9))                               # Firststangen
    for y in range(10,63):                                                                                   # Ortgang-Bretter
        for x,k in ((4,1.15),(5,0.95),(6,0.7),(90,1.0),(91,0.85),(92,0.6)): b.px(x,y,ton(WD,k))
    for x in range(4,93): b.px(x,62,ton(R,0.5)); b.px(x,63,ton(R,0.38))                                      # Traufe
    # --- Kamin ---
    cx=st.get('kamin',68); cw=st.get('kaminb',12); ZG=hx(st.get('kaminf','#9a5a48'))
    for y in range(3,26):
        for x in range(cx,cx+cw):
            v=1.05-0.3*((x-cx)/cw); 
            if (y%4)==0 or ((x+((y//4)%2)*3)%6)==0: v-=0.25
            b.px(x,y,ton(ZG,v))
    b.rect(cx-1,1,cx+cw,3,'#3a3f4e'); b.rect(cx-1,1,cx+cw,1,'#8b93a3'); b.rect(cx+3,2,cx+cw-4,3,'#1a1414')
    for x in range(cx,cx+cw): b.px(x,26,ton(R,0.45))
    # --- Gaube ---
    if st.get('gaube'):
        gx=41
        for y in range(30,50):
            w=max(0,(y-30)) if y<37 else 7
            for x in range(gx+7-w,gx+7+w+1): b.px(x,y,ton(R,1.15-0.25*((x-gx)/14.0)) if y<38 else ton(WA,0.95))
        b.rect(gx+3,39,gx+11,47,ton(WD,0.8)); b.rect(gx+4,40,gx+10,46,'#7ab0d8'); b.rect(gx+7,40,gx+7,46,ton(WD,0.8)); b.px(gx+5,41,hx('#d8f0ff')); b.px(gx+6,42,hx('#d8f0ff'))
        for x in range(gx,gx+15): b.px(x,50,ton(R,0.5))
    # --- Wand ---
    for y in range(64,103):
        for x in range(8,89):
            v=1.0-0.22*max(0,(70-y))/6.0-0.06*((x-8)/80.0)
            c=WA
            if wart=='stein':
                row=(y-64)//6; off=(row%2)*5; k=(x+off)%10; v+=(-0.2 if (y-64)%6==5 or k==9 else 0.05 if (y-64)%6==0 else 0); v*=0.93+0.12*(((row*3+(x+off)//10*7)%4)/3.0)
            elif wart=='holz':
                v+=(-0.2 if (y-64)%6==5 else 0.06 if (y-64)%6==0 else 0)+(-0.1 if (x*5+((y-64)//6)*17)%23==0 else 0)
            else:
                v+=0.03*(((x*13+y*7)%11)==0)-0.03*(((x*7+y*11)%13)==0)
            b.px(x,y,ton(c,v))
    if wart=='fachwerk':
        for x in (8,9,29,30,65,66,87,88):
            for y in range(64,103): b.px(x,y,ton(WD,1.05 if x%2==0 else 0.8))
        for x in range(8,89): b.px(x,64,ton(WD,0.6)); b.px(x,65,ton(WD,0.9)); b.px(x,72,ton(WD,0.95)); b.px(x,73,ton(WD,0.7))
        for k in range(0,20):                                                                               # Streben
            b.px(10+k,96-k*1.15,ton(WD,0.9)); b.px(11+k,96-k*1.15,ton(WD,0.7)); b.px(86-k,96-k*1.15,ton(WD,0.9)); b.px(85-k,96-k*1.15,ton(WD,0.7))
    # Sockel
    for y in range(98,104):
        for x in range(8,89):
            k=(x+((y-98)//3%2)*4)%8; b.px(x,y,ton(hx('#8a8696'),1.0-0.2*(k==7)-0.18*((y-98)%3==2)+0.1*((y-98)%3==0)-0.1*((x-8)/80.0)))
    # --- Fenster mit Läden und Blumenkasten ---
    LA=hx(st.get('laden','#3e7a4a')); BL=hx(st.get('blume','#e04050'))
    for fx in (13,69):
        b.rect(fx,76,fx+14,91,ton(WD,0.7)); b.rect(fx+1,77,fx+13,90,'#7ab0d8')
        for y in range(77,91):
            for x in range(fx+1,fx+14): b.px(x,y,mix(hx('#5a90c0'),hx('#a8d4f0'),max(0,min(1,((x-fx)+(90-y))/26.0))))
        b.rect(fx+7,77,fx+7,90,ton(WD,0.75)); b.rect(fx+1,83,fx+13,83,ton(WD,0.75))
        for k in range(3): b.px(fx+2+k,79-k+2,hx('#e8f8ff')); b.px(fx+9+k,86-k+2,hx('#e8f8ff'))
        for sx in (fx-4,fx+15):
            for y in range(76,92):
                for x in range(sx,sx+4): b.px(x,y,ton(LA,1.1-0.15*(x-sx)-(0.25 if y in (76,91) or (y-76)%4==3 else 0)))
        b.rect(fx-1,92,fx+15,95,ton(WD,1.0)); b.rect(fx-1,95,fx+15,95,ton(WD,0.6)); b.rect(fx-1,92,fx+15,92,hx('#3a7a3a'))
        for x in range(fx,fx+15,3): b.px(x,91,hx('#4a9a48')); b.px(x+1,90,BL); b.px(x+1,91,ton(BL,0.8))
    # --- Tür ---
    TD=hx(st.get('tuer','#7a4a2a'))
    b.rect(38,73,57,103,ton(WD,0.6)); 
    for y in range(75,104):
        for x in range(40,56):
            if y<78 and (x<42+ (77-y) or x>53-(77-y)): continue
            b.px(x,y,ton(TD,1.1-0.2*((x-40)/16.0)-(0.22 if (x-40)%4==3 else 0)-(0.12 if y in (84,96) else 0)))
    b.rect(40,84,55,84,ton(hx('#3a3f4e'),1.0)); b.rect(40,96,55,96,ton(hx('#3a3f4e'),1.0)); b.px(52,90,hx('#ffd070')); b.px(52,91,hx('#c89a3c')); b.px(53,90,hx('#ffe8a0'))
    b.rect(35,104,60,107,hx('#a8a4b4')); b.rect(35,104,60,104,hx('#d0ccd8')); b.rect(35,107,60,107,hx('#6a6676'))
    # --- Schild ---
    sc=st.get('schild')
    if sc:
        sx=59; b.rect(sx,69,sx+10,69,'#2a2a34'); b.px(sx+2,70,hx('#2a2a34')); b.px(sx+8,70,hx('#2a2a34'))
        b.rect(sx,71,sx+10,79,ton(WD,0.6)); b.rect(sx+1,72,sx+9,78,hx(st.get('schildf','#e8d8a8')))
        for j,row in enumerate(SCHILD[sc]):
            for i,ch in enumerate(row):
                if ch=='#': b.px(sx+1+i,72+j,hx(st.get('schildz','#5a3a20')))
    # --- Besonderes ---
    for e in st.get('extra',[]):
        if e=='efeu':
            for k in range(46): x=10+r.randint(0,9)+ (k%3); y=66+r.randint(0,30); b.px(x,y,hx('#3a7a3a' if k%3 else '#5aa848'))
        if e=='laterne':
            b.rect(33,78,35,78,'#2a2a34'); b.rect(33,79,35,84,'#3a3f4e'); b.rect(34,80,34,83,'#ffd070'); b.px(34,81,hx('#fff6c0'))
        if e=='heu':
            for y in range(96,104):
                for x in range(74,88): b.px(x,y,ton(hx('#d8b048'),1.1-0.25*((y-96)/8.0)-0.15*((x*3+y)%4==0)))
            b.rect(74,99,87,99,'#8a6a2a')
        if e=='fass':
            for y in range(94,104):
                for x in range(11,19): b.px(x,y,ton(hx('#8a5a34'),1.15-0.3*((x-11)/8.0)-(0.3 if y in (96,101) else 0)))
        if e=='moos':
            for k in range(60): x=r.randint(5,91); y=r.randint(20,60); b.px(x,y,ton(hx('#5a8a4a'),0.9+0.3*r.random()))
        if e=='glut':
            b.rect(cx+3,2,cx+cw-4,3,'#ff8a3a')
    return b.img()
ST={
 'house':dict(dach='#c8553a',art='ziegel',wand='#ecdcb4',laden='#3e7a4a',blume='#e04050',schild='rubin',schildz='#2e8a4a',gaube=True,extra=['laterne','fass']),             # Oswins Laden
 'home': dict(dach='#3e8a8a',art='schiefer',wand='#d8d0b8',laden='#7a5a8a',blume='#ffcd75',kamin=18,schild='buch',extra=['efeu']),                                        # Aldrics Haus
 'h3':   dict(dach='#54566a',art='schiefer',wand='#9a96a6',wandart='stein',laden='#5a3a2a',blume='#e0b040',kaminb=16,kamin=66,kaminf='#6a6272',schild='amboss',schildz='#2a2a34',extra=['glut']),   # Schmiede
 'h4':   dict(dach='#c8963c',art='ziegel',wand='#efe2c4',laden='#8a2e3a',blume='#e04050',schild='krug',gaube=True,extra=['laterne','fass']),                              # Gasthaus
 'h5':   dict(dach='#4a8a4a',art='holz',wand='#e4dcc4',laden='#2e5a8a',blume='#ffffff',schild='karte',schildz='#2e5a8a',extra=['efeu']),                                  # Miras Kartenstube
 'h6':   dict(dach='#c8708a',art='ziegel',wand='#f4e8d4',laden='#c89a3c',blume='#ffffff',kaminb=14,schild='brezel',schildz='#8a4a1a'),                                    # Bäckerei
 'h7':   dict(dach='#c8a850',art='stroh',wand='#9a6a3e',wandart='holz',laden='#5a3a20',blume='#ffcd75',schild='aehre',schildz='#8a6a1a',extra=['heu']),                   # Bauernhof
 'h8':   dict(dach='#4a6aa8',art='holz',wand='#e2dac8',laden='#a83a3a',blume='#e04050',schild='schwert',schildz='#4a5a6a',extra=['moos']),                                # Kaels Hütte
}
out={}; sh=Image.new('RGBA',(4*200,2*232),(88,150,70,255))
for i,(k,st) in enumerate(ST.items()):
    im=haus(st,i*13+5); b=io.BytesIO(); im.save(b,'PNG'); out[k]=base64.b64encode(b.getvalue()).decode(); z=im.resize((192,224),0); sh.paste(z,((i%4)*200+4,(i//4)*232+4),z)
json.dump(out,open('items/haeuser.json','w')); sh.save('haeuser.png')
