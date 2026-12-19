/* ---------------- Käfer-Wächter-Statue v2 ---------------- */
const P_ST=['#14121c','#22202c','#34323f','#4a4856','#625f6f','#7e7b8c','#a09dad','#c8c5d2'].map(hx3);
const P_EMB=['#3a0408','#7a0e12','#c0281e','#ff6a2a','#ffc070'].map(hx3);
const STATUE=pixArt(32,44,(i,j)=>{const x=i+0.5,y=j+0.5;let v;
  // Horn
  {const t=(10.5-y)/9.5;if(t>=0&&t<=1){const cx=16+Math.sin(t*2.2)*1.6*t;const w=1.7-t*1.2;if(Math.abs(x-cx)<w)return pick(P_ST,0.62-(x-cx)/w*0.25+t*0.15,i,j,0.3);
    for(const s of [-1,1]){if(Math.abs(y-6.2)<0.7&&Math.abs(x-(cx+s*2))<0.9)return pick(P_ST,0.5,i,j);}}}
  // Augen
  for(const s of [-1,1]){const d=Math.hypot(x-(16+s*2.9),y-12.4);if(d<1.35){return pick(P_EYE,0.88-d*0.25,i,j,0.2);}}
  // Kopf
  if((v=ellV(i,j,16,12.6,5.2,3.4))!=null)return pick(P_ST,v,i,j,0.4);
  // Zangen
  for(const s of [-1,1]){const d=segDist(x,y,16+s*3.2,15,16+s*5.2,17.6),d2=segDist(x,y,16+s*5.2,17.6,16+s*3.4,19.6);if(d<1.2||d2<1)return d2<1&&Math.hypot(x-(16+s*3.4),y-19.6)<1?pick(P_ST,0.85,i,j):pick(P_ST,0.22+(d<1.2?0.1:0),i,j,0.3);}
  // Vorderbeine erhoben
  for(const s of [-1,1]){const a=[16+s*6.5,17.2],k=[16+s*10.2,13.4],c=[16+s*9.6,9.6];const d1=segDist(x,y,a[0],a[1],k[0],k[1]),d2=segDist(x,y,k[0],k[1],c[0],c[1]);
    if(d1<1.25||d2<1)return pick(P_ST,0.5-(d1<1.25?0:0.08)+(y<12?0.1:0),i,j,0.3);if(Math.hypot(x-c[0],y-c[1])<1.3)return pick(P_ST,0.65,i,j);}
  // Halsschild
  if((v=ellV(i,j,16,17.4,7.6,3.9))!=null){if(Math.abs(x-16)<0.6&&y<18.6)v+=0.12;return pick(P_ST,v+0.05,i,j,0.4);}
  // Mittel/Hinterbeine
  for(const s of [-1,1]){for(const [ay,ky,fy] of [[22,23,27.5],[26.5,28,31]]){const d1=segDist(x,y,16+s*7.6,ay,16+s*11,ky),d2=segDist(x,y,16+s*11,ky,16+s*11.6,fy);if(d1<1.05||d2<0.9)return pick(P_ST,0.38,i,j,0.3);}}
  // Flügeldecken
  if((v=ellV(i,j,16,24.6,8.4,6.4))!=null&&y<31){if(Math.abs(x-16)<0.55)return P_ST[0];if(Math.abs(Math.abs(x-16)-4.2)<0.45)v-=0.1;
    const cr=(Math.abs(x-12.5+(y-24)*0.35)<0.45&&y>21&&y<27);if(cr)return pick(P_EMB,0.55+0.2*Math.sin(y*2),i,j,0.3);return pick(P_ST,v,i,j,0.4);}
  // Sockel oben
  if(y>=30&&y<33.5&&x>3&&x<29){let a=0.62;if(y<31)a=0.8;if(y>32.6)a=0.35;if(x<4.2||x>27.8)a-=0.15;return pick(P_ST,a+(hash2(i,j,5)-.5)*0.08,i,j,0.4);}
  // Sockel Block
  if(y>=33.5&&y<42.5&&x>4.5&&x<27.5){const ex=Math.min(x-4.5,27.5-x);let a=0.48-(x-16)*0.012;if(y<34.5)a-=0.12;if(ex<1)a+=x<16?0.12:-0.15;if(y>41.5)a-=0.2;
    // eingemeisseltes Käfersymbol
    const sx=x-16,sy=y-38;const emb=(Math.hypot(sx,sy*1.15)<2.6)||(Math.abs(sx)<0.5&&sy<-2&&sy>-3.6)||(Math.abs(Math.abs(sx)-2.6)<0.5&&Math.abs(sy)<1.6);
    const ring=Math.abs(Math.hypot(sx,sy*1.1)-3.6)<0.45;
    const embE=emb&&!(Math.hypot(sx,sy*1.15)<1.9)&&!(Math.abs(sx)<0.5&&sy<-2&&sy>-3.6)&&!(Math.abs(Math.abs(sx)-2.6)<0.5&&Math.abs(sy)<1.6);
    if(ring)return pick(P_EMB,0.35,i,j);if(emb){if(Math.hypot(sx,sy*1.15)<1.9)return pick(P_ST,0.2,i,j);return pick(P_EMB,0.5+0.15*Math.sin(sx*1.3+sy),i,j,0.3);}
    if(Math.abs(sx)<0.5&&emb===false&&Math.abs(sy)<2.8)return P_ST[0];
    const crk=(Math.abs(x-(24-(y-34)*0.5))<0.45&&y>34&&y<39);if(crk)return pick(P_EMB,0.5,i,j);
    if(x<10&&y>39.5&&hash2(i>>1,j,9)>0.35)return pick(MOSS,0.55+(y<40.5?0.2:0),i,j,0.3);
    return pick(P_ST,a+(hash2(i,j,7)-.5)*0.08,i,j,0.4);}
  if(y>=42.5&&y<44&&x>3&&x<29)return [10,14,20,90];
  return null;});

const BLACK=new Map();function blackOf(c){let w=BLACK.get(c);if(!w){const [n,x]=cnv(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000000';x.fillRect(0,0,c.width,c.height);n._hd=c._hd;BLACK.set(c,n);w=n;}return w;}
function hull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
  for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}
  for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
  up.pop();lo.pop();return lo.concat(up);}
function houseShadow(img,X,Y){const w=LW(img),h=LH(img);const yb=Y+h-1,x0=X+3,x1=X+w-3;
  const WALL=18,RIDGE=27,D=h-RIDGE-1;const dn=isDawn();const len=dn?0.75:1.25;
  const vx=SUN[0]*0.95*len,vy=SUN[1]*0.6*len;const sh=(px,py,z)=>[px+vx*z,py+vy*z];
  const P=[[x0,yb],[x1,yb],[x0,yb-D],[x1,yb-D],sh(x0,yb,WALL),sh(x1,yb,WALL),sh(x0,yb-D,WALL),sh(x1,yb-D,WALL),sh(x0,yb-D/2,RIDGE),sh(x1,yb-D/2,RIDGE)];
  const H2=hull(P);const a=dn?0.2:0.3;
  g.save();for(const [o,al] of [[1.2,a*0.35],[0,a]]){g.fillStyle=`rgba(${dn?'30,30,60':'20,6,30'},${al})`;g.beginPath();H2.forEach(([px,py],i)=>{const cx=px+(px<(x0+x1)/2?-o:o),cy=py+(py>yb-D/2?o:-o);i?g.lineTo(cx,cy):g.moveTo(cx,cy);});g.closePath();g.fill();}
  const ao=g.createLinearGradient(0,yb-1,0,yb+3);ao.addColorStop(0,'rgba(0,0,0,.35)');ao.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=ao;g.fillRect(x0-1,yb-1,x1-x0+2,4);g.restore();}
function castShadow(img,cx,by,dx,dy,alpha,len=1){if(!img||alpha<=0.01)return;const d=Math.abs(dy)<0.22?0.22*(dy<0?-1:1):dy;
  g.save();g.translate(cx,by);g.transform(1,0,-dx*0.95*len,-d*0.6*len,0,0);g.globalAlpha=alpha;g.drawImage(blackOf(img),-LW(img)/2,-LH(img));g.restore();}
const TALL=new Set(['T','b','R','N','X','P','t','C','c','K','J','S','U','p']);
let DEF=null;
OBJ.b=C32(x=>{px(x,'rgba(0,0,0,.24)',5,26,22,4);const pal=['#4fae3c','#7ad45a','#2f7a2a','#b8f080'];
  for(const [a,b,r] of [[16,10,5],[10,14,4.6],[22,14,4.6],[7,20,4],[25,20,4],[13,19,5.2],[19,19,5.2],[16,23,4.2]])leafCluster(x,a,b,r,pal);
  for(const [a,b] of [[11,13],[20,17],[14,22],[23,21]]){px(x,'#c8304a',a,b,2,2);px(x,'#ff90a0',a,b,1,1);}});
const DECO={};
DECO.fern=tile(x=>{const base=[16,29];const fr=[[4,15],[9,8],[16,5],[23,8],[28,15],[7,22],[25,22]];px(x,'rgba(0,0,0,.18)',9,28,14,3);
  for(const [tx,ty] of fr){const n=14;for(let k=0;k<=n;k++){const t=k/n;const X=Math.round(base[0]+(tx-base[0])*t),Y=Math.round(base[1]+(ty-base[1])*t-Math.sin(t*Math.PI)*2.5);px(x,'#1d5e2a',X,Y);
    if(k%2===1&&k<n){const sz=Math.max(1,Math.round(3*(1-t)));const dx=tx<16?-1:1;px(x,'#3e9a36',X-sz,Y-1,sz,1);px(x,'#5cbf52',X+1,Y-1,sz,1);px(x,'#2a7a2a',X-sz,Y,1,1);}}px(x,'#8ad86a',tx,ty,1,1);}});
DECO.mush=C32(x=>{for(const [mx,my,s] of [[12,22,1],[20,25,0.75],[16,27,0.55]]){const r=5*s;px(x,'#efe6d2',Math.round(mx-r*0.35),Math.round(my),Math.max(2,Math.round(r*0.7)),Math.max(2,Math.round(r*1)));px(x,'#c8bca0',Math.round(mx+r*0.1),Math.round(my),1,Math.max(2,Math.round(r)));
  fov(x,mx,my-0.5,r,r*0.7,'#d03a3a','#f06a5a','#8a1a1a',(i,j)=>j<=my);px(x,'#ffffff',Math.round(mx-r*0.4),Math.round(my-r*0.4),1,1);px(x,'#ffffff',Math.round(mx+r*0.3),Math.round(my-r*0.5),1,1);if(s>0.7)px(x,'#ffffff',Math.round(mx),Math.round(my-r*0.15),2,1);}});
DECO.clover=C32(x=>{for(const [cx,cy] of [[10,20],[19,24],[23,16]]){for(const [dx,dy] of [[-1.6,0],[1.6,0],[0,-1.6]])fov(x,cx+dx,cy+dy,1.8,1.6,'#3e9a36','#6cc85a','#2a6a2a');px(x,'#2a6a2a',cx,cy+1,1,3);}});
DECO.tuft=C32(x=>{const r=rng(5);for(let k=0;k<11;k++){const bx=9+Math.floor(r()*14),hh=6+Math.floor(r()*9),lean=(r()-.5)*5;fline(x,bx,29,bx+lean,29-hh,k%2?'#3e832f':'#5aaa42');px(x,'#9ade6a',Math.round(bx+lean),29-hh,1,1);}});
DECO.daisy=C32(x=>{for(const [cx,cy,c] of [[11,19,'#f4f4f4'],[21,23,'#f4f4f4'],[18,13,'#ffcd75']]){px(x,'#3e832f',cx,cy+2,1,5);px(x,'#3e832f',cx+1,cy+4,2,1);
  for(const [dx,dy] of [[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,-1],[-1,1],[1,1]])px(x,c,cx+dx,cy+dy,1,1);px(x,'#e0a040',cx,cy,1,1);px(x,c==='#ffcd75'?'#c8453a':'#ffcd75',cx,cy,1,1);}});
DECO.stones=C32(x=>{for(const [cx,cy,r] of [[11,24,2.6],[17,26,1.8],[21,21,2.2]])fov(x,cx,cy,r,r*0.75,'#9aa0aa','#d0d4dc','#5b6273');});
DECO.grass=[DECO.fern,DECO.mush,DECO.clover,DECO.tuft,DECO.daisy,DECO.tuft,DECO.stones,DECO.daisy];
// Ruine
DECO.moss=tile(x=>{const r=rng(31);for(let k=0;k<26;k++){const a=6+Math.floor(r()*20),b=8+Math.floor(r()*18);if(inE(a,b,16,17,10,8))px(x,r()<.5?'#3e6a2a':'#5a8a34',a,b,2,1);}for(let k=0;k<5;k++)px(x,'#8ac050',8+Math.floor(r()*16),10+Math.floor(r()*14),1,1);});
DECO.glow=C32(x=>{for(const [mx,my,s] of [[13,24,1],[19,26,0.7],[22,22,0.55]]){const r=4*s;px(x,'#cfe8f0',Math.round(mx-0.5),Math.round(my),2,Math.max(2,Math.round(r)));fov(x,mx,my,r,r*0.7,'#41c6f6','#a8f0ff','#2a7aa8',(i,j)=>j<=my);px(x,'#ffffff',Math.round(mx-r*0.3),Math.round(my-r*0.35),1,1);}});
DECO.pebbles=tile(x=>{for(const [cx,cy,r] of [[9,22,2],[14,25,1.4],[22,19,1.8],[25,24,1.2]])fov(x,cx,cy,r,r*0.75,'#6a5a4c','#8a7a6a','#3e3026');});
DECO.web=tile(x=>{const c='rgba(230,230,240,.55)';for(let k=0;k<5;k++){const a=k*Math.PI/8;fline(x,0,0,Math.cos(a)*26,Math.sin(a)*26,c);}for(const rr of [7,13,19]){for(let a=0;a<=Math.PI/2;a+=0.08)px(x,c,Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr));}});
DECO.webR=flip(DECO.web);
DECO.roots=tile(x=>{for(const [sx,len,sway] of [[6,22,3],[14,14,-2],[23,26,2]]){for(let k=0;k<len;k++){const X=sx+Math.round(Math.sin(k/5)*sway*0.5);px(x,'#3a2a1a',X,k,2,1);px(x,'#5a4028',X,k,1,1);if(k%6===4)px(x,'#3a2a1a',X+(sway>0?2:-1),k+1,1,2);}}});
