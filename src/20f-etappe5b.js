/* ---------------- Etappe 5b: Gläserne Ebene, Sternwarte, Spiegelschild, Seraphon ---------------- */
for(const c of ['y','r','m','n'])SOLID.add(c),TALL.add(c),SHOTBLOCK.add(c);
function mirrorImg(fw){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(Math.abs(x-16)<7&&y>=25&&y<29)return pick(P_GOLD,0.5-(x-16)/20,i,j);if(Math.abs(x-16)<1.5&&y>=20&&y<25)return pick(P_GOLD,0.6,i,j);
  const d=fw?segDist(x,y,7,22,25,6):segDist(x,y,7,6,25,22);if(d<2.6)return d>1.5?pick(P_GOLD,0.6-(x-16)/30,i,j):pick(P_GLASS,0.7-(x-16)/22+(Math.abs((x+y)%9-4)<1?0.3:0),i,j);return null;});}
OBJ.y=mirrorImg(true);OBJ.r=mirrorImg(false);
OBJ.m=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const r=Math.hypot(x-16,y-14);if(r<4.5)return r<2.2?[255,255,255]:[255,230,140];if(r<9)return pick(P_GOLD,0.7-(x-16)/22-(y-14)/22,i,j);if(Math.abs(x-16)<8&&y>=23&&y<29)return pick(P_STONE2,0.6-(x-16)/22,i,j);return null;});
function targetImg(on){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16,dy=y-14;const r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);if(r<3+8*Math.pow(Math.abs(Math.cos(2*a)),5))return on?(r<3?[255,255,255]:pick(P_GOLD,0.95-r*0.05,i,j)):pick(P_ST,0.6-r*0.04,i,j);if(Math.abs(dx)<6&&y>=24&&y<29)return pick(P_STONE2,0.55-dx/18,i,j);return null;});}
OBJ.n=targetImg(false);const TARGET_ON=targetImg(true);
ITEMSPR.mirror=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const e=((x-16)/10)**2+((y-15)/12)**2;if(e>1)return null;if(e>0.72)return pick(P_GOLD,0.6-(x-16)/26-(y-15)/30,i,j);return pick(P_GLASS,0.6-(x-16)/22-(y-15)/26+(Math.abs((x+y)%10-5)<1.2?0.3:0),i,j);});
function traceBeams(m){const out={segs:[],hits:new Set()};const E=m.def.emit;if(!E)return out;for(const k in E){let [x,y]=k.split(',').map(Number),[dx,dy]=E[k];let px=x,py=y;for(let n=0;n<60;n++){x+=dx;y+=dy;if(x<0||x>15||y<0||y>11){out.segs.push([px,py,x,y]);break;}const ch=m.t[y][x];
      if(ch==='y'){out.segs.push([px,py,x,y]);px=x;py=y;[dx,dy]=[-dy,-dx];}else if(ch==='r'){out.segs.push([px,py,x,y]);px=x;py=y;[dx,dy]=[dy,dx];}
      else if(ch==='n'){out.segs.push([px,py,x,y]);out.hits.add(x+','+y);break;}else if(SOLID.has(ch)&&ch!=='W'&&ch!=='A'){out.segs.push([px,py,x,y]);break;}}}return out;}
function updateE5b(dt){const P=S.p,m=S.map,d=m.def;if(P.mirrorT>0)P.mirrorT-=dt;
  if(d.emit&&!S.flags['lit:'+m.key]){const b=traceBeams(m);let n=0;for(const r of m.t)for(const c of r)if(c==='n')n++;if(n>0&&b.hits.size>=n){S.flags['lit:'+m.key]=1;sfx('fanfare');S.shake=0.2;for(const dir of ['n','s','w','e'])if(d.doors&&d.doors[dir]==='crystal')setDoor(m,dir,'O');if(d.litChest&&!S.flags['chest:dun:'+m.key]){const [x,y]=d.litChest;m.t[y][x]='C';burst(x*16+8,y*16+8,'#ffcd75',12);}}}
  if(d.stars&&!S.flags['lit:'+m.key]){const tx=Math.floor((P.x+8)/16),ty=Math.floor((P.y+13)/16),k=tx+','+ty;if(d.stars[k]&&m.lastStar!==k){m.lastStar=k;const want=(m.seq||0)+1;if(d.stars[k]===want){m.seq=want;sfx('item');if(want>=Object.keys(d.stars).length){S.flags['lit:'+m.key]=1;sfx('fanfare');if(d.litChest){const [x,y]=d.litChest;m.t[y][x]='C';burst(x*16+8,y*16+8,'#ffcd75',12);}}}else{m.seq=0;sfx('empty');S.shake=0.15;}}else if(!d.stars[k])m.lastStar=null;}
  if(P.mirrorT>0)for(const s of S.shots){if(s.kind==='arrow'||s.refl)continue;if(Math.hypot(s.x-(P.x+8),s.y-(P.y+10))<15){s.vx=-s.vx*1.4;s.vy=-s.vy*1.4;s.refl=true;s.kind='arrow';s.ang=Math.atan2(s.vy,s.vx);s.life=2;sfx('clank');burst(s.x,s.y,'#c8f4ff',6,'#ffffff');}}
  const B=S.ents.find(e=>e.type==='seraphon'&&!e.dead);if(B)for(const s of S.shots){if(!s.refl||s.dead)continue;for(const f of B.fakes||[]){if(Math.hypot(s.x-(f.x+16),s.y-(f.y+16))<14){f.gone=true;s.dead=true;burst(f.x+16,f.y+16,'#c8a0ff',12,'#ffffff');}}B.fakes=(B.fakes||[]).filter(f=>!f.gone);
    if(!s.dead&&B.state==='cast'&&Math.hypot(s.x-(B.x+16),s.y-(B.y+16))<16){s.dead=true;B.state='stun';B.t=3.6;B.fakes=[];sfx('stun');S.shake=0.4;burst(B.x+16,B.y+16,'#ffe07a',16,'#ffffff');}}
  for(const e of S.ents){if(e.type!=='wirbel')continue;const dx=e.x+8-(P.x+8),dy=e.y+8-(P.y+12),l=Math.hypot(dx,dy)||1;if(l<64&&!P.dash)moveBox(P,PHB,dx/l*34*dt,dy/l*34*dt,true);}}
function useMirror(){const P=S.p;if(P.mirrorT>0)return;P.mirrorT=0.7;sfx('item');}
function drawE5b(){const m=S.map,P=S.p;if(m.def.emit){const b=traceBeams(m);g.save();g.globalCompositeOperation='lighter';const a=0.55+0.25*Math.sin(animT*10);for(const [x0,y0,x1,y1] of b.segs){const X0=x0*16+8,Y0=y0*16+6+HUDH,X1=x1*16+8,Y1=y1*16+6+HUDH;g.fillStyle=`rgba(255,230,140,${a*0.35})`;g.fillRect(Math.min(X0,X1)-2,Math.min(Y0,Y1)-2,Math.abs(X1-X0)+4,Math.abs(Y1-Y0)+4);g.fillStyle=`rgba(255,255,230,${a})`;g.fillRect(Math.min(X0,X1)-0.5,Math.min(Y0,Y1)-0.5,Math.abs(X1-X0)+1,Math.abs(Y1-Y0)+1);}g.restore();
    for(const k of b.hits){const [x,y]=k.split(',').map(Number);g.drawImage(TARGET_ON,x*16,y*16+HUDH);}}
  if(m.def.stars)for(const k in m.def.stars){const [x,y]=k.split(',').map(Number),n=m.def.stars[k],on=(m.seq||0)>=n||S.flags['lit:'+m.key];g.fillStyle=on?'rgba(255,220,120,.5)':'rgba(120,110,170,.4)';g.fillRect(x*16+1,y*16+HUDH+1,14,14);g.fillStyle=on?'#fff6c8':'#c8c5d2';if(m.def.hidePips&&!on){g.fillRect(x*16+7,y*16+HUDH+7,2,2);}else for(let q=0;q<n;q++)g.fillRect(x*16+8-n*2+q*4,y*16+HUDH+7,2,2);}
  if(P.mirrorT>0){const v=DV[P.dir],X=Math.round(P.x+8+v[0]*9),Y=Math.round(P.y+10+v[1]*8)+HUDH;g.fillStyle='#d4a42c';g.fillRect(X-5,Y-6,10,12);g.fillStyle='#b8d4e0';g.fillRect(X-4,Y-5,8,10);g.fillStyle='#ffffff';g.fillRect(X-3,Y-4,2,5);}}
/* Gegner */
const SKORPION=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;const pal=['#3a2a5a','#5a4a8a','#8a7ab8','#b8aee0','#e0d8f8','#ffffff'].map(hx3);
  if(Math.hypot(x-16,y-5)<2.4)return [255,255,255];if(segDist(x,y,16,16,16,6)<1.7)return pick(pal,0.75-(y-6)/20,i,j);for(const s of [-1,1]){if(segDist(x,y,16+s*5,19,16+s*10,13)<1.4||Math.hypot(x-(16+s*11),y-12)<2.4)return pick(pal,0.6-s*dx/30,i,j);for(const ly of [19,22,25])if(segDist(x,y,16+s*4,ly,16+s*9,ly+2)<0.9)return pick(pal,0.3,i,j);}
  if(Math.abs(y-18)<0.9&&Math.abs(Math.abs(dx)-2)<0.9)return [255,80,120];if((dx/5.5)**2+((y-21)/6)**2<1)return pick(pal,0.55-dx/13-(y-21)/14+(Math.abs((x+y)%7-3)<0.7?0.25:0),i,j);return null;});
function skorpionAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='lunge'){moveBox(e,e.hb,e.vx*150*dt,e.vy*150*dt,false);if(e.t<=0){e.state='walk';e.t=1.2+Math.random();}}else{moveBox(e,e.hb,dx/dist*34*dt,dy/dist*34*dt,false);if(e.t<=0&&dist<60){e.state='lunge';e.t=0.3;e.vx=dx/dist;e.vy=dy/dist;}}}
function geistAI(e,dt){const P=S.p;const tx=240-P.x,ty=176-P.y;e.x+=(tx-e.x)*Math.min(1,dt*6);e.y+=(ty-e.y)*Math.min(1,dt*6);}
const GEISTC={};
function drawGeist(e,X,Y,D){g.save();g.globalAlpha=0.6+0.15*Math.sin(animT*6);const dr=S.p.dir==='left'?'right':S.p.dir==='right'?'left':S.p.dir==='up'?'down':'up',fr=Math.floor(animT*8)%4,k=dr+fr;if(!GEISTC[k])GEISTC[k]=tintOf(heroFrame(dr,fr),'#b8d4ff');D(GEISTC[k],X,Y-2);g.restore();e.lastImg=null;}
function drawWirbel(e,X,Y){for(let k=0;k<10;k++){const a=animT*4+k*0.63,r=2+k*1.3;g.fillStyle=`rgba(230,200,150,${0.75-k*0.06})`;g.fillRect(Math.round((X+8+Math.cos(a)*r)*2)/2,Math.round((Y+10+Math.sin(a)*r*0.6-k*1.2)*2)/2,2,1.5);}e.lastImg=null;}
/* Seraphon, der Sternendeuter */
const P_VIO=['#160a2e','#261448','#3a2066','#52308a','#6e46ae','#8e66cc','#b490e6','#dcc4fa'].map(hx3);
const SERAPHON=pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,29);
  {const sx=x-53,sy=y-10,r=Math.hypot(sx,sy),a=Math.atan2(sy,sx);if(r<2+6*Math.pow(Math.abs(Math.cos(2*a)),5))return r<2?[255,255,255]:pick(P_GOLD,0.9-r*0.07,i,j);}
  if(segDist(x,y,53,16,52,56)<1.2)return pick(P_GOLD,0.5-(y-16)/80,i,j);
  if(y<14&&ax<(y-1)*0.62)return pick(P_VIO,0.6-dx/14-(y-8)/30,i,j);if(y>=13&&y<16&&ax<12)return pick(P_GOLD,0.6-dx/30,i,j);
  if(Math.abs(y-20)<1.2&&Math.abs(ax-3.2)<1.4)return [255,236,150];if((dx/7)**2+((y-20)/6.5)**2<1)return y>22&&ax<5?pick(P_BEARD,0.6-dx/12,i,j):[18,10,34];
  if((dx/5)**2+((y-30)/7)**2<1&&y>25)return pick(P_BEARD,0.7-dx/12-(y-27)/20,i,j);
  if(segDist(x,y,42,32,52,36)<3.2||segDist(x,y,22,32,13,40)<3.2)return pick(P_VIO,0.6-dx/50+(n-0.5)*0.2,i,j);
  if(y>=25&&y<60){const hw=9+(y-25)*0.34;if(ax<hw&&y<58+Math.sin(x/2.4)*1.6){let v=0.52-dx/(hw*2.3)+(n-0.5)*0.2-(y>52?0.1:0);if(hash2(i>>1,j>>1,5)>0.955)return [255,240,180];if(Math.abs(dx)<1.2)return pick(P_GOLD,0.55,i,j);return pick(P_VIO,v,i,j);}}return null;});
const SER_SPOTS=[[2,2],[11,2],[2,7],[11,7],[6,1],[6,8]];
function seraphonAI(e,dt,dx,dy,dist){e.t-=dt;const hard=e.hp<=4;if(e.state==='stun'){if(e.t<=0){e.state='gone';e.t=0.6;}return;}
  if(e.state==='gone'){if(e.t<=0){const sp=SER_SPOTS.slice().sort(()=>Math.random()-0.5);e.x=sp[0][0]*16+8;e.y=sp[0][1]*16+8;e.fakes=sp.slice(1,hard?4:3).map(p=>({x:p[0]*16+8,y:p[1]*16+8}));e.state='cast';e.t=hard?2.0:2.6;e.shot=false;sfx('item');}return;}
  if(e.state==='cast'){if(!e.shot&&e.t<(hard?1.2:1.5)){e.shot=true;const P=S.p;for(const o of [e,...e.fakes]){const ax=P.x+8-(o.x+16),ay=P.y+12-(o.y+16),l=Math.hypot(ax,ay)||1,sp=hard?128:102;S.shots.push({kind:'rock',orb:true,big:true,x:o.x+16,y:o.y+14,vx:ax/l*sp,vy:ay/l*sp,life:3.5});}sfx('spit');}
    if(e.t<=0){e.state='gone';e.t=hard?0.7:1.0;e.fakes=[];}}}
function drawSeraphon(e,X,Y,D){if(e.state==='gone')return;const st=e.state==='stun';const bob=st?0:Math.round(Math.sin(animT*3)*1.5);for(const f of e.fakes||[]){g.save();g.globalAlpha=0.82;g.drawImage(SERAPHON,Math.round(f.x)+(SERAPHON._ox||0),Math.round(f.y)+(SERAPHON._oy||0)+HUDH-3+Math.round(Math.sin(animT*3+f.x)*1.5));g.restore();}
  if(st)shadow(X+16,Y+29,18);D(st?SERA_STUN:(e.state==='cast'&&e.t<1.7)?SERA_ATK:SERAPHON,X,Y-3+bob);if(st)for(let k=0;k<3;k++){const a=animT*5+k*2.1;g.fillStyle='#ffcd75';g.fillRect(Math.round((X+16+Math.cos(a)*10)*2)/2,Math.round((Y-4+Math.sin(a)*3)*2)/2,1.5,1.5);}}
