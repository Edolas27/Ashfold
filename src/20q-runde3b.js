/* ---------------- Runde 3b: Boss-Animationen, einzigartige Fähigkeiten, Drache und Aschenherz neu ---------------- */
function bossPose(e,c,x,y,fl){const w=LW(c),h=LH(c),t=animT,st=e.state;let sx=1-0.012*Math.sin(t*2.6+e.x*0.1),sy=1+0.024*Math.sin(t*2.6+e.x*0.1),rot=0,dx=0;
  if(st==='wind'||st==='aim'){const q=0.5+0.5*Math.sin(t*26);sy*=0.92;sx*=1.07;dx=q-0.5;}else if(st==='charge'){rot=0.11*Math.sign(e.vx||0.001);sx*=1.05;}else if(st==='stun'){rot=0.07*Math.sin(t*9);sy*=0.95;}else if(st==='cast'||st==='spit'){sy*=1.04;sx*=0.98;}else if(st==='walk'||st==='fly'){rot=0.03*Math.sin(t*7);}
  g.save();g.translate(x+w/2+dx,y+h);g.rotate(rot);g.scale(sx,sy);if(!fl)rimDraw(c,-w/2,-h);g.drawImage(fl?whiteOf(c):c,-w/2,-h);g.restore();return true;}
/* Gefahrenfelder: Warnung am Boden, dann Wirkung */
function haz(o){const m=S.map;(m.haz=m.haz||[]).push(Object.assign({t:0,warn:0.8,act:0.45,r:10,dmg:2},o));}
function updateHaz(dt){const m=S.map,P=S.p;if(!m.haz||!m.haz.length)return;const px=P.x+8,py=P.y+12;for(const h of m.haz){const was=h.t<h.warn;h.t+=dt;if(h.kind==='fist'){const k=Math.min(1,h.t/h.dur),q=k<0.5?k*2:2-k*2;h.x=h.x0+(h.x1-h.x0)*q;h.y=h.y0+(h.y1-h.y0)*q;if(P.inv<=0&&Math.hypot(px-h.x,py-h.y)<11)hurtPlayer(2,h.x,h.y);if(k>=1)h.dead=true;continue;}
    if(was&&h.t>=h.warn){if(h.kind==='rock'){S.shake=Math.max(S.shake,0.25);sfx('rockfall');burst(h.x,h.y,'#8b93a3',10,'#5b6273');}else if(h.kind==='geyser'){sfx('geyser');burst(h.x,h.y,'#7ab4e8',12,'#e4f4ff');}else if(h.kind==='flame')sfx('flame');else if(h.kind==='frost'){sfx('frost');burst(h.x,h.y,'#c2e4f4',14,'#ffffff');}}
    if(h.t>=h.warn&&h.t<h.warn+h.act&&!h.hit&&Math.hypot(px-h.x,py-h.y)<h.r){h.hit=1;if(h.kind==='frost'){P.frozen=1.4;sfx('freeze');}else if(P.inv<=0)hurtPlayer(h.dmg,h.x,h.y);else h.hit=0;}
    if(h.t>h.warn+h.act)h.dead=true;}m.haz=m.haz.filter(h=>!h.dead);}
const FIST=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(EL(x,y,16,16,11,10)<1)return (Math.abs(y-13)<0.7&&Math.abs((x-8)%5-2.5)<1.9)?[50,50,58]:pick(rmp('#6c7078'),0.74-(x-16)/22-(y-16)/22,i,j);return null;});
const ROCKF=pixArt(32,32,(i,j)=>{const x=i-16,y=j-16,a=Math.atan2(y,x),r=11+Math.sin(a*3)*2+Math.cos(a*5)*1.2;if(Math.hypot(x,y)>r)return null;return pick(rmp('#8a8694'),0.74-x/26-y/26+hash2(i>>1,j>>1,3)*0.2,i,j);});
function drawHaz(){const m=S.map;if(!m.haz)return;for(const h of m.haz){const X=h.x,Y=h.y+HUDH;if(h.kind==='fist'){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(X,Y+8,7,2.4,0,0,7);g.fill();g.save();g.translate(X,Y);g.rotate(animT*14);g.drawImage(FIST,-8,-8,16,16);g.restore();if(Math.random()<0.6)S.parts.push({x:h.x,y:h.y,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:0.3,c:'#c8c8d0',s:1});continue;}
    const k=Math.min(1,h.t/h.warn),on=h.t>=h.warn,col={rock:'#c8b090',geyser:'#7ab4e8',flame:'#ff8a2a',frost:'#bfe8ff'}[h.kind]||'#ffffff';
    if(!on){g.save();g.globalAlpha=0.35+0.3*Math.sin(animT*22);g.strokeStyle=col;g.lineWidth=1;g.beginPath();g.ellipse(X,Y,h.r*(h.kind==='frost'?2-k:0.4+0.6*k),h.r*0.6*(h.kind==='frost'?2-k:0.4+0.6*k),0,0,7);g.stroke();g.globalAlpha=0.18+0.25*k;g.fillStyle=h.kind==='rock'?'#000000':col;g.beginPath();g.ellipse(X,Y,h.r*k,h.r*0.6*k,0,0,7);g.fill();g.restore();
      if(h.kind==='rock'){const fy=Y-120*(1-k)*(1-k)-6;g.drawImage(ROCKF,X-8,fy-8,16,16);}continue;}
    const q=(h.t-h.warn)/h.act;
    if(h.kind==='rock'){g.drawImage(ROCKF,X-8,Y-12,16,16);}
    else if(h.kind==='geyser'){const hh=46*Math.sin(Math.min(1,q*1.4)*Math.PI*0.5+ (q>0.7?(q-0.7)*3:0));g.fillStyle='rgba(122,180,232,.85)';g.fillRect(X-5,Y-hh,10,hh);g.fillStyle='#e4f4ff';g.fillRect(X-2,Y-hh,3,hh);g.fillStyle='#ffffff';g.beginPath();g.ellipse(X,Y-hh,7,3,0,0,7);g.fill();}
    else if(h.kind==='flame'){drawFlame(X,Y+2,h.x*3);drawFlame(X-3,Y-5,h.x);drawFlame(X+3,Y-9,h.y);shotGlow(X,Y-4,16,'#ff8a2a',0.8);}
    else if(h.kind==='frost'){g.strokeStyle='#ffffff';g.lineWidth=1.2;for(let a=0;a<6;a++){g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a*1.047)*h.r,Y+Math.sin(a*1.047)*h.r*0.6);g.stroke();}shotGlow(X,Y,h.r*1.6,'#bfe8ff',0.7);}}}
/* Einzigartige Fähigkeit je Boss */
function bossAbility(e,dt){const P=S.p,px=P.x+8,py=P.y+12,w=e.hb?e.hb.w:16,cx=e.x+(e.hb?e.hb.x:0)+w/2,cy=e.y+(e.hb?e.hb.y+e.hb.h/2:8),prev=e.pS;e.pS=e.state;if(S.cut||S.dialog||e.hp<=0)return;
  if(e.type==='boss'){if(prev==='charge'&&e.state==='stun'){haz({kind:'rock',x:px,y:py,warn:0.9});for(let k=0;k<(e.rage>1?5:3);k++)haz({kind:'rock',x:28+Math.random()*200,y:36+Math.random()*120,warn:0.7+Math.random()*0.7});sfx('rumble');}return;}
  if(['stun','gone','under','pulled'].includes(e.state))return;e.uT=(e.uT==null?4:e.uT)-dt;if(e.uT>0)return;const rg=e.rage>1;
  if(e.type==='nerida'){haz({kind:'geyser',x:px,y:py,warn:0.9,act:0.6,r:9});for(let k=0;k<(rg?3:2);k++)haz({kind:'geyser',x:Math.max(24,Math.min(232,px+(Math.random()-.5)*90)),y:Math.max(20,Math.min(172,py+(Math.random()-.5)*30)),warn:1.1+k*0.25,act:0.6,r:9});e.uT=rg?3.6:5.2;}
  else if(e.type==='borvak'){haz({kind:'fist',x0:cx-12,y0:cy,x1:px,y1:py,x:cx,y:cy,dur:rg?1.2:1.6});sfx('fist');e.uT=rg?4:6;}
  else if(e.type==='ignar'){const a=Math.atan2(py-cy,px-cx);for(const o of (rg?[-0.35,0,0.35]:[0]))for(let k=1;k<=9;k++)haz({kind:'flame',x:cx+Math.cos(a+o)*k*17,y:cy+Math.sin(a+o)*k*17,warn:0.45+k*0.09,act:0.5,r:9});sfx('erupt');e.uT=rg?4:5.5;}
  else if(e.type==='ysolde'){if(e.state!=='rest'){e.uT=0.2;return;}haz({kind:'frost',x:px,y:py,warn:1.0,act:0.25,r:17});e.uT=rg?4.5:6.5;}
  else if(e.type==='malgrim'){if((e.phase||0)!==0){e.uT=1;return;}for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]].concat(rg?[[0.7,0.7],[-0.7,0.7],[0.7,-0.7],[-0.7,-0.7]]:[]))for(let k=1;k<=8;k++)haz({kind:'flame',x:cx+ux*k*17,y:cy+uy*k*17,warn:0.8+k*0.05,act:0.5,r:9});sfx('roar');e.uT=rg?4.5:6.5;}
  else e.uT=9;}
/* Drache (zwei Flügelbilder) und Aschenherz (dritte Gestalt) */
function dracheNeu(f){const SC=rmp('#3c2a44'),BL=rmp('#a81c2c'),HN=rmp('#d8c8a4'),MB=rmp('#5a1822');const c=pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,37)*0.1;
  if(y>24.6+ax*0.3&&y<27.8+ax*0.15&&ax>2&&ax<7)return ax<5&&y>25.6?WHT:[255,120,30];
  for(const s of [-1,1]){const p=[[48+s*6,20],[48+s*15,10],[48+s*13,0]];for(let k=1;k<3;k++){const d=segDist(x,y,p[k-1][0],p[k-1][1],p[k][0],p[k][1]);if(d<3.4-k*1.1)return pick(HN,0.8-(y)/40,i,j);}}
  if(EL(x,y,48,25,9.5,9)<1){if(Math.abs(y-(22.6+ax*0.3))<1.2&&ax>1&&ax<8)return pick(SC,0.25,i,j);if(Math.abs(y-20)<0.5&&Math.abs((ax)%3-1.5)<0.6)return pick(SC,0.9,i,j);return pick(SC,0.7-dx/20-(y-16)/26+n,i,j);}
  if(y>=30&&y<43&&ax<7-(y-30)*0.12){if(y>32&&y<40){if(Math.abs(y-33)<1.2&&(Math.floor(x)%3!==0))return [246,240,226];if(Math.abs(y-39)<1&&(Math.floor(x+1)%3!==0))return [246,240,226];if(ax<5)return f?[255,170,50]:[60,8,12];}if(y>39.4&&Math.abs(ax-3)<0.8)return [20,8,10];return pick(SC,0.66-dx/16-(y-30)/30+n,i,j);}
  if(ax<5&&y>=42&&y<50)return Math.floor(y)%3===0?pick(BL,0.4,i,j):pick(BL,0.7-dx/12,i,j);
  if(EL(x,y,48,60,13,13)<1){if(ax<7.5)return Math.floor(y)%4===0?pick(BL,0.36,i,j):pick(BL,0.76-dx/18-(y-50)/40,i,j);return (Math.floor(x*0.8+y*0.6)%4===0)?pick(SC,0.4,i,j):pick(SC,0.66-dx/30-(y-50)/40+n,i,j);}
  for(const s of [-1,1]){if(SG(x,y,[[48+s*10,64],[48+s*17,74],[48+s*14,82]])<3.6)return pick(SC,0.6-s*dx/60+n,i,j);for(const k of [-2.6,0,2.6])if(segDist(x,y,48+s*14+k,83,48+s*14+k*1.6,89)<1)return pick(HN,0.8,i,j);}
  const tx=48+Math.sin((y-70)*0.2)*10;if(y>=70&&y<95&&Math.abs(x-tx)<5.5-(y-70)*0.2)return Math.floor(y)%4===0?pick(SC,0.36,i,j):pick(SC,0.62-(x-tx)/12+n,i,j);if(y>=91&&Math.abs(x-tx)<3+Math.abs(y-93)*-0.8+2)return pick(HN,0.7,i,j);
  for(const s of [-1,1]){const u=(x-48)*s;if(u>8&&u<47){const lift=f?10:-6,top=44-(u-8)*0.2-Math.sin((u-8)/39*Math.PI)*(22+lift),bot=58+(f?-4:8)-(u-8)*0.1-Math.abs(((u-8)%9.8)-4.9)*2;if(y>top&&y<bot){if(y<top+2.6||Math.abs((u-8)%9.8)<1.2)return pick(SC,0.66-(y-top)/50,i,j);return pick(MB,0.72-(y-top)/40-u/160+n,i,j);}if(Math.abs(u-46)<1.6&&y>top-7&&y<=top)return pick(HN,0.8,i,j);}}
  return null;},x=>detailPass(x,96,96,{seed:19,spT:150,pat:[{m:isRed,f:P_SCALE},{m:(r,g,b)=>(r+g+b)<200&&b>g,f:P_SCALE}]}));c._ox=-8;c._oy=-16;c._boss=1;return c;}
const DRACHE2=[dracheNeu(0),dracheNeu(1)];
const HERZ=[0,1].map(o=>{const c=pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,dy=y-48,d=Math.hypot(dx,dy*1.05),a=Math.atan2(dy,dx),n=vnoise(i/3,j/3,53),AS=rmp('#4a3c48'),EM=rmp('#c8302a');
  const spike=26+6*Math.max(0,Math.cos(a*7))+n*5;if(d>spike)return null;
  if(o){const ey=Math.abs(dy)<13*Math.sqrt(Math.max(0,1-(dx/20)**2));if(ey){const p=Math.hypot(dx,dy);if(p<4)return [20,6,8];if(p<9)return [255,230,120];if(p<12.5)return [255,120,40];return [250,236,220];}}
  else if(Math.abs(dy-Math.sin(dx*0.3)*1.2)<1.6&&Math.abs(dx)<19)return [24,10,14];
  if(d>21)return (Math.floor(a*9+d)%3===0)?pick(AS,0.3,i,j):pick(AS,0.6-dx/60-dy/60+n*0.3,i,j);
  const crack=Math.abs(Math.sin(a*5+d*0.35+n*3))<0.16;if(crack)return o?[255,170,60]:pick(EM,0.7,i,j);return pick(AS,0.74-dx/50-dy/50+n*0.25,i,j);});c._ox=-8;c._oy=-16;return c;});
function drawMalgrim(e,X,Y,D){const ph=e.phase,st=e.state==='stun';const stars=()=>{for(let k=0;k<3;k++){const a=animT*5+k*2.1;g.fillStyle='#ffcd75';g.fillRect(Math.round((X+16+Math.cos(a)*10)*2)/2,Math.round((Y-4+Math.sin(a)*3)*2)/2,1.5,1.5);}};
  if(ph===0){shadow(X+16,Y+29,24);D(st?MALG_STUN:(e.t<0.45||e.uT<0.5)?MALG_ATK:MALGRIM,X,Y-3);if(st)stars();return;}
  if(ph===1){const fl=Math.floor(animT*5)%2,up=st?0:10+Math.round(Math.sin(animT*5)*2);shadow(X+16,Y+29+(st?0:6),st?24:18);if(!st&&Math.random()<0.5)S.parts.push({x:e.x+16+(Math.random()-.5)*20,y:e.y+20,vx:(Math.random()-.5)*20,vy:20,life:0.4,c:Math.random()<0.5?'#ff8a2a':'#5a1822',s:1});
    D(DRACHE2[st?0:fl],X,Y-3-up);for(let k=0;k<(e.wing||0);k++){g.fillStyle='#ffcd75';g.fillRect(X+10+k*5,Y-22-up,3,3);}if(st)stars();return;}
  const cx=X+16,cy=Y+16,op=e.open,pu=1+0.05*Math.sin(animT*(op?14:5));
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,cy,4,cx,cy,70);gr.addColorStop(0,op?'rgba(255,150,60,.5)':'rgba(160,40,50,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(cx-70,cy-70,140,140);g.restore();
  for(let k=0;k<26;k++){const a=animT*(1.4+(k%4)*0.25)*(k%2?1:-1)+k*0.9,r=(op?44:30)+(k%6)*5,s=2+(k%3);g.fillStyle=k%3?'rgba(74,60,72,.9)':'rgba(230,80,50,.9)';g.save();g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.7);g.rotate(a*2);g.fillRect(-s,-s/2,s*2,s);g.restore();}
  for(let k=0;k<5;k++){const a=animT*0.9+k*1.257,r=op?34:23;g.fillStyle='#2a2630';g.save();g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.75);g.rotate(a+1.57);g.fillRect(-7,-2.5,14,5);g.fillStyle='#e0b040';g.fillRect(-7,-2.5,14,1);g.restore();}
  const img=HERZ[op?1:0],fw=48*pu;g.drawImage(e.inv>0.17?whiteOf(img):img,cx-fw/2,cy-fw/2,fw,fw);
  if(S.flags.aldricOpfer){g.save();g.globalAlpha=0.55+0.2*Math.sin(animT*4);g.drawImage(SPR.oldman,cx-8,cy+26);g.restore();}e.lastImg=null;}
