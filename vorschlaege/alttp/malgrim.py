from common import *
mat('dface','#5a5262'); mat('armor','#555066',True); mat('armor2','#3e3a4c',True); mat('swordb','#3a3444',True)
def malgrim(a,s):
    setres(128); c=64
    ey='#6a6070' if s else '#ffa030'; sig='#5a4050' if s else '#ff7a20'
    def sword(hx,hy,tx,ty):
        dx,dy=tx-hx,ty-hy; Ln=math.hypot(dx,dy); ux,uy=dx/Ln,dy/Ln; px_,py_=-uy,ux
        b0=(hx+ux*5,hy+uy*5); 
        o=[P([(b0[0]+px_*4.2,b0[1]+py_*4.2),(tx-ux*8+px_*3.8,ty-uy*8+py_*3.8),(tx,ty),(tx-ux*8-px_*3.8,ty-uy*8-py_*3.8),(b0[0]-px_*4.2,b0[1]-py_*4.2)],'swordb',R=3),C(b0[0],b0[1],tx-ux*6,ty-uy*6,0.6,0.6,'#1a1420',flat=1,ol=0,raw=1),
           C(hx+ux*4+px_*7,hy+uy*4+py_*7,hx+ux*4-px_*7,hy+uy*4-py_*7,1.8,1.8,'armor',flat=1,lv=3),
           C(hx-ux*5,hy-uy*5,hx+ux*3,hy+uy*3,1.4,1.4,'leather',flat=1,lv=2),E(hx-ux*7,hy-uy*7,2.2,2.2,'gold',R=2)]
        if not s:
            for k in range(7):
                t=0.16+k*0.11; x=hx+dx*t; y=hy+dy*t; o.append(D(x+px_*1.2,y+py_*1.2,'#ff8a30')); o.append(D(x+ux+px_*1.2,y+uy+py_*1.2,'#ffd070')); o.append(D(x-px_*1.2+ux*0.5,y-py_*1.2+uy*0.5,'#ff6a20'))
        return o
    if a:
        arm=[C(86,56,94,46,6,5.5,'armor'),C(94,46,96,38,5.5,5,'armor2'),E(96,34,4.6,4.4,'armor2',R=3)]
        sw=sword(96,34,118,0)
    else:
        arm=[C(88,58,94,72,6,5.5,'armor'),C(94,72,96,80,5.5,5,'armor2'),E(96,84,4.6,4.4,'armor2',R=3)]
        sw=sword(97,84,102,127)
    flames=[] if s else [P([(c-9,28),(c-12,14),(c-6,20),(c-4,6),(c,16),(c+4,6),(c+6,20),(c+12,14),(c+9,28)],'#ff6a18',raw=1),P([(c-6,28),(c-6,19),(c-3,22),(c,12),(c+3,22),(c+6,19),(c+6,28)],'#ffc040',raw=1),P([(c-3,28),(c,20),(c+3,28)],'#fff0a0',raw=1)]
    return batwing(50,48,48,50,'wing','wingbone',side=-1)+batwing(78,48,48,50,'wing','wingbone',side=1)+[
     P([(46,48),(82,48),(104,122),(84,116),(64,122),(44,116),(24,122)],'cape',R=10),
     L(34,110,40,96,'#5a0c14',0.5),L(94,110,88,96,'#5a0c14',0.5),
     # Beine
     C(56,90,54,112,7,6,'armor2',mi=1),E(55,100,6,5.5,'armor',mi=1,R=4),P([(55,95),(51,101),(59,101)],'steel',flat=1,lv=3,mi=1),
     P([(44,112),(64,112),(64,122),(42,122)],'armor',mi=1,R=3),L(44,121,62,121,'#201820'),
     # Schurz
     P([(44,82),(84,82),(88,98),(76,96),(64,100),(52,96),(40,98)],'armor',R=5),
     P([(58,84),(70,84),(70,104),(64,108),(58,104)],'cape',R=4),
     # Brustpanzer
     P([(42,48),(86,48),(82,74),(74,86),(54,86),(46,74)],'armor',R=12),
     L(c,50,c,84,'#1e1a24',0.5),L(43,49,85,49,'#e0b040',0.6),L(46,74,54,86,'#e0b040',0.6),L(82,74,74,86,'#e0b040',0.6),
     E(c,64,9,9,'armor2',R=4),E(c,64,7,7,'#1a0c10',flat=1,ol=0,raw=1),E(c,64,4.4,4.4,sig,flat=1,ol=0,raw=1),
    ]+([] if s else [L(c,57,c,71,'#ffb060',0.5),L(c-7,64,c+7,64,'#ffb060',0.5),E(c,64,2,2,'#fff0c0',flat=1,ol=0,raw=1)])+[
     C(48,52,56,58,0.6,0.6,'gold',flat=1,lv=3,ol=0,mi=1),
     P([(46,82),(82,82),(82,88),(46,88)],'leather',R=3),P([(58,81),(70,81),(69,89),(59,89)],'gold',R=3),D(c,85,'#ff7a20'),
     # Schulterplatten mit Stacheln
    ]+spikes(42,52,10,5,9,'bone',w=2.6,ph=-2.8)+spikes(86,52,10,5,9,'bone',w=2.6,ph=-1.0)+[
     E(42,52,12,10,'armor',R=8),E(86,52,12,10,'armor',R=8),C(32,56,52,56,0.7,0.7,'gold',flat=1,lv=3,ol=0),C(76,56,96,56,0.7,0.7,'gold',flat=1,lv=3,ol=0),
     # linker Arm
     C(38,60,34,74,6,5.5,'armor'),C(34,74,33,82,5.5,5,'armor2'),E(33,86,4.6,4.4,'armor2',R=3),P([(28,74),(22,70),(28,80)],'steel',flat=1,lv=3),
    ]+arm+sw+flames+[
     # Kopf
     C(57,28,46,20,3.4,2.6,'horn',mi=1),C(46,20,48,6,2.6,0.8,'horn',mi=1),
     P([(56,36),(48,32),(55,40)],'dface',flat=1,lv=2,mi=1),
     E(c,34,10,11,'dface',R=8),
     P([(c-11,30),(c-5,32),(c,30),(c+5,32),(c+11,30),(c+11,26),(c+5,24),(c,22),(c-5,24),(c-11,26)],'armor2',R=4),
     P([(c-8,32.5),(c-1,35),(c-1,36.4),(c-8,34)],'#1a1018',raw=1),P([(c+8,32.5),(c+1,35),(c+1,36.4),(c+8,34)],'#1a1018',raw=1),
    ]+face_eyes(c,36.6,4,ey,s,1.4)+[
     P([(c-5,41),(c+5,41),(c+4,45),(c-4,45)],'#200606',raw=1),D(c-4,41.5,'#fff0d8'),D(c+4,41.5,'#fff0d8'),D(c-1.5,44.5,'#fff0d8'),D(c+1.5,44.5,'#fff0d8'),
     E(c,47,10,2.6,'armor',flat=1,lv=2)]
if __name__=='__main__':
    o=[render(malgrim(a,s),shadow=(64,122,28,4)) for a,s in [(0,0),(0,1),(1,0)]]; o[1]=stunify(o[1]); show(o,'malgrim.png')
