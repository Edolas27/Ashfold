/* ---------------- Bäume & Steine v2 (Pixel-Generator) ---------------- */
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function hx3(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];}
function hash2(i,j,s){let h=(i*374761393+j*668265263+s*982451653)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return (h^(h>>>16))/4294967296;}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function pixArt(w,h,fn,post){const [c,x]=cnv(w,h);const id=x.createImageData(w,h),d=id.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const col=fn(i,j);if(col){const k=(j*w+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=col.length>3?col[3]:255;}}
  x.putImageData(id,0,0);if(post)post(x);outline(x,w,h);c._hd=true;return c;}
const pick=(pal,v,i,j,dz=0.6)=>{const t=Math.max(0,Math.min(0.999,v+(B4[(j&3)*4+(i&3)]/16-0.47)*(dz/pal.length)));return pal[Math.floor(t*pal.length)];};

const LEAF={oak:['#0f2a1c','#173f26','#215a2e','#2f7a36','#4c9e44','#7cc25a','#b2e07c'].map(hx3),
  apple:['#132e1c','#1e4a28','#2c6630','#428a38','#64ac46','#94cc5e','#c8e888'].map(hx3),
  pine:['#0c2422','#133630','#1b4c3c','#266448','#367e56','#5aa26c'].map(hx3)};
const BARK=['#2a1a10','#40281a','#5a3a22','#76502e','#94683c'].map(hx3);
function treeV2(kind,seed){const W=40,H=52,cx=20,r=rng(seed);const pal=LEAF[kind];
  // Laubbüschel
  const cl=[];
  if(kind!=='pine'){const lobes=[[20,9,7],[13,14,7],[27,14,7],[20,17,8],[10,22,5.5],[30,22,5.5],[15,25,6.5],[25,25,6.5],[20,27,5.5]];
    for(let k=0;k<85;k++){const L=lobes[Math.floor(r()*lobes.length)];const a=r()*Math.PI*2,d=Math.sqrt(r())*L[2];const x0=L[0]+Math.cos(a)*d,y0=L[1]+Math.sin(a)*d*0.9;cl.push([x0,y0,3.1+r()*1.6]);}
    cl.sort((a,b)=>a[1]-b[1]);}
  const fruit=[];
  if(kind==='apple')for(let k=0;k<8;k++)fruit.push([Math.round(9+r()*22),Math.round(9+r()*20)]);
  const trunkW=j=>j<44?2.6+(j-30)*0.04:2.9+(j-44)*0.85;
  return pixArt(W,H,(i,j)=>{
    // Blätter
    if(kind==='pine'){for(let t=4;t>=0;t--){const top=2+t*6.5,bot=top+11+t*0.6,hw=4+t*3.1;if(j<top||j>bot+1.5)continue;
        const f=(j-top)/(bot-top);const sc=Math.sin((i-cx)*1.3+t)*0.9;const w2=hw*Math.min(1,f*1.05);if(Math.abs(i-cx)>w2||j>bot+sc*0.7+Math.abs(i-cx)*0.08)continue;
        const lx=(i-cx)/(hw+0.01);let v=0.78-lx*0.34-f*0.55+(vnoise(i*1.1,j*1.1,seed)-.5)*0.14;if(j>bot-1.5+sc*0.7)v-=0.3;if(f<0.18)v+=0.1;if(Math.abs(i-cx)<0.8&&f<0.3)v+=0.1;return pick(pal,v,i,j);}}
    else{let hit=-1;for(let k=cl.length-1;k>=0;k--){const c=cl[k];const dx=i-c[0],dy=j-c[1];if(dx*dx+dy*dy<=c[2]*c[2]){hit=k;break;}}
      if(hit>=0){const c=cl[hit];const lx=(i-c[0])/c[2],ly=(j-c[1])/c[2];const gx=(i-cx)/17,gy=(j-19)/15;
        let v=0.56-(lx*0.5+ly*0.62)*0.36-(gx*0.42+gy*0.55)*0.3+(vnoise(i*0.8,j*0.8,seed)-.5)*0.06;
        if(lx<-0.25&&ly<-0.25&&lx*lx+ly*ly>0.25)v+=0.16;if(ly>0.5)v-=0.22;v-=Math.max(0,(j-24)/10)*0.25;
        for(const [fx,fy] of fruit){if(i>=fx&&i<=fx+1&&j>=fy&&j<=fy+1){return hx3(i===fx&&j===fy?'#ff9aa6':j===fy+1&&i===fx+1?'#8a1e2e':'#d63c4a');}}
        return pick(pal,v,i,j);}}
    // Stamm
    const tw=trunkW(j);const top=kind==='pine'?36:28;
    if(j>=top&&j<=49&&Math.abs(i-cx+0.5)<=tw){const t=(i-cx+0.5)/tw;let v=0.62-t*0.42+(vnoise(i*1.5,j*0.35,seed+3)-.5)*0.4;
      if(((i*5+Math.floor(j/3)*2+seed)%6)===0)v-=0.25;if(j<top+5)v-=0.32*(1-(j-top)/5);if(j>46)v-=0.1;
      return pick(BARK,v,i,j);}
    // Bodenschatten
    const sx=(i-cx)/14,sy=(j-49.5)/2.6;if(sx*sx+sy*sy<1)return [10,14,20,64];
    return null;});}

const STONE=['#1e222e','#2e3442','#444c5e','#5e6779','#7c8698','#a2abbb','#cdd4df'].map(hx3);
const MOSS=['#2b5a2c','#3f7a34','#5c9e44','#86c45c'].map(hx3);
function rockV2(seed,o={}){const W=32,H=32,r=rng(seed);const cx=16,cy=19.5,rx=o.rx||12,ry=o.ry||9.5;
  const poly=[];const n=8;for(let k=0;k<n;k++){const a=(k/n)*Math.PI*2+r()*0.35;const rr=0.86+r()*0.2;poly.push([cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr*(Math.sin(a)<0?1.05:0.9)]);}
  const inPoly=(x,y)=>{let c=false;for(let k=0,m=poly.length-1;k<poly.length;m=k++){const [xi,yi]=poly[k],[xj,yj]=poly[m];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;};
  const sites=[[cx-2,cy-5],[cx+5,cy-4],[cx-7,cy-1],[cx+1,cy-1],[cx+8,cy+1],[cx-6,cy+5],[cx+1,cy+5],[cx+7,cy+6],[cx-2,cy-8]].map(([a,b])=>[a+(r()-.5)*3,b+(r()-.5)*2]);
  const val=sites.map(([a,b])=>{const sx=(a-cx)/rx,sy=(b-cy)/ry;let v=0.66-sx*0.28-sy*0.42+(r()-.5)*0.16;if(sy>0.25)v-=0.22;return v;});
  const facet=(i,j)=>{let b=0,bd=1e9;for(let k=0;k<sites.length;k++){const s=sites[k];const d=(i-s[0])**2+((j-s[1])*1.25)**2;if(d<bd){bd=d;b=k;}}return b;};
  const crack=[];let qx=cx+(r()-.5)*4,qy=cy-ry*0.5;for(let k=0;k<8;k++){crack.push((Math.round(qx))+','+Math.round(qy));qx+=r()<.5?1:-0.4;qy+=1;}
  const pebbles=[[cx-rx-1,cy+ry*0.6,1.3],[cx+rx+0.5,cy+ry*0.7,1],[cx+rx*0.45,cy+ry+0.8,0.9]];
  return pixArt(W,H,(i,j)=>{const x=i+0.5,y=j+0.5;
    if(inPoly(x,y)){const f=facet(x,y);let v=val[f]+(vnoise(i*0.9,j*0.9,seed)-.5)*0.07;
      if(!inPoly(x,y-1.2))v+=0.16;if(!inPoly(x+1.2,y)||!inPoly(x,y+1.2))v-=0.12;
      const fr=facet(x+1,y),fd=facet(x,y+1),fl=facet(x-1,y),fu=facet(x,y-1);if(fr!==f&&val[fr]<val[f]||fd!==f&&val[fd]<val[f])v-=0.2;else if(fl!==f&&val[fl]<val[f]||fu!==f&&val[fu]<val[f])v+=0.1;
      if(crack.includes(i+','+j))v=0.05;
      const sy=(sites[f][1]-cy)/ry;if(sy<-0.15&&vnoise(i*0.6,j*0.6,seed+9)>0.4)return pick(MOSS,v*0.9,i,j,0.4);
      return pick(STONE,v,i,j,0.35);}
    for(const [px0,py0,pr] of pebbles){const dd=Math.hypot(i-px0,(j-py0)*1.3);if(dd<pr)return pick(STONE,0.6-(j-py0)*0.25,i,j);}
    const sx=(i-cx)/(rx+1.5),sy=(j-cy-ry*0.7)/3;if(sx*sx+sy*sy<1)return [10,14,20,70];
    return null;});}
const TREE_OAK=treeV2('oak',7),TREE_APPLE=treeV2('apple',9),TREE_PINE=treeV2('pine',13);
const ROCKS=[rockV2(21),rockV2(33,{rx:11,ry:9}),rockV2(47,{rx:12.5,ry:10})];

const TREE1=TREE_OAK,TREE2=TREE_APPLE;