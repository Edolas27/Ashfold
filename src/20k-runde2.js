/* ---------------- Runde 2 (19.12.): Fehler, Steuerung, Bosse, Teleporter, Bomben ---------------- */
/* Tab öffnet das Inventar, Escape nicht mehr; Q wechselt das B-Item */
KMAP.Tab='start';delete KMAP.Escape;
const EQUIP={1:'bow',2:'hook',3:'bomb',4:'fire',5:'boots',6:'shield'},EQ_HAS={bow:'bow',hook:'hook',bomb:'bombBag',fire:'fire',boots:'pegasus',shield:'mirror'},EQ_NAME={bow:'Bogen',hook:'Haken',bomb:'Bombe',fire:'Feuer',boots:'Stiefel',shield:'Schild'};
function cycleItem(){const P=S.p;if(G.mode!=='play')return;const L=Object.keys(EQ_HAS).filter(k=>P[EQ_HAS[k]]);if(L.length<2)return;P.bsel=L[(L.indexOf(P.bsel)+1)%L.length];sfx('item');}
function pauseUpdate(){if(G.inv==null)G.inv=1;if(pressed.left){G.inv=(G.inv+17)%18;sfx('blip');}if(pressed.right){G.inv=(G.inv+1)%18;sfx('blip');}if(pressed.up){G.inv=(G.inv+12)%18;sfx('blip');}if(pressed.down){G.inv=(G.inv+6)%18;sfx('blip');}
  if(pressed.a){const s=EQUIP[G.inv],P=S.p;if(s&&P[EQ_HAS[s]]){P.bsel=s;sfx('item');}else sfx('empty');}}
function bIcon(P){const s=P.bsel;if(s==='hook'&&P.hook)return ITEMSPR.hook;if(s==='bomb'&&P.bombBag)return ITEMSPR.bombs;if(s==='fire'&&P.fire)return ITEMSPR.fire;if(s==='boots'&&P.pegasus)return ITEMSPR.pegasus;if(s==='shield'&&P.mirror)return ITEMSPR.mirror;return P.bow?SPR.bow:P.hook?ITEMSPR.hook:null;}
/* Grosser Schlüssel gilt nur im Dungeon, in dem er gefunden wurde */
function dunNo(){return Math.floor(S.cx/10);}
/* Bomben: schönere Grafik */
ITEMSPR.bombs=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,r=Math.hypot(x-15,y-19);if(r<10){const hl=Math.hypot(x-11,y-15);if(hl<2.6)return [214,224,240];if(hl<4.4)return [120,134,160];return pick(P_IRON,0.5-(x-15)/26-(y-19)/20,i,j);}if(Math.abs(x-15)<3.2&&y>=6.5&&y<10.5)return pick(P_GOLD,0.55-(x-15)/10,i,j);if(segDist(x,y,15,7,19,3.5)<1.1||segDist(x,y,19,3.5,23,4.5)<1.1)return pick(P_WOOD,0.75,i,j);const s=Math.hypot(x-24.5,y-4);if(s<1.5)return [255,250,210];if(s<3)return [255,170,50];return null;});
const BOMB_RED=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,r=Math.hypot(x-15,y-19);if(r<10){const hl=Math.hypot(x-11,y-15);if(hl<3)return [255,230,200];return pick(P_RED,0.6-(x-15)/26-(y-19)/20,i,j);}if(Math.abs(x-15)<3.2&&y>=6.5&&y<10.5)return pick(P_GOLD,0.55,i,j);return null;});
function drawBombs(){for(const b of S.bombs||[]){const X=Math.round(b.x),Y=Math.round(b.y)+HUDH;const fast=b.t<0.6,bl=fast?Math.floor(b.t*16)%2:Math.floor(b.t*5)%2,pu=1+(fast?0.12:0.05)*Math.sin(animT*(fast?40:14)),s=14*pu;
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(X,Y+5,5.5*pu,2,0,0,7);g.fill();g.drawImage(bl?BOMB_RED:ITEMSPR.bombs,X-s/2,Y-s/2-2,s,s);
  const fx=X+4*pu,fy=Y-8*pu;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,170,60,.55)';g.beginPath();g.arc(fx,fy,2.6+Math.sin(animT*30)*0.8,0,7);g.fill();g.fillStyle='#fff6d0';g.fillRect(fx-0.5,fy-0.5,1,1);g.restore();
  if(Math.random()<0.5)S.parts.push({x:b.x+4,y:b.y-8,vx:(Math.random()-.5)*26,vy:-18-Math.random()*22,life:0.25,c:Math.random()<0.5?'#ffcd75':'#ef7d57',s:1});}}
/* Bosse: mehr Leben, Wut ab halber Energie, Aura, eigene Musik, Teleporter */
const BOSS_T={boss:['#ff7a3a',0.25],nerida:['#5ab4ff',0.4],borvak:['#e0b060',0.4],ignar:['#ff5a1e',0.4],ysolde:['#bfe8ff',0.4],seraphon:['#c8a0ff',0.4],malgrim:['#ff3050',0.4]};
(()=>{const B=SONGS.boss;if(!B)return;const mk=(tr,bpm,lw,bw,rot,inv)=>{const f=(a,o)=>{const r=a.slice(rot%a.length).concat(a.slice(0,rot%a.length));const base=r.find(n=>n>0)||60;return r.map(n=>n?(inv?base-(n-base):n)+tr+o:0);};return Object.assign({},B,{bpm,lw,bw,lead:f(B.lead,0),bass:f(B.bass,0)});};
  SONGS.boss_nerida=mk(-3,B.bpm*0.92,'triangle','triangle',8,false);SONGS.boss_borvak=mk(-7,B.bpm*0.8,'square','sawtooth',0,true);SONGS.boss_ignar=mk(2,B.bpm*1.12,'sawtooth','square',4,false);
  SONGS.boss_ysolde=mk(5,B.bpm*0.96,'triangle','square',12,true);SONGS.boss_seraphon=mk(7,B.bpm*1.18,'square','triangle',16,false);SONGS.boss_malgrim=mk(-2,B.bpm*1.3,'sawtooth','sawtooth',2,true);})();
function bossSong(def){const n=typeof def.boss==='string'?'boss_'+def.boss:'boss';return SONGS[n]?n:'boss';}
OBJ['%']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,e=((x-16)/13)**2+((y-20)/7)**2;if(e>1)return null;if(e>0.72)return pick(P_GOLD,0.6-(x-16)/30,i,j);const a=Math.atan2(y-20,x-16)*3+e*9;return Math.sin(a)>0?[120,220,255]:[40,110,200];});
function bossHits(e){return e.type==='malgrim'?[7,7,6][e.phase||0]:20;}
function updateR2(dt){const P=S.p,m=S.map,F=S.flags;if(P.bossKey&&P.bossKeyD==null)P.bossKey=false;
  for(const e of S.ents){const b=BOSS_T[e.type];if(!b||e.shade||e.dead)continue;if(e.arrowCd>0)e.arrowCd-=dt;if(e.bLast!=null&&e.hp>e.bLast+0.5)e.hitsN=0;if(e.bLast!=null&&e.hp<e.bLast&&e.hp>0){const N=bossHits(e);e.hitsN=(e.hitsN||0)+1;e.hp=e.hitsN>=N-1?1:1+(e.max-1)*(1-e.hitsN/(N-1));}e.bLast=e.hp;e.rage=e.max&&e.hp<=e.max/2?1.22:1;bossExtra(e,dt);if(e.type==='seraphon')seraBeams(e,dt);
    if(Math.random()<dt*(e.rage>1?26:10)){const w=e.hb?e.hb.w:16;S.parts.push({x:e.x+(e.hb?e.hb.x:0)+Math.random()*w,y:e.y+(e.hb?e.hb.y+e.hb.h:16),vx:(Math.random()-.5)*10,vy:-26-Math.random()*20,life:0.6,c:b[0],s:1});}}
  if(S.area==='dun'&&m.def.boss&&F['clear:'+m.key]&&m.key!=='61,0'&&!m.portal&&!S.items.some(i=>i.type==='hc')&&!S.dialog&&!S.hold){m.portal=1;let px=7,py=4;if(SOLID.has(m.t[py][px])||m.t[py][px]!=='_'){for(let y=2;y<10;y++)for(let x=2;x<14;x++)if(m.t[y][x]==='_'){px=x;py=y;y=99;break;}}m.t[py][px]='%';burst(px*16+8,py*16+8,'#78dcff',20,'#ffffff');sfx('secret');}
  const t=tileAt(P.x+8,P.y+13);if(t&&t.ch==='%'&&!S.fade&&!S.trans){sfx('fanfare');const en=S.entry&&S.entry.area==='dun'&&Math.floor(S.entry.cx/10)===dunNo()?S.entry:null;if(!en){exitDungeon();return;}fade(()=>{S.cx=en.cx;S.cy=en.cy;loadScreen();P.x=en.x;P.y=en.y;P.dir='up';showMsg('Das Siegel trägt dich zurück zum Eingang.');});}}
function drawR2(){drawSeraBeams();for(const e of S.ents){const b=BOSS_T[e.type];if(!b||e.shade||e.dead||e.hp<=0)continue;if(e.type==='nerida'&&e.state==='under')continue;const w=e.hb?e.hb.w:16,cx=e.x+(e.hb?e.hb.x:0)+w/2,cy=e.y+(e.hb?e.hb.y+e.hb.h/2:8)+HUDH,r=w*(e.rage>1?1.5:1.15)+Math.sin(animT*3)*2;
    g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,cy,2,cx,cy,r);gr.addColorStop(0,b[0]+'66');gr.addColorStop(1,b[0]+'00');g.fillStyle=gr;g.fillRect(cx-r,cy-r,r*2,r*2);g.restore();}}
