/* ---------------- Runde 4g–m: weitere Szenen ---------------- */
/* R4g Auftritt der Fürsten: Tür schlägt zu, der Fürst zeigt sich mit eigener Geste, dann der Name */
const FUERST_FX={
 nerida:{c:['#5ab4ff','#bfe8ff','#2a6ac0'],s1:'splash',s2:'geyser',up:-60,txt:'Das Wasser hebt sich ...'},
 borvak:{c:['#8a7a6a','#c8a070','#ffb050'],s1:'rumble',s2:'crash',up:-30,txt:'Der Boden bebt ...'},
 ignar:{c:['#ff7a2a','#ffd060','#c8302e'],s1:'flame',s2:'erupt',up:-70,txt:'Das Schmiedefeuer flammt auf ...'},
 ysolde:{c:['#c8f0ff','#ffffff','#7ab4e8'],s1:'frost',s2:'iceburst',up:-25,txt:'Die Luft gefriert ...'},
 seraphon:{c:['#ffe07a','#fff6c8','#c8a0ff'],s1:'cast',s2:'solve',up:-45,txt:'Die Sterne ordnen sich ...'},
 malgrim:{c:['#3a2030','#c8302e','#ff7a3a'],s1:'shade',s2:'roar',up:-40,txt:'Die Asche erhebt sich ...'}};
function fuerstCut(){const m=S.map,d=m.def,F=S.flags;if(S.area!=='dun'||typeof d.boss!=='string'||F['clear:'+m.key]||F['bi:'+m.key]||S.cut)return;const b=S.ents.find(e=>e.type===d.boss);if(!b||!FUERST_FX[d.boss])return;F['bi:'+m.key]=1;startCut('fuerst',{b,kind:d.boss});}
CUTS.fuerst={dur:6.8,
  start(c){const P=S.p,d=S.map.def.doors||{};c.fxd=FUERST_FX[c.kind];c.door=Object.keys(d).find(k=>d[k]==='shutter');c.px=P.x;c.py=P.y;c.v=DV[P.dir]||[0,-1];c.bx=c.b.x+16;c.by=c.b.y+26;c.b.spawnT=0.34;c.b.inv=0;setMusic(null);c.lowBars=false;},
  up(c,dt,once){const P=S.p,t=c.t,b=c.b,X=c.fxd,col=()=>X.c[Math.floor(Math.random()*3)];
    if(t<0.8){P.x=c.px+c.v[0]*14*ease(t/0.8);P.y=c.py+c.v[1]*14*ease(t/0.8);P.walk+=dt;}else P.walk=0;
    once(0.9,'slam',()=>{if(c.door){setDoor(S.map,c.door,'Z');const [x,y]=c.door==='s'?[128,176]:c.door==='n'?[128,8]:c.door==='w'?[8,96]:[248,96];burst(x,y,'#94b0c2',14,'#57506e');}sfx('shutter');sfx('thud');S.shake=0.3;});
    once(1.3,'bang',()=>{c.bang={x:P.x+8,y:P.y-4,t0:c.t};});
    if(t<1.6){b.spawnT=0.34;}
    else if(t<3.8){const k=(t-1.6)/2.2;b.spawnT=0.34*(1-ease(k));S.shake=Math.max(S.shake,0.05+0.1*k);c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.04;const a=Math.random()*6.283,r=10+Math.random()*22;
        S.parts.push({x:c.bx+Math.cos(a)*r,y:c.by+Math.sin(a)*r*0.4,vx:Math.cos(a)*-8,vy:X.up*(0.5+Math.random()),life:0.5+Math.random()*0.5,c:col(),s:1+Math.random()*1.5});
        if(c.kind==='malgrim'||c.kind==='borvak')smokePuff(c,c.bx+(Math.random()-.5)*26,c.by,{col:c.kind==='malgrim'?'60,30,40':'120,110,100',life:1,max:1.4});if(c.kind==='ignar'||c.kind==='malgrim')emberP(c,c.bx+(Math.random()-.5)*24,c.by);}
      c.ring=k;}
    else{b.spawnT=0;c.ring=null;}
    once(1.6,'s1',()=>{sfx(X.s1);c.banner={title:'',sub:X.txt,t:0,dur:2};});once(2.7,'s1b',()=>sfx(X.s1));
    once(3.8,'out',()=>{sfx(X.s2);sfx('roar');S.shake=0.7;c.flashT=c.t;for(let i=0;i<8;i++)burst(c.bx+(Math.random()-.5)*30,c.by-8+(Math.random()-.5)*20,X.c[i%3],12,'#ffffff');});
    once(4.4,'ban',()=>{const n=(S.map.def.bossName||'').split(',');c.banner={title:(n[0]||'').trim(),sub:(n[1]||'').trim().replace(/^./,x=>x.toUpperCase()),t:0,dur:2.3};setMusic(bossSong(S.map.def));S.shake=0.35;});},
  end(c){const b=c.b;if(b)b.spawnT=0;if(c.door)setDoor(S.map,c.door,'Z');S.map.shut=true;setMusic(bossSong(S.map.def));S.p.walk=0;}};
{const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(!c||c.id!=='fuerst')return;const X=c.fxd,cx=c.bx,cy=c.by+HUDH;
  if(c.ring!=null){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const q=(c.ring*2+k/3)%1,r=6+q*30;g.strokeStyle=X.c[k]+Math.round((1-q)*200).toString(16).padStart(2,'0');g.lineWidth=1.2;g.beginPath();g.ellipse(cx,cy+3,r,r*0.42,0,0,7);g.stroke();}
    const h=40*c.ring,gr=g.createLinearGradient(0,cy-h,0,cy+4);gr.addColorStop(0,X.c[0]+'00');gr.addColorStop(1,X.c[0]+'88');g.fillStyle=gr;g.fillRect(cx-9,cy-h,18,h+4);g.restore();}
  if(c.flashT!=null){const q=(c.t-c.flashT)/0.45;if(q<1){g.fillStyle='rgba(255,255,255,'+(0.75*(1-q)).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}}};}
{const _de=drawEnt;drawEnt=function(e,ox,oy){const c=S.cut;if(c&&c.id==='fuerst'&&e===c.b&&c.t<3.8){const a=c.t<1.6?0:Math.min(1,(c.t-1.6)/2.2);if(a<=0)return;g.save();g.globalAlpha=a*a;_de(e,ox,oy);g.restore();return;}_de(e,ox,oy);};}
/* R4h + R4i Nach dem Sieg: Erinnerung des Fürsten (Sepiabild, wer er war), dann heilt das Siegel und leuchtet auf */
const ERINNERUNG={
 nerida:['Nerida war Müllerin am grossen Rad.','Als die Asche kam, hielt sie das Wasser zurück, bis es sie behielt.'],
 borvak:['Borvak grub die Stollen, die das Tal reich machten.','Er grub weiter, als längst niemand mehr oben auf ihn wartete.'],
 ignar:['Ignar schmiedete einst die Morgenklinge.','Malgrim liess ihm das Schmiedefeuer und nahm ihm alles andere.'],
 ysolde:['Ysolde schwor, den Pass zu halten.','Sie hielt ihn. Dreihundert Winter lang.'],
 seraphon:['Seraphon las in den Sternen, was kommen würde.','Er sah auch dich. Und er hat gewartet.']};
const SIEGEL_NR=['erste','zweite','dritte','vierte','fünfte','sechste','siebte'];
function fuerstBild(k){try{return {nerida:NERIDA[0],borvak:BORVAK[0],ignar:IGNAR[0],ysolde:YSOLDE[0],seraphon:SERAPHON}[k];}catch(e){return null;}}
CUTS.siegel={dur:11.2,
  start(c){c.kind=S.map.def.boss;c.n=Math.min(6,Math.floor(S.map.cx/10));c.low=S.map.key==='10,1';c.sx=128;c.sy=c.low?160:96;c.R=c.low?13:26;setMusic(null);S.p.walk=0;},
  up(c,dt,once){const t=c.t;once(0.5,'m0',()=>sfx('rune'));once(4.3,'m1',()=>sfx('chime'));
    once(6.0,'h0',()=>{sfx('runegate');});if(t>6&&t<8.6){S.shake=Math.max(S.shake,0.05);if(Math.random()<dt*40)S.parts.push({x:c.sx+(Math.random()-.5)*c.R*2,y:c.sy+(Math.random()-.5)*c.R,vx:0,vy:-30-Math.random()*30,life:0.8,c:SEAL_COL[c.n],s:1+Math.random()});}
    once(8.6,'h1',()=>{sfx('solve');S.shake=0.4;c.flashT=c.t;for(let i=0;i<10;i++)burst(c.sx+(Math.random()-.5)*c.R*2,c.sy+(Math.random()-.5)*c.R,SEAL_COL[c.n],12,'#ffffff');c.banner={title:'Das '+SIEGEL_NR[c.n]+' Siegel',sub:'leuchtet wieder',t:0,dur:2.3};});},
  end(c){S.p.walk=0;}};
function siegelCheck(dt){const m=S.map,d=m.def,F=S.flags;if(S.area!=='dun'||typeof d.boss!=='string'||!ERINNERUNG[d.boss]||!F['clear:'+m.key]||F['sc:'+m.key])return;if(S.cut||S.dialog||S.hold||S.fade||S.trans||S.p.hp<=0){m._scT=0;return;}if(S.ents.some(e=>e.type===d.boss&&!e.dead))return;m._scT=(m._scT||0)+dt;if(m._scT>0.9){F['sc:'+m.key]=1;startCut('siegel');}}
{const _u=r4Update;r4Update=function(dt){_u(dt);siegelCheck(dt);};
 const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(!c||c.id!=='siegel')return;const t=c.t,col=SEAL_COL[c.n],cx=c.sx,cy=c.sy+HUDH,R=c.R;
  if(t<8.6){const k=t<6?0:Math.min(1,(t-6)/2.6),im=sealImg(c.n,R,false),w=LW(im),h=LH(im);g.save();g.globalAlpha=1-k*k;g.drawImage(im,Math.round(cx-w/2),Math.round(cy-h/2));g.restore();
    if(k>0){g.save();g.globalCompositeOperation='lighter';const hh=150*k,gr=g.createLinearGradient(0,cy-hh,0,cy);gr.addColorStop(0,col+'00');gr.addColorStop(1,col+'aa');for(const [wq,al] of [[0.9,0.25],[0.6,0.3],[0.34,0.4],[0.14,0.6]]){const g2=g.createLinearGradient(0,cy-hh,0,cy);g2.addColorStop(0,col+'00');g2.addColorStop(1,col+Math.round(255*al*k).toString(16).padStart(2,'0'));g.fillStyle=g2;g.fillRect(cx-R*wq,cy-hh,R*wq*2,hh);}for(let q=0;q<3;q++){const u=(t*0.9+q/3)%1,r=R*(0.4+u*1.6);g.strokeStyle=col+Math.round((1-u)*220*k).toString(16).padStart(2,'0');g.lineWidth=1.2;g.beginPath();g.ellipse(cx,cy,r,r*0.62,0,0,7);g.stroke();}g.restore();}}
  else{g.save();g.globalCompositeOperation='lighter';const q=Math.max(0,1-(t-8.6)/2.4),gr=g.createLinearGradient(0,HUDH,0,cy);gr.addColorStop(0,col+'00');gr.addColorStop(1,col+Math.round(170*q).toString(16).padStart(2,'0'));g.fillStyle=gr;g.fillRect(cx-R*0.8,HUDH,R*1.6,cy-HUDH);g.restore();}
  const a=t<0.6?t/0.6:t<5.2?1:t<6?1-(t-5.2)/0.8:0;if(a>0){g.fillStyle='rgba(8,6,12,'+(0.78*a).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);const bx=128-52,by=HUDH+30,bw=104,bh=66;g.save();g.globalAlpha=a;g.fillStyle='#1a120a';g.fillRect(bx-2,by-2,bw+4,bh+4);g.fillStyle='#b8862c';g.fillRect(bx-1,by-1,bw+2,bh+2);const gr=g.createLinearGradient(0,by,0,by+bh);gr.addColorStop(0,'#c8a878');gr.addColorStop(1,'#7a5a3a');g.fillStyle=gr;g.fillRect(bx,by,bw,bh);g.fillStyle='rgba(60,36,16,.35)';g.fillRect(bx,by+bh-12,bw,12);
    const sp=fuerstBild(c.kind);if(sp){const s=Math.min(58/LH(sp),90/LW(sp)),w=LW(sp)*s,h=LH(sp)*s;try{g.filter='sepia(1) saturate(0.7) contrast(0.95) brightness(1.05)';}catch(e){}g.drawImage(sp,Math.round(128-w/2),Math.round(by+bh-5-h),w,h);try{g.filter='none';}catch(e){}}
    g.fillStyle='rgba(40,24,10,.25)';for(let k=0;k<6;k++)g.fillRect(bx+((k*37+Math.floor(t*8)*13)%bw),by,0.5,bh);const vg=g.createRadialGradient(128,by+bh/2,20,128,by+bh/2,70);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(30,16,6,.6)');g.fillStyle=vg;g.fillRect(bx,by,bw,bh);g.restore();
    const L=ERINNERUNG[c.kind],al=(t0)=>Math.max(0,Math.min(1,(t-t0)/0.6))*a;if(t>0.8)text(L[0],128,by+bh+8,{size:5.5,k:0.85,align:'center',c:'rgba(240,224,190,'+al(0.8).toFixed(2)+')',maxw:236});if(t>2.4)text(L[1],128,by+bh+19,{size:5.5,k:0.85,align:'center',c:'rgba(240,224,190,'+al(2.4).toFixed(2)+')',maxw:236});if(t>4.2)text('«Danke, Aschewanderer.»',128,by+bh+33,{size:6,k:0.9,align:'center',c:'rgba(255,214,130,'+al(4.2).toFixed(2)+')'});}
  if(c.flashT!=null){const q=(t-c.flashT)/0.5;if(q<1){g.fillStyle='rgba(255,255,255,'+(0.8*(1-q)).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}}};}
/* R4j Dungeontor öffnet sich beim ersten Betreten */
const TOR_NAME=['Die Ruine','Die Versunkene Mühle','Die Glühwurmhöhlen','Die Schlackeschmiede','Der Frostbau','Die Sternwarte','Der Aschethron'];
CUTS.tor={dur:4.6,
  start(c){const m=S.map;c.g=m.def.gate||0;c.dx=120;c.dy=40;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='D'){c.dx=x*16+8;c.dy=y*16+8;}const P=S.p;P.x=c.dx-8;c.py=c.dy+2;P.y=c.py;P.dir='up';P.walk=0;},
  up(c,dt,once){const P=S.p,t=c.t,col=SEAL_COL[c.g]||'#ffcd75';if(t<0.7){P.y=c.py+12*ease(t/0.7);P.walk+=dt;}else P.walk=0;P.dir='up';
    once(0.5,'r1',()=>{sfx('rumble');});if(t>0.5&&t<3.4){const k=(t-0.5)/2.9;S.shake=Math.max(S.shake,0.05+0.16*k);c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.05;S.parts.push({x:c.dx+(Math.random()-.5)*44,y:c.dy-22+Math.random()*8,vx:(Math.random()-.5)*10,vy:20+Math.random()*30,life:0.6,c:Math.random()<0.5?'#8a7a6a':'#c8b8a0',s:1+Math.random()});if(Math.random()<k)S.parts.push({x:c.dx+(Math.random()-.5)*10,y:c.dy+4,vx:(Math.random()-.5)*30,vy:-30-Math.random()*30,life:0.7,c:col,s:1});}}
    once(1.2,'ban',()=>{c.banner={title:TOR_NAME[c.g]||'',sub:'Das Tor öffnet sich',t:0,dur:2.6};sfx('runegate');});once(2.4,'r2',()=>sfx('rumble'));
    once(3.4,'auf',()=>{sfx('door');sfx('solve');S.shake=0.5;c.flashT=c.t;for(let i=0;i<6;i++)burst(c.dx+(Math.random()-.5)*20,c.dy+(Math.random()-.5)*10,col,12,'#ffffff');});},
  end(c){S.flags['tor:'+c.g]=1;S.p.walk=0;S.p.x=c.dx-8;S.p.y=c.dy-8;enterDungeon();}};
{const _ed=enterDungeon;enterDungeon=function(){const d=S.map.def.dun,g0=S.map.def.gate||0;if(S.area==='over'&&!S.cut&&!S.flags['tor:'+g0]&&!(d&&d.need&&!S.flags[d.need])){const seen=d?(S.flags[d.flag||('seen:'+d.cx+','+d.cy)]):S.flags.seenDun;if(seen){S.flags['tor:'+g0]=1;}else{startCut('tor');return;}}_ed();};
 const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(!c||c.id!=='tor')return;const t=c.t,col=SEAL_COL[c.g]||'#ffcd75',cx=c.dx,cy=c.dy+HUDH,k=Math.max(0,Math.min(1,(t-0.5)/2.9));g.save();g.globalCompositeOperation='lighter';
  const gr=g.createRadialGradient(cx,cy,1,cx,cy,14+40*k);gr.addColorStop(0,col+Math.round(200*k).toString(16).padStart(2,'0'));gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(cx-60,cy-60,120,120);
  if(t>3.4){const q=Math.min(1,(t-3.4)/0.6);for(let n=-3;n<=3;n++){const a=Math.PI/2+n*0.24,L=90*q;g.fillStyle=col+'55';g.beginPath();g.moveTo(cx-2,cy);g.lineTo(cx+Math.cos(a-0.07)*L,cy+Math.sin(a-0.07)*L);g.lineTo(cx+Math.cos(a+0.07)*L,cy+Math.sin(a+0.07)*L);g.lineTo(cx+2,cy);g.fill();}g.fillStyle='rgba(255,255,255,'+(0.8*q).toFixed(2)+')';g.fillRect(cx-5,cy-9,10,16);}
  g.restore();if(c.flashT!=null){const q=(t-c.flashT)/0.4;if(q<1){g.fillStyle='rgba(255,255,255,'+(0.6*(1-q)).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}}};}
/* R4z Beim Überreichen das richtige Schwert zeigen (Edo 23:08) */
ITEMSPR.sword2=SWICON[2];ITEMSPR.sword3=SWICON[3];
{const _gi=giveItem;giveItem=function(item,text,onDone){if(item==='sword'){const lv=S.p.swordLv||1;if(lv>=3)item='sword3';else if(lv===2)item='sword2';}const r=_gi(item,text,onDone);if(item==='sword2'||item==='sword3')sfx('fanfare');return r;};}
/* R4k Die Morgenklinge wird geschmiedet: eine Nacht am Amboss, am Morgen die Klinge im ersten Licht */
CUTS.schmieden={dur:10.4,
  start(c){const e=c.e;c.ax=e.x+8+10;c.ay=e.y+10;const P=S.p;P.walk=0;c.hit=0;setMusic(null);},
  up(c,dt,once){const t=c.t,P=S.p;P.walk=0;
    if(t>1&&t<6.6){const n=Math.floor((t-1)/0.62);if(n>=c.hit){c.hit=n+1;sfx('clank');sfx('hitarmor');S.shake=Math.max(S.shake,0.12);c.spark=t;for(let i=0;i<10;i++)S.parts.push({x:c.ax,y:c.ay,vx:(Math.random()-.5)*90,vy:-30-Math.random()*70,life:0.35+Math.random()*0.3,c:Math.random()<0.5?'#ffd060':'#ff8a30',s:1});c.e.hop=3;}}
    if(c.e.hop>0)c.e.hop=Math.max(0,c.e.hop-dt*14);
    once(0.6,'b1',()=>{c.banner={title:'',sub:'Die ganze Nacht singt der Hammer ...',t:0,dur:3};});once(4.2,'b2',()=>{c.banner={title:'',sub:'Drei Bruchstücke. Ein Feuer. Eine Klinge.',t:0,dur:2.6};});
    once(7.0,'auf',()=>{sfx('sparkle');sfx('rune');});once(8.4,'fl',()=>{sfx('solve');c.flashT=c.t;S.shake=0.3;c.banner={title:'Die Morgenklinge',sub:'ist neu geschmiedet',t:0,dur:1.9};});},
  end(c){if(c.e)c.e.hop=0;S.p.walk=0;c.fn();}};
{const _b=QUEST.brenna;QUEST.brenna=function(e){const P=S.p,F=S.flags;if((P.shards||0)>=3&&!F.morgen&&!S.cut&&e&&e.x!=null){startCut('schmieden',{e,fn:()=>_b(e)});return;}_b(e);};
 const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(!c||c.id!=='schmieden')return;const t=c.t,ax=c.ax,ay=c.ay+HUDH;
  const night=t<0.8?t/0.8:t<6.4?1:Math.max(0,1-(t-6.4)/1.6);if(night>0){g.fillStyle='rgba(10,10,34,'+(0.62*night).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}
  g.save();g.globalCompositeOperation='lighter';if(t<7){const pu=0.6+0.4*Math.sin(t*9),r=26+(c.spark!=null?Math.max(0,1-(t-c.spark)/0.25)*18:0),gr=g.createRadialGradient(ax,ay,1,ax,ay,r);gr.addColorStop(0,'rgba(255,170,70,'+(0.7*pu*night).toFixed(2)+')');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(ax-50,ay-50,100,100);}
  if(t>6.4){const k=Math.min(1,(t-6.4)/2),gr=g.createLinearGradient(256,HUDH,60,HUDH+PH);gr.addColorStop(0,'rgba(255,214,130,'+(0.45*k*(t<9?1:Math.max(0,1-(t-9)/1.2))).toFixed(2)+')');gr.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=gr;g.fillRect(0,HUDH,256,PH);}
  g.restore();
  if(t>7){const k=Math.min(1,(t-7)/1.4),sx=ax+16,sy=ay-12-24*ease(k),sp=SWICON[3];g.save();g.globalCompositeOperation='lighter';g.translate(sx,sy);g.rotate(t*0.9);for(let n=0;n<8;n++){g.rotate(Math.PI/4);g.fillStyle='rgba(255,236,170,'+(0.3*k).toFixed(2)+')';g.beginPath();g.moveTo(0,0);g.lineTo(-3,-26*k);g.lineTo(3,-26*k);g.fill();}g.restore();const s=1.5;g.drawImage(sp,Math.round(sx-LW(sp)*s/2),Math.round(sy-LH(sp)*s/2),LW(sp)*s,LH(sp)*s);}
  if(c.flashT!=null){const q=(t-c.flashT)/0.5;if(q<1){g.fillStyle='rgba(255,255,255,'+(0.8*(1-q)).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}}};}
/* R4l Malgrims Verwandlung: der König zerfällt zu Asche, aus dem Rauch steigt der Drache */
CUTS.drache={dur:6.6,
  start(c){const b=c.b;c.bx=b.x+16;c.by=b.y+20;b.inv=0;S.banner=null;S.shots=[];S.p.walk=0;setMusic(null);},
  up(c,dt,once){const t=c.t;S.p.walk=0;once(0.2,'s0',()=>{sfx('shade');c.banner={title:'',sub:'«Du glaubst, ein König stirbt wie ein Mensch?»',t:0,dur:2.6};});
    if(t<3.2){S.shake=Math.max(S.shake,0.06+0.12*t/3.2);c.spawnT-=dt;if(c.spawnT<=0){c.spawnT=0.035;const a=t*7+Math.random()*6.28,r=34*(1-t/3.4)+6;smokePuff(c,c.bx+Math.cos(a)*r,c.by+Math.sin(a)*r*0.5,{vx:-Math.cos(a)*14,vy:-Math.sin(a)*8-10,ax:0,gr:7,col:Math.random()<0.3?'84,18,22':'18,12,18',life:1.0,max:1.2});emberP(c,c.bx+(Math.random()-.5)*40,c.by+10);}}
    once(1.6,'s1',()=>sfx('rumble'));once(3.2,'out',()=>{sfx('erupt');sfx('roar');S.shake=0.9;c.flashT=c.t;for(let i=0;i<12;i++)burst(c.bx+(Math.random()-.5)*50,c.by+(Math.random()-.5)*30,['#c8453a','#3a3040','#ffcd75'][i%3],14,'#ffffff');});
    once(3.9,'ban',()=>{c.banner={title:'Aschedrache',sub:'Malgrims wahre Gestalt',t:0,dur:2.4};sfx('roar');setMusic(bossSong(S.map.def));});},
  end(c){S.p.walk=0;setMusic(bossSong(S.map.def));if(c.b){c.b.inv=1;c.b.t=1.5;}}};
{const _u=r4Update;r4Update=function(dt){_u(dt);if(S.cut||S.dialog||S.hold)return;const b=S.ents.find(e=>e.type==='malgrim'&&e.phase===1&&!e._cutD&&!e.dead);if(b){b._cutD=1;startCut('drache',{b});}};
 const _de=drawEnt;drawEnt=function(e,ox,oy){const c=S.cut;if(c&&c.id==='drache'&&e===c.b){const t=c.t;if(t<3.2){const a=Math.max(0,1-t/2.4);if(a>0&&typeof MALGRIM!=='undefined'){g.save();g.globalAlpha=a;const jx=Math.sin(t*50)*t*0.6;g.drawImage(MALGRIM,Math.round(e.x+ox+(MALGRIM._ox||0)+jx),Math.round(e.y+oy+HUDH-3+(MALGRIM._oy||0)));g.restore();}return;}
     const k=Math.min(1,(t-3.2)/0.5);g.save();g.translate(e.x+ox+16,e.y+oy+HUDH+28);g.scale(0.6+0.4*k+0.15*Math.sin(k*Math.PI),0.6+0.4*k+0.15*Math.sin(k*Math.PI));g.translate(-(e.x+ox+16),-(e.y+oy+HUDH+28));_de(e,ox,oy);g.restore();return;}_de(e,ox,oy);};
 const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(!c)return;const t=c.t;
  if(c.id==='drache'){const k=Math.min(1,t/3.2),cx=c.bx,cy=c.by+HUDH;g.fillStyle='rgba(20,6,10,'+(0.45*(t<3.2?k:Math.max(0,1-(t-3.2)/1.5))).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);g.save();g.globalCompositeOperation='lighter';const r=10+34*k,gr=g.createRadialGradient(cx,cy,1,cx,cy,r);gr.addColorStop(0,'rgba(255,80,40,'+(0.7*(t<3.2?k:Math.max(0,1-(t-3.2)/0.8))).toFixed(2)+')');gr.addColorStop(1,'rgba(255,40,20,0)');g.fillStyle=gr;g.fillRect(cx-60,cy-60,120,120);g.restore();}
  if(c.id==='schwert'){const n=c.n,P=S.p,k=Math.max(0,Math.min(1,(t-1.6)/2.2)),x0=n.x+8,y0=n.y-2,x1=P.x+8,y1=P.y-6,x=x0+(x1-x0)*ease(k),y=y0+(y1-y0)*ease(k)-Math.sin(k*Math.PI)*14+HUDH;g.fillStyle='rgba(10,10,30,'+(0.4*Math.min(1,t/0.8)*(t<4.6?1:Math.max(0,1-(t-4.6)/0.8))).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);
    g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(t*0.8);for(let q=0;q<8;q++){g.rotate(Math.PI/4);g.fillStyle='rgba(255,236,170,'+(0.22+0.2*k).toFixed(2)+')';g.beginPath();g.moveTo(0,0);g.lineTo(-2.4,-16-8*k);g.lineTo(2.4,-16-8*k);g.fill();}g.restore();const sp=SWICON[1];g.drawImage(sp,Math.round(x-LW(sp)/2),Math.round(y-LH(sp)/2));}
  if((c.id==='drache'||c.id==='schwert')&&c.flashT!=null){const q=(t-c.flashT)/0.5;if(q<1){g.fillStyle='rgba(255,255,255,'+(0.8*(1-q)).toFixed(2)+')';g.fillRect(0,HUDH,256,PH);}}};}
/* R4m Aldric übergibt das Schwert */
CUTS.schwert={dur:5.6,
  start(c){const P=S.p,n=c.n;P.walk=0;P.dir=dirTo(n.x-P.x,n.y-P.y);setMusic(null);},
  up(c,dt,once){const t=c.t;S.p.walk=0;once(0.3,'b1',()=>{c.banner={title:'',sub:'«Diese Klinge trug ich, als ich so alt war wie du.»',t:0,dur:2.4};sfx('rune');});
    if(t>1.6&&t<3.8&&Math.random()<dt*20){const P=S.p;S.parts.push({x:c.n.x+8+(P.x-c.n.x)*((t-1.6)/2.2)+(Math.random()-.5)*8,y:c.n.y-6+(Math.random()-.5)*8,vx:0,vy:-10,life:0.5,c:'#ffe9a0',s:1});}
    once(3.0,'b2',()=>{c.banner={title:'',sub:'«Sie gehört jetzt dir, Aschewanderer.»',t:0,dur:2.2};});once(3.8,'fl',()=>{sfx('sparkle');c.flashT=c.t;});},
  end(c){S.p.walk=0;c.fn();}};
{const _gi=giveItem;giveItem=function(item,text,onDone){if(item==='sword'&&!S.flags.swCut&&!S.cut&&S.p.sword&&!(S.p.swordLv>1)){const n=S.ents.find(e=>e.type==='npc');if(n){S.flags.swCut=1;startCut('schwert',{n,fn:()=>_gi(item,text,onDone)});return;}}return _gi(item,text,onDone);};}
{const _t=talk;talk=function(e){const P=S.p,had=!!P.sword;_t(e);if(!had&&P.sword&&e&&e.type==='npc')S.flags.swPend=1;};
 const _u=r4Update;r4Update=function(dt){_u(dt);const F=S.flags;if(F.swPend&&!S.dialog&&!S.cut&&!S.hold&&!S.fade&&!S.trans){F.swPend=0;const n=S.ents.find(e=>e.type==='npc'),gib=()=>{S.p.sword=true;giveItem('sword','Das SCHWERT der Aschewanderer liegt schwer und ruhig in deiner Hand.');};if(n&&!F.swCut){F.swCut=1;startCut('schwert',{n,fn:gib});}else if(!S.p.sword){F.swCut=1;gib();}} /* 22.12. 19:40: Kael bekommt das Schwert erst hier, am Ende der Übergabe */};}
