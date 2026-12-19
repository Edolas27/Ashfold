/* ---------------- Runde 2c: Bosse neu gezeichnet (grösser, epischer) und zusätzliche Angriffe ---------------- */
function lordImg(o){const S0=o.size||96,k=96/S0;const AR=ramp(o.armor),TR=ramp(o.trim||'#e0b040'),CP=ramp(o.cape||'#7a2230'),DK=ramp('#2a2630'),ST=ramp('#aab2c2'),WD=ramp('#7a4a2a'),GL=hx3(o.glow||'#ff5030'),WH=[255,250,230];
  const glow=(d,r)=>d<r*0.45?WH:d<r?GL:null;
  return pixArt(S0,S0,(i,j)=>{const x=(i+0.5)*k,y=(j+0.5)*k,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,o.seed||5)*0.12;
  /* Waffe (rechte Hand, x um 80) */
  const w=o.weapon;
  if(w==='pick'){if(segDist(x,y,76,88,82,26)<1.7)return pick(WD,0.6+n,i,j);const a=Math.hypot(x-82,y-40);if(Math.abs(a-17)<2.6-Math.abs(x-82)*0.09&&y<34)return pick(ST,0.85-(x-82)/40+n,i,j);if(Math.abs(x-82)<3.4&&y>21&&y<30)return pick(TR,0.6,i,j);}
  if(w==='hammer'){if(Math.abs(x-80)<1.8&&y>=28&&y<88)return pick(WD,0.55+n,i,j);if(x>66&&x<94&&y>8&&y<29){if(o.hot)return pick(P_EMB,0.75-(y-8)/40+n*2,i,j);if(Math.abs(x-70)<1.2||Math.abs(x-90)<1.2||Math.abs(y-18.5)<1)return pick(TR,0.55,i,j);return pick(ST,0.75-(x-66)/60-(y-8)/40+n,i,j);}}
  if(w==='spear'){if(Math.abs(x-82)<1.4&&y>=18&&y<92)return pick(ST,0.5+n,i,j);if(y>=1&&y<20&&Math.abs(x-82)<(y-0.5)*0.32+0.4)return Math.abs(x-82)<0.8?WH:[170,226,255];if(Math.abs(y-21)<1.6&&Math.abs(x-82)<5)return pick(TR,0.6,i,j);}
  if(w==='staff'){if(Math.abs(x-82)<1.5&&y>=20&&y<92)return pick(TR,0.5+n,i,j);const d=Math.hypot(x-82,y-12);const g1=glow(d,6);if(g1)return g1;if((Math.abs(x-82)<1&&y<26)||(Math.abs(y-12)<1&&Math.abs(x-82)<11)||Math.abs(d-8.5)<0.9)return pick(TR,0.8,i,j);}
  if(w==='sword'){if(Math.abs(x-82)<3.4-(y<10?(10-y)*0.34:0)&&y>=1&&y<58)return Math.abs(x-82)<0.8?pick(DK,0.5,i,j):(o.blade?pick(ramp(o.blade),0.8-(x-82)/8-(y)/140,i,j):pick(ST,0.85-(x-82)/8,i,j));if(Math.abs(y-59.5)<2&&Math.abs(x-82)<10)return pick(TR,0.65-(x-82)/30,i,j);if(Math.abs(x-82)<1.6&&y>=61&&y<71)return pick(WD,0.4,i,j);if(Math.hypot(x-82,y-72.5)<2.6)return GL;}
  if(w==='trident'){if(Math.abs(x-82)<1.4&&y>=20&&y<92)return pick(TR,0.5+n,i,j);if(y>=2&&y<20&&(Math.abs(x-82)<1.3||Math.abs(Math.abs(x-82)-6)<1.3-(y<6?(6-y)*0.2:0)))return pick(TR,0.8,i,j);if(Math.abs(y-19.5)<1.6&&Math.abs(x-82)<7.4)return pick(TR,0.6,i,j);}
  /* Schild (linke Hand) */
  if(o.shield){const d=((x-17)/11)**2+((y-58)/15)**2;if(d<1){if(d>0.72)return pick(TR,0.6-(x-17)/30,i,j);if(Math.abs(x-17)<1.3||Math.abs(y-56)<1.3)return WH;return pick(ramp(o.shield),0.75-(x-17)/26-(y-58)/40+n,i,j);}}
  /* Kopfschmuck */
  const h=o.head;
  if(h==='miner'){const d=Math.hypot(dx,y-9);const g1=glow(d,5);if(g1&&!o.stun)return g1;if(d<6.5)return pick(TR,0.55,i,j);}
  if(h==='horns'){for(const s of [-1,1]){const hx=48+s*(11+(22-y)*0.55),t=(22-y)/22;if(y>0&&y<22&&Math.abs(x-hx)<3.2*(1-t*0.85))return pick(ramp(o.horn||'#e8dcc0'),0.8-t*0.4-s*(x-hx)/8,i,j);}}
  if(h==='crest'){if(y>=0&&y<14&&Math.abs(dx)<(y*0.2)+0.5)return Math.abs(dx)<0.8?WH:[190,232,255];for(const s of [-1,1])if(segDist(x,y,48+s*8,14,48+s*17,3)<1.8)return [210,240,255];}
  if(h==='wizard'){if(y>=0&&y<19&&ax<1+y*0.62+(y>15?5:0))return Math.hypot(dx-2,y-10)<2.2?pick(TR,0.85,i,j):pick(CP,0.72-dx/22-(y)/60+n,i,j);if(Math.abs(y-19.5)<2.2&&ax<19)return pick(CP,0.5-dx/40,i,j);if(Math.abs(y-17)<1&&ax<11)return pick(TR,0.7,i,j);}
  if(h==='crown'){if(y>=4&&y<15&&ax<12){const sp=Math.abs((ax%6)-3)*1.6;if(y>=11||y>4+sp){if(Math.hypot(dx,y-11.5)<2.2)return GL;return pick(TR,0.75-dx/24-(y-4)/26,i,j);}}}
  if(h==='coral'){for(const s of [-1,0,1]){if(segDist(x,y,48+s*7,12,48+s*11,2+Math.abs(s)*3)<1.5)return [255,130,120];}}
  /* Augen und Visier */
  if(!o.stun&&Math.abs(y-24)<1.8&&Math.abs(ax-4.6)<2.4)return Math.abs(ax-4.6)<1?WH:GL;
  if(o.stun&&Math.abs(y-24.5)<0.9&&Math.abs(ax-4.6)<2.4)return pick(DK,0.3,i,j);
  if(o.beard&&y>26&&y<52-ax*1.1&&ax<9)return pick(ramp('#e8e8f0'),0.82-dx/20-(y-26)/50+(Math.abs((x+y)%4)<0.8?-0.15:0),i,j);
  if(Math.abs(y-24)<3.2&&ax<8.5)return pick(DK,0.28,i,j);
  /* Kopf */
  if(h==='hood'||h==='coral'||h==='wizard'){if((dx/11.5)**2+((y-24)/11.5)**2<1)return (dx/8)**2+((y-25)/8)**2<1?pick(DK,0.3,i,j):pick(CP,0.62-dx/26-(y-14)/40+n,i,j);}
  else if((dx/10.5)**2+((y-23)/11)**2<1){if(Math.abs(dx)<1.2&&y<20)return pick(AR,1,i,j);if(Math.abs(y-30)<1&&ax<8)return pick(TR,0.6,i,j);return pick(AR,0.72-dx/22-(y-13)/36+n,i,j);}
  if(o.hair&&ax>8&&ax<14-(y-24)*0.05&&y>18&&y<56)return pick(ramp(o.hair),0.6-dx/30+(Math.abs((y+ax)%5)<1?0.2:0),i,j);
  /* Schulterplatten */
  for(const s of [-1,1]){const d=Math.hypot(x-(48+s*22),(y-37)*1.15);if(d<10.5){if(d>8.6)return pick(TR,0.6-s*(x-48-s*22)/20,i,j);return pick(AR,0.82-(x-(48+s*22))/22-(y-30)/30+n,i,j);}
    if(o.spikes&&y<30&&y>18&&Math.abs(x-(48+s*24)-s*(30-y)*0.3)<(y-18)*0.3)return pick(ST,0.85,i,j);}
  /* Arme und Handschuhe */
  if(ax>19&&ax<29&&y>=40&&y<64)return pick(o.robe?CP:AR,0.55-dx/60-(y-40)/50+n,i,j);
  if(Math.hypot(ax-25,y-66)<5.4)return pick(o.robe?DK:AR,0.5-dx/60+n,i,j);
  /* Rumpf */
  if(ax<19-(y>50?(y-50)*0.18:0)&&y>=33&&y<62){if(o.emblem&&Math.hypot(dx,y-45)<5){const d=Math.hypot(dx,y-45);return o.stun?pick(DK,0.4,i,j):(d<2.2?WH:GL);}if(Math.abs(Math.hypot(dx,y-45)-6.4)<1&&o.emblem)return pick(TR,0.7,i,j);
    if(o.robe){if(ax<1.4)return pick(TR,0.6,i,j);return pick(CP,0.6-dx/40-(y-33)/70+n,i,j);}
    if(Math.abs(y-40)<0.9||Math.abs(y-52)<0.9||(Math.abs(dx)<0.9&&y>40))return pick(AR,0.28,i,j);return pick(AR,0.68-dx/40-(y-33)/60+n,i,j);}
  if(ax<17&&y>=62&&y<67)return ax<3?pick(TR,0.85,i,j):pick(WD,0.4-dx/60,i,j);
  /* Rock, Robe oder Beine */
  if(o.robe){const hw=17+(y-66)*0.42+Math.sin(x*0.35)*0.8;if(y>=66&&y<92&&ax<hw){if(y>88.5)return pick(TR,0.55,i,j);if(ax<1.4)return pick(TR,0.6,i,j);return pick(CP,0.56-dx/50-(y-66)/80+(Math.abs((dx+60)%7-3.5)<0.7?-0.18:0)+n,i,j);}}
  else{if(y>=66&&y<78&&ax<16+(y-66)*0.3){return Math.abs((dx+48)%8-4)<0.8||y>76?pick(TR,0.5,i,j):pick(o.skirt?ramp(o.skirt):AR,0.55-dx/40-(y-66)/40+n,i,j);}
    if(y>=78&&y<86&&Math.abs(ax-9)<5.5)return pick(DK,0.55-dx/60,i,j);if(y>=84&&y<93&&Math.abs(ax-9.5)<7)return y>90.5?pick(DK,0.3,i,j):pick(AR,0.55-dx/50-(y-84)/20+n,i,j);}
  /* Umhang hinten */
  if(o.cape&&!o.robe){const hw=27+(y-34)*0.2+Math.sin(y*0.3+x*0.1)*1.2;if(y>=34&&y<90+Math.sin(x*0.5)*2&&ax<hw&&ax>10)return pick(CP,0.5-dx/70-(y-34)/90+(Math.abs((ax)%6-3)<0.7?-0.16:0)+n,i,j);}
  return null;});}
function redraw(cv,src){cv.width=src.width;cv.height=src.height;cv.getContext('2d').drawImage(src,0,0);cv._hd=true;cv._ox=src._ox;cv._oy=src._oy;return cv;}
function big(o){const c=lordImg(o);c._ox=-8;c._oy=-16;return c;}
const L_BORVAK={armor:'#6a6e78',trim:'#d8a040',cape:'#5a3a20',glow:'#ffd060',weapon:'pick',head:'miner',spikes:1,emblem:1,skirt:'#5a3a20',seed:11};
const L_IGNAR={armor:'#3a3238',trim:'#c8702a',cape:'#8a2a1a',glow:'#ff6a20',weapon:'hammer',head:'horns',horn:'#e0b060',spikes:1,emblem:1,skirt:'#8a2a1a',seed:17};
const L_YSOLDE={armor:'#a8cce4',trim:'#e8f4fc',cape:'#3a6aa8',glow:'#7fd8ff',weapon:'spear',head:'crest',shield:'#5a8ac8',emblem:1,skirt:'#3a6aa8',hair:'#e8f4fc',seed:23};
const L_SERAPHON={armor:'#5a3a8a',trim:'#f0d060',cape:'#5a3a9a',glow:'#ffe680',weapon:'staff',head:'wizard',robe:1,beard:1,emblem:1,seed:29};
const L_MALGRIM={armor:'#221c26',trim:'#e0b040',cape:'#a01c2c',glow:'#ff2030',weapon:'sword',blade:'#9a8aa2',head:'crown',spikes:1,emblem:1,skirt:'#5a1420',seed:31};
BORVAK[0]=big(L_BORVAK);BORVAK[1]=big(Object.assign({},L_BORVAK,{stun:1,armor:'#7a5a3a'}));
IGNAR[0]=big(L_IGNAR);IGNAR[1]=big(Object.assign({},L_IGNAR,{stun:1,armor:'#e8742a',hot:1,horn:'#ffe0a0'}));
YSOLDE[0]=big(L_YSOLDE);YSOLDE[1]=big(Object.assign({},L_YSOLDE,{stun:1,shield:null}));
redraw(SERAPHON,big(L_SERAPHON));redraw(MALGRIM,big(L_MALGRIM));
const L_NERIDA={size:64,armor:'#2a6a6a',trim:'#f0d060',cape:'#1e6a6e',glow:'#5af0ff',weapon:'trident',head:'coral',robe:1,emblem:1,hair:'#3aa08a',seed:7};
NERIDA[0]=lordImg(L_NERIDA);NERIDA[1]=lordImg(Object.assign({},L_NERIDA,{stun:1}));
/* Drache (Malgrims zweite Gestalt) */
redraw(DRACHE,(()=>{const SC=ramp('#3a2a3e'),BL=ramp('#a01c2c'),HN=ramp('#e0d0b0'),c=pixArt(96,96,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-48,ax=Math.abs(dx),n=vnoise(i/3,j/3,37)*0.12;
  if(Math.abs(y-27)<1.8&&Math.abs(ax-4.5)<2.4)return Math.abs(ax-4.5)<1?[255,250,230]:[255,60,40];
  for(const s of [-1,1])if(y>2&&y<20&&Math.abs(x-(48+s*(7+(20-y)*0.5)))<2.6*(y/20))return pick(HN,0.8-(20-y)/40,i,j);
  if((dx/9)**2+((y-27)/11)**2<1||(ax<6-(y-36)*0.5&&y>=36&&y<42))return y>33&&ax<3&&Math.floor(x)%2?[255,240,220]:pick(SC,0.7-dx/20-(y-16)/40+n,i,j);
  if(ax<12-(y>62?(y-62)*0.3:0)&&y>=36&&y<78){if(ax<6.5&&y>42)return Math.floor(y)%5===0?pick(BL,0.4,i,j):pick(BL,0.75-dx/16-(y-42)/70,i,j);return pick(SC,0.6-dx/28-(y-36)/80+n,i,j);}
  const tx=48+Math.sin((y-70)*0.16)*9;if(y>=74&&y<95&&Math.abs(x-tx)<5-(y-74)*0.2)return pick(SC,0.5-(x-tx)/12+n,i,j);
  if(y>=66&&y<80&&Math.abs(ax-11)<4.5)return y>77?pick(HN,0.7,i,j):pick(SC,0.5-dx/50,i,j);
  if(ax>9&&ax<47&&y>14+(ax-9)*0.05){const top=38-Math.sin((ax-9)/38*Math.PI)*24,bot=62-(ax-9)*0.35+Math.abs(((ax-9)%9.5)-4.75)*1.6;if(y>top&&y<bot){if(y<top+2.4||Math.abs(((ax-9)%9.5))<1.1)return pick(SC,0.62-(y-top)/60,i,j);return pick(BL,0.5-(y-top)/70-ax/160+n,i,j);}
    if(Math.abs(ax-46)<2&&y>top-6&&y<=top)return pick(HN,0.75,i,j);}
  return null;});c._ox=-8;c._oy=-16;return c;})());
/* Zusätzliche Angriffe in der Wutphase */
function bossExtra(e,dt){if(!(e.rage>1)||['stun','gone','under','dead'].includes(e.state)||S.cut||S.dialog)return;e.xT=(e.xT==null?2.5:e.xT)-dt;if(e.xT>0)return;const P=S.p,w=e.hb?e.hb.w:16,cx=e.x+(e.hb?e.hb.x:0)+w/2,cy=e.y+(e.hb?e.hb.y+e.hb.h/2:8),a=Math.atan2(P.y+10-cy,P.x+8-cx);
  const sh=(x,y,ang,sp,big)=>S.shots.push({kind:'rock',orb:true,big:!!big,x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,life:3.5});sfx('spit');
  switch(e.type){
  case 'boss':for(const o of [-0.5,0,0.5])sh(cx,cy,a+o,95,true);e.xT=5;break;
  case 'nerida':if(e.state==='up'){for(let k=0;k<6;k++)sh(cx,cy,k*Math.PI/3+animT,70);e.xT=4.5;}else e.xT=0.5;break;
  case 'borvak':for(let k=0;k<5;k++)sh(24+Math.random()*208,18,Math.PI/2,80+Math.random()*40,true);S.shake=0.3;e.xT=4;break;
  case 'ignar':for(let k=0;k<10;k++)sh(cx,cy,k*Math.PI/5+animT,82);e.xT=4.2;break;
  case 'ysolde':for(const o of [-0.22,0,0.22])sh(cx,cy,a+o,150);e.xT=3.2;break;
  case 'seraphon':for(let k=0;k<7;k++)sh(20+k*36+Math.random()*10,18,Math.PI/2,70+Math.random()*50);e.xT=4;break;
  case 'malgrim':for(let k=0;k<12;k++)sh(cx,cy,k*Math.PI/6+animT,78);for(const o of [-0.2,0.2])sh(cx,cy,a+o,140,true);e.xT=3.6;break;}}
