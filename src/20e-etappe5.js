/* ---------------- Etappe 5a: Frostkamm, Frostbau, Pegasusstiefel, Ysolde ---------------- */
for(const c of ['i','A'])SOLID.add(c),SHOTBLOCK.add(c);TALL.add('i');SHOTBLOCK.delete('A');
const P_ICE=['#3a5878','#4e7296','#668eb0','#82aac8','#a2c4dc','#c2dcec','#e2f0f8','#ffffff'].map(hx3);
OBJ.i=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<3||y>30)return null;const top=y<10;let v=top?0.85-(x-16)/70:0.55-(x-16)/44-(y-10)/60;if(Math.abs((x+y)%11-5)<0.8)v+=0.18;if(x<4.5||x>27.5||y>28.5)v-=0.2;return pick(P_ICE,v,i,j);});
OBJ.I=tileArt((i,j)=>{const v=0.6+(vnoise(i/6,j/6,71)-0.5)*0.25+(Math.abs((i-j+64)%13-6)<0.8?0.22:0)+(Math.abs((i+j*2)%29-14)<0.6?0.15:0);const c=pick(P_ICE,v,i,j);return [c[0],c[1],c[2],215];});
OBJ.A=tileArt((i,j)=>{const e=Math.min(i,j,31-i,31-j);const v=Math.max(0,0.5-e*0.09);return [Math.round(10+v*60),Math.round(8+v*50),Math.round(16+v*70)];});
ITEMSPR.pegasus=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(segDist(x,y,6,12,2,6)<1.6||segDist(x,y,6,15,1,11)<1.4)return [255,255,255];if(x>7&&x<17&&y>=6&&y<22)return pick(P_LEATHER,0.7-(x-12)/14-(y-6)/40,i,j);if(x>7&&x<27&&y>=20&&y<27)return pick(P_LEATHER,0.6-(y-20)/14,i,j);if(x>6&&x<28&&y>=27&&y<29)return pick(P_GOLD,0.6,i,j);return null;});
function cycleItem(){const P=S.p;if(G.mode!=='play')return;const L=[];if(P.bow)L.push('bow');if(P.bombBag)L.push('bomb');if(P.fire)L.push('fire');if(P.pegasus)L.push('boots');if(P.mirror)L.push('shield');if(L.length<2)return;P.bsel=L[(L.indexOf(P.bsel)+1)%L.length];sfx('swap');}
function useDash(){const P=S.p;if(P.dash||P.dashCd>0)return;P.dash={v:DV[P.dir],t:0.42,x0:P.x,y0:P.y};P.dashCd=0.9;sfx('dash');}
function updateE5(dt){const P=S.p;if(P.frozen>0)P.frozen-=dt;if(P.dashCd>0)P.dashCd-=dt;P.sliding=false;
  if(P.dash){const d=P.dash;d.t-=dt;P.sliding=true;P.inv=Math.max(P.inv,0.08);const nx=P.x+d.v[0]*230*dt,ny=P.y+d.v[1]*230*dt;const t=tileAt(nx+8+d.v[0]*5,ny+12+d.v[1]*4);
    if(nx<0||nx>240||ny<-6||ny>176||!t||(SOLID.has(t.ch)&&t.ch!=='A')){S.shake=0.2;sfx('crash');d.t=0;}else{P.x=nx;P.y=ny;if(Math.random()<0.6)S.parts.push({x:P.x+8,y:P.y+15,vx:-d.v[0]*30,vy:-d.v[1]*30-8,life:0.3,c:'#e4e8ee',s:1});}
    for(const e of S.ents){if(e.friendly||e.hp<=0||e.dead)continue;const b=eBox(e,3);if(P.x+8>b.x&&P.x+8<b.x+b.w&&P.y+12>b.y&&P.y+12<b.y+b.h){
      if(e.type==='ysolde'){if(e.state==='charge'){d.t=0;P.inv=0;hurtPlayer(2,e.x+16,e.y+16);}else if(e.state!=='stun'){e.state='stun';e.t=3.4;sfx('bossstun');S.shake=0.4;burst(e.x+16,e.y+14,'#c2dcec',16,'#ffffff');d.t=0;P.kx=-d.v[0]*130;P.ky=-d.v[1]*130;P.kt=0.15;}}
      else if(e.dashHit!==d){e.dashHit=d;damageEnemy(e,1,'dash');}}}
    if(d.t<=0){P.dash=null;const tt=tileAt(P.x+8,P.y+13);if(tt&&tt.ch==='A'){P.x=d.x0;P.y=d.y0;P.inv=0;hurtPlayer(1,P.x,P.y);}}return;}
  const t=tileAt(P.x+8,P.y+13),onIce=t&&t.ch==='I';
  if(P.slide){const bx=P.x,by=P.y;moveBox(P,PHB,P.slide[0]*125*dt,P.slide[1]*125*dt,true);P.sliding=true;P.walk=0;if(Math.hypot(P.x-bx,P.y-by)<0.25||!onIce)P.slide=null;}
  else if(onIce&&P.kt<=0){const [ix,iy]=inputDir();if(ix||iy){P.slide=Math.abs(ix)>=Math.abs(iy)?[Math.sign(ix),0]:[0,Math.sign(iy)];P.dir=P.slide[0]>0?'right':P.slide[0]<0?'left':P.slide[1]>0?'down':'up';P.sliding=true;}}}
function drawE5(){const P=S.p;if(P.frozen>0){const X=Math.round(P.x),Y=Math.round(P.y)+HUDH;g.fillStyle='rgba(170,220,255,.55)';g.fillRect(X+1,Y-2,14,19);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(X+2,Y-1,2,5);g.fillRect(X+11,Y+9,2,4);}}
/* Gegner */
const EISSPINNE=bioRc(SCHATTEN,(h,s,l)=>[200,0.4,0.42+l*0.7],new Map());
function spinneAI(e,dt,dx,dy,dist){e.t-=dt;const sg=dist<60?-1:dist>90?1:0;moveBox(e,e.hb,dx/dist*30*sg*dt+Math.cos(e.anim*1.5)*14*dt,dy/dist*30*sg*dt+Math.sin(e.anim*1.9)*14*dt,false);
  if(e.t<=0){e.t=2.6;if(dist<140){S.shots.push({kind:'rock',orb:true,web:true,x:e.x+8,y:e.y+8,vx:dx/dist*100,vy:dy/dist*100,life:3});sfx('webshot');}}}
const WOLF=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const pal=['#3a4658','#566478','#788898','#9eaebc','#c6d2dc','#eef4f8'].map(hx3);if(Math.hypot(x-25,y-14.5)<1)return [255,74,74];
  if(segDist(x,y,22,11,21,7)<1.3||segDist(x,y,26,11,27,7)<1.3)return pick(pal,0.6,i,j);if(((x-24.5)/4.8)**2+((y-15)/4)**2<1||segDist(x,y,27,16.5,31,17)<1.5)return pick(pal,0.7-(y-15)/10,i,j);
  if(segDist(x,y,7,17,2,12)<1.6)return pick(pal,0.75,i,j);if(((x-15)/9.5)**2+((y-19)/4.8)**2<1)return pick(pal,0.6-(y-19)/11-(x-15)/50,i,j);
  for(const lx of [9,13,19,23])if(Math.abs(x-lx)<1.4&&y>=22&&y<29)return pick(pal,0.35,i,j);return null;});
function wolfAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='orbit'){const tx=-dy/dist,ty=dx/dist,r=dist>58?1:dist<44?-1:0;moveBox(e,e.hb,(tx*72*e.sgn+dx/dist*40*r)*dt,(ty*72*e.sgn+dy/dist*40*r)*dt,false);if(e.t<=0){e.state='lunge';e.t=0.45;e.vx=dx/dist;e.vy=dy/dist;}}
  else if(e.state==='lunge'){moveBox(e,e.hb,e.vx*165*dt,e.vy*165*dt,false);if(e.t<=0){e.state='rest';e.t=0.6;}}else if(e.t<=0){e.state='orbit';e.t=1.4+Math.random()*1.6;e.sgn=Math.random()<0.5?1:-1;}}
const MAUS=[pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(((x-16)/10)**2+((y-25)/5)**2<1)return pick(P_ICE,0.8-(y-25)/12-(x-16)/60,i,j);return null;}),
  pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const pal=['#5a5e6a','#7a7e8c','#9ea2b0','#c4c8d2'].map(hx3);if(Math.hypot(Math.abs(x-16)-2.2,y-15)<0.9)return [20,20,26];if(Math.hypot(x-16,y-17.5)<1)return [255,150,170];
    if(Math.hypot(Math.abs(x-16)-4.5,y-10)<2.6)return pick(pal,0.7,i,j);if(((x-16)/5.5)**2+((y-16)/6)**2<1)return pick(pal,0.6-(x-16)/14-(y-16)/14,i,j);if(((x-16)/10)**2+((y-25)/5)**2<1)return pick(P_ICE,0.8-(y-25)/12,i,j);return null;})];
function mausAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='hide'){if(e.t<=0&&dist<110){e.state='up';e.t=1.6;e.shot=false;}}else{if(!e.shot&&e.t<1.1){e.shot=true;S.shots.push({kind:'rock',x:e.x+8,y:e.y+6,vx:dx/dist*105,vy:dy/dist*105,life:3});sfx('spit');}if(e.t<=0){e.state='hide';e.t=1.2+Math.random();}}}
/* Ysolde, die Frostritterin */
function ysoldeImg(st){const A=P_ICE;return pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,23);
  if(segDist(x,y,52,50,60,4)<1.3)return pick(P_STEEL,0.8-(y-4)/70,i,j);if(segDist(x,y,60,4,61.5,0)<1)return [255,255,255];
  if(!st&&((x-13)/7)**2+((y-36)/10)**2<1){const r=((x-13)/7)**2+((y-36)/10)**2;return r>0.7?pick(P_STEEL,0.7,i,j):(Math.abs(x-13)<1||Math.abs(y-36)<1?[255,255,255]:pick(P_ICE,0.55-(x-13)/16-(y-36)/26,i,j));}
  if(segDist(x,y,32,5,24,1)<2||segDist(x,y,32,6,26,5)<1.6)return [255,255,255];
  if(Math.abs(y-16.5)<1.2&&Math.abs(ax-3.4)<1.5)return st?[40,60,90]:[120,220,255];if(Math.abs(y-16.5)<1.8&&ax<6.5)return [14,20,34];
  if((dx/8.5)**2+((y-15)/9)**2<1)return pick(A,0.62-dx/20-(y-15)/22+(n-0.5)*0.15,i,j);
  if(Math.hypot(ax-14,y-28)<6)return pick(A,0.8-dx/36-(y-28)/14,i,j);if(ax>=13&&ax<19&&y>=29&&y<44)return pick(A,0.5-dx/50,i,j);
  if(ax<13&&y>=24&&y<46){let v=0.55-dx/28-(y-24)/50+(n-0.5)*0.15;if(Math.abs(dx)<1)v+=0.2;if((j-24)%7===0)v-=0.2;return pick(A,v,i,j);}
  if(ax<15-(y-46)*0.2&&y>=46&&y<56)return pick(P_BLUE,0.45-dx/34-(y-46)/24,i,j);if((Math.abs(x-26)<4||Math.abs(x-38)<4)&&y>=54&&y<61)return pick(A,0.35-(y-54)/20,i,j);return null;});}
const YSOLDE=[ysoldeImg(0),ysoldeImg(1)];
function ysoldeAI(e,dt,dx,dy,dist){e.t-=dt;const hard=e.hp<=4;if(e.state==='stun'){if(e.t<=0){e.state='rest';e.t=0.6;}return;}
  if(e.state==='rest'){if(e.t<=0){e.state='aim';e.t=hard?0.5:0.75;e.vx=dx/dist;e.vy=dy/dist;sfx('windup');}}
  else if(e.state==='aim'){if(e.t<=0){e.state='charge';e.t=1.2;}}
  else if(e.state==='charge'){const bx=e.x,by=e.y;moveBox(e,e.hb,e.vx*205*dt,e.vy*205*dt,false);if(Math.random()<0.5)S.parts.push({x:e.x+16,y:e.y+28,vx:0,vy:-10,life:0.4,c:'#c2dcec',s:1});
    if(e.t<=0||Math.hypot(e.x-bx,e.y-by)<0.5){if(hard){const a=Math.atan2(dy,dx);for(const o of [-0.4,0,0.4])S.shots.push({kind:'rock',orb:true,big:true,x:e.x+16,y:e.y+16,vx:Math.cos(a+o)*115,vy:Math.sin(a+o)*115,life:3});}S.shake=0.25;sfx('iceburst');e.state='rest';e.t=hard?0.9:1.5;}}}
function drawYsolde(e,X,Y,D){shadow(X+16,Y+29,20);const st=e.state==='stun';if(e.state==='aim'){g.fillStyle=`rgba(160,220,255,${0.25+0.2*Math.sin(animT*30)})`;for(let k=1;k<9;k++)g.fillRect(Math.round(X+16+e.vx*k*14)-1,Math.round(Y+18+e.vy*k*14)-1,2,2);}
  D(YSOLDE[st?1:(e.state==='aim'||e.state==='charge')?2:0],X+(e.state==='aim'?Math.round(Math.sin(animT*50)):0),Y-3);if(st)for(let k=0;k<3;k++){const a=animT*5+k*2.1;g.fillStyle='#ffcd75';g.fillRect(Math.round((X+16+Math.cos(a)*10)*2)/2,Math.round((Y-4+Math.sin(a)*3)*2)/2,1.5,1.5);}}
