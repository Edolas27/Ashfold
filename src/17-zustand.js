/* ---------------- Spielzustand ---------------- */
const G={mode:'title'};
let S=null;
const ATK=0.24;
function newGame(){S={area:'over',cx:1,cy:1,map:null,ents:[],shots:[],items:[],parts:[],flags:{},visited:{},dialog:null,trans:null,fade:null,hold:null,hitstop:0,flashes:[],fx:[],shop:null,dying:0,time:0,shake:0,
  p:{x:128,y:128,dir:'down',hp:6,max:6,lantern:false,boots:false,shield:false,lucky:false,rupees:0,keys:0,bossKey:false,sword:false,bow:false,arrows:0,inv:0,kx:0,ky:0,kt:0,atk:0,atkId:0,walk:0},
  entry:{area:'over',cx:1,cy:1,x:128,y:128}};loadScreen();}
const PHB={x:3,y:8,w:10,h:8};
function loadScreen(){const key=S.cx+','+S.cy;S.map=buildMap(S.area,S.cx,S.cy);S.ents=[];S.shots=[];S.items=[];S.parts=[];S.flashes=[];S.fx=[];
  const def=S.map.def;if(S.area==='dun')S.visited[key]=1;
  if(S.area==='over'){const bio=def.biome||'tal';if(S.bio&&S.bio!==bio)S.banner={t0:S.time,name:BIO_DEF[bio].name};S.bio=bio;}
  if(def.boss&&def.boss!==true&&!S.flags['clear:'+key])S.banner={t0:S.time,name:def.bossName};
  if(!(S.area==='dun'&&S.flags['clear:'+key]))for(const e of def.ents||[])spawn(e[0],e[1],e[2]);
  S.bombs=[];S.fireS=[];S.burns=[];S.night=nightNow();if(S.area==='over'&&S.night&&!def.houses&&!def.folk)for(let k=0;k<2;k++)spawn('bat',2+Math.floor(Math.random()*12),2+Math.floor(Math.random()*8));
  for(const n of def.folk||[])S.ents.push({type:'folk',friendly:true,x:n[0]*16,y:n[1]*16,v:n[2],lines:n[3],quest:n[4],hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});
  for(const n of (S.flags['clear:61,0']?[]:def.npcs||[]))S.ents.push({type:'npc',friendly:true,x:n[0]*16,y:n[1]*16,hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});
  S.map.shut=null;updateDoors(true);
  if(S.area==='shop'){S.ents.push({type:'merchant',friendly:true,x:112,y:38,hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});setMusic('shop');return;}
  setMusic(S.area==='over'?(SONGS[def.biome]?def.biome:'over'):(def.boss&&!S.flags['clear:'+key]?bossSong(def):SONGS[def.biome]?def.biome:'dun'));}
function freeSpot(tx,ty){const ok=(x,y)=>x>0&&x<15&&y>0&&y<11&&!SOLID.has(S.map.t[y][x])&&S.map.t[y][x]!=='e';
  if(ok(tx,ty))return [tx,ty];for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(ok(tx+dx,ty+dy))return [tx+dx,ty+dy];return [tx,ty];}
function spawn(type,tx,ty){if(type!=='laeufer')[tx,ty]=freeSpot(tx,ty);const e={type,x:tx*16,y:ty*16,t:Math.random()*1.5,anim:Math.random()*3,dir:'down',inv:0,kt:0,kx:0,ky:0,vx:0,vy:0,state:'walk',spawnT:0.35+Math.random()*0.15,z:0,facex:1};
  if(type==='blob'){e.hp=1;e.hb={x:2,y:5,w:12,h:10};e.dmg=1;e.state='idle';}
  else if(type==='spuck'){e.hp=2;e.hb={x:2,y:2,w:12,h:12};e.dmg=1;e.dir=DIRS[Math.floor(Math.random()*4)];}
  else if(type==='bat'){e.hp=1;e.hb={x:2,y:4,w:12,h:8};e.dmg=1;e.fly=true;e.state='rest';e.t=0.5+Math.random()*1.5;}
  else if(type==='skel'){e.hp=3;e.hb={x:3,y:3,w:10,h:12};e.dmg=2;e.jump=0;}
  else if(type==='gardist'){e.hp=3;e.hb={x:3,y:3,w:10,h:12};e.dmg=2;e.face=0;}
  else if(type==='schemen'){e.hp=1;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;e.t=5;}
  else if(type==='malgrim'){e.hp=6;e.max=6;e.name='Malgrim';e.phase=0;e.hb={x:3,y:4,w:26,h:24};e.dmg=2;e.state='walk';e.t=2.5;}
  else if(type==='skorpion'){e.hp=3;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;e.state='walk';e.t=1;}
  else if(type==='geist'){e.hp=2;e.hb={x:3,y:4,w:10,h:12};e.dmg=1;e.fly=true;e.spawnT=0;}
  else if(type==='wirbel'){e.hp=99;e.hb={x:5,y:6,w:6,h:6};e.dmg=1;e.spawnT=0;}
  else if(type==='seraphon'){e.hp=8;e.max=8;e.name='Seraphon';e.hb={x:6,y:6,w:20,h:22};e.dmg=1;e.state='gone';e.t=1.5;e.fakes=[];e.fly=true;e.spawnT=0;}
  else if(type==='spinne'){e.hp=2;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;e.t=1.5;}
  else if(type==='wolf'){e.hp=2;e.hb={x:3,y:6,w:11,h:9};e.dmg=1;e.state='orbit';e.t=1.5;e.sgn=1;}
  else if(type==='wurm'){e.hp=3;e.hb={x:3,y:4,w:10,h:11};e.dmg=2;e.state='dig';e.t=1.5+Math.random();}
  else if(type==='maus'){e.hp=1;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;e.state='hide';e.t=1;e.spawnT=0;}
  else if(type==='ysolde'){e.hp=8;e.max=8;e.name='Ysolde';e.hb={x:4,y:6,w:24,h:22};e.dmg=2;e.state='rest';e.t=1.6;}
  else if(type==='schnecke'){e.hp=3;e.hb={x:2,y:5,w:12,h:10};e.dmg=1;e.t=0.5;}
  else if(type==='funke'){e.hp=1;e.hb={x:4,y:4,w:8,h:8};e.dmg=1;e.fly=true;}
  else if(type==='golem'){e.hp=3;e.hb={x:2,y:3,w:12,h:12};e.dmg=2;}
  else if(type==='ignar'){e.hp=8;e.max=8;e.name='Ignar';e.hb={x:3,y:4,w:26,h:24};e.dmg=2;e.state='walk';e.t=2;e.heat=0;}
  else if(type==='hand'){e.hp=2;e.hb={x:2,y:4,w:12,h:12};e.dmg=1;e.state='hide';e.t=0;e.spawnT=0;}
  else if(type==='irrlicht'){e.hp=1;e.hb={x:4,y:4,w:8,h:8};e.dmg=1;e.fly=true;}
  else if(type==='laeufer'){e.hp=2;e.hb={x:2,y:5,w:12,h:9};e.dmg=1;e.t=1.5;e.spawnT=0;}
  else if(type==='schatten'){e.hp=2;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;}
  else if(type==='borvak'){e.hp=6;e.max=6;e.name='Borvak';e.hb={x:3,y:4,w:26,h:24};e.dmg=2;e.state='walk';e.t=2;}
  else if(type==='schrat'){e.hp=4;e.hb={x:2,y:3,w:12,h:12};e.dmg=1;e.state='walk';e.t=0.5;}
  else if(type==='pilz'){e.hp=1;e.hb={x:3,y:5,w:10,h:10};e.dmg=1;e.state='idle';e.t=0.5;}
  else if(type==='ritter'){e.hp=7;e.max=7;e.name='Gefallener Ritter';e.hb={x:3,y:3,w:10,h:12};e.dmg=2;e.state='walk';e.t=1.5;}
  else if(type==='mimik'){e.hp=2;e.hb={x:2,y:5,w:12,h:10};e.dmg=1;e.state='sleep';e.t=0;}
  else if(type==='nerida'){e.hp=6;e.max=6;e.hb={x:2,y:2,w:12,h:13};e.dmg=1;e.state='under';e.t=1.8;e.spawnT=0;}
  else if(type==='boss'){e.hp=8;e.max=8;e.hb={x:3,y:4,w:26,h:24};e.dmg=2;e.t=1.5;e.state='walk';}
  S.ents.push(e);if(S.parts)burst(e.x+e.hb.x+e.hb.w/2,e.y+e.hb.y+e.hb.h/2,'#94b0c2',6,'#f4f4f4');return e;}
function hostileAlive(){return S.ents.some(e=>!e.friendly&&e.hp>0);}
function updateDoors(silent){if(S.area!=='dun')return;const d=S.map.def;if(!Object.values(d.doors).includes('shutter'))return;
  const shut=hostileAlive();if(S.map.shut===shut)return;if(S.map.shut!==null&&!silent)sfx('shutter');S.map.shut=shut;
  for(const dir of ['n','s','w','e'])if(d.doors[dir]==='shutter')setDoor(S.map,dir,shut?'Z':'O');}

/* ---------------- Speichern (automatisch, im Browser) ---------------- */
const SAVE_KEY='ashfold_save_v1',SAVE_F=['hp','max','lantern','boots','shield','lucky','rupees','keys','bossKey','sword','bow','arrows','hook','bombs','bombBag','bsel','fire','kohle','swordLv','armor','pegasus','mirror','shards','hpieces','bottles','fairies','bossKeyD','own','acc'];
let SAVE_SIG='',SAVE_T=0;
function hasSave(){try{return !!localStorage.getItem(SAVE_KEY);}catch(e){return false;}}
function saveGame(){try{const P=S.p,p={};for(const k of SAVE_F)p[k]=P[k];const loc=S.area==='over'?{area:'over',cx:S.cx,cy:S.cy,x:Math.round(P.x),y:Math.round(P.y)}:S.entry;
  localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,p,flags:S.flags,visited:S.visited,loc,time:S.time}));}catch(e){}}
function autosave(dt){SAVE_T-=dt;if(SAVE_T>0||S.p.hp<=0)return;const P=S.p;const sig=[S.area,S.cx,S.cy,Object.keys(S.flags).length,P.rupees,P.keys,P.arrows,P.max,P.hp,P.sword,P.bow,P.bossKey].join('|');if(sig===SAVE_SIG)return;SAVE_SIG=sig;SAVE_T=1;saveGame();}
function loadSave(){let d=null;try{d=JSON.parse(localStorage.getItem(SAVE_KEY));}catch(e){}if(!d||!d.p||!d.loc){startGame();return;}
  newGame();Object.assign(S.p,d.p);S.p.hp=Math.max(S.p.hp,Math.min(S.p.max,6));S.flags=d.flags||{};S.visited=d.visited||{};S.time=d.time||0;const l=d.loc;S.area=l.area;S.cx=l.cx;S.cy=l.cy;S.entry={...l};loadScreen();S.p.x=l.x;S.p.y=l.y;SAVE_SIG='';G.mode='play';}