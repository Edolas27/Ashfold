/* ---------------- Anzeige ---------------- */
let VS=1,VX=0,VY=0,BIGTXT=false;
function setLayout(w,h){const wide=isTouch?w/h>=1.95:w/h>=1.7; /* Edo 21.12.: Breitformat auch auf dem Handy quer (ab etwa 19,5:9; schmalere Geräte behalten die alte Ansicht) */
  if(wide){LAYOUT='wide';HUDH=0;H=192;W=Math.round(Math.min(2.4,w/h)*192/2)*2;PX0=(W-256)/2;}else{LAYOUT='tall';HUDH=32;H=224;W=256;PX0=0;}
  if(buf.width!==W*2||buf.height!==H*2){buf.width=W*2;buf.height=H*2;g.imageSmoothingEnabled=false;}
  try{if(LC.width!==W*2||LC.height!==H*2){LC.width=W*2;LC.height=H*2;}}catch(e){}}
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);const w=innerWidth,h=innerHeight;setLayout(w,h);
  view.width=Math.round(w*dpr);view.height=Math.round(h*dpr);view.style.width=w+'px';view.style.height=h+'px';
  const portrait=h>w;document.body.classList.toggle('portrait',portrait);document.body.classList.toggle('breit',LAYOUT==='wide');
  let aw=w,ah=h;if(isTouch&&portrait)ah=h*0.6;if(isTouch&&!portrait&&LAYOUT!=='wide')aw=Math.max(w*0.5,w-2*175); /* im Breitformat füllt das Spiel die ganze Höhe, die Knöpfe liegen über den Seitenfeldern */
  const s=Math.min(aw/W,ah/H);VS=s*dpr;BIGTXT=s<3.2;VX=Math.round((w-W*s)/2*dpr);
  VY=Math.round((isTouch&&portrait?Math.max(10,(ah-H*s)/2):(h-H*s)/2)*dpr);vctx.imageSmoothingEnabled=false;}
addEventListener('resize',resize);resize();
if(window.matchMedia&&matchMedia('(pointer: coarse)').matches)enableTouch();
const TXT=[];
const MCTX=document.createElement('canvas').getContext('2d');
let FU=null;function fontUnits(){if(FU)return FU;MCTX.font='100px AshBody';const b=MCTX.measureText('H').actualBoundingBoxAscent/100;MCTX.font='100px AshTitle';const t=MCTX.measureText('H').actualBoundingBoxAscent/100;
  const ok=document.fonts&&document.fonts.check('20px AshBody')&&document.fonts.check('20px AshTitle');const r={b:b||0.6,t:t||0.7};if(ok)FU=r;return r;}
// Schriftgrösse in Buffer-Pixeln (2 pro Spielpixel). Body: Pixelschrift auf ganzzahlige Vielfache ihres Rasters.
function fspec(size,title){if(title&&size>=10)return {px:48,css:'AshTitle',title:true,r:'t'};return {px:BIGTXT?26:30,css:'AshTitle',title:!!title,r:'t'};}
let TS=3;let TLc=null,tlx=null;
function tlBegin(){TS=BIGTXT?2:3;const w=Math.round(W*TS),h=Math.round(H*TS);if(!TLc){TLc=document.createElement('canvas');tlx=TLc.getContext('2d');}if(TLc.width!==w||TLc.height!==h){TLc.width=w;TLc.height=h;}
  tlx.setTransform(1,0,0,1,0,0);tlx.clearRect(0,0,w,h);tlx.imageSmoothingEnabled=false;tlx.setTransform(TS,0,0,TS,PX0*TS,0);}
function tlCover(x,y,w,h,a){if(!tlx)return;tlx.save();tlx.globalCompositeOperation='destination-out';tlx.globalAlpha=Math.max(0,Math.min(1,a==null?1:a));tlx.fillStyle='#000';tlx.fillRect(x,y,w,h);tlx.restore();}
function tw(str,size,title){const f=fspec(size,title);MCTX.font=`${f.px}px ${f.css}`;return MCTX.measureText(str).width/TS;}
const TXC=new Map();
function parseCol(c){const m=/^rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)$/.exec(String(c).replace(/\s/g,''));if(m)return [`rgb(${m[1]},${m[2]},${m[3]})`,Math.max(0,Math.min(1,+m[4]))];return [c,1];}
function textImg(str,f,col,sh){const key=f.css+f.px+'|'+col+'|'+(sh?1:0)+'|'+str;let c=TXC.get(key);if(c)return c;if(TXC.size>600)TXC.clear();
  MCTX.font=`${f.px}px ${f.css}`;const m=MCTX.measureText(str);const asc=Math.ceil(m.actualBoundingBoxAscent||f.px*0.8),des=Math.ceil(m.actualBoundingBoxDescent||f.px*0.2);
  const pad=f.title?3:2;const w=Math.max(1,Math.ceil(m.width)+pad*2),h=asc+des+pad*2+1;const [cv,x]=cnv(w,h);x.font=`${f.px}px ${f.css}`;x.textBaseline='alphabetic';const bx=pad,by=pad+asc;
  if(sh){x.fillStyle=f.title?'#1a0806':'#0c0a14';if(f.title){for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[1,1],[0,2],[1,2],[2,2]])x.fillText(str,bx+dx,by+dy);}else{x.fillText(str,bx+1,by+1);}}
  x.fillStyle=col;x.fillText(str,bx,by);
  const id=x.getImageData(0,0,w,h),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>(f.title?100:120)?255:0;x.putImageData(id,0,0);
  cv._hd=true;cv._asc=asc;cv._pad=pad;TXC.set(key,cv);return cv;}
function text(s,x,y,o={}){const size=o.size||8;const title=o.title!=null?o.title:size>=9;const str=String(s);if(!str)return;let f=fspec(size,title);if(o.maxw){const w0=tw(str,size,title)*(o.k||1);if(w0>o.maxw)o=Object.assign({},o,{k:(o.k||1)*o.maxw/w0});}if(o.k)f=Object.assign({},f,{px:Math.round(f.px*o.k)});const [col,al]=parseCol(o.c||'#f4f4f4');
  const img=textImg(str,f,col,o.sh!==false);const w=(img.width-img._pad*2)/TS;let X=x;if(o.align==='center')X-=w/2;else if(o.align==='right')X-=w;
  const Y=o.mid?y-img.height/TS/2+0.5:y;if(!tlx)tlBegin();const R=v=>Math.round(v*TS)/TS;
  tlx.save();if(al<1)tlx.globalAlpha=al;tlx.drawImage(img,R(X-img._pad/TS),R(Y-img._pad/TS),img.width/TS,img.height/TS);tlx.restore();}
function wrapW(s,maxW,size){const out=[];for(const para of s.split('\n')){let line='';for(const w of para.split(' ')){if(!line)line=w;else if(tw(line+' '+w,size)<=maxW)line+=' '+w;else{out.push(line);line=w;}}out.push(line);}return out;}
function wrap(s,n){const out=[];for(const para of s.split('\n')){let line='';for(const w of para.split(' ')){if(!line)line=w;else if((line+' '+w).length<=n)line+=' '+w;else{out.push(line);line=w;}}out.push(line);}return out;}
function drawReticle(){view.style.cursor=(!isTouch&&MOUSE.on&&G.mode==='play'&&!S.cut&&!S.dialog)?'none':'default';
  if(isTouch||!MOUSE.on||G.mode!=='play'||S.cut||S.dialog)return;const x=Math.round(MOUSE.x*2)/2,y=Math.round((MOUSE.y+HUDH)*2)/2;
  g.save();g.beginPath();g.rect(0,HUDH,PW,PH);g.clip();
  const bow=S.p&&S.p.bow&&S.area!=='shop';const pul=0.5+0.5*Math.sin(animT*6);
  if(bow&&S.p){const px=S.p.x+8,py=S.p.y+10+HUDH,dx=x-px,dy=y-py,l=Math.hypot(dx,dy);if(l>14){g.fillStyle='rgba(255,236,190,.28)';for(let d=10;d<l-5;d+=4){g.fillRect(Math.round((px+dx/l*d)*2)/2,Math.round((py+dy/l*d)*2)/2,0.5,0.5);}}}
  const K='#1a1c2c',C=S.area==='shop'?'#ffcd75':'#f4f4f4';
  for(const [ox,oy,w,h] of [[-4,-0.5,2.5,1],[1.5,-0.5,2.5,1],[-0.5,-4,1,2.5],[-0.5,1.5,1,2.5]]){g.fillStyle=K;g.fillRect(x+ox-0.5,y+oy-0.5,w+1,h+1);}
  for(const [ox,oy,w,h] of [[-4,-0.25,2.5,0.5],[1.5,-0.25,2.5,0.5],[-0.25,-4,0.5,2.5],[-0.25,1.5,0.5,2.5]]){g.fillStyle=C;g.fillRect(x+ox,y+oy,w,h);}
  g.fillStyle=`rgba(255,205,117,${0.5+pul*0.5})`;g.fillRect(x-0.25,y-0.25,0.5,0.5);g.restore();}
function blit(){vctx.fillStyle='#0b0a12';vctx.fillRect(0,0,view.width,view.height);vctx.imageSmoothingEnabled=false;
  vctx.drawImage(buf,VX,VY,Math.round(W*VS),Math.round(H*VS));if(TLc)vctx.drawImage(TLc,VX,VY,Math.round(W*VS),Math.round(H*VS));vctx.textBaseline='top';
  }
