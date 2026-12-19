/* ---------------- Objekte v2 ---------------- */
const P_CLAY=['#3a160e','#5a2414','#7a361c','#9a4a26','#b86034','#d27c46','#e89c62','#f8c494'].map(hx3);
const P_GOLD=['#4a2e08','#7a5410','#a87a1c','#d4a42c','#f0cc58','#fff0a0'].map(hx3);
const P_STONE2=['#1e1c24','#2e2c36','#44424e','#5c5a68','#787686','#9896a6','#c0bece'].map(hx3);
const gshadow=(i,j,cx,cy,rx,ry,a=70)=>{const sx=(i+0.5-cx)/rx,sy=(j+0.5-cy)/ry;return sx*sx+sy*sy<1?[10,14,20,a]:null;};
function bushV2(seed,berries){const r=rng(seed);const cl=[];for(let k=0;k<34;k++){const a=r()*Math.PI*2,d=Math.sqrt(r())*8.5;cl.push([16+Math.cos(a)*d*1.15,17+Math.sin(a)*d*0.8,2.6+r()*1.3]);}cl.sort((a,b)=>a[1]-b[1]);
  const br=[];if(berries)for(let k=0;k<6;k++)br.push([Math.round(8+r()*16),Math.round(11+r()*11)]);
  return pixArt(32,32,(i,j)=>{let hit=-1;for(let k=cl.length-1;k>=0;k--){const c=cl[k];if((i-c[0])**2+(j-c[1])**2<=c[2]*c[2]){hit=k;break;}}
    if(hit>=0){const c=cl[hit];const lx=(i-c[0])/c[2],ly=(j-c[1])/c[2];for(const [bx,by] of br)if(i>=bx&&i<=bx+1&&j>=by&&j<=by+1)return hx3(i===bx&&j===by?'#ff9aa6':j===by+1&&i===bx+1?'#8a1e2e':'#d63c4a');
      let v=0.56-(lx*0.5+ly*0.6)*0.34-((i-16)/12*0.4+(j-17)/9*0.55)*0.3;if(lx<-0.25&&ly<-0.25)v+=0.14;if(ly>0.5)v-=0.2;v-=Math.max(0,(j-22)/6)*0.25;return pick(LEAF.oak,v,i,j,0.5);}
    return gshadow(i,j,16,26,13,3.2);});}
function signV2(){return pixArt(32,32,(i,j)=>{
    if(i>=14&&i<=17&&j>=18&&j<=29){let v=[0.6,0.5,0.35,0.2][i-14];if(j<20)v-=0.25;return pick(P_WOOD,v+(tn(i,j*0.3,4,3)-.5)*0.2,i,j);}
    if(i>=3&&i<=28&&j>=5&&j<=19){const ex=Math.min(i-3,28-i),ey=Math.min(j-5,19-j);let v=0.55+(tn(i*0.25,j*1.8,8,5)-.5)*0.35;
      if(ey===0&&j===5||ex===0&&i===3)v+=0.2;if(j===19||i===28)v-=0.25;if(j===12)v-=0.2;if(j===13)v+=0.08;
      if((i===6||i===25)&&(j===8||j===16))return P_IRON[i===6?5:4];
      if(j>=8&&j<=17&&j!==12&&j!==13&&(j===9||j===15)&&i>=8&&i<=23&&hash2(i>>1,j,4)>0.25)return P_WOOD[1];
      return pick(P_WOOD,v,i,j,0.5);}
    return gshadow(i,j,16,29.5,7,2);});}
function potV2(){return pixArt(32,32,(i,j)=>{const cx=15.5;
    if(j>=6&&j<=10){const w=j<=7?6.5:5.2;if(Math.abs(i+0.5-16)<w){if(j<=7){const d=Math.hypot((i+0.5-16)/6.5,(j-7)/1.6);if(d<0.6)return hx3('#1a0a06');return pick(P_CLAY,0.7-(i-cx)*0.03,i,j);}return pick(P_CLAY,0.5-(i-cx)*0.05,i,j);}}
    const dx=(i+0.5-16)/10.5,dy=(j+0.5-19)/9.5;const e=dx*dx+dy*dy;
    if(e<1&&j>9){const z=Math.sqrt(1-e);let v=0.42+(-0.5*dx-0.55*dy+0.65*z)*0.45;const rz=2*(-0.5*dx-0.55*dy+0.65*z)*z-0.65;if(rz>0.9)v+=0.3;
      if(j>=16&&j<=18){v-=0.18;if(((i+(j===17?2:0))%4)===0)return P_CLAY[7];}if(j===15||j===19)v+=0.08;return pick(P_CLAY,v,i,j,0.5);}
    return gshadow(i,j,16,28,10,2.6);});}
function chestV2(open){return pixArt(32,28,(i,j)=>{
    const L=3,R=28;if(i<L||i>R)return gshadow(i,j,16,26,14,2.5);
    const ex=Math.min(i-L,R-i);const band=i>=7&&i<=9||i>=22&&i<=24;
    if(open){
      if(j>=1&&j<=9){if(band)return pick(P_IRON,0.55-(j-1)*0.03,i,j);let v=0.38+(tn(i*0.3,j*2,8,2)-.5)*0.25;if(j===1)v+=0.2;return pick(P_WOOD,v,i,j,0.5);}
      if(j>=10&&j<=13){if(ex<2)return pick(P_WOOD,0.45,i,j);const gl=hash2(i,j,3)>0.82&&j===13;return gl?P_GOLD[5]:pick(P_FLOOR,0.05+(j-10)*0.03,i,j);}}
    else if(j>=3&&j<=12){const arc=j-3;let v=0.55-arc*0.03+(tn(i*0.3,j*2,8,2)-.5)*0.25;if(j===3)v+=0.25;if(j===4)v+=0.1;if(j===12)v-=0.3;if(ex===0)v-=0.2;
      if(band)return pick(P_IRON,0.62-arc*0.04+(i===7||i===22?0.15:0),i,j);return pick(P_WOOD,v,i,j,0.5);}
    if(j>=13&&j<=25){let v=0.45+(tn(i*0.3,j*2,8,6)-.5)*0.25;if(j===13)v+=0.15;if(j===25)v-=0.3;if(ex===0)v-=0.15;if((j-13)%4===3)v-=0.15;
      if(band)return pick(P_IRON,0.5-(j-13)*0.02+(i===7||i===22?0.15:0),i,j);
      if(!open&&i>=13&&i<=18&&j>=12&&j<=18){const lv=0.65-(i-13)*0.04-(j-12)*0.05;if(i>=15&&i<=16&&j>=14&&j<=16)return hx3(j===16?'#1a1208':'#2a1c08');return pick(P_GOLD,lv,i,j,0.3);}
      return pick(P_WOOD,v,i,j,0.5);}
    if(j===26||j===27)return gshadow(i,j,16,26.5,14,1.8,80);return null;});}
function brazierV2(){return pixArt(32,32,(i,j)=>{const x=i+0.5-16;
    if(j>=15&&j<=20){const w=j===15?7.5:j<=18?7:5.5;if(Math.abs(x)<w){if(j===15)return pick(P_IRON,0.75,i,j);if(j===16&&Math.abs(x)<6)return hx3(hash2(i,j,2)>0.5?'#ffcd75':'#ef7d57');let v=0.48-x*0.05-(j-16)*0.07;if(j===17)v+=0.12;return pick(P_IRON,v,i,j,0.4);}}
    if(j>=21&&j<=26&&Math.abs(x)<3.2){let v=0.5-x*0.12+(tn(i,j,4,8)-.5)*0.15;if(j===24)v-=0.2;return pick(P_STONE2,v,i,j,0.4);}
    if(j>=27&&j<=29&&Math.abs(x)<6){let v=0.55-x*0.06;if(j===27)v+=0.15;if(j===29)v-=0.25;return pick(P_STONE2,v,i,j,0.4);}
    return gshadow(i,j,16,30,8,1.8);});}
function gateV2(){return pixArt(32,32,(i,j)=>{
    if((j===7||j===8||j===22||j===23)&&i>=1&&i<=30)return pick(P_IRON,j===7||j===22?0.7:0.35,i,j);
    const bx=(i-2)%6;if(i>=2&&i<=29&&bx<3){const tip=j<5;const w=tip?(j<2?0:j<4?1:1.5):1.5;if(tip&&Math.abs(bx-1)>w)return null;if(j>=2&&j<=30){let v=[0.75,0.5,0.25][bx];if(tip)v+=0.1;return pick(P_IRON,v,i,j,0.4);}}
    return gshadow(i,j,16,30,15,1.8);});}
OBJ.b=bushV2(41,true);OBJ.N=signV2();OBJ.P=potV2();OBJ.C=chestV2(false);OBJ.c=chestV2(true);OBJ.t=brazierV2();OBJ.Q=gateV2();