/* ---------------- Haeuser (96x112 px, handgezeichnet) ---------------- */
function shadeHex(hex,f){const n=parseInt(hex.slice(1),16);const r=Math.min(255,Math.round(((n>>16)&255)*f)),g2=Math.min(255,Math.round(((n>>8)&255)*f)),b=Math.min(255,Math.round((n&255)*f));return '#'+((1<<24)|(r<<16)|(g2<<8)|b).toString(16).slice(1);}
function houseSprite(st){return C32(x=>{const r=rng(st.seed);
  // Kamin
  const cx0=st.chimX;px(x,'#5a3a30',cx0,4,12,30);for(let j=6;j<34;j+=4){for(let i=cx0+((j/4)%2?0:3);i<cx0+12;i+=6){px(x,'#8a5a48',i,j,5,3);px(x,'#a8705a',i,j,5,1);}}
  px(x,'#3a3f4e',cx0-1,1,14,4);px(x,'#8b93a3',cx0-1,1,14,1);px(x,'#1a1414',cx0+3,2,6,2);
  // Dach (Walmdach, Licht von links)
  const top=10,bot=58;for(let j=top;j<bot;j++){const t=(j-top)/(bot-top);const l=Math.round(16-16*t),rr=Math.round(80+16*t);const row=Math.floor((j-top)/6),inRow=(j-top)%6;
    for(let i=l;i<rr;i++){const off=(row%2)*4;const sh=(i+off)%8;let c=st.roof[0];if(inRow===0)c=st.roof[1];else if(inRow===5)c=st.roof[2];else if(sh===7)c=st.roof[2];
      const lf=1.12-0.3*((i-l)/(rr-l));px(x,shadeHex(c,lf*(0.92+0.12*((row*7+Math.floor((i+off)/8)*13)%5)/4)),i,j);}
    px(x,st.roof[2],l,j,1,1);px(x,st.roof[2],rr-1,j,1,1);}
  for(let k=0;k<40;k++){const j=top+2+Math.floor(r()*44),i=20+Math.floor(r()*56);px(x,shadeHex(st.roof[0],0.75),i,j,1,1);}
  px(x,st.roof[3],16,8,64,4);px(x,shadeHex(st.roof[3],1.4),16,8,64,1);for(let i=18;i<78;i+=6)px(x,shadeHex(st.roof[3],0.7),i,9,1,3);
  if(st.moss)for(let k=0;k<26;k++){const j=40+Math.floor(r()*16),i=4+Math.floor(r()*88);px(x,r()<.5?'#5a8a34':'#3e6a2a',i,j,2,1);}
  // Traufe + Schattenwurf
  px(x,'#3a2212',0,57,96,3);px(x,'#6b4226',0,57,96,1);
  // Wand
  px(x,st.wall[0],4,60,88,42);
  for(let k=0;k<160;k++)px(x,r()<.5?st.wall[1]:st.wall[2],4+Math.floor(r()*88),60+Math.floor(r()*42),1,1);
  if(st.stone){for(let j=62;j<100;j+=7){let i=4+((j/7)%2?0:6);while(i<92){const w=10+Math.floor(r()*6);px(x,st.wall[2],i,j,Math.min(w,92-i),1);px(x,st.wall[2],i,j,1,7);px(x,st.wall[1],i+1,j+1,Math.min(w-2,91-i),1);i+=w;}}}
  else{for(const bx of [4,30,64,88]){px(x,'#4a2c18',bx,60,4,42);px(x,'#7a4c2c',bx,60,1,42);}px(x,'#4a2c18',4,60,88,3);px(x,'#4a2c18',4,80,26,3);px(x,'#4a2c18',68,80,22,3);
    fline(x,8,82,28,98,'#4a2c18',2);fline(x,86,82,68,98,'#4a2c18',2);}
  px(x,'rgba(0,0,0,.4)',4,60,88,4);px(x,'rgba(0,0,0,.18)',4,64,88,3);
  // Sockel
  for(let i=2;i<94;){const w=8+Math.floor(r()*6);px(x,'#5b6273',i,101,Math.min(w,94-i),10);px(x,'#8b93a3',i+1,102,Math.min(w-2,93-i),7);px(x,'#c2c8d4',i+1,102,Math.min(w-2,93-i),1);i+=w;}
  // Fenster
  for(const wx of st.windows){px(x,'#2a180c',wx-1,67,20,22);px(x,'#7a4c2c',wx,68,18,20);
    if(st.round){fov(x,wx+9,78,7.5,8.5,'#ffd88a','#fff3c4','#e0a040');px(x,'#5a3a1c',wx+8,70,2,17);px(x,'#5a3a1c',wx+2,77,15,2);}
    else{px(x,'#ffd88a',wx+2,70,14,16);px(x,'#fff3c4',wx+2,70,14,2);px(x,'#e0a040',wx+2,84,14,2);px(x,'#5a3a1c',wx+8,70,2,16);px(x,'#5a3a1c',wx+2,77,14,2);fline(x,wx+3,80,wx+6,72,'#fffbe8');fline(x,wx+11,82,wx+14,74,'#fffbe8');}
    if(st.shutters){for(const sx of [wx-6,wx+19]){px(x,st.shutters,sx,67,5,22);px(x,shadeHex(st.shutters,1.3),sx,67,1,22);for(let j=70;j<88;j+=4)px(x,shadeHex(st.shutters,0.7),sx,j,5,1);}}
    px(x,'#6b4226',wx-2,88,22,4);px(x,'#8a5a34',wx-2,88,22,1);for(let i=wx;i<wx+18;i+=3){const c=['#e04050','#ffcd75','#f4f4f4','#c99af0'][(i/3|0)%4];px(x,'#2f7a2a',i,85,2,3);px(x,c,i,84,2,2);}}
  // Tuer
  const dx=36;px(x,'#2a180c',dx,72,24,30);fov(x,dx+12,74,12,6,'#2a180c',null,null);px(x,'#8a5a2b',dx+2,74,20,28);fov(x,dx+12,75,10,4.5,'#8a5a2b','#a8743f',null,(i,j)=>j<=75);
  for(let i=dx+2;i<dx+22;i+=5){px(x,'#6b4423',i,72,1,30);px(x,'#a8743f',i+1,74,1,28);}for(const hy of [78,94]){px(x,'#3a3f4e',dx+2,hy,20,2);px(x,'#8b93a3',dx+2,hy,20,1);}
  px(x,'#ffcd75',dx+17,88,3,3);px(x,'#d9a23a',dx+18,90,2,1);px(x,'#7a7a82',dx-2,101,28,3);px(x,'#a4acbb',dx-2,101,28,1);
  // Laterne
  px(x,'#2a180c',dx+26,68,2,4);px(x,'#1a1c2c',dx+24,72,6,9);px(x,'#ffcd75',dx+25,73,4,7);px(x,'#fff3c4',dx+26,74,2,3);px(x,'#3a3f4e',dx+24,71,6,1);
  // Schild
  if(st.sign){px(x,'#3a2212',dx+3,58,2,6);px(x,'#3a2212',dx+19,58,2,6);px(x,'#1a1c2c',dx-1,63,26,11);px(x,'#c89a62',dx,64,24,9);px(x,'#e6c992',dx,64,24,1);px(x,'#8a5a2b',dx,72,24,1);
    fov(x,dx+7,68.5,3,3.2,'#c8453a','#e86a5c','#8a2a26');px(x,'#f4f4f4',dx+6,64,2,2);fov(x,dx+17,68.5,3.2,3.2,'#ffcd75','#fff3c4','#d9a23a');px(x,'#d9a23a',dx+17,67,1,3);}
  if(st.ivy){for(let k=0;k<70;k++){const i=st.ivy+Math.floor(r()*14)-Math.floor((k%9)),j=60+Math.floor(r()*40);px(x,r()<.5?'#2f7a2a':'#4fae3c',i,j,2,2);}}
},96,112);}
//houseSprite({seed:21,roof:['#b0493a','#d06a58','#6a221a','#5a1e18'],wall:['#d8c4a0','#e4d4b4','#c4ac84'],windows:[10,68],shutters:'#3e8a4a',sign:true,chimX:66,moss:true});
//houseSprite({seed:5,roof:['#4a5a7a','#6a7e9e','#2a3448','#2a3040'],wall:['#9a9488','#b4aea0','#6e6a60'],windows:[8,70],round:true,stone:true,chimX:18,ivy:80});
/* ---------------- Haeuser im klassischen Top-down-Stil (96x112 px) ---------------- */
function scallopRows(x,x0,x1,y0,y1,base,hi,lo,dark,off0){let row=0;for(let y=y0;y<y1;y+=6,row++){const off=((row+off0)%2)*4;
  for(let i=x0-8+off;i<x1;i+=8){for(let dy=0;dy<6&&y+dy<y1;dy++)for(let dx=0;dx<8;dx++){const X=i+dx,Y=y+dy;if(X<x0||X>=x1)continue;
    const ux=(dx-3.5)/4,uy=dy/6;let c=base;if(dy>=4&&Math.abs(ux)>0.55+(dy-4)*0.2)c=dark;else if(dy===5)c=lo;else if(dy===0||(dx===1&&dy<3))c=hi;else if(dx===7)c=lo;px(x,c,X,Y);}}}}
function houseLTTP(st){return C32(x=>{const R=st.roof;
  // Dach-Grundform mit Giebelkanten
  px(x,R.dark,1,4,94,76);
  scallopRows(x,4,92,6,30,R.lo2,R.base2,R.dark2,R.dark,0);
  px(x,R.dark,3,30,90,3);px(x,R.ridge,3,30,90,2);for(let i=6;i<92;i+=6){px(x,shadeHex(R.ridge,1.35),i,30,3,1);}
  scallopRows(x,4,92,33,76,R.base,R.hi,R.lo,R.dark,1);
  // Giebelbretter
  for(const gx of [1,91]){px(x,'#3a2212',gx,4,4,76);px(x,'#6b4226',gx+1,4,2,76);px(x,'#8a5a34',gx+1,4,1,76);}
  px(x,'#3a2212',1,2,94,3);px(x,'#6b4226',2,3,92,1);
  // Traufe
  px(x,'#1a1c2c',0,76,96,4);px(x,shadeHex(R.lo,0.8),2,76,92,2);
  // Kamin
  if(st.chim){const cx0=st.chim;px(x,'#1a1c2c',cx0-1,6,14,22);px(x,'#9a5a48',cx0,8,12,19);for(let j=9;j<26;j+=4)for(let i=cx0+((j/4|0)%2?0:3);i<cx0+12;i+=6){px(x,'#c07a62',i,j,5,3);px(x,'#7a3e30',i,j+3,5,1);}
    px(x,'#5b6273',cx0-2,5,16,4);px(x,'#a4acbb',cx0-2,5,16,1);px(x,'#1a1414',cx0+2,6,8,2);}
  // Fenster/Gauben im Dach (nur Laden)
  if(st.dormer){const dx0=40;px(x,'#1a1c2c',dx0-1,42,18,16);px(x,R.lo,dx0,43,16,4);px(x,'#e8d8b0',dx0,47,16,10);px(x,'#1a1c2c',dx0+3,49,10,7);px(x,'#ffd88a',dx0+4,50,8,5);px(x,'#5a3a1c',dx0+7,50,2,5);}
  // Front (niedrig)
  px(x,'#1a1c2c',3,80,90,28);px(x,st.wall,4,80,88,26);
  for(let j=81;j<105;j+=5){const o=((j-81)/5)%2?0:5;for(let i=4+o;i<92;i+=10){const w=Math.min(9,92-i);px(x,shadeHex(st.wall,0.82),i,j+4,w,1);if(i+9<92)px(x,shadeHex(st.wall,0.82),i+9,j,1,5);px(x,shadeHex(st.wall,1.08),i,j,w,1);}}
  px(x,'rgba(0,0,0,.35)',4,80,88,4);
  for(const bx of [4,88]){px(x,'#5a3a1c',bx,80,4,26);px(x,'#8a5a34',bx,80,1,26);}
  // Tuer
  const dx=38;px(x,'#1a1c2c',dx-1,85,22,23);px(x,'#1a1414',dx,86,20,22);px(x,'#2e1a0e',dx+2,88,16,20);for(let i=dx+3;i<dx+18;i+=4)px(x,'#3e2414',i,88,1,20);
  px(x,'#7a6a5a',dx-4,104,28,4);px(x,'#a4988a',dx-4,104,28,1);
  // Fenster
  for(const wx of [14,66]){px(x,'#1a1c2c',wx-1,86,18,14);px(x,'#5a3a1c',wx,87,16,12);px(x,st.glass,wx+2,89,12,8);px(x,shadeHex(st.glass,1.35),wx+2,89,12,2);px(x,'#5a3a1c',wx+7,89,2,8);px(x,'#5a3a1c',wx+2,92,12,2);px(x,'#ffffff',wx+3,90,2,1);}
  // Schild
  if(st.sign){px(x,'#1a1c2c',62,99,2,7);px(x,'#1a1c2c',58,85,10,12);px(x,'#c89a62',59,86,8,10);px(x,'#e6c992',59,86,8,1);fov(x,63,91,2.6,2.8,'#c8453a','#e86a5c','#8a2a26');px(x,'#f4f4f4',62,88,1,1);}
  // Blumentoepfe
  for(const fx of [8,80]){px(x,'#1a1c2c',fx-1,99,10,9);px(x,'#b0623a',fx,101,8,6);px(x,'#d98a55',fx,101,8,1);for(let i=fx;i<fx+8;i+=3){px(x,'#2f7a2a',i+1,97,1,4);px(x,st.flower,i,96,2,2);}}
},96,112);}
SPR.house=houseLTTP({roof:{base:'#d0603e',hi:'#f08a62',lo:'#a8452c',dark:'#3a1410',base2:'#a8452c',lo2:'#8a3420',dark2:'#5a2016',ridge:'#e8a070'},wall:'#e8d8b0',glass:'#7ab0d8',chim:68,dormer:true,sign:true,flower:'#e04050'});
SPR.home=houseLTTP({roof:{base:'#3e8a8a',hi:'#62b4ae',lo:'#2a6464',dark:'#102828',base2:'#2a6464',lo2:'#204e50',dark2:'#163a3c',ridge:'#8ad0c4'},wall:'#d8d0b8',glass:'#7ab0d8',chim:18,flower:'#ffcd75'});


const ITEMSPR={sword:SPR.sword,bow:SPR.bow,key:SPR.key,bossKey:SPR.bossKey,hc:SPR.hc};
