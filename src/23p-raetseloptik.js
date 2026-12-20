/* ---------------- Edo 20.12. 14:33: «die sehen nicht so gut aus. prüfe ob alle neuen rätsel optisch dazupassen» ----------------
   Alles, was in den neuen Rätseln noch als glatte Fläche, Kreis oder Linie gezeichnet war, ist jetzt Pixelgrafik im Stil des Spiels:
   Pegelgläser (Messingrahmen, Glasrohr, Skala, goldener Zeiger), Farbsteine in Fassung statt bunter Quadrate, Drehscheiben-Weichen
   mit Messingpfeil, Gleise mit Schwellen, Prüfsiegel als Steinmedaillons, Fortschrittsanzeigen als kleine Steine. */
const RO_=(a)=>a.map(hx3);
/* Farbstein in Eisenfassung, 7x7 (gezeichnet 14x14). Farben: 0 rot, 1 grün, 2 blau, 3 gold, 4 aus, 5 eis */
const RSTEIN_F=[['#7a1c1c','#e0584a','#ffb0a0'],['#1c5a24','#5ac85a','#c0ffb8'],['#1c3c7a','#5a9af0','#c0dcff'],['#8a5a14','#ffd070','#fff4c8'],['#24202c','#4a4456','#6e687a'],['#2a6a80','#bfe8f0','#ffffff']];
const RSTEIN=RSTEIN_F.map(f=>pixArt(14,14,(i,j)=>{const c=RO_(f),dx=i-6.5,dy=j-6.5,r=Math.abs(dx)+Math.abs(dy)*1.0,q=Math.max(Math.abs(dx),Math.abs(dy));
  if(q>6.6)return null;if(q>5.5)return (i+j<13)?hx3('#5a5462'):hx3('#1c1820');if(q>4.5)return hx3('#1a1420');
  if(r<=2.2&&dx+dy<1)return c[2];if(dx+dy<-2.5)return c[2];if(dx+dy>3)return c[0];return c[1];}));
function rStein(X,Y,ci){const im=RSTEIN[ci];g.drawImage(im,Math.round(X-3.5),Math.round(Y-3.5),7,7);}
/* kleiner Fortschrittsstein 4x4 (8x8) */
const RPIP=RSTEIN_F.map(f=>pixArt(8,8,(i,j)=>{const c=RO_(f),d=Math.abs(i-3.5)+Math.abs(j-3.5);if(d>4.2)return null;if(d>3)return hx3('#1a1420');return (i+j<6)?c[2]:(i+j>8)?c[0]:c[1];}));
function rPip(X,Y,ci){g.drawImage(RPIP[ci],Math.round(X),Math.round(Y),4,4);}
/* Pegelglas: Rahmen 16x26 (32x52). Innenraum x 4..11, y 3..22 (im Spielmass) */
const PEGELRAHMEN=pixArt(32,52,(i,j)=>{const M=RO_(['#3a2410','#7a5220','#b8862e','#e8c060','#fff0b0']),S2=RO_(['#1a1420','#2c2834','#46404e']);
  const innen=i>=8&&i<=23&&j>=6&&j<=45;if(innen)return null;
  if(i<3||i>28)return null;if(j<1||j>50)return null;
  const rand=i===3||i===28||j===1||j===50;if(rand)return S2[0];
  // Kappen oben und unten
  if(j<=5||j>=46){const k=j<=5?j-2:50-j-1;if((i===5||i===26)&&(j===3||j===48))return M[4];return k===0?M[3]:k>=3?M[1]:M[2];}
  // Seitenholme
  if(i<=7){return i===4?M[3]:i===7?S2[0]:M[2-((j%8===0)?1:0)];}
  if(i>=24){return i===24?S2[0]:i===27?M[1]:M[2-((j%8===0)?1:0)];}
  return null;});
const PEGELZEIGER=pixArt(12,10,(i,j)=>{const d=Math.abs(j-4.5);if(i<=1)return d<1?hx3('#fff0b0'):null;const w=Math.min(4.5,(i-1)*0.7);if(d>w+1)return null;if(d>w||i===11)return hx3('#3a2410');return j<4.5?hx3('#ffe08a'):hx3('#d8a23a');});
function pegelGlas(X,Y,lv,zl,t,k,ci,alpha){const h=20,x0=Math.round(X-8),y0=Math.round(Y-3);if(alpha!=null)g.globalAlpha=alpha;
  g.fillStyle='#141824';g.fillRect(x0+4,y0+3,8,h);g.fillStyle='#1e2836';g.fillRect(x0+5,y0+3,3,h);
  const fh=Math.max(1,Math.round(((lv+1)*h/3-1+Math.sin(t*3+k)*0.5)*2)/2),wy=y0+3+h-fh;
  g.fillStyle='#2a6a80';g.fillRect(x0+4,wy,8,fh);g.fillStyle='#3a8a9a';g.fillRect(x0+5,wy,5,fh);g.fillStyle='#5ab0bc';g.fillRect(x0+5,wy+1,1,Math.max(0,fh-2));g.fillStyle='#d8f4f8';g.fillRect(x0+4,wy,8,0.5);g.fillStyle='#bfe8f0';g.fillRect(x0+4,wy+0.5,8,0.5);
  if(fh>5){const b=(t*5+k*3)%fh;g.fillStyle='rgba(216,244,248,.7)';g.fillRect(x0+9,y0+3+h-b,0.5,0.5);g.fillRect(x0+6.5,y0+3+h-((b*1.7+3)%fh),0.5,0.5);}
  g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x0+5,y0+3,1,h);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x0+10.5,y0+3,1,h);
  g.fillStyle='rgba(20,16,26,.75)';for(let i=1;i<3;i++){g.fillRect(x0+9,y0+3+h-Math.round(i*h/3),3,0.5);}for(let i=0;i<6;i++)g.fillRect(x0+10.5,y0+3+h-Math.round((i+0.5)*h/6),1.5,0.5);
  g.drawImage(PEGELRAHMEN,x0,y0,16,26);
  g.drawImage(PEGELZEIGER,x0+12,Math.round((y0+3+h-(zl+1)*h/3+0.5)*2)/2-1.5,6,5);
  if(ci!=null)rStein(X,y0-3,ci);if(alpha!=null)g.globalAlpha=1;}
/* Gleis: ein Feld waagrecht (32x32), senkrecht wird gedreht */
const GLEIS=pixArt(32,32,(i,j)=>{const H=RO_(['#2a1a10','#4a3020','#6a4830','#86603c']),E=RO_(['#16141c','#3a3640','#6e6a78','#b4b0c0']);
  const s=j===7||j===8||j===9||j===20||j===21||j===22;
  if(s){const o=j<10?j-7:j-20;return o===0?E[3]:o===1?E[1]:E[0];}
  const sw=(i%10)<5&&j>=4&&j<=26;if(sw){const u=i%10;if(j===4)return H[3];if(j===26||u===4)return H[0];if(u===0)return H[3];return ((i*3+j*7)%11===0)?H[1]:H[2];}
  if(j===10||j===23){return (i%10)<5?null:[20,16,24,90];}
  return null;});
function gleisFeld(tx,ty,hor){const X=tx*16,Y=ty*16+HUDH;if(hor)g.drawImage(GLEIS,X,Y,16,16);else{g.save();g.translate(X+8,Y+8);g.rotate(Math.PI/2);g.drawImage(GLEIS,-8,-8,16,16);g.restore();}}
/* Weiche: eiserne Drehscheibe mit Farbring und Messingpfeil */
const WEICHE=[0,1,2].map(n=>pixArt(32,32,(i,j)=>{const c=RO_(RSTEIN_F[n]),E=RO_(['#16141c','#2c2834','#4a4654','#7a7686']),dx=i-15.5,dy=j-15.5,r=Math.hypot(dx,dy);
  if(r>14.6)return null;if(r>13.4)return E[0];if(r>11.2){const a=Math.atan2(dy,dx),niet=Math.abs(((a/(Math.PI/4)+8)%1)-0.5)<0.09&&r<13&&r>11.8;return niet?E[3]:(dx+dy<0?E[2]:E[1]);}
  if(r>10.2)return E[0];if(r>7.4)return dx+dy<-4?c[2]:dx+dy>5?c[0]:c[1];if(r>6.4)return E[0];return ((i+j)%7===0)?E[2]:E[1];}));
const WPFEIL=pixArt(26,14,(i,j)=>{const d=Math.abs(j-6.5),kopf=i>=15,w=kopf?(25-i)*0.62:2.2;if(d>w+1.2||i<1)return null;if(d>w||i===1||(kopf&&i===15&&d>2.2))return hx3('#2a1a08');return j<5.5?hx3('#fff0b0'):j<7.5?hx3('#ffd070'):hx3('#c8922e');});
function weicheBild(X,Y,n,dx,dy){g.drawImage(WEICHE[n],Math.round(X-8),Math.round(Y-8),16,16);g.save();g.translate(Math.round(X),Math.round(Y));g.rotate(Math.atan2(dy,dx));g.drawImage(WPFEIL,-3,-3.5,13,7);g.restore();}
/* Prüfsiegel im Aschethron: Steinmedaillon mit Zeichen (0 Schatten/Sonne, 1 Wasser, 2 Klang) */
const PSIEGEL=[0,1,2].map(n=>[0,1].map(an=>pixArt(28,28,(i,j)=>{const ST=RO_(['#16121a','#2a2630','#443e4a','#5e5866']),G_=an?RO_(['#8a5a14','#ffd070','#fff4c8']):RO_(['#16121a','#1e1a24','#26222c']),dx=i-13.5,dy=j-13.5,r=Math.hypot(dx,dy);
  if(r>13.6)return null;if(r>12.4)return ST[0];if(r>10.6)return dx+dy<0?ST[3]:ST[1];if(r>9.8)return ST[0];
  let z=false;if(n===0){const a=Math.atan2(dy,dx);z=r<2.8||(Math.abs(r-4.6)<0.8)||(r>6.2&&r<8.6&&Math.abs(((a/(Math.PI/4)+8.5)%1)-0.5)<0.16);}
  else if(n===1){for(const y0 of [-4,0.5,5]){const w=y0+Math.sin((dx+8)*0.75)*1.5;if(Math.abs(dy-w)<0.85&&Math.abs(dx)<7.5)z=true;}}
  else{z=(Math.abs(dx-2.5)<0.8&&dy>-6.5&&dy<3.5)||(Math.hypot(dx+0.2,(dy-3.8)*1.25)<3)||(dx>2.5&&dx<6.5&&Math.abs(dy+6.5-(dx-2.5)*0.7)<1.1);}
  if(z)return an?(dx+dy<0?G_[2]:G_[1]):G_[0];if(an&&r<9.8&&((i+j)%9===0))return ST[3];return ((i*5+j*3)%13===0)?ST[1]:ST[2];})));
function pruefSiegel(X,Y,n,an){g.drawImage(PSIEGEL[n][an?1:0],Math.round(X-7),Math.round(Y-7),14,14);}
/* ---------------- Edo 20.12. 15:53: Lorenbahn – Gleise liegen am Boden (Kael läuft darüber, nicht darunter), saubere Kurven, Gleisenden, neue Esse ----------------
   Gleise, Weichen und Farbsteine werden jetzt VOR den Figuren gezeichnet. Kurven haben eigene Bogenstücke, der Anfang einen Prellbock,
   die Enden über der Lava sind abgebrochen und glühen. Die Esse ist ein gemauerter Herd mit Rauchfang und Kohlebett. */
const GLEISBOGEN=pixArt(32,32,(i,j)=>{const H=RO_(['#2a1a10','#4a3020','#6a4830','#86603c']),E=RO_(['#16141c','#3a3640','#6e6a78','#b4b0c0']),dx=31.5-i,dy=31.5-j,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  for(const R0 of [23.5,10.5]){const d=r-R0;if(Math.abs(d)<=1.5)return d<-0.5?E[3]:d<0.5?E[1]:E[0];}
  if(r>5.5&&r<28.5){const u=(a/(Math.PI/2))*5,f=u-Math.floor(u);if(f>0.25&&f<0.75)return (f<0.33)?H[3]:(f>0.67)?H[0]:((i*3+j*7)%11===0?H[1]:H[2]);}
  return null;});
function gleisBogen(tx,ty,dreh){g.save();g.translate(tx*16+8,ty*16+8+HUDH);g.rotate(dreh*Math.PI/2);g.drawImage(GLEISBOGEN,-8,-8,16,16);g.restore();}
const PRELLBOCK=pixArt(32,32,(i,j)=>{const H=RO_(['#2a1a10','#4a3020','#6a4830','#86603c','#a8804c']),E=RO_(['#16141c','#3a3640','#6e6a78','#b4b0c0']);
  if(i>=14&&i<=21&&j>=2&&j<=29){if(i===14||i===21||j===2||j===29)return E[0];if((j>=6&&j<=10)||(j>=19&&j<=23))return i<17?E[3]:E[1];return i<16?H[4]:i>19?H[1]:((j*5+i)%7===0?H[2]:H[3]);}
  if(i>=22&&i<=31&&(Math.abs(j-8)<=1.5||Math.abs(j-21)<=1.5)){const o=j<12?j-7:j-20;return o<0?E[3]:o<1?E[1]:E[0];}
  if(i>=8&&i<=13&&(Math.abs(j-8-(13-i)*0.0)<=1||Math.abs(j-21)<=1))return H[1];
  if(i>=6&&i<=9&&j>=5&&j<=25)return (i===6||j===5||j===25)?E[0]:H[2];return null;});
const ESSE=[0,1].map(an=>pixArt(40,60,(i,j)=>{const ST=RO_(['#16121a','#2a2630','#443e4a','#5a5462','#746e7e','#928c9c']),ZI=RO_(['#3a1c14','#6a3020','#8e4632','#b0603e']),x=i-19.5;
  // Rauchfang (oben, verjüngt), Haube, Herdblock mit Bogenöffnung, Sockel
  const fang=j>=1&&j<=14&&Math.abs(x)<=5.5+(j>10?(j-10)*0.6:0),haube=j>=15&&j<=24&&Math.abs(x)<=8+(j-15)*1.1,block=j>=25&&j<=55&&Math.abs(x)<=18.5,sockel=j>=53&&j<=58&&Math.abs(x)<=19.5;
  if(!fang&&!haube&&!block&&!sockel)return null;
  const randF=(b)=>b; const kante=(inn)=>!inn;
  if(fang){const w=5.5+(j>10?(j-10)*0.6:0);if(Math.abs(x)>w-1||j===1)return ST[0];if(j<=3)return ST[4];return x<-2?ST[4]:x>2?ST[1]:ST[3];}
  if(haube){const w=8+(j-15)*1.1;if(Math.abs(x)>w-1||j===15)return ST[0];if(j===24)return ST[1];if(j===16)return ST[5];return x<-w*0.4?ST[4]:x>w*0.45?ST[2]:ST[3];}
  if(sockel&&!block||j>=56){if(Math.abs(x)>18.5||j===58)return ST[0];return j===53||j===54?ST[5]:ST[2];}
  if(Math.abs(x)>17.5||j===25)return ST[0];
  // Bogenöffnung
  const bx=x/9.5,by=(j-43)/11,inO=j<=52&&j>=32&&(j>=43?Math.abs(x)<=9.5:(bx*bx+by*by<=1));
  if(inO){const rand=j>=43?Math.abs(x)>8.3:(Math.hypot(bx*1.14,by*1.12)>1)||false;if(rand)return ((Math.floor(Math.atan2(j-43,x)*3)+10)%2)?ZI[2]:ZI[1];
    if(j>=48){if(an)return ((i*7+j*3)%5===0)?[255,244,200]:((i+j)%3===0?[255,205,117]:[239,125,87]);return ((i*7+j*3)%5===0)?ST[2]:ST[1];}
    return an?[70+Math.max(0,(j-36))*9,26+Math.max(0,(j-40))*5,20]:[14,10,16];}
  // Mauerwerk
  const reihe=Math.floor((j-26)/5),fuge=(j-26)%5===0||((i+(reihe%2)*5)%10===0);if(fuge)return ST[1];return x<-12?ST[4]:x>12?ST[2]:(((i*5+j*3)%13===0)?ST[4]:ST[3]);}));
function esseBild(X,Y,an,t){g.fillStyle='rgba(0,0,0,.32)';g.fillRect(X-3,Y+13,22,4);g.drawImage(ESSE[an?1:0],X-2,Y-15,20,30);
  if(an){drawFlame(X+8,Y+10,3);drawFlame(X+5,Y+11,7);drawFlame(X+11,Y+11,11);g.save();g.globalCompositeOperation='lighter';const r=30+2*Math.sin(t*8),gr=g.createRadialGradient(X+8,Y+6,2,X+8,Y+6,r);gr.addColorStop(0,'rgba(255,160,70,.4)');gr.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=gr;g.fillRect(X+8-r,Y+6-r,r*2,r*2);g.restore();
    for(let k=0;k<4;k++){const q=(t*0.3+k/4)%1;g.fillStyle='rgba(150,140,150,'+(0.4*(1-q)).toFixed(2)+')';g.beginPath();g.arc(X+8+Math.sin(q*5+k)*3,Y-15-q*16,1.5+q*3,0,7);g.fill();}}}
function bahnBoden(m){const b=m.def.bahn,B=m._ba||{st:[0,0,0]},t=animT,K=(x,y)=>x+','+y,weiche=new Set(b.weiche.map(w=>K(w.p[0],w.p[1])));
  for(const [x0,y0,x1,y1] of b.gleis){const hor=y0===y1,ax=Math.min(x0,x1),bx=Math.max(x0,x1),ay=Math.min(y0,y1),by=Math.max(y0,y1);
    for(let y=ay;y<=by;y++)for(let x=ax;x<=bx;x++){if(b.kurve[K(x,y)])continue;const lava=m.t[y][x]==='W',ende=lava&&((hor&&(x===ax||x===bx))||(!hor&&(y===ay||y===by)));
      if(ende){/* abgebrochenes Ende über der Lava: nur das halbe Feld auf der Landseite, Schienenspitzen glühen */
        const X=x*16,Y=y*16+HUDH;let cx=X,cy=Y,cw=16,ch=16,gx=[],dir;
        if(hor){const vonLinks=m.t[y][x-1]!=='W'||x===bx;if(vonLinks){cw=9;gx=[[X+9,Y+3.5],[X+9,Y+10]];}else{cx=X+7;cw=9;gx=[[X+6,Y+3.5],[X+6,Y+10]];}}
        else{const vonUnten=m.t[y+1]&&m.t[y+1][x]!=='W';if(vonUnten){cy=Y+7;ch=9;gx=[[X+3.5,Y+6],[X+10,Y+6]];}else{ch=9;gx=[[X+3.5,Y+9],[X+10,Y+9]];}}
        g.save();g.beginPath();g.rect(cx,cy,cw,ch);g.clip();gleisFeld(x,y,hor);g.restore();
        g.save();g.globalCompositeOperation='lighter';for(const [px,py] of gx){const r=4+Math.sin(t*6+px),gr=g.createRadialGradient(px+0.75,py+0.75,0.3,px+0.75,py+0.75,r);gr.addColorStop(0,'rgba(255,170,70,.8)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(px-r,py-r,r*2+2,r*2+2);}g.restore();for(const [px,py] of gx){g.fillStyle='#ffcd75';g.fillRect(px,py,1.5,1.5);}
      }else gleisFeld(x,y,hor);}}
  for(const k in b.kurve){const [x,y]=k.split(',').map(Number),[dx,dy]=b.kurve[k];/* Bogen verbindet die Herkunftsseite mit der Zielseite */
    const nach=dx>0?'r':dx<0?'l':dy>0?'u':'o';let von='';for(const [x0,y0,x1,y1] of b.gleis){const hor=y0===y1,drin=x>=Math.min(x0,x1)&&x<=Math.max(x0,x1)&&y>=Math.min(y0,y1)&&y<=Math.max(y0,y1);if(!drin)continue;if(hor&&(dy!==0||false)){von=Math.min(x0,x1)<x?'l':'r';}if(!hor&&dx!==0){von=Math.min(y0,y1)<y?'o':'u';}}
    const s=[von,nach].sort().join(''),dreh={'ru':0,'lu':1,'lo':2,'or':3}[s];if(dreh!=null)gleisBogen(x,y,dreh);else gleisFeld(x,y,dx!==0);}
  g.drawImage(PRELLBOCK,(b.start[0]-b.dir[0])*16,(b.start[1]-b.dir[1])*16+HUDH,16,16);
  b.weiche.forEach((w,i)=>{const X=w.p[0]*16+8,Y=w.p[1]*16+8+HUDH;let dx,dy;if(B.st[i])[dx,dy]=w.ab;else{const p=loreRicht(b,i);dx=p[0];dy=p[1];}weicheBild(X,Y,i,dx,dy);const [hx,hy]=b.hebel[i];rStein(hx*16+8,hy*16+20+HUDH,i);});
  {const [hx,hy]=b.hebel[3];rStein(hx*16+8,hy*16+20+HUDH,3);}}
{const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(m.area==='dun'&&m.def&&m.def.bahn){g.save();g.translate(ox,oy);bahnBoden(m);g.restore();}};}
