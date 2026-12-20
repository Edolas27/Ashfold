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
