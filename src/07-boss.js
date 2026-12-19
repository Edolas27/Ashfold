/* ---------------- Panzerkäfer v2 ---------------- */
const P_SHELL=['#060c14','#0c1826','#12263a','#1a3650','#224868','#2c5c82','#3a749c','#5292b6','#7cb6d2','#c4e8f6'].map(hx3);
const P_BELLY=['#3a180c','#5a2a14','#7c3e1e','#9e5428','#bc6c34','#d88a46','#eeac62','#fcd08c'].map(hx3);
const P_EYE=['#3a0408','#7a0a12','#c01a24','#ff4a4a','#ffb0a0','#ffffff'].map(hx3);
const BL=[-0.45,-0.55,0.7];const BLn=Math.hypot(...BL);BL[0]/=BLn;BL[1]/=BLn;BL[2]/=BLn;
function segDist(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay;const t=Math.max(0,Math.min(1,((px-ax)*vx+(py-ay)*vy)/(vx*vx+vy*vy)));return Math.hypot(px-ax-vx*t,py-ay-vy*t);}
function bossImg(dir,frame,belly){
  const toLocal=(dx,dy)=>dir==='down'?[dy,dx]:dir==='up'?[-dy,-dx]:dir==='left'?[-dx,dy]:[dx,-dy];
  const toScreen=(nu,nv)=>dir==='down'?[nv,nu]:dir==='up'?[-nv,-nu]:dir==='left'?[-nu,nv]:[nu,-nv];
  const ell=(u,v,cu,cv,ru,rv)=>{const a=(u-cu)/ru,b=(v-cv)/rv;return a*a+b*b;};
  const legs=[];for(let p=0;p<3;p++)for(const s of [-1,1]){const a=[10,2,-7][p];const ph=((p+(s>0?1:0)+frame)%2)?3:-3;const sw=belly?(frame?4:-4)*s:0;
    legs.push([a,s*10,a+2+ph*0.5,s*19,a+(p-1)*7+ph+sw,s*26]);}
  const shade=(nu,nv,nz,pal,base,specK)=>{const [nx,ny]=toScreen(nu,nv);const d=nx*BL[0]+ny*BL[1]+nz*BL[2];let v=base+d*0.45;
    const rz=2*d*nz-BL[2];if(specK&&rz>0.93)v+=specK*(rz-0.93)*14;return v;};
  return pixArt(64,64,(i,j)=>{const [u,v]=toLocal(i+0.5-32,j+0.5-33);const av=Math.abs(v);
    if(belly){
      let e=ell(u,v,-4,0,19,15.5);if(e<1){const z=Math.sqrt(1-e);let val=shade((u+4)/19*0.8,v/15.5*0.8,z,P_BELLY,0.35);const seg=((u+30)%5+5)%5;if(seg<1)val-=0.22;else if(seg<2)val+=0.08;if(av<1&&u<10)val-=0.1;return pick(P_BELLY,val,i,j,0.4);}
      e=ell(u,v,12,0,7.5,11);if(e<1){const z=Math.sqrt(1-e);return pick(P_BELLY,shade((u-12)/7.5*0.7,v/11*0.7,z,P_BELLY,0.28),i,j,0.4);}
      e=ell(u,v,20.5,0,4.8,6.5);if(e<1){const z=Math.sqrt(1-e);return pick(P_SHELL,shade(0,v/6.5,z,P_SHELL,0.3),i,j,0.4);}
      for(const L of legs){if(segDist(u,v,L[0],L[1],L[2],L[3])<1.5||segDist(u,v,L[2],L[3],L[4],L[5])<1.1){return pick(P_SHELL,0.45+(segDist(u,v,L[2],L[3],L[4],L[5])<0.5?0.2:0),i,j);}}
      return null;}
    // Mandibeln
    for(const sd of [-1,1]){const f=t=>sd*(6-(t-23)*0.15-((t-23)/8)**2*5.2);if(u>22.5&&u<31.5){const w=2.4-(u-23)*0.22;const off=(v-f(u))*sd;if(Math.abs(off)<w){return pick(P_BELLY,0.62-off*0.12+(u>29?0.15:0),i,j,0.3);}}}
    // Horn
    if(u>23&&u<29&&av<1.8-(u-23)*0.22){return pick(P_SHELL,0.55+(u>29?0.25:0)-(av>1?0.1:0),i,j,0.3);}
    // Kopf
    let e=ell(u,v,21,0,5.5,8.2);if(e<1){for(const s of [-1,1]){const de=Math.hypot(u-21.5,v-s*5.8);if(de<2.4){let ev=0.75-de*0.18;if(Math.hypot(u-22.3,v-s*5.2)<0.8)ev=0.99;return pick(P_EYE,ev,i,j,0.3);}}
      const z=Math.sqrt(1-e);return pick(P_SHELL,shade((u-21)/5.5,v/8.2,z,P_SHELL,0.18,0.5),i,j,0.4);}
    // Halsschild
    e=ell(u,v,12,0,8,12.8);if(e<1){const z=Math.sqrt(1-e);let val=shade((u-12)/8*0.9,v/12.8*0.9,z,P_SHELL,0.4,1);if(av<0.8)val+=0.08;if(e>0.82)val-=0.12;
      if(hash2(i,j,7)>0.93)val-=0.1;return pick(P_SHELL,val,i,j,0.4);}
    // Flügeldecken
    e=ell(u,v,-5,0,19.5,17);if(e<1){const z=Math.sqrt(1-e);let val=shade((u+5)/19.5*0.9,v/17*0.9,z,P_SHELL,0.42,1.2);
      if(av<0.9&&u<7)val=0.05;else if(av<1.8&&u<7)val+=0.1;
      for(const gr of [6,11.5]){if(Math.abs(av-gr*Math.sqrt(Math.max(0,1-((u+5)/20)**2)))<0.6)val-=0.12;}
      if(e>0.86)val-=0.14;if(((Math.round(u)*3+Math.round(av)*5)%11===0)&&e<0.7)val-=0.08;
      return pick(P_SHELL,val,i,j,0.4);}
    // Beine
    for(const L of legs){const d1=segDist(u,v,L[0],L[1],L[2],L[3]),d2=segDist(u,v,L[2],L[3],L[4],L[5]);if(d1<2.1||d2<1.5){const hl=(d1<1.7?d1:d2)<0.5;const claw=Math.hypot(u-L[4],v-L[5])<1.4;return pick(P_SHELL,claw?0.7:0.22+(hl?0.22:0),i,j,0.3);}}
    return null;});}
SPR.boss={down:[bossImg('down',0),bossImg('down',1)],up:[bossImg('up',0),bossImg('up',1)],left:[bossImg('left',0),bossImg('left',1)],right:[bossImg('right',0),bossImg('right',1)]};
SPR.belly=[bossImg('down',0,true),bossImg('down',1,true)];