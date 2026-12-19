/* ---------------- Oswin & Alter Mann v2 ---------------- */
const P_SKIN=['#8a5236','#b07850','#d49a70','#f2c49a','#ffdcb8','#fff0dc'].map(hx3);
const P_HAT=['#2a0a14','#4a1222','#6e1c30','#922a40','#b44054','#d06070'].map(hx3);
const P_VEST=['#3a2808','#5a4210','#8a6a1a','#b8902a','#dcb84a','#f4dc80'].map(hx3);
const P_SHIRT=['#7a7060','#a89c84','#cfc4aa','#ece2cc','#fffaee'].map(hx3);
const P_GINGER=['#4a1c08','#6a2e10','#9a4a1a','#c86a2a','#e8904a','#f8b878'].map(hx3);
const P_ROBE=['#22283a','#323c56','#46526e','#5e6c8a','#7a8aa8','#9aaccc','#c0d0ea'].map(hx3);
const P_BEARD=['#8a8ea0','#aeb2c2','#cdd0dc','#e6e8f0','#ffffff'].map(hx3);
const P_GEM=['#0e3a1c','#1a6a30','#2aa048','#5ad870','#a8f8b0','#ffffff'].map(hx3);
const ellV=(i,j,cx,cy,rx,ry)=>{const dx=(i+0.5-cx)/rx,dy=(j+0.5-cy)/ry;const e=dx*dx+dy*dy;if(e>=1)return null;const z=Math.sqrt(1-e);return 0.5+(-0.5*dx-0.6*dy+0.62*z)*0.42+(e>0.8?-0.08:0);};
function oswinBeard(x,y,m,i,j){const dx=x-16;
  const main=((dx/5.9)**2+((y-15.2)/5.6)**2<1)&&y>15.2;const side=Math.abs(dx)>4.9&&Math.abs(dx)<6.4&&y>11.6&&y<=15.6;
  if(!main&&!side)return null;
  if(m===2&&Math.abs(dx)<1.4&&y>16.7&&y<17.8)return hx3('#3a0a10');
  const r=Math.hypot(dx/5.9,(y-15.2)/5.6);let v=0.66-(y-15.2)*0.045-dx*0.035;if(r>0.82&&y>17)v-=0.14;if(y<16.4&&main)v-=0.12;
  const strand=((dx*1.2-(y-15)*0.55*Math.sign(dx||1))%2.6+2.6)%2.6;if(strand<0.55&&r<0.85)v+=0.13;
  return pick(P_GINGER,v,i,j,0.25);}
function oswinFrame(m){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;let v;
    {const t=(x-19.5)/7;if(t>=0&&t<=1){const fy=5.4-t*5-Math.sin(t*3)*0.8;if(Math.abs(y-fy)<1.15-t*0.5){if(t>0.82)return pick(P_GOLD,0.7,i,j);return pick(['#c8bca0','#ece2cc','#fffaee'].map(hx3),0.55-(y-fy)*0.3+t*0.2,i,j,0.3);}}}
    if((v=ellV(i,j,16,7.8,9.2,1.9))!=null&&y>7)return pick(P_HAT,v-0.1,i,j,0.4);
    if((v=ellV(i,j,16,5.2,5.8,3.6))!=null&&y<7.6){if(Math.hypot(x-19.2,y-6.6)<1.1)return pick(['#1a3a8a','#3a6ae0','#a8d0ff'].map(hx3),0.6-(x-19.2)*0.3-(y-6.6)*0.3,i,j);if(y>6.1)return pick(P_GOLD,0.7-(x-16)*0.04,i,j,0.3);return pick(P_HAT,v+0.1,i,j,0.4);}
    // Kopf rund + Bart
    if((v=ellV(i,j,16,13.2,6.6,5.6))!=null&&y>8.6){
      for(const s2 of [-1,1]){const gx=16+s2*2.8,gy=11.8;const d=Math.hypot(x-gx,(y-gy)*1.1);
        if(d<1.9&&d>1.35)return P_VEST[1];
        if(d<=1.35){if(m===1&&Math.abs(y-gy)<0.55)return P_SKIN[0];if(m!==1&&Math.abs(x-gx)<0.55&&Math.abs(y-gy-0.1)<0.8)return hx3('#1a1020');if(x<gx-0.3&&y<gy-0.3)return hx3('#ffffff');return hx3('#dcecf2');}}
      if(Math.abs(x-16)<0.6&&Math.abs(y-11.6)<0.35)return P_VEST[1];
      if(Math.hypot(x-16,y-13.8)<1.35)return pick(['#a8483a','#d06a58','#f0907a','#ffb8a0'].map(hx3),0.6-(x-16)*0.2-(y-13.8)*0.25,i,j);
      if(Math.hypot(x-11,y-14)<1.1||Math.hypot(x-21,y-14)<1.1)return hx3('#f4a090');
      {const mx=x-16,my=y-15.3;const curl=Math.abs(mx)>4?(Math.abs(mx)-4)*1.1:0;const mm=Math.abs(my+curl);if(Math.abs(mx)<6.6&&mm<1.2-Math.max(0,Math.abs(mx)-5)*0.35&&!(Math.abs(mx)<0.5&&my<-0.3)){
        if(my+curl>0.6&&Math.abs(mx)<4.6)return P_GINGER[0];return pick(P_GINGER,0.95-my*0.2-mx*0.03,i,j,0.2);}}
      {const bd=oswinBeard(x,y,m,i,j);if(bd)return bd;}
      return pick(P_SKIN,v,i,j,0.4);}
    // Bart unterhalb Kopfellipse
    {const bd=oswinBeard(x,y,m,i,j);if(bd)return bd;}
    // Arme
    for(const s2 of [-1,1]){const sx0=16+s2*7.2,sy0=19.2,ex=16+s2*9.4,ey=22.4,hx=16+s2*6.6,hy=25.2;
      if(Math.hypot(x-hx,y-hy)<1.35){if(s2>0&&Math.hypot(x-hx-0.3,y-hy+0.2)<0.9)return pick(P_GOLD,0.8-(x-hx)*0.3-(y-hy)*0.3,i,j,0.2);if(s2<0&&Math.abs(x-hx+0.6)<0.5&&Math.abs(y-hy+0.3)<0.5)return P_GOLD[4];return pick(P_SKIN,0.6-s2*0.1,i,j);}
      const d2=segDist(x,y,ex,ey,hx,hy);if(d2<1.25)return pick(P_SKIN,0.55-s2*0.1+(y<23.4?0.08:0),i,j);
      if(Math.hypot(x-ex,y-ey)<1.5)return pick(P_SHIRT,0.85,i,j);
      const d1=segDist(x,y,sx0,sy0,ex,ey);if(d1<1.7)return pick(P_SHIRT,0.66-s2*0.15-(d1>1.1?0.12:0),i,j,0.3);}
    // Körper (dick)
    if((v=ellV(i,j,16,23.6,8,6.3))!=null&&y>17.8){
      if(y>24.2&&Math.abs(x-16)<5.4){let a=0.48-(x-16)*0.03+(tn(i,j,4,3)-.5)*0.08;if(y<25.2)a+=0.15;if(Math.hypot(x-19.6,y-26.6)<1.4)return pick(P_GOLD,0.55-(y-26.6)*0.2,i,j,0.3);if(Math.abs(x-12.8)<1.4&&y>25.6&&y<27.8)a-=0.15;return pick(P_LEATHER,a,i,j,0.3);}
      if(Math.abs(y-23.8)<0.55)return P_LEATHER[0];
      {const cy=21.2+Math.abs(x-16)*0.0+((x-16)**2)*0.045;if(Math.abs(y-cy)<0.5&&Math.abs(x-16)>1.8&&Math.abs(x-16)<6.2)return ((i+j)%2)?P_GOLD[4]:P_GOLD[2];}
      if(Math.abs(x-16)<1.7){if(Math.abs(x-16)<0.5&&(Math.round(y)%2===0))return P_GOLD[3];return pick(P_SHIRT,v+0.12,i,j,0.3);}
      return pick(P_VEST,v,i,j,0.4);}
    for(const s2 of [-1,1]){const lx=16+s2*2.6;if(Math.abs(x-lx)<1.7&&y>=29.4&&y<31.6){if(y>30.4)return pick(P_LEATHER,0.35-(y>31?0.15:0),i,j);return pick(['#2a2238','#3a3048','#4a3e5a'].map(hx3),0.5-s2*0.2,i,j);}}
    return null;});}
function elderFrame(b){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;let v;
    {const sx=24.6+Math.sin(y*0.7)*0.35;if(y>7&&y<31.5&&Math.abs(x-sx)<1.05){const knot=(Math.round(y)%7===3);return pick(P_WOOD,0.6-(x-sx)*0.3-(knot?0.25:0),i,j,0.3);}
      const gd=Math.hypot(x-24.8,(y-4.2)*0.85);if(gd<2.6){let gv=0.78-(x-24.8)*0.12-(y-4.2)*0.14;if(gd<0.9)gv=0.99;return pick(P_GEM,gv,i,j,0.2);}
      for(const s2 of [-1,1]){if(Math.abs(x-(24.8+s2*2.6))<0.6&&y>2.5&&y<7.4)return pick(P_GOLD,0.6-s2*0.15,i,j);}
      if(Math.abs(y-7.2)<0.55&&Math.abs(x-24.8)<2.4)return pick(P_GOLD,0.5,i,j);}
    const by=b;
    if(Math.hypot(x-24.4,y-17.6-by)<1.6)return pick(P_SKIN,0.6-(x-24)*0.1,i,j);
    // Kopf
    if((v=ellV(i,j,15.5,10+by,6.2,6.2))!=null&&y<16+by){
      for(const s2 of [-1,1]){const bx2=15.5+s2*3.3;if(Math.abs(x-bx2)<2.4&&Math.abs(y-(8.2+by)-Math.abs(x-bx2)*0.25)<0.9)return pick(P_BEARD,0.72-s2*0.05,i,j,0.3);
        const ex=x-bx2,ey=y-(10.6+by);if(Math.abs(ex)<1.3&&Math.abs(ey+(1.3-Math.abs(ex))*0.55)<0.45)return hx3('#3a2418');}
      if(Math.hypot(x-15.5,y-12.4-by)<1.5)return pick(P_SKIN,0.55-(x-15.5)*0.15,i,j);
      if(Math.hypot(x-10.4,y-11.4-by)<1.2||Math.hypot(x-20.6,y-11.4-by)<1.2)return pick(P_BEARD,0.8,i,j);
      if(Math.hypot(x-11.6,y-12.4-by)<1.1||Math.hypot(x-19.4,y-12.4-by)<1.1)return hx3('#f4908a');
      return pick(P_SKIN,v+(y<7+by?0.12:0),i,j,0.4);}
    // Bart (Mund verdeckt)
    {const bt=y-(13.4+by);if(bt>0&&bt<13){const w=6.3-bt*0.12-Math.max(0,bt-8)*0.7;if(Math.abs(x-15.5)<w){
        const strand=Math.sin((x-15.5)*2.2+bt*0.3);let bv=0.64-(x-15.5)*0.04-bt*0.025+strand*0.12;if(bt<1.3)bv+=0.08;if(Math.abs(x-15.5)>w-0.9)bv-=0.15;return pick(P_BEARD,bv,i,j,0.4);}}}
    // Umhang-Spange
    if(Math.hypot(x-9.6,y-17.4-by)<1.2)return pick(P_GOLD,0.7-(x-9.6)*0.2,i,j);
    // Ärmel
    {const t=(y-(17.6+by))/6.4;if(t>=0&&t<=1){const cx=10.2-t*2.2,w=1.2+t*1.4;if(Math.abs(x-cx)<w){if(t>0.86)return pick(P_GOLD,0.6-(x-cx)*0.1,i,j);return pick(P_ROBE,0.58-(x-cx)/w*0.25+(t<0.2?0.08:0),i,j,0.4);}}
      if(Math.hypot(x-7.9,y-25+0-by)<1.1&&y>24.2+by)return pick(P_SKIN,0.55,i,j);}
    {const d=segDist(x,y,20.2,17.4+by,23.4,17.9+by);if(d<1.5+(x-20)*0.12){if(x>22.9)return pick(P_GOLD,0.55,i,j);return pick(P_ROBE,0.55-(y-17.4-by)*0.15,i,j,0.4);}}
    // Robe mit Umhang
    {const ry0=16.5+by;if(y>ry0&&y<30.6){const w=5.8+(y-ry0)*0.4;const dx=x-15.5;if(Math.abs(dx)<w){
        const mantle=Math.abs(dx)>w-2.2&&y<29;
        if(y>28.6)return pick(P_GOLD,0.55-dx*0.03+((i%3)===0?0.15:0),i,j);
        if(Math.abs(y-(24+by))<0.8&&Math.abs(dx)<w-2.4)return pick(['#6a4a2a','#8a6a3a','#b08a50','#d0aa6a'].map(hx3),0.55-dx*0.04+((i%3)===0?0.15:0),i,j);
        if(Math.abs(dx-1.5)<0.6&&y>24.8+by&&y<28+by)return pick(['#6a4a2a','#8a6a3a','#b08a50'].map(hx3),0.5,i,j);
        if(mantle)return pick(['#14183a','#1e2858','#2c3a7a','#40509a'].map(hx3),0.5-dx/w*0.3+Math.sin(y*1.1)*0.08,i,j,0.4);
        let rv=0.62-dx/w*0.3-(y-ry0)*0.012+Math.sin(dx*1.4)*0.07;if(y>28)rv-=0.12;return pick(P_ROBE,rv,i,j,0.4);}}}
    if(y>=30.4&&y<31.6&&(Math.abs(x-12.8)<1.8||Math.abs(x-18.2)<1.8))return pick(P_LEATHER,0.3,i,j);
    return null;});}
SPR.merch=[oswinFrame(0),oswinFrame(1),oswinFrame(2)];
SPR.oldman=elderFrame(0);SPR.oldman2=elderFrame(1);