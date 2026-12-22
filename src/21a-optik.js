/* ---------------- Schönere Abgründe und Geschosse (überschreibt drawShot und drawE4) ---------------- */
const PITC={frostbau:['#b8dcf0','#6a98bc','#2c4c6c','#0a1420'],thron:['#6a565c','#3e2e36','#1e141c','#0a0608'],hoehle:['#7a6a8e','#4a3e60','#241c38','#08060e'],sternwarte:['#8a7ab0','#54447c','#2a2048','#0a0814']};
function drawPit(m,x,y,X,Y){const c=PITC[m.def.biome]||['#7a7488','#4c4660','#26223a','#07060c'];const A=(xx,yy)=>xx>=0&&yy>=0&&xx<16&&yy<12&&m.t[yy][xx]==='A';const n=A(x,y-1),s=A(x,y+1),w=A(x-1,y),e=A(x+1,y);
  g.fillStyle=c[3];g.fillRect(X,Y,16,16);
  const k=(animT*0.25+x*0.37+y*0.61)%1;g.fillStyle='rgba(150,170,220,'+(0.10*(1-Math.abs(k-0.5)*2)).toFixed(3)+')';g.fillRect(X+((x*7+y*3)%11)+1,Y+3+k*10,3,1);g.fillRect(X+((x*5+y*9)%9)+4,Y+12-k*9,2,1);
  if(!n){g.fillStyle=c[1];g.fillRect(X,Y,16,7);g.fillStyle=c[0];g.fillRect(X,Y,16,1.5);g.fillStyle=c[2];for(let i=0;i<16;i+=4){const h=2+((x*13+y*7+i*5)%4);g.fillRect(X+i,Y+7,4,h);g.fillRect(X+i+((x+i)%3),Y+3,1,3);}g.fillStyle=c[1];for(let i=0;i<16;i+=4)g.fillRect(X+i+1,Y+7,2,1+((x*5+i*3+y)%3));}
  else{g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X,Y,16,2);}
  if(!w){g.fillStyle=c[2];g.fillRect(X,Y+(n?0:7),3,16-(n?0:7));g.fillStyle=c[1];g.fillRect(X,Y+(n?0:7),1,16-(n?0:7));}
  if(!e){g.fillStyle=c[2];g.fillRect(X+13,Y+(n?0:7),3,16-(n?0:7));g.fillStyle=c[1];g.fillRect(X+15,Y+(n?0:7),1,16-(n?0:7));}
  if(!s){g.fillStyle=c[1];g.fillRect(X,Y+14,16,2);g.fillStyle=c[0];g.fillRect(X,Y+15,16,1);}}
const SHOT_ROCK=[0,1,2].map(v=>pixArt(20,20,(i,j)=>{const x=i-10,y=j-10,a=Math.atan2(y,x),r=7+Math.sin(a*3+v*2)*1.4+Math.cos(a*5+v)*0.8;if(Math.hypot(x,y)>r)return null;return pick(rmp(v===2?'#9a4a3a':'#8a8694'),0.72-x/16-y/16+hash2(i>>1,j>>1,v)*0.2,i,j);}));
const SHOT_COL={muehle:['#5ab4ff','#1c4a9a'],hoehle:['#ffd060','#8a5a20'],schmiede:['#ff8a2a','#a02a10'],schlacke:['#ff8a2a','#a02a10'],frostbau:['#bfe8ff','#3a7ab8'],frost:['#bfe8ff','#3a7ab8'],sternwarte:['#e0b0ff','#6a3ab0'],glas:['#e0b0ff','#6a3ab0'],thron:['#ff5a4a','#7a1420'],moor:['#9ae07a','#2a6a3a'],wald:['#9ae07a','#2a6a3a']};
function shotGlow(X,Y,r,col,a){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X,Y,0.5,X,Y,r);gr.addColorStop(0,col+'cc');gr.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=gr;g.fillRect(X-r,Y-r,r*2,r*2);g.restore();}
function drawShot(s,ox,oy){const X=Math.round((s.x+ox)*2)/2,Y=Math.round((s.y+oy+HUDH)*2)/2;
  if(s.kind==='arrow'&&!s.refl){if(s.ang!=null){const a=SPR.arrow.right;g.save();g.translate(X,Y);g.rotate(s.ang);g.drawImage(a,-LW(a)/2,-LH(a)/2);g.restore();}else{const a=SPR.arrow[s.dir];g.drawImage(a,X-Math.floor(LW(a)/2),Y-Math.floor(LH(a)/2));}return;}
  const sp=Math.hypot(s.vx,s.vy)||1,ux=s.vx/sp,uy=s.vy/sp,c=SHOT_COL[mapBiome(S.map)]||['#c8d0e0','#4a5070'];
  if(s.orb||s.fireb||s.refl){const col=s.refl?'#fff6c8':s.fireb?'#ff8a2a':c[0],dk=s.refl?'#c8a040':s.fireb?'#a02a10':c[1],r=s.big?3.2:2.4;
    for(let k=1;k<=4;k++){g.globalAlpha=0.5-k*0.1;g.fillStyle=k<3?col:dk;const q=r*(1-k*0.17);g.fillRect(X-ux*k*3-q/2,Y-uy*k*3-q/2,q,q);}g.globalAlpha=1;
    shotGlow(X,Y,r*3.2,col,0.8+0.2*Math.sin(animT*20+s.x));shotShape(s.refl?'':s.fireb?'schmiede':mapBiome(S.map),X,Y,r,ux,uy,col,dk,s);return;}
  const img=SHOT_ROCK[s.big?(mapBiome(S.map)==='schmiede'||mapBiome(S.map)==='thron'?2:1):0],sz=s.big?9:6;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(X,Y+sz*0.7,sz*0.45,1.6,0,0,7);g.fill();
  g.globalAlpha=0.3;g.fillStyle=c[1];g.fillRect(X-ux*5-1.5,Y-uy*5-1.5,3,3);g.globalAlpha=1;g.save();g.translate(X,Y);g.rotate(animT*9+s.x*0.1);g.drawImage(img,-sz/2,-sz/2,sz,sz);g.restore();}
function drawE4(){for(const b of S.burns||[])drawFlame(b.x,b.y+HUDH+3,b.x);for(const f of S.fireS||[]){const X=f.x,Y=f.y+HUDH,sp=Math.hypot(f.vx,f.vy)||1,ux=f.vx/sp,uy=f.vy/sp;
  for(let k=5;k>=1;k--){g.globalAlpha=0.75-k*0.12;g.fillStyle=k>3?'#c8453a':k>1?'#ef7d57':'#ffcd75';const q=5.5-k*0.8,w=Math.sin(animT*30+k)*1.2;g.fillRect(X-ux*k*3.2-uy*w-q/2,Y-uy*k*3.2+ux*w-q/2,q,q);}g.globalAlpha=1;
  shotGlow(X,Y,11,'#ff9a3a',0.9);g.fillStyle='#ef7d57';g.beginPath();g.arc(X,Y,3.4,0,7);g.fill();g.fillStyle='#fff3c4';g.beginPath();g.arc(X+ux,Y+uy,1.8,0,7);g.fill();}}
/* ---------------- Runde 3c: drei Schwerter, Item-Einsätze, Schiebe-Animation, Geschossformen ---------------- */
const SWLV=[null,{len:0.76,l:'#e8f0fa',c:'#ffffff',d:'#8aa0b8',g1:'#ffcd75',g2:'#d9a23a',gem:'#c8303a',gw:2.5,tr:[[255,190,110],[255,236,190],[255,255,245]],r:13.9},
 {len:0.86,l:'#ffc050',c:'#fff4c8',d:'#d8482a',g1:'#6a5a64',g2:'#3a3038',gem:'#ff8a2a',gw:3,tr:[[230,70,30],[255,150,50],[255,236,160]],r:15.2},
 {len:0.98,l:'#fff8c0',c:'#ffffff',d:'#f0c040',g1:'#ffe680',g2:'#e0b040',gem:'#5ae0ff',gw:3.5,tr:[[255,214,90],[255,244,180],[255,255,255]],r:16.8}];
const swLv=()=>SWLV[Math.max(1,Math.min(3,S.p.swordLv||1))];
function drawSwordTrail(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy,k,a0}=swordGeom();if(k<0.12)return;const X0=ox+SX,Y0=oy+HUDH+SY,W=swLv(),lv=P.swordLv||1;
  const span=Math.min(lv>=3?2.0:1.6,a-a0);if(span<=0.02)return;const fade=k>0.62?Math.max(0,1-(k-0.62)/0.38):1;const N=10,R0=W.r;
  g.save();if(lv>=2)g.globalCompositeOperation='lighter';
  for(let n=0;n<N;n++){const t0=span*n/N,t1=span*(n+1)/N;const al=(1-n/N)*fade;const a1=a-t1,a2=a-t0,rin=8+n*0.35;const C=(c,q)=>`rgba(${c[0]},${c[1]},${c[2]},${(q*al).toFixed(3)})`;
    g.fillStyle=C(W.tr[0],0.34);g.beginPath();g.arc(X0,Y0,R0-1.3,a1,a2);g.arc(X0,Y0,rin,a2,a1,true);g.closePath();g.fill();
    g.fillStyle=C(W.tr[1],0.58);g.beginPath();g.arc(X0,Y0,R0-0.2,a1,a2);g.arc(X0,Y0,R0-2.5,a2,a1,true);g.closePath();g.fill();
    g.fillStyle=C(W.tr[2],0.92);g.beginPath();g.arc(X0,Y0,R0,a1,a2);g.arc(X0,Y0,R0-0.7,a2,a1,true);g.closePath();g.fill();}
  g.restore();
  if(k>0.25&&k<0.8){if(lv===2&&Math.random()<0.8)S.parts.push({x:ox+Math.cos(a)*12,y:oy+Math.sin(a)*12,vx:(Math.random()-.5)*30,vy:-20-Math.random()*20,life:0.35,c:Math.random()<0.5?'#ff8a2a':'#ffcd75',s:1});
    if(lv>=3&&Math.random()<0.9)S.parts.push({x:ox+Math.cos(a)*(8+Math.random()*8),y:oy+Math.sin(a)*(8+Math.random()*8),vx:0,vy:-8,life:0.45,c:Math.random()<0.5?'#ffffff':'#ffe680',s:1});}}
function drawSword(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy}=swordGeom();const ca=Math.cos(a),sa=Math.sin(a);const X0=ox+SX,Y0=oy+HUDH+SY,W=swLv(),lv=P.swordLv||1;
  const R=v=>Math.round(v*2)/2;const nx=-sa,ny=ca;const put=(d,o,c)=>{d=d<4?d:4+(d-4)*W.len*1.08;g.fillStyle=c;g.fillRect(R(X0+ca*d+nx*o)-0.25,R(Y0+sa*d+ny*o)-0.25,0.75,0.75);};
  if(lv>=2){const tx=X0+ca*11,ty=Y0+sa*11;shotGlow(tx,ty,lv>=3?13:10,lv>=3?'#ffe680':'#ff7a2a',lv>=3?0.75:0.55);}
  const bw=d=>lv===2?(Math.round(d*2)%3===0?1.3:0.8):lv>=3?(d<8?1.3:0.8):0.8;
  for(let d=0.5;d<=17.5;d+=0.5){const w=d<2.5?0.5:d<3.6?W.gw+0.3:d<4.6?0.5:d>15.5?Math.max(0,0.8-(d-15.5)*0.5):bw(d);for(let o=-w-0.5;o<=w+0.5;o+=0.5)put(d,o,'#141320');}
  put(0.8,0,W.gem);put(1.2,0,'#ffffff');for(let d=1.6;d<2.6;d+=0.5)put(d,0,(Math.round(d*2)%2)?(lv>=3?'#f4f4f4':'#8a5a2b'):(lv>=3?'#b8c0d0':'#6b4423'));
  for(let o=-W.gw;o<=W.gw;o+=0.5){put(3.3,o,o<0?W.g1:W.g2);if(lv>=3&&Math.abs(o)>2.4)put(2.8,o,W.g1);if(lv===2&&Math.abs(o)>2.4)put(3.8,o,W.g2);}put(3.3,0,W.gem);
  for(let d=4.2;d<=17;d+=0.5){const tip=d>15.8,w=bw(d);if(!tip){for(let o=0.5;o<=w;o+=0.5){put(d,-o,W.l);put(d,o,W.d);}}put(d,0,W.c);if(lv>=3&&!tip&&Math.round(d*2)%5===0)put(d,0,'#5ae0ff');}
  if(P.atk>0){const k=1-P.atk/ATK;if(k>0.35&&k<0.7){put(16.5,-0.5,'#ffffff');g.fillStyle='rgba(255,255,255,.8)';const tx=R(X0+ca*13.3*W.len/0.76),ty=R(Y0+sa*13.3*W.len/0.76);g.fillRect(tx-1.5,ty-0.25,3,0.5);g.fillRect(tx-0.25,ty-1.5,0.5,3);}}}
const SWICON=[null,SPR.sword].concat([['#ff7a2a','#ffd060'],['#ffe680','#5ae0ff']].map(([c1,c2],n)=>{const s=SPR.sword,[c,x]=cnv(s.width,s.height);x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=0.55;x.fillStyle=c1;x.fillRect(0,0,s.width,s.height);x.globalAlpha=1;x.fillStyle=c2;const u=s.width/16;x.fillRect(12*u,2*u,u,u);x.fillRect(9*u,5*u,u,u);if(n){x.fillStyle='#ffffff';x.fillRect(13*u,1*u,u,u);x.fillRect(6*u,8*u,u,u);}if(s._hd)c._hd=true;return c;}));
function swordIcon(P){return P.sword?SWICON[Math.max(1,Math.min(3,P.swordLv||1))]:null;}
/* Spiegelschild heben */
function drawMirrorUse(){const P=S.p;if(!(P.mirrorT>0))return;const v=DV[P.dir],tot=P._ms?1.32:0.7,k=Math.max(0,Math.min(1,1-P.mirrorT/tot)) /* Edo 22.12. 22:29: mit Spiegelschliff dauert der Schild 1,3 s; k wurde negativ, der Zeichenfehler riss Herzen und Leiste mit */,pop=Math.min(1,k*6),X=P.x+8+v[0]*9,Y=P.y+10+v[1]*8+HUDH,s=15*pop;
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(190,240,255,${(0.8*(1-k)).toFixed(3)})`;g.lineWidth=1.2;const a0=Math.atan2(v[1],v[0]);g.beginPath();g.arc(P.x+8,P.y+10+HUDH,15+k*5,a0-1.1,a0+1.1);g.stroke();g.strokeStyle=`rgba(255,255,255,${(0.5*(1-k)).toFixed(3)})`;g.beginPath();g.arc(P.x+8,P.y+10+HUDH,18+k*8,a0-0.8,a0+0.8);g.stroke();g.restore();
  g.drawImage(ITEMSPR.mirror,X-s/2,Y-s/2,s,s);const gl=(animT*3)%1;g.save();g.beginPath();g.ellipse(X,Y,s*0.36,s*0.42,0,0,7);g.clip();g.fillStyle='rgba(255,255,255,.7)';g.translate(X-s/2+gl*s*1.4,Y);g.rotate(0.5);g.fillRect(-1.2,-s,2.4,s*2);g.restore();
  if(Math.random()<0.4)S.parts.push({x:P.x+8+v[0]*10+(Math.random()-.5)*10,y:P.y+10+v[1]*9+(Math.random()-.5)*10,vx:0,vy:-10,life:0.3,c:'#c8f4ff',s:1});}
/* Sprint: Nachbilder */
function drawDashFx(){const P=S.p;if(!P.dash)return;const d=P.dash,img=HERO[P.dir][0];for(let k=1;k<=3;k++){g.save();g.globalAlpha=0.34-k*0.09;g.drawImage(img,Math.round(P.x-d.v[0]*k*9),Math.round(P.y-d.v[1]*k*9)+HUDH);g.restore();}
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(200,240,255,.45)';g.lineWidth=0.6;for(let k=0;k<3;k++){const o=(k-1)*5;g.beginPath();g.moveTo(P.x+8-d.v[0]*14-d.v[1]*o,P.y+10+HUDH-d.v[1]*8+d.v[0]*o);g.lineTo(P.x+8-d.v[0]*30-d.v[1]*o,P.y+10+HUDH-d.v[1]*30+d.v[0]*o);g.stroke();}g.restore();}
/* Geschossformen je Gebiet */
function shotShape(b,X,Y,r,ux,uy,col,dk,s){const a=Math.atan2(uy,ux);g.save();g.translate(X,Y);
  if(b==='muehle'||b==='moor'){g.rotate(a);g.fillStyle=dk;g.beginPath();g.moveTo(r+1.5,0);g.quadraticCurveTo(-r*0.4,r+1.6,-r*2.6,0);g.quadraticCurveTo(-r*0.4,-r-1.6,r+1.5,0);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(r+0.4,0);g.quadraticCurveTo(-r*0.4,r+0.4,-r*2,0);g.quadraticCurveTo(-r*0.4,-r-0.4,r+0.4,0);g.fill();g.fillStyle='#ffffff';g.fillRect(-0.5,-r*0.5,1.6,1);}
  else if(b==='frostbau'||b==='frost'){g.rotate(a);g.fillStyle=dk;g.beginPath();g.moveTo(r*2.6,0);g.lineTo(0,r+0.9);g.lineTo(-r*1.6,0);g.lineTo(0,-r-0.9);g.closePath();g.fill();g.fillStyle=col;g.beginPath();g.moveTo(r*2.1,0);g.lineTo(0,r*0.8);g.lineTo(-r*1.2,0);g.lineTo(0,-r*0.8);g.closePath();g.fill();g.fillStyle='#ffffff';g.beginPath();g.moveTo(r*2.1,0);g.lineTo(0,-r*0.8);g.lineTo(-r*0.4,0);g.closePath();g.fill();}
  else if(b==='sternwarte'||b==='glas'){g.rotate(animT*4+s.x*0.05);for(const [c,q] of [[dk,1.25],[col,1],['#ffffff',0.45]]){g.fillStyle=c;g.beginPath();for(let k=0;k<8;k++){const rr=(k%2?r*0.5:r*2)*q,an=k*Math.PI/4;g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}g.closePath();g.fill();}}
  else if(b==='schmiede'||b==='schlacke'){g.rotate(a);for(const [c,q] of [[dk,1.2],[col,1],['#fff3c4',0.5]]){g.fillStyle=c;g.beginPath();g.moveTo(r*1.3*q,0);g.quadraticCurveTo(0,r*1.5*q,-r*(2.4+Math.sin(animT*30+s.x)*0.5)*q,r*0.5*q);g.lineTo(-r*1.2*q,0);g.lineTo(-r*(2.8+Math.cos(animT*26)*0.5)*q,-r*0.6*q);g.quadraticCurveTo(0,-r*1.5*q,r*1.3*q,0);g.fill();}}
  else if(b==='thron'){g.fillStyle=dk;g.beginPath();g.arc(0,0,r+1.3,0,7);g.fill();g.fillStyle='#1a0a10';g.beginPath();g.arc(0,0,r+0.3,0,7);g.fill();g.fillStyle=col;g.fillRect(-r*0.6,-r*0.4,r*0.45,r*0.5);g.fillRect(r*0.15,-r*0.4,r*0.45,r*0.5);g.fillRect(-r*0.4,r*0.3,r*0.8,r*0.25);for(let k=0;k<5;k++){const an=animT*6+k*1.257;g.fillRect(Math.cos(an)*(r+2.6)-0.6,Math.sin(an)*(r+2.6)-0.6,1.2,1.2);}}
  else if(b==='wald'||b==='hoehle'){g.rotate(animT*5);g.fillStyle=dk;for(let k=0;k<6;k++){const an=k*1.047;g.beginPath();g.moveTo(Math.cos(an)*(r+2.6),Math.sin(an)*(r+2.6));g.lineTo(Math.cos(an+0.5)*r*0.8,Math.sin(an+0.5)*r*0.8);g.lineTo(Math.cos(an-0.5)*r*0.8,Math.sin(an-0.5)*r*0.8);g.fill();}g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle='#ffffff';g.fillRect(-r*0.4,-r*0.5,1.2,1.2);}
  else{g.fillStyle=dk;g.beginPath();g.arc(0,0,r+1,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(-r*0.3,-r*0.3,r*0.45,0,7);g.fill();}
  g.restore();}
/* Blöcke gleiten beim Schieben */
function pushOffset(m,x,y){const a=m.pushAnim;if(!a||a.tx!==x||a.ty!==y)return null;const k=Math.max(0,1-(animT-a.t0)/0.16);if(k<=0){m.pushAnim=null;return null;}return [-a.dx*16*k,-a.dy*16*k];}
