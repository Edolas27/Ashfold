/* ---------------- Runde 4g–m: weitere Szenen ---------------- */
/* R4g Auftritt der Fürsten: Tür schlägt zu, der Fürst zeigt sich mit eigener Geste, dann der Name */
const FUERST_FX={
 nerida:{c:['#5ab4ff','#bfe8ff','#2a6ac0'],s1:'splash',s2:'geyser',up:-60,txt:'Das Wasser hebt sich ...'},
 borvak:{c:['#8a7a6a','#c8a070','#ffb050'],s1:'rumble',s2:'crash',up:-30,txt:'Der Boden bebt ...'},
 ignar:{c:['#ff7a2a','#ffd060','#c8302e'],s1:'flame',s2:'erupt',up:-70,txt:'Die Esse flammt auf ...'},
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
 ignar:['Ignar schmiedete einst die Morgenklinge.','Malgrim liess ihm die Esse und nahm ihm alles andere.'],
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
