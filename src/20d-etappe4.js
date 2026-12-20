/* ---------------- Etappe 4: Schlackeberge, Schlackeschmiede, Feuerstab, Ignar, Brenna, Tag und Nacht ---------------- */
for(const c of ['o','G','j'])SOLID.add(c),TALL.add(c),SHOTBLOCK.add(c);
OBJ.o=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<4||y>29)return null;const top=y<11;let v=top?0.78-(x-16)/60:0.5-(x-16)/40-(y-11)/50;if(x<4.5||x>27.5||y>27.5||Math.abs(y-11)<0.7)v-=0.25;if(!top&&(Math.abs(x-16)<0.8||Math.abs(y-20)<0.8))v-=0.18;return pick(P_IRON,v+(vnoise(i/3,j/3,5)-0.5)*0.15,i,j);});
OBJ.G=OBJ.o;OBJ.j=OBJ.t;
OBJ.u=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<5||x>27||y<7||y>27)return null;const e=x<7||x>25||y<9||y>25;return pick(P_GOLD,e?0.35:0.55-(x-16)/60-(y-17)/60,i,j);});
ITEMSPR.fire=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const r=Math.hypot(x-22,y-8);if(r<5.5)return r<2.4?[255,244,200]:pick(P_EMB,0.9-r/8,i,j);if(segDist(x,y,7,27,20,11)<1.6)return pick(P_WOOD,0.6-(y-11)/40,i,j);if(segDist(x,y,18,13,21,10)<2.4)return pick(P_GOLD,0.6,i,j);return null;});
ITEMSPR.kohle=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(((x-16)/9)**2+((y-18)/7)**2>1)return null;const v=Math.abs(vnoise(i/4,j/4,9)-0.5);if(v<0.05)return [255,150,40];return pick(P_IRON,0.3-(x-16)/30-(y-18)/26,i,j);});
function cycleItem(){const P=S.p;if(G.mode!=='play')return;const L=[];if(P.bow)L.push('bow');if(P.bombBag)L.push('bomb');if(P.fire)L.push('fire');if(L.length<2)return;P.bsel=L[(L.indexOf(P.bsel)+1)%L.length];sfx('swap');}
function useFire(){const P=S.p;if(P.fireCd>0)return;P.fireCd=0.45;let v=DV[P.dir];if(MOUSE.aim){const dx=MOUSE.aim.x-(P.x+8),dy=MOUSE.aim.y-(P.y+10),l=Math.hypot(dx,dy);if(l>4){v=[dx/l,dy/l];P.dir=dirTo(dx,dy);}MOUSE.aim=null;}
  S.fireS.push({x:P.x+8+v[0]*8,y:P.y+10+v[1]*8,vx:v[0]*190,vy:v[1]*190,life:0.75});sfx('fire');P.atk=0;P.bowPose=0.18;P.poseItem='fire';}
function roomCheck(){if(S.map.t.some(r=>r.includes('j')||r.includes('u')||r.includes('k')))return;const d=S.map.def,key=S.map.key;if(S.flags['lit:'+key]||!(d.litChest||(d.doors&&Object.values(d.doors).includes('crystal'))))return;S.flags['lit:'+key]=1;sfx('door');S.shake=0.2;
  for(const dir of ['n','s','w','e'])if(d.doors&&d.doors[dir]==='crystal')setDoor(S.map,dir,'O');if(d.litChest&&!S.flags['chest:dun:'+key]){const [x,y]=d.litChest;S.map.t[y][x]='C';burst(x*16+8,y*16+8,'#ffcd75',12);}}
function updateE4(dt){const P=S.p;if(P.fireCd>0)P.fireCd-=dt;if(!S.fireS)S.fireS=[];if(!S.burns)S.burns=[];
  for(const f of S.fireS){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt;if(f.life<=0||f.x<0||f.x>256||f.y<0||f.y>192){f.dead=true;continue;}const t=tileAt(f.x,f.y);
    if(t&&t.ch==='j'){S.map.t[t.ty][t.tx]='t';f.dead=true;sfx('ignite');burst(f.x,f.y,'#ffcd75',8,'#ef7d57');roomCheck();continue;}
    if(t&&t.ch==='i'){S.map.t[t.ty][t.tx]=S.area==='over'?'.':'_';S.flags['x:'+S.area+':'+S.map.key+':'+t.tx+','+t.ty]=1;f.dead=true;sfx('melt');burst(f.x,f.y,'#c4e4fa',10,'#ffffff');continue;}
    if(t&&t.ch==='b'){S.map.t[t.ty][t.tx]='.';f.dead=true;burst(f.x,f.y,'#ef7d57',10,'#ffcd75');continue;}
    if(t&&(t.ch==='Ω'||t.ch==='Σ')){rHit(t.tx,t.ty,'fire');f.dead=true;burst(f.x,f.y,'#ef7d57',8,'#ffcd75');continue;}
    if(t&&SHOTBLOCK.has(t.ch)){f.dead=true;burst(f.x,f.y,'#ef7d57',5);continue;}
    for(const e of S.ents){if(e.friendly||e.hp<=0||e.dead)continue;const b=eBox(e,2);if(f.x>b.x&&f.x<b.x+b.w&&f.y>b.y&&f.y<b.y+b.h){f.dead=true;burst(f.x,f.y,'#ef7d57',8,'#ffcd75');
      if(e.type==='ignar'){if(e.state!=='stun'){e.heat=(e.heat||0)+1;sfx('sizzle');if(e.heat>=3){e.state='stun';e.t=3.6;e.heat=0;sfx('bossstun');S.shake=0.3;}}}else damageEnemy(e,2,'fire');break;}}}
  S.fireS=S.fireS.filter(f=>!f.dead);
  for(const b of S.burns){b.t-=dt;if(P.inv<=0&&Math.hypot(P.x+8-b.x,P.y+13-b.y)<8)hurtPlayer(1,b.x,b.y);}S.burns=S.burns.filter(b=>b.t>0);
  // Blöcke schieben
  const [ix,iy]=inputDir();const v=DV[P.dir];if((ix||iy)&&Math.sign(ix)===v[0]&&Math.sign(iy)===v[1]){const [fx,fy]=frontPoint(11);const t=tileAt(fx,fy);
    if(t&&t.ch==='o'){P.pushT=(P.pushT||0)+dt;if(P.pushT>0.32){P.pushT=0;const nx=t.tx+v[0],ny=t.ty+v[1];const n=nx>0&&nx<15&&ny>0&&ny<11?S.map.t[ny][nx]:'#';if(n==='_'||n==='u'){S.map.pushAnim={tx:nx,ty:ny,dx:v[0],dy:v[1],t0:animT};for(let q=0;q<6;q++)S.parts.push({x:t.tx*16+8-v[0]*6+(Math.random()-.5)*10,y:t.ty*16+13,vx:-v[0]*20+(Math.random()-.5)*14,vy:-8-Math.random()*10,life:0.35,c:'#8b8494',s:1});P.x+=v[0]*2;P.y+=v[1]*2;S.map.t[t.ty][t.tx]='_';S.map.t[ny][nx]=n==='u'?'G':'o';sfx(n==='u'?'slot':'push');if(n==='u')roomCheck();}else sfx('bump');}}else P.pushT=0;}else P.pushT=0;}
function drawE4(){for(const b of S.burns||[])drawFlame(b.x,b.y+HUDH+3,b.x);for(const f of S.fireS||[]){const X=Math.round(f.x),Y=Math.round(f.y)+HUDH;g.fillStyle='#c8453a';g.fillRect(X-3,Y-3,6,6);g.fillStyle='#ef7d57';g.fillRect(X-2,Y-2,4,4);g.fillStyle='#fff3c4';g.fillRect(X-1,Y-1,2,2);}}
/* Gegner */
const SCHNECKE=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(segDist(x,y,7,22,5,13)<1||segDist(x,y,10,22,10,13)<1)return pick(P_CLAY,0.7,i,j);if(Math.hypot(x-5,y-12)<1.5||Math.hypot(x-10,y-12)<1.5)return [255,230,120];
  const r=Math.hypot(x-19,y-16);if(r<8.5){const a=Math.atan2(y-16,x-19);return (Math.floor(r*0.9+a*0.9)%2)?pick(P_EMB,0.6-(x-19)/22-(y-16)/22,i,j):pick(P_IRON,0.35-(x-19)/30,i,j);}
  if(x>3&&x<27&&y>=22&&y<28)return pick(P_CLAY,0.6-(y-22)/12-(x-15)/50,i,j);return null;});
function schneckeAI(e,dt,dx,dy,dist){moveBox(e,e.hb,dx/dist*16*dt,dy/dist*16*dt,false);e.t-=dt;if(e.t<=0){e.t=0.55;S.burns.push({x:e.x+8,y:e.y+12,t:2.4});}}
function funkeAI(e,dt,dx,dy,dist){e.x+=(dx/dist*58+Math.cos(e.anim*5)*26)*dt;e.y+=(dy/dist*58+Math.sin(e.anim*6)*26)*dt;if(dist<11){e.dead=true;e.hp=0;explode(e.x+8,e.y+8);}}
function drawFunke(e,X,Y){const f=0.75+0.25*Math.sin(animT*14+e.x);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X+8,Y+8,0,X+8,Y+8,12);gr.addColorStop(0,`rgba(255,130,40,${0.7*f})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-5,Y-5,26,26);g.restore();
  drawFlame(X+8,Y+12,e.x);g.fillStyle='#1a1c2c';g.fillRect(X+6,Y+8,1,1.5);g.fillRect(X+9,Y+8,1,1.5);e.lastImg=null;}
const GOLEM=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16,ax=Math.abs(dx);const n=vnoise(i/3,j/3,21);const cr=Math.abs(vnoise(i/5,j/5,33)-0.5)<0.045;
  if(Math.abs(y-10)<1.2&&Math.abs(ax-3)<1.3)return [255,140,40];let in1=(ax<6.5&&y>=4&&y<15)||(ax<9.5&&y>=14&&y<26)||(ax>=9&&ax<13&&y>=15&&y<25)||((Math.abs(x-11.5)<3.4||Math.abs(x-20.5)<3.4)&&y>=26&&y<30);if(!in1)return null;
  if(cr)return [255,110,28];return pick(['#0c0a0e','#18141a','#241e26','#322a32','#443a40','#5a4e52','#74666a'].map(hx3),0.55-dx/22-(y-16)/40+(n-0.5)*0.3,i,j);});
function golemAI(e,dt,dx,dy,dist){moveBox(e,e.hb,dx/dist*18*dt,dy/dist*18*dt,false);}
/* Ignar, der Schmiedefürst */
function ignarImg(hot){const A=hot?['#7a1a08','#b03a10','#e0621c','#ff8a2a','#ffb850','#ffe08a','#fff6d0'].map(hx3):P_IRON;return pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,17);
  if(x>46&&x<62&&y>10&&y<22)return pick(A,0.55-(x-54)/26-(y-16)/20+(Math.abs(y-16)<0.8?-0.2:0),i,j);if(segDist(x,y,54,46,54,20)<1.5)return pick(P_WOOD,0.6,i,j);
  for(const s of [-1,1])if(segDist(x,y,32+s*8,10,32+s*14,2)<1.6)return pick(P_GOLD,0.6-s*dx/40,i,j);
  if(Math.abs(y-17)<1.3&&Math.abs(ax-3.6)<1.6)return hot?[255,255,255]:[255,90,40];if(Math.abs(y-17)<1.9&&ax<7)return [12,8,10];
  if((dx/10)**2+((y-16)/9.5)**2<1)return pick(A,0.6-dx/24-(y-16)/22+(n-0.5)*0.2,i,j);
  if(Math.hypot(ax-17,y-29)<7.5)return pick(A,0.75-dx/44-(y-29)/16,i,j);if(ax>=16&&ax<23&&y>=30&&y<46)return pick(A,0.5-dx/60+(n-0.5)*0.2,i,j);if(Math.hypot(ax-20,y-48)<4.6)return pick(A,0.4,i,j);
  if(ax<16&&y>=24&&y<50){if(ax<5&&y>30&&y<46)return pick(P_LEATHER,0.5-(y-30)/40,i,j);let v=0.5-dx/34-(y-24)/60+(n-0.5)*0.2;if((j-24)%8===0)v-=0.22;return pick(A,v,i,j);}
  if(ax<14&&y>=50&&y<56)return pick(P_RED,0.4-dx/30,i,j);if((Math.abs(x-25)<5||Math.abs(x-39)<5)&&y>=54&&y<61)return pick(A,0.3-(y-54)/20,i,j);return null;});}
const IGNAR=[ignarImg(0),ignarImg(1)];
function ignarAI(e,dt,dx,dy,dist){e.t-=dt;const hard=e.hp<=4;if(e.state==='stun'){if(e.t<=0){e.state='walk';e.t=1.2;}return;}
  if(e.state==='walk'){const sp=hard?38:28;moveBox(e,e.hb,dx/dist*sp*dt,dy/dist*sp*dt,false);if(e.t<=0){e.state='wind';e.t=0.6;}}
  else if(e.state==='wind'&&e.t<=0){const n=hard?12:8,o=Math.random();for(let k=0;k<n;k++){const a=(k+o)/n*6.283;S.shots.push({kind:'rock',big:true,x:e.x+16,y:e.y+16,vx:Math.cos(a)*95,vy:Math.sin(a)*95,life:3});}sfx('erupt');S.shake=0.35;e.state='walk';e.t=hard?1.6:2.4;}}
function drawIgnar(e,X,Y,D){shadow(X+16,Y+29,22);const st=e.state==='stun';const lift=e.state==='wind'?-2:0;D(IGNAR[st||(e.heat>0&&Math.floor(animT*8)%2)?1:e.state==='wind'?2:0],X,Y-3+lift+(e.state==='walk'?Math.floor(e.anim*4)%2:0));
  for(let k=0;k<(e.heat||0);k++){g.fillStyle='#ff8a2a';g.fillRect(X+10+k*5,Y-8,3,3);}}
/* Schmiedin Brenna */
QUEST.brenna=function(e){const P=S.p;if(P.kohle&&!(P.swordLv>1)){P.swordLv=2;giveItem('sword',['Glutkohle! Endlich brennt meine Esse wieder. Gib mir dein Schwert ...','Die GLUTKLINGE! Dein Schwert trifft jetzt doppelt so hart, ausser bei Fürsten und ihrem Herold.']);return;}
  if(!(P.swordLv>1)){folkTalkLines(e);return;}
  if(!S.flags.kettenhemd){if(e.offer&&P.rupees>=150){P.rupees-=150;S.flags.kettenhemd=1;const an=armorUp();sfx('fanfare');showMsg('Hier, frisch geschmiedet: '+an+'. Jede Rüstungsstufe lässt Treffer weniger weh tun.');return;}e.offer=1;showMsg(P.rupees>=150?'Ich hätte ein Kettenhemd für 150 Rubine. Sprich mich nochmals an, wenn du es willst.':'Für 150 Rubine schmiede ich dir ein Kettenhemd. Komm wieder, wenn du genug hast.');return;}
  showMsg('Glutklinge und Kettenhemd stehen dir gut. Für die Morgenklinge bräuchte ich allerdings ihre drei Bruchstücke ...');};
function folkTalkLines(e){const act=S.flags['clear:10,1']?2:S.flags.dawn?1:0;showMsg(e.lines[Math.min(act,e.lines.length-1)]);}
/* Tag und Nacht (ab Akt 2) */
function nightNow(){return !!(S&&S.flags['clear:22,1']&&(S.time%260)>170);}
