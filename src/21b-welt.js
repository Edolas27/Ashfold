/* ---------------- Runde 3d: eigene Architektur je Dungeon, Tor-Effekte, Glutaltar, Sandstürme, Siegel ---------------- */
(()=>{const T5=f=>[0,1,2,3,4].map(v=>tileArt((i,j)=>f(i,j,v))),T2=f=>[0,1].map(v=>tileArt((i,j)=>f(i,j,v)));const N=(i,j,s,q)=>vnoise(i/q,j/q,s);
 const set=(b,o)=>{const base=bioSet(b);BIO_SETS[b]=Object.assign({},base,o);};
 {const WD=ramp('#5a4028'),ST=ramp('#5a6a62'),MS=ramp('#4a7a4a');
  set('muehle',{wallFace:T2((i,j,v)=>{if(j<21){const pl=(i+v*3)%8;return pick(WD,(pl===0?0.25:0.55)+N(i,j,3+v,3)*0.16-(j<2?0.2:0)+(j%11===5&&pl>1&&pl<4?-0.2:0),i,j);}if(j<23)return pick(WD,0.25,i,j);const br=(i+((j-23)>>2&1)*6)%12===0||(j-23)%5===0;return N(i,j,9,4)>0.68?pick(MS,0.5+N(i,j,2,2)*0.3,i,j):pick(ST,(br?0.3:0.56)+N(i,j,5,3)*0.14,i,j);}),
   wallTop:T2((i,j,v)=>pick(WD,(j%8===0?0.2:0.42)+N(i,j,7+v,3)*0.14,i,j)),
   floor:T5((i,j,v)=>{const s=(i%16===0)||(j%16===0),wet=N(i,j,31+v,7)>0.66;return wet?pick(ramp('#3e6a72'),0.5+N(i,j,4,2)*0.3,i,j):pick(ST,(s?0.3:0.52)+N(i>>1,j>>1,v,3)*0.16,i,j);})});}
 {const RK=ramp('#4a3e5a'),CR=[120,255,220];
  set('hoehle',{wallFace:T2((i,j,v)=>{const st=N(i+v*9,j*2.2,13,5),ve=Math.abs(N(i,j,17+v,6)-0.5)<0.02&&j>4;return ve?CR:pick(RK,0.3+st*0.5-(j>26?0.18:0)-(j<3?0.12:0)+(N(i,j,2,2)-0.5)*0.12,i,j);}),
   wallTop:T2((i,j,v)=>pick(RK,0.2+N(i,j,19+v,4)*0.3,i,j)),
   floor:T5((i,j,v)=>{const c=N(i+v*20,j,23,6),e=Math.abs(c-0.5)<0.035;return pick(RK,(e?0.22:0.46)+N(i,j,v+3,2.5)*0.2,i,j);})});}
 {const IR=ramp('#3a343c'),EM=[255,140,40];
  set('schmiede',{wallFace:T2((i,j,v)=>{const pi=i%16,pj=j%16,ed=pi===0||pj===0,rv=(pi===3||pi===12)&&(pj===3||pj===12);if(v===1&&j>12&&j<17&&i>5&&i<27)return j===14||j===15?EM:[150,50,20];return rv?pick(IR,0.95,i,j):pick(IR,(ed?0.2:0.5)+N(i,j,29,4)*0.14-(pj>12?0.08:0),i,j);}),
   wallTop:T2((i,j,v)=>(j>13&&j<18)?pick(ramp('#6a5a40'),0.5+(j===15?0.3:0)-(i%16===0?0.3:0),i,j):pick(IR,0.3+N(i,j,3+v,3)*0.12,i,j)),
   floor:T5((i,j,v)=>{const pi=(i+((j>>4)&1)*8)%16,pj=j%16,s=pi===0||pj===0,hot=s&&N(i,j,41+v,9)>0.7;return hot?[200+N(i,j,2,2)*55,90,30]:pick(IR,(s?0.24:0.5)+N(i>>1,j>>1,v+6,3)*0.14,i,j);})});}
 {const IC=ramp('#7ab0d8'),SN=[240,250,255];
  set('frostbau',{wallFace:T2((i,j,v)=>{const row=Math.floor(j/10),pi=(i+(row%2)*8+v*4)%16,pj=j%10;if(j>=26){const cx=((i+v*5)%8)-4;return Math.abs(cx)<(32-j)*0.55?(cx<0?SN:pick(IC,0.8,i,j)):pick(IC,0.25,i,j);}if(j<3)return SN;return pick(IC,(pi===0||pj===0?0.34:0.62)+(pi<3&&pj<3?0.3:0)+N(i,j,5+v,4)*0.12,i,j);}),
   wallTop:T2((i,j,v)=>N(i,j,11+v,5)>0.4?SN:pick(IC,0.7,i,j)),
   floor:T5((i,j,v)=>{const s=i%16===0||j%16===0,cr=Math.abs(N(i+v*13,j,53,7)-0.5)<0.02;return cr?SN:pick(ramp('#8fb4cc'),(s?0.4:0.62)+N(i>>1,j>>1,v,4)*0.14+((i+j)%16<2?0.1:0),i,j);})});}
 {const MB=ramp('#6a5a9a'),GD=ramp('#e0b040'),DK=ramp('#2e2456');
  set('sternwarte',{wallFace:T2((i,j,v)=>{if(j<3||(j>26&&j<29))return pick(GD,0.6-(j%2)*0.2,i,j);if(v===1){const fl=i%8;return pick(MB,(fl<1?0.3:fl<3?0.75:0.55)+N(i,j,3,5)*0.08,i,j);}const d=Math.hypot(i-16,j-15),a=Math.atan2(j-15,i-16);if(d<4+3*Math.abs(Math.cos(a*2)))return pick(GD,0.8-d/14,i,j);return pick(MB,0.55+N(i,j,7,5)*0.14+(Math.abs(N(i,j,9,8)-0.5)<0.02?-0.2:0),i,j);}),
   wallTop:T2((i,j,v)=>j>28?pick(GD,0.6,i,j):pick(DK,0.5+N(i,j,v,4)*0.14,i,j)),
   floor:T5((i,j,v)=>{const c=((i>>4)+(j>>4)+v)%2,s=i%16===0||j%16===0;if(s)return pick(GD,0.34,i,j);return pick(c?MB:DK,0.56+N(i,j,v+2,5)*0.12+(Math.abs(N(i,j,v+8,7)-0.5)<0.02?0.2:0),i,j);})});}
 {const OB=ramp('#2a2228'),RD=[220,50,40];
  set('thron',{wallFace:T2((i,j,v)=>{const row=j>>3,pi=(i+(row%2)*8)%16,pj=j%8,cr=Math.abs(N(i,j,61+v,6)-0.5)<0.018;if(v===1){const d=EL(i,j,16,13,6,7),e1=Math.hypot(i-13.5,j-12)<1.6||Math.hypot(i-18.5,j-12)<1.6;if(e1)return RD;if(d<1||(j>=18&&j<23&&Math.abs(i-16)<4&&i%2===0))return pick(ramp('#8a8088'),0.6-(i-16)/20-(j-10)/30,i,j);}return cr?RD:pick(OB,(pi===0||pj===0?0.2:0.52)+(pj===1?0.16:0)+N(i,j,3,4)*0.1,i,j);}),
   wallTop:T2((i,j,v)=>j>28?RD.map(q=>q*0.6):pick(OB,0.3+N(i,j,v,4)*0.1,i,j)),
   floor:T5((i,j,v)=>{const s=i%16===0||j%16===0,ve=Math.abs(N(i+v*11,j,67,8)-0.5)<0.016;return ve?[150,36,40]:pick(ramp('#3a3038'),(s?0.26:0.5)+N(i>>1,j>>1,v,4)*0.12+((i%16)+(j%16)<6?0.08:0),i,j);})});}
})();
/* Tor-Effekte: Vorplatz, Schatten und je Dungeon eine eigene Bewegung */
function gateFx(n,X,Y){const cx=X+28,t=animT;g.save();
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.moveTo(cx-9,Y+32);g.lineTo(cx+9,Y+32);g.lineTo(cx+17,Y+44);g.lineTo(cx-17,Y+44);g.closePath();g.fill();for(let k=0;k<3;k++){g.fillStyle=`rgba(255,255,255,${0.06+k*0.03})`;g.fillRect(cx-9-k*2.6,Y+33+k*3.6,18+k*5.2,0.8);}
  g.globalCompositeOperation='lighter';const glow=(x,y,r,c,a)=>{const gr=g.createRadialGradient(x,y,0.5,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1;};
  if(n===0){for(const s of [-1,1]){drawFlame(cx+s*13,Y+12,s*7);glow(cx+s*13,Y+10,12,'rgba(255,160,60,.6)',0.8+0.2*Math.sin(t*9+s));}}
  else if(n===1){for(let k=0;k<4;k++){const p=(t*0.7+k*0.27)%1;g.fillStyle=`rgba(140,210,255,${0.9-p*0.6})`;g.fillRect(cx-9+k*6,Y+10+p*22,1,2.4);}glow(cx,Y+30,16,'rgba(90,180,255,.35)',0.6+0.2*Math.sin(t*2));}
  else if(n===2){for(let k=0;k<7;k++){const a=t*0.5+k*0.9,r=17+Math.sin(t+k)*2;g.fillStyle=`rgba(255,224,120,${0.5+0.5*Math.sin(t*3+k*2)})`;g.fillRect(cx+Math.cos(a)*r,Y+18+Math.sin(a)*r*0.55,1.2,1.2);}glow(cx,Y+22,14,'rgba(255,210,100,.3)',0.7);}
  else if(n===3){glow(cx,Y+26,18,'rgba(255,110,30,.6)',0.7+0.3*Math.sin(t*5));for(let k=0;k<6;k++){const p=(t*0.6+k*0.17)%1;g.fillStyle=`rgba(255,${150+k*12},60,${1-p})`;g.fillRect(cx-7+((k*37)%14),Y+30-p*24,1.2,1.2);}}
  else if(n===4){for(let k=0;k<9;k++){const p=(t*0.25+k*0.11)%1;g.fillStyle=`rgba(255,255,255,${0.8*Math.sin(p*3.14)})`;g.fillRect(X+6+((k*23)%44)+Math.sin(t+k)*2,Y+4+p*30,1.2,1.2);}glow(cx,Y+24,15,'rgba(170,220,255,.35)',0.7);}
  else if(n===5){g.save();g.translate(cx,Y+5);g.rotate(t*0.8);g.fillStyle='rgba(255,236,160,.9)';for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-5.5);g.lineTo(1.2,-1.2);g.lineTo(-1.2,-1.2);g.fill();}g.restore();glow(cx,Y+5,12,'rgba(255,230,150,.5)',0.8);glow(cx,Y+24,14,'rgba(200,170,255,.35)',0.6+0.2*Math.sin(t*2));}
  else{glow(cx,Y+24,20,'rgba(255,40,50,.55)',0.6+0.4*Math.sin(t*3));for(const s of [-1,1]){g.fillStyle='rgba(255,220,120,.95)';g.fillRect(cx+s*3.4-0.8,Y+22,1.6,1.2);}for(let k=0;k<6;k++){const p=(t*0.35+k*0.18)%1;g.fillStyle=`rgba(90,20,30,${0.7*(1-p)})`;g.fillRect(cx-10+((k*29)%20)+Math.sin(t*2+k)*2,Y+14-p*20,2.4,2.4);}}
  g.restore();}
/* Glutaltar (Teleporter) */
OBJ['3']=pixArt(32,40,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16,ST=rmp('#7a7488'),GD=rmp('#e0b040');
  if(y>=34&&Math.abs(dx)<13)return pick(ST,0.5-dx/30-(y-34)/14,i,j);if(y>=30&&y<34&&Math.abs(dx)<11)return y<31.2?pick(ST,0.9,i,j):pick(ST,0.62-dx/26,i,j);
  if(y>=16&&y<30&&Math.abs(dx)<6.5-(y<20?(20-y)*0.3:0)){if(Math.abs(y-23)<3.4&&Math.abs(dx)<3){const r=Math.abs(dx)+Math.abs(y-23);return r<1.4?WHT:r<3.4?[255,160,60]:pick(ST,0.3,i,j);}return Math.abs(dx%3.2)<0.5?pick(ST,0.36,i,j):pick(ST,0.66-dx/14-(y-16)/40,i,j);}
  if(y>=11&&y<16&&Math.abs(dx)<10-(y-11)*0.5){if(y<12.4)return pick(GD,0.8-dx/20,i,j);return pick(ST,0.72-dx/22-(y-11)/14,i,j);}
  if(EL(x,y,16,11,8.5,2.6)<1)return pick(rmp('#3a2420'),0.5-dx/20,i,j);return null;});
OBJ['3']._oy2=-4;
function altarFx(X,Y,key){const on=S.flags['altar:'+key],t=animT;g.save();g.globalCompositeOperation='lighter';
  const r=11+Math.sin(t*2)*1;g.strokeStyle=on?`rgba(255,190,90,${0.5+0.3*Math.sin(t*3)})`:'rgba(140,130,170,.25)';g.lineWidth=0.8;g.beginPath();g.ellipse(X+8,Y+14,r,r*0.42,0,0,7);g.stroke();
  if(on){for(let k=0;k<6;k++){const a=t*1.3+k*1.047;g.fillStyle='rgba(255,220,130,.9)';g.fillRect(X+8+Math.cos(a)*r-0.6,Y+14+Math.sin(a)*r*0.42-0.6,1.2,1.2);}const gr=g.createRadialGradient(X+8,Y,1,X+8,Y,18);gr.addColorStop(0,'rgba(255,170,70,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-10,Y-18,36,36);}
  g.restore();if(on){drawFlame(X+8,Y+1,X);drawFlame(X+5,Y+2,X+3);drawFlame(X+11,Y+2,X+5);for(let k=0;k<3;k++){const p=(t*0.5+k*0.33)%1;g.fillStyle=`rgba(255,200,110,${1-p})`;g.fillRect(X+5+k*3+Math.sin(t*3+k)*1.5,Y-4-p*16,1,1);}}}
/* Sandstürme: gross, sichtbar, in Bewegung */
function wirbelMove(dt){for(const e of S.ents){if(e.type!=='wirbel'||e.dead)continue;if(e.wv==null){const a=hash2(e.x,e.y,5)*6.28*2;e.wvx=Math.cos(a)*20;e.wvy=Math.sin(a)*20;e.wv=1;e.wt=2+Math.random()*2;}e.wt-=dt;const bx=e.x,by=e.y;moveBox(e,e.hb,e.wvx*dt,e.wvy*dt,false);if(Math.hypot(e.x-bx,e.y-by)<Math.hypot(e.wvx,e.wvy)*dt*0.5||e.wt<=0||e.x<18||e.x>222||e.y<22||e.y>150){const a=Math.random()*6.283;e.wvx=Math.cos(a)*20;e.wvy=Math.sin(a)*20;e.wt=2+Math.random()*2.5;e.x=Math.max(18,Math.min(222,e.x));e.y=Math.max(22,Math.min(150,e.y));}}}
function drawWirbel(e,X,Y){const cx=X+8,by=Y+13,t=animT;g.save();g.strokeStyle='rgba(150,60,40,.55)';g.setLineDash([3,3]);g.lineDashOffset=-t*8;g.lineWidth=0.9;g.beginPath();g.ellipse(cx,by,64,64*0.62,0,0,7);g.stroke();g.setLineDash([]);
  g.fillStyle='rgba(60,40,20,.3)';g.beginPath();g.ellipse(cx,by+1,10,3.4,0,0,7);g.fill();
  for(let k=0;k<11;k++){const yy=by-k*3,w=3.5+k*1.35,ph=t*7+k*0.8,ox=Math.sin(t*2+k*0.5)*k*0.25;g.fillStyle=`rgba(${150-k*5},${104-k*4},${62-k*3},${0.92-k*0.03})`;g.beginPath();g.ellipse(cx+ox,yy,w,1.6,0,0,7);g.fill();g.fillStyle='rgba(255,244,210,.9)';g.fillRect(cx+ox+Math.cos(ph)*w-0.7,yy+Math.sin(ph)*0.9-0.5,1.6,1);g.fillStyle='rgba(120,90,50,.8)';g.fillRect(cx+ox+Math.cos(ph+2.6)*w-0.6,yy+Math.sin(ph+2.6)*0.9-0.5,1.2,1);}
  for(let k=0;k<8;k++){const a=t*3+k*0.785,r=12+((k*7+Math.floor(t*6))%9);g.fillStyle='rgba(230,200,150,.6)';g.fillRect(cx+Math.cos(a)*r,by+Math.sin(a)*r*0.4-1,1.4,1);}
  g.fillStyle='#c8453a';g.fillRect(cx-0.8,by-42,1.6,5);g.fillRect(cx-0.8,by-36,1.6,1.6);g.restore();e.lastImg=null;}
/* Siegel im Bossraum */
const SEAL_COL=['#ff7a3a','#5ab4ff','#e0b060','#ff5a1e','#bfe8ff','#c8a0ff','#ff3050'];
function drawSeal(m,ox,oy){const n=Math.min(6,Math.floor(m.cx/10)),done=!!S.flags['clear:'+m.key],t=animT,low=m.key==='10,1',cx=ox+128,cy=oy+HUDH+(low?160:96),R=low?13:26,col=done?SEAL_COL[n]:'#5a4a52';
  g.save();g.translate(cx,cy);g.scale(1,0.62);
  g.fillStyle=done?'rgba(20,16,30,.55)':'rgba(10,8,14,.6)';g.beginPath();g.arc(0,0,R+2,0,7);g.fill();
  if(done){g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(0,0,2,0,0,R*1.7);gr.addColorStop(0,col+'88');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(-R*2,-R*2,R*4,R*4);}
  g.strokeStyle=col;g.lineWidth=done?1.6:1.2;g.globalAlpha=done?0.75+0.25*Math.sin(t*2):0.7;g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.beginPath();g.arc(0,0,R*0.72,0,7);g.stroke();
  g.save();g.rotate(done?t*0.3:0);for(let k=0;k<16;k++){g.rotate(Math.PI/8);g.fillStyle=col;g.fillRect(-0.6,-R+1,1.2,k%2?2.6:4.6);}g.restore();
  g.save();g.rotate(done?-t*0.2:0.3);g.beginPath();for(let k=0;k<=(n+3)*2;k++){const a=k*Math.PI/(n+3),rr=k%2?R*0.3:R*0.66;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();g.stroke();g.restore();
  g.fillStyle=done?'#ffffff':col;g.beginPath();g.arc(0,0,done?2.6:2,0,7);g.fill();
  if(!done){g.globalAlpha=0.9;g.strokeStyle='#0a0608';g.lineWidth=1.3;for(const p of [[[-R,-4],[-8,2],[-2,-6],[6,4],[R,-2]],[[-6,-R],[2,-10],[-4,2],[5,10],[0,R]]]){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();}g.globalCompositeOperation='lighter';g.globalAlpha=0.25+0.2*Math.sin(t*4);g.strokeStyle='#c8302a';g.lineWidth=0.6;g.beginPath();g.moveTo(-R,-4);g.lineTo(-8,2);g.lineTo(-2,-6);g.lineTo(6,4);g.lineTo(R,-2);g.stroke();}
  g.restore();if(done&&Math.random()<0.25)S.parts.push({x:128+(Math.random()-.5)*R*1.8,y:(low?160:96)+(Math.random()-.5)*R,vx:0,vy:-16,life:0.7,c:col,s:1});}
/* Schädel ohne eigenen Hintergrund und natürlichere Bodenrisse (Edo 19:11) */
const SKULLS=[0,1].map(v=>tileArt((i,j)=>{const B=rmp('#d8d0bc'),x=i+0.5,y=j+0.5;
  const bone=(x1,y1,x2,y2)=>{const d=segDist(x,y,x1,y1,x2,y2);if(d<1.5||Math.hypot(x-x1,y-y1)<2.5||Math.hypot(x-x2,y-y2)<2.5)return pick(B,0.62-(y-16)/40-(d>0.8?0.2:0),i,j);return null;};
  const cx=v?17:15,cy=13;const sk=EL(x,y,cx,cy,7.2,6.4)<1||(y>=cy+4&&y<cy+9.5&&Math.abs(x-cx)<4.4);
  if(sk){if(Math.hypot(x-(cx-2.9),y-(cy+0.6))<2.1||Math.hypot(x-(cx+2.9),y-(cy+0.6))<2.1)return [26,20,26];if(Math.abs(x-cx)<0.9&&y>cy+2.6&&y<cy+5)return [40,32,36];if(y>cy+6.4&&(Math.floor(x-cx+4.4)%2===0))return [60,50,52];
    if(v&&segDist(x,y,cx+1,cy-6,cx+4,cy-1)<0.6)return [90,80,80];return pick(B,0.9-(x-cx+7)/22-(y-cy+6)/26,i,j);}
  if(EL(x,y,16,25,11,2.6)<1&&!bone(6,20,26,27)&&!bone(26,20,6,27))return [0,0,0,70];
  return bone(6,20,26,27)||bone(26,20,6,27);}));
function crackArt(seed,core,rim,hot){const pts=[];let R=seed*977+13;const rnd=()=>{R=(R*1103515245+12345)&0x7fffffff;return R/0x7fffffff;};
  const walk=(x,y,a,n,w)=>{for(let k=0;k<n;k++){const nx=x+Math.cos(a)*3.2,ny=y+Math.sin(a)*3.2;pts.push([x,y,nx,ny,w*(1-k/n*0.75)]);x=nx;y=ny;a+=(rnd()-0.5)*1.3;if(w>0.7&&rnd()<0.3)walk(x,y,a+(rnd()<0.5?0.9:-0.9),Math.ceil(n*0.45),w*0.6);}};
  walk(4+rnd()*6,5+rnd()*5,0.6+rnd()*0.5,8,1.25);
  return tileArt((i,j)=>{const x=i+0.5,y=j+0.5;let d=9,dr=9;for(const p of pts){d=Math.min(d,segDist(x,y,p[0],p[1],p[2],p[3])-p[4]+0.6);dr=Math.min(dr,segDist(x-0.9,y-0.9,p[0],p[1],p[2],p[3])-p[4]+0.6);}
    if(d<0.55)return hot?[255,150+((i*7+j*3)%70),40]:core;if(hot&&d<1.5)return [200,70,24,170];if(!hot&&dr<0.55)return rim;return null;});}
BIO_DECO.tal[0]=crackArt(1,[22,18,26,230],[150,146,160,120]);BIO_DECO.tal[2]=crackArt(4,[22,18,26,230],[150,146,160,120]);
BIO_DECO.schmiede[0]=crackArt(2,null,null,1);BIO_DECO.frostbau[2]=crackArt(3,[90,140,190,230],[255,255,255,200]);BIO_DECO.thron[2]=crackArt(5,[14,8,12,240],[150,40,44,150]);
BIO_DECO.muehle.push(crackArt(6,[30,34,34,220],[150,160,150,110]));BIO_DECO.hoehle.push(crackArt(7,[20,16,30,230],[130,120,150,110]));
/* Felswand hinter den Dungeontoren, je Dungeon eigen (Edo 19:41). [n][0]=Wandfläche, [n][1]=oberste Reihe, je zwei Varianten */
const GWALL=(()=>{const N=(i,j,s,q)=>vnoise(i/q,j/q,s);const mk=f=>[0,1].map(top=>[0,1].map(v=>tileArt((i,j)=>f(i,j,v,top))));
 const brick=(i,j,v,bw,bh)=>{const row=Math.floor(j/bh),pi=(i+(row%2)*(bw/2)+v*5)%bw,pj=j%bh;return [pi<1||pj<1,pi,pj,row];};
 return [
 /* Ruine: alte graue Quader, Moos, Risse, Käferrelief */ mk((i,j,v,top)=>{const ST=ramp('#77726a'),MS=ramp('#4f8a3c');const [e,pi,pj]=brick(i,j,v,16,11);if(top&&j<5)return pick(MS,0.55+N(i,j,3,3)*0.3-(j>3?0.2:0),i,j);if(N(i+v*40,j,9,5)>0.7&&j<22)return pick(MS,0.4+N(i,j,2,2)*0.3,i,j);
   if(v&&!top){const d=EL(i,j,16,16,6,7);if(d<1)return pick(ST,d<0.5?0.3:0.42,i,j);if(Math.abs(j-16)<1&&Math.abs(i-16)<10&&i%4<2)return pick(ST,0.3,i,j);}
   return pick(ST,(e?0.26:0.56)+N(i,j,5+v,4)*0.16+(Math.abs(N(i,j,11,7)-0.5)<0.02?-0.22:0)-(pj>8?0.06:0),i,j);}),
 /* Mühle: nasser grüner Stein, Holzbalken, Wasserfäden */ mk((i,j,v,top)=>{const ST=ramp('#4c6e66'),WD=ramp('#6a4628'),WA=[150,214,230];if(top&&j<5)return pick(ramp('#3c7a5a'),0.5+N(i,j,3,3)*0.3,i,j);if(v&&Math.abs(i-16)<3)return pick(WD,0.6-(Math.abs(i-16))/8-(j%9===4?0.2:0),i,j);if(!top&&j>12&&j<17&&!v)return pick(WD,0.55-(j-12)/12-(i%10===3?0.2:0),i,j);
   const [e]=brick(i,j,v,14,9);if((i+v*7)%11===5&&N(i,j*0.3,7,3)>0.45)return WA;return pick(ST,(e?0.28:0.56)+N(i,j,6+v,4)*0.16-(j>24?0.08:0),i,j);}),
 /* Höhlen: roher Fels mit Kristalladern */ mk((i,j,v,top)=>{const RK=ramp('#5a4c66'),CR=[130,255,222],CD=[60,170,150];if(top&&j<4)return pick(RK,0.85-j/10,i,j);const st=N(i+v*17,j*1.8,13,6),ve=Math.abs(N(i+v*30,j,21,7)-0.5);if(ve<0.018)return CR;if(ve<0.04)return CD;
   if(v){for(const [cx,cy,h] of [[9,24,10],[15,27,14],[22,23,9]]){if(j<=cy&&j>cy-h&&Math.abs(i-cx)<(cy-j)/h*-2.6+2.9)return i<cx?CR:CD;}}return pick(RK,0.3+st*0.5+(N(i,j,2,2)-0.5)*0.14-(j>27?0.1:0),i,j);}),
 /* Schmiede: Basalt, Eisenbänder, Glutfugen */ mk((i,j,v,top)=>{const BS=ramp('#3c3438'),IR=ramp('#6a6258'),EM=[255,150,40],ED=[190,60,20];if(top&&j<4)return pick(IR,0.7-j/8-(i%8===0?0.3:0),i,j);const col=(i+v*6)%12,ve=Math.abs(N(i+v*23,j,31,8)-0.5);if(ve<0.016)return EM;if(ve<0.036)return ED;
   if(!top&&j>13&&j<18)return (i%8===3&&j>14&&j<17)?pick(IR,0.95,i,j):pick(IR,0.5-(j-13)/10,i,j);if(v&&j>20&&j<27&&i>10&&i<22)return j>22&&j<25?EM:ED;return pick(BS,(col<1?0.22:0.5)+N(i,j*0.5,5,4)*0.16-(col>9?0.08:0),i,j);}),
 /* Frostbau: Eisblöcke, Schneekante, Eiszapfen */ mk((i,j,v,top)=>{const IC=ramp('#7fb4da'),SN=[244,251,255],SD=[206,228,244];if(top&&j<6+Math.sin(i*0.6+v)*1.5)return j<3?SN:SD;if(top&&j<13){const cx=((i+v*5)%8)-4;if(Math.abs(cx)<(13-j)*0.42)return cx<0?SN:pick(IC,0.85,i,j);}
   const [e,pi,pj]=brick(i,j,v,16,10);return pick(IC,(e?0.36:0.62)+(pi<4&&pj<3?0.26:0)+N(i,j,5+v,4)*0.12+(Math.abs(N(i,j,9,6)-0.5)<0.018?0.3:0),i,j);}),
 /* Sternwarte: heller Marmor, Goldbänder, Sterne */ mk((i,j,v,top)=>{const MB=ramp('#b8a8c8'),GD=ramp('#e0b040'),DK=ramp('#4a3a7a');if(top&&j<4)return pick(GD,0.75-j/9,i,j);if(!top&&(j===15||j===16))return pick(GD,0.55,i,j);
   if(v){const d=Math.hypot(i-16,j-(top?18:8)),a=Math.atan2(j-(top?18:8),i-16);if(d<3.2+2.8*Math.abs(Math.cos(a*2)))return pick(GD,0.85-d/12,i,j);}else{const fl=(i%8);if(fl<1)return pick(DK,0.4,i,j);}
   return pick(MB,0.6+N(i,j,7+v,6)*0.14+(Math.abs(N(i,j,13,9)-0.5)<0.02?-0.2:0)-(j>26?0.08:0),i,j);}),
 /* Aschethron: Obsidian, rote Adern, Schädelrelief */ mk((i,j,v,top)=>{const OB=ramp('#30262c'),BN=ramp('#9a8f94'),RD=[226,54,44],RK=[120,26,34];if(top&&j<4)return j<2?RK:pick(OB,0.2,i,j);const ve=Math.abs(N(i+v*19,j,41,7)-0.5);if(ve<0.016)return RD;if(ve<0.034)return RK;
   if(v&&!top){const d=EL(i,j,16,14,6.4,7);if(Math.hypot(i-13.4,j-13)<1.7||Math.hypot(i-18.6,j-13)<1.7)return RD;if(d<1||(j>=20&&j<25&&Math.abs(i-16)<4.2&&i%2===0))return pick(BN,0.62-(i-16)/20-(j-8)/40,i,j);}
   const [e,pi,pj]=brick(i,j,v,16,8);return pick(OB,(e?0.2:0.5)+(pj===1?0.16:0)+N(i,j,3,4)*0.1,i,j);})];})();
function gateWall(m){if(m._gw!==undefined)return m._gw;let has=false;if(m.area==='over')for(const r of m.t)if(r.includes('D'))has=true;return m._gw=has?GWALL[m.def.gate||0]:null;}
/* Eigene herumliegende Dinge je Dungeon (Edo 21:26) */
(()=>{const TN=[1.26,1.06,0.84,0.62];const tone=(c,f,i,j)=>{const q=f+((i+j)%2?0.06:-0.06),k=q>0.5?0:q>0?1:q>-0.5?2:3;return c.map(v=>Math.max(0,Math.min(255,v*TN[k])));};
 const mk=sh=>{let y1=0,x0=99,x1=0;for(const s of sh){if(!s[s.length-1])continue;const b=s[0]==='e'?[s[1]-s[3],s[1]+s[3],s[2]+s[4]]:s[0]==='l'?[Math.min(s[1],s[3])-s[5],Math.max(s[1],s[3])+s[5],Math.max(s[2],s[4])+s[5]]:[s[1],s[1]+s[3],s[2]+s[4]];x0=Math.min(x0,b[0]);x1=Math.max(x1,b[1]);y1=Math.max(y1,b[2]);}
   const hit=(x,y)=>{let c=null;for(const s of sh){if(s[0]==='e'){if(EL(x,y,s[1],s[2],s[3],s[4])<1)c=s[5]?[hx3(s[5]),-((x-s[1])/s[3]+(y-s[2])/s[4])*0.75]:null;}
       else if(s[0]==='l'){const dx=s[3]-s[1],dy=s[4]-s[2],L=Math.hypot(dx,dy)||1;if(segDist(x,y,s[1],s[2],s[3],s[4])<s[5]){const side=((x-s[1])*dy-(y-s[2])*dx)/L*(dx>=0?1:-1);c=s[6]?[hx3(s[6]),s[5]<0.9?0.2:side/s[5]*0.8]:null;}}
       else if(x>=s[1]&&x<s[1]+s[3]&&y>=s[2]&&y<s[2]+s[4])c=s[5]?[hx3(s[5]),(y-s[2]<1.3||x-s[1]<1.3)?0.7:(y>s[2]+s[4]-1.4||x>s[1]+s[3]-1.4)?-0.7:0.1]:null;}return c;};
   return tileArt((i,j)=>{const x=i+0.5,y=j+0.5,c=hit(x,y);if(c)return tone(c[0],c[1],i,j);const n=hit(x-1,y)||hit(x+1,y)||hit(x,y-1)||hit(x,y+1);if(n)return n[0].map(v=>v*0.26).concat([235]);
     const sd=EL(x,y,(x0+x1)/2+1.5,y1+0.6,(x1-x0)/2+2.5,2.6);if(sd<1)return [0,0,0,sd<0.55?120:((i+j)%2?90:40)];if(hit(x-2,y-2)||hit(x-1,y-2))return [0,0,0,80];return null;});};
 const ADD={tal:[[['e',10,20,4,2.5,'#b0623a'],['l',15,22,20,18,1.6,'#c8784a'],['e',22,23,3,2,'#8a4a2a']],
   [['l',10,16,7,13,0.7,'#2a3a24'],['l',22,16,25,13,0.7,'#2a3a24'],['l',10,20,7,23,0.7,'#2a3a24'],['l',22,20,25,23,0.7,'#2a3a24'],['e',16,18,6,4.5,'#4a5a3a'],['l',16,14,16,22,0.6,'#2a3a24'],['e',16,12.5,3,2,'#3a4a2e']],
   [['e',12,21,5,3.5,'#8a867e'],['e',19,19,4,3,'#a09c94'],['e',21,23,3.5,2.5,'#6a665e'],['e',14,17,2,1.5,'#b0aca4']],[['e',14,20,2.6,1.6,'#e0b040'],['e',19,22,2.6,1.6,'#c89a30'],['e',17,18,2.6,1.6,'#f0c858']]],
  muehle:[[['e',15,19,6,5,'#b89a6a'],['e',15,13.5,2.5,1.5,'#9a7c50'],['l',12,13,18,13,0.7,'#5a4024'],['e',23,23,3,1.4,'#e8d8a0'],['e',26,21,1.2,0.8,'#e8d8a0']],[['e',16,19,6,4,'#a8844a'],['e',16,19,3.4,2,'#3a3028'],['l',21,21,27,25,1,'#a8844a']],
   [['r',15,10,2,3,'#7a6a52'],['r',15,23,2,3,'#7a6a52'],['r',8,17,3,2,'#7a6a52'],['r',21,17,3,2,'#7a6a52'],['e',16,18,6,6,'#7a6a52'],['e',16,18,2.4,2.4,'#3a3028']],[['e',16,20,5,3.4,'#4a9a4a'],['e',13.4,17,1.6,1.6,'#6ac06a'],['e',18.6,17,1.6,1.6,'#6ac06a'],['e',13.4,16.8,0.7,0.7,'#101810'],['e',18.6,16.8,0.7,0.7,'#101810']]],
  hoehle:[[['r',11,18,2,5,'#d8d0e8'],['e',12,17,4,2.6,'#5ad8c0'],['r',19,20,2,4,'#d8d0e8'],['e',20,19,3,2,'#7af0d8'],['r',16,22,1.4,3,'#d8d0e8'],['e',16.6,21.4,2,1.4,'#5ad8c0']],[['l',9,24,22,12,1,'#8a5a34'],['l',18,10,26,15,1.4,'#9aa2b2'],['l',26,15,27,19,1,'#9aa2b2']],
   [['r',13,14,6,9,'#5a4a30'],['r',14.4,15.4,3.2,5.6,'#ffd060'],['l',13,13,19,13,0.8,'#3a3028'],['l',16,13,16,10,0.6,'#3a3028']],[['e',14,21,5,3.6,'#5a5262'],['e',12.6,20,1.3,1,'#e0b040'],['e',16,22,1.2,1,'#e0b040'],['e',21,22,3,2.2,'#6a6272'],['e',21,21.6,0.9,0.8,'#e0b040']]],
  schmiede:[[['l',8,24,20,13,0.8,'#5a5660'],['l',11,25,22,15,0.8,'#5a5660'],['l',20,13,25,11,0.8,'#7a7680'],['l',22,15,26,14,0.8,'#7a7680']],[['e',16,18,5.5,5.5,'#8a8a96'],['e',16,19,3,3.6,null],['r',13,21,6,4,null]],
   [['r',9,19,9,4,'#c89a3a'],['r',18,21,8,3.4,'#a87a2a'],['r',15,15,9,4,'#e0b858']],[['e',15,21,6,3.6,'#2a2228'],['e',13,20,1.6,1.2,'#ff8a20'],['e',17,22,1.4,1,'#ffd060'],['e',19,19.6,1,0.8,'#ff8a20']]],
  frostbau:[[['l',10,24,13,13,1.4,'#bfe8ff'],['l',16,25,18,15,1.2,'#8ad0f8'],['l',21,24,24,17,1.2,'#e0f4ff']],[['l',21,20,25,17,1,'#8ab0d0'],['l',21,20,25,23,1,'#8ab0d0'],['e',15,20,6,2.6,'#8ab0d0'],['e',11.6,19.4,0.7,0.7,'#102030']],
   [['e',16,22,8,3.4,'#e8f4ff'],['e',13,19,4,3,'#ffffff'],['e',19,20,3,2.4,'#f0f8ff']],[['l',16,14,16,11,0.8,'#e8f4ff'],['e',16,19,5.5,4.5,'#7a9ac0'],['r',10.5,19,11,3.5,'#7a9ac0'],['r',12,19.6,8,1.2,'#0c1830']]],
  sternwarte:[[['r',10,17,12,6,'#f0e6cc'],['e',10,20,1.8,3,'#d8c8a0'],['e',22,20,1.8,3,'#d8c8a0'],['l',12,19,19,19,0.4,'#8a7a5a'],['l',12,21,17,21,0.4,'#8a7a5a']],[['e',16,19,5.5,5.5,'#c8a040'],['e',16,19,3.8,3.8,'#a8e0ff'],['e',14.6,17.6,1,1,'#ffffff']],
   [['e',16,23,4,1.6,'#d8c8a0'],['r',14.6,16,3,7,'#f0e8d0'],['e',16,14.4,1.2,1.8,'#ffd060']],[['e',16,19,6,6,'#c8a040'],['e',16,19,4.4,4.4,null],['l',10,19,22,19,0.6,'#c8a040'],['l',16,13,16,25,0.6,'#c8a040'],['e',16,19,1.2,1.2,'#e0c060']]],
  thron:[[['r',10,19,12,4,'#c8a040'],['l',11,19,10,14,1,'#c8a040'],['l',16,19,16,13,1,'#c8a040'],['l',21,19,23,15,1,'#c8a040'],['e',16,21,1,1,'#e03040']],[['l',8,25,18,15,1,'#b8b8c8'],['l',14,22,17,25,0.9,'#c8a040'],['l',21,13,25,10,1,'#b8b8c8']],
   [['e',16,22,7,3,'#4a444c'],['e',13,21,1.2,0.9,'#ff5a30'],['e',18,22.6,1,0.8,'#ffb040'],['e',20,20.6,0.8,0.6,'#ff5a30']],[['e',14,23,3,1.2,'#a87a2a'],['r',13.4,18,1.4,4,'#c8a040'],['e',14,16,3.4,2.6,'#c8a040'],['e',21,23,3,1.2,'#7a1420']]]};
 for(const b in ADD)BIO_DECO[b]=(BIO_DECO[b]||[]).concat(ADD[b].map(mk));})();
function drawBioDeco(m,x,y,h,X,Y){if(m.def.haus||m.def.boss||h%61===7)return;const L=BIO_DECO[m.def.biome||'tal'];if(!L||!L.length)return;const d=(h>>>9)%44;if(d<L.length)g.drawImage(L[d],X,Y);}
