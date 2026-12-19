from common import *
mat('dscale','#3a3646',True); mat('dscale2','#2c2834',True); mat('dwing','#9a2a28')
def drache(f,s=0):
    setres(128); c=64
    ey='#6a6070' if s else '#ffb030'
    tail=[C(74,104,96,114,6,4,'dscale2'),C(96,114,114,104,4,2,'dscale2'),P([(112,100),(124,98),(116,108)],'horn',flat=1,lv=2)]+[P([(x-2,y),(x,y-5),(x+2,y)],'horn',flat=1,lv=3) for x,y in [(80,104),(88,108),(96,109),(104,106)]]
    return batwing(54,52,56,58,'dwing','wingbone',up=f,side=-1)+batwing(74,52,56,58,'dwing','wingbone',up=f,side=1)+tail+[
     # Beine
     E(48,96,10,12,'dscale',mi=1,R=8),C(46,104,44,116,5.5,4.5,'dscale',mi=1),P([(34,116),(52,116),(54,122),(32,122)],'dscale2',mi=1,R=3),
     *[D(x,122,'#f0e4c8') for x in (33,37,41,45,83,87,91,95)],
     # Körper
     E(c,76,18,24,'dscale',R=14),
     E(c,80,10.5,19,'belly',R=8),
     *[L(c-9+abs(y-80)*0.25,y,c+9-abs(y-80)*0.25,y,'#6a1410',0.45) for y in (66,72,78,84,90)],
     # Arme
     C(48,66,40,78,4.6,3.8,'dscale',mi=1),C(40,78,42,88,3.8,3,'dscale',mi=1),*[C(40+k*2.4,89,39+k*2.8,94,0.9,0.4,'horn',flat=1,lv=3,ol=0) for k in range(3)],
     *[C(88-k*2.4,89,89-k*2.8,94,0.9,0.4,'horn',flat=1,lv=3,ol=0) for k in range(3)],
     # Hals
     C(c,58,c,38,8,6.5,'dscale',R=6),C(c,60,c,48,4,3.4,'belly',flat=1,lv=2),
     P([(c+7,52),(c+12,48),(c+7,46)],'horn',flat=1,lv=2,mi=1),P([(c+6,44),(c+11,40),(c+6,39)],'horn',flat=1,lv=2,mi=1),
     # Kopf
     C(58,24,48,14,3.4,2.6,'horn',mi=1),C(48,14,51,2,2.6,0.8,'horn',mi=1),P([(56,30),(46,27),(54,34)],'dscale2',flat=1,lv=2,mi=1),
     E(c,29,11.5,10,'dscale',R=8),
     E(c,39,8.5,6.5,'dscale',R=5),
     P([(c-7,40),(c+7,40),(c+5,45),(c-5,45)],'#3a0808',raw=1),L(c-7,40,c+7,40,'#120c14',0.5),
     D(c-5,41,'#fff0d8'),D(c-2.5,41,'#fff0d8'),D(c+2.5,41,'#fff0d8'),D(c+5,41,'#fff0d8'),D(c-4,44.2,'#fff0d8'),D(c+4,44.2,'#fff0d8'),
     D(c-2.5,35.5,'#120c14'),D(c+2.5,35.5,'#120c14'),
     P([(c-10,25),(c-3,28),(c-3,29.4),(c-10,27.4)],'#140c16',raw=1),P([(c+10,25),(c+3,28),(c+3,29.4),(c+10,27.4)],'#140c16',raw=1),
    ]+face_eyes(c,29.5,5.5,ey,s,1.5)+([] if s else [E(c-10,40,2,1.4,'#a0a0a8',flat=1,ol=0,raw=1),E(c+11,37,1.6,1.2,'#a0a0a8',flat=1,ol=0,raw=1)])
if __name__=='__main__':
    o=[render(drache(f),shadow=(64,122,32,4)) for f in (0,1)]; show(o,'drache.png')
