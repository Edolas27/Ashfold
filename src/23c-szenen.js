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
