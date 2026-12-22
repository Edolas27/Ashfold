/* ---------------- Cutscenes ---------------- */
const CUTS={};
const ease=k=>k<=0?0:k>=1?1:k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const tri=(t,a,b)=>t<a||t>b?0:1-Math.abs((t-a)/((b-a)/2)-1);
function findTile(ch){for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(S.map.t[y][x]===ch)return [x*16+8,y*16+8];return [128,40];}
function startCut(id,opt){S.cut=Object.assign({id,t:0,f:{},bars:0,banner:null,fx:[],hideP:false,blend:null,pano:false,skipped:false,black:0,bang:null,spawnT:0},opt||{});const C=CUTS[id];if(C.start)C.start(S.cut);}
function endCut(){const c=S.cut;if(!c)return;S.cut=null;S.shake=0;CUTS[c.id].end(c);}
function cutUpdate(dt){const c=S.cut,C=CUTS[c.id];c.t+=dt;
  const once=(t,k,fn)=>{if(c.t>=t&&!c.f[k]){c.f[k]=1;fn();}};
  const dur=typeof C.dur==='function'?C.dur(c):C.dur;
  c.bars=c.noBars?0:(c.lowBars?0.55:1)*(c.t<dur-0.45?Math.min(1,c.t*2.5):Math.max(0,(dur-c.t)*2.2));
  C.up(c,dt,once);
  for(const e of S.ents){e.anim=(e.anim||0)+dt;if(e.spawnT>0)e.spawnT=Math.max(0,e.spawnT-dt);}
  updateParts(dt);
  for(const p of c.fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx+=(p.ax||0)*dt;p.life-=dt;p.r+=(p.gr||0)*dt;}c.fx=c.fx.filter(p=>p.life>0);
  if(c.banner)c.banner.t+=dt;
  if(S.cut!==c)return;
  if(c.t>=dur){endCut();return;}
  if((pressed.a||pressed.start)&&c.t>0.6&&!c.skipped&&!S.dialog){c.skipped=true;fade(()=>{if(S.cut===c)endCut();});}}
function smokePuff(c,x,y,o){c.fx.push(Object.assign({k:'smoke',x:x+(Math.random()-.5)*8,y,vx:6+Math.random()*8,vy:-16-Math.random()*12,ax:2,r:2+Math.random()*2,gr:5+Math.random()*3,life:2.4+Math.random(),max:3.2,col:'52,40,62'},o||{}));}
function emberP(c,x,y){c.fx.push({k:'ember',x:x+(Math.random()-.5)*10,y,vx:(Math.random()-.5)*12,vy:-20-Math.random()*25,r:0,life:1.2+Math.random(),max:2,p:Math.random()*6});}

/* Prolog: die Legende von Ashfold in vier Bildern */
const PROLOG=[['Vor dreihundert Jahren','verbrannte König Malgrim das Land zu Asche.'],['Ein namenloser Held bannte ihn','mit der Morgenklinge und sieben Siegeln.'],['Sein Orden, die Aschewanderer,','wachte über die Siegel. Bis man ihn vergass.'],['Heute Nacht bricht das erste Siegel.','Und ein Junge namens Kael erwacht.']];
const PROLOG_T=5.2;
CUTS.prolog={dur:PROLOG.length*PROLOG_T+0.4,
  start(c){setMusic('fin');},
  up(c,dt,once){once(PROLOG_T*3+1.6,'rum',()=>{sfx('rumble');c.quake=c.t;});once(PROLOG_T*3+3.2,'rum2',()=>sfx('rumble'));},
  end(c){setMusic(null);startCut('intro');}};
function drawProlog(){const c=S.cut,t=c.t,L=-PX0,hz=Math.round(H*0.6);const i=Math.min(PROLOG.length-1,Math.floor(t/PROLOG_T)),k=t-i*PROLOG_T;const a=Math.min(1,Math.max(0,k-0.5)*1.3)*Math.min(1,Math.max(0,(PROLOG_T-0.5-k)*2));
  const qk=c.quake!=null?Math.max(0,1-(t-c.quake)/1.6):0;g.save();if(qk>0)g.translate(Math.round((Math.random()-.5)*4*qk),Math.round((Math.random()-.5)*3*qk));drawScene(false);
  if(i===0){g.fillStyle=`rgba(210,50,20,${0.30+0.05*Math.sin(t*9)})`;g.fillRect(L,0,W,H);const gr=g.createLinearGradient(0,H,0,hz-30);gr.addColorStop(0,'rgba(255,140,40,.55)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(L,hz-30,W,H-hz+30);
    for(let n=0;n<46;n++){const x=L+hash2(n,1,3)*W+Math.sin(t*1.3+n)*5,y=H-((hash2(n,2,3)*H+t*(18+hash2(n,3,3)*26))%H),fl=0.5+0.5*Math.sin(t*10+n);g.fillStyle=`rgba(255,${150+Math.round(fl*90)},60,${0.9*(y/H)})`;g.fillRect(Math.round(x*2)/2,Math.round(y*2)/2,n%5?0.5:1,n%5?0.5:1);}}
  else if(i===1){g.fillStyle='rgba(12,8,30,.35)';g.fillRect(L,0,W,H);const p=Math.min(1,k/1.6),cx=128;g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(cx-40,0,cx+40,0);gr.addColorStop(0,'rgba(255,220,150,0)');gr.addColorStop(0.5,`rgba(255,236,180,${0.5*a+0.25*p*(1-p)*4})`);gr.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=gr;g.fillRect(cx-40,0,80,hz+10);
    g.fillStyle=`rgba(255,250,220,${0.8*a})`;g.fillRect(cx-0.5,hz-58,1,56);g.fillRect(cx-5,hz-12,10,1.5);g.fillStyle=`rgba(255,205,117,${0.9*a})`;g.fillRect(cx-1,hz-10.5,2,7);
    for(let n=0;n<7;n++){const an=-Math.PI/2+(n-3)*0.42,r=64+Math.sin(t*2+n)*2,x=cx+Math.cos(an)*r,y=hz-6+Math.sin(an)*r*0.62;const gl=g.createRadialGradient(x,y,0,x,y,7);gl.addColorStop(0,`rgba(255,120,60,${0.8*a})`);gl.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=gl;g.fillRect(x-7,y-7,14,14);g.fillStyle=`rgba(255,240,200,${a})`;g.fillRect(Math.round(x*2)/2-0.5,Math.round(y*2)/2-0.5,1.5,1.5);}
    g.globalCompositeOperation='source-over';}
  else if(i===2){g.fillStyle='rgba(10,10,34,.5)';g.fillRect(L,0,W,H);}
  else{const p=Math.min(1,Math.max(0,(k-1.4)/2.4));if(p>0){const x=206,y=hz+6;g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(x,y,0,x,y,20+p*70);gl.addColorStop(0,`rgba(255,70,30,${0.75*p})`);gl.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gl;g.fillRect(L,0,W,H);g.globalCompositeOperation='source-over';}}
  g.restore();
  const y0=Math.round(H*0.2);const gr=g.createLinearGradient(L,0,L+W,0);gr.addColorStop(0,'rgba(8,4,12,0)');gr.addColorStop(0.2,`rgba(8,4,12,${0.66*a})`);gr.addColorStop(0.8,`rgba(8,4,12,${0.66*a})`);gr.addColorStop(1,'rgba(8,4,12,0)');g.fillStyle=gr;g.fillRect(L,y0-7,W,38);
  g.fillStyle=`rgba(255,205,117,${0.7*a})`;g.fillRect(128-90,y0-7,180,0.5);g.fillRect(128-90,y0+30.5,180,0.5);
  text(PROLOG[i][0],128,y0-1,{size:8,align:'center',c:`rgba(255,236,190,${a})`});text(PROLOG[i][1],128,y0+13,{size:8,align:'center',c:`rgba(255,236,190,${a})`});
  const bl=Math.max(1-t*1.5,Math.min(1,Math.max(0,(t-(CUTS.prolog.dur-0.6))/0.5)));if(bl>0){g.fillStyle=`rgba(0,0,0,${Math.min(1,bl)})`;g.fillRect(L,0,W,H);tlCover(L,0,W,H,Math.min(1,bl));}
  if(t>1&&!c.skipped)text(isTouch?'Tippen: überspringen':'Klick oder J: überspringen',250,H-12,{size:4.5,align:'right',c:'rgba(200,190,210,.55)'});}

/* Intro: Ankunft im Dorf, Blick zur Ruine, der Wächter kommt */
CUTS.intro={dur:10.6,
  start(c){const P=S.p;P.x=120;P.y=200;P.dir='up';P.walk=0;setMusic(null);},
  up(c,dt,once){const P=S.p,t=c.t;
    if(t<3.4&&!c.f.ruin){if(t>0.2&&t<2.3){P.y=200-(200-124)*Math.min(1,(t-0.2)/2.1);P.walk+=dt*0.75;}else P.walk=0;}
    once(2.5,'rumble',()=>{S.shake=0.9;sfx('rumble');c.bang={x:P.x+8,y:P.y-4,t0:c.t};});
    c.black=Math.max(tri(t,3.4,4.2),tri(t,7.0,7.8));
    once(3.8,'ruin',()=>{c.f.ruin=1;S.cx=2;S.cy=0;loadScreen();S.ents=[];S.items=[];setMusic(null);c.hideP=true;c.lowBars=true;c.bang=null;[c.dx,c.dy]=findTile('D');});
    if(c.f.ruin&&!c.f.back){c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.06;smokePuff(c,c.dx,c.dy+4,{vx:(Math.random()-.5)*30,vy:8+Math.random()*16,ax:0,gr:7+Math.random()*4,col:'64,48,74',life:2.2+Math.random(),max:3});if(Math.random()<.7)emberP(c,c.dx,c.dy+8);}
      if(t>4.6&&t<6.8&&Math.random()<dt*2)S.shake=Math.max(S.shake,0.25);}
    once(4.3,'ban',()=>{c.banner={title:'Die Ruine',sub:'Hier ist etwas Uraltes erwacht ...',t:0,dur:2.7};});
    once(4.8,'rum2',()=>sfx('rumble'));
    once(7.4,'back',()=>{c.f.back=1;S.cx=1;S.cy=1;loadScreen();c.fx=[];c.hideP=false;c.lowBars=false;P.x=120;P.y=124;P.dir='up';P.walk=0;setMusic('over');
      c.npc=S.ents.find(e=>e.type==='npc');if(c.npc){c.n0=[c.npc.x,c.npc.y];}});
    if(c.npc&&t>8.0){const k=Math.min(1,(t-8.0)/1.8);c.npc.x=c.n0[0]+(98-c.n0[0])*k;c.npc.y=c.n0[1]+(114-c.n0[1])*k;c.npc.walking=k<1;c.npc.hop=k<1?Math.abs(Math.sin(t*10))*1.5:0;}
    once(8.4,'look',()=>{P.dir='left';});},
  end(c){const P=S.p;if(S.cx!==1||S.cy!==1||S.area!=='over'){S.area='over';S.cx=1;S.cy=1;loadScreen();}
    P.x=120;P.y=124;P.dir='left';P.walk=0;setMusic('over');const n=S.ents.find(e=>e.type==='npc');if(n){n.x=98;n.y=114;n.walking=false;n.hop=0;}
    showMsg(['Ein dumpfes Beben hat dich geweckt. Über der alten Ruine im Nordosten steigt dunkler Rauch auf ...',isTouch?'Bewegen: Stick · Sprechen und Schwert: A':'Bewegen: WASD oder Pfeile · Sprechen und Schwert: Linksklick oder J · Gegenstand: Rechtsklick oder K'],()=>{if(n)talk(n);});}};

/* Boss-Auftritt */
CUTS.boss={dur:7.4,
  start(c){c.b=S.ents.find(e=>e.type==='boss');if(c.b){c.b.emerge=0;c.b.dir='down';c.b.state='walk';c.b.spawnT=0;c.hx=c.b.x+16;c.hy=c.b.y+29;}setMusic(null);S.p.dir='up';
    const d=S.map.def.doors;c.door=Object.keys(d).find(k=>d[k]==='shutter');if(c.door)setDoor(S.map,c.door,'O');c.p0=S.p.y;},
  up(c,dt,once){const P=S.p,t=c.t,b=c.b;
    if(t<0.8){P.y=c.p0-14*ease(t/0.8);P.walk+=dt;}else P.walk=0;
    once(0.9,'slam',()=>{if(c.door)setDoor(S.map,c.door,'Z');sfx('door');sfx('thud');S.shake=0.3;const [x,y]=c.door==='s'?[128,176]:c.door==='n'?[128,8]:c.door==='w'?[8,96]:[248,96];burst(x,y,'#94b0c2',14,'#57506e');});
    once(1.4,'bang',()=>{c.bang={x:P.x+8,y:P.y-4,t0:c.t};});
    if(!b)return;const bx=b.x+16,by=b.y+28;
    if(t>1.8&&t<4.0){c.crack=Math.min(1,(t-1.8)/2);S.shake=Math.max(S.shake,0.06+0.1*c.crack);c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.12;burst(bx+(Math.random()-.5)*30,by+(Math.random()-.5)*10,'#6a5a4a',3,'#94b0c2');}}
    once(1.8,'r1',()=>sfx('rumble'));once(2.9,'r2',()=>sfx('rumble'));
    if(t>=3.9&&t<4.6)b.emerge=ease((t-3.9)/0.7);
    if(t>3.9&&t<4.8){c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.05;const a=Math.random()*Math.PI*2;smokePuff(c,c.hx+Math.cos(a)*18,c.hy+Math.sin(a)*6,{vx:Math.cos(a)*18,vy:Math.sin(a)*6-6,ax:0,gr:6,col:'140,130,150',life:0.9,max:1.2});emberP(c,c.hx+(Math.random()-.5)*20,c.hy);}}
    once(3.9,'out',()=>{sfx('roar');S.shake=0.7;for(let i=0;i<6;i++)burst(bx+(Math.random()-.5)*26,by+(Math.random()-.5)*8,['#5a4a3a','#8a7a6a','#3a2c28'][i%3],12,'#c2b8a8');});
    if(t>=4.6){b.emerge=1;if(t<6.0){b.state='wind';b.windT=0.8;b.t=Math.max(0.05,0.8-((t-4.6)%0.8));}else{b.state='walk';}}
    once(4.7,'ban',()=>{c.banner={title:'Panzerkäfer',sub:'Herr der Ruine',t:0,dur:2.6};setMusic('boss');S.shake=0.4;sfx('roar');});},
  end(c){const b=c.b;if(b){b.emerge=null;b.state='walk';b.t=1;}if(c.hx!=null)S.flags.bossHole=[c.hx,c.hy];if(c.door)setDoor(S.map,c.door,'Z');S.map.shut=true;c.crack=0;setMusic('boss');S.p.walk=0;}};

/* Sonnenaufgang nach dem Sieg */
CUTS.dawn={dur:10.4,
  start(c){const P=S.p;P.dir='down';setMusic(null);c.blend=0;[c.dx,c.dy]=findTile('D');c.p0=P.y;},
  up(c,dt,once){const P=S.p,t=c.t;
    if(t>0.2&&t<1.5){P.y=c.p0+30*ease((t-0.2)/1.3);P.walk+=dt;}else P.walk=0;
    once(1.7,'turn',()=>{P.dir='up';sfx('rumble');S.shake=0.35;});
    if(t>1.8&&t<5.2){c.spawnT-=dt;const k=(t-1.8)/3.4;if(c.spawnT<=0){c.spawnT=0.05+k*0.2;smokePuff(c,c.dx,c.dy+4,{vy:10+Math.random()*14,vx:(Math.random()-.5)*36,ax:0,gr:9+Math.random()*4,col:k<.5?'60,46,70':'140,130,150',life:1.6+Math.random()*0.8,max:2.4});}}
    if(t>3.0&&t<6.6){c.blend=ease((t-3.0)/3.4);c.sweep=(t-3.0)/3.6;}else if(t>=6.6){c.blend=1;c.sweep=null;}
    once(3.1,'chime',()=>sfx('secret'));
    if(t>4.5&&Math.random()<dt*8)c.fx.push({k:'mote',x:Math.random()*256,y:40+Math.random()*150,vx:(Math.random()-.5)*4,vy:-4-Math.random()*6,r:0,life:2+Math.random()*2,max:4});
    once(6.6,'fan',()=>{S.flags.dawn=1;c.blend=null;sfx('fanfare');c.banner={title:'Sonnenaufgang',sub:'Der Rauch über Ashfold ist verflogen',t:0,dur:3};});
    once(7.0,'down',()=>{P.dir='down';});once(7.6,'mus',()=>setMusic('over'));},
  end(c){S.flags.dawn=1;S.p.dir='down';S.p.walk=0;setMusic('over');showMsg('Aldric wartet im Dorf auf dich.');}};

/* Finale und Abspann */
const CREDITS=()=>{const P=S.p,tt=Math.floor(S.time);return [
  ['Ashfold',12,'#ffcd75'],['Das Erbe der Aschewanderer',6,'#ffe9c0'],0,0,
  ['Idee und Spieldesign',4.5,'#b8c8e8'],['Kowalski',7,'#fff6e0'],0,
  ['Programmierung und Pixelart',4.5,'#b8c8e8'],['Kowalski und Claude',7,'#fff6e0'],0,
  ['Musik und Klang',4.5,'#b8c8e8'],['Ein selbstgebauter Chiptune-Synth',6,'#fff6e0'],0,
  ['Mit',4.5,'#b8c8e8'],['dem Aschewanderer',6,'#fff6e0'],['Aldric, dem letzten Aschewanderer',6,'#fff6e0'],['Oswin, dem Händler',6,'#fff6e0'],['Gisela, der Pflanze',6,'#fff6e0'],['und dem Panzerkäfer',6,'#fff6e0'],0,
  ['Deine Reise',4.5,'#b8c8e8'],['Zeit '+Math.floor(tt/60)+':'+String(tt%60).padStart(2,'0'),6,'#fff6e0'],['Rubine '+P.rupees+'  ·  Herzen '+(P.max/2),6,'#fff6e0'],0,0,
  ['Danke fürs Spielen!',8,'#ffcd75']];};
const CRED_SPEED=14;
const CREDLH=l=>l[1]>=10?24:l[1]>=7?15:13;
function credH(list){let h=0;for(const l of list)h+=l?CREDLH(l):8;return h;}
CUTS.finale={dur:c=>c.pano?c.pt0+(H+credH(c.cred)+10)/CRED_SPEED+1.5:99,
  start(c){const P=S.p;c.npc=S.ents.find(e=>e.type==='npc');if(c.npc)P.dir=c.npc.x<P.x-6?'left':c.npc.x>P.x+6?'right':c.npc.y<P.y?'up':'down';setMusic(null);c.cred=CREDITS();},
  up(c,dt,once){const t=c.t,n=c.npc;
    once(0.15,'fan',()=>sfx('fanfare'));
    if(n&&t<2.6){n.hop=Math.abs(Math.sin(t*9))*4;}else if(n)n.hop=0;
    for(const [tt,k] of [[0.5,'s1'],[1.1,'s2'],[1.7,'s3']])once(tt,k,()=>{if(n)burst(n.x+8,n.y+2,'#ffcd75',12,'#fff6d0');burst(S.p.x+8,S.p.y+2,'#ffcd75',8,'#f4f4f4');sfx('rupee');});
    if(!c.pano){c.black=Math.min(1,Math.max(0,(t-2.9)/0.5));if(t>=3.4){c.pano=true;c.noBars=true;c.pt0=t;setMusic('fin');}}
    else c.black=Math.max(0,1-(t-c.pt0)/1.2);},
  end(c){G.mode='end';S.flags.won=1;saveGame();setMusic('fin');if(c.npc)c.npc.hop=0;}};

/* Zeichnen */
const HOLE_CR=(()=>{const r=rng(1234);const L=[];for(let i=0;i<11;i++){const a=i/11*Math.PI*2+r()*0.4;const pts=[[0,0]];let x=0,y=0,ang=a;const len=13+r()*12;for(let k=1;k<=5;k++){ang+=(r()-.5)*0.6;x+=Math.cos(ang)*len/5;y+=Math.sin(ang)*len/5*0.5;pts.push([x,y]);}
  const br=r()<.6?{at:2+Math.floor(r()*2),a:ang+(r()<.5?0.8:-0.8),l:4+r()*5}:null;L.push({pts,br,len});}return L;})();
const HOLE_CH=(()=>{const r=rng(77);const L=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2+(r()-.5)*0.25;L.push({a,w:2+r()*2.5,h:1.5+r()*1.5,tilt:(r()-.5)*0.6,c:r()});}return L;})();
function drawBossHole(hx,hy,crack,open,t){const cx=hx,cy=hy+HUDH;const R2=v=>Math.round(v*2)/2;
  // Glut-Schein
  const pul=0.75+0.25*Math.sin(t*4)+0.1*Math.sin(t*11);
  g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(cx,cy,0,cx,cy,30+open*8);gl.addColorStop(0,`rgba(255,90,30,${(0.25*crack+0.3*open)*pul})`);gl.addColorStop(1,'rgba(255,50,20,0)');g.fillStyle=gl;g.fillRect(cx-40,cy-24,80,48);g.restore();
  // Risse
  for(const cr of HOLE_CR){const n=cr.pts.length-1;const vis=Math.min(n,crack*n*1.15);
    for(let k=0;k<Math.ceil(vis);k++){const [x0,y0]=cr.pts[k],[x1,y1]=cr.pts[k+1];const f=Math.min(1,vis-k);const steps=Math.max(2,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));
      for(let s2=0;s2<=steps*f;s2++){const u=s2/steps;const px=cx+x0+(x1-x0)*u,py=cy+y0+(y1-y0)*u;const w=k<2?1:0.5;g.fillStyle='#0c0608';g.fillRect(R2(px)-w/2,R2(py),w,0.5);
        if(k<3&&(s2%2===0)){g.fillStyle=`rgba(255,${110+Math.round(pul*60)},40,${0.7*(1-k/3)*pul})`;g.fillRect(R2(px),R2(py),0.5,0.5);}}}
    if(cr.br&&vis>cr.br.at+0.5){const [bx0,by0]=cr.pts[cr.br.at];for(let u=0;u<cr.br.l*Math.min(1,vis-cr.br.at-0.5);u+=0.5){g.fillStyle='#120a0c';g.fillRect(R2(cx+bx0+Math.cos(cr.br.a)*u),R2(cy+by0+Math.sin(cr.br.a)*u*0.5),0.5,0.5);}}}
  if(open<=0){for(const ch of HOLE_CH){if(crack<0.3)break;const jx=Math.sin(t*30+ch.a*5)*0.5*crack;const ex=cx+Math.cos(ch.a)*10+jx,ey=cy+Math.sin(ch.a)*4;g.fillStyle='rgba(20,12,14,.5)';g.fillRect(R2(ex),R2(ey),1,0.5);}return;}
  const rx=17*open,ry=6.2*open;
  // Krater-Innenraum
  for(let yy=-ry;yy<=ry;yy+=0.5){const w=rx*Math.sqrt(Math.max(0,1-(yy/ry)**2));if(w<0.3)continue;const depth=(yy+ry)/(2*ry);
    let col;if(depth<0.38){const k=depth/0.38;col=k<0.25?'#5a3a2a':k<0.6?'#3e2618':'#2a1810';}else col=depth<0.6?'#160c0c':'#0a0506';
    g.fillStyle=col;g.fillRect(R2(cx-w),R2(cy+yy),R2(w*2),0.5);}
  for(let k=0;k<3;k++){const yy=-ry+ry*0.2+k*ry*0.18;const w=rx*Math.sqrt(Math.max(0,1-(yy/ry)**2))*0.9;g.fillStyle='rgba(20,10,8,.5)';g.fillRect(R2(cx-w),R2(cy+yy),R2(w*2),0.5);}
  // Glut aus der Tiefe
  g.save();g.globalCompositeOperation='lighter';const dg=g.createRadialGradient(cx,cy+ry*0.35,0,cx,cy+ry*0.35,rx*0.8);dg.addColorStop(0,`rgba(255,120,40,${0.55*pul*open})`);dg.addColorStop(0.5,`rgba(220,50,20,${0.3*pul*open})`);dg.addColorStop(1,'rgba(200,30,10,0)');g.fillStyle=dg;
  g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);g.fill();g.restore();
  for(let i=0;i<5;i++){const ph=(t*0.7+i*0.37)%1;const ex=cx+Math.sin(i*2.3+t)*rx*0.5,ey=cy+ry*0.4-ph*ry*1.6;g.fillStyle=ph<0.5?'#ffcd75':'#ef7d57';g.globalAlpha=1-ph;g.fillRect(R2(ex),R2(ey),0.5,0.5);g.globalAlpha=1;}
  // Rand aus hochgedrückten Bodenplatten
  const chs=HOLE_CH.slice().sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
  for(const ch of chs){const ex=cx+Math.cos(ch.a)*(rx+1.2),ey=cy+Math.sin(ch.a)*(ry+0.9);const front=Math.sin(ch.a)>0;const w=ch.w*open,h=ch.h*open;if(w<0.5)continue;
    const x0=R2(ex-w/2),y0=R2(ey-h-(front?0:0.5));g.fillStyle='#120c0a';g.fillRect(x0-0.5,y0-0.5,R2(w)+1,R2(h)+1.5);
    g.fillStyle=ch.c<0.5?'#5c4a3c':'#4a3b30';g.fillRect(x0,y0,R2(w),R2(h));g.fillStyle=ch.c<0.5?'#7a6450':'#6a5442';g.fillRect(x0,y0,R2(w),0.5);
    if(front){g.fillStyle='#2a1e18';g.fillRect(x0,y0+R2(h)-0.5,R2(w),0.5);}else{g.fillStyle=`rgba(255,120,50,${0.35*pul})`;g.fillRect(x0,y0+R2(h)-0.5,R2(w),0.5);}}}
function drawCutGround(){const c=S.cut;if(!c.crack||!c.b)return;drawBossHole(c.hx,c.hy,c.crack,c.b.emerge>0?Math.min(1,c.b.emerge*1.6):0,animT);}
function drawCutWorld(){const c=S.cut;
  for(const p of c.fx){const a=Math.max(0,p.life/p.max);
    if(p.k==='smoke'){smokePuffDraw(p.x,p.y+HUDH,p.r,0.75*Math.min(1,a*1.5),p.col==='52,40,62'||p.col==='60,46,70'||p.col==='64,48,74'?'ruin':'pale',p.max);}
    else if(p.k==='ember'){const fl=0.5+0.5*Math.sin(animT*12+p.p);g.fillStyle=`rgba(255,${140+Math.round(fl*90)},60,${a})`;g.fillRect(Math.round(p.x*2)/2,Math.round((p.y+HUDH)*2)/2,1,1);}
    else if(p.k==='mote'){g.fillStyle=`rgba(255,240,190,${Math.min(1,a)*0.85})`;g.fillRect(Math.round(p.x*2)/2,Math.round((p.y+HUDH)*2)/2,0.5,0.5);}}
  if(c.sweep!=null&&c.sweep>0&&c.sweep<1){const x=-120+(PW+240)*c.sweep;g.save();g.beginPath();g.rect(0,HUDH,PW,PH);g.clip();g.globalCompositeOperation='lighter';g.transform(1,0,-0.55,1,0,0);
    const gr=g.createLinearGradient(x+HUDH*0.55-70,0,x+HUDH*0.55+70,0);gr.addColorStop(0,'rgba(255,210,140,0)');gr.addColorStop(0.5,'rgba(255,220,150,.42)');gr.addColorStop(1,'rgba(255,210,140,0)');g.fillStyle=gr;g.fillRect(x-100,HUDH,400,PH);g.restore();}
  if(c.bang){const age=c.t-c.bang.t0;if(age<1.3){const s=Math.min(1,age*8),x=Math.round(c.bang.x),y=Math.round(c.bang.y+HUDH-Math.min(3,age*25));
    g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#1a1c2c';g.fillRect(-3.5,-11,7,12);g.fillStyle='#f4f4f4';g.fillRect(-2.5,-10,5,10);g.fillStyle='#c8453a';g.fillRect(-1,-9,2,5.5);g.fillRect(-1,-2.5,2,1.5);g.restore();}}}
function drawCutUI(){const c=S.cut;const L=-PX0;const bh=Math.round(20*c.bars*2)/2;
  if(HUDH>0&&!c.pano){g.fillStyle='#000';g.fillRect(L,0,W,HUDH);}
  if(bh>0){g.fillStyle='#000';g.fillRect(L,HUDH,W,bh);g.fillRect(L,HUDH+PH-bh,W,bh);}
  if(c.banner&&!c.banner.title&&c.black<0.05)untertitel(c.banner,bh);
  const b=c.banner&&c.banner.title?c.banner:null;if(b&&c.black<0.05){const a=Math.max(0,Math.min(1,b.t*3,(b.dur-b.t)*2.5));if(a>0){const y=HUDH+Math.round(PH*0.6),sl=Math.pow(1-Math.min(1,b.t*2.2),3)*70;
    g.save();g.globalAlpha=a;const gr=g.createLinearGradient(L,0,L+W,0);gr.addColorStop(0,'rgba(12,6,16,0)');gr.addColorStop(0.25,'rgba(12,6,16,.78)');gr.addColorStop(0.75,'rgba(12,6,16,.78)');gr.addColorStop(1,'rgba(12,6,16,0)');g.fillStyle=gr;g.fillRect(L,y-17,W,36);
    g.fillStyle='#ffcd75';g.fillRect(128-95+sl,y-15,190,0.5);g.fillRect(128-95-sl,y+16.5,190,0.5);g.fillStyle='#c8453a';g.fillRect(128-60+sl*1.5,y-13.5,120,0.5);g.fillRect(128-60-sl*1.5,y+15,120,0.5);g.restore();
    text(b.title,128+sl*0.6,y-13,{size:12,align:'center',c:`rgba(255,205,117,${a})`});text(b.sub,128-sl*0.6,y+5,{size:6,align:'center',c:`rgba(244,230,210,${a})`});}}
  if(c.black>0){g.fillStyle=`rgba(0,0,0,${Math.min(1,c.black)})`;g.fillRect(L,0,W,H);tlCover(L,0,W,H,c.black);}
  if(c.bars>0.9&&!c.skipped&&c.t>0.8&&c.black<0.05&&!S.dialog&&!(c.id==='siegel'&&!c.weiter))text(isTouch?'Tippen: überspringen':'Klick oder J: überspringen',250,HUDH+PH-12,{size:4.5,align:'right',c:'rgba(200,190,210,.55)'});}
let TMPC=null;
function drawBlend(){const c=S.cut,k=c.blend,was=S.flags.dawn;
  S.flags.dawn=0;drawPlay();if(!TMPC)TMPC=document.createElement('canvas');if(TMPC.width!==buf.width||TMPC.height!==buf.height){TMPC.width=buf.width;TMPC.height=buf.height;}
  const tc=TMPC.getContext('2d');tc.clearRect(0,0,TMPC.width,TMPC.height);tc.drawImage(buf,0,0);
  TXT.length=0;g.setTransform(2,0,0,2,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.translate(PX0,0);drawPanels();
  S.flags.dawn=1;drawPlay();S.flags.dawn=was;
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-k;_gdi(TMPC,0,0);g.restore();}
function drawPano(){const c=S.cut;drawScene(true);
  const roll=(c.t-c.pt0)*CRED_SPEED;let y=H+8-roll;const fadeA=yy=>Math.max(0,Math.min(1,(yy-10)/24,(H-14-yy)/24));
  const L=-PX0;const sh=g.createLinearGradient(128-110,0,128+110,0);sh.addColorStop(0,'rgba(20,16,40,0)');sh.addColorStop(0.3,'rgba(20,16,40,.38)');sh.addColorStop(0.7,'rgba(20,16,40,.38)');sh.addColorStop(1,'rgba(20,16,40,0)');g.fillStyle=sh;g.fillRect(128-110,0,220,H);
  for(const l of c.cred){if(!l){y+=8;continue;}const a=fadeA(y)*(1-c.black);if(a>0){const col=l[2];const r=parseInt(col.slice(1,3),16),gg=parseInt(col.slice(3,5),16),bb=parseInt(col.slice(5,7),16);text(l[0],128,y,{size:l[1],align:'center',c:`rgba(${r},${gg},${bb},${a})`});}y+=CREDLH(l);}
  if(c.black>0){g.fillStyle=`rgba(0,0,0,${c.black})`;g.fillRect(L,0,W,H);}}

/* Gesprochene Zeilen ohne Titel stehen unten als Untertitel statt mitten im Bild (Edo 00:31) */
function untertitel(b,bh){const a=Math.max(0,Math.min(1,b.t*3,(b.dur-b.t)*2.5));if(a<=0)return;const y=HUDH+PH-Math.max(bh,6)-17;g.save();g.globalAlpha=a;const gr=g.createLinearGradient(0,y-3,0,y+15);gr.addColorStop(0,'rgba(8,4,12,0)');gr.addColorStop(0.35,'rgba(8,4,12,.72)');gr.addColorStop(1,'rgba(8,4,12,.72)');g.fillStyle=gr;g.fillRect(-PX0,y-3,W,18);text(b.sub,128,y+2,{size:6,k:0.95,align:'center',c:'#f4e6c4',maxw:244});g.restore();}
