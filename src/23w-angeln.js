/* ---------------- Edo 21.12. 11:09: Angeln neu – richtige Grafik, mehr Spiel, und man fängt wirklich etwas ----------------
   Vorher: blauer Balken, Schwimmer, einmal im richtigen Moment drücken.
   Neu: Unterwasser-Schnittbild mit Steg, Schilf, Wasserpflanzen und schwimmenden Fischen.
     1) Auswerfen und Haken führen: Taste halten = Haken steigt, loslassen = er sinkt. Die Fische ziehen in verschiedenen Tiefen vorbei; berührt einer den Köder, beisst er an.
     2) Drill: Die Rolle hat ein grünes Feld (halten = nach rechts, loslassen = nach links). Der Fisch zerrt hin und her; solange er im Feld ist, kommt er näher, sonst reisst er sich los.
     3) Fang: Der Fisch wird gross gezeigt, mit Name und Länge; Rekorde werden gemerkt, der Fischer zahlt je nach Art und Grösse.
   Arten: Moorgrundel (klein, leicht), Schilfbarsch, Aschkarpfen (gross, schwer), Goldschuppe (selten, wild) – und ab und zu ein alter Stiefel.
   Die Flasche nach fünf Fischen bleibt (Stiefel zählen nicht). Zustand: S.angel (S.fish wird nicht mehr benutzt). */
const AN_ART=[
 {id:'grundel',name:'Moorgrundel',cm:[12,22],lohn:[10,18],wild:0.55,tempo:16,tiefe:[58,80],f:['#3a4a2a','#6a7a3a','#a8b060','#e8e0a0'],form:0,oft:5},
 {id:'barsch',name:'Schilfbarsch',cm:[20,38],lohn:[18,30],wild:0.85,tempo:24,tiefe:[40,70],f:['#2a4a3a','#4a8a5a','#8ac878','#f0e8b0'],form:1,oft:4},
 {id:'karpfen',name:'Aschkarpfen',cm:[40,72],lohn:[30,48],wild:1.15,tempo:14,tiefe:[62,84],f:['#3a3038','#6a5a60','#a8989a','#e0d0c0'],form:2,oft:2},
 {id:'gold',name:'Goldschuppe',cm:[30,55],lohn:[60,90],wild:1.6,tempo:34,tiefe:[34,80],f:['#8a5a14','#e0a83c','#ffd878','#fff4c8'],form:1,oft:0.6},
 {id:'stiefel',name:'Alter Stiefel',cm:[28,28],lohn:[2,2],wild:0.3,tempo:7,tiefe:[82,86],f:['#2a1a10','#4a3020','#6a4830','#86603c'],form:3,oft:1.2}];
/* Fischbilder: 2 Schwanzstellungen, nach rechts schauend. form 0 schlank, 1 hochrückig mit Streifen, 2 gross und rund, 3 Stiefel */
const AN_BILD=AN_ART.map(a=>[0,1].map(fr=>{const c=a.f.map(hx3),W=a.form===2?44:a.form===0?28:36,H=a.form===2?24:a.form===0?12:18;return pixArt(W,H,(i,j)=>{const O=hx3('#141018');
  if(a.form===3){const sch=i>=12&&i<=22&&j>=1&&j<=12,fuss=j>=10&&j<=16&&i>=4&&i<=22,soh=j>=16&&j<=17&&i>=3&&i<=23;if(!sch&&!fuss&&!soh)return null;if(soh)return O;const rand=(sch&&(i===12||i===22||j===1))||(fuss&&(i===4||(j===10&&i<12)));if(rand)return O;if(j===4||j===7)return c[1];return i<10?c[3]:(i+j)%5===0?c[1]:c[2];}
  const cx=W*0.58,cy=H/2-0.5,rx=W*0.34,ry=H*0.42,x=(i-cx)/rx,y=(j-cy)/ry,d=x*x+y*y;const tx=i-(cx-rx-1),sw=fr?1.5:-1.5;
  const schwanz=tx<=1&&tx>=-W*0.2&&Math.abs(j-cy-(tx<-2?sw:0))<=Math.max(1.2,(-tx)*0.85+1);
  const flo=a.form>0&&j<cy-ry*0.7&&i>cx-rx*0.5&&i<cx+rx*0.3&&j>cy-ry-2.5+Math.abs(i-(cx-rx*0.1))*0.25;
  const bfl=j>cy+ry*0.55&&j<cy+ry+1.5&&i>cx-1&&i<cx+rx*0.35;
  if(d>1.25&&!schwanz&&!flo&&!bfl)return null;const innen=d<=1;if(!innen&&!schwanz&&!flo&&!bfl)return O;
  if(schwanz&&!innen){const r2=Math.abs(j-cy-(tx<-2?sw:0))>Math.max(0.4,(-tx)*0.85);return r2||tx<=-W*0.2+1?O:c[1];}
  if((flo||bfl)&&!innen)return (j<=cy-ry-1.5||j>=cy+ry+1)?O:c[1];
  if(Math.hypot(i-(cx+rx*0.62),j-(cy-ry*0.25))<1.1)return O;if(Math.hypot(i-(cx+rx*0.62)+0.6,j-(cy-ry*0.25)+0.6)<0.6)return [255,255,255];
  if(a.form===1&&Math.abs(((i-cx)/3.2)%2)<0.5&&y<0.35&&y>-0.75&&x<0.55)return c[0];
  if(y>0.4)return c[3];if(y<-0.5)return c[0];return ((i*3+j*5)%7===0)?c[1]:c[2];});}));
const AN_KRAUT=[0,1].map(v=>pixArt(16,40,(i,j)=>{const c=['#12301e','#1e4a2a','#2e6a36'].map(hx3),w=Math.sin(j*0.32+v*1.7)*2.2,m=7.5+w+(v?1:-1)*(39-j)*0.05,d=Math.abs(i-m),b=1.2+(j/39)*1.6;if(d>b)return null;if(j%7===3&&d<b+1&&i>m)return c[2];return d>b-1?c[0]:c[1];}));
let AN_HALT=false;
if(typeof view!=='undefined'){view.addEventListener('pointerdown',()=>{AN_HALT=true;if(typeof S!=='undefined'&&S&&S.angel)pressed.a=true;});const los=()=>{AN_HALT=false;};view.addEventListener('pointerup',los);view.addEventListener('pointercancel',los);addEventListener('blur',los);}
function anHalt(){return !!(keys.a||AN_HALT);}
function anWahl(){let s=0;for(const a of AN_ART)s+=a.oft;let r=Math.random()*s;for(let i=0;i<AN_ART.length;i++){r-=AN_ART[i].oft;if(r<=0)return i;}return 0;}
function anFisch(k){const a=AN_ART[k],re=Math.random()<0.5,gr=Math.random();return {k,x:re?-22:222,y:a.tiefe[0]+Math.random()*(a.tiefe[1]-a.tiefe[0]),v:(re?1:-1)*a.tempo*(0.8+Math.random()*0.5),gr,ph:Math.random()*6};}
function angelStart(){S.angel={ph:'haken',t:0,hy:44,fi:[anFisch(anWahl()),anFisch(anWahl()),anFisch(0)],neu:1.6,bl:[],zeit:0};sfx('plop');}
QUEST.fischer=function(e){const F=S.flags,P=S.p;if(!F['q:fisch2']){F['q:fisch']=1;F['q:fisch2']=1;showMsg(['Willst du angeln? Zehn Rubine pro Wurf. Ich zeig dir, wie es geht.','Halte {A} gedrückt, dann steigt der Haken. Lass los, dann sinkt er. Führ den Köder vor das Maul eines Fisches.','Beisst einer an, beginnt der Drill: Halte den Fisch im grünen Feld der Rolle, bis er am Steg ist. Je grösser der Fisch, desto mehr zahle ich. Sprich mich wieder an, wenn du bereit bist.']);return;}
  if(P.rupees<10){showMsg('Zehn Rubine pro Wurf, Junge. Ohne Rubine kein Köder.');return;}P.rupees-=10;angelStart();};
function fishUpdate(dt){const A=S.angel;if(!A)return false;const F=S.flags,halt=anHalt();A.t+=dt;A.zeit+=dt;pressed.a=false;
  for(const b of A.bl){b.y-=dt*(8+b.s*4);b.x+=Math.sin(A.t*3+b.s*9)*dt*3;}A.bl=A.bl.filter(b=>b.y>31);if(Math.random()<dt*2.2)A.bl.push({x:10+Math.random()*180,y:92,s:Math.random()});
  if(A.ph==='haken'){A.hy=Math.max(34,Math.min(86,A.hy+(halt?-30:22)*dt));
    A.neu-=dt;if(A.neu<=0&&A.fi.length<4){A.fi.push(anFisch(anWahl()));A.neu=1.4+Math.random()*1.8;}
    for(const f of A.fi){const a=AN_ART[f.k];f.x+=f.v*dt;f.yy=f.y+Math.sin(A.t*1.6+f.ph)*2.5;
      /* Fische werden vom Köder leicht angezogen, wenn er nah ist */
      const mx=f.x+(f.v>0?9:-9),dx=100-mx,dy=A.hy+3-f.yy;if(Math.abs(dx)<26&&Math.abs(dy)<14&&dx*f.v>0)f.y+=Math.sign(dy)*dt*5;
      if(Math.abs(dx)<4&&Math.abs(dy)<4.5){A.ph='biss';A.t=0;A.f=f;A.fi=A.fi.filter(o=>o!==f);sfx('bite');S.shake=Math.max(S.shake||0,0.12);break;}}
    A.fi=A.fi.filter(f=>f.x>-30&&f.x<230);
    if(A.zeit>40){S.angel=null;showMsg('Der Fischer zieht die Angel ein. «Heute beissen sie nicht. Den Wurf schenk ich dir.»');gain(10);}
    return true;}
  if(A.ph==='biss'){if(A.t>0.7){const a=AN_ART[A.f.k];A.ph='drill';A.t=0;A.zone=40;A.zv=0;A.fp=50;A.ziel=50;A.zt=0;A.fort=0.3;A.breite=a.form===3?40:Math.max(20,34-a.wild*6-A.f.gr*5);}return true;}
  if(A.ph==='drill'){const a=AN_ART[A.f.k],wild=a.wild*(0.85+A.f.gr*0.4);
    A.zv+=((halt?1:-1)*260-A.zv*5)*dt;A.zone+=A.zv*dt;if(A.zone<0){A.zone=0;A.zv=0;}if(A.zone>100-A.breite){A.zone=100-A.breite;A.zv=0;}
    A.zt-=dt;if(A.zt<=0){A.ziel=8+Math.random()*84;A.zt=(0.5+Math.random()*1.1)/wild;}A.fp+=(A.ziel-A.fp)*Math.min(1,dt*2.4*wild);
    const drin=A.fp>=A.zone&&A.fp<=A.zone+A.breite;A.fort+=(drin?0.3:-0.24*wild)*dt;A.drin=drin;if(drin&&Math.random()<dt*6)sfx('tick');
    if(A.fort>=1){A.ph='fang';A.t=0;sfx('solve');const cm=Math.round(a.cm[0]+A.f.gr*(a.cm[1]-a.cm[0]));A.cm=cm;A.lohn=Math.round(a.lohn[0]+A.f.gr*(a.lohn[1]-a.lohn[0]));if(!F.fischRek)F.fischRek={};A.rek=a.form!==3&&cm>(F.fischRek[a.id]||0);if(A.rek)F.fischRek[a.id]=cm;}
    else if(A.fort<=0){S.angel=null;sfx('wrong');showMsg(a.form===3?'Die Schnur reisst. Was immer das war, es liegt wieder im Schlamm.':'Die Schnur erschlafft. Der Fisch hat sich losgerissen!');}
    return true;}
  if(A.ph==='fang'){if(A.t>1.1&&(halt||A.t>7)){const a=AN_ART[A.f.k],r=A.lohn;S.angel=null;AN_HALT=false;gain(r);
      if(a.form===3){giveItem('rupees','Ein ALTER STIEFEL. Der Fischer lacht Tränen und gibt dir '+r+' Rubine «für den Schuhmacher».');return true;}
      F.fishN=(F.fishN||0)+1;const was=a.name.toUpperCase()+', '+A.cm+' cm'+(A.rek?' – dein grösster bisher!':'.');
      if(F.fishN===5)addBottle(['Fünf Fische! So einen Fang hatte ich seit Jahren nicht. Nimm diese FLASCHE, die hing letzte Woche an meinem Haken.','Und '+r+' Rubine für den Fisch bekommst du auch: '+was]);
      else giveItem('rupees','Du hast gefangen: '+was+' Der Fischer zahlt dir '+r+' RUBINE. ('+F.fishN+(F.fishN<5?' von 5 Fischen bis zur Belohnung)':' Fische gefangen)'));}
    return true;}
  return true;}
function angelDraw(){const A=S.angel;if(!A)return;const X=28,Y=HUDH+26,W=200,H=112,t=animT,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h);};
  tlCover(X-3,Y-3,W+6,H+6,1);g.fillStyle='#141018';g.fillRect(X-3,Y-3,W+6,H+6);g.fillStyle='#b8862e';g.fillRect(X-2,Y-2,W+4,H+4);g.fillStyle='#141018';g.fillRect(X-1,Y-1,W+2,H+2);
  g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();
  /* Himmel, fernes Ufer, Schilf */
  const hi=['#3a2a4a','#5a3a52','#8a4a4e','#c8704a'];hi.forEach((c,i)=>R(0,i*6,W,6,c));R(0,22,W,4,'#e89a5a');
  for(let x=0;x<W;x+=2){const h=Math.round(4+Math.sin(x*0.09)*2+Math.sin(x*0.31)*1.2);R(x,26-h,2,h,'#2a2434');}for(let x=4;x<W;x+=9){const h=10+((x*13)%9),sw=Math.sin(t*1.4+x)*0.8;R(x+sw,30-h,1,h,'#3a4a2a');R(x+sw-0.5,30-h-3,2,3,'#6a4424');}
  /* Wasser in Bändern, nach unten dunkler */
  ['#3a8a9a','#2e7488','#256078','#1e4e68','#183e58','#122e46','#0e2236'].forEach((c,i)=>R(0,30+i*9,W,i===6?30:9,c));
  for(let x=0;x<W;x+=8){const o=Math.sin(t*2+x*0.4)*1.5;R(x+o,30,5,1,'#bfe8f0');R(x+4-o,32,3,0.5,'#7ac0cc');}
  g.save();g.globalAlpha=0.10;g.fillStyle='#fff4c8';for(let k=0;k<5;k++){const bx=X+20+k*42+Math.sin(t*0.5+k)*6;g.beginPath();g.moveTo(bx,Y+31);g.lineTo(bx+10,Y+31);g.lineTo(bx-8,Y+H);g.lineTo(bx-26,Y+H);g.fill();}g.restore();
  /* Grund, Steine, Wasserpflanzen */
  for(let x=0;x<W;x+=4){const h=5+Math.round(Math.sin(x*0.21)*2+Math.sin(x*0.07)*2);R(x,H-h,4,h,'#2a2420');R(x,H-h,4,1,'#4a3e30');}
  for(const [sx,sw] of [[22,9],[70,6],[131,11],[176,7]]){R(sx,H-9,sw,5,'#3a3640');R(sx+1,H-10,sw-2,1,'#5a5462');}
  [[12,0],[44,1],[86,0],[118,1],[158,0],[188,1]].forEach(([kx,v],n)=>{const im=AN_KRAUT[(v+Math.floor(t*1.2+n))%2];g.drawImage(im,X+kx-4,Y+H-24,8,20);});
  for(const b of A.bl){g.fillStyle='rgba(200,236,244,.55)';g.fillRect(X+b.x,Y+b.y,1+b.s,1+b.s);}
  /* Steg links mit Kael und Rute */
  R(0,24,34,3,'#6a4424');R(0,24,34,0.5,'#a8703a');R(6,27,3,H,'#4a3020');R(26,27,3,H,'#4a3020');R(6,27,1,H,'#6a4830');
  {const P=S.p,d0=P.dir,w0=P.walk,i0=P.inv;P.dir='right';P.walk=0;P.inv=0;g.save();g.translate(X+11,Y+7.5);g.scale(0.72,0.72);try{drawPlayer(0,-HUDH);}catch(e){}g.restore();P.dir=d0;P.walk=w0;P.inv=i0;}
  const zug=A.ph==='drill'?Math.sin(t*22)*1.2:0,biegung=A.ph==='drill'||A.ph==='biss'?6:0,sx=100,spx=58,spy=4+biegung+zug;
  g.strokeStyle='#4a3020';g.lineWidth=1.2;g.beginPath();g.moveTo(X+23,Y+17);g.quadraticCurveTo(X+44,Y+2,X+spx,Y+spy);g.stroke();
  /* Schnur, Schwimmer, Haken */
  let hx=sx,hy=A.hy,bobY=29+Math.sin(t*3)*0.8;if(A.ph==='biss'){bobY=33+Math.sin(t*30)*1.2;hx=A.f.x;hy=A.f.yy;}
  if(A.ph==='drill'||A.ph==='fang'){const q=A.ph==='fang'?1:A.fort;hx=sx+(A.fp-50)*0.55*(1-q*0.5);hy=86-(86-40)*q+Math.sin(t*9)*1.5;bobY=32+Math.sin(t*14);}
  g.strokeStyle='rgba(240,240,250,.75)';g.lineWidth=0.5;g.beginPath();g.moveTo(X+spx,Y+spy);g.lineTo(X+sx,Y+bobY);g.lineTo(X+hx,Y+hy);g.stroke();
  R(sx-2,bobY-3,4,3,'#c8453a');R(sx-2,bobY,4,2,'#f4f4f4');R(sx-0.5,bobY-5,1,2,'#141018');
  if(A.ph==='haken'){R(hx-0.5,hy,1,3,'#c8ccd8');R(hx-0.5,hy+3,2.5,1,'#c8ccd8');R(hx+1.5,hy+2,1,1,'#c8ccd8');R(hx-1.5,hy+3.5,2,2,'#e87a8a');R(hx-1,hy+5,1,1,'#c85a6a');}
  /* Fische */
  const zeichne=(f,x,y,sc)=>{const im=AN_BILD[f.k][Math.floor(t*6+f.ph)%2],w=LW(im)*sc,h=LH(im)*sc;g.save();g.translate(X+x,Y+y);if(f.v<0)g.scale(-1,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore();};
  if(A.ph==='haken')for(const f of A.fi)zeichne(f,f.x,f.yy==null?f.y:f.yy,0.75+f.gr*0.35);
  if(A.ph==='biss')zeichne(A.f,A.f.x,A.f.yy,0.75+A.f.gr*0.35);
  if(A.ph==='drill'){const f=A.f;f.v=Math.sin(t*5)>0?1:-1;zeichne(f,hx-f.v*8,hy+1,0.75+f.gr*0.35);if(Math.floor(t*10)%2)for(let k=0;k<3;k++)R(hx-6+k*5+Math.sin(t*20+k)*2,hy-6-k,1,1,'#bfe8f0');}
  g.restore();
  /* Anzeigen */
  const kopf=(s,c)=>{g.fillStyle='rgba(12,10,18,.78)';g.fillRect(X,Y,W,10);text(s,X+W/2,Y+2,{size:5,align:'center',c:c||'#fff6d0',maxw:W-8});};
  if(A.ph==='haken')kopf(isTouch?'Halten: Haken hoch · Loslassen: sinken':'Maus oder J halten: hoch · Loslassen: sinken');
  if(A.ph==='biss'){kopf('Biss!','#ff6a5a');text('!',X+sx,Y+12,{size:10,align:'center',c:'#ffcd75'});}
  if(A.ph==='drill'){kopf('Halt den Fisch im grünen Feld!',A.drin?'#a8f0a0':'#ff9a8a');
    const bx=X+30,by=Y+H-13,bw=140;g.fillStyle='#141018';g.fillRect(bx-2,by-2,bw+4,9);g.fillStyle='#2a2630';g.fillRect(bx,by,bw,5);g.fillStyle=A.drin?'#5ac85a':'#3a7a3a';g.fillRect(bx+A.zone*bw/100,by,A.breite*bw/100,5);g.fillStyle='#c0ffb8';g.fillRect(bx+A.zone*bw/100,by,A.breite*bw/100,0.5);
    const fx=bx+A.fp*bw/100;g.fillStyle='#141018';g.fillRect(fx-2.5,by-3,5,11);g.fillStyle='#ffd070';g.fillRect(fx-1.5,by-2,3,9);g.fillStyle='#fff4c8';g.fillRect(fx-1.5,by-2,1,9);
    const px=X+W-12,py=Y+16,ph=H-36;g.fillStyle='#141018';g.fillRect(px-2,py-2,9,ph+4);g.fillStyle='#2a2630';g.fillRect(px,py,5,ph);const fh=Math.max(0,Math.min(1,A.fort))*ph;g.fillStyle=A.fort>0.66?'#5ac85a':A.fort>0.33?'#ffcd75':'#c8453a';g.fillRect(px,py+ph-fh,5,fh);text('Steg',px+2.5,py-9,{size:4.5,align:'center',c:'#c2c8d4'});}
  if(A.ph==='fang'){const a=AN_ART[A.f.k],q=Math.min(1,A.t/0.5),e=1-(1-q)*(1-q);g.fillStyle='rgba(8,6,14,'+(0.72*q).toFixed(2)+')';g.fillRect(X,Y,W,H);
    g.save();g.globalCompositeOperation='lighter';const r=40*e+2*Math.sin(t*4),gr=g.createRadialGradient(X+W/2,Y+50,2,X+W/2,Y+50,r+20);gr.addColorStop(0,'rgba(255,214,120,.5)');gr.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=gr;g.fillRect(X,Y,W,H);g.restore();
    const im=AN_BILD[A.f.k][Math.floor(t*4)%2],sc=(a.form===2?2.2:a.form===0?3.2:2.6)*(0.9+A.f.gr*0.3)*e,w=LW(im)*sc,h=LH(im)*sc;g.drawImage(im,X+W/2-w/2,Y+50-h/2+Math.sin(t*3)*1.5,w,h);
    text(a.form===3?'Na ja …':'Gefangen!',X+W/2,Y+6,{size:8,align:'center',c:'#ffcd75'});text(a.name+(a.form===3?'':' · '+A.cm+' cm'),X+W/2,Y+78,{size:7,align:'center',c:'#fff6d0'});
    if(A.rek)text('Neuer Rekord!',X+W/2,Y+90,{size:6,align:'center',c:'#a8f0a0'});if(A.t>1.1&&Math.floor(t*2)%2)text(isTouch?'Tippen: weiter':'Klick oder J: weiter',X+W/2,Y+H-9,{size:5,align:'center',c:'#c2c8d4'});}}
{const _dr=drawR2;drawR2=function(){_dr();angelDraw();};}
