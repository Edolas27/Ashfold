# Kaels Bett neu (Edo 24.12. 14:57, Nacharbeit Einrichtung): gleiches Feld und gleiche Grösse wie bisher, aber im Stil der neuen Möbel (eng.py).
# Die sechs Bilder des Aufstehens (schläft, atmet, wach, sitzt, Beine über der Kante, leeres Bett) werden neu zusammengesetzt:
# neues Bett darunter, Kael aus den bisherigen Bildern (items/aufstehen.png) darüber. Kael bleibt Pixel für Pixel an seinem Platz,
# damit das Übermalen des Schals in 23b-anfang.js weiter stimmt. Schreibt den Bildstreifen in 23b-anfang.js und src/23zx-bett.js (Bettkachel).
import re,base64,io
from truhen import mal
from PIL import Image
WD='#8a5a30'; WD2='#5a3a1a'; WD3='#a8703a'
def bett(art):
    def f(R,Pp,Ee,Cc,Gg):
        o=[R(1,9,31,37,WD,'wood'),R(3,10,29,35,'#e6dcc8','cloth'),Ee(16,14.5,10,4.2,'#f6f2e8','cloth')]
        if art=='voll': o+=[R(3,21,29,35,'#b0322c','cloth'),R(3,21,29,24.4,'#d05a48','cloth')]
        elif art=='halb': o+=[R(3,27,29,35,'#b0322c','cloth'),R(3,27,29,30,'#d05a48','cloth')]
        else: o+=[R(3,29,29,35,'#b0322c','cloth'),Ee(16,29.4,13,2.6,'#d05a48','cloth'),Cc(6,19,26,24,0.5,[206,196,176],flat=1)]
        o+=[R(1,34.4,31,38,WD2,'wood'),R(0.5,2,31.5,11,WD3,'wood'),R(3,4,29,8.4,WD,'wood',1),Ee(3,2.6,2.2,2.2,WD3,'wood'),Ee(29,2.6,2.2,2.2,WD3,'wood')]
        return o
    return mal(32,50,f)
if __name__=='__main__':
    alt=Image.open('items/aufstehen.png').convert('RGBA'); F=[alt.crop((i*32,0,i*32+32,50)) for i in range(6)]
    leer=F[5].load(); hell={leer[x,y][:3] for x in range(32) for y in range(50) if leer[x,y][3]>0 and min(leer[x,y][:3])>170}
    B={a:bett(a) for a in ('voll','halb','offen')}
    plan=[('voll',22),('voll',22),('voll',22),('halb',28),('offen',50),('offen',0)]
    neu=Image.new('RGBA',(192,50))
    for i,(a,bis) in enumerate(plan):
        im=B[a].copy(); q=im.load(); p=F[i].load()
        for y in range(bis):
            for x in range(32):
                c=p[x,y]
                if i<3 and c[0]>120 and c[1]<70 and c[2]<90: continue        # Reste der alten roten Decke neben dem Kopf
                if c[3]>0 and c!=leer[x,y] and c[:3] not in hell: q[x,y]=c
        neu.paste(im,(i*32,0))
    neu.save('items/aufstehen_neu.png'); b=io.BytesIO(); neu.save(b,'PNG'); b64=base64.b64encode(b.getvalue()).decode()
    p='/home/claude/ashfold-src/src/23b-anfang.js'; s=open(p,encoding='utf8').read()
    s2,n=re.subn(r"(redraw\(AUFST,c\);AUFST\._ok=1;\};im\.src='data:image/png;base64,)[A-Za-z0-9+/=]+(')",lambda m:m.group(1)+b64+m.group(2),s); assert n==1
    open(p,'w',encoding='utf8').write(s2)
    b=io.BytesIO(); B['voll'].save(b,'PNG')
    open('/home/claude/ashfold-src/src/23zx-bett.js','w',encoding='utf8').write("/* Edo 24.12. 14:57: Kaels Bett im Stil der neuen Möbel. ERZEUGT von vorschlaege/bett.py, nicht von Hand ändern.\n   Die Bettkachel '9' (gemachtes Bett) zeigt dasselbe Bett wie die Bilder des Aufstehens in 23b-anfang.js. */\n{const o=OBJ['9'],im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(o,c);o._oy2=-3;};im.src='data:image/png;base64,"+base64.b64encode(b.getvalue()).decode()+"';}\n")
    Z=6; S=Image.new('RGB',(192*Z,100*Z+10),(150,110,70))
    for k,im in enumerate((alt,neu)): qq=im.resize((192*Z,50*Z),Image.NEAREST); S.paste(qq,(0,k*(50*Z+10)),qq)
    S.save('/tmp/bett.png'); print('ok')
