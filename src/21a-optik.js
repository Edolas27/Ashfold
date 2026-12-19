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
    shotGlow(X,Y,r*3.2,col,0.8+0.2*Math.sin(animT*20+s.x));g.fillStyle=dk;g.beginPath();g.arc(X,Y,r+1,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(X,Y,r,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(X-r*0.3,Y-r*0.3,r*0.45,0,7);g.fill();return;}
  const img=SHOT_ROCK[s.big?(mapBiome(S.map)==='schmiede'||mapBiome(S.map)==='thron'?2:1):0],sz=s.big?9:6;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(X,Y+sz*0.7,sz*0.45,1.6,0,0,7);g.fill();
  g.globalAlpha=0.3;g.fillStyle=c[1];g.fillRect(X-ux*5-1.5,Y-uy*5-1.5,3,3);g.globalAlpha=1;g.save();g.translate(X,Y);g.rotate(animT*9+s.x*0.1);g.drawImage(img,-sz/2,-sz/2,sz,sz);g.restore();}
function drawE4(){for(const b of S.burns||[])drawFlame(b.x,b.y+HUDH+3,b.x);for(const f of S.fireS||[]){const X=f.x,Y=f.y+HUDH,sp=Math.hypot(f.vx,f.vy)||1,ux=f.vx/sp,uy=f.vy/sp;
  for(let k=5;k>=1;k--){g.globalAlpha=0.75-k*0.12;g.fillStyle=k>3?'#c8453a':k>1?'#ef7d57':'#ffcd75';const q=5.5-k*0.8,w=Math.sin(animT*30+k)*1.2;g.fillRect(X-ux*k*3.2-uy*w-q/2,Y-uy*k*3.2+ux*w-q/2,q,q);}g.globalAlpha=1;
  shotGlow(X,Y,11,'#ff9a3a',0.9);g.fillStyle='#ef7d57';g.beginPath();g.arc(X,Y,3.4,0,7);g.fill();g.fillStyle='#fff3c4';g.beginPath();g.arc(X+ux,Y+uy,1.8,0,7);g.fill();}}
