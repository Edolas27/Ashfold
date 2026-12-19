/* ---------------- Runde 2e: Bosse einzeln neu gezeichnet (ersetzt die Figuren aus 20m) ---------------- */
const rmp=hex=>[0.28,0.42,0.58,0.76,0.94,1.1,1.28,1.5].map(f=>hx3(shadeHex(hex,f)));
const EL=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2;
const SG=(x,y,p)=>{let m=99;for(let k=1;k<p.length;k++)m=Math.min(m,segDist(x,y,p[k-1][0],p[k-1][1],p[k][0],p[k][1]));return m;};
const WHT=[255,252,240];
/* Detail-Durchgang: Muster auf Flächen, Kantenlicht, Schatten, Glanzpunkte (Massstab: klassische 16-Bit-Bosse) */
function detailPass(x,w,h,o){const id=x.getImageData(0,0,w,h),d=id.data,src=new Uint8ClampedArray(d),A=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&src[(j*w+i)*4+3]>0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(!src[k+3])continue;let r=src[k],g=src[k+1],b=src[k+2];
    for(const p of o.pat||[]){if(p.m(r,g,b,i,j)){const q=p.f(i,j,r,g,b);if(q){r=q[0];g=q[1];b=q[2];}break;}}
    const lum=(r*3+g*4+b)/8;
    if(!A(i-1,j)||!A(i,j-1)||!A(i-1,j-1)){const f=o.rim||1.28;r=Math.min(255,r*f+10);g=Math.min(255,g*f+10);b=Math.min(255,b*f+10);}
    else if(!A(i+1,j)||!A(i,j+1)||!A(i+2,j+1)){r*=0.72;g*=0.7;b*=0.76;}
    else if(lum>(o.spT||150)&&hash2(i,j,o.seed||3)>0.455&&A(i-2,j)&&A(i,j-2)){r=255;g=252;b=244;}
    d[k]=r;d[k+1]=g;d[k+2]=b;}
  x.putImageData(id,0,0);}
const mul=(r,g,b,f)=>[r*f,g*f,b*f];
const P_SCALE=(i,j,r,g,b)=>{const sx=(i+((j>>3)&1)*4)%8,sy=j%8,q=Math.hypot(sx-4,sy+1);return Math.abs(q-4.2)<0.75?mul(r,g,b,0.62):q<2.4?mul(r,g,b,1.22):null;};
const P_RIVET=(i,j,r,g,b)=>(i%7===3&&j%7===3)?[Math.min(255,r*1.5+30),Math.min(255,g*1.5+30),Math.min(255,b*1.5+30)]:(i%7===3&&j%7===4)||(i%7===4&&j%7===3)?mul(r,g,b,0.55):null;
const P_PLATE=(i,j,r,g,b)=>j%8===0?[r*1.5+26,g*1.5+24,b*1.5+30]:j%8===7?mul(r,g,b,0.5):(i%11===0?mul(r,g,b,0.6):null);
const P_CRACK=(col,sd)=>(i,j,r,g,b)=>{const v=Math.abs(vnoise(i/5,j/5,sd)-0.5);return v<0.022?col:v<0.05?mul(r,g,b,0.7):null;};
const P_RUNE=(i,j,r,g,b)=>{const row=j%13;if(row<4||row>8)return null;const c=Math.floor(i/5),hh=hash2(c,Math.floor(j/13),41),u=i%5,v=row-4;if(u===4)return null;const on=(hh>0.2?(u===1||v===2):hh>-0.1?(u===v||u+v===4):(v===0||v===4||u===0));return on?[236,200,96]:null;};
const P_FROST=(i,j,r,g,b)=>((i+j)%9===0||(i-j+96)%9===0)&&hash2(i>>2,j>>2,17)>0?[Math.min(255,r+70),Math.min(255,g+60),Math.min(255,b+40)]:null;
const isBlue=(r,g,b)=>b>r+45&&b>g+18,isRed=(r,g,b)=>r>g*1.9&&r>b*1.9&&r>90,isBrass=(r,g,b)=>r>g&&g>b&&r-b>70&&r>120,isIron=(r,g,b)=>Math.abs(r-g)<16&&b>=g&&b-r<28&&r>50&&r<190,isDark=(r,g,b)=>(r+g+b)<170&&Math.abs(r-b)<26,isViolet=(r,g,b)=>b>g+30&&r>g+8&&b>70,isIce=(r,g,b)=>b>170&&g>150&&r<200&&b>r+25;
const spike=(x,y,bx,by,ang,len,wd)=>{const dx=x-bx,dy=y-by,u=dx*Math.cos(ang)+dy*Math.sin(ang),v=-dx*Math.sin(ang)+dy*Math.cos(ang);if(u<0||u>len)return -1;return Math.abs(v)<wd*(1-u/len)?u/len:-1;};
const spikes=(x,y,L,base,tip)=>{for(const q of L){const t=spike(x,y,q[0],q[1],q[2],q[3],q[4]);if(t>=0)return t>0.6?tip:[base[0]*(0.8+t*0.5),base[1]*(0.8+t*0.5),base[2]*(0.8+t*0.5)];}return null;};
const DET={nerida:{seed:5,spT:170,pat:[{m:isBlue,f:P_SCALE}]},borvak:{seed:7,spT:165,pat:[{m:isBrass,f:P_RIVET},{m:isIron,f:P_RIVET}]},ignar:{seed:9,spT:190,pat:[{m:isRed,f:P_CRACK([255,190,60],71)}]},ysolde:{seed:11,spT:205,rim:1.15,pat:[{m:isBlue,f:P_FROST}]},seraphon:{seed:13,spT:185,pat:[{m:isViolet,f:P_RUNE}]},malgrim:{seed:15,spT:150,pat:[{m:isDark,f:P_PLATE},{m:isRed,f:P_CRACK([255,120,40],73)}]}};
/* Nerida: Wasserfrau */
function neridaNeu(st,a){const oy=a?10:15,orr=a?1.4:1;const SK=rmp('#f2c6a4'),HR=rmp('#1f9c98'),DR=rmp('#2a48a0'),GD=rmp('#f0cc50');
 return pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);
  if(!st){const d=Math.hypot(x-51,y-oy)/orr;if(d<1.8)return WHT;if(d<4.4)return [110,214,255];if(d<5.4&&((i+j)&1))return [60,150,230];if(a&&d<7&&((i*3+j*5)%7===0))return WHT;}
  if(Math.hypot(dx,y-8.4)<1.4)return [190,250,255];if(Math.abs(y-9.8)<0.75&&ax<5.2)return pick(GD,0.75-dx/14,i,j);
  if(EL(x,y,32,12.4,7.6,7)<1&&y<11.2+ax*ax*0.07)return pick(HR,0.7-dx/16-(y-6)/14+(Math.abs((dx*1.4+y)%4-2)<0.6?0.16:0),i,j);
  if(EL(x,y,32,15.6,5.5,6.7)<1){
   if(st){if(Math.abs(y-15.6)<0.55&&Math.abs(ax-2.5)<1.4)return [70,44,56];}
   else{if(Math.abs(y-14.5)<0.55&&Math.abs(ax-2.5)<1.6)return [40,28,48];if(Math.abs(y-15.6)<0.6&&Math.abs(ax-2.5)<1.2)return Math.abs(ax-2.4)<0.55?[24,130,160]:[250,252,255];}
   if(Math.abs(y-12.8)<0.45&&Math.abs(ax-2.6)<1.5)return pick(HR,0.2,i,j);
   if(Math.abs(y-19.4)<0.65&&ax<1.6)return y<19.4?[214,84,104]:[190,60,84];
   if(Math.abs(y-17.5)<0.5&&Math.abs(dx-0.4)<0.5)return pick(SK,0.38,i,j);
   if(Math.hypot(ax-3.5,y-17.7)<1.2)return [246,168,158];
   return pick(SK,0.72-dx/13-(y-15)/20,i,j);}
  if(ax<1.9&&y>=21.5&&y<25.5)return pick(SK,0.46-dx/10,i,j);
  if(SG(x,y,[[40.5,27.5],[45.5,a?23:26],[49.5,oy+4]])<1.6)return pick(SK,0.66-(y-19)/30,i,j);
  if(SG(x,y,[[23.5,27.5],[20.8,35],[25,40.5]])<1.6)return pick(SK,0.6-(x-20)/20,i,j);
  if(EL(x,y,32,27.6,9,3.4)<1&&y<29.6-(1-((Math.abs(ax-3.5))/3.5)**2)*(ax<7?1.3:0))return Math.abs(y-26.4)<0.4&&ax>2&&ax<6?pick(SK,0.42,i,j):pick(SK,0.7-dx/20-(y-25)/12,i,j);
  const hwB=y<32?7.7-(32-y)*0.25:7.7-(y-32)*0.55;
  if(y>=34.6&&y<38&&ax<hwB){if(Math.hypot(dx,y-36.6)<0.6)return pick(SK,0.3,i,j);return pick(SK,0.66-dx/12-(y-34)/16-(ax>hwB-1.2?0.2:0),i,j);}
  if(y>=29.6+(ax<2.2?1.6-ax*0.7:0)&&y<34.6&&ax<hwB){if(ax<0.6&&y>31)return pick(GD,0.7,i,j);const bl=Math.max(0,1-Math.hypot(ax-3.7,y-31.6)/3.7);if(Math.abs(y-35)<0.5&&ax>1&&ax<6.4)return pick(DR,0.3,i,j);if(y<29.6)return pick(GD,0.65-dx/20,i,j);return pick(DR,0.52+bl*0.34-dx/30-(y-31)/26,i,j);}
  if(y>=38&&y<39.6&&ax<5)return Math.hypot(dx,y-38.8)<1.1?[190,250,255]:pick(GD,0.7-dx/12,i,j);
  const hwS=4.9+(y-39.6)*0.42+3.2*Math.exp(-(((y-45)/4.5)**2));
  if(y>=39.6&&y<60.5+Math.sin(x*0.8)*1.6&&ax<hwS){if(y>57.5+Math.sin(x*0.8)*1.6)return [226,246,255];if(y>43.5&&dx<-1.4&&dx>-1.4-(y-43.5)*0.4)return Math.abs(dx+1.4+(y-43.5)*0.4)<0.9?pick(GD,0.6,i,j):pick(SK,0.62+dx/16-(y-44)/50,i,j);return pick(DR,0.58-dx/(hwS*2.2)-(y-40)/60+(Math.abs((dx+40)%5.4-2.7)<0.6?-0.16:0)+(dx<-hwS+2.2?0.2:0),i,j);}
  if(y>7&&y<49&&ax<8.6+(y-12)*0.2+Math.sin(y*0.55+(dx>0?1.4:0))*1.3)return pick(HR,0.56-dx/22-(y-8)/70+(Math.abs((ax*1.3+y*0.7)%4.6-2.3)<0.6?0.2:0),i,j);
  return null;},x=>detailPass(x,64,64,DET.nerida));}
/* Borvak: mechanischer Golem */
function borvakNeu(st,a){const fy=a?58:72;const IR=rmp('#6c7078'),BR=rmp('#c08838'),DK=rmp('#3a3a42'),RU=rmp('#9a5230');
 return pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,11),rust=vnoise(i/5,j/4,61)>0.72;
  const IRON=(v)=>rust?pick(RU,v-0.05+n*0.1,i,j):pick(IR,v+n*0.08,i,j);
  {const q=spikes(x,y,[[14,30,-2.2,9,3],[22,26,-1.8,10,3],[30,28,-1.4,8,2.6],[82,30,-0.95,9,3],[74,26,-1.35,10,3],[66,28,-1.75,8,2.6],[10,66,3.3,7,2.6],[10,74,3.0,7,2.6]],[150,154,166],[255,150,40]);if(q)return q;if(Math.hypot(dx,y-52)<3.2&&!st)return Math.hypot(dx-1,y-51)<1.2?WHT:[255,210,90];}
  if(!st){for(const [cx,cy,r] of [[32,6,4],[36,2,3],[64,5,4.4],[60,1,3]])if(Math.hypot(x-cx,y-cy)<r&&((i+j)&1||Math.hypot(x-cx,y-cy)<r*0.6))return [200,200,206];}
  for(const px of [32,64])if(Math.abs(x-px)<3.6&&y>=9&&y<30)return (Math.abs(y-12)<1.2||Math.abs(y-22)<1.2)?pick(BR,0.6-(x-px)/10,i,j):pick(DK,0.75-(x-px)/7,i,j);
  const eye=Math.hypot(dx,y-24.5);if(eye<3.8)return st?(eye<1.4?[70,60,60]:[36,30,34]):(eye<(a?2.6:1.5)?WHT:eye<2.8?[255,196,70]:[220,110,30]);if(eye<5)return pick(BR,0.6-dx/12,i,j);
  if(EL(x,y,48,24,10,9)<1){if(y>20.5&&y<28.5)return pick(DK,0.42,i,j);if(Math.abs(y-17)<0.6&&ax%4<1.2)return pick(IR,0.9,i,j);return IRON(0.72-dx/22-(y-16)/26);}
  for(const s of [-1,1]){const cx=48+s*26,d=Math.hypot(x-cx,y-37),a=Math.atan2(y-37,x-cx);if(d<3)return pick(DK,0.4,i,j);if(d<9.5+(Math.cos(a*9)>0.25?2.4:0))return Math.abs(d-6.2)<0.8?pick(DK,0.5,i,j):IRON(0.78-(x-cx)/22-(y-37)/22);}
  for(const s of [-1,1]){const cx=48+s*29;if(Math.abs(x-cx)<5.6&&y>=44&&y<63){if(Math.abs(x-cx)<1.6)return pick(IR,0.98,i,j);if(Math.abs(y-47)<1.2||Math.abs(y-60)<1.2)return pick(BR,0.62-(x-cx)/14,i,j);return IRON(0.62-(x-cx)/12);}}
  if(EL(x,y,a?15:19,fy,9.5,8.5)<1)return (Math.abs(y-fy+2)<0.6&&Math.abs((x-12)%4.4-2.2)<1.7)?pick(DK,0.4,i,j):IRON(0.7-(x-19)/20-(y-fy)/20);if(a&&y>fy+7&&y<fy+16&&Math.abs(x-15)<5&&((i+j)&1))return [255,170,60];
  if(y>=63&&y<90&&Math.abs(x-77)<8.5*(1-(y-63)/27)){const sp=((x-77)*0.8+y+(a?3:0))%6;return sp<1.6?pick(DK,0.5,i,j):pick(IR,0.95-(x-77)/12-(y-63)/60,i,j);}
  if(Math.abs(y-62)<2&&Math.abs(x-77)<9.5)return pick(BR,0.6-(x-77)/20,i,j);
  const fur=Math.hypot(dx,y-52);
  if(fur<8.6){if(fur>7)return pick(DK,0.5,i,j);if(Math.abs(dx%4)<1.1||Math.abs(y-52)<0.8)return pick(DK,0.35,i,j);return st?[110,34,20]:(fur<4?[255,236,150]:[255,140,40]);}
  if(Math.hypot(x-35,y-39)<3.6)return Math.hypot(x-35,y-39)>2.8?pick(BR,0.6,i,j):segDist(x,y,35,39,37,37)<0.5?[200,40,40]:[236,236,226];
  if(EL(x,y,48,49,22,20)<1){const hoop=Math.abs((y-31)%9.5-4.75)>3.9;if(hoop)return (Math.floor(x)%6===0)?pick(IR,1,i,j):pick(DK,0.62-dx/50,i,j);return rust&&ax>12?pick(RU,0.6-dx/40,i,j):pick(BR,0.7-dx/36-(y-36)/54+n*0.08,i,j);}
  for(const s of [-1,1]){const cx=48+s*10;if(Math.hypot(x-cx,y-74)<4.6)return Math.hypot(x-cx,y-74)<1.5?pick(DK,0.4,i,j):pick(BR,0.7-(x-cx)/10,i,j);if(Math.abs(x-cx)<5.6&&y>=66&&y<86)return Math.abs(x-cx)<1.2?pick(IR,0.95,i,j):IRON(0.56-(x-cx)/12-(y-66)/60);if(EL(x,y,cx+s*1,89.5,9.4,4.4)<1)return y>91.4?pick(DK,0.3,i,j):IRON(0.5-(x-cx)/22);}
  return null;},x=>detailPass(x,96,96,DET.borvak));}
/* Ignar: Teufel der Schmiede */
function ignarNeu(st,a){const hy=a?46:0,hx=a?3:0;const RD=rmp(st?'#f08a28':'#b22a1c'),HN=rmp('#3a3034'),WG=rmp(st?'#a03a18':'#5a1418'),LE=rmp('#4a3020'),FU=rmp('#2a2024');
 return pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,17)*0.1;
  {const q=spikes(x,y,[[24,36,-2.3,9,2.8],[29,33,-1.9,9,2.8],[72,36,-0.85,9,2.8],[67,33,-1.25,9,2.8],[19,52,3.2,7,2.4],[20,60,3.0,6,2.2],[38,34,-1.9,5,2],[58,34,-1.25,5,2]],[70,56,60],[255,150,40]);if(q)return q;}
  if(x>66+hx&&x<88+hx&&y>4+hy&&y<19+hy){if(Math.abs(x-69-hx)<1.3||Math.abs(x-85-hx)<1.3)return pick(HN,0.5,i,j);return pick(P_EMB,0.86-(y-4-hy)/30+n*2,i,j);}
  if(a){if(Math.abs(x-80)<1.7&&y>=40&&y<51)return pick(LE,0.7-(x-80)/5,i,j);if(y>64&&y<70&&x>62&&x<96&&((i+j)%3===0))return [255,200,80];}else if(Math.abs(x-77)<1.7&&y>=19&&y<46)return pick(LE,0.7-(x-77)/5,i,j);
  for(const s of [-1,1]){const p=[[48+s*7,15],[48+s*17,13],[48+s*22,7],[48+s*20,-1]];for(let k=1;k<4;k++){const d=segDist(x,y,p[k-1][0],p[k-1][1],p[k][0],p[k][1]);if(d<3.6-k*0.9)return (Math.floor(x+y*0.6)%3===0)?pick(HN,0.45,i,j):pick(HN,0.8-s*(x-p[k][0])/12-(y-2)/40,i,j);}}
  if(EL(x,y,48,24,9.4,10.4)<1||(y>=30&&y<38&&ax<6.4-(y-30)*0.78)){
   if(Math.abs(y-(19.6+ax*0.32))<1.1&&ax>1.2&&ax<7.4)return pick(HN,0.3,i,j);
   if(!st&&Math.abs(y-(22.9+ax*0.14))<1.05&&ax>2&&ax<6.4)return Math.abs(ax-4.1)<0.5?[20,10,10]:[255,224,60];
   if(st&&Math.abs(y-23.2)<0.5&&ax>2&&ax<6.2)return pick(HN,0.3,i,j);
   if(Math.abs(y-26.8)<0.8&&Math.abs(ax-1.1)<0.6)return pick(RD,0.2,i,j);
   if(y>29&&y<32.4&&ax<5.4-(y-29)*0.3){if(y<30.6&&(Math.floor(x)%3!==0))return [248,244,230];if(Math.abs(ax-4)<0.8)return [248,244,230];return [50,10,14];}
   if(y>=33.5&&ax<2.2-(y-33.5)*0.45)return pick(FU,0.5,i,j);
   if(Math.hypot(ax-5,y-26.5)<2.2)return pick(RD,0.34,i,j);
   return pick(RD,0.72-dx/20-(y-15)/26+n,i,j);}
  for(const s of [-1,1])if(y>18&&y<26&&(x-48)*s>8.6&&(x-48)*s<15.5-(Math.abs(y-21)*1.5))return pick(RD,0.5-(y-18)/20,i,j);
  if(SG(x,y,a?[[66,41],[76,46],[80,42]]:[[66,41],[74,50],[77,40]])<5.2-(y<44&&x>74?1.2:0))return pick(RD,0.66-(x-70)/26-(y-40)/30+n,i,j);
  if(SG(x,y,[[30,41],[23.5,54],[27,65]])<5.4)return pick(RD,0.7-(x-24)/22-(y-40)/50+n,i,j);
  for(const k of [-2.6,0,2.6])if(segDist(x,y,27+k,67,27+k*1.5,72.5)<1)return [250,240,220];
  const hwT=y<46?16.4:16.4-(y-46)*0.44;
  if(y>=33&&y<63&&ax<hwT){if(ax<0.6&&y>48)return pick(RD,0.26,i,j);if(Math.abs(y-48.6)<0.7&&ax<13&&ax>1)return pick(RD,0.26,i,j);if((Math.abs(y-53)<0.5||Math.abs(y-57.5)<0.5)&&ax<8)return pick(RD,0.3,i,j);
   const pec=Math.max(0,1-Math.hypot(ax-7.2,y-42)/7.5);return pick(RD,0.5+pec*0.36-dx/44-(y-36)/70+n,i,j);}
  if(y>=62&&y<66&&ax<11)return Math.hypot(dx,y-64)<2.6?(Math.abs(ax-1)<0.6&&Math.abs(y-63.6)<0.7?[30,20,20]:[236,228,206]):pick(rmp('#d8a040'),0.6-dx/24,i,j);
  if(y>=66&&y<78&&ax<10-(y-66)*0.5)return Math.abs(dx%4)<0.7?pick(LE,0.3,i,j):pick(LE,0.6-dx/20-(y-66)/30,i,j);
  for(const s of [-1,1]){const a=[48+s*7,64],b=[48+s*11,78],c=[48+s*7.5,88];if(segDist(x,y,a[0],a[1],b[0],b[1])<5.4)return pick(RD,0.6-s*(x-b[0])/14-(y-64)/40+n,i,j);if(segDist(x,y,b[0],b[1],c[0],c[1])<3.6)return (Math.floor(y+x*0.4)%3===0)?pick(FU,0.8,i,j):pick(FU,0.5-s*(x-c[0])/10,i,j);if(EL(x,y,48+s*7.5,91,4.8,2.6)<1)return Math.abs(x-(48+s*7.5))<0.6?[70,60,60]:[26,20,22];}
  if(SG(x,y,[[53,70],[64,80],[76,78],[83,70]])<1.5)return pick(RD,0.5,i,j);if(Math.abs(x-84)+Math.abs(y-67)*0.8<4.2)return pick(RD,0.42-(y-64)/12,i,j);
  for(const s of [-1,1]){const u=(x-48)*s;if(u>12&&u<46){const top=38-(u-12)*0.68,bot=42+(u-12)*0.5-Math.abs(((u-12)%11.3)-5.65)*1.5;if(y>top&&y<bot){if(y<top+2.4||Math.abs((u-12)%11.3)<1.1)return pick(HN,0.6-(y-top)/40,i,j);return pick(WG,0.6-(y-top)/40-u/140+n,i,j);}}}
  return null;},x=>detailPass(x,96,96,DET.ignar));}
/* Ysolde: Eisgeist */
function ysoldeNeu(st,a){const SK=rmp(st?'#a8bccc':'#cfe4f6'),HR=rmp('#e6f4ff'),DR=rmp('#5a9ad8'),IC=rmp('#8fd0f8');
 return pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,23)*0.1;
  {const q=spikes(x,y,[[36,37,-2.5,10,2.6],[39,35,-2.0,8,2.2],[60,37,-0.65,10,2.6],[57,35,-1.15,8,2.2],[40,52,2.6,7,2],[56,52,0.55,7,2]],[150,210,250],[255,255,255]);if(q)return q;const cd=Math.abs(dx)+Math.abs(y-43.5);if(cd<3.2&&!st)return cd<1.3?WHT:[90,230,255];}
  if(a){if(Math.abs(y-43)<1.3&&x>=30&&x<76)return pick(IC,0.7-(y-43)/3,i,j);if(x>=74&&x<96&&Math.abs(y-43)<(96-x)*0.24+0.4)return Math.abs(y-42.5)<0.9?WHT:pick(IC,0.86-(y-43)/8,i,j);if(x>60&&x<92&&Math.abs(y-43)<7&&((i*3+j*7)%11===0))return WHT;}else{if(Math.abs(x-80)<1.3&&y>=22&&y<90)return pick(IC,0.7-(x-80)/3,i,j);if(y>=2&&y<24&&Math.abs(x-80)<(y-1)*0.24+0.4)return Math.abs(x-80.5)<0.9?WHT:pick(IC,0.86-(x-80)/8,i,j);}
  for(const [cx,cy,r] of [[13,24,3.2],[86,60,2.6],[11,64,2.8],[30,8,2.2]])if(Math.abs(x-cx)+Math.abs(y-cy)*0.7<r)return x<cx?WHT:[150,220,255];
  for(const [o,h] of [[-8,7],[-4,10.5],[0,14],[4,10.5],[8,7]])if(y<13&&y>13-h&&Math.abs(dx-o)<(y-(13-h))*0.22+0.3)return dx<o?WHT:pick(IC,0.8,i,j);
  if(EL(x,y,48,16,9.8,7.4)<1&&y<14.2+ax*ax*0.045)return pick(HR,0.88-dx/40-(y-9)/40+(Math.abs((dx*1.2+y)%4.4-2.2)<0.6?-0.2:0),i,j);
  if(EL(x,y,48,22.6,7.2,8.8)<1){
   if(st){if(Math.abs(y-22.2)<0.6&&Math.abs(ax-3.3)<1.9)return [90,120,160];}
   else{if(Math.abs(y-20.8)<0.55&&Math.abs(ax-3.3)<2.2)return [50,80,140];if(Math.abs(y-22.1)<0.85&&Math.abs(ax-3.3)<1.8)return Math.abs(ax-3.2)<0.7?WHT:[70,220,255];}
   if(Math.abs(y-18.6)<0.45&&Math.abs(ax-3.4)<2)return pick(DR,0.4,i,j);
   if(Math.abs(y-27.6)<0.75&&ax<1.9)return y<27.6?[110,160,220]:[84,130,200];
   if(Math.abs(y-25.2)<0.6&&Math.abs(dx-0.5)<0.6)return pick(SK,0.4,i,j);
   if(Math.hypot(ax-4.4,y-25)<1.5)return pick(SK,0.92,i,j);
   return pick(SK,0.7-dx/17-(y-22)/26,i,j);}
  if(ax<2.3&&y>=30&&y<35)return pick(SK,0.46-dx/10,i,j);
  if(SG(x,y,a?[[59,37],[66,45],[72,43]]:[[59,37],[70,45],[78,37]])<2.1)return pick(SK,0.66-(y-36)/30,i,j);
  if(SG(x,y,[[37,37],[28,47],[23,57]])<2.1)return pick(SK,0.64-(x-24)/40,i,j);
  if(EL(x,y,48,36.4,11.5,3.8)<1&&y<38.4)return pick(SK,0.72-dx/26-(y-34)/14,i,j);
  const hwB=y<42?8.8-(42-y)*0.2:8.8-(y-42)*0.52;
  if(y>=37.6&&y<50&&ax<hwB){const bl=Math.max(0,1-Math.hypot(ax-4.2,y-41.5)/4.4);if(y<39)return WHT;if(Math.abs(y-45.4)<0.5&&ax>1&&ax<7)return pick(DR,0.3,i,j);return pick(DR,0.56+bl*0.34-dx/34-(y-40)/30+n,i,j);}
  if(y>=50&&y<93){const t=Math.max(0,(y-64)/29),cx=48+Math.sin((y-64)*0.17)*7*t,hw=y<64?5.4+(y-50)*0.52:12.6*(1-t)**0.8,u=x-cx;if(Math.abs(u)<hw){if(y>80&&((i+j)&1))return null;if(Math.abs(Math.abs(u)-hw)<1.1)return WHT;return pick(y>72?IC:DR,0.6-u/(hw*2.4+1)-(y-50)/80+(Math.abs((u+30)%5-2.5)<0.6?0.2:0)+n,i,j);}}
  for(const s of [-1,1]){const d=SG(x,y,[[48+s*8,16],[48+s*20,30],[48+s*27,50],[48+s*23,70]]);const w=5.6-Math.max(0,(y-30)/40)*3.6;if(d<w&&y<72)return pick(HR,0.86-s*dx/160-(y-14)/260+(Math.abs((x+y*0.6)%5-2.5)<0.7?-0.2:0)-(d>w-1.2?0.18:0),i,j);}
  return null;},x=>detailPass(x,96,96,DET.ysolde));}
/* Seraphon: alter Magier mit Zauberbuch */
function seraphonNeu(st,a){const SK=rmp('#dfb494'),BD=rmp('#eef0f6'),RB=rmp('#48307e'),MT=rmp('#2e2056'),GD=rmp('#ecc850'),BK=rmp('#7a4a2a');
 return pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-46,ax=Math.abs(dx),n=vnoise(i/3,j/3,29)*0.1;
  if(!st){for(const [cx,cy,r] of [[82,13,3.4],[87,27,2.8],[77,6,2.4]])if(Math.abs(x-cx)+Math.abs(y-cy)*0.75<r)return x<cx-0.4?WHT:[170,236,255];
   for(const q of (a?[-0.7,-0.45,-0.2,0.05,0.3,0.55,0.8]:[-0.5,-0.18,0.14,0.46])){const ex=17+Math.sin(q)*(a?40:30),ey=42-Math.cos(q)*(a?40:30);if(segDist(x,y,17,43,ex,ey)<(a?1.2:0.8)&&(a||((i+j)&1)))return [255,244,170];}if(a){const d=Math.hypot(x-75.5,y-18);if(d>3.4&&d<8&&((i+j)&1))return [200,240,255];}}
  if(x>5&&x<29&&y>41.5-(Math.abs(x-17))*0.1&&y<55){if(Math.abs(x-17)<0.8)return pick(BK,0.3,i,j);if(x<7.2||x>26.8||y>53)return pick(BK,0.62-(y-42)/30,i,j);if(Math.floor(y)%3===0&&Math.abs(Math.abs(x-17)-5.4)<3.6)return st?[150,130,110]:[130,90,160];return st?[214,202,176]:[252,244,214];}
  if(Math.hypot(x-21,y-56)<2.8)return pick(SK,0.6,i,j);
  if(Math.hypot(x-75.5,y-20)<3.2||SG(x,y,[[75,18],[73,13]])<0.9||SG(x,y,[[76.5,18],[77.5,13]])<0.9||SG(x,y,[[78,19],[81,15.5]])<0.9)return pick(SK,0.7-(x-75)/10,i,j);
  if(EL(x,y,46,22,8.6,9.8)<1){
   if(Math.abs(y-(19.3+ax*0.2))<1.3&&ax>1.2&&ax<6.8)return pick(BD,0.8-(ax)/20,i,j);
   if(st){if(Math.abs(y-22.2)<0.5&&Math.abs(ax-3.4)<1.4)return [80,56,50];}else if(Math.abs(y-22)<0.85&&Math.abs(ax-3.4)<1.2)return Math.abs(dx>0?dx-3:dx+3.8)<0.5?WHT:[40,36,70];
   if(Math.abs(y-14.6)<0.4&&ax<4.6||Math.abs(y-16.6)<0.4&&ax<5.4)return pick(SK,0.4,i,j);
   if(Math.abs(y-23.8)<0.4&&Math.abs(ax-5.6)<1.3)return pick(SK,0.38,i,j);
   if(EL(x,y,46.4,25.4,2.1,3.2)<1)return pick(SK,0.86-(x-46)/5-(y-24)/8,i,j);
   if(y>26.8)return pick(BD,0.74-dx/20+(Math.abs((x+y)%3.6-1.8)<0.5?-0.16:0),i,j);
   return pick(SK,0.7-dx/19-(y-13)/26+n,i,j);}
  for(const s of [-1,1])if((x-46)*s>6.4&&(x-46)*s<11-(y-18)*0.06&&y>16&&y<36)return pick(BD,0.66-s*(x-46)/40-(y-16)/50+(Math.floor(y)%3===0?-0.14:0),i,j);
  if(y>=27&&y<60&&ax<8.4-(y-27)*0.16-(y>50?(y-50)*0.5:0))return pick(BD,0.8-dx/18-(y-27)/60+(Math.abs((x*1.2+y*0.5)%4-2)<0.55?-0.2:0),i,j);
  if(SG(x,y,[[59,40],[70,35],[75,24]])<5-(y<30?1.4:0))return Math.abs(SG(x,y,[[59,40],[70,35],[75,24]])-4)<0.7&&y<28?pick(GD,0.6,i,j):pick(RB,0.62-(x-66)/30-(y-24)/50+n,i,j);
  if(SG(x,y,[[33,40],[25,49],[22,55]])<5.4)return pick(RB,0.66-(x-22)/30-(y-40)/50+n,i,j);
  if(EL(x,y,46,37,17.5,7.2)<1&&y>30){if(EL(x,y,46,37,17.5,7.2)>0.78)return pick(GD,0.62-dx/40,i,j);return pick(MT,0.72-dx/40-(y-32)/20+n,i,j);}
  const hw=13+(y-34)*0.23+Math.sin(x*0.4)*0.6;
  if(y>=34&&y<92&&ax<hw){if(y>88.6)return pick(GD,0.6-dx/50,i,j);if(Math.abs(y-61)<1.2)return pick(GD,0.55-dx/40,i,j);if(hash2(i>>2,j>>2,77)>0.42&&(i&3)===1&&(j&3)===1)return [255,236,140];return pick(RB,0.62-dx/(hw*2.3)-(y-34)/110+(Math.abs((dx+50)%7-3.5)<0.7?-0.17:0)+n,i,j);}
  return null;},x=>detailPass(x,96,96,DET.seraphon));}
/* Malgrim: Dämonenkönig */
function malgrimNeu(st,a){const SK=rmp('#6a1a22'),HN=rmp('#cdbd9a'),AR=rmp('#2a2630'),GD=rmp('#e0b040'),WG=rmp('#3a1018'),CP=rmp('#7a1420');
 return pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,31)*0.1;
  {const q=spikes(x,y,[[13,40,3.0,8,2.8],[13,50,3.1,8,2.8],[14,60,3.2,7,2.6],[30,64,2.4,7,2.4],[66,64,0.75,7,2.4],[36,66,1.9,6,2.2],[60,66,1.25,6,2.2]],[120,110,130],[255,150,40]);if(q)return q;}
  if(a&&!st&&Math.abs(x-82)<6+Math.sin(y*0.7)*2&&y>=0&&y<55&&Math.abs(x-82)>2.6&&((i+j)&1))return pick(P_EMB,0.7-(Math.abs(x-82))/14,i,j);
  if(Math.abs(x-82)<2.3+(Math.floor(y)%6<2?1.1:0)-(y<10?(10-y)*0.3:0)&&y>=2&&y<55)return Math.abs(x-82)<0.9?pick(AR,0.7,i,j):(st?pick(rmp('#8a8a9a'),0.7,i,j):pick(P_EMB,0.62+(x<82?0.2:0)-(y)/160,i,j));
  if(Math.abs(y-56.5)<1.9&&Math.abs(x-82)<10)return pick(GD,0.66-(x-82)/30,i,j);if(Math.abs(x-82)<1.6&&y>=58&&y<68)return pick(AR,0.5,i,j);if(Math.hypot(x-82,y-69.4)<2.5)return [255,60,50];
  if(!st&&ax<7.5&&y<13&&y>12-(5+(a?8:4.5)*Math.abs(Math.sin(x*1.35)))-(ax<1.5?2:0))return pick(P_EMB,0.9-(12-y)/14,i,j);
  for(const s of [-1,1]){const p=[[48+s*8,16],[48+s*19,6],[48+s*27,12],[48+s*25,22]];for(let k=1;k<4;k++){const d=segDist(x,y,p[k-1][0],p[k-1][1],p[k][0],p[k][1]);if(d<4.4-k*0.95)return (Math.floor(x*0.7+y)%3===0)?pick(HN,0.4,i,j):pick(HN,0.78-s*(x-p[k][0])/14-(y-4)/40,i,j);}}
  if(EL(x,y,48,22,9.2,10.2)<1||(y>=28&&y<36&&ax<7.6-(y-28)*0.5)){
   if(Math.abs(y-(18.2+ax*0.36))<1.3&&ax>1&&ax<7.6)return pick(AR,0.3,i,j);
   if(!st&&y>19.6+ax*0.3&&y<22.6+ax*0.1&&ax>1.8&&ax<6.6)return a||(ax<4.6&&y>20.6)?WHT:[255,150,40];
   if(st&&Math.abs(y-21.6)<0.5&&ax>2&&ax<6.2)return pick(AR,0.3,i,j);
   if(Math.abs(y-25.4)<0.9&&Math.abs(ax-1)<0.6)return [20,8,10];
   if(Math.hypot(ax-5.4,y-25.6)<2.4)return pick(SK,0.22,i,j);
   if(y>27.6&&y<32.6&&ax<6.6-(y-27.6)*0.2){if(y<29.4&&(Math.floor(x)%3!==1))return [246,240,226];if(Math.abs(ax-5)<0.9&&y>28.6)return [246,240,226];if(y>31.4&&(Math.floor(x)%3===0))return [246,240,226];return [36,6,10];}
   if(y>=33)return pick(AR,0.4,i,j);
   return pick(SK,0.7-dx/20-(y-13)/26+n,i,j);}
  if(y>=33&&y<38&&ax<11)return Math.hypot(dx,y-35.6)<1.6?[255,60,50]:pick(GD,0.66-dx/26-(y-33)/14,i,j);
  for(const s of [-1,1]){const cx=48+s*23;for(const o of [-5,0,5])if(y<30&&y>30-(9-Math.abs(o)*0.6)&&Math.abs(x-cx-o-s*(30-y)*0.3)<(y-(21+Math.abs(o)*0.6))*0.26)return pick(HN,0.8-(30-y)/20,i,j);if(EL(x,y,cx,36,11.5,8.2)<1)return EL(x,y,cx,36,11.5,8.2)>0.76?pick(GD,0.62-s*(x-cx)/30,i,j):pick(AR,0.86-(x-cx)/26-(y-30)/22+n,i,j);}
  if(SG(x,y,[[72,42],[80,57]])<5.2)return Math.abs(y-50)<0.9?pick(GD,0.55,i,j):pick(AR,0.7-(x-76)/18+n,i,j);
  if(SG(x,y,[[24,42],[18,58],[20,69]])<5.2)return Math.abs(y-56)<0.9?pick(GD,0.55,i,j):pick(AR,0.7-(x-20)/18+n,i,j);
  for(const k of [-3,0,3])if(segDist(x,y,20+k,71,20+k*1.6,78)<1.1)return [236,226,204];
  const hwT=y<48?18.4:18.4-(y-48)*0.5;
  if(y>=36&&y<63&&ax<hwT){const d=Math.hypot(dx,y-47);if(d<3.4)return st?pick(AR,0.3,i,j):(d<1.5?WHT:[255,60,40]);if(d<4.8)return pick(GD,0.7,i,j);
   if(!st&&(SG(x,y,[[38,40],[42,50],[39,58]])<0.7||SG(x,y,[[58,40],[54,50],[57,58]])<0.7||SG(x,y,[[42,50],[45,54]])<0.7||SG(x,y,[[54,50],[51,54]])<0.7))return [255,110,40];
   if(Math.abs(ax-hwT)<1.3||Math.abs(y-55)<0.7)return pick(GD,0.55-dx/50,i,j);return pick(AR,0.74-dx/44-(y-38)/60+n,i,j);}
  if(y>=63&&y<77&&ax<14+(y-63)*0.2)return Math.abs((dx+56)%7-3.5)<0.8||y>75.4?pick(GD,0.56,i,j):pick(AR,0.62-dx/40-(y-63)/40+n,i,j);
  for(const s of [-1,1]){const cx=48+s*7;if(Math.abs(x-cx)<5&&y>=77&&y<89)return Math.abs(y-80)<0.8?pick(GD,0.5,i,j):pick(AR,0.66-(x-cx)/12-(y-77)/40,i,j);if(EL(x,y,cx+s*1.5,90.6,7.4,3.2)<1)return pick(AR,0.44-(x-cx)/20,i,j);}
  if(y>=40&&y<93-Math.abs(((x+3)%9)-4.5)*1.3&&ax<21+(y-40)*0.12)return pick(CP,0.5-dx/70-(y-40)/90+(Math.abs((ax)%6-3)<0.7?-0.16:0)+n,i,j);
  for(const s of [-1,1]){const u=(x-48)*s;if(u>10&&u<47){const top=34-(u-10)*0.78+(u>40?(u-40)*1.6:0),bot=40+(u-10)*0.62-Math.abs(((u-10)%12.3)-6.15)*2.2;if(y>top&&y<bot){if(y<top+2.6||Math.abs((u-10)%12.3)<1.2)return pick(AR,0.6-(y-top)/50,i,j);if(vnoise(i/2.4,j/2.4,88)>0.8)return null;return pick(WG,0.66-(y-top)/44-u/150+n,i,j);}}}
  return null;},x=>detailPass(x,96,96,DET.malgrim));}
const bigN=(fn,st,a)=>{const c=fn(st,a);c._ox=-8;c._oy=-16;c._boss=1;return c;};
NERIDA[0]=neridaNeu(0);NERIDA[1]=neridaNeu(1);NERIDA[2]=neridaNeu(0,1);for(const c of NERIDA)c._boss=1;
BORVAK[0]=bigN(borvakNeu,0);BORVAK[1]=bigN(borvakNeu,1);BORVAK[2]=bigN(borvakNeu,0,1);IGNAR[0]=bigN(ignarNeu,0);IGNAR[1]=bigN(ignarNeu,1);IGNAR[2]=bigN(ignarNeu,0,1);YSOLDE[0]=bigN(ysoldeNeu,0);YSOLDE[1]=bigN(ysoldeNeu,1);YSOLDE[2]=bigN(ysoldeNeu,0,1);
redraw(SERAPHON,bigN(seraphonNeu,0));redraw(MALGRIM,bigN(malgrimNeu,0));SERAPHON._boss=MALGRIM._boss=1;const SERA_ATK=bigN(seraphonNeu,0,1),SERA_STUN=bigN(seraphonNeu,1),MALG_ATK=bigN(malgrimNeu,0,1),MALG_STUN=bigN(malgrimNeu,1);

/* Seraphons Buchzauber: Lichtstrahlen, die an den Wänden gespiegelt werden */
function seraBeams(e,dt){const m=S.map,P=S.p;m.beams=m.beams||[];for(const b of m.beams){b.t+=dt;if(!b.hit&&b.t>0.85&&b.t<1.15&&P.inv<=0&&!S.dialog){const px=P.x+8,py=P.y+10;if(Math.min(segDist(px,py,b.a[0],b.a[1],b.b[0],b.b[1]),segDist(px,py,b.b[0],b.b[1],b.c[0],b.c[1]))<6){b.hit=1;if(P.mirrorT>0){sfx('reflect');burst(px,py,'#fff6c8',10,'#c8a0ff');}else hurtPlayer(2,b.b[0],b.b[1]);}}}
  m.beams=m.beams.filter(b=>b.t<1.2);if(['stun','gone','dead'].includes(e.state)||S.cut||S.dialog||e.hp<=0)return;e.bT=(e.bT==null?3:e.bT)-dt;if(e.bT>0)return;e.bT=e.rage>1?3.2:5;
  const ox=e.x,oy=e.y+8,base=Math.atan2(P.y+10-oy,P.x+8-ox),L=e.rage>1?[-0.45,0,0.45]:[-0.3,0.3];sfx('volley');
  for(const o of L){const an=base+o+(Math.random()-.5)*0.2;let vx=Math.cos(an),vy=Math.sin(an);const tx=vx>0?(238-ox)/vx:vx<0?(18-ox)/vx:9e9,ty=vy>0?(174-oy)/vy:vy<0?(18-oy)/vy:9e9,t=Math.min(tx,ty),bx=ox+vx*t,by=oy+vy*t;if(tx<ty)vx=-vx;else vy=-vy;
    const tx2=vx>0?(238-bx)/vx:vx<0?(18-bx)/vx:9e9,ty2=vy>0?(174-by)/vy:vy<0?(18-by)/vy:9e9,t2=Math.min(tx2,ty2,150);m.beams.push({a:[ox,oy],b:[bx,by],c:[bx+vx*t2,by+vy*t2],t:0});}}
function drawSeraBeams(){const m=S.map;if(!m.beams||!m.beams.length)return;g.save();g.globalCompositeOperation='lighter';for(const b of m.beams){const fire=b.t>0.85;g.strokeStyle=fire?'rgba(255,246,200,.95)':`rgba(200,170,255,${0.25+0.25*Math.sin(animT*30)})`;g.lineWidth=fire?3.2:0.8;if(!fire)g.setLineDash([3,3]);else g.setLineDash([]);g.beginPath();g.moveTo(b.a[0],b.a[1]+HUDH);g.lineTo(b.b[0],b.b[1]+HUDH);g.lineTo(b.c[0],b.c[1]+HUDH);g.stroke();
    g.fillStyle=fire?'#ffffff':'rgba(170,236,255,.8)';g.beginPath();g.moveTo(b.b[0],b.b[1]+HUDH-4);g.lineTo(b.b[0]+3,b.b[1]+HUDH);g.lineTo(b.b[0],b.b[1]+HUDH+4);g.lineTo(b.b[0]-3,b.b[1]+HUDH);g.fill();}g.restore();}
