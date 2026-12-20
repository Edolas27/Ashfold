/* ---------------- Etappe 3: Schlammmoor, Glühwurmhöhlen, Bomben, Borvak, Mira ---------------- */
KMAP.KeyQ='c';KMAP.Tab='c';
(function(){const b=document.createElement('div');b.className='btn';b.id='btnC';b.textContent='⇄';b.style.cssText='width:48px;height:48px;right:calc(104px + env(safe-area-inset-right));bottom:calc(100px + env(safe-area-inset-bottom));background:rgba(120,120,140,.45);font-size:20px';const t=document.getElementById('touch');if(t)t.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();pressed.c=true;});})();
for(const c of ['x','k','l','w'])SOLID.add(c),TALL.add(c),SHOTBLOCK.add(c);for(const c of ['Y','V','v'])SHOTBLOCK.add(c);
OBJ.x=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(((x-16)/14.5)**2+((y-17)/13)**2>1)return null;const n=vnoise(i/5,j/5,3);const cr=Math.abs(vnoise(i/6,j/6,41)-0.5);if(cr<0.035)return STONE[0];
  return pick(STONE,0.5-(x-16)/36-(y-17)/30+(n-0.5)*0.35,i,j);});
function crystalImg(on){const pal=on?['#7a5a10','#b88a1c','#e8bc3a','#ffe07a','#fff6c8','#ffffff'].map(hx3):['#16141e','#24222e','#34323f','#4a4856','#625f6f'].map(hx3);
  return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;for(const [cx,top,w] of [[16,4,5.5],[9,13,4],[23,11,4.2]]){const h=28-top;const k=(y-top)/h;if(k>=0&&k<=1){const hw=w*Math.min(1,k*3.2)*(k>0.82?(1-k)/0.18*0.5+0.5:1);if(Math.abs(x-cx)<hw)return pick(pal,0.62-(x-cx)/(w*2.2)-k*0.3,i,j);}}return null;});}
OBJ.k=crystalImg(false);OBJ.l=crystalImg(true);
OBJ.w=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;for(const cx of [8,24]){const r=Math.hypot(x-cx,y-25);if(r<5.5)return r>3.6?pick(P_WOOD,0.35,i,j):(r<1.3?pick(P_IRON,0.6,i,j):pick(P_WOOD,0.6-(x-cx)/12,i,j));}
  if(x>3&&x<29&&y>=13&&y<23)return pick(P_WOOD,0.6-(y-13)/22+(i%6===0?-0.2:0),i,j);if(((x-16)/12)**2+((y-12)/8.5)**2<1&&y<13)return pick(P_SHIRT,0.75-(x-16)/26-(y-6)/20,i,j);return null;});
OBJ.q=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(segDist(x,y,9,12,23,26)<1.7||segDist(x,y,23,12,9,26)<1.7)return [200,48,58];return null;});
ITEMSPR.bombs=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const r=Math.hypot(x-15,y-19);if(r<9)return pick(P_IRON,0.42-(x-15)/22-(y-19)/22,i,j);if(Math.abs(x-15)<2.5&&y>=7&&y<11)return pick(P_IRON,0.6,i,j);if(segDist(x,y,15,7,21,3)<1)return pick(P_WOOD,0.7,i,j);if(Math.hypot(x-22,y-2.5)<2)return [255,200,80];return null;});
function cycleItem(){const P=S.p;if(!P.bombBag||G.mode!=='play')return;P.bsel=P.bsel==='bomb'?'bow':'bomb';sfx('swap');}
function useBomb(){const P=S.p;if(P.bombs<=0){sfx('noammo');return;}if(S.bombs.length>=2)return;P.bombs--;const v=DV[P.dir];S.bombs.push({x:P.x+8+v[0]*12,y:P.y+12+v[1]*10,t:1.5});sfx('bombset');}
function updateBombs(dt){if(!S.bombs)S.bombs=[];for(const b of S.bombs){b.t-=dt;if(b.t<=0){b.dead=true;explode(b.x,b.y);}}S.bombs=S.bombs.filter(b=>!b.dead);}
function explode(x,y){sfx('bossdie');S.shake=Math.max(S.shake,0.35);S.flashes.push({x,y,t:0.3});burst(x,y,'#ffcd75',18,'#ef7d57');burst(x,y,'#3a3040',10,'#8b93a3');
  for(const e of S.ents){if(e.friendly||e.hp<=0)continue;const d=Math.hypot(e.x+e.hb.x+e.hb.w/2-x,e.y+e.hb.y+e.hb.h/2-y);if(d<30+(e.hb.w>20?10:0)){if(e.type==='borvak')borvakBomb(e);else damageEnemy(e,2,'bomb');}}
  const P=S.p;if(Math.hypot(P.x+8-x,P.y+12-y)<22)hurtPlayer(1,x,y);
  const tx0=Math.floor(x/16),ty0=Math.floor(y/16);for(let ty=ty0-1;ty<=ty0+1;ty++)for(let tx=tx0-1;tx<=tx0+1;tx++){if(tx<0||tx>15||ty<0||ty>11)continue;if(Math.hypot(tx*16+8-x,ty*16+8-y)>27)continue;const ch=S.map.t[ty][tx];
    if(ch==='x'){S.map.t[ty][tx]=S.area==='over'?'.':'_';S.flags['x:'+S.area+':'+S.map.key+':'+tx+','+ty]=1;burst(tx*16+8,ty*16+8,'#8b93a3',10,'#5b6273');}else if(ch==='k')lightCrystal(tx,ty);}}
function drawBombs(){for(const b of S.bombs||[]){const X=Math.round(b.x),Y=Math.round(b.y)+HUDH;const bl=b.t<0.6?Math.floor(b.t*16)%2:Math.floor(b.t*6)%2;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X-4,Y+3,8,2);g.fillStyle='#1a1c2c';g.fillRect(X-4,Y-4,8,7);g.fillRect(X-3,Y-5,6,9);g.fillStyle=bl?'#c8453a':'#3a404c';g.fillRect(X-3,Y-4,6,7);g.fillStyle='#7a8494';g.fillRect(X-2,Y-3,2,2);g.fillStyle='#ffcd75';g.fillRect(X+1,Y-7-(bl?1:0),1.5,2);}}
function lightCrystal(tx,ty){S.map.t[ty][tx]='l';sfx('crystal');burst(tx*16+8,ty*16+6,'#ffe07a',10,'#fff6c8');if(S.map.t.some(r=>r.includes('k')))return;const d=S.map.def,key=S.map.key;if(S.flags['lit:'+key])return;S.flags['lit:'+key]=1;sfx('door');
  for(const dir of ['n','s','w','e'])if(d.doors&&d.doors[dir]==='crystal')setDoor(S.map,dir,'O');if(d.litChest&&!S.flags['chest:dun:'+key]){const [x,y]=d.litChest;S.map.t[y][x]='C';burst(x*16+8,y*16+8,'#ffcd75',12);}}
/* Gegner */
const P_MUD=['#1e1a10','#33301a','#4a4826','#666438','#84844e','#a6a66c'].map(hx3);
const HAND=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;for(const [fx,ft] of [[-5,5],[-1.7,2],[1.7,2.5],[5,5.5]])if(segDist(x,y,16+fx*0.8,11,16+fx,ft)<1.5)return pick(P_MUD,0.62-dx/14-(y-4)/20,i,j);if(segDist(x,y,10.5,13,6.5,9)<1.6)return pick(P_MUD,0.55,i,j);
  if((dx/5.6)**2+((y-12)/4.6)**2<1)return pick(P_MUD,0.55-dx/13-(y-12)/12,i,j);if(Math.abs(dx)<3.4&&y>=14&&y<30)return pick(P_MUD,0.45-dx/9+(vnoise(i/2,j/2,3)-0.5)*0.3,i,j);return null;});
function handAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='pulled')return;if(e.state==='hide'){if(dist<26&&e.t<=0){e.state='rise';e.t=0.45;sfx('popup');}}
  else if(e.state==='rise'){if(e.t<=0){if(dist<19)hurtPlayer(1,e.x+8,e.y+8);e.state='up';e.t=1.3;}}else if(e.t<=0){e.state='hide';e.t=e.state==='out'?0.5:1;}}
function drawHand(e,X,Y,D,sh){if(e.state==='hide'){for(let k=0;k<3;k++){const q=(animT*0.9+k/3)%1;g.fillStyle=`rgba(150,160,100,${0.8*(1-q)})`;g.fillRect(X+4+k*3.5,Y+12-q*5,1.5+q,1.5+q);}return;}
  if(e.state==='out'||e.state==='pulled'){sh(10);D(HAND,X,Y-2);return;}const k=e.state==='rise'?1-e.t/0.45:1;g.save();g.beginPath();g.rect(X-2,Y-8,20,24);g.clip();D(HAND,X,Y+Math.round((1-k)*14)+Math.round(Math.sin(animT*8)*0.6));g.restore();}
function irrAI(e,dt,dx,dy,dist){e.x+=(dx/dist*22+Math.cos(e.anim*2)*20)*dt;e.y+=(dy/dist*22+Math.sin(e.anim*2.6)*20)*dt;}
function drawIrr(e,X,Y,D,sh){const f=0.75+0.25*Math.sin(animT*9+e.x);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X+8,Y+8,0,X+8,Y+8,13);gr.addColorStop(0,`rgba(120,240,220,${0.7*f})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-6,Y-6,28,28);g.restore();
  g.fillStyle=e.inv>0.17?'#ffffff':'#d8fff6';g.fillRect(X+6,Y+5,4,6);g.fillRect(X+5,Y+6,6,4);g.fillStyle='#1a3a3a';g.fillRect(X+6.5,Y+7,1,1.5);g.fillRect(X+8.5,Y+7,1,1.5);e.lastImg=null;}
const LAEUFER=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;for(const s of [-1,1])for(const [ly,lx] of [[14,13],[20,14]])if(segDist(x,y,16+s*4,17,16+s*lx,ly+ (ly<17?-3:5))<0.9)return [40,60,70];
  if(Math.abs(y-15.5)<0.9&&Math.abs(Math.abs(dx)-2)<0.9)return [255,255,255];if((dx/5)**2+((y-17)/4.2)**2<1)return pick(P_NER,0.6-dx/12-(y-17)/10,i,j);return null;});
function laeuferAI(e,dt,dx,dy,dist){e.t-=dt;if(!e.vx&&!e.vy){const a=Math.random()*6.28;e.vx=Math.cos(a)*38;e.vy=Math.sin(a)*38;}const nx=e.x+e.vx*dt,ny=e.y+e.vy*dt;const t=tileAt(nx+8+Math.sign(e.vx)*6,ny+10+Math.sign(e.vy)*5);
  if(t&&t.ch==='W'){e.x=nx;e.y=ny;}else{const a=Math.random()*6.28;e.vx=Math.cos(a)*38;e.vy=Math.sin(a)*38;}
  if(e.t<=0){e.t=2.4;if(dist<120){S.shots.push({kind:'rock',orb:true,x:e.x+8,y:e.y+8,vx:dx/dist*85,vy:dy/dist*85,life:3});sfx('orb');}}}
const SCHATTEN=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;for(const s of [-1,1])for(const [ex,ey] of [[12,10],[13,17],[11,24]])if(segDist(x,y,16+s*4,17,16+s*ex,ey)<1)return [36,22,52];
  if(Math.abs(y-15)<1&&Math.abs(Math.abs(dx)-2.4)<1)return [255,255,255];if((dx/6)**2+((y-17)/5.2)**2<1)return pick(['#120a1e','#1e1230','#2e1c48','#402a62','#56407e'].map(hx3),0.55-dx/14-(y-17)/12,i,j);return null;});
function schattenAI(e,dt,dx,dy,dist){moveBox(e,e.hb,dx/dist*46*dt,dy/dist*46*dt,false);}
/* Borvak, der Grubenmeister */
function borvakImg(st){return pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,13);const ARM=st?P_LEATHER:P_STONE2;
  if(segDist(x,y,52,20,63,23)<1.9||segDist(x,y,52,20,47,16)<1.6)return pick(P_IRON,0.7-(y-18)/14,i,j);if(segDist(x,y,53,48,57,20)<1.3)return pick(P_WOOD,0.6,i,j);
  const lr=Math.hypot(dx,y-7);if(lr<4.2)return lr<2?[255,255,230]:[255,214,110];
  if(Math.abs(y-17.5)<1.4&&Math.abs(ax-3.8)<1.6)return st?[60,40,30]:[255,150,50];if(Math.abs(y-17.5)<2&&ax<7.5)return [14,10,14];
  if((dx/11)**2+((y-16)/9)**2<1)return pick(P_STONE2,0.6-dx/26-(y-16)/22+(n-0.5)*0.2,i,j);
  if((dx/8)**2+((y-27)/6)**2<1&&y>22)return pick(P_GINGER,0.45-dx/20+(n-0.5)*0.3,i,j);
  if(Math.hypot(ax-18,y-29)<7)return pick(ARM,0.7-dx/44-(y-29)/16,i,j);
  if(Math.hypot(ax-21.5,y-48)<5)return pick(P_SKIN,0.5-dx/50-(y-48)/12,i,j);if(ax>=17&&ax<24&&y>=30&&y<46)return pick(ARM,0.5-dx/60+(n-0.5)*0.2,i,j);
  if(ax<17&&y>=24&&y<52){if(st&&Math.abs(vnoise(i/5,j/5,77)-0.5)<0.04)return P_LEATHER[0];let v=0.52-dx/36-(y-24)/60+(n-0.5)*0.2;if(!st&&((j-24)%9===0||(Math.abs(ax-8)<0.7)))v-=0.25;return pick(ARM,v,i,j);}
  if((Math.abs(x-24)<5.5||Math.abs(x-40)<5.5)&&y>=52&&y<61)return pick(P_LEATHER,0.3-(y-52)/20,i,j);return null;});}
const BORVAK=[borvakImg(0),borvakImg(1)];
function borvakAI(e,dt,dx,dy,dist){e.t-=dt;const hard=e.hp<=3;if(e.state==='stun'){if(e.t<=0){e.state='walk';e.t=1.5;}return;}
  if(e.state==='walk'){const sp=hard?34:24;moveBox(e,e.hb,dx/dist*sp*dt,dy/dist*sp*dt,false);if(e.t<=0){e.state='wind';e.t=0.6;}}
  else if(e.state==='wind'&&e.t<=0){const a=Math.atan2(dy,dx);for(const o of (hard?[-0.35,0,0.35]:[0]))S.shots.push({kind:'rock',big:true,x:e.x+16,y:e.y+14,vx:Math.cos(a+o)*120,vy:Math.sin(a+o)*120,life:3});sfx('volley');S.shake=0.15;e.state='walk';e.t=hard?1.4:2.2;}}
function borvakBomb(e){if(e.state==='stun')return;e.state='stun';e.t=3.2;sfx('bossstun');S.shake=0.4;burst(e.x+16,e.y+14,'#8b93a3',16,'#c2c8d4');}
function drawBorvak(e,X,Y,D,sh){shadow(X+16,Y+29,22);const st=e.state==='stun';const ox=e.state==='wind'?Math.round(Math.sin(animT*50)):0;D(BORVAK[st?1:e.state==='wind'?2:0],X+ox,Y-3+(e.state==='walk'?Math.floor(e.anim*4)%2:0));
  if(st)for(let k=0;k<3;k++){const a=animT*5+k*2.1;g.fillStyle='#ffcd75';g.fillRect(Math.round((X+16+Math.cos(a)*10)*2)/2,Math.round((Y-4+Math.sin(a)*3)*2)/2,1.5,1.5);}}
/* Mira, Oswins Wagen, Schatzkarte */
FOLK_DEF.mira={hair:'#2a2a3a',cloth:'#2e6a6a',hat:'#8a3a2a',long:1};FOLK.mira=[folkImg(FOLK_DEF.mira,0),folkImg(FOLK_DEF.mira,1)];FOLK.oswin=[SPR.merch[0],SPR.merch[0]];
const QUEST={
 mira(e){const F=S.flags;if(!F['q:mira1']){F['q:mira1']=1;showMsg(['Ein Aschewanderer, hier im Moor? Ich bin Mira, Kartografin. Und ja, der Schal verrät dich.','Ich suche die sieben Siegel, genau wie Aldric. Nur zeichne ich sie lieber auf, als davor zu beten.','Nimm diese SCHATZKARTE. Das rote Kreuz liegt auf einer Lichtung im Flüsterwald, bei einer alten Wächterstatue.']);}
  else if(!F['q:mira1done'])showMsg('Das Kreuz auf der Karte liegt im Flüsterwald, auf der Lichtung mit dem Wegweiser. Stell dich davor und greif zu.');
  else showMsg(['Du hast den Schatz gefunden? Dann taugst du als Partner.','Die Glühwurmhöhlen liegen im Westen. Drinnen ist es stockfinster: Schlag die matten Kristalle an, dann leuchten sie.']);},
 oswin(e){const F=S.flags;if(F['q:wagen']){showMsg('Der Wagen rollt wieder! Bald hat mein Vetter Tavin in jedem Gebiet einen Stand, das verspreche ich dir.');return;}
  if(S.map.t.some(r=>r.includes('x'))){showMsg(['Kael! Dich schickt der Himmel. Mein Wagen steckt fest, und dieser Felsbrocken blockiert das Rad.','Mit blossen Händen bekommt den keiner weg. Da bräuchte es schon etwas, das ordentlich knallt ...']);return;}
  F['q:wagen']=1;S.p.rupees=Math.min(rupeeMax(),S.p.rupees+60);giveItem('rupees',['Bei meinem Bart, der Fels ist weg! Hier, 60 RUBINE für deine Mühe.','Und komm im Laden vorbei. Für Freunde habe ich immer etwas Besonderes.']);}};
function digSpot(t){S.flags['q:mira1done']=1;S.map.t[t.ty][t.tx]='.';S.p.rupees=Math.min(rupeeMax(),S.p.rupees+80);giveItem('rupees','Unter dem Kreuz liegt eine alte Kassette des Ordens: 80 RUBINE!');}
