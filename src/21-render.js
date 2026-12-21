/* ---------------- Rendering ---------------- */
function drawTile(m,x,y,X,Y){const ch=m.t[y][x];const h=((x*73856093)^(y*19349663)^m.seed)>>>0;
  if(m.area==='shop'){drawShopTile(m,x,y,X,Y,ch,h);return;}
  if(ch==='h'||ch==='d'||ch==='g'){g.drawImage(T.grass[h%4],X,Y);return;}
  switch(ch){
  case '.':g.drawImage(T.grass[h%4],X,Y);{const d=(h>>>5)%34;if(d<DECO.grass.length)g.drawImage(DECO.grass[d],X,Y);}return;
  case ',':g.drawImage(T.flower[h%2],X,Y);return;
  case 's':{g.drawImage(T.path[h%3],X,Y);if(m.area==='over'){const nb=(xx,yy)=>xx<0||yy<0||xx>15||yy>11?'s':m.t[yy][xx];const pth=c=>'s=eDOW#M'.includes(c);if(!pth(nb(x,y-1)))g.drawImage(PEDGE.n,X,Y);if(!pth(nb(x,y+1)))g.drawImage(PEDGE.s,X,Y);if(!pth(nb(x-1,y)))g.drawImage(PEDGE.w,X,Y);if(!pth(nb(x+1,y)))g.drawImage(PEDGE.e,X,Y);}return;}
  case 'W':{const f=Math.floor(animT*3+x+y)%4;g.drawImage(T.water[f],X,Y);const nb=(xx,yy)=>xx<0||yy<0||xx>15||yy>11?'W':m.t[yy][xx];const ff=FOAM[Math.floor(animT*2.5)%4];const wet=c=>c==='W'||c==='=';if(!wet(nb(x,y-1)))g.drawImage(ff.n,X,Y);if(!wet(nb(x,y+1)))g.drawImage(ff.s,X,Y);if(!wet(nb(x-1,y)))g.drawImage(ff.w,X,Y);if(!wet(nb(x+1,y)))g.drawImage(ff.e,X,Y);return;}
  case '=':g.drawImage(T.bridge,X,Y);return;
  case 'M':{const gw=gateWall(m);if(gw){const top=y===0||m.t[y-1][x]!=='M';g.drawImage(gw[top?1:0][(x+y)%2],X,Y);}else g.drawImage(T.cliff,X,Y);return;}
  case 'D':g.drawImage(T.cave,X,Y);return;
  case '#':{const bl=y<11?m.t[y+1][x]:'#';const face=bl!=='#'&&bl!=='E'&&bl!=='F';g.drawImage(face?T.wallFace[x%2]:T.wallTop[h%2],X,Y);if(face&&(h>>>4)%4===1)g.drawImage(DECO.roots,X,Y);if(!face){g.fillStyle='rgba(110,86,68,.5)';if(x<15&&m.t[y][x+1]!=='#'&&m.t[y][x+1]!=='E'&&m.t[y][x+1]!=='F')g.fillRect(X+15,Y,1,16);if(x>0&&m.t[y][x-1]!=='#'&&m.t[y][x-1]!=='E'&&m.t[y][x-1]!=='F')g.fillRect(X,Y,1,16);if(y>0&&m.t[y-1][x]!=='#')g.fillRect(X,Y,16,1);}return;}
  case 'O':g.drawImage(T.doorway,X,Y);return;
  case 'L':g.drawImage(T.locked,X,Y);return;
  case 'Z':g.drawImage(T.shutter,X,Y);return;
  case 'B':g.drawImage(T.bossdoor,X,Y);return;
  case 'e':g.drawImage(T.stairs,X,Y);return;
  case 'E':case 'F':g.drawImage(T.wallFace[x%2],X,Y);g.drawImage(ch==='E'?T.eyeOpen:T.eyeShut,X,Y);return;}
  if(m.area==='over')g.drawImage(T.grass[h%4],X,Y);else{g.drawImage(T.floor[h%5],X,Y);if(h%61===7&&ch==='_'&&!m.def.haus)g.drawImage(SKULLS[(h>>>7)%2],X,Y);if(ch==='_'&&!m.def.haus&&h%61!==7){const d=(h>>>5)%23;if(d<2)g.drawImage(DECO.moss,X,Y);else if(d===2)g.drawImage(DECO.glow,X,Y);else if(d===3)g.drawImage(DECO.pebbles,X,Y);else drawBioDeco(m,x,y,h,X,Y);}if(y===1&&x===1)g.drawImage(DECO.web,X,Y);if(y===1&&x===14)g.drawImage(DECO.webR,X,Y);if(y===1){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(X,Y,16,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,Y+3,16,3);}if(x===1){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X,Y,3,16);}if(x===14){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X+13,Y,3,16);}}
  if(DEF&&TALL.has(ch)){DEF.push({k:y*16+(ch==='T'?3:0),x,y,X,Y,ch,h,m});return;}
  drawObj({x,y,X,Y,ch,h,m});}
function objImg(o){const {ch,h}=o;if(ch==='T')return h%7===3?BTREES[2]:h%5===0?BTREES[1]:BTREES[0];if(ch==='R')return ROCKS[h%3];if(ch==='X')return statueFor(o.m);return OBJ[ch];}
function drawObj(o){const {x,y,X,Y,ch,h,m}=o;useBiome(mapBiome(m));
  if(m.area==='shop'){shopObj(o);return;}
  RIM=rimFor(X+8,Y+8);
  if(ch==='T'){const img=objImg(o);g.save();g.translate(X+8,Y+16);g.transform(1,0,Math.sin(animT*1.3+x*0.7+y*0.4)*0.03,1,0,0);const ox=-LW(img)/2,oy=-LH(img);rimDraw(img,ox,oy,false);RIM=null;g.drawImage(img,ox,oy);g.restore();return;}
  if(ch==='X'){const st=statueFor(m),sy=Y+16-LH(st);rimDraw(st,X,sy,false);RIM=null;g.drawImage(st,X,sy);return;}
  if(ch==='A'){RIM=null;drawPit(m,x,y,X,Y);return;}
  const ob=ch==='R'?objImg(o):OBJ[ch];if(ob){const po=(ch==='o'||ch==='G')?pushOffset(m,x,y):null,PX=X+(po?po[0]:0)+(ob._ox2||0),PY=Y+(po?po[1]:0)+(ob._oy2||0);rimDraw(ob,PX,PY,false);g.drawImage(ob,PX,PY);}RIM=null;
  if(ch==='t')drawFlame(X+8,Y+8,x*3+y);if(ch==='3')altarFx(X,Y,m.key);}
function drawFlame(cx,by,seed){const t=animT*9+seed;const cols=['#c8453a','#ef7d57','#ffcd75','#fff3c4'];const hs=[7.5,6,4.2,2.4],ws=[3.2,2.6,1.8,1];
  for(let L=0;L<4;L++){const h=hs[L]*(0.85+0.15*Math.sin(t*1.3+L));g.fillStyle=cols[L];for(let yy=0;yy<h;yy+=0.5){const k=yy/h;const w=ws[L]*(1-k*k)*(k<0.2?0.7+k*1.5:1);const sway=Math.sin(t+yy*0.9)*k*1.2;g.fillRect(Math.round((cx-w+sway)*2)/2,Math.round((by-yy)*2)/2,Math.max(0.5,Math.round(w*4)/2),0.5);}}
  if(Math.sin(t*0.7)>0.6){g.fillStyle='#ffcd75';g.fillRect(Math.round((cx+Math.sin(t*2)*2)*2)/2,Math.round((by-9-((t*3)%4))*2)/2,0.5,0.5);}}
const SMOKE_PAL={chim:['#5e5c6c','#94929e','#cfcdd8','#f2f0f6'],ruin:['#2a1c2e','#4a3650','#6e5a72','#9a8a9c'],pale:['#6a6474','#9a96a4','#c8c4d0','#eeeaf2'],dusk:['#3e2a46','#6a5070','#9c84a0','#cdb8cc']};
function smokePuffDraw(x,y,r,a,pal,seed){if(a<=0.02||r<0.5)return;const P=SMOKE_PAL[pal]||SMOKE_PAL.chim;const s=seed||0;g.save();g.globalAlpha=Math.min(1,a);
  const lob=[[0,0,1],[-0.45,0.15,0.68],[0.48,0.1,0.62],[0.05,-0.38,0.6]];
  const disc=(cx,cy,rr,c)=>{if(typeof pxDisc==='function')pxDisc(cx,cy,rr,c);else{g.fillStyle=c;g.beginPath();g.arc(cx,cy,rr,0,Math.PI*2);g.fill();}};
  for(const [ox,oy,k] of lob)disc(x+ox*r+0.4*r*0.15,y+oy*r+r*0.18,r*k,P[0]);
  g.globalAlpha=Math.min(1,a*0.95);for(const [ox,oy,k] of lob)disc(x+ox*r-r*0.06,y+oy*r-r*0.04,r*k*0.86,P[1]);
  g.globalAlpha=Math.min(1,a*0.8);disc(x-r*0.3,y-r*0.32,r*0.48,P[2]);disc(x+r*0.12+Math.sin(s)*r*0.1,y-r*0.55,r*0.28,P[2]);
  g.globalAlpha=Math.min(1,a*0.7);disc(x-r*0.42,y-r*0.45,r*0.2,P[3]);g.restore();}
/* ---------- Dungeon-Tore: eines pro Dungeon, Verzierung passend zum Boss ---------- */
const GP=a=>a.map(hx3);
const GATE_TH=[
 {name:'Skarn',seed:11,st:P_ST,tr:P_STONE2,dark:[14,4,8],glow:[255,110,40],
  crest:(dx,dy,i,j)=>{if(Math.hypot(Math.abs(dx)-3,dy+2)<1.3)return [255,74,74];if(segDist(dx,dy,0,-4,0,-10)<1.3||segDist(Math.abs(dx),dy,3,-4,6,-8)<1)return pick(P_SHELL,0.8-dx*0.03,i,j);
    if((dx/7)**2+((dy-1)/6)**2<1){if(Math.abs(dx)<0.6&&dy>-1)return P_SHELL[0];return pick(P_SHELL,0.55-dx*0.045-dy*0.05,i,j);}return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(!c||open)return;if(ax>=18&&ax<20&&y>38&&y<58&&(j%6)<2)return [255,96,60];if(y>36&&vnoise(i/6,j/6,77)>0.7)return pick(MOSS,n,i,j);}},
 {name:'Nerida',seed:23,st:GP(['#0e2224','#16343a','#204a50','#2c6266','#3e7e7e','#5a9c98','#86bfb6','#b8e0d6']),tr:GP(['#1a2a3a','#263c50','#345268','#466a82','#5e869c','#7ea4b8','#a6c6d4','#d2e6ee']),dark:[4,16,22],glow:[60,200,190],
  crest:(dx,dy,i,j)=>{const r=Math.hypot(dx,dy);if(Math.hypot(dx,dy-8.5)<1.6)return P_WATER[6];if(Math.abs(dx)<9){const lim=5.5*(1-(dx/9)**2);if(Math.abs(dy)<lim){if(r<1.5)return [6,20,26];if(r<3.8)return pick(GP(['#0a5a5a','#12807a','#1eaa9c','#5ad8c4']),0.6-dx*0.1-dy*0.1,i,j);if(Math.abs(dy)>lim-1.2)return [18,60,70];return [206,240,234];}}return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(open){if(ax>10.5&&ax<13&&y>30)return pick(P_WATER,0.45+0.5*hash2(i,j>>2,5),i,j);return;}if(!c)return;if(ax>=26&&ax<28.5&&y>26&&y<64)return pick(P_WATER,0.4+0.55*hash2(i,j>>2,8),i,j);if(vnoise(i/5,j/5,31)>0.72)return pick(GP(['#0e4a40','#167060','#22987c','#4cc49c']),n,i,j);}},
 {name:'Borvak',seed:37,st:P_CLIFF,tr:P_WOOD,dark:[16,10,4],glow:[255,200,90],
  crest:(dx,dy,i,j)=>{if(Math.abs(dx)<2.5&&dy>0&&dy<6)return (Math.abs(dx)>1.6||dy<1||dy>5)?[60,44,20]:[255,226,130];if(segDist(dx,dy,3,-8,8,-3)<1.3||segDist(-dx,dy,3,-8,8,-3)<1.3)return pick(P_IRON,0.75-dy*0.03,i,j);
    if(segDist(dx,dy,-7,7,6,-6)<1||segDist(-dx,dy,-7,7,6,-6)<1)return pick(P_WOOD,0.6-dx*0.03,i,j);return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(open)return;const wx=ax-34;if(Math.abs(wx)/4+Math.abs(y-36)/8<1)return pick(GP(['#7a5a10','#b88a1c','#e8bc3a','#ffe07a','#fff6c8']),0.55-(dx>0?wx:-wx)*0.1-(y-36)*0.04,i,j);
    if(Math.abs(wx-7)/2.5+Math.abs(y-40)/5<1)return pick(GP(['#7a5a10','#b88a1c','#e8bc3a','#ffe07a']),0.6-(y-40)*0.06,i,j);
    if(c&&ax>=14&&ax<24&&y>=33)return pick(P_WOOD,0.5-((ax-19)/5)*(dx<0?-0.2:0.2)+((i*3)%5===0?-0.15:0)+(n-0.5)*0.2,i,j);}},
 {name:'Ignar',seed:41,st:GP(['#0c0a0e','#18141a','#241e26','#322a32','#443a40','#5a4e52','#74666a']),tr:P_IRON,dark:[20,4,2],glow:[255,90,20],
  crest:(dx,dy,i,j)=>{const a=(dx>-11&&dx<9&&dy>-5&&dy<-1.5)||segDist(dx,dy,-12,-4,-6,-3.5)<1.2||(Math.abs(dx)<3.5&&dy>=-1.5&&dy<3)||(Math.abs(dx)<7.5&&dy>=3&&dy<6.5);
    if(a)return pick(P_IRON,0.62-dx*0.02-dy*0.06,i,j);if(Math.abs(dx)<9&&dy>=6.5&&dy<8)return dy<7.2?[255,214,110]:[255,120,30];return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(!c||open)return;const v=Math.abs(vnoise(i/7,j/7,91)-0.5);if(v<0.03)return [255,214,110];if(v<0.065)return [255,110,28];if(v<0.095)return [150,40,14];}},
 {name:'Ysolde',seed:53,st:GP(['#3a5878','#4e7296','#668eb0','#82aac8','#a2c4dc','#c2dcec','#e2f0f8','#ffffff']),tr:GP(['#5a7aa0','#7696b8','#94b2d0','#b2cce2','#d0e2f0','#eaf4fa','#ffffff']),dark:[8,14,30],glow:[150,210,255],
  crest:(dx,dy,i,j)=>{const r=Math.hypot(dx,dy);if(r<1.7)return [110,190,255];for(const a of [0,Math.PI/3,2*Math.PI/3]){const c=Math.cos(a)*8.5,s=Math.sin(a)*8.5;if(segDist(dx,dy,-c,-s,c,s)<0.9)return [255,255,255];}
    if(Math.abs(r-5)<0.75)return [190,226,250];return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(open){if(y<36){const ra=Math.hypot(dx,y-34);const cell=Math.floor((dx+14)/3.5);const len=1.5+5.5*hash2(cell,1,9);const t=1-Math.abs(((dx+14)%3.5)-1.75)/1.75;if(ra>14-len*t)return dx<0?[226,244,255]:[170,214,244];}return;}
    if(!c)return;const gl=2+ax*18/28;if((y<20&&y<gl+2.6&&ax<29)||(y>=20&&y<21.6&&ax<29&&ax>26)||(ax>=24&&y<42.5+(ax-24)*0.45)||(ax>=13&&ax<25&&y>=28&&y<29.6))return n>0.3?[255,255,255]:[214,234,248];}},
 {name:'Seraphon',seed:67,st:GP(['#4a4660','#625e7a','#7e7a96','#9c98b2','#bab6cc','#d6d2e2','#eeeaf4']),tr:P_GOLD,dark:[14,6,30],glow:[170,110,255],
  crest:(dx,dy,i,j)=>{const r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);if(r<1.5)return [255,255,255];if(r<2+7*Math.pow(Math.abs(Math.cos(2*a)),6)||r<1.5+3.2*Math.pow(Math.abs(Math.sin(2*a)),6))return pick(P_GOLD,0.85-r*0.06,i,j);
    if(Math.abs(r-8.2)<0.6&&dy<5)return pick(P_GOLD,0.5-dx*0.03,i,j);return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(open){if(hash2(i,j,5)>0.975&&y<56)return [255,255,255];const ra=Math.hypot(dx,y-34);if((y<34&&ra>12.8)||(y>=34&&ax>12.8))return pick(P_GOLD,0.6-dx*0.012,i,j);return;}
    if(!c)return;const g2=Math.hypot(ax-19,y-45);if(g2<2.3)return g2<1?[255,255,255]:pick(GP(['#1a6a8a','#2a9ac0','#6ad0ee','#c8f4ff']),0.6-(dx<0?x-37:x-75)*0.15-(y-45)*0.15,i,j);}},
 {name:'Malgrim',seed:79,st:GP(['#08060a','#120e14','#1c1620','#28202c','#362c3a','#463a4a','#5a4c5e']),tr:GP(['#1a0608','#2e0a0e','#480e14','#66141c','#8a1c26','#b42a34']),dark:[6,2,6],glow:[220,30,50],
  crest:(dx,dy,i,j)=>{if(Math.hypot(dx,dy-3)<1.5)return [255,60,70];if(Math.hypot(Math.abs(dx)-5,dy-3)<1)return [190,90,255];let a=Math.abs(dx)<8.5&&dy>=1&&dy<5.5;
    for(const sx of [-8,-4,0,4,8]){const h=sx===0?9:Math.abs(sx)===8?7:5;if(dy<=1&&dy>-h&&Math.abs(dx-sx)<(dy+h)*0.36)a=true;}if(a)return pick(P_GOLD,0.5-dx*0.03-dy*0.04,i,j);return null;},
  extra:(x,y,dx,ax,c,i,j,n,open)=>{if(open)return;const gl=2+ax*18/28;if(!c){if(y<20&&ax<30&&y>gl-5&&y<gl+0.5&&Math.abs((ax%7)-3.5)<(y-(gl-5))*0.42)return [28,22,32];return;}
    if(ax>=18&&ax<20&&y>36&&y<58&&(j%5)<2)return [255,50,60];const v=Math.abs(vnoise(i/8,j/8,17)-0.5);if(v<0.02)return [150,20,34];}}];
function dgate(th){const W=112,H=64,cx=56;const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  return pixArt(W,H,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-cx,ax=Math.abs(dx);const n=vnoise(i/5,j/5,th.seed)*0.5+vnoise(i/2,j/2,th.seed+3)*0.5;
    const ra=Math.hypot(dx,y-34);const open=(y>=34&&ax<14)||(y<34&&ra<14);let c=null;
    if(open){const d=Math.min(1,Math.hypot(dx/15,(y-64)/32));const t=Math.max(0,1-d*1.2);c=mix(th.dark,th.glow,t*t*0.85);if((y<34&&ra>12)||(y>=34&&ax>12))c=mix(c,[0,0,0],0.45);}
    else if(y<34&&ra<19.5){const seg=Math.atan2(34-y,dx)/Math.PI*9;let v=0.52+(n-0.5)*0.3-dx/19*0.16+(34-y)/19*0.12+(ra<15.2?-0.22:0)+(ra>18.2?0.14:0);if(Math.abs(seg-Math.round(seg))<0.08)v-=0.3;c=pick(th.tr,v,i,j);}
    else if(ax>=13&&ax<25&&y>=28&&y<33)c=pick(th.tr,0.66+(n-0.5)*0.2-(y-28)*0.06-dx/25*0.1,i,j);
    else if(ax>=14&&ax<24&&y>=33){const sx=(ax-19)/5*(dx<0?-1:1);let v=0.52-sx*0.24+(n-0.5)*0.25;if(j%7===3)v-=0.22;if(y>=59)v+=0.1;c=pick(th.st,v,i,j);}
    else if(y>=20&&y<27&&ax<29)c=pick(th.tr,0.55+(n-0.5)*0.2+(y<21.5?0.22:0)-(y>25.5?0.22:0)-dx/60,i,j);
    else if(y>=3&&y<20&&ax<28*(y-2)/18+1)c=pick(th.st,0.46+(n-0.5)*0.25+(ax>28*(y-2)/18-1.5?0.26:0)-dx/70,i,j);
    else if(ax>=24&&ax<45&&y>=40+(ax-24)*0.45){const row=Math.floor((j-40)/8);let v=0.46+(n-0.5)*0.3-dx/45*0.1;if((j-40)%8===0)v-=0.24;if((i+(row%2)*6)%12===0)v-=0.2;if(y<41.6+(ax-24)*0.45)v+=0.26;c=pick(th.st,v,i,j);}
    if(!open){const k=th.crest(dx,y-12,i,j);if(k)c=k;}
    const e=th.extra&&th.extra(x,y,dx,ax,c,i,j,n,open);if(e)c=e;return c;});}
const GATES=GATE_TH.map(dgate);
function drawMap(m,ox,oy){useBiome(mapBiome(m));for(let y=0;y<12;y++)for(let x=0;x<16;x++)drawTile(m,x,y,ox+x*16,oy+HUDH+y*16);
  if(m.area==='dun'&&m.def.boss)drawSeal(m,ox,oy);
  if(m.area==='dun'&&m.def.lore)loreRails(m,ox,oy);
  if(m.area==='over')for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='D'){if(typeof fassadeDraw==='function'&&fassadeDraw(m,x,y,ox,oy))continue;g.drawImage(GATES[m.def.gate||0],ox+x*16-20,oy+HUDH+y*16-16);gateFx(m.def.gate||0,ox+x*16-20,oy+HUDH+y*16-16);}
  if(typeof ofenDraw==='function')ofenDraw(m,ox,oy);
  for(const [hx,hy,key] of (m.def.houses||[])){const img=SPR[key];const X=ox+hx*16,Y=oy+HUDH+hy*16-8;const drawH=()=>{g.drawImage(img,X,Y);const chx=X+(key==='home'?12:37);for(let i=6;i>=0;i--){const k=(animT*0.28+i/7)%1;const r=1.5+k*5.5;const a=0.95*Math.pow(1-k,1.1)*Math.min(1,k*7);smokePuffDraw(chx+Math.sin(animT*1.3+i*1.7)*1.4+k*9+k*k*5,Y+3-k*25-k*k*3,r,a,isDawn()?'pale':'chim',i);}};
    if(DEF){houseShadow(img,X,Y);DEF.push({k:(hy+2)*16+4,fn:drawH});}else drawH();}
  if(m.area==='shop')drawShopItems(ox,oy);}
const WOOD={};
WOOD.floor=[0,1,2].map(v=>tile(x=>{const r=rng(v*13+3);px(x,'#8a5a34',0,0,32,32);for(let j=0;j<32;j+=8){px(x,'#5a361c',0,j,32,1);px(x,'#a06a40',0,j+1,32,1);const o=Math.floor(r()*32);px(x,'#5a361c',o,j,1,8);px(x,'#a06a40',(o+1)%32,j+1,1,7);
  for(let k=0;k<4;k++)px(x,'#7a4c2c',Math.floor(r()*26),j+2+Math.floor(r()*5),2+Math.floor(r()*6),1);px(x,'#4a2c18',Math.floor(r()*30),j+4,1,1);}}));
WOOD.face=tile(x=>{px(x,'#6b4226',0,0,32,32);for(let i=0;i<32;i+=8){px(x,'#4a2c18',i,0,1,32);px(x,'#7f5232',i+1,0,1,32);const r=rng(i+5);for(let k=0;k<4;k++)px(x,'#5e3a20',i+2+Math.floor(r()*5),Math.floor(r()*26),1,3+Math.floor(r()*4));}
  px(x,'#3a2212',0,26,32,6);px(x,'#2a180c',0,30,32,2);px(x,'#a8743f',0,0,32,3);px(x,'#c89060',0,0,32,1);});
WOOD.top=tile(x=>{px(x,'#3a2212',0,0,32,32);px(x,'#4a2c18',3,3,26,26);px(x,'#2a180c',0,15,32,2);px(x,'#5a361c',3,3,26,1);});
WOOD.counter=tile(x=>{px(x,'#1a1c2c',0,0,32,32);px(x,'#b07a48',0,0,32,12);px(x,'#d0a070',0,0,32,2);const r=rng(4);for(let k=0;k<6;k++)px(x,'#9c6a3c',Math.floor(r()*26),2+Math.floor(r()*9),4+Math.floor(r()*5),1);
  px(x,'#8a5a34',0,11,32,2);px(x,'#6b4226',0,13,32,19);for(let i=0;i<32;i+=10){px(x,'#4a2c18',i,14,1,18);px(x,'#7f5232',i+1,14,1,18);}px(x,'#3a2212',0,28,32,4);});
WOOD.shelfWall=[0,1,2,3].map(v=>tile(x=>{x.drawImage(WOOD.face,0,0);px(x,'#2a180c',0,21,32,3);px(x,'#a8743f',0,20,32,2);px(x,'#c89060',0,20,32,1);
  const r=rng(v*7+1);const cols=[['#c8453a','#e87060'],['#41a6f6','#8ad0ff'],['#38b764','#7ae08a'],['#ffcd75','#fff0b0'],['#b0623a','#d98a55'],['#8f4ec7','#c99af0']];let p=2;
  while(p<28){const w=3+Math.floor(r()*4),hh=6+Math.floor(r()*9),c=cols[Math.floor(r()*6)];const top=20-hh;px(x,'#1a1c2c',p-1,top-1,w+2,hh+1);px(x,c[0],p,top,w,hh);px(x,c[1],p,top,1,hh);px(x,'#ffffff',p,top+1,1,2);
    if(r()<.6){px(x,'#1a1c2c',p+Math.floor(w/2)-1,top-4,3,4);px(x,'#c8c0b0',p+Math.floor(w/2),top-3,1,3);}p+=w+3;}}));
WOOD.cabinet=tile(x=>{px(x,'#1a1c2c',0,0,32,32);px(x,'#4a2c18',2,0,28,32);px(x,'#24140a',4,0,24,30);px(x,'#2e1a0e',4,0,24,2);px(x,'#a8743f',2,14,28,3);px(x,'#c89060',2,14,28,1);px(x,'#a8743f',2,28,28,4);px(x,'#c89060',2,28,28,1);
  px(x,'#6b4226',2,0,2,32);px(x,'#6b4226',28,0,2,32);px(x,'#8a5a34',2,0,1,32);});
WOOD.barrel=tile(x=>{px(x,'rgba(0,0,0,.28)',5,27,22,4);ell(x,8,9,6.6,6.8,'#8a5a34','#b07a48','#6b4226','#1a1c2c');for(const yy of [8,22]){px(x,'#5b6273',4,yy,24,2);px(x,'#9aa3b5',4,yy,24,1);}
  for(const xx of [10,16,22])px(x,'#5a361c',xx,6,1,20);ell(x,8,4.3,4.6,1.6,'#a06a40','#c89060','#7a4c2c','#3a2212');});
WOOD.rug=tile(x=>{px(x,'#7a2228',0,0,32,32);px(x,'#a8403a',2,2,28,28);px(x,'#d9a23a',5,5,22,22);px(x,'#8a2a30',7,7,18,18);px(x,'#c85a48',9,9,14,14);px(x,'#ffcd75',14,14,4,4);
  for(let i=3;i<29;i+=4){px(x,'#ffcd75',i,3,2,1);px(x,'#ffcd75',i,28,2,1);}});
WOOD.door=tile(x=>{px(x,'#c9e0f0',0,0,32,32);px(x,'#e8f4fb',5,5,22,27);px(x,'#7ac47a',0,24,32,8);px(x,'#5aa84a',0,24,32,1);px(x,'#ffffff',8,8,6,1);});
function drawShopTile(m,x,y,X,Y,ch,h){
  if(ch==='#'){const bl=y<11?m.t[y+1][x]:'#';g.drawImage(bl!=='#'&&bl!=='H'?WOOD.face:WOOD.top,X,Y);return;}
  if(ch==='H'){g.drawImage(WOOD.shelfWall[(x*3+y)%4],X,Y);return;}
  if(ch==='O'){g.drawImage(WOOD.door,X,Y);return;}
  g.drawImage(WOOD.floor[h%3],X,Y);if(y===2){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X,Y,16,3);}
  if(ch==='r'){g.drawImage(WOOD.rug,X,Y);return;}
  if(TALL.has(ch)){if(DEF){DEF.push({k:y*16,x,y,X,Y,ch,h,m});return;}shopObj({x,y,X,Y,ch,h,m});}}
function shopObj(o){const {x,y,X,Y,ch}=o;
  if(ch==='K'||ch==='J'){g.drawImage(WOOD.counter,X,Y);if(ch==='J'){dot(g,'#f4e8d0',X+6,Y-3,4,6);dot(g,'#1a1c2c',X+5,Y+3,6,1);const f=Math.floor(animT*10+x)%3;g.fillStyle='#ef7d57';g.fillRect(X+7,Y-7+(f%2),2,4);g.fillStyle='#ffcd75';g.fillRect(X+7,Y-5,2,2);}}
  else if(ch==='S')g.drawImage(WOOD.cabinet,X,Y);
  else if(ch==='U')g.drawImage(WOOD.barrel,X,Y);
  else if(ch==='p')g.drawImage(SPR.plant,X,Y+1);}
let SHOPTAG=null;
function priceTag(cx,y,it){const P=S.p;const lab=String(it.price);const w=Math.ceil(tw(lab,6))+11;const x=Math.round(cx-w/2);const poor=P.rupees<it.price;
  g.fillStyle='#1a1008';g.fillRect(x-0.5,y-0.5,w+1,11);g.fillStyle='#8a5a2e';g.fillRect(x,y,w,10);g.fillStyle='#b07a42';g.fillRect(x,y,w,1);g.fillStyle='#5e3a1c';g.fillRect(x,y+9,w,1);
  g.drawImage(SPR.rupee,x+1.5,y+1.5,4.5,6.4);text(lab,x+7.5,y+0.5,{size:6,c:poor?'#ff8a7a':'#fff0c8',sh:false,title:false});}
function selCorners(cx,cy,hw,hh){const o=1+Math.sin(animT*6)*0.7;const L=cx-hw-o,R=cx+hw+o,T=cy-hh-o,B=cy+hh+o;const c='#ffcd75';
  for(const [x,y,dx,dy] of [[L,T,1,1],[R,T,-1,1],[L,B,1,-1],[R,B,-1,-1]]){g.fillStyle='#1a1008';g.fillRect(Math.min(x,x+dx*4)-0.5,y-0.5*(dy>0?1:-1)-0.5,5,2);g.fillRect(x-0.5*(dx>0?1:-1)-0.5,Math.min(y,y+dy*4)-0.5,2,5);
    g.fillStyle=c;g.fillRect(Math.min(x,x+dx*4),y-(dy>0?0:1),4,1);g.fillRect(x-(dx>0?0:1),Math.min(y,y+dy*4),1,4);}}
function drawShopItems(ox,oy){const sh=S.shop;
  SHOPITEMS.forEach((it,i)=>{if(shopHidden(it))return;const one=()=>{const spr=SPR[it.spr];const onCounter=it.ty===4;
    const cx=ox+it.tx*16+8,by=oy+HUDH+it.ty*16+(onCounter?5:14);const look=sh&&sh.look===it;
    const pul=it.deco?1:1+0.05*Math.sin(animT*3+i*1.3)+(look?0.08:0);const lift=look&&!it.deco?-1.5-Math.sin(animT*4):0;
    if(onCounter)shadow(cx,by,10,.8);
    drawSpr(spr,cx,by+lift,pul,pul,0,false,false);
    if(!it.deco){g.save();g.globalAlpha=(look?0.2:0.05)+0.08*(0.5+0.5*Math.sin(animT*3+i*1.3));drawSpr(spr,cx,by+lift,pul,pul,0,false,true);g.restore();}
    if(look)selCorners(cx,by-LH(spr)/2+lift,LW(spr)/2+1,LH(spr)/2+1);
    if(!it.deco&&(look||!shopCrowd(it)))priceTag(cx,onCounter?by+2:by+0.5,it);};
    if(DEF)DEF.push({k:it.ty*16+1,fn:one});else one();});}
function drawShopBubble(){const sh=S.shop;if(!sh)return;const b=sh.bubble;const it=sh.look;if(!b&&!it)return;const P=S.p;
  const x=10,w=236,h=48,y=HUDH+PH-h-2;tlCover(x-1,y-1,w+3,h+4,1);
  g.fillStyle='rgba(10,6,4,.55)';g.fillRect(x+2,y+3,w,h);
  g.fillStyle='#2a1a0e';g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#f2e4c4';g.fillRect(x,y,w,h);g.fillStyle='#e2cea4';g.fillRect(x,y+h-3,w,3);g.fillStyle='#fff8e6';g.fillRect(x,y,w,1);
  g.fillStyle='#b8862c';for(const [cx2,cy2] of [[x+1,y+1],[x+w-3,y+1],[x+1,y+h-3],[x+w-3,y+h-3]])g.fillRect(cx2,cy2,2,2);
  // Bildrahmen
  const fx=x+4,fy=y+5,fs=36;g.fillStyle='#5e3a1c';g.fillRect(fx-1,fy-1,fs+2,fs+2);g.fillStyle='#3a2414';g.fillRect(fx,fy,fs,fs);g.fillStyle='#4a2e18';g.fillRect(fx,fy,fs,fs/2);
  const spr=it?SPR[it.spr]:SPR.merch[0];const sc=Math.min(2,(fs-6)/Math.max(LW(spr),LH(spr)));const bob=Math.sin(animT*3)*0.8;
  g.save();g.translate(fx+fs/2,fy+fs/2+bob);g.scale(sc,sc);g.drawImage(spr,-LW(spr)/2,-LH(spr)/2);g.restore();
  const tx=fx+fs+6;
  text(it?it.name:'Oswin, der Händler',tx,y+2,{size:8,c:'#7a3a10',sh:false,title:true});
  if(it&&!it.deco){const lab=String(it.price);const poor=P.rupees<it.price;const pw=tw(lab,6)+10;g.drawImage(SPR.rupee,x+w-pw-4,y+4,5,6.7);text(lab,x+w-pw+3,y+3,{size:6,c:poor?'#c0302a':'#3a6a1c',sh:false,title:false});}
  else if(it&&it.deco)text('Nicht verkäuflich',x+w-6,y+5.5,{size:4.6,c:'#8a6a4a',sh:false,align:'right'});
  if(b){const lines=wrapW(b.text,w-(tx-x)-8,6);let n=Math.floor(b.chars);lines.slice(0,BIGTXT?2:3).forEach((l,i)=>{text(l.slice(0,Math.max(0,n)),tx,y+14+i*(BIGTXT?11:8.5),{size:6,c:'#3a2212',sh:false});n-=l.length+1;});}
  if(it&&!it.deco){const conf=sh.confirm===it;const hint=conf?(isTouch?'A: Kaufen · B: Nein':'Klick: Kaufen · Rechtsklick: Nein'):(isTouch?'A: Kaufen':'Klick oder J: Kaufen');
    if(!conf||Math.floor(animT*3)%2)text(hint,x+w-6,y+h-11,{size:6,c:conf?'#a8401a':'#7a5a3a',sh:false,align:'right'});}}

function drawSwordTrail(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy,k,a0}=swordGeom();if(k<0.12)return;const X0=ox+SX,Y0=oy+HUDH+SY;
  const span=Math.min(1.6,a-a0);if(span<=0.02)return;const fade=k>0.62?Math.max(0,1-(k-0.62)/0.38):1;const N=10;
  g.save();
  for(let n=0;n<N;n++){const t0=span*n/N,t1=span*(n+1)/N;const al=(1-n/N)*fade;const a1=a-t1,a2=a-t0;
    // Sichel: aussen breit, innen schmaler werdend
    const rin=8+n*0.35;
    g.fillStyle=`rgba(255,190,110,${(0.32*al).toFixed(3)})`;g.beginPath();g.arc(X0,Y0,12.6,a1,a2);g.arc(X0,Y0,rin,a2,a1,true);g.closePath();g.fill();
    g.fillStyle=`rgba(255,236,190,${(0.55*al).toFixed(3)})`;g.beginPath();g.arc(X0,Y0,13.7,a1,a2);g.arc(X0,Y0,11.4,a2,a1,true);g.closePath();g.fill();
    g.fillStyle=`rgba(255,255,245,${(0.9*al).toFixed(3)})`;g.beginPath();g.arc(X0,Y0,13.9,a1,a2);g.arc(X0,Y0,13.2,a2,a1,true);g.closePath();g.fill();}
  g.restore();
  if(k>0.3&&k<0.75){const R=v=>Math.round(v*2)/2;for(let n=0;n<4;n++){const sp=0.25+n*0.22,r=9.5+((n*5+Math.floor(animT*40))%5);g.fillStyle=`rgba(255,240,200,${0.8-n*0.15})`;g.fillRect(R(X0+Math.cos(a-sp)*r),R(Y0+Math.sin(a-sp)*r),0.5,0.5);}}}
function drawSword(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy}=swordGeom();const ca=Math.cos(a),sa=Math.sin(a);const X0=ox+SX,Y0=oy+HUDH+SY;
  const R=v=>Math.round(v*2)/2;const nx=-sa,ny=ca;
  const SWL=0.76;const put=(d,o,c)=>{d=d<4?d:4+(d-4)*SWL*1.08;g.fillStyle=c;g.fillRect(R(X0+ca*d+nx*o)-0.25,R(Y0+sa*d+ny*o)-0.25,0.75,0.75);};
  // Umriss
  for(let d=0.5;d<=17.5;d+=0.5){const w=d<2.5?0.5:d<3.6?2.8:d<4.6?0.5:d>15.5?Math.max(0,0.8-(d-15.5)*0.5):0.8;for(let o=-w-0.5;o<=w+0.5;o+=0.5)put(d,o,'#141320');}
  // Knauf, Griff
  put(0.8,0,'#c8303a');put(1.2,0,'#ff7070');for(let d=1.6;d<2.6;d+=0.5){put(d,0,(Math.round(d*2)%2)?'#8a5a2b':'#6b4423');}
  // Parierstange mit Edelstein
  for(let o=-2.5;o<=2.5;o+=0.5){const lt=o<0;put(3.3,o,lt?'#ffcd75':'#d9a23a');}put(3.3,0,'#c8303a');
  // Klinge
  for(let d=4.2;d<=17;d+=0.5){const tip=d>15.8;
    if(!tip){put(d,-0.5,'#e8f0fa');put(d,0.5,'#8aa0b8');}put(d,0,d<14?'#ffffff':'#f4f8ff');}
  // Glanz an der Spitze
  if(P.atk>0){const k=1-P.atk/ATK;if(k>0.35&&k<0.7){put(16.5,-0.5,'#ffffff');g.fillStyle='rgba(255,255,255,.8)';const tx=R(X0+ca*13.3),ty=R(Y0+sa*13.3);g.fillRect(tx-1.5,ty-0.25,3,0.5);g.fillRect(tx-0.25,ty-1.5,0.5,3);}}}
let SX=0,SY=0;
function drawPlayer(X,Y){const P=S.p;if(S.cut&&S.cut.hideP)return;if(P.inv>0&&!S.dying&&Math.floor(P.inv*20)%2)return;
  let dir=P.dir;if(S.dying)dir=['down','left','up','right'][Math.floor(animT*12)%4];if(S.hold)dir='down';
  const fr=P.walk>0&&P.atk<=0?Math.floor(P.walk*9)%4:0;
  shadow(X+8,Y+15,9);
  if(P.atk>0&&dir==='up'){drawSwordTrail();drawSword();}
  heroSatz();const mv=P.walk>0&&!S.hold;if(dir!=='up')drawScarf(X,Y,dir,mv);
  if(P.bowPose>0&&P.poseItem==='fire'&&dir==='up'){if(typeof itemZeig==='function')itemZeig(ITEMSPR.fire,X+9,Y+5,-Math.PI/2,14);else g.drawImage(ITEMSPR.fire,X+3,Y-7,11,11);}else if(P.bowPose>0&&P.bow&&dir==='up'){g.save();g.translate(X+8,Y+3);g.rotate(-Math.PI/2);g.scale(-1,1);g.drawImage(SPR.bow,-4,-7,8,14);g.restore();}
  RIM=rimFor(X+8,Y+8);rimDraw(HERO[dir][fr],X,Y,false);RIM=null;g.drawImage(HERO[dir][fr],X,Y);if(dir==='up')drawScarf(X,Y,dir,mv);
  if(P.atk>0&&dir!=='up'){drawSwordTrail();drawSword();}
  if(P.bowPose>0&&P.poseItem==='fire'&&dir!=='up'){const v=DV[dir];if(typeof itemZeig==='function')itemZeig(ITEMSPR.fire,X+8+v[0]*4,Y+10+v[1]*2,Math.atan2(v[1],v[0]),14);else g.drawImage(ITEMSPR.fire,X+3+v[0]*8,Y+2+v[1]*7,11,11);}else if(P.bowPose>0&&P.bow&&dir!=='up'){const v=DV[dir];g.save();g.translate(X+8+v[0]*7,Y+10+v[1]*7);g.rotate(Math.atan2(v[1],v[0]));g.scale(-1,1);g.drawImage(SPR.bow,-4,-7,8,14);g.restore();}
  if(S.hold){const s=ITEMSPR[S.hold.item];if(s){g.drawImage(s,X+8-Math.floor(LW(s)/2),Y-LH(s)-1);}}}
function drawEnt(e,ox,oy){const X=Math.round(e.x+ox),Y=Math.round(e.y+oy+HUDH);
  const fl=e.inv>0.17;RIM=rimFor(e.x+8,e.y+HUDH+8);const D=(c,x,y)=>{e.lastImg=c;x+=c._ox||0;y+=c._oy||0;if(c._boss&&bossPose(e,c,x,y,fl))return;if(!fl)rimDraw(c,x,y);g.drawImage(fl?whiteOf(c):c,x,y);};
  const sp=e.spawnT>0?Math.max(0.05,1-e.spawnT/0.35):1;
  const sh=(w)=>shadow(X+8,Y+15,w*sp);
  const T2=(img,cx,by,sx,sy,rot,flip)=>{e.lastImg=img;drawSpr(img,cx,by,sx*sp,sy*sp,rot,flip,fl);};
  switch(e.type){
  case 'merchant':{const sh2=S.shop;const talking=sh2&&sh2.bubble&&sh2.bubble.chars<sh2.bubble.text.length;const blink=(animT%3.2)>3.05;
    const fr=talking?(Math.floor(animT*10)%2?2:0):blink?1:0;const hop=sh2&&sh2.happy>0?Math.round(Math.abs(Math.sin(sh2.happy*10))*3):0;D(SPR.merch[fr],X,Y+(Math.floor(animT*1.5)%2)-hop);break;}
  case 'npc':sh(10);D(Math.floor(animT*(e.walking?7:2))%2?SPR.oldman2:SPR.oldman,X,Y-Math.round(e.hop||0));if(!S.p.sword){g.fillStyle='#ffcd75';g.fillRect(X+7,Y-8+Math.round(Math.sin(animT*5)*1.5),2,4);g.fillRect(X+7,Y-3+Math.round(Math.sin(animT*5)*1.5),2,1);}break;
  case 'nerida':drawNerida(e,X,Y,D,sh);break;
  case 'mimik':drawMimik(e,X,Y,D,sh);break;
  case 'folk':drawFolk(e,X,Y,D,sh);break;
  case 'schrat':drawSchrat(e,X,Y,D,sh);break;
  case 'hand':drawHand(e,X,Y,D,sh);break;
  case 'irrlicht':drawIrr(e,X,Y,D,sh);break;
  case 'laeufer':D(LAEUFER,X,Y+Math.round(Math.sin(animT*6+e.x)*0.6));break;
  case 'schatten':sh(10);D(SCHATTEN,X,Y-(Math.floor(e.anim*8)%2));break;
  case 'borvak':drawBorvak(e,X,Y,D,sh);break;
  case 'schnecke':sh(11);D(SCHNECKE,X,Y);break;
  case 'funke':drawFunke(e,X,Y);break;
  case 'golem':sh(12);D(GOLEM,X,Y-1+(Math.floor(e.anim*3)%2));break;
  case 'ignar':drawIgnar(e,X,Y,D);break;
  case 'spinne':sh(10);D(EISSPINNE,X,Y-(Math.floor(e.anim*8)%2));break;
  case 'wolf':sh(11);D(WOLF,X,Y-(e.state==='lunge'?2:Math.floor(e.anim*8)%2));break;
  case 'maus':D(MAUS[e.state==='hide'?0:1],X,Y);break;
  case 'wurm':D(e.state==='dig'?WURM_M:WURM[Math.floor(animT*5)%2],X,Y);break;
  case 'ysolde':drawYsolde(e,X,Y,D);break;
  case 'skorpion':sh(11);D(SKORPION,X,Y-(Math.floor(e.anim*8)%2));break;
  case 'geist':drawGeist(e,X,Y,D);break;
  case 'wirbel':drawWirbel(e,X,Y);break;
  case 'seraphon':drawSeraphon(e,X,Y,D);break;
  case 'gardist':drawGardist(e,X,Y,D,sh);break;
  case 'schemen':sh(10);D(SCHEMEN,X,Y-(Math.floor(e.anim*8)%2));break;
  case 'malgrim':drawMalgrim(e,X,Y,D);break;
  case 'pilz':drawPilz(e,X,Y,D,sh);break;
  case 'ritter':drawRitter(e,X,Y,D,sh);break;
  case 'blob':{let sx=1,sy=1;const z=e.z||0;
    if(e.state==='idle'){const w=Math.sin(e.anim*7)*0.07;sx=1+w;sy=1-w;}
    else if(e.state==='wind'){const k=1-e.t/0.18;sx=1+0.3*k;sy=1-0.27*k;}
    else if(e.state==='hop'){const k=Math.min(1,e.ht/0.38);sx=0.84+0.16*k;sy=1.2-0.2*k;}
    else if(e.state==='land'){const k=e.t/0.14;sx=1+0.32*k;sy=1-0.28*k;}
    shadow(X+8,Y+15,12*sp*(1-z/14));T2(SPR.blob,X+8,Y+15-z,sx,sy,0,e.face);break;}
  case 'spuck':{sh(12);let s=1,ox2=0,oy2=0;const v=DV[e.dir];
    if(e.state==='aim'){const k=1-e.t/0.5;s=1+0.18*k;ox2=Math.round(Math.sin(animT*70)*k);}
    else oy2=-(Math.floor(e.anim*8)%2);
    if(e.recoil>0){const k=e.recoil/0.15;ox2-=Math.round(v[0]*3*k);oy2-=Math.round(v[1]*3*k);s=1-0.14*k;}
    if(e.state!=='aim'){const f=Math.floor(e.anim*8)%2;g.fillStyle='#1a1c2c';g.fillRect(X+3+f*2,Y+14,3,2);g.fillRect(X+10-f*2,Y+14,3,2);g.fillStyle='#b8502e';g.fillRect(X+4+f*2,Y+14,1,1);g.fillRect(X+11-f*2,Y+14,1,1);}
    T2(SPR.spuck[e.dir],X+8+ox2,Y+14+oy2,s,s,0,false);break;}
  case 'bat':{const fly=e.state!=='rest';
    if(fly){const bob=Math.sin(e.anim*8)*2;shadow(X+8,Y+15,7*sp,.7);const cyc=[SPR.bat1,SPR.batMid,SPR.bat2,SPR.batMid];const img=cyc[Math.floor(e.anim*(e.state==='dive'?24:14))%4];
      const wk=e.wake>0?Math.round(Math.sin(animT*60)):0;const tilt=e.state==='dive'?(e.vx<0?-0.35:0.35):Math.sin(e.anim*3)*0.12;T2(img,X+8+wk,Y+9+bob,1,1,tilt,false);}
    else{const br=1+Math.sin(e.anim*3)*0.05;sh(8);T2(SPR.bat2,X+8,Y+14,1/br,br,0,false);}
    break;}
  case 'skel':{const hop=e.jump>0?Math.round(Math.sin((0.3-e.jump)/0.3*Math.PI)*7):0;sh(10);
    const walk=e.state==='walk';const fr=walk?Math.floor(e.anim*6)%2:0;const bob=walk&&fr?-1:0;const shake=e.state==='wind'?Math.round(Math.sin(animT*60)):0;const face=e.facex<0;
    const tilt=e.jump>0?(face?0.3:-0.3):e.state==='lunge'?(face?-0.25:0.25):e.state==='rec'?(face?0.08:-0.08):0;
    T2(SPR.skel[fr],X+8+shake,Y+16-hop+bob,1,1,tilt,face);
    let ang=walk?(-0.6+Math.sin(e.anim*6)*0.35):e.state==='wind'?-2.3:e.state==='lunge'?0.9:e.state==='rec'?0.5:-0.3;if(face)ang=Math.PI-ang;
    const hx=X+8+(face?-5:5)+shake,hy=Y+9-hop+bob;const ca=Math.cos(ang),sa=Math.sin(ang);
    skelKlinge(hx,hy,ang,fl);
    break;}
  case 'boss':{if(e.emerge!=null&&e.emerge<=0)break;const em=e.emerge!=null&&e.emerge<1;if(em){g.save();g.beginPath();g.rect(X-14,Y-40,60,69);g.clip();g.translate(0,Math.round((1-e.emerge)*32));}else shadow(X+16,Y+29,26*sp);
    if(e.state==='stun')T2(SPR.belly[Math.floor(animT*10)%2],X+16+Math.round(Math.sin(animT*30)),Y+32,1,1,0,false);
    else{const mv=e.state==='walk'||e.state==='charge';const fr=mv?Math.floor(e.anim*(e.state==='charge'?16:7))%2:0;
      let sx=1,sy=1,shk=0;if(e.state==='wind'){const k=1-e.t/(e.windT||0.75);sy=1+0.12*k;sx=1-0.06*k;shk=Math.round(Math.sin(animT*70)*1.5);}
      if(e.state==='spit'){const k=e.t>0.45?1-(e.t-0.45)/0.45:Math.max(0,e.t/0.45);sx=1+0.1*k;sy=1+0.1*k;}
      T2(SPR.boss[e.dir][fr],X+16+shk,Y+32+(mv&&fr?-1:0),sx,sy,0,false);}
    if(e.state==='stun'){for(let i=0;i<3;i++){const a=animT*5+i*2.1;g.fillStyle='#ffcd75';g.fillRect(X+16+Math.round(Math.cos(a)*10),Y-2+Math.round(Math.sin(a)*3),2,2);}}
    if(em)g.restore();
    break;}}}
const isDawn=()=>!!(S&&S.flags.dawn&&!S.night);
function sunDir(){return isDawn()?[0.75,0.4]:[-1.2,0.45];}
const SUN={get 0(){return sunDir()[0];},get 1(){return sunDir()[1];}};
function lightPts(m){if(m._lp)return m._lp;const L=[];for(let y=0;y<12;y++)for(let x=0;x<16;x++){const ch=m.t[y][x];if(ch==='t'||ch==='J')L.push([x*16+8,HUDH+y*16+(ch==='J'?-2:4)]);}m._lp=L;return L;}
function rimFor(cx,cy){if(!S)return null;const m=S.map;if(m.area==='over')return isDawn()?{dx:-0.5,dy:-0.4,c:'#fff2c8',a:0.55}:{dx:0.5,dy:-0.35,c:'#ff9a58',a:0.9};
  let best=null,bd=1e9;for(const l of lightPts(m)){const d=Math.hypot(cx-l[0],cy-l[1]);if(d<bd){bd=d;best=l;}}if(!best||bd>110)return null;
  const dx=(best[0]-cx)/(bd||1),dy=(best[1]-cy)/(bd||1);return {dx:Math.round(dx*1.2)/2,dy:Math.round(dy*1.2)/2,c:m.area==='shop'?'#ffc070':'#ff8a40',a:0.95*(1-bd/110)};}
function heroImg(){const P=S.p;return HERO[P.dir][P.walk>0&&P.atk<=0?Math.floor(P.walk*9)%4:0];}
function drawCastShadows(defs){const m=S.map;const subj=[];
  for(const o of defs){if(o.fn)continue;const img=objImg(o);if(!img)continue;if(o.ch==='T')subj.push([img,o.X+8,o.Y+15.5,1.25]);else if(o.ch==='X')subj.push([img,o.X+8,o.Y+15.5,1]);else if('RbNPCcKJUSp'.includes(o.ch)&&m.area!=='shop')subj.push([img,o.X+8,o.Y+15,0.8]);}
  if(!S.dying)subj.push([heroImg(),S.p.x+8,S.p.y+HUDH+15.5,1]);
  for(const e of S.ents){if(e.dead||e.spawnT>0)continue;const img=e.type==='npc'?SPR.oldman:e.type==='merchant'?SPR.merch[0]:e.lastImg;if(!img)continue;if(e.type==='bat'&&e.state!=='rest')continue;
    const w=e.type==='boss'?16:8;subj.push([img,e.x+w,e.y+HUDH+(e.type==='boss'?30:15.5)-(e.z||0)*0,1]);}
  if(m.area==='over'){for(const [img,cx,by,len] of subj)castShadow(img,cx,by,SUN[0],SUN[1],isDawn()?0.2:0.3,len*(isDawn()?0.8:1.5));return;}
  const L=[];for(let y=0;y<12;y++)for(let x=0;x<16;x++){const ch=m.t[y][x];if(ch==='t'||ch==='J')L.push([x*16+8,HUDH+y*16+(ch==='J'?-2:6)]);}
  for(const [img,cx,by,len] of subj){let best=null,bd=1e9;for(const l of L){const d=Math.hypot(cx-l[0],by-l[1]);if(d<bd){bd=d;best=l;}}
    if(!best||bd>140||bd<4)continue;const dx=(cx-best[0])/bd,dy=(by-best[1])/bd;castShadow(img,cx,by,dx,dy,0.42*(1-bd/140),len*(0.8+bd/140));}}
function wallFront(m){if(m.area==='over')return;const shop=m.area==='shop';
  for(let x=0;x<16;x++){if(m.t[11][x]!=='#')continue;const X=x*16,Y=HUDH+176;g.drawImage(shop?WOOD.top:T.wallTop[x%2],0,0,32,14,X,Y-7,16,7);g.fillStyle=shop?'#7a4c2c':'#4a3a2e';g.fillRect(X,Y-7,16,1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X,Y-1,16,1);}
  for(let y=1;y<11;y++)for(const x of [0,15]){if(m.t[y][x]!=='#')continue;const X=x*16+(x?-3:16),Y=HUDH+y*16;g.drawImage(shop?WOOD.top:T.wallTop[y%2],0,0,6,32,X,Y,3,16);g.fillStyle=shop?'#7a4c2c':'#4a3a2e';g.fillRect(x?X:X+2.5,Y,0.5,16);}}
function overworldMood(m,ox,oy){
  if(isDawn()){g.globalCompositeOperation='soft-light';const gr=g.createLinearGradient(0,HUDH,PW,HUDH+PH);gr.addColorStop(0,'rgba(255,230,150,.55)');gr.addColorStop(1,'rgba(255,200,140,.2)');g.fillStyle=gr;g.fillRect(0,HUDH,PW,PH);
    g.globalCompositeOperation='lighter';const sg=g.createRadialGradient(0,HUDH,0,0,HUDH,200);sg.addColorStop(0,'rgba(255,220,150,.16)');sg.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=sg;g.fillRect(0,HUDH,PW,PH);g.globalCompositeOperation='source-over';return;}
  g.globalCompositeOperation='multiply';const mg=g.createLinearGradient(0,HUDH,0,HUDH+PH);mg.addColorStop(0,'#7a6aa8');mg.addColorStop(0.55,'#b48aa0');mg.addColorStop(1,'#d8a088');g.fillStyle=mg;g.fillRect(0,HUDH,PW,PH);
  g.globalCompositeOperation='soft-light';const sg=g.createRadialGradient(PW+40,HUDH+30,10,PW+40,HUDH+30,260);sg.addColorStop(0,'rgba(255,150,70,.8)');sg.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=sg;g.fillRect(0,HUDH,PW,PH);
  g.globalCompositeOperation='source-over';
  const L=[];for(const [hx,hy,key] of (m.def.houses||[])){const X=ox+hx*16,Y=oy+HUDH+hy*16-8;for(const wx of [11,37])L.push({x:X+wx,y:Y+46,r:26+Math.sin(animT*3+wx)*1.5,c:'rgba(255,190,100,.38)'});if(key==='house')L.push({x:X+24,y:Y+26,r:18,c:'rgba(255,190,100,.3)'});}
  for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='D')L.push({x:ox+x*16+8,y:oy+HUDH+y*16+10,r:44+Math.sin(animT*5)*3,c:'rgba(255,110,50,.4)'});
  for(const e of S.ents)if(e.type==='blob')L.push({x:e.x+8,y:e.y+HUDH+10,r:14,c:'rgba(170,110,240,.18)'});
  for(const a of AMB)if(a.s>0.7)L.push({x:((a.x%PW)+PW)%PW,y:a.y+HUDH,r:5,c:'rgba(255,140,60,.35)'});
  L.push({x:S.p.x+8,y:S.p.y+HUDH+8,r:46,c:'rgba(255,170,110,.08)'});lightPass(L,0.2);
  const vg=g.createRadialGradient(PW/2,HUDH+PH/2,PH*0.3,PW/2,HUDH+PH/2,PW*0.75);vg.addColorStop(0,'rgba(20,6,30,0)');vg.addColorStop(1,'rgba(20,6,30,.45)');g.fillStyle=vg;g.fillRect(0,HUDH,PW,PH);}
function cloudShadows(){for(let i=0;i<3;i++){const t=animT*5+i*150;const cx=(t%440)-90,cy=HUDH+30+i*62+Math.sin(animT*0.15+i*2)*12;
  g.save();g.translate(cx,cy);g.scale(1.7,1);const gr=g.createRadialGradient(0,0,4,0,0,42);gr.addColorStop(0,'rgba(10,20,45,.17)');gr.addColorStop(0.6,'rgba(10,20,45,.1)');gr.addColorStop(1,'rgba(10,20,45,0)');g.fillStyle=gr;g.fillRect(-44,-44,88,88);g.restore();}}
function drawEntR(e,ox,oy){drawEnt(e,ox,oy);RIM=null;}
function drawFx(){for(const f of S.fx){const k=1-f.t/0.2;g.save();g.globalAlpha=Math.max(0,f.t/0.2);drawSpr(f.img,f.x,f.y+HUDH+LH(f.img)/2,1+k*0.7,1+k*0.7,0,false,true);g.restore();}}
function drawItem(it,ox,oy){if(it.life!==null&&it.life<2&&Math.floor(it.life*12)%2)return;const X=Math.round(it.x+ox),Y=Math.round(it.y+oy+HUDH-it.z);
  shadow(X+5,Math.round(it.y+oy+HUDH)+10,7,Math.max(.3,1-it.z/12));
  switch(it.type){
  case 'r1':g.drawImage(SPR.rupee,X+2,Y);if(Math.floor(animT*3)%4===0){g.fillStyle='#fff';g.fillRect(X+3,Y+1,1,1);}break;
  case 'r5':g.drawImage(SPR.rupee5,X+2,Y);break;
  case 'heart':g.drawImage(HEARTF,X+1,Y+2);break;
  case 'arrows':g.drawImage(SPR.arrows,X,Y);break;
  case 'key':g.drawImage(SPR.key,X+1,Y-1);break;
  case 'hc':g.drawImage(SPR.hc,X-3,Y-4+Math.round(Math.sin(animT*3)*2));break;}}
function drawShot(s,ox,oy){const X=Math.round(s.x+ox),Y=Math.round(s.y+oy+HUDH);
  if(s.kind==='arrow'){if(s.ang!=null){const a=SPR.arrow.right;g.save();g.translate(X,Y);g.rotate(s.ang);g.drawImage(a,-LW(a)/2,-LH(a)/2);g.restore();}else{const a=SPR.arrow[s.dir];g.drawImage(a,X-Math.floor(LW(a)/2),Y-Math.floor(LH(a)/2));}}
  else if(s.orb){g.fillStyle='#173a7a';g.fillRect(X-3.5,Y-2.5,7,5);g.fillRect(X-2.5,Y-3.5,5,7);g.fillStyle='#4a8cd4';g.fillRect(X-2.5,Y-2.5,5,5);g.fillStyle='#c4e4fa';g.fillRect(X-1.5,Y-1.5,2,2);}
  else{const r=s.big?3:2;g.fillStyle='#1a1c2c';g.fillRect(X-r-1,Y-r,2*r+2,2*r);g.fillRect(X-r,Y-r-1,2*r,2*r+2);g.fillStyle=s.big?'#9a2a36':'#8b93a3';g.fillRect(X-r,Y-r,2*r,2*r);g.fillStyle='#e4e8ee';g.fillRect(X-r+1,Y-r+1,1,1);}}
function drawHUD(){if(LAYOUT==='wide'){drawHUDWide();return;}const P=S.p;g.fillStyle='#141220';g.fillRect(0,0,W,HUDH);g.fillStyle='#57506e';g.fillRect(0,HUDH-2,W,1);g.fillStyle='#2c2640';g.fillRect(0,HUDH-1,W,1);
  text('-LEBEN-',8,2,{size:6,c:'#c8453a',k:0.7});
  for(let i=0;i<P.max/2;i++){const hx=8+(i%9)*9,hy=13+Math.floor(i/9)*8;const v=P.hp-i*2;g.drawImage(v>=2?HEARTF:v===1?HEARTH:HEARTE,hx,hy);}
  g.drawImage(SPR.rupee,112,5);text(String(P.rupees).padStart(3,'0'),121,5,{size:7});
  g.drawImage(SPR.key,112,17,5,7);text('x'+P.keys,121,17,{size:7});
  if(P.bow){g.drawImage(SPR.arrows,150,4,8,8);text(String(P.arrows).padStart(2,'0'),160,5,{size:7});}
  if(P.bottles){g.drawImage(ITEMSPR.bottle,66,2,9,9);text((P.fairies||0)+'/'+P.bottles,76,2,{size:6,c:'#f4c0f4',k:0.7});}
  if(P.bossKey)g.drawImage(SPR.bossKey,152,17,6,8);if(P.bombBag){g.drawImage(ITEMSPR.bombs,172,16,8,8);text(String(P.bombs).padStart(2,'0'),182,17,{size:7,c:P.bsel==='bomb'?'#ffcd75':'#f4f4f4'});}
  // Item-Boxen
  for(const [bx,lab,spr] of [[196,'B',bIcon(P)],[224,'A',swordIcon(P)]]){g.fillStyle='#1a1c2c';g.fillRect(bx,4,24,24);g.fillStyle='#57506e';g.fillRect(bx+1,5,22,22);g.fillStyle='#0b0a12';g.fillRect(bx+2,6,20,20);
    if(spr)g.drawImage(spr,bx+4,8,16,16);text(lab,bx+1,1,{size:5,c:lab==='A'?'#ef7d57':'#41a6f6'});}
  if(!musicOn)text('♪ aus',176,24,{size:5,c:'#566c86'});}
function drawPanels(){if(LAYOUT!=='wide')return;for(const [x0,w] of [[-PX0,PX0],[256,PX0]]){
  g.fillStyle='#120f1c';g.fillRect(x0,0,w,H);for(let y=0;y<H;y+=16)for(let x=0;x<w;x+=16){const r=((x*7+y*13+x0)&3);g.fillStyle=r===0?'#18142a':r===1?'#151124':'#130f20';g.fillRect(x0+x+0.5,y+0.5,15,15);}
  g.fillStyle='#57506e';g.fillRect(x0===256?256:-1,0,1,H);g.fillStyle='#2c2640';g.fillRect(x0===256?257:-2,0,1,H);}}
function drawHUDWide(){const P=S.p;const L=-PX0+4,R=260;
  const B=BIGTXT?1:0;text('Leben',L,B?1:5,{size:6,c:'#c8453a',k:0.8});
  for(let i=0;i<P.max/2;i++){const hx=L+(i%4)*9,hy=18+B*3+Math.floor(i/4)*9;const v=P.hp-i*2;g.drawImage(v>=2?HEARTF:v===1?HEARTH:HEARTE,hx,hy);}
  const y0=18+B*3+Math.ceil(P.max/8)*9+10;
  g.drawImage(SPR.rupee,L,y0);text(String(P.rupees).padStart(3,'0'),L+9,y0+1,{size:7});
  g.drawImage(SPR.key,L,y0+14+B*3,5,7);text('x'+P.keys,L+9,y0+15+B*3,{size:7});
  if(P.bow){g.drawImage(SPR.arrows,L-1,y0+27+B*6,8,8);text(String(P.arrows).padStart(2,'0'),L+9,y0+28+B*6,{size:7});}
  if(bIcon(P))text('B: '+(EQ_NAME[P.bsel]&&P[EQ_HAS[P.bsel]]?EQ_NAME[P.bsel]:P.bow?'Bogen':'Haken'),L,y0+67+B*14,{size:5,c:'#ffcd75',maxw:Math.max(20,-L-3)});
  if(P.bottles)text('Fee '+(P.fairies||0)+'/'+P.bottles,L,y0+78+B*16,{size:5,c:'#f4c0f4'});
  if(P.bombBag){g.drawImage(ITEMSPR.bombs,L-1,y0+54+B*12,8,8);text(String(P.bombs).padStart(2,'0'),L+9,y0+55+B*12,{size:7,c:P.bsel==='bomb'?'#ffcd75':'#f4f4f4'});}
  if(P.bossKey){g.drawImage(SPR.bossKey,L,y0+42+B*9,6,8);text('Boss',L+9,y0+43+B*9,{size:5,c:'#ffcd75'});}
  const ex=[[P.lantern,SPR.lantern],[P.boots,SPR.boots],[P.shield,SPR.shield],[P.lucky,SPR.amulet]].filter(e=>e[0]);{const frei=y0+(P.bottles?86:75)+B*16,zwei=Math.ceil(ex.length/2)*17;if(frei<=H-38||frei+zwei<=H-2){const yi=Math.max(H-38,frei);ex.forEach((e,i)=>g.drawImage(e[1],L+(i%2)*17,yi+Math.floor(i/2)*17,14,14));}else{const yi=Math.min(H-13,Math.max(frei,H-26));ex.forEach((e,i)=>g.drawImage(e[1],L+i*12,yi,11,11));}}   /* Edo 21.12. 23:09: Zubehör weicht der Fee-Zeile aus */
  for(const [by,lab,spr] of [[10,'A',swordIcon(P)],[46,'B',bIcon(P)]]){const bx=R+Math.max(0,(PX0-32)/2);g.fillStyle='#1a1c2c';g.fillRect(bx,by,26,26);g.fillStyle='#57506e';g.fillRect(bx+1,by+1,24,24);g.fillStyle='#0b0a12';g.fillRect(bx+2,by+2,22,22);
    if(spr)g.drawImage(spr,bx+5,by+5,16,16);text(lab,bx+1,by-7,{size:5,c:lab==='A'?'#ef7d57':'#41a6f6'});}
  if(S.area==='dun'&&S.cx<70){const bx=R+Math.max(0,(PX0-36)/2);const dx0=Math.floor(S.cx/10)*10;text(dx0===60?'Aschethron':dx0===50?'Sternwarte':dx0===40?'Frostbau':dx0===30?'Schmiede':dx0===20?'Höhlen':dx0===10?'Mühle':'Ruine',bx,92,{size:5,c:'#94b0c2',maxw:Math.max(20,256+PX0-bx-3)});for(let y=0;y<4;y++)for(let x=0;x<3;x++){const k=(dx0+x)+','+y;if(!DUN[k])continue;const vis=S.visited[k];g.fillStyle=vis?'#57506e':'#221d32';g.fillRect(bx+x*12,100+y*9,11,8);
    if(S.cx===dx0+x&&S.cy===y){g.fillStyle='#ffcd75';g.fillRect(bx+x*12+4,100+y*9+3,3,2);}if(DUN[k].boss&&(vis||P.bossKey)){g.fillStyle='#c8453a';g.fillRect(bx+x*12+1,100+y*9+1,2,2);}}}
  if(!musicOn)text('♪ aus',R+4,H-12,{size:5,c:'#566c86'});}
function drawDialog(){const d=S.dialog;const top=S.p.y>110;const by=top?HUDH+6:HUDH+PH-60;tlCover(8,by,240,54,1);
  g.fillStyle='rgba(12,10,24,.94)';g.fillRect(8,by,240,54);g.fillStyle='#f4f4f4';g.fillRect(9,by+1,238,1);g.fillRect(9,by+52,238,1);g.fillRect(9,by+1,1,52);g.fillRect(246,by+1,1,52);
  g.fillStyle='#57506e';g.fillRect(11,by+3,234,1);g.fillRect(11,by+50,234,1);
  let n=Math.floor(d.chars);const lines=d.pages[d.idx];for(let i=0;i<lines.length;i++){const l=lines[i];const show=l.slice(0,Math.max(0,n));n-=l.length+1;text(show,15,by+(BIGTXT?5:6)+i*(BIGTXT?15:11.5),{size:7});}
  const full=lines.join('\n').length;if(d.chars>=full&&Math.floor(animT*3)%2){g.fillStyle='#ffcd75';g.fillRect(234,by+44,6,2);g.fillRect(235,by+46,4,1);g.fillRect(236,by+47,2,1);}}
function drawPlay(){const shx=S.shake>0?Math.round((Math.random()-.5)*4):0,shy=S.shake>0?Math.round((Math.random()-.5)*4):0;
  g.save();g.beginPath();g.rect(0,HUDH,PW,PH);g.clip();g.save();g.translate(shx,shy);
  if(S.trans){const tr=S.trans,k=Math.min(1,tr.t/tr.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    const ox=-tr.dx*PW*e,oy=-tr.dy*PH*e;drawMap(tr.old,ox,oy);const nx=tr.dx*PW*(1-e),ny=tr.dy*PH*(1-e);drawMap(S.map,nx,ny);
    const px=tr.from.x+(tr.to.x+tr.dx*PW-tr.from.x)*e-tr.dx*PW*e,py=tr.from.y+(tr.to.y+tr.dy*PH-tr.from.y)*e-tr.dy*PH*e;
    S.p.walk+=1/60;SX=Math.round(px)-S.p.x;SY=Math.round(py)-S.p.y;drawPlayer(Math.round(px),Math.round(py)+HUDH);SX=SY=0;
    const dun=S.area==='dun';drawAmbient(0,0,dun);if(S.area==='over')overworldMood(S.map,0,0);
    if(dun){const L=collectLights(tr.old,ox,oy,false).concat(collectLights(S.map,nx,ny,false));L.push(playerLight(px,py+HUDH));lightPass(L,0.84);}
    grade(dun);}
  else{DEF=[];drawMap(S.map,0,0);const defs=DEF;DEF=null;
    g.save();g.beginPath();g.rect(0,HUDH,PW,PH);g.clip();
    drawCastShadows(defs);if(S.cut)drawCutGround();else if(S.flags.bossHole&&S.area==='dun'&&S.map.key==='1,0')drawBossHole(S.flags.bossHole[0],S.flags.bossHole[1],1,1,animT);
    for(const it of S.items)drawItem(it,0,0);
    const list=S.ents.map(e=>({y:e.y+(e.type==='boss'?16:0),f:()=>drawEntR(e,0,0)}));list.push({y:S.p.y,f:()=>drawPlayer(Math.round(S.p.x),Math.round(S.p.y)+HUDH)});
    for(const o of defs)list.push({y:o.k,f:o.fn?o.fn:()=>drawObj(o)});
    list.sort((a,b)=>a.y-b.y);for(const o of list)o.f();
    wallFront(S.map);if(SHOPTAG){SHOPTAG();SHOPTAG=null;}if(S.area==='over'){cloudShadows();overworldMood(S.map,0,0);}
    for(const s of S.shots)drawShot(s,0,0);drawHook();drawBombs();drawE4();drawE5();drawE5b();drawD();drawR2();drawFx();
    for(const p of S.parts){g.fillStyle=p.c;g.fillRect(Math.round(p.x*2)/2,Math.round(p.y*2)/2+HUDH,p.s*0.75,p.s*0.75);}
    const dun=S.area==='dun';drawAmbient(0,0,dun||S.area==='shop');
    if(dun){const L=collectLights(S.map,0,0,true);L.push(playerLight(S.p.x,S.p.y+HUDH));lightPass(L,S.map.def.haus?0.3:S.map.def.dark?0.965:S.map.def.boss?0.72:0.84);}
    if(S.area==='shop'){const L=[];for(let x=0;x<16;x++)if(S.map.t[4][x]==='J')L.push({x:x*16+8,y:HUDH+4*16-4,r:70+Math.sin(animT*9+x)*2,c:'rgba(255,150,70,.22)'});
      L.push({x:128,y:HUDH+186,r:60,c:'rgba(200,230,255,.12)'});L.push({x:S.shop?S.shop.mx:120,y:HUDH+40,r:50,c:null});
      for(const it of SHOPITEMS)if(!it.deco&&!shopHidden(it))L.push({x:it.tx*16+8,y:HUDH+it.ty*16+(it.ty===4?-2:8),r:18,c:'rgba(255,220,150,.12)'});
      L.push(playerLight(S.p.x,S.p.y+HUDH));lightPass(L,0.42);}
    if(S.cut)drawCutWorld();
    biomeFx(S.map);grade(dun||S.area==='shop');drawAreaBanner();drawWarp();drawQuestHud();
    g.restore();
    if(S.area==='shop')drawShopBubble();
    const boss=S.ents.find(e=>e.max&&!e.dead&&!e.friendly);if(boss&&!S.cut&&typeof miniBar==='function'&&isMini(boss)){miniBar(boss);}else if(boss&&!S.cut){if(typeof bossBarBig==='function')bossBarBig(boss);else{g.fillStyle='#1a1c2c';g.fillRect(64,HUDH+4,128,6);g.fillStyle='#7a2230';g.fillRect(65,HUDH+5,126,4);g.fillStyle='#c8453a';g.fillRect(65,HUDH+5,Math.round(126*boss.hp/boss.max),4);text(boss.name||(boss.type==='nerida'?'Nerida':'Panzerkäfer'),128,HUDH+12,{size:5,align:'center',c:'#f4c79a'});}}}
  g.restore();g.restore();
  if(!S.cut)drawHUD();
  if(S.cut)drawCutUI();
  if(S.dialog)drawDialog();
  if(S.dying>0){g.fillStyle=`rgba(122,34,48,${Math.min(0.5,(1.4-S.dying)*0.5)})`;g.fillRect(0,HUDH,PW,PH);}
  if(S.fade){const f=S.fade,a=1-Math.abs(f.t/(f.dur/2)-1);g.fillStyle=`rgba(0,0,0,${Math.max(0,Math.min(1,a*1.15))})`;g.fillRect(-PX0,0,W,H);tlCover(-PX0,0,W,H,a*1.15);}}
const LC=document.createElement('canvas');LC.width=W*2;LC.height=H*2;LC._hd=true;const lc=LC.getContext('2d');
const AMB=[];for(let i=0;i<34;i++)AMB.push({x:Math.random()*PW,y:Math.random()*PH,s:Math.random(),p:Math.random()*6.28});
function drawAmbient(ox,oy,dun){if(!dun&&isDawn()){for(const a of AMB){a.y-=4/60;if(a.y<-2){a.y=PH+2;a.x=Math.random()*PW;}}return;}for(const a of AMB){a.y-=(dun?2:5+a.s*5)/60;a.x+=Math.sin(animT*0.8+a.p)*(dun?0.08:0.15);if(a.y<-2){a.y=PH+2;a.x=Math.random()*PW;}
  const x=Math.round(((a.x%PW)+PW)%PW+ox),y=Math.round(a.y+oy+HUDH);if(dun){g.fillStyle=`rgba(255,220,170,${0.35+0.3*Math.sin(animT*2+a.p)})`;g.fillRect(x,y,0.5,0.5);}
  else{g.fillStyle=a.s>0.7?'rgba(255,150,80,.75)':'rgba(220,215,210,.55)';g.fillRect(x,y,a.s>0.85?1:0.5,0.5);}}}
function collectLights(m,ox,oy,withEnts){const L=[];const fk=(i)=>Math.sin(animT*9+i*1.7)*2+Math.sin(animT*23+i)*1.2;
  for(let y=0;y<12;y++)for(let x=0;x<16;x++){const ch=m.t[y][x];const cx=ox+x*16+8,cy=oy+HUDH+y*16+8;
    if(ch==='t')L.push({x:cx,y:cy-4,r:60+fk(x+y*16),c:'rgba(255,140,60,.26)'});
    else if(ch==='l')L.push({x:cx,y:cy-2,r:54+fk(x+y*16)*0.5,c:'rgba(255,220,120,.24)'});
    else if(ch==='k')L.push({x:cx,y:cy-2,r:9,c:'rgba(160,150,200,.10)'});
    else if(ch==='E')L.push({x:cx,y:cy,r:28,c:'rgba(255,60,60,.3)'});
    else if(ch==='e')L.push({x:cx,y:cy,r:30,c:'rgba(120,170,255,.16)'});
    else if(ch==='C')L.push({x:cx,y:cy,r:24,c:'rgba(255,205,117,.2)'});
    else if(ch==='O')L.push({x:cx,y:cy,r:14,c:null});
    else if(ch==='_'&&((((x*73856093)^(y*19349663)^m.seed)>>>0)>>>5)%23===2)L.push({x:cx+1,y:cy+4,r:20,c:'rgba(90,200,255,.28)'});}
  if(withEnts){for(const it of S.items){const c=it.type==='hc'?'rgba(255,80,80,.3)':it.type==='key'?'rgba(255,205,117,.3)':it.type==='r1'?'rgba(120,255,140,.18)':it.type==='r5'?'rgba(255,90,90,.2)':null;L.push({x:it.x+5,y:it.y+HUDH+5-it.z,r:it.type==='hc'?34:14,c});}
    for(const e of S.ents){if(e.type==='boss'&&e.state!=='stun')L.push({x:e.x+16,y:e.y+HUDH+26,r:30,c:'rgba(255,50,50,.28)'});if(e.type==='skel')L.push({x:e.x+8,y:e.y+HUDH+5,r:12,c:'rgba(255,60,60,.2)'});if(e.type==='bat')L.push({x:e.x+8,y:e.y+HUDH+(e.state==='rest'?7:2),r:13,c:'rgba(255,40,40,.35)'});if(e.type==='blob')L.push({x:e.x+8,y:e.y+HUDH+10,r:16,c:'rgba(170,110,240,.16)'});}
    for(const f of S.flashes)L.push({x:f.x,y:f.y+HUDH,r:50*f.t/0.25+10,c:`rgba(255,240,200,${f.t})`});
    for(const s of S.shots)if(s.kind==='arrow')L.push({x:s.x,y:s.y+HUDH,r:16,c:null});}
  return L;}
function lightPass(L,amb){lc.setTransform(2,0,0,2,0,0);lc.globalCompositeOperation='source-over';lc.clearRect(-2,-2,W+4,H+4);lc.fillStyle=`rgba(10,5,12,${amb})`;if(LAYOUT==='wide')lc.fillRect(0,-4,PW,PH+8);else lc.fillRect(-8,HUDH-8,PW+16,PH+16);
  lc.globalCompositeOperation='destination-out';
  for(const l of L){const gr=lc.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(0.45,'rgba(0,0,0,.85)');gr.addColorStop(0.75,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');lc.fillStyle=gr;lc.fillRect(l.x-l.r,l.y-l.r,l.r*2,l.r*2);}
  g.drawImage(LC,0,0);g.globalCompositeOperation='lighter';
  for(const l of L){if(!l.c)continue;const gr=g.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r*0.85);gr.addColorStop(0,l.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(l.x-l.r,l.y-l.r,l.r*2,l.r*2);}
  g.globalCompositeOperation='source-over';}
let VIG=null;function vignette(){if(!VIG){const [c,x]=cnv(PW,PH);c._lo=1;const gr=x.createRadialGradient(PW/2,PH/2,PH*0.35,PW/2,PH/2,PW*0.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,8,4,.5)');x.fillStyle=gr;x.fillRect(0,0,PW,PH);VIG=c;}g.drawImage(VIG,0,HUDH);}
function grade(dun){g.globalCompositeOperation='soft-light';g.fillStyle=dun?'rgba(255,170,110,.25)':'rgba(255,175,110,.32)';g.fillRect(0,HUDH,PW,PH);g.globalCompositeOperation='source-over';vignette();}
function playerLight(px,py){const fl=Math.sin(animT*7)*1.5+Math.sin(animT*17)*0.8;return {x:px+8,y:py+8,r:(S.p.lantern?104:74)+fl,c:'rgba(255,190,120,.12)'};}