/* ---------------- Kacheln v2 (detailliert, kachelbar) ---------------- */
function pn(x,y,P,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const m=k=>((k%P)+P)%P;
  const a=hash2(m(xi),m(yi),s),b=hash2(m(xi+1),m(yi),s),c=hash2(m(xi),m(yi+1),s),d=hash2(m(xi+1),m(yi+1),s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
const tn=(i,j,sc,s)=>pn(i/sc,j/sc,32/sc,s);
function tileArt(fn,post){const [c,x]=cnv(32,32);const id=x.createImageData(32,32),d=id.data;
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){const col=fn(i,j);if(col){const k=(j*32+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=col.length>3?col[3]:255;}}
  x.putImageData(id,0,0);if(post)post(x);c._hd=true;return c;}
const P_GRASS=['#2c6428','#367630','#428a38','#4e9a3e','#5aa843','#6ab64c','#82c85c','#a4dc78'].map(hx3);
const P_DIRT=['#6e5034','#86643f','#9c784a','#b28c58','#c4a066','#d4b478','#e4ca94'].map(hx3);
const P_PEB=['#4a4650','#6a6670','#8e8a92','#b4b0b4','#dad6d4'].map(hx3);
const P_WATER=['#173a7a','#1d4a92','#2458a8','#2c66b8','#3676c6','#4a8cd4','#7ab4e8','#c4e4fa'].map(hx3);
const P_FLOOR=['#120d0b','#1c1511','#261d17','#30251d','#3b2e24','#48382b','#574434','#6a543f'].map(hx3);
const P_BRICK=['#140f0c','#211812','#2e2219','#3b2c20','#4a3828','#5a4532','#6c543e','#82684e'].map(hx3);
const P_WOOD=['#2e1c10','#462a16','#5e3a1e','#784c28','#925e32','#ac7440','#c48c54'].map(hx3);
const P_CLIFF=['#3a2c24','#4e3c30','#62503e','#78644e','#8e7a60','#a69074','#c0aa8c'].map(hx3);
const P_IRON=['#16181e','#262a34','#3a404c','#565e6c','#7a8494','#a4aebc','#d4dae2'].map(hx3);

function grassBlades(seed,n){const r=rng(seed);const b=[];for(let k=0;k<n;k++)b.push([Math.floor(r()*32),Math.floor(r()*32),2+Math.floor(r()*3),r()<.5?-1:1,r()]);return b;}
function grassTile(seed,flowers){const bl=grassBlades(seed,34);const map=new Map();
  for(const [bx,by,h,ln,t] of bl){for(let k=0;k<h;k++){const x=((bx+(k>=h-1&&h>2?ln:0))%32+32)%32,y=((by-k)%32+32)%32;map.set(x+','+y,k===h-1?2:1);}map.set(((bx+1)%32)+','+((by+1)%32),-1);}
  const fl=[];if(flowers){const r=rng(seed+5);const cols=[['#f4f4f4','#c8ccd8','#ffcd75'],['#ffcd75','#e0a040','#ef7d57'],['#ef7d57','#c8453a','#ffcd75'],['#b8a4f0','#7a68c8','#ffe6a0']];for(let k=0;k<5;k++)fl.push([3+Math.floor(r()*26),3+Math.floor(r()*26),cols[Math.floor(r()*cols.length)]]);}
  return tileArt((i,j)=>{
    for(const [fx,fy,c] of fl){const dx=i-fx,dy=j-fy;if(dx===0&&dy===0)return hx3(c[2]);if(Math.abs(dx)+Math.abs(dy)===1)return hx3(dy===1||dx===1?c[1]:c[0]);if(dx===1&&dy===2||dx===0&&dy===2)return P_GRASS[1];}
    let v=0.48+(tn(i,j,16,seed)-.5)*0.34+(tn(i,j,6,seed+1)-.5)*0.22+(tn(i,j,2,seed+2)-.5)*0.1;
    const m=map.get(i+','+j);if(m===1)v+=0.2;else if(m===2)v+=0.36;else if(m===-1)v-=0.16;
    return pick(P_GRASS,v,i,j,0.5);});}
function pathTile(seed){const r=rng(seed);const peb=[];for(let k=0;k<7;k++)peb.push([1+r()*30,1+r()*30,0.8+r()*1.3]);
  return tileArt((i,j)=>{for(const [px0,py0,pr] of peb){const dx=i+0.5-px0,dy=(j+0.5-py0)*1.25;const d=Math.hypot(dx,dy);if(d<pr){const v=0.62-(dx+dy)/pr*0.3;return pick(P_PEB,v,i,j,0.3);}if(d<pr+0.9&&dy>0.2)return P_DIRT[1];}
    let v=0.55+(tn(i,j,16,seed)-.5)*0.3+(tn(i,j,4,seed+1)-.5)*0.22+(hash2(i,j,seed)-.5)*0.12;
    const rut=tn(i*0.5,j*2,8,seed+3);if(rut>0.72)v-=0.14;
    return pick(P_DIRT,v,i,j,0.55);});}
// Grasrand über dem Weg (Richtung, in die das Gras liegt)
function pathEdge(dir,seed){return tileArt((i,j)=>{const a=dir==='n'?j:dir==='s'?31-j:dir==='w'?i:31-i;const along=dir==='n'||dir==='s'?i:j;
    const depth=2.5+tn(along,0,6,seed)*3.5+(hash2(along,1,seed)>0.75?2:0);
    if(a<depth){let v=0.5+(tn(i,j,4,seed+4)-.5)*0.3;if(a>depth-1.5)v+=0.18;if(hash2(along,a,seed+2)>0.7)v+=0.15;return pick(P_GRASS,v,i,j,0.5);}
    if(a<depth+1.5)return [40,26,14,90];return null;});}
function waterTile(f){const r=rng(91);const wv=[];for(let k=0;k<9;k++)wv.push([r()*32,Math.floor(r()*30)+1,3+Math.floor(r()*3),r()*6]);
  return tileArt((i,j)=>{let v=0.42+(tn(i,j,16,71)-.5)*0.07;
    for(const [wx,wy,w,ph] of wv){const x0=(wx+f*1.5+Math.sin(ph+f)*0.8);const dx=((i-x0)%32+32)%32;if(dx<w){const mid=(w-1)/2;const lift=Math.abs(dx-mid)<mid*0.6?0:1;if(j===wy-1+lift)v=dx>0&&dx<w-1?0.86:0.7;else if(j===wy+lift&&Math.abs(dx-mid)<mid*0.6)v-=0.1;}}
    if(hash2(i,j,f+30)>0.994)v=0.99;
    return pick(P_WATER,v,i,j,0.12);});}
function foamEdge(dir,f){return tileArt((i,j)=>{const a=dir==='n'?j:dir==='s'?31-j:dir==='w'?i:31-i;const along=dir==='n'||dir==='s'?i:j;
    const w=2+Math.sin(along*0.55+f*1.6)*1+tn(along,f,8,9)*1.5;
    if(a<w)return [236,246,252,210];if(a<w+1.2)return [180,216,240,150];if(dir==='n'&&a<w+4)return [10,30,70,70];if(a<w+3&&((along+f)%3===0))return [210,234,248,110];return null;});}
function floorTile(seed){const r=rng(seed);
  const rows=[{y0:0,y1:15,cuts:[0,9+Math.floor(r()*8)+0,24]},{y0:16,y1:31,cuts:[4+Math.floor(r()*4),18+Math.floor(r()*6)]}];
  const shade={};const cr=[];for(let k=0;k<3;k++){let x0=r()*32,y0=r()*32;for(let s=0;s<6;s++){cr.push((Math.floor(x0)&31)+','+(Math.floor(y0)&31));x0+=r()<.5?1:0.3;y0+=r()<.6?1:0;}}
  return tileArt((i,j)=>{const row=j<16?rows[0]:rows[1];const ly=j-row.y0;const cuts=row.cuts;
    let si=-1;for(let k=0;k<cuts.length;k++)if(i>=cuts[k])si=k;let left,right;if(si<0){si=cuts.length-1;left=cuts[si]-32;right=cuts[0];}else{left=cuts[si];right=si+1<cuts.length?cuts[si+1]:cuts[0]+32;}const lx=i-left;const w=right-left;
    const sk=(j<16?'a':'b')+si;if(shade[sk]==null)shade[sk]=(hash2(si,j<16?0:1,seed)-.5)*0.18;
    if(ly===15||lx===w-1||cuts.includes(i)&&false)return pick(P_FLOOR,0.05+(hash2(i,j,seed)>0.8?0.1:0),i,j);
    if(ly===15||lx===w-1)return P_FLOOR[0];
    let v=0.5+shade[sk]+(tn(i,j,8,seed)-.5)*0.18+(hash2(i,j,seed+1)-.5)*0.1;
    if(ly===0||lx===0)v+=0.2;else if(ly===14||lx===w-2)v-=0.18;
    if(cr.includes(i+','+j))v=0.12;
    if(tn(i,j,5,seed+7)>0.76&&(ly>12||lx>w-4))return pick(['#1e3a1c','#2c5226','#3c6a30'].map(hx3),0.5,i,j);
    return pick(P_FLOOR,v,i,j,0.5);});}
function brickTile(seed){const r=rng(seed);const rowsH=[0,8,16,24];const offs=[0,6,2,9];const widths=[13,15,14,12];
  return tileArt((i,j)=>{const ri=Math.floor(j/8),ly=j%8;const off=offs[ri];const bw=widths[ri];const xx=((i+off)%32+32)%32;
    const bi=Math.floor(xx/bw);const lx=xx-bi*bw;const last=Math.floor(31/bw)*bw;const w=bi*bw===last?32-last:bw;const lxx=bi*bw===last?xx-last:lx;
    if(ly===7||lxx===w-1)return P_BRICK[0];
    const bs=(hash2(bi,ri,seed)-.5)*0.2;let v=0.48+bs+(tn(i,j,6,seed)-.5)*0.16+(hash2(i,j,seed+2)-.5)*0.08;
    if(ly===0)v+=0.22;else if(ly===1)v+=0.08;else if(ly===6)v-=0.2;if(lxx===0)v+=0.1;else if(lxx===w-2)v-=0.12;
    if(hash2(bi,ri,seed+5)>0.82&&ly<3&&lxx<3)return P_BRICK[1];
    return pick(P_BRICK,v,i,j,0.5);});}
function wallTopTile(seed){const pts=[];const r=rng(seed);for(let k=0;k<9;k++)pts.push([r()*32,r()*32,(r()-.5)*0.2]);
  const cell=(i,j)=>{let b=0,bd=1e9,b2=1e9;for(let k=0;k<pts.length;k++){for(const ox of [-32,0,32])for(const oy of [-32,0,32]){const d=(i-pts[k][0]-ox)**2+(j-pts[k][1]-oy)**2;if(d<bd){b2=bd;bd=d;b=k;}else if(d<b2)b2=d;}}return [b,Math.sqrt(b2)-Math.sqrt(bd)];};
  return tileArt((i,j)=>{const [c,e]=cell(i+0.5,j+0.5);if(e<1)return P_BRICK[0];let v=0.26+pts[c][2]+(tn(i,j,6,seed)-.5)*0.12;if(e<2)v+=0.08;return pick(P_BRICK,v,i,j,0.4);});}
function cliffTile(cave){return tileArt((i,j)=>{
    if(cave){const dx=(i-15.5)/11.5,dy=(j-24)/17;const d=dx*dx+dy*dy;if(d<1&&j<31){const k=Math.sqrt(d);if(k>0.85)return pick(P_CLIFF,0.2,i,j);return pick(P_FLOOR,Math.max(0,0.18-(1-k)*0.25+(j>26?0.05:0)),i,j);}
      if(d<1.25&&j<31){const up=dy<0;return pick(P_CLIFF,up?0.78:0.4,i,j);}}
    const ri=Math.floor(j/8),off=(ri%2)*7;const xx=(i+off)%32;const bi=Math.floor(xx/11),lx=xx%11,ly=j%8;
    if(ly===7||lx===10)return P_CLIFF[0];
    let v=0.5+(hash2(bi,ri,3)-.5)*0.25+(tn(i,j,5,4)-.5)*0.18;if(ly===0)v+=0.25;else if(ly===6)v-=0.2;if(lx===0)v+=0.1;
    if(j<3){const t=tn(i,0,4,5);if(j<1+t*3)return pick(P_GRASS,0.55+(j===0?0.1:0),i,j);}
    return pick(P_CLIFF,v,i,j,0.5);});}
function bridgeTile(){return tileArt((i,j)=>{if(i<3||i>28){let v=i<3?0.35+(i===1?0.25:0):0.25+(i===29?0.2:0);return pick(P_WOOD,v,i,j);}
    const pl=Math.floor(j/8),ly=j%8;if(ly===7)return P_WOOD[0];
    let v=0.5+(hash2(pl,0,8)-.5)*0.2+(tn(i*0.3,j*3,8,pl+9)-.5)*0.3;if(ly===0)v+=0.2;if(ly===6)v-=0.15;
    if((i===5||i===26)&&(ly===2||ly===4))return hx3(ly===2?'#c2c8d4':'#565e6c');return pick(P_WOOD,v,i,j,0.5);});}
function stairsTile(){return tileArt((i,j)=>{if(i<2||i>29)return pick(P_BRICK,i<2?0.5:0.3,i,j);const s=Math.floor(j/6),ly=j%6;const dark=s*0.12;
    if(ly===0)return pick(P_FLOOR,0.85-dark,i,j);if(ly===1)return pick(P_FLOOR,0.66-dark,i,j);if(ly===5)return P_FLOOR[0];return pick(P_FLOOR,0.48-dark-ly*0.03+(tn(i,j,4,s)-.5)*0.1,i,j);});}
function doorwayTile(){return tileArt((i,j)=>{const fx=Math.min(i,31-i);if(fx<4){let v=0.55+(fx===0?0.15:0)-(fx===3?0.25:0)+(tn(i,j,4,2)-.5)*0.15;return pick(P_BRICK,v,i,j);}
    if(j<4){return pick(P_BRICK,0.5+(j===0?0.2:0)-(j===3?0.2:0),i,j);}const d=Math.min(fx-4,j-4);return pick(P_FLOOR,Math.max(0,0.04+d*0.012-(j/32)*0.04),i,j);});}
function lockedTile(){return tileArt((i,j)=>{const fx=Math.min(i,31-i);if(fx<3||j<3)return pick(P_BRICK,0.55-(fx===2||j===2?0.25:0),i,j);
    const band=(j>=8&&j<=10)||(j>=24&&j<=26);if(band){let v=0.6-(j===10||j===26?0.3:0)+(j===8||j===24?0.2:0);if(i%7===5)return P_IRON[6];return pick(P_IRON,v,i,j);}
    const lx=(i-3)%6;let v=0.5+(tn(i*0.4,j*2,8,(i-3)/6|0)-.5)*0.3;if(lx===0)v=0.15;if(lx===1)v+=0.15;
    const cx=i-15.5,cy=j-17;if(Math.abs(cx)<5&&cy>-5&&cy<5){const e=Math.max(Math.abs(cx)/5,Math.abs(cy)/5);if(e>0.82)return hx3('#6a4a10');let v2=0.6-(cx+cy)*0.06;
      if(Math.hypot(cx,cy+1.5)<1.4||Math.abs(cx)<0.6&&cy>-1&&cy<3)return hx3('#1a1208');return pick(['#7a5410','#a87a1c','#d4a42c','#f0cc58','#fff0a0'].map(hx3),v2,i,j);}
    return pick(P_WOOD,v,i,j,0.5);});}
function shutterTile(){return tileArt((i,j)=>{const bx=(i-1)%6;if(j<2||j>29){return pick(P_IRON,j<2?0.5:0.3,i,j);}
    if(bx<4&&i>0&&i<31){let v=[0.35,0.75,0.6,0.25][bx];if(j%10===4)v-=0.15;return pick(P_IRON,v,i,j);}return pick(P_FLOOR,0.05,i,j);});}
function bossdoorTile(){return tileArt((i,j)=>{const fx=Math.min(i,31-i),fy=Math.min(j,31-j);
    if(fx<3||fy<3){let v=0.6-(fx===2||fy===2?0.25:0)+(fx===0||fy===0?0.15:0);return pick(['#5a3a10','#8a5a18','#b8862c','#e0b448','#fff0a0'].map(hx3),v,i,j);}
    const cx=i-15.5,cy=j-15.5,d=Math.hypot(cx,cy);
    if(d<8.5){if(d>7)return pick(['#5a3a10','#8a5a18','#b8862c','#e0b448','#fff0a0'].map(hx3),0.7-(cx+cy)*0.04,i,j);
      const sk=Math.hypot(cx,cy+1.5)<4.6&&cy<2.5||Math.abs(cx)<2.6&&cy>=2&&cy<5;if(sk){if(Math.hypot(Math.abs(cx)-1.8,cy+1.2)<1.1||Math.abs(cx)<0.6&&cy>1&&cy<2.5)return hx3('#1a0a0a');if(cy>=3&&(Math.round(cx)%2===0))return hx3('#1a0a0a');return pick(['#8a8070','#c4bca8','#ece4d0','#ffffff'].map(hx3),0.6-(cx+cy)*0.06,i,j);}
      return pick(['#2a0a10','#4a1018','#6a1a24'].map(hx3),0.5,i,j);}
    let v=0.5+(tn(i,j,6,3)-.5)*0.2-(cx+cy)*0.01;return pick(['#3a0e14','#5a1620','#7a2230','#9a2e3c','#ba4250'].map(hx3),v,i,j,0.5);});}
function bonesTile(){const base=floorTile(77);return tileArt((i,j)=>{
    const sx=i-15.5,sy=j-10;const skull=Math.hypot(sx,sy*1.1)<5.2&&sy<3||Math.abs(sx)<3&&sy>=2&&sy<5;
    if(skull){if(Math.hypot(Math.abs(sx)-2,sy+0.5)<1.3)return hx3('#120d0b');if(Math.abs(sx)<0.7&&sy>1.8&&sy<3)return hx3('#120d0b');if(sy>=3.6&&Math.round(sx)%2===0)return hx3('#3a3028');return pick(['#6a6050','#968a74','#c4bca4','#e8e0cc','#fffaf0'].map(hx3),0.62-sx*0.05-sy*0.07,i,j);}
    const b1=Math.abs((j-23)-(i-15.5)*0.25)<1.3&&i>5&&i<26,b2=Math.abs((j-23)+(i-15.5)*0.25)<1.3&&i>5&&i<26;const knob=[[5,20.5],[5,25.5],[26,20.5],[26,25.5]].some(([a,b])=>Math.hypot(i-a,j-b)<1.7);
    if(b1||b2||knob)return pick(['#6a6050','#968a74','#c4bca4','#e8e0cc'].map(hx3),0.6-(j-23)*0.12,i,j);
    if(Math.hypot(sx,(sy-4)*1.5)<7||Math.abs(j-24.5)<2&&i>4&&i<27)return [0,0,0,90];
    return null;},x=>{x.globalCompositeOperation='destination-over';x.drawImage(base,0,0);});}
function eyeTile(open){return tileArt((i,j)=>{const cx=i-15.5,cy=j-15.5;const lid=Math.abs(cx)<12&&Math.abs(cy)<(1-(cx/12)**2)*7.5;
    const frame=Math.abs(cx)<13.5&&Math.abs(cy)<(1-(cx/13.5)**2)*9.2;
    if(!frame){if(Math.abs(cy)>9.5&&Math.abs(cy)<11.5&&Math.abs(cx)<11)return pick(['#7a5410','#b8862c','#e0b448','#fff0a0'].map(hx3),cy<0?0.8:0.4,i,j);return null;}
    if(!lid)return pick(P_IRON,0.5-cy*0.04,i,j);
    if(!open){if(Math.abs(cy)<1)return P_IRON[0];return pick(P_IRON,0.5-cy*0.05+(cy<0?0.1:-0.1),i,j);}
    const d=Math.hypot(cx,cy);if(d<4.2){if(d<1.8)return hx3('#120408');if(Math.hypot(cx+1.2,cy+1.2)<1)return hx3('#ffffff');return pick(['#5a0a10','#8a1420','#c8303a','#ff6060'].map(hx3),0.7-d*0.08-(cx+cy)*0.05,i,j);}
    return pick(['#9aa0b0','#c8ccd8','#e8ecf2','#ffffff'].map(hx3),0.75-cy*0.07-d*0.03,i,j);});}

T.grass=[0,1,2,3].map(i=>grassTile(i*977+13,false));T.flower=[0,1].map(i=>grassTile(i*311+7,true));
T.path=[0,1,2].map(i=>pathTile(i*733+5));
const PEDGE={n:pathEdge('n',3),s:pathEdge('s',4),w:pathEdge('w',5),e:pathEdge('e',6)};
T.water=[0,1,2,3].map(f=>waterTile(f));
const FOAM=[0,1,2,3].map(f=>({n:foamEdge('n',f),s:foamEdge('s',f),w:foamEdge('w',f),e:foamEdge('e',f)}));
T.floor=[0,1,2,3,4].map(i=>floorTile(i*5+1));T.bones=bonesTile();
T.wallFace=[0,1].map(v=>brickTile(v*17+5));T.wallTop=[0,1].map(v=>wallTopTile(v*29+7));
T.cliff=cliffTile(false);T.cave=cliffTile(true);T.bridge=bridgeTile();T.stairs=stairsTile();
T.doorway=doorwayTile();T.locked=lockedTile();T.shutter=shutterTile();T.bossdoor=bossdoorTile();
T.eyeOpen=eyeTile(true);T.eyeShut=eyeTile(false);