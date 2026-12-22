/* ---------------- Sprites ---------------- */
/* ---------------- Figuren (handgezeichnet, 32x32) ---------------- */
function outline(x,w,h){const d=x.getImageData(0,0,w,h);const a=d.data;const o=new Uint8ClampedArray(a);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(a[k+3]>40)continue;let n=false;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+dx,jj=j+dy;if(ii<0||jj<0||ii>=w||jj>=h)continue;if(a[(jj*w+ii)*4+3]>160){n=true;break;}}
    if(n){o[k]=26;o[k+1]=28;o[k+2]=44;o[k+3]=255;}}
  d.data.set(o);x.putImageData(d,0,0);}
function C32(fn,w=32,h=32){const [c,x]=cnv(w,h);fn(x);outline(x,w,h);c._hd=true;return c;}
function fov(x,cx,cy,rx,ry,base,hi,lo,clip){for(let j=Math.floor(cy-ry);j<=Math.ceil(cy+ry);j++)for(let i=Math.floor(cx-rx);i<=Math.ceil(cx+rx);i++){
  const dx=(i+.5-cx)/rx,dy=(j+.5-cy)/ry;if(dx*dx+dy*dy>1)continue;if(clip&&!clip(i,j))continue;const l=-dx*.55-dy*.8;let c=base;
  if(hi&&l>0.5)c=hi;else if(lo&&l<-0.45)c=lo;else if(hi&&l>0.28&&((i+j)&1))c=hi;else if(lo&&l<-0.22&&((i+j)&1))c=lo;px(x,c,i,j);}}
function ftri(x,ax,ay,bx,by,cx,cy,col){const mnx=Math.floor(Math.min(ax,bx,cx)),mxx=Math.ceil(Math.max(ax,bx,cx)),mny=Math.floor(Math.min(ay,by,cy)),mxy=Math.ceil(Math.max(ay,by,cy));
  const s=(px1,py1,px2,py2,px3,py3)=>(px1-px3)*(py2-py3)-(px2-px3)*(py1-py3);
  for(let j=mny;j<=mxy;j++)for(let i=mnx;i<=mxx;i++){const X=i+.5,Y=j+.5;const d1=s(X,Y,ax,ay,bx,by),d2=s(X,Y,bx,by,cx,cy),d3=s(X,Y,cx,cy,ax,ay);
    const neg=d1<0||d2<0||d3<0,pos=d1>0||d2>0||d3>0;if(!(neg&&pos))px(x,col,i,j);}}
function fline(x,ax,ay,bx,by,col,w=1){const n=Math.max(Math.abs(bx-ax),Math.abs(by-ay))*2+1;for(let k=0;k<=n;k++){const t=k/n;px(x,col,Math.round(ax+(bx-ax)*t),Math.round(ay+(by-ay)*t),w,w);}}
const SKN={b:'#f2c49a',h:'#ffdcb8',l:'#d49a70',d:'#b07850'};
function eye2(x,ex,ey,lookX=0){px(x,'#3a2418',ex,ey,2,1);px(x,'#ffffff',ex,ey+1,2,2);px(x,'#2b4a8a',ex+(lookX>0?1:0),ey+1,1,2);px(x,'#10142a',ex+(lookX>0?1:0),ey+2,1,1);px(x,'#ffffff',ex+(lookX>0?1:0),ey+1,1,1);
  if(lookX===0){px(x,'#2b4a8a',ex,ey+1,2,2);px(x,'#10142a',ex+1,ey+2,1,1);px(x,'#10142a',ex,ey+2,1,1);px(x,'#ffffff',ex,ey+1,1,1);}}
// ---- Held: der Aschewanderer ----
const HC={hair:'#c8ccd8',hairH:'#f0f2f8',hairL:'#8a90a4',hairD:'#5a6078',jac:'#2f6070',jacH:'#4a8a98',jacL:'#1e3e4a',jacD:'#142a34',trim:'#d9a23a',trimH:'#ffcd75',
  scarf:'#e0582a',scarfH:'#ff8a4a',scarfL:'#a83420',belt:'#6b4423',beltH:'#8a5a2b',pant:'#3a3040',pantL:'#2a2230',boot:'#5a3a22',bootH:'#7a5432',strap:'#2a1a10',glove:'#7a4a2a'};
function heroLeg(x,lx,top,bot,dark){px(x,dark?HC.pantL:HC.pant,lx,top,3,bot-top-2);px(x,dark?'#3a2414':HC.boot,lx,bot-3,3,4);px(x,dark?'#4a3018':HC.bootH,lx,bot-3,3,1);px(x,HC.strap,lx,bot-1,3,1);px(x,'#1a1008',lx,bot,3,1);}
function heroArm(x,ax,ay,len){px(x,HC.jac,ax,ay,3,len);px(x,HC.jacH,ax,ay,1,len);px(x,HC.jacL,ax+2,ay,1,len);px(x,HC.trim,ax,ay+len-1,3,1);px(x,HC.glove,ax,ay+len,3,2);px(x,SKN.b,ax+1,ay+len+1,1,1);px(x,'#5b6273',ax,ay,3,2);px(x,'#9aa3b5',ax,ay,3,1);px(x,'#e4e8ee',ax,ay,1,1);px(x,HC.trimH,ax+1,ay+1,1,1);}
function heroEye(x,ex,ey){px(x,'#2a1a14',ex,ey,2,1);px(x,'#e0a030',ex,ey+1,2,2);px(x,'#2a1408',ex+1,ey+1,1,2);px(x,'#fff3c4',ex,ey+1,1,1);}
function heroBody(x,b,lp,back){
  px(x,HC.jac,10,18+b,12,8);px(x,HC.jacH,10,18+b,2,8);px(x,HC.jacL,20,18+b,2,8);px(x,HC.jacL,9,25+b,14,1);
  if(!back){px(x,HC.jacD,15,19+b,2,6);for(const yy of [20,23])px(x,HC.trimH,14,yy+b,1,1),px(x,HC.trimH,17,yy+b,1,1);
    fline(x,11,18+b,20,24+b,HC.belt,1);fline(x,11,19+b,20,25+b,HC.beltH,1);px(x,HC.belt,18,21+b,3,3);px(x,HC.beltH,18,21+b,3,1);px(x,HC.trim,19,22+b,1,1);}
  else{px(x,HC.jacD,15,19+b,1,7);}
  px(x,HC.belt,10,24+b,12,1);if(!back)px(x,HC.trim,15,24+b,2,1);px(x,HC.jacL,10,25+b,3,2);px(x,HC.jacL,19,25+b,3,2);px(x,HC.trim,10,26+b,3,1);px(x,HC.trim,19,26+b,3,1);px(x,HC.trimH,10,26+b,1,1);px(x,HC.trimH,19,26+b,1,1);if(!back){px(x,'#4a2e16',11,23+b,2,2);px(x,HC.trim,11,23+b,1,1);}}
function heroFrame(dir,f){return C32(x=>{const b=(f%2)?1:0;const lp=f===1?1:f===3?-1:0;
  if(dir==='down'){
    heroLeg(x,12,25+b,29+b+(lp>0?1:lp<0?-1:0));heroLeg(x,17,25+b,29+b+(lp<0?1:lp>0?-1:0));
    px(x,'#1a1c2c',21,12+b,5,4);px(x,HC.belt,22,12+b,2,4);px(x,HC.beltH,22,12+b,1,4);px(x,HC.trim,21,15+b,4,1);px(x,HC.trimH,21,15+b,1,1);px(x,HC.trimH,22,11+b,2,1);
    heroBody(x,b,lp,false);heroArm(x,7,18+b-lp,5);heroArm(x,22,18+b+lp,5);
    fov(x,15.5,11.5+b,5.5,5.3,SKN.b,SKN.h,SKN.l);
    // Haare: Kappe mit Zacken, Pony zur Seite
    fov(x,15.5,7+b,7.3,5,HC.hair,HC.hairH,HC.hairL,(i,j)=>j<=9+b);
    for(const [a,c,tx,ty] of [[7,8,5,5],[9,6,7,2],[12,5,11,1],[16,5,17,1],[19,6,22,2],[22,8,26,5]])ftri(x,a,c+b,a+4,c+b,tx,ty+b,HC.hair);px(x,HC.hairH,12,2+b,1,2);px(x,HC.hairH,17,2+b,1,2);
    px(x,HC.hairH,11,3+b,3,1);px(x,HC.hairH,16,2+b,2,1);px(x,HC.hairH,9,5+b,2,1);
    ftri(x,9,8+b,19,8+b,10,12+b,HC.hair);px(x,HC.hairL,10,10+b,2,1);px(x,HC.hairD,16,9+b,3,1);
    px(x,HC.hair,9,9+b,2,5);px(x,HC.hairL,9,12+b,2,2);px(x,HC.hair,21,9+b,2,4);px(x,HC.hairL,21,11+b,2,2);
    const y0=11+b;px(x,HC.hairD,12,y0-1,2,1);px(x,HC.hairD,18,y0-1,3,1);px(x,HC.hairD,20,y0-2,1,1);
    heroEye(x,12,y0);heroEye(x,18,y0);px(x,SKN.l,15,y0+2,2,1);px(x,SKN.d,16,y0+2,1,1);px(x,'#8a3a30',14,y0+4,4,1);px(x,'#c06050',15,y0+4,2,1);
    px(x,'#c86a5a',20,y0+2,1,2);px(x,'#e8a080',19,y0+3,1,1);
    if(!HC.ohne){px(x,HC.scarfL,10,16+b,12,3);px(x,HC.scarf,10,16+b,12,2);px(x,HC.scarfH,11,16+b,6,1);px(x,HC.scarfL,14,17+b,1,2);}
    if(!HC.ohne){px(x,HC.scarf,18,18+b,3,5);px(x,HC.scarfH,18,18+b,1,5);px(x,HC.scarfL,18,22+b,3,1);px(x,HC.scarfL,20,19+b,1,3);}
  }else if(dir==='up'){
    heroLeg(x,12,25+b,29+b+(lp>0?1:lp<0?-1:0));heroLeg(x,17,25+b,29+b+(lp<0?1:lp>0?-1:0));
    heroArm(x,7,18+b+lp,5);heroArm(x,22,18+b-lp,5);heroBody(x,b,lp,true);
    fline(x,9,25+b,21,13+b,'#2a1a10',3);fline(x,9,25+b,21,13+b,HC.belt,1);
    fov(x,15.5,9+b,7.2,6.8,HC.hair,HC.hairH,HC.hairL);
    for(const [a,c,tx,ty] of [[7,8,5,5],[9,6,7,2],[12,5,11,1],[16,5,17,1],[19,6,22,2],[22,8,26,5]])ftri(x,a,c+b,a+4,c+b,tx,ty+b,HC.hair);px(x,HC.hairH,12,2+b,1,2);px(x,HC.hairH,17,2+b,1,2);
    for(const [a,c] of [[9,13],[12,14],[16,15],[19,14],[22,12]])ftri(x,a,c+b,a+3,c+b,a+1,c+3+b,HC.hairL);px(x,HC.hairD,15,5+b,1,8);px(x,HC.hairH,11,4+b,3,1);
    if(!HC.ohne){px(x,HC.scarfL,10,16+b,12,3);px(x,HC.scarf,10,16+b,12,2);px(x,HC.scarfH,11,16+b,7,1);}
    px(x,'#1a1c2c',20,7+b,5,7);px(x,HC.belt,21,9+b,2,5);px(x,HC.beltH,21,9+b,1,5);px(x,'#5b6273',19,13+b,6,2);px(x,'#c2c8d4',19,13+b,6,1);px(x,HC.trim,21,6+b,2,3);px(x,HC.trimH,21,6+b,1,1);
  }else{// rechts
    const fx=15+lp*2,bx=15-lp*2;
    heroLeg(x,bx,25+b,29+b,true);
    px(x,HC.jac,11,18+b,10,8);px(x,HC.jacH,11,18+b,2,8);px(x,HC.jacL,19,18+b,2,8);px(x,HC.jacL,10,25+b,12,1);px(x,HC.trimH,19,20+b,1,1);px(x,HC.trimH,19,23+b,1,1);
    px(x,HC.belt,11,24+b,10,1);px(x,HC.belt,12,21+b,3,3);px(x,HC.beltH,12,21+b,3,1);
    heroLeg(x,fx,25+b,29+b);heroArm(x,14-lp*2,18+b,5);
    const y0=11+b;fov(x,17,11.5+b,5,5.3,SKN.b,SKN.h,SKN.l);
    fov(x,14.5,7.5+b,7,5,HC.hair,HC.hairH,HC.hairL,(i,j)=>j<=9+b);
    for(const [a,c,tx,ty] of [[8,9,4,7],[8,6,5,3],[11,5,9,1],[15,5,16,1],[18,6,21,3]])ftri(x,a,c+b,a+4,c+b,tx,ty+b,HC.hair);
    px(x,HC.hair,8,8+b,5,6);px(x,HC.hairL,8,12+b,4,2);px(x,HC.hairD,12,9+b,1,4);px(x,SKN.l,13,11+b,2,3);px(x,SKN.d,13,12+b,1,1);ftri(x,13,8+b,22,8+b,21,10+b,HC.hair);px(x,HC.hairH,13,3+b,4,1);
    px(x,SKN.l,14,y0+1,1,3);px(x,SKN.d,14,y0+2,1,1);
    px(x,HC.hairD,18,y0-1,3,1);px(x,'#2a1a14',19,y0,2,1);px(x,'#e0a030',19,y0+1,2,2);px(x,'#2a1408',20,y0+1,1,2);px(x,'#fff3c4',19,y0+1,1,1);
    px(x,SKN.b,22,y0+2,1,2);px(x,SKN.l,22,y0+3,1,1);px(x,'#c86a5a',17,y0+2,1,2);px(x,'#8a3a30',19,y0+4,3,1);
    if(!HC.ohne){px(x,HC.scarfL,11,16+b,10,3);px(x,HC.scarf,11,16+b,10,2);px(x,HC.scarfH,12,16+b,6,1);}
  }});}
// flatternder Schal (dynamisch)
function drawScarf(X,Y,dir,moving){const n=7,amp=moving?0.55:0.28,sp=moving?11:5;let ax,ay,base;
  if(dir==='down'){ax=X+12;ay=Y+8.5;base=-Math.PI*0.72;}else if(dir==='up'){ax=X+9;ay=Y+9;base=Math.PI*0.5+(moving?0.15:0.05);}
  else if(dir==='right'){ax=X+6;ay=Y+9;base=Math.PI*(moving?0.96:0.78);}else{ax=X+10;ay=Y+9;base=Math.PI*(moving?0.04:0.22);}
  const pts=[[ax,ay]];let a=base;for(let k=1;k<=n;k++){a=base+Math.sin(animT*sp-k*0.9)*amp*(k/n)+(dir==='down'?0:(k/n)*(moving?0:0.25)*(dir==='left'?-1:1));const p=pts[k-1];pts.push([p[0]+Math.cos(a)*1.9,p[1]+Math.sin(a)*1.9]);}
  const R=v=>Math.round(v*2)/2;
  for(let k=0;k<n;k++){const [x1,y1]=pts[k];const w=k<n-2?2:1.5;g.fillStyle='#1a1c2c';g.fillRect(R(x1)-w/2-0.5,R(y1)-w/2-0.5,w+1,w+1);}
  for(let k=0;k<n;k++){const [x1,y1]=pts[k];const w=k<n-2?2:1.5;g.fillStyle=k%2?HC.scarf:HC.scarfL;g.fillRect(R(x1)-w/2,R(y1)-w/2,w,w);g.fillStyle=HC.scarfH;g.fillRect(R(x1)-w/2,R(y1)-w/2,w,0.5);}
  const [ex,ey]=pts[n];g.fillStyle='#ffcd75';g.fillRect(R(ex)-0.5,R(ey)-0.5,1,1);}
const HERO={down:[0,1,2,3].map(f=>heroFrame('down',f)),up:[0,1,2,3].map(f=>heroFrame('up',f)),right:[0,1,2,3].map(f=>heroFrame('right',f))};
HERO.left=HERO.right.map(flip);
/* Edo 21.12.: Kael beginnt ohne Schal. HEROA = mit Schal, HERO0 = ohne; heroSatz() schaltet HERO je nach Spielstand um. */
const HEROA={down:HERO.down,up:HERO.up,right:HERO.right,left:HERO.left};HC.ohne=1;const HERO0={down:[0,1,2,3].map(f=>heroFrame('down',f)),up:[0,1,2,3].map(f=>heroFrame('up',f)),right:[0,1,2,3].map(f=>heroFrame('right',f))};HERO0.left=HERO0.right.map(flip);HC.ohne=0;
function hatSchal(){try{return G.mode==='title'?true:!!(S&&S.flags&&S.flags.schal);}catch(e){return true;}} /* Edo 22.12. 18:50: nur das Titelbild zeigt Kael immer mit Schal. Vorher galt das auch für «Game Over», darum drehte er sich beim Sterben mit Schal, obwohl er noch keinen hatte. */
function heroSatz(){const s=hatSchal()?HEROA:HERO0;if(HERO.down!==s.down)for(const d of ['down','up','left','right'])HERO[d]=s[d];}
const SPR={};
// ---- Alter Waechter ----
function oldFrame(b){return C32(x=>{
  px(x,'#8a5a2b',24,6,2,25);px(x,'#a8743f',24,6,1,25);fov(x,25,5.5,2.6,2.6,'#a8743f','#c89060','#6b4423');px(x,'#38b764',24,4,2,2);px(x,'#a7f070',24,4,1,1);
  for(let j=18;j<31;j++){const w=Math.round(6+(j-18)*0.45);px(x,'#7a8aa8',16-w,j+(j<30?b:0),w*2,1);px(x,'#9aaccc',16-w,j+(j<30?b:0),2,1);px(x,'#55627e',16+w-2,j+(j<30?b:0),2,1);}
  px(x,'#55627e',15,20+b,1,10);px(x,'#c8453a',10,24+b,12,2);px(x,'#e06a5a',10,24+b,12,1);px(x,'#5d3a1a',11,30,4,1);px(x,'#5d3a1a',17,30,4,1);
  px(x,'#7a8aa8',7,19+b,3,5);px(x,SKN.b,7,24+b,3,2);px(x,'#7a8aa8',22,17+b,3,3);px(x,SKN.b,23,16+b,3,3);px(x,SKN.l,23,18+b,3,1);
  fov(x,15.5,10+b,6.2,6.2,SKN.b,SKN.h,SKN.l);px(x,SKN.l,12,5+b,8,1);px(x,SKN.l,13,7+b,6,1);
  px(x,'#d8dae4',9,8+b,3,6);px(x,'#d8dae4',20,8+b,3,6);px(x,'#ffffff',9,8+b,1,4);
  px(x,'#f4f4f4',11,8+b,4,2);px(x,'#f4f4f4',17,8+b,4,2);px(x,'#c8ccd8',11,9+b,4,1);px(x,'#c8ccd8',17,9+b,4,1);
  px(x,'#3a2a20',12,10+b,3,1);px(x,'#3a2a20',17,10+b,3,1);px(x,'#3a2a20',12,11+b,1,1);px(x,'#3a2a20',19,11+b,1,1);
  fov(x,15.5,12.5+b,1.8,1.9,'#e8a882','#f4c0a0','#c07858');px(x,'#f09a8a',10,12+b,2,1);px(x,'#f09a8a',20,12+b,2,1);
  fov(x,15.5,18+b,6.4,6.6,'#f4f4f4','#ffffff','#c8ccd8',(i,j)=>j>=14+b);px(x,'#e4e4ec',11,14+b,10,2);px(x,'#ffffff',12,14+b,3,1);px(x,'#c8ccd8',15,16+b,2,6);
  for(const [a,c] of [[12,19],[14,22],[18,20],[16,24]])px(x,'#d8dae4',a,c+b,1,2);});}
SPR.oldman=oldFrame(0);SPR.oldman2=oldFrame(1);
// ---- Schleim ----
SPR.blob=C32(x=>{fov(x,15.5,20,11,9,'#8f4ec7','#c08af0','#5b2a8a',(i,j)=>j<=28);px(x,'#8f4ec7',6,25,3,3);px(x,'#5b2a8a',6,27,3,1);px(x,'#8f4ec7',23,26,2,2);
  fov(x,15.5,22,6,4,'#7a3ab0',null,null);px(x,'#ffffff',9,13,4,2);px(x,'#ffffff',8,15,2,2);px(x,'#e0c4ff',13,13,2,1);
  for(const ex of [11,18]){fov(x,ex+1.5,18.5,2.4,3,'#ffffff',null,'#d8d0e8');px(x,'#14102a',ex+1,18,2,3);px(x,'#ffffff',ex+1,18,1,1);}
  px(x,'#3a1a4a',14,24,4,1);px(x,'#3a1a4a',13,23,1,1);px(x,'#3a1a4a',18,23,1,1);px(x,'#e05a8a',15,24,2,1);});
// ---- Spucker ----
function spuckFrame(dir){return C32(x=>{const v=DV[dir];
  const snout=()=>{if(dir==='down'){px(x,'#b8502e',12,24,8,6);px(x,'#ef7d57',13,24,6,5);px(x,'#ffa680',13,24,2,4);px(x,'#3a140a',13,28,6,2);px(x,'#6a2418',14,28,4,1);}
    else if(dir==='left'){px(x,'#b8502e',1,15,8,7);px(x,'#ef7d57',2,15,7,6);px(x,'#ffa680',2,15,6,1);px(x,'#3a140a',1,16,2,5);}
    else if(dir==='right'){px(x,'#b8502e',23,15,8,7);px(x,'#ef7d57',23,15,7,6);px(x,'#ffa680',24,15,6,1);px(x,'#3a140a',29,16,2,5);}};
  if(dir==='up'){px(x,'#b8502e',12,3,8,6);px(x,'#3a140a',13,3,6,2);}
  px(x,'#2a6a2a',10,4,3,5);px(x,'#38b764',11,3,2,5);px(x,'#2a6a2a',19,4,3,5);px(x,'#38b764',19,3,2,5);px(x,'#38b764',15,1,2,7);px(x,'#7ae08a',15,1,1,5);
  fov(x,15.5,17,10.5,9.5,'#ef7d57','#ffa680','#b8502e');
  for(const [a,c] of [[8,13],[22,12],[10,21],[21,22],[16,9]]){px(x,'#f4c79a',a,c,2,2);px(x,'#ffe0c0',a,c,1,1);}
  px(x,'#5a3a1a',9,26,4,3);px(x,'#5a3a1a',19,26,4,3);
  if(dir!=='up'){const ox=v[0],oy=v[1];for(const ex of [10,18]){px(x,'#ffffff',ex,13,4,4);px(x,'#14102a',ex+1+ox,14+oy,2,2);px(x,'#ffffff',ex+1+ox,14+oy,1,1);}
    px(x,'#4a1a0a',9,11,5,1);px(x,'#4a1a0a',12,12,2,1);px(x,'#4a1a0a',18,11,5,1);px(x,'#4a1a0a',18,12,2,1);}
  else{px(x,'#d86a48',10,16,12,1);px(x,'#d86a48',12,19,8,1);}
  snout();});}
SPR.spuck={down:spuckFrame('down'),up:spuckFrame('up'),left:spuckFrame('left'),right:spuckFrame('right')};
// ---- Fledermaus ----
function batFrame(w){return C32(x=>{const tips=[[2,4,29,4],[1,13,30,13],[3,23,28,23]][w];const sy=13;
  for(const s of [-1,1]){const sx=s<0?11:20,tx=s<0?tips[0]:tips[2],ty=tips[1];const lowx=s<0?7:24,lowy=w===2?24:19;
    ftri(x,sx,sy,tx,ty,lowx,lowy,'#4a2a5a');ftri(x,sx,sy+3,tx,ty,lowx,lowy,'#3a1e48');fline(x,sx,sy,tx,ty,'#6a4a7a');fline(x,sx,sy+1,(sx+tx)/2,(ty+lowy)/2+1,'#2a1438');}
  fov(x,15.5,15,4.6,5.6,'#4a2a5a','#6a4a7a','#2e1638');ftri(x,11,12,13,4,15,10,'#4a2a5a');ftri(x,20,12,18,4,16,10,'#4a2a5a');px(x,'#c86080',12,7,1,3);px(x,'#c86080',19,7,1,3);
  px(x,'#ff4040',12,13,2,2);px(x,'#ff4040',18,13,2,2);px(x,'#ffc0c0',12,13,1,1);px(x,'#ffc0c0',18,13,1,1);px(x,'#2a1438',14,16,4,1);px(x,'#ffffff',14,17,1,2);px(x,'#ffffff',17,17,1,2);
  px(x,'#6a4a7a',13,18,6,1);px(x,'#2e1638',13,20,2,2);px(x,'#2e1638',17,20,2,2);});}
SPR.bat1=batFrame(0);SPR.batMid=batFrame(1);SPR.bat2=batFrame(2);
// ---- Skelett ----
function skelFrame(f){return C32(x=>{const B='#ece6d6',BH='#ffffff',BL='#b8b0a0';const lp=f?1:-1;
  px(x,B,12,26,2,3+(lp>0?1:0));px(x,B,18,26,2,3+(lp<0?1:0));px(x,BL,11,29+(lp>0?1:0),3,1);px(x,BL,18,29+(lp<0?1:0),3,1);px(x,B,11,28+(lp>0?1:0),3,1);px(x,B,18,28+(lp<0?1:0),3,1);
  px(x,'#4a2a4a',11,22,10,4);px(x,'#6a3a5a',11,22,10,1);for(let i=11;i<21;i+=3)px(x,'#4a2a4a',i,26,2,1);
  px(x,B,15,14,2,9);px(x,BL,16,14,1,9);
  for(let k=0;k<4;k++){const y=15+k*2;px(x,B,11+k%2,y,10-(k%2)*2,1);px(x,BH,11+k%2,y,3,1);px(x,'#3a3030',15,y,2,1);}
  px(x,B,9,15,2,6);px(x,B,21,15,2,6);px(x,BL,9,19,2,1);px(x,B,8,21,3,2);px(x,B,21,21,3,2);
  fov(x,15.5,8,6,5.8,B,BH,BL);px(x,B,12,12,8,3);px(x,BL,12,14,8,1);for(let i=12;i<20;i+=2)px(x,BH,i,13,1,1);px(x,'#3a3030',13,12,6,1);
  fov(x,12.5,8,1.9,2,'#1a1414');fov(x,18.5,8,1.9,2,'#1a1414');px(x,'#ff4040',12,8,1,1);px(x,'#ff4040',18,8,1,1);px(x,'#ffa0a0',12,7,1,1);px(x,'#ffa0a0',18,7,1,1);
  px(x,'#1a1414',15,10,2,2);px(x,BL,19,3,1,2);px(x,BL,20,5,1,1);});}
SPR.skel=[skelFrame(0),skelFrame(1)];
// ---- Haendler Oswin ----
function merchFrame(m){return C32(x=>{
  px(x,'#5a3a1a',11,29,4,2);px(x,'#5a3a1a',17,29,4,2);px(x,'#4a3a5a',11,27,10,2);
  fov(x,15.5,23,7.6,6.4,'#38b764','#5ad47a','#257a4a');
  px(x,'#efe8d8',11,18,10,11);px(x,'#ffffff',11,18,2,11);px(x,'#c8bca4',19,18,2,11);px(x,'#d8ccb4',13,23,6,3);px(x,'#b8ac94',13,25,6,1);px(x,'#efe8d8',12,17,1,2);px(x,'#efe8d8',19,17,1,2);
  px(x,'#38b764',6,18,3,6);px(x,'#5ad47a',6,18,1,6);px(x,SKN.b,6,24,3,2);px(x,'#38b764',23,18,3,6);px(x,SKN.b,23,24,3,2);
  fov(x,15.5,11.5,6.4,6,SKN.b,SKN.h,SKN.l);px(x,SKN.l,13,17,6,1);
  fov(x,15.5,6.5,6.8,3.8,'#c8453a','#e86a5c','#8a2a26',(i,j)=>j<=8);px(x,'#8a2a26',8,8,16,2);px(x,'#6a1a16',8,9,16,1);px(x,'#ffcd75',15,2,2,2);
  px(x,'#6b4423',11,9,3,1);px(x,'#6b4423',18,9,3,1);
  if(m===1){px(x,'#3a2418',12,11,3,1);px(x,'#3a2418',18,11,3,1);}else{eye2(x,12,10);eye2(x,18,10);}
  fov(x,15.5,13.2,1.7,1.5,'#e8a882','#f4c0a0','#c07858');px(x,'#f09a8a',10,13,2,2);px(x,'#f09a8a',20,13,2,2);
  px(x,'#6b4423',11,15,10,2);px(x,'#8b5a2b',12,15,3,1);px(x,'#8b5a2b',17,15,3,1);px(x,'#6b4423',10,16,1,1);px(x,'#6b4423',21,16,1,1);
  if(m===2){px(x,'#5a1818',14,17,4,2);px(x,'#c86060',15,18,2,1);}else px(x,'#9a3a3a',14,17,4,1);});}
SPR.merch=[merchFrame(0),merchFrame(1),merchFrame(2)];

// Boss: Panzerkäfer 32x32
function bossFrame(ls){return hdBuild(32,32,x=>{
  [9,15,21].forEach((yy,i)=>{const o=(i%2?ls:-ls);dot(x,'#1a1c2c',1,yy+o,6,2);dot(x,'#1a1c2c',25,yy-o,6,2);dot(x,'#1a1c2c',1,yy+2+o,2,2);dot(x,'#1a1c2c',29,yy+2-o,2,2);});
  ell(x,16,26,7,5,'#3a3a52','#5a5a7a','#22223a','#0f0f1e');dot(x,'#c2c8d4',9,28,3,3);dot(x,'#c2c8d4',20,28,3,3);dot(x,'#1a1c2c',9,31,3,1);dot(x,'#1a1c2c',20,31,3,1);
  dot(x,'#ff4040',12,26,2,2);dot(x,'#ff4040',18,26,2,2);dot(x,'#ffcd75',12,26,1,1);dot(x,'#ffcd75',18,26,1,1);
  ell(x,16,14,12.5,12,'#2f6b8a','#5fa8c8','#1d4560','#0f2230');dot(x,'#0f2230',16,3,1,23);
  dot(x,'#8fd0ea',9,7,3,1);dot(x,'#8fd0ea',8,8,1,3);dot(x,'#8fd0ea',20,7,3,1);dot(x,'#1d4560',10,17,4,3);dot(x,'#1d4560',19,12,4,3);dot(x,'#ffcd75',15,6,3,1);for(let k=0;k<10;k++){const a=7+((k*37)%18),b=5+((k*53)%17);px(x,'#9ad8f0',a*2,b*2,2,1);}});}
const BF=[bossFrame(0),bossFrame(2)];
SPR.boss={down:BF,left:BF.map(f=>rot(f,1)),up:BF.map(f=>rot(f,2)),right:BF.map(f=>rot(f,3))};
function bellyFrame(ls){return hdBuild(32,32,x=>{[6,14,22].forEach((yy,i)=>{const o=(i%2?ls:-ls);dot(x,'#1a1c2c',2,yy+o,5,2);dot(x,'#1a1c2c',25,yy-o,5,2);dot(x,'#1a1c2c',1,yy-2+o,2,2);dot(x,'#1a1c2c',29,yy-2-o,2,2);});
  ell(x,16,16,12,12.5,'#d98a55','#f4c79a','#b0623a','#3a1e12');for(const yy of [9,13,17,21,25])dot(x,'#b0623a',8,yy,16,1);dot(x,'#ffffff',10,6,3,1);});}
SPR.belly=[bellyFrame(0),bellyFrame(2)];
// Icons
const HEARTF=mk(['.kk.kk..','krrkrrk.','krwrrrk.','krrrrrk.','.krrrk..','..krk...','...k....']);
const HEARTH=mk(['.kk.kk..','krrkEEk.','krwkEEk.','krrkEEk.','.krkEk..','..kEk...','...k....']);
const HEARTE=mk(['.kk.kk..','kEEkEEk.','kEEEEEk.','kEEEEEk.','.kEEEk..','..kEk...','...k....']);
SPR.rupee=mk(['..kk..','.kglk.','kglggk','kgglgk','kggggk','kggggk','.kggk.','..kk..']);
SPR.rupee5=mk(['..kk..','.kryk.','kryrrk','krryrk','krrrrk','krrrrk','.krrk.','..kk..']);
SPR.key=mk(['.kkk...','kyyyk..','ky.yk..','kyyyk..','.kyk...','.kyk...','.kyyk..','.kyk...','.kyyk..','.kk....']);
SPR.bossKey=mk(['..kkkk....','.kyyyyk...','kyykkyyk..','kykrrkyk..','kyykkyyk..','.kyyyyk...','..kyyk....','..kyyk....','..kyykk...','..kyyyyk..','..kyyk....','..kyyyk...','..kyyk....','...kk.....']);
SPR.bow=mk(['......kk........','.....kmmk.......','....kmk.kw......','...kmk...kw.....','...kmk....kw....','..kmk......w....','..kMk......w....','..kMk......w....','..kmk......w....','...kmk....kw....','...kmk...kw.....','....kmk.kw......','.....kmmk.......','......kk........']);
SPR.sword=mk(['..............kk','.............kwk','............kwnk','...........kwnk.','..........kwnk..','.........kwnk...','........kwnk....','...kk..kwnk.....','...kyk.wnk......','....kyykk.......','.....kyyk.......','....kmkyyk......','...kmk..kk......','..kmk...........','..kk............']);
SPR.hc=mk(['..kkk...kkk.....','.krrrk.krrrk....','krwwrrkrrrrrk...','krwrrrrrrrrrk...','krrrrrrrrrrRk...','.krrrrrrrrRk....','..krrrrrrRk.....','...krrrrRk......','....krrRk.......','.....kRk........','......k.........']);
SPR.arrows=hdBuild(10,10,x=>{for(let k=0;k<3;k++){dot(x,'#1a1c2c',1+k*3,1,1,8);dot(x,'#a8743f',1+k*3,2,1,6);dot(x,'#c2c8d4',1+k*3,0,1,2);dot(x,'#f4f4f4',1+k*3,8,1,2);}});
const ARROW=hdBuild(14,5,x=>{dot(x,'#a8743f',2,2,9,1);dot(x,'#6b4423',2,3,9,1);dot(x,'#c2c8d4',11,1,1,3);dot(x,'#e4e8ee',12,2,2,1);dot(x,'#f4f4f4',0,1,3,1);dot(x,'#f4f4f4',0,3,3,1);px(x,'#ffffff',24,4,2,1);px(x,'#8a5a2b',6,5,16,1);});
SPR.arrow={right:ARROW,down:rot(ARROW,1),left:rot(ARROW,2),up:rot(ARROW,3)};
SPR.potion=mk(['','','......kkkk......','......kmmk......','.......kk.......','......knnk......','.....kwnnnk.....','....kwrrrrrk....','...kwrrorrrrk...','...krrorrrrRk...','...krrrrrrrRk...','...krrrrrrRRk...','....kRRRRRRk....','.....kkkkkk.....']);
SPR.lantern=mk(['','','.......kk.......','......k..k......','.....kkkkkk.....','....kMMMMMMk....','....kykyykyk....','....kyoyyoyk....','....kyyooyyk....','....kyyyyyyk....','....kMMMMMMk....','.....kkkkkk.....']);
SPR.boots=mk(['','','','....kkkk........','....kmmk........','....kmmk........','....kmmk..kkkk..','....kmmMk.kmmk..','....kmmmMkkmmk..','....kmmmmmMmmMk.','...kMMMMMMMMmmmk','...kkkkkkkkMMMMk','...........kkkkk']);
SPR.shield=mk(['','','...kkkkkkkkkk...','..kmmmMnnMmmmk..','..kmmmMnnMmmmk..','..kmmmMnnMmmmk..','..knnnnnnnnnnk..','..kmmmMnnMmmmk..','...kmmMnnMmmk...','....kmMnnMmk....','.....kMnnMk.....','......kkkk......']);
SPR.amulet=mk(['','','...k........k...','....k......k....','.....k....k.....','......k..k......','.......yy.......','......kyyk......','.....kyCCyk.....','.....kyCcyk.....','......kyyk......','.......kk.......']);
SPR.jar=mk(['','','','','....kkkkkk......','....kOOOOk......','...kooooook.....','..kooyyyyook....','..koooooooOk....','..kooooooOOk....','...kooooOOk.....','....kkkkkk......']);
SPR.book=mk(['','','','','','..kkkkkkkkkkk...','.kuuuuuuuuuuuk..','.kuuyyyyyuuuuk..','.kuuuuuuuuuuuk..','.kUUUUUUUUUUUk..','.kwwwwwwwwwwwk..','..kkkkkkkkkkk...']);
SPR.plant=mk(['','....k...k.......','...kgk.kgk......','...kggkggk..k...','....kgggk..kgk..','..k..kgkk.kggk..','.kgk.kgk.kgk....','..kgkkgkkgk.....','....kgggk.......','...kkkkkkk......','...kOOOOOk......','....kOOOk.......','....kkkkk.......']);
SPR.arrows10=hdBuild(16,16,x=>{for(let k=0;k<4;k++){const X=3+k*3;dot(x,'#1a1c2c',X,3,1,11);dot(x,'#a8743f',X,5,1,7);dot(x,'#c2c8d4',X,2,1,3);dot(x,'#f4f4f4',X-1,12,3,2);}dot(x,'#6b4423',2,8,13,2);dot(x,'#a8743f',2,8,13,1);});

const WHITE=new Map();function whiteOf(c){let w=WHITE.get(c);if(!w){const [n,x]=cnv(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);n._hd=c._hd;WHITE.set(c,n);w=n;}return w;}
const TINT=new Map();function tintOf(c,col){const key=col;let m=TINT.get(c);if(!m){m={};TINT.set(c,m);}if(!m[key]){const [n,x]=cnv(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);n._hd=c._hd;m[key]=n;}return m[key];}
let RIM=null;
function rimDraw(img,x,y,flipX){if(!RIM||!img)return;g.save();g.globalAlpha=RIM.a;g.drawImage(tintOf(img,RIM.c),x+RIM.dx*(flipX?-1:1),y+RIM.dy);g.restore();}
function drawSpr(img,cx,by,sx,sy,rot,flipX,white){g.save();g.translate(Math.round(cx),Math.round(by));if(rot)g.rotate(rot);g.scale(sx*(flipX?-1:1),sy);
  if(!white)rimDraw(img,-Math.floor(LW(img)/2),-LH(img),flipX);g.drawImage(white?whiteOf(img):img,-Math.floor(LW(img)/2),-LH(img));g.restore();}
function shadow(cx,cy,w,a=1){if(!(w>0.5))return;g.fillStyle=`rgba(0,0,0,${.16*a})`;g.beginPath();g.ellipse(cx,cy,w/2+1.5,3,0,0,Math.PI*2);g.fill();if(w>3){g.fillStyle=`rgba(0,0,0,${.22*a})`;g.beginPath();g.ellipse(cx,cy,w/2-1,1.8,0,0,Math.PI*2);g.fill();}}