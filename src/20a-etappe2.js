/* ---------------- Etappe 2: Enterhaken, Versunkene Mühle, Nerida ---------------- */
SOLID.add('Y');TALL.add('Y');
OBJ.Y=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const r=Math.hypot(x-16,y-7);if(r<6&&r>3.2)return pick(P_IRON,0.7-(x-16)/12-(y-7)/14,i,j);
  if(Math.abs(x-16)<5.5&&y>=9&&y<12)return pick(P_IRON,0.6-(x-16)/11,i,j);if(Math.abs(x-16)<4.5&&y>=12&&y<29)return pick(P_WOOD,0.55-(x-16)/9*0.5+((j%5)===0?-0.15:0),i,j);return null;});
ITEMSPR.hook=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const r=Math.hypot(x-21,y-11);if(r<7.5&&r>4.5&&!(x<19&&y>12))return pick(P_IRON,0.78-(y-11)/14,i,j);
  if(segDist(x,y,9,23,18,14)<1.7)return ((i+j)%4<2)?P_IRON[5]:P_IRON[3];if(segDist(x,y,5,27,9,23)<2.4)return pick(P_WOOD,0.62-(y-25)/10,i,j);return null;});
function hookTarget(){const P=S.p,v=DV[P.dir];const tx0=Math.floor((P.x+8)/16),ty0=Math.floor((P.y+12)/16);
  for(const n of S.ents){if(!((n.type==='nerida'&&n.state==='up')||(n.type==='hand'&&n.hp>0&&n.state!=='out'&&n.state!=='pulled')))continue;const dx=n.x+8-(P.x+8),dy=n.y+8-(P.y+12);const f=dx*v[0]+dy*v[1],s=Math.abs(dx*v[1]-dy*v[0]);if(f>8&&f<150&&s<15)return {ent:n};}
  for(let k=1;k<=10;k++){const tx=tx0+v[0]*k,ty=ty0+v[1]*k;if(tx<0||tx>15||ty<0||ty>11)break;const ch=S.map.t[ty][tx];if(ch==='Y'){if(k<2)return null;return {tx:tx-v[0],ty:ty-v[1],px:tx,py:ty};}if(SOLID.has(ch)&&ch!=='W')break;}
  return null;}
function useHook(){const P=S.p;if(!P.hook||S.hookA)return false;if(MOUSE.aim){const dx=MOUSE.aim.x-(P.x+8),dy=MOUSE.aim.y-(P.y+10);if(Math.hypot(dx,dy)>4)P.dir=dirTo(dx,dy);}
  const h=hookTarget();if(!h)return false;MOUSE.aim=null;sfx('hook');const v=DV[P.dir];
  if(h.ent){const e=h.ent;S.hookA={ent:e,t:0,dur:0.35,x0:e.x,y0:e.y,x1:P.x+v[0]*16,y1:P.y+4+v[1]*16};e.state='pulled';}
  else S.hookA={t:0,dur:0.3,x0:P.x,y0:P.y,x1:h.tx*16,y1:h.ty*16-4,ax:h.px*16+8,ay:h.py*16+5};
  P.atk=0;return true;}
function updateHook(dt){const a=S.hookA;if(!a)return false;a.t+=dt;const k=Math.min(1,a.t/a.dur),e2=k*k*(3-2*k);
  if(a.ent){a.ent.x=a.x0+(a.x1-a.x0)*e2;a.ent.y=a.y0+(a.y1-a.y0)*e2;if(k>=1){if(a.ent.type==='hand'){a.ent.state='out';a.ent.t=3.2;}else{a.ent.state='stun';a.ent.t=2.2;/* Edo 22.12. 23:28: Nerida kürzer betäubt (vorher 3,4 s) */}sfx('stunhit');S.hookA=null;}}
  else{S.p.x=a.x0+(a.x1-a.x0)*e2;S.p.y=a.y0+(a.y1-a.y0)*e2;S.p.walk=0;if(k>=1){S.hookA=null;sfx('hookland');}}
  return true;}
function drawHook(){const a=S.hookA;if(!a)return;const P=S.p;const x0=P.x+8,y0=P.y+10+HUDH;const x1=a.ent?a.ent.x+8:a.ax,y1=(a.ent?a.ent.y+8:a.ay)+HUDH;const n=Math.max(2,Math.floor(Math.hypot(x1-x0,y1-y0)/3));
  for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;g.fillStyle=i%2?'#d4dae2':'#565e6c';g.fillRect(Math.round(x*2)/2-0.5,Math.round(y*2)/2-0.5,1.5,1.5);}}
/* Nerida, die Ertrunkene */
const P_NER=['#06181c','#0c2a30','#123e44','#1a565a','#267272','#3a908a','#5cb0a4','#8ed0c0'].map(hx3);
function neridaImg(st){return pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,7);
  if(!st&&Math.hypot(x-55,y-20)<4.6){const r=Math.hypot(x-54,y-19);return r<1.6?[255,255,255]:pick(P_WATER,0.95-r*0.12,i,j);}
  const eo=st?0:0;if(Math.abs(y-21)<1.7&&Math.abs(ax-3.6)<1.7)return st?[20,60,70]:(Math.hypot(ax-3.6,y-21)<1?[255,255,255]:[90,240,230]);
  if(((dx/7.2)**2+((y-21)/8.2)**2)<1)return pick(P_NER,0.06+n*0.08,i,j);
  if(((dx/12)**2+((y-19)/13)**2)<1)return pick(P_NER,0.5-dx/26-(y-19)/30+(n-0.5)*0.2,i,j);
  for(const s of [-1,1]){const hx0=32+s*10;if(segDist(x,y,hx0,24,hx0+s*3+Math.sin(y/5)*1.2,46)<1.8)return pick(['#3a6a4a','#5a9a62','#8ac88a','#c0eab0'].map(hx3),0.5-s*dx/40+n*0.3,i,j);}
  const armL=st?segDist(x,y,23,33,17,48):segDist(x,y,23,32,11,37),armR=st?segDist(x,y,41,33,47,48):segDist(x,y,41,31,52,24);
  if(armL<3.4||armR<3.4)return pick(P_NER,0.55-dx/40+(n-0.5)*0.2,i,j);
  if(!st&&(Math.hypot(x-10,y-38)<2.2||Math.hypot(x-52.5,y-23.5)<2.2))return [190,226,214];
  if(y>=27&&y<60){const hw=9+(y-27)*0.3+Math.sin(y/3+dx/5)*0.8;const hem=y>55?Math.sin(x/2.2)*2.2:0;if(ax<hw&&y<58+hem){let v=0.5-dx/(hw*2.2)+(n-0.5)*0.22-(y>50?0.1:0);if(Math.abs(dx)<1&&y<44)v-=0.25;if(vnoise(i/3,j/6,19)>0.74)return pick(['#3a6a4a','#5a9a62','#8ac88a'].map(hx3),n,i,j);return pick(P_NER,v,i,j);}}
  return null;});}
const NERIDA=[neridaImg(0),neridaImg(1)];
function neridaAI(e,dt){const P=S.p;e.t-=dt;const hard=e.hp<=3,UP=hard?2.8:3.4;if(e.state==='pulled')return;
  if(e.state==='under'){if(e.t<=0){const spots=[];for(let y=1;y<11;y++)for(let x=1;x<15;x++)if(S.map.t[y][x]==='W'&&S.map.t[y][x-1]==='W'&&S.map.t[y][x+1]==='W')spots.push([x,y]);
      const s=spots[Math.floor(Math.random()*spots.length)]||[7,5];e.x=s[0]*16;e.y=s[1]*16-2;e.state='up';e.t=UP;e.shots=0;sfx('splash');burst(e.x+8,e.y+10,'#7ab4e8',10,'#c4e4fa');}return;}
  if(e.state==='up'){const el=UP-e.t,n=hard?3:2;if(e.shots<n&&el>0.7+e.shots*0.6){e.shots++;const a=Math.atan2(P.y+12-(e.y+8),P.x+8-(e.x+8));for(const o of (hard?[-0.3,0,0.3]:[0]))S.shots.push({kind:'rock',orb:true,big:true,x:e.x+8,y:e.y+6,vx:Math.cos(a+o)*(hard?112:92),vy:Math.sin(a+o)*(hard?112:92),life:3});sfx('watershot');}
    if(e.t<=0){e.state='under';e.t=hard?1.0:1.5;burst(e.x+8,e.y+10,'#7ab4e8',8,'#c4e4fa');}return;}
  if(e.state==='stun'&&e.t<=0){e.state='under';e.t=1.2;burst(e.x+8,e.y+8,'#7ab4e8',12,'#c4e4fa');sfx('dive');}}
function drawNerida(e,X,Y,D,sh){if(e.state==='under'){const k=(animT*1.4)%1,r=3+k*8;g.fillStyle=`rgba(200,236,250,${0.7*(1-k)})`;g.fillRect(X+8-r,Y+10,2*r,0.5);g.fillRect(X+8-r*0.6,Y+12.5,r*1.2,0.5);g.fillRect(X+8-r*0.6,Y+7.5,r*1.2,0.5);return;}
  const stun=e.state==='stun';const bob=stun?0:Math.round(Math.sin(animT*4)*1.5);if(stun)sh(12);
  g.save();if(!stun&&e.state==='up'){g.beginPath();g.rect(X-14,Y-30,44,39);g.clip();}D(NERIDA[stun?1:(e.shots>0&&e.state==='up')?2:0],X-8,Y-15+bob);g.restore();
  if(!stun&&e.state==='up'){g.fillStyle='rgba(200,236,250,.8)';g.fillRect(X-3,Y+9,22,0.5);g.fillRect(X,Y+11,16,0.5);}
  if(stun)for(let k=0;k<3;k++){const a=animT*5+k*2.1;g.fillStyle='#ffcd75';g.fillRect(Math.round((X+8+Math.cos(a)*8)*2)/2,Math.round((Y-13+Math.sin(a)*2.5)*2)/2,1.5,1.5);}}

/* Hebel (Wasserstand) und Dornenbusch-Mimik */
for(const c of ['V','v'])SOLID.add(c),TALL.add(c);
function leverImg(on){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const tx=on?24:8;if(Math.hypot(x-tx,y-7)<3.4)return pick(P_RED,0.75-(x-tx)/8-(y-7)/8,i,j);
  if(segDist(x,y,16,22,tx,8)<1.5)return pick(P_IRON,0.75-(x-16)/20,i,j);if(Math.abs(x-16)<9&&y>=21&&y<29)return pick(P_STONE2,0.6-(x-16)/20-(y-21)/16+(j===21?0.2:0),i,j);
  if(Math.abs(x-16)<4&&y>=18&&y<21)return pick(P_IRON,0.5-(x-16)/9,i,j);return null;});}
OBJ.V=leverImg(false);OBJ.v=leverImg(true);
function pullLever(t){S.flags['drain:'+S.map.def.lever]=1;S.map.t[t.ty][t.tx]='v';sfx('lever');S.shake=0.35;showMsg('Der Hebel rastet ein. Irgendwo in der Mühle rauscht das Wasser ab ...');}
function mimikAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='sleep'){if(dist<46){e.state='chase';e.t=2.4;sfx('mimic');}}
  else if(e.state==='chase'){moveBox(e,e.hb,dx/dist*64*dt,dy/dist*64*dt,false);if(e.t<=0){e.state='rest';e.t=1.1;}}else if(e.t<=0)e.state='sleep';}
function drawMimik(e,X,Y,D,sh){const aw=e.state==='chase';const hop=aw?Math.round(Math.abs(Math.sin(e.anim*12))*2):0;if(aw)sh(11);D(OBJ.b,X,Y-hop);
  if(e.state!=='sleep'){g.fillStyle='#ff4a4a';g.fillRect(X+4.5,Y+6.5-hop,2,1.5);g.fillRect(X+9.5,Y+6.5-hop,2,1.5);g.fillStyle='#1a1c2c';g.fillRect(X+5,Y+9.5-hop,6,1.5);g.fillStyle='#f4f4f4';for(const q of [5.5,7.5,9.5])g.fillRect(X+q,Y+9.5-hop,0.5,1);}}

/* Miniboss: Gefallener Ritter des alten Ordens */
function ritterImg(f){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;
  if(segDist(x,y,24.5,23,27.5,7)<1.1)return pick(P_STEEL,0.85-(y-7)/40,i,j);if(Math.abs(y-22.5)<1&&Math.abs(x-24.5)<3)return pick(P_GOLD,0.6,i,j);
  if(((x-8)/3.6)**2+((y-20.5)/5.2)**2<1){const r=((x-8)/3.6)**2+((y-20.5)/5.2)**2;return r>0.62?pick(P_IRON,0.7-dx/30,i,j):pick(P_RED,0.45-(x-8)/9-(y-20)/16,i,j);}
  if(segDist(x,y,16,4,21.5,6.5)<1.7)return pick(P_RED,0.6-(y-4)/8,i,j);
  if(Math.abs(y-9.8)<0.9&&Math.abs(Math.abs(dx)-2.2)<0.9)return [255,74,74];if(Math.abs(y-9.8)<1.3&&Math.abs(dx)<4.2)return [10,8,14];
  if((dx/5.6)**2+((y-9)/5.6)**2<1)return pick(P_ST,0.62-dx/14-(y-9)/14,i,j);
  if(Math.hypot(Math.abs(dx)-7,y-15.5)<3)return pick(P_ST,0.8-dx/20-(y-15.5)/8,i,j);
  if(Math.abs(dx)<6.5&&y>=14&&y<24){if(Math.hypot(dx,y-18.5)<1.5)return [200,40,50];return pick(P_ST,0.5-dx/15-(y-14)/26+(j%4===0?-0.12:0),i,j);}
  const lo=f?1:0;if((Math.abs(x-13)<2.3&&y>=24&&y<30-lo)||(Math.abs(x-19)<2.3&&y>=24&&y<29+lo))return pick(P_ST,0.3-(y-24)/20,i,j);return null;});}
const RITTER=[ritterImg(0),ritterImg(1)];
function ritterAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='walk'){moveBox(e,e.hb,dx/dist*40*dt,dy/dist*40*dt,false);if(e.t<=0){e.state='wind';e.t=0.45;e.vx=dx/dist;e.vy=dy/dist;sfx('windup');}}
  else if(e.state==='wind'){if(e.t<=0){e.state='dash';e.t=0.42;}}
  else if(e.state==='dash'){moveBox(e,e.hb,e.vx*185*dt,e.vy*185*dt,false);if(e.t<=0){e.state='rest';e.t=0.7;}}
  else if(e.t<=0){e.state='walk';e.t=1.3+Math.random();}}
function drawRitter(e,X,Y,D,sh){sh(11);const w=e.state==='wind';const ox=w?Math.round(Math.sin(animT*60)*1):0;D(RITTER[e.state==='walk'||e.state==='dash'?Math.floor(e.anim*8)%2:0],X+ox,Y-1);
  if(w){g.fillStyle='#ff4a4a';g.fillRect(X+7,Y-7,2,4);g.fillRect(X+7,Y-2,2,1.5);}}
ITEMSPR.rupees=SPR.rupee;

/* Flüsterwald-Gegner: Waldschrat (packt und wirft) und Pilzling (Sporenwolke) */
const P_BARK=['#1e140c','#32220f','#4a3418','#644a24','#806436','#9c8250'].map(hx3);
function schratImg(f){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16,ax=Math.abs(dx);const n=vnoise(i/3,j/3,5);
  if(Math.abs(y-13)<1.1&&Math.abs(ax-3)<1.1)return [255,210,90];
  for(const s of [-1,1]){if(segDist(x,y,16+s*4,7,16+s*9,1)<1.2||segDist(x,y,16+s*7,4,16+s*11,5)<1)return pick(P_BARK,0.55-s*dx/30,i,j);}
  if((dx/7)**2+((y-12)/6.5)**2<1){if(vnoise(i/2,j/2,9)>0.7&&y<10)return pick(MOSS,n,i,j);return pick(P_BARK,0.55-dx/16-(y-12)/16+(n-0.5)*0.3,i,j);}
  if(ax>=6.5&&ax<10.5&&y>=15&&y<26+(f?1:0))return pick(P_BARK,0.4-dx/40+(n-0.5)*0.3,i,j);
  if(ax<7.5&&y>=17&&y<27)return pick(P_BARK,0.48-dx/18+(n-0.5)*0.3+(i%3===0?-0.12:0),i,j);
  if((Math.abs(x-12.5)<2.6||Math.abs(x-19.5)<2.6)&&y>=27&&y<30)return pick(P_BARK,0.28,i,j);return null;});}
const SCHRAT=[schratImg(0),schratImg(1)];
function schratAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='walk'){moveBox(e,e.hb,dx/dist*34*dt,dy/dist*34*dt,false);if(dist<15&&S.p.inv<=0&&e.t<=0){e.state='grab';e.t=0.5;sfx('grab');}}
  else if(e.state==='grab'){S.p.x=e.x;S.p.y=e.y-6;S.p.atk=0;if(e.t<=0){const P=S.p;const a=Math.atan2(128-(P.x+8),0)||0;const kx=(P.x<120?1:-1)*230,ky=(P.y<90?1:-1)*120;hurtPlayer(1,e.x+8,e.y+8);P.kx=kx;P.ky=ky;P.kt=0.28;e.state='rest';e.t=1.4;}}
  else if(e.t<=0){e.state='walk';e.t=0.6;}}
function drawSchrat(e,X,Y,D,sh){sh(12);D(SCHRAT[e.state==='walk'?Math.floor(e.anim*5)%2:1],X,Y-1-(e.state==='grab'?1:0));}
function pilzImg(){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(Math.abs(y-22)<1&&Math.abs(Math.abs(dx)-2.4)<0.9)return [30,20,24];
  if((dx/9.5)**2+((y-14)/7)**2<1&&y<17){if(Math.hypot(dx+4,y-11)<1.8||Math.hypot(dx-3,y-13.5)<1.5||Math.hypot(dx,y-9)<1.3)return [255,244,230];return pick(P_RED,0.6-dx/20-(y-11)/14,i,j);}
  if(Math.abs(dx)<5&&y>=17&&y<28)return pick(P_SHIRT,0.6-dx/11-(y-17)/30,i,j);return null;});}
const PILZ=pilzImg();
function pilzAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='idle'){if(e.t<=0){e.hopx=(Math.random()-.5)*2;e.hopy=(Math.random()-.5)*2;e.t=0.5;e.state='hop';}}else if(e.state==='hop'){moveBox(e,e.hb,e.hopx*45*dt,e.hopy*45*dt,false);if(e.t<=0){e.state='idle';e.t=0.6+Math.random()*0.8;}}}
function pilzDie(e){const cx=e.x+8,cy=e.y+10;burst(cx,cy,'#c8a0e0',16,'#f0d8ff');if(Math.hypot(S.p.x+8-cx,S.p.y+12-cy)<30)S.p.conf=3.5;}
function drawPilz(e,X,Y,D,sh){sh(9);const h=e.state==='hop'?Math.round(Math.abs(Math.sin(e.t*6.3))*3):0;D(PILZ,X,Y-h);}
