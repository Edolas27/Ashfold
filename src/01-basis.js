'use strict';
/* =========================================================
   ASHFOLD – Top-down-Abenteuer (Prototyp)
   Programmierung: Kowalski und Claude
   ========================================================= */
let W=256,H=224,HUDH=32,PX0=0,LAYOUT='tall';const PW=256,PH=192;
const $=id=>document.getElementById(id);
const view=$('view'),vctx=view.getContext('2d');
const buf=document.createElement('canvas');buf.width=W*2;buf.height=H*2;
const g=buf.getContext('2d');g.imageSmoothingEnabled=false;
const _gdi=g.drawImage.bind(g);
g.drawImage=function(c,a,b,cw,ch,...rest){if(cw===undefined&&c&&c._hd)return _gdi(c,a,b,c.width/2,c.height/2);if(cw===undefined)return _gdi(c,a,b);return _gdi(c,a,b,cw,ch,...rest);};
const FONT="'AshBody', Georgia, serif",FONT_T="'AshTitle', 'AshBody', Georgia, serif";let KB=1.15,KT=1.15;
const DIRS=['up','down','left','right'];
const DV={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
let animT=0;

/* ---------------- Pixel-Helfer ---------------- */
const PAL={k:'#1a1c2c',w:'#f4f4f4',n:'#94b0c2',N:'#566c86',r:'#c8453a',R:'#7a2230',h:'#8b5a2b',s:'#f4c79a',S:'#c98a5a',
u:'#3b5dc9',U:'#29366f',y:'#ffcd75',Y:'#d9a23a',b:'#5d3a1a',m:'#a8743f',M:'#6b4423',o:'#ef7d57',O:'#b8502e',
a:'#8f4ec7',A:'#5b2a8a',i:'#c99af0',v:'#5d275d',V:'#2e1638',g:'#38b764',G:'#257179',l:'#a7f070',c:'#41a6f6',C:'#a8f0ff',e:'#ff4040',E:'#333c57'};
let F=1;
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return [c,x];}
function mkRaw(rows){const w=rows.reduce((a,r)=>Math.max(a,r.length),0);const [c,x]=cnv(w,rows.length);
  rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const p=PAL[r[i]];if(p){x.fillStyle=p;x.fillRect(i,j,1,1);}}});return c;}
// Doppelte Aufloesung: EPX-Glaettung + Licht-/Schattenkanten
function hdUp(src){const w=src.width,h=src.height;const sd=src.getContext('2d').getImageData(0,0,w,h).data;
  const W2=w*2,H2=h*2;const [c,x]=cnv(W2,H2);const out=x.createImageData(W2,H2);const od=out.data;
  const P=(i,j)=>{if(i<0||j<0||i>=w||j>=h)return 0;const o=(j*w+i)*4;return sd[o+3]<128?0:(0x1000000|(sd[o]<<16)|(sd[o+1]<<8)|sd[o+2]);};
  const put=(i,j,v)=>{const o=(j*W2+i)*4;if(!v){od[o+3]=0;return;}od[o]=(v>>16)&255;od[o+1]=(v>>8)&255;od[o+2]=v&255;od[o+3]=255;};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=P(i,j),A=P(i,j-1),B=P(i+1,j),C=P(i-1,j),D=P(i,j+1);
    let e1=p,e2=p,e3=p,e4=p;if(C===A&&C!==D&&A!==B)e1=A;if(A===B&&A!==C&&B!==D)e2=B;if(D===C&&D!==B&&C!==A)e3=C;if(B===D&&B!==A&&D!==C)e4=D;
    put(i*2,j*2,e1);put(i*2+1,j*2,e2);put(i*2,j*2+1,e3);put(i*2+1,j*2+1,e4);}
  const cp=new Uint8ClampedArray(od);const K=(i,j)=>{if(i<0||j<0||i>=W2||j>=H2)return 0;const o=(j*W2+i)*4;if(cp[o+3]<128)return 0;return (cp[o]<40&&cp[o+1]<40&&cp[o+2]<60)?1:2;};
  for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){if(K(i,j)!==2)continue;const o=(j*W2+i)*4;let f=1;
    if(K(i,j-1)!==2)f+=0.16;else if(K(i,j-2)!==2)f+=0.07;
    if(K(i,j+1)!==2)f-=0.2;else if(K(i,j+2)!==2)f-=0.09;
    if(K(i-1,j)!==2)f+=0.05;if(K(i+1,j)!==2)f-=0.07;
    if(f!==1){od[o]=Math.min(255,cp[o]*f);od[o+1]=Math.min(255,cp[o+1]*f);od[o+2]=Math.min(255,cp[o+2]*f);}}
  x.putImageData(out,0,0);c._hd=true;return c;}
function mk(rows){return hdUp(mkRaw(rows));}
function flip(c){const [n,x]=cnv(c.width,c.height);x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);n._hd=c._hd;return n;}
function rot(c,q){if(!q)return c;const w=c.width,h=c.height;const [n,x]=cnv(q%2?h:w,q%2?w:h);x.translate(n.width/2,n.height/2);x.rotate(q*Math.PI/2);x.drawImage(c,-w/2,-h/2);n._hd=c._hd;return n;}
function rng(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function dot(x,c,a,b,w=1,h=1){x.fillStyle=c;x.fillRect(a*F,b*F,w*F,h*F);}
function px(x,c,a,b,w=1,h=1){x.fillStyle=c;x.fillRect(a,b,w,h);}
function ell(x,cx,cy,rx,ry,base,hi,lo,out){const f=F,R0=Math.min(rx,ry)*f;
  for(let j=Math.floor((cy-ry-1)*f);j<=Math.ceil((cy+ry+1)*f);j++)for(let i=Math.floor((cx-rx-1)*f);i<=Math.ceil((cx+rx+1)*f);i++){
    const dx=((i+.5)/f-cx)/rx,dy=((j+.5)/f-cy)/ry,d=Math.sqrt(dx*dx+dy*dy);
    if(d<=1){let c=base;const l=-dx*0.7-dy*0.7;const edge=1-1.15/R0;
      if(d>edge)c=out;else if(l>0.45)c=hi;else if(l<-0.45)c=lo;else if(f>1&&l>0.22&&((i+j)&1))c=hi;else if(f>1&&l<-0.22&&((i+j)&1))c=lo;
      x.fillStyle=c;x.fillRect(i,j,1,1);}}}
function tile(fn){F=2;const [c,x]=cnv(32,32);fn(x);F=1;c._hd=true;return c;}
function hdBuild(w,h,fn){F=2;const [c,x]=cnv(w*2,h*2);fn(x);F=1;c._hd=true;return c;}
const LW=c=>c._hd?c.width/2:c.width,LH=c=>c._hd?c.height/2:c.height;
const inE=(a,b,cx,cy,rx,ry)=>((a-cx)/rx)**2+((b-cy)/ry)**2<1;
