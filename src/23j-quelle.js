/* ---------------- Edo 20.12. 11:07 / 11:39: Feenquelle und Rückkehr-Siegel neu. Quelle = grosses Becken mit Feenstatue (40x44), fest, wird aktiv angesprochen und heilt in einer kleinen Szene. Teleporter = das Bodensiegel des Bossraums selbst: hineintreten und Taste drücken. ---------------- */
{const ST=['#16141c','#26242e','#3a3844','#52505e','#6e6c7c','#8e8c9e','#b4b2c4','#dcdaea'].map(hx3),MB=['#4a4a5c','#6c6e84','#9094aa','#b6bacc','#d6daE6','#eef0f8','#ffffff'].map(hx3),WA=['#124a5c','#1a6a80','#2a90a4','#48b8c4','#7cdcdc','#b8f4ec','#ffffff'].map(hx3),PK=['#6a2a6a','#9a4298','#c466c0','#e492dc','#f6c0f0','#ffe6fc'].map(hx3),GO=['#4a2e08','#7a5410','#a87a1c','#d4a42c','#f0cc58','#fff0a0'].map(hx3),MO=['#1e3a1c','#2e5a26','#447a30','#62a040'].map(hx3);
 const pal=(p,v)=>p[Math.max(0,Math.min(p.length-1,Math.round(v*(p.length-1))))],el=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2,
  seg=(x,y,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-dx*t,y-ay-dy*t);},
  rot=(x,y,cx,cy,a)=>{const c=Math.cos(a),s=Math.sin(a),u=x-cx,v=y-cy;return [u*c+v*s,-u*s+v*c];};
 const BL=[[7,80,'#f4b0ee'],[12,84,'#fff6e0'],[4,85,'#ffcd75'],[72,81,'#fff6e0'],[67,85,'#f4b0ee'],[76,85,'#8ad8ff'],[18,86,'#8ad8ff'],[61,86,'#ffcd75']];
 function kind(x,y){const dx=x-40,ad=Math.abs(dx);
  if(el(x,y,40,25,8.5,2.8)<1)return 1;                                   /* Schale */
  if(seg(x,y,37,17.5,33.5,23.5)<1.5||seg(x,y,43,17.5,46.5,23.5)<1.5)return 2; /* Arme */
  if(el(x,y,40,10.5,4.7,4.7)<1)return 3;                                 /* Kopf */
  if(el(x,y,40,6.2,3.2,2.6)<1)return 4;                                  /* Haarknoten */
  if(ad<3.4&&y>14.5&&y<22)return 5;                                      /* Oberkörper */
  if(y>=20&&y<37&&ad<(y-15)*0.42)return 6;                               /* Kleid */
  for(const s of [-1,1]){const [u,v]=rot(x,y,40+s*12.5,14.5,s*0.5);if((u/7)**2+(v/11.5)**2<1)return 7;const [u2,v2]=rot(x,y,40+s*10,26,s*-0.6);if((u2/4.6)**2+(v2/6.4)**2<1)return 7;} /* Flügel */
  if(ad<8.5&&y>=36&&y<40.5)return 8;                                     /* Kapitell */
  if(ad<5&&y>=40&&y<60)return 9;                                         /* Säule */
  if(el(x,y,40,59,7.5,2.6)<1)return 9;
  if(el(x,y,40,59,31,10.5)<1)return 10;                                  /* Wasser */
  if(el(x,y,40,60,38,15)<1)return 11;                                    /* Rand */
  if(y>60&&el(x,y,40,66,38,15)<1)return 12;                              /* Wand */
  if(x>=27&&x<53&&y>=77&&y<87)return 13;                                 /* Stufe */
  for(const b of BL){const bx=x-b[0],by=y-b[1];if(Math.abs(bx)+Math.abs(by)<2.2)return 14;if(Math.abs(bx)<0.8&&by>=2&&by<5.5)return 15;}
  return 0;}
 OBJ['2']=pixArt(80,88,(i,j)=>{const x=i+0.5,y=j+0.5,k=kind(x,y),dx=x-40;
  if(!k){for(const [a,b] of [[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){const n=kind(x+a,y+b);if(n&&n<14)return ST[0];}return null;}
  if(k===1)return pal(GO,0.62-dx/22-(y-25)/6);
  if(k===2)return pal(MB,0.72-dx/26);
  if(k===3){if(y<9.2)return pal(MB,0.3-dx/20);const eye=(Math.abs(Math.abs(dx)-1.8)<0.6&&Math.abs(y-11)<0.6);return eye?MB[0]:pal(MB,0.84-dx/14-(y-10)/16);}
  if(k===4)return pal(MB,0.42-dx/12);
  if(k===5)return pal(MB,0.8-dx/9-(y-15)/30);
  if(k===6){const falte=Math.abs(((dx+40)%4)-2)<0.6&&y>24;return pal(MB,(falte?0.48:0.76)-dx/20-(y-20)/50);}
  if(k===7){const ader=(Math.abs((x+y*0.6)%5-2.5)<0.5);return pal(PK,0.55-dx/60-(y-6)/40+(ader?0.28:0)+(((i*3+j*5)%13)===0?0.3:0));}
  if(k===8)return pal(ST,0.82-dx/22-(y-36)/9);
  if(k===9)return pal(ST,0.74-dx/9-(y>56?0.18:0));
  if(k===10){const e=el(x,y,40,59,31,10.5),ring=Math.abs(Math.sqrt(e)-0.55)<0.05||Math.abs(Math.sqrt(e)-0.85)<0.035;return pal(WA,0.3+(1-e)*0.36-dx/160+(ring?0.2:0)+(((i*7+j*13)%17)===0?0.22:0));}
  if(k===11){const e=el(x,y,40,60,38,15),mo=((i*5+j*3)%11<3)&&y<58&&Math.abs(dx)>16;if(mo)return pal(MO,0.3+((i+j)%3)*0.3);return pal(ST,(e>0.93?0.3:0.86)-dx/90-(y-45)/50);}
  if(k===12){const fuge=(j%7===0)||((i+Math.floor(j/7)*6)%13===0),mo=((i*7+j)%23<2)&&y>70;if(mo)return pal(MO,0.3);return pal(ST,(fuge?0.16:0.44)-dx/110-(y-62)/60);}
  if(k===13)return pal(ST,y<79?0.84-dx/60:(i%9===0?0.2:0.5)-dx/70);
  if(k===14){for(const b of BL)if(Math.abs(x-b[0])+Math.abs(y-b[1])<2.2)return (Math.abs(x-b[0])+Math.abs(y-b[1])<0.9)?hx3('#ffcd75'):hx3(b[2]);}
  return MO[2];});
 OBJ['2']._ox2=-12;OBJ['2']._oy2=-28;
 OBJ['%']=pixArt(2,2,()=>null);}
SOLID.add('2');if(typeof TALL!=='undefined')TALL.add('2');SOLID.delete('%');
/* Breite der Quelle: links und rechts neben dem Becken wird der Boden fest (unsichtbar) */
{const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);const m=S.map;if(m&&m.t)for(let y=0;y<m.t.length;y++)for(let x=0;x<m.t[y].length;x++)if(m.t[y][x]==='2')for(const d of [-1,1]){const c=m.t[y][x+d];if(c==='.'||c===','||c==='_')m.t[y][x+d]='Ѻ';}return r;};}
function quelleAn(m,t){if(!t)return null;if(t.ch==='2')return t;if(t.ch==='Ѻ'){for(const d of [-1,1])if((m.t[t.ty]||[])[t.tx+d]==='2')return {tx:t.tx+d,ty:t.ty,ch:'2'};}return null;}
function quelleLohn(){const P=S.p,m=S.map,F=S.flags;F['spring:'+m.key]=1;let c=0;for(const s of SPRINGS)if(F['spring:'+s])c++;
 if(c>=6&&!F.springAll){F.springAll=1;P.bottles=(P.bottles||0)+1;P.fairies=P.bottles;giveItem('bottle',['Du hast alle sechs Feenquellen gefunden! Die Feen schenken dir eine FLASCHE.','In jeder Flasche reist eine Fee mit. Fällst du im Kampf, bringt sie dich einmal zurück.']);}
 else showMsg(P.bottles?'Die Feenquelle hat dich geheilt, und in jeder deiner Flaschen sitzt jetzt eine Fee.':'Die Feenquelle hat alle deine Wunden geheilt. Mit einer Flasche könntest du eine Fee mitnehmen. ('+c+' von 6 Quellen gefunden)');}
CUTS.quelle={dur:(c)=>c.T,
 start(c){const P=S.p;P.walk=0;P.dir='up';c.h0=P.hp;c.n=Math.max(0,Math.ceil((P.max-P.hp)/2));c.tF=0.9+c.n*0.17;c.T=c.tF+((P.bottles||0)>(P.fairies||0)?1.3:0.5)+0.4;c.k=0;sfx('fairy');},
 up(c,dt,once){const P=S.p,t=c.t;P.walk=0;P.dir='up';
  const k=Math.floor((t-0.7)/0.17);if(t>0.7&&k>=c.k&&c.k<c.n){c.k++;P.hp=Math.min(P.max,P.hp+2-(P.hp%2));tone(520+c.k*46,.12,'triangle',.16);burst(P.x+8,P.y+2,'#f4c0f4',3,'#ffffff');}
  once(c.tF,'voll',()=>{P.hp=P.max;if((P.bottles||0)>(P.fairies||0)){c.flug=c.t;sfx('fairy');}});
  once(c.tF+0.9,'fl',()=>{if(c.flug!=null){P.fairies=P.bottles||0;sfx('pickup');burst(P.x+8,P.y+6,'#ffe6fc',12,'#ffffff');}});},
 end(c){const P=S.p;P.hp=P.max;P.fairies=P.bottles||0;P.walk=0;quelleLohn();}};
/* Rückkehr-Siegel: das Bodensiegel des Bossraums */
function siegelOrt(m){if(!m||m.area!=='dun'||!m.def.boss||m.key==='61,0'||!S.flags['clear:'+m.key])return null;const low=m.key==='10,1';return {x:128,y:low?160:96,R:low?13:26};}
function siegelDrin(m){const o=siegelOrt(m);if(!o||m._tpA==null||animT-m._tpA<1.6)return false;const P=S.p;return Math.hypot(P.x+8-o.x,(P.y+13-o.y)*1.5)<o.R*0.8;}
CUTS.siegelreise={dur:2.5,
 start(c){const P=S.p;P.walk=0;P.dir='down';c.o=siegelOrt(S.map);c.x0=P.x;c.y0=P.y;sfx('portal');},
 up(c,dt,once){const P=S.p,t=c.t,k=Math.min(1,t/0.5);P.walk=0;P.x=c.x0+(c.o.x-8-c.x0)*k;P.y=c.y0+(c.o.y-13-c.y0)*k;
  if(t>0.4&&Math.random()<dt*40)S.parts.push({x:c.o.x+(Math.random()-.5)*c.o.R*1.6,y:c.o.y+(Math.random()-.5)*c.o.R*0.6,vx:0,vy:-40-Math.random()*40,life:0.6,c:'#ffffff',s:1});
  once(1.3,'h',()=>{c.hideP=true;sfx('warp');S.shake=0.25;});},
 end(c){const P=S.p;const en=S.entry&&S.entry.area==='dun'&&Math.floor(S.entry.cx/10)===dunNo()?S.entry:null;if(!en){exitDungeon();S.ankunft=animT;return;}S.cx=en.cx;S.cy=en.cy;loadScreen();P.x=en.x;P.y=en.y;P.dir='up';P.walk=0;S.ankunft=animT;S.map._ank=[P.x+8,P.y+13];showMsg('Das Siegel trägt dich zurück zum Eingang.');}};
{const _ti=tryInteract;tryInteract=function(){if(S.cut||S.dialog||S.hold)return _ti();const m=S.map,[fx,fy]=frontPoint(10),q=quelleAn(m,tileAt(fx,fy));if(q){startCut('quelle',{q});return true;}if(siegelDrin(m)&&!S.fade&&!S.trans){startCut('siegelreise');return true;}return _ti();};}
/* das alte Teleporter-Feld wird nicht mehr gesetzt: das Siegel übernimmt */
{const _ur=updateR2;updateR2=function(dt){const m=S.map;if(m&&m.area==='dun'&&m.def&&m.def.boss&&S.flags['clear:'+m.key]&&m.key!=='61,0'){if(m._tpA==null&&!S.items.some(i=>i.type==='hc')&&!S.dialog&&!S.hold&&!S.cut&&(typeof m.def.boss!=='string'||typeof ERINNERUNG==='undefined'||!ERINNERUNG[m.def.boss]||S.flags['sc:'+m.key])){m._tpA=m._warOffen?animT:-99;if(m._warOffen){sfx('portal');S.shake=0.15;}}m.portal=1;}else if(m&&m.area==='dun'&&m.def&&m.def.boss)m._warOffen=1;return _ur(dt);};}
const SIEGEL_Z=[
 (g,s)=>{g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;g[k?'lineTo':'moveTo'](Math.cos(a)*s,Math.sin(a)*s);}g.closePath();g.stroke();g.beginPath();g.moveTo(0,-s);g.lineTo(0,s);g.stroke();},
 (g,s)=>{for(const o of [-0.5,0.5]){g.beginPath();for(let x=-s;x<=s;x+=0.5)g[x===-s?'moveTo':'lineTo'](x,o*s+Math.sin(x/s*Math.PI*1.5)*s*0.28);g.stroke();}},
 (g,s)=>{g.beginPath();g.moveTo(0,s);g.lineTo(-s*0.6,-s*0.5);g.lineTo(s*0.6,-s*0.5);g.closePath();g.stroke();g.beginPath();g.moveTo(-s*0.7,-s*0.8);g.lineTo(s*0.7,-s*0.8);g.moveTo(-s*0.3,0);g.lineTo(s*0.3,0);g.stroke();},
 (g,s)=>{g.beginPath();g.moveTo(0,-s);g.quadraticCurveTo(s*0.9,-s*0.1,s*0.45,s*0.7);g.quadraticCurveTo(0,s*1.1,-s*0.45,s*0.7);g.quadraticCurveTo(-s*0.9,-s*0.1,0,-s);g.stroke();g.beginPath();g.moveTo(0,-s*0.1);g.quadraticCurveTo(s*0.35,s*0.4,0,s*0.7);g.stroke();},
 (g,s)=>{for(let k=0;k<3;k++){const a=k*Math.PI/3;g.beginPath();g.moveTo(Math.cos(a)*s,Math.sin(a)*s);g.lineTo(-Math.cos(a)*s,-Math.sin(a)*s);g.stroke();}},
 (g,s)=>{g.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?s*0.42:s;g[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.stroke();}];
{const _u=r5Update;r5Update=function(dt){_u(dt);const m=S.map,P=S.p;if(!m||!m.t)return;
  for(let y=0;y<m.t.length;y++)for(let x=0;x<m.t[y].length;x++)if(m.t[y][x]==='%')m.t[y][x]='_';
  const tx=Math.floor((P.x+8)/16),ty=Math.floor((P.y+13)/16),c=(m.t[ty]||[])[tx];if(c==='2'){for(const [dx,dy] of [[0,1],[0,2],[2,0],[-2,0],[0,-1]]){const n=(m.t[ty+dy]||[])[tx+dx];if(n&&!SOLID.has(n)&&n!=='A'&&n!=='W'){P.x=(tx+dx)*16;P.y=(ty+dy)*16-4;break;}}}
  /* Feen fliegen auf, wenn Kael näher kommt */
  if(m._qf==null)m._qf=0;let nah=0;for(let y=0;y<m.t.length;y++){const x=m.t[y].indexOf('2');if(x>=0&&Math.hypot(P.x+8-(x*16+8),P.y+13-(y*16+8))<46)nah=1;}m._qf=Math.max(0,Math.min(1,m._qf+(nah?dt*1.6:-dt*0.9)));};
 const fee=(fx,fy,t,k,sitzt)=>{const fl=sitzt?(Math.sin(t*5+k)>0.6?2:1.4):(Math.sin(t*26+k)>0?2.4:1.3),gr=g.createRadialGradient(fx,fy,0.3,fx,fy,sitzt?3.2:5);gr.addColorStop(0,'rgba(255,230,255,'+(sitzt?.6:.9)+')');gr.addColorStop(1,'rgba(255,150,240,0)');g.fillStyle=gr;g.fillRect(fx-5,fy-5,10,10);g.fillStyle='rgba(255,255,255,.95)';g.fillRect(fx-0.5,fy-0.5,1,1.5);g.fillStyle='rgba(230,250,255,.75)';g.fillRect(fx-fl-0.5,fy-1,fl,1);g.fillRect(fx+0.5,fy-1,fl,1);};
 const _dr=drawR2;drawR2=function(){_dr();if(G.mode!=='play'&&G.mode!=='pause')return;const m=S.map,t=animT,P=S.p,c=S.cut;if(!m||!m.t)return;
  for(let y=0;y<m.t.length;y++)for(let x=0;x<m.t[y].length;x++){if(m.t[y][x]!=='2')continue;const X=x*16+8,Y=y*16+HUDH,q=c&&c.id==='quelle'?c:null,use=q?Math.min(1,q.t/0.5)*(q.t>q.T-0.4?Math.max(0,(q.T-q.t)/0.4):1):0,f=m._qf||0;
   g.save();g.globalCompositeOperation='lighter';let r=24+1.5*Math.sin(t*2.2)+use*12,gr=g.createRadialGradient(X,Y+1.5,1,X,Y+1.5,r);gr.addColorStop(0,'rgba(140,240,235,'+(0.3+use*0.3).toFixed(2)+')');gr.addColorStop(1,'rgba(140,240,235,0)');g.fillStyle=gr;g.fillRect(X-r,Y+1.5-r*0.7,r*2,r*1.4);
   r=11+Math.sin(t*3.1)+use*5;gr=g.createRadialGradient(X,Y-19,0.5,X,Y-19,r);gr.addColorStop(0,'rgba(255,180,245,'+(0.3+use*0.35).toFixed(2)+')');gr.addColorStop(1,'rgba(255,180,245,0)');g.fillStyle=gr;g.fillRect(X-r,Y-19-r,r*2,r*2);
   /* Wasser rinnt aus der Schale, Ringe im Becken, Glitzern, Funken */
   for(const s of [-1,1])for(let k=0;k<7;k++){const u=(t*1.4+k/7)%1;g.fillStyle='rgba(200,250,250,'+(0.75-u*0.3).toFixed(2)+')';g.fillRect(X+s*3.6+Math.sin(u*3+k)*0.3,Y-15+u*15,1,1.6);}
   for(const s of [-1,1]){const u=(t*0.8+(s>0?0.5:0))%1;g.strokeStyle='rgba(220,255,250,'+((1-u)*0.6).toFixed(2)+')';g.lineWidth=0.7;g.beginPath();g.ellipse(X+s*3.6,Y+0.5,1+u*5,0.4+u*1.8,0,0,7);g.stroke();}
   for(let k=0;k<7;k++){const u=(t*0.9+k*0.37)%1,a=k*2.4+Math.floor(t*0.9+k*0.37)*1.7;g.fillStyle='rgba(230,255,250,'+(Math.sin(u*Math.PI)*0.9).toFixed(2)+')';g.fillRect(X+Math.cos(a)*11-0.5,Y+1.5+Math.sin(a)*3.4-0.5,1,1);}
   for(let k=0;k<7+Math.round(use*10);k++){const u=(t*0.4+k*0.19)%1,sx=X+Math.sin(k*2.1+t*0.8)*11;g.fillStyle='rgba(255,215,250,'+((1-u)*0.8).toFixed(2)+')';g.fillRect(sx,Y-u*(26+use*8),1,1);}
   /* zwei Feen: sitzen auf dem Beckenrand, fliegen auf, umkreisen in der Szene Kael und schlüpfen in die Flaschen */
   for(let k=0;k<2;k++){const sx=X+(k?15:-15),sy=Y-5.5,a=t*1.7+k*Math.PI;let ox=X+Math.cos(a)*15,oy=Y-17+Math.sin(a)*5+Math.sin(t*5+k)*0.8;
     if(q){const kx=P.x+8,ky=P.y+HUDH+4,w=Math.min(1,q.t/0.6),a2=t*4+k*Math.PI;let zx=kx+Math.cos(a2)*9,zy=ky+Math.sin(a2)*4-4;if(q.flug!=null){const v=Math.min(1,(q.t-q.flug)/0.9);zx=kx+Math.cos(a2)*9*(1-v);zy=ky+2+(Math.sin(a2)*4-6)*(1-v);if(v>=1)continue;}ox+=(zx-ox)*w;oy+=(zy-oy)*w;}
     const e=q?1:f*f*(3-2*f),fx=sx+(ox-sx)*e,fy=sy+(oy-sy)*e-Math.sin(e*Math.PI)*5;fee(fx,fy,t,k,e<0.05);}
   g.restore();
   if(!S.dialog&&!S.hold&&!S.cut&&!S.fade){const [fx,fy]=frontPoint(10),ft=quelleAn(m,tileAt(fx,fy));if(ft&&ft.tx===x&&ft.ty===y)taste(X,Y-37);}}
  /* Rückkehr-Siegel */
  const o=siegelOrt(m);if(o&&m._tpA!=null){const dn=Math.min(5,dunNo()),hex=SEAL_COL[dn]||'#78dcff',col=hx3(hex).join(','),X=o.x,Y=o.y+HUDH,R=o.R,ry=R*0.62,a0=t-m._tpA,auf=Math.min(1,a0/1.6),rs=c&&c.id==='siegelreise'?c:null,drin=siegelDrin(m)&&!rs,sp=rs?1+rs.t*5:1;
   g.save();g.globalCompositeOperation='lighter';
   /* sieben Runen brennen sich nacheinander ein und laufen dann langsam um */
   for(let k=0;k<7;k++){const on=Math.min(1,Math.max(0,auf*7-k));if(on<=0)continue;const a=k*Math.PI*2/7+(auf>=1?(t-m._tpA-1.6)*0.35*sp:0)-Math.PI/2,rx=X+Math.cos(a)*R*0.86,ryy=Y+Math.sin(a)*ry*0.86,fl=a0<1.8?1+(1-on)*2:0.7+0.3*Math.sin(t*3+k);let gr=g.createRadialGradient(rx,ryy,0.3,rx,ryy,3.6);gr.addColorStop(0,'rgba('+col+','+Math.min(1,0.8*fl).toFixed(2)+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(rx-4,ryy-4,8,8);g.fillStyle='rgba(255,255,255,'+(0.8*on).toFixed(2)+')';g.fillRect(rx-0.5,ryy-1.5,1,3);g.fillRect(rx-1.5,ryy-0.5,3,1);}
   if(auf>=1||rs){const puls=0.5+0.5*Math.sin(t*2.4),st=(drin?0.5:0.22)+(rs?0.5:0);g.strokeStyle='rgba('+col+','+(st+puls*0.12).toFixed(2)+')';g.lineWidth=1;g.beginPath();g.ellipse(X,Y,R*0.98,ry*0.98,0,0,7);g.stroke();g.beginPath();g.ellipse(X,Y,R*0.6,ry*0.6,0,0,7);g.stroke();
    /* Zeichen des besiegten Fürsten */
    g.save();g.translate(X,Y);g.scale(1,0.62);g.strokeStyle='rgba('+col+','+(0.45+puls*0.25+(drin?0.25:0)).toFixed(2)+')';g.lineWidth=1.2;(SIEGEL_Z[dn]||SIEGEL_Z[0])(g,R*0.2);g.restore();
    /* Lichtsäule, sobald Kael im Kreis steht */
    if(drin||rs){const h=rs?40+rs.t*60:22+puls*4,al=rs?0.35+Math.min(0.5,rs.t*0.4):0.2;let gr=g.createLinearGradient(0,Y-h,0,Y);gr.addColorStop(0,'rgba('+col+',0)');gr.addColorStop(1,'rgba('+col+','+al.toFixed(2)+')');g.fillStyle=gr;g.beginPath();g.moveTo(X-R*0.55,Y-h);g.lineTo(X+R*0.55,Y-h);g.lineTo(X+R*0.9,Y);g.lineTo(X-R*0.9,Y);g.fill();
     for(let k=0;k<9;k++){const u=(t*(rs?1.6:0.6)+k*0.11)%1;g.fillStyle='rgba(255,255,255,'+((1-u)*0.7).toFixed(2)+')';g.fillRect(X+Math.sin(k*1.9+t)*R*0.7,Y-u*h,1,1);}}}
   if(a0<1.9&&a0>0){const u=a0/1.9;g.strokeStyle='rgba(255,255,255,'+((1-u)*0.7).toFixed(2)+')';g.lineWidth=1.5;g.beginPath();g.ellipse(X,Y,R*(0.3+u*1.2),ry*(0.3+u*1.2),0,0,7);g.stroke();}
   g.restore();
   if(drin&&!S.dialog&&!S.hold&&!S.fade)taste(P.x+8,P.y+HUDH-13);}
  /* weisser Blitz der Reise und Ankunft */
  if(c&&c.id==='siegelreise'&&c.t>1.7){g.fillStyle='rgba(255,255,255,'+Math.min(1,(c.t-1.7)/0.6).toFixed(2)+')';g.fillRect(-40,0,340,HUDH+PH+40);}
  if(S.ankunft!=null){const u=(t-S.ankunft)/1.4;if(u<1&&u>=0){g.fillStyle='rgba(255,255,255,'+Math.max(0,1-u*2.2).toFixed(2)+')';g.fillRect(-40,0,340,HUDH+PH+40);if(m._ank){const [ax,ay]=m._ank;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(200,235,255,'+((1-u)*0.9).toFixed(2)+')';g.lineWidth=1.2;g.beginPath();g.ellipse(ax,ay+HUDH,8+u*12,(8+u*12)*0.6,0,0,7);g.stroke();g.beginPath();g.ellipse(ax,ay+HUDH,4+u*6,(4+u*6)*0.6,0,0,7);g.stroke();g.restore();}}else S.ankunft=null;}};
 function taste(X,by0){const by=by0+Math.sin(animT*5),lab=isTouch?'A':'J';g.fillStyle='#16141c';g.fillRect(X-5,by-5,10,9);g.fillRect(X-1,by+4,2,1.5);g.fillStyle='#fff6e0';g.fillRect(X-4,by-4,8,7);text(lab,X,by-3.4,{size:5,align:'center',c:'#16141c'});}}
