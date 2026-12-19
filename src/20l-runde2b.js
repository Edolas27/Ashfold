/* ---------------- Runde 2b: Dorfbewohner detaillierter, Häuser individuell ---------------- */
function folkImg2(o,f){const hair=ramp(o.hair),cl=ramp(o.cloth),cl2=ramp(shadeHex(o.cloth,0.62)),hat=o.hat?ramp(o.hat):null,ST=ramp('#9aa2b2'),WD=ramp('#8a5a34'),WH=ramp('#e8e0d0'),GD=ramp('#e0b040');
  return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5+(j<26?f:0),dx=x-15,ax=Math.abs(dx);
  /* Gegenstand in der Hand (rechts) */
  if(o.tool==='hammer'){if(x>23&&x<28.5&&y>11&&y<15.5)return pick(ST,0.7-(x-23)/10-(y-11)/8,i,j);if(Math.abs(x-25.5)<0.9&&y>=15&&y<25)return pick(WD,0.6,i,j);}
  if(o.tool==='spear'){if(Math.abs(x-26)<0.8&&y>=6&&y<30)return pick(WD,0.55,i,j);if(y>=1&&y<7&&Math.abs(x-26)<(y-0.5)*0.42)return pick(ST,0.8-(x-26)/4,i,j);}
  if(o.tool==='rod'){if(segDist(x,y,24,23,30,3)<0.75)return pick(WD,0.65,i,j);if(Math.abs(x-30.3)<0.5&&y>3&&y<12)return [220,220,230];}
  if(o.tool==='cane'){if(Math.abs(x-25.5)<0.8&&y>=17&&y<30)return pick(WD,0.5,i,j);if(segDist(x,y,25.5,17,23.5,16)<0.8)return pick(WD,0.5,i,j);}
  if(o.tool==='mug'){if(x>22.5&&x<26.5&&y>17.5&&y<22.5)return y<19?[250,246,230]:pick(WD,0.7-(x-22.5)/8,i,j);if(Math.abs(Math.hypot(x-27,y-20)-1.6)<0.6&&x>26.4)return pick(WD,0.5,i,j);}
  if(o.tool==='bread'){if(((x-24.5)/3.4)**2+((y-20)/2.2)**2<1)return Math.abs((x-24.5)%2.2)<0.5&&y<20?[150,90,40]:pick(GD,0.45-(y-20)/8,i,j);}
  if(o.tool==='scroll'){if(x>22&&x<27.5&&y>17&&y<23)return (Math.floor(y)%2&&x>23&&x<26.5)?[150,120,90]:[240,228,196];}
  if(o.tool==='bag'){if(((x-8)/3.6)**2+((y-21)/3.4)**2<1)return Math.abs(y-19.5)<0.6?pick(GD,0.6,i,j):pick(WD,0.6-(x-8)/10-(y-21)/10,i,j);if(segDist(x,y,9,18,19,15.5)<0.7)return pick(WD,0.4,i,j);}
  if(o.tool==='fork'){if(Math.abs(x-26)<0.8&&y>=9&&y<30)return pick(WD,0.55,i,j);if(y>=2&&y<9&&(Math.abs(x-26)<0.6||Math.abs(Math.abs(x-26)-2)<0.6)||(Math.abs(y-8.5)<0.7&&Math.abs(x-26)<2.6))return pick(ST,0.75,i,j);}
  /* Kopfbedeckung */
  if(o.head==='helm'){if((dx/6.6)**2+((y-6.6)/5)**2<1&&y<9)return Math.abs(dx)<0.8?pick(ST,0.95,i,j):pick(ST,0.72-dx/14-(y-4)/10,i,j);if(Math.abs(dx)<0.9&&y>=9&&y<12)return pick(ST,0.6,i,j);if(Math.abs(y-9)<0.7&&ax<6.8)return pick(ST,0.45,i,j);}
  if(o.head==='bonnet'){if((dx/6.8)**2+((y-5.8)/4.4)**2<1&&y<8.4)return pick(WH,0.78-dx/16-(y-3)/12,i,j);if(Math.abs(y-8.2)<0.6&&ax<6.6)return pick(WH,0.5,i,j);}
  if(o.head==='bandana'){if((dx/6.3)**2+((y-6.5)/4.6)**2<1&&y<7.6)return (Math.floor(x+y)%4===0)?pick(WH,0.8,i,j):pick(hat,0.62-dx/14-(y-4)/9,i,j);if(x>20&&x<24&&y>6&&y<10&&(x-20)>(y-6)*0.6)return pick(hat,0.5,i,j);}
  if(o.head==='hat'){if((dx/8)**2+((y-6.2)/1.7)**2<1)return pick(hat,0.5-dx/18,i,j);if(ax<4.6&&y>1.8&&y<6){if(Math.abs(y-5)<0.6)return pick(GD,0.5,i,j);return pick(hat,0.7-dx/12-(y-2)/8,i,j);}}
  if(o.head==='straw'){if((dx/8.6)**2+((y-6.4)/1.9)**2<1)return (Math.floor(x)%2)?pick(GD,0.62,i,j):pick(GD,0.45,i,j);if(ax<4.4&&y>2.4&&y<6)return (Math.floor(y)%2)?pick(GD,0.7,i,j):pick(GD,0.5,i,j);}
  if(o.head==='hood'){if((dx/7.2)**2+((y-8)/7)**2<1&&((dx/5)**2+((y-10)/5)**2>1||y<6.2))return pick(cl2,0.62-dx/14-(y-4)/14,i,j);}
  if(o.bun&&Math.hypot(dx,y-2.6)<2.5)return pick(hair,0.7-dx/8,i,j);
  /* Gesicht */
  if(y>9.6&&y<11.6){if(Math.abs(ax-2.5)<0.75)return [34,26,34];if(Math.abs(ax-3.5)<0.5)return [246,246,250];}
  if(Math.abs(y-8.7)<0.5&&Math.abs(ax-2.7)<1.3&&!o.head)return pick(hair,0.25,i,j);
  if(o.scar&&segDist(x,y,17,8.5,19,12.5)<0.5)return [150,70,70];
  if(o.freckles&&Math.abs(y-12)<0.5&&(Math.abs(ax-2)<0.4||Math.abs(ax-3.6)<0.4))return [190,120,90];
  if(o.beard){if((dx/5)**2+((y-14.2)/3.6)**2<1&&y>12.3)return Math.abs(y-13.4)<0.5&&ax<1.2?[110,50,50]:pick(hair,0.72-dx/12-(y-13)/9,i,j);}
  else if(Math.abs(y-13.4)<0.5&&ax<1.3)return [170,80,80];
  if(!o.beard&&y>11.6&&y<13&&Math.abs(ax-3.9)<0.9)return [236,160,140];
  /* Haare */
  const hl=Math.abs((dx+y*0.5)%3.2-1.2)<0.5?0.18:0;
  if(!['helm','bonnet','hood'].includes(o.head)&&(dx/6.2)**2+((y-8)/5.8)**2<1&&y<9.4-(ax<3.2?1.3:0)&&!(o.bald&&y>5))return pick(hair,0.6-dx/14-(y-5)/11+hl,i,j);
  if(o.long&&ax>4.4&&ax<7&&y>=8.5&&y<19)return pick(hair,0.52-dx/16+hl,i,j);
  if(o.braid&&x>20&&x<23&&y>=9&&y<21)return Math.floor(y)%3===0?pick(hair,0.3,i,j):pick(hair,0.62,i,j);
  /* Kopf, Ohren, Hals */
  if((dx/5.4)**2+((y-10.2)/5.3)**2<1)return pick(P_SKIN,0.64-dx/13-(y-10)/13,i,j);
  if(Math.abs(ax-5.8)<0.8&&y>9.4&&y<11.8)return pick(P_SKIN,0.5,i,j);
  if(ax<2&&y>=14.6&&y<16.2)return pick(P_SKIN,0.42,i,j);
  /* Arme und Hände */
  if(ax>=5.2&&ax<8&&y>=15.8&&y<24.6){if(y>22.6)return pick(P_SKIN,0.58-(y-22.6)/6,i,j);if(Math.abs(y-22)<0.6)return pick(cl,0.85,i,j);return pick(o.sleeve?WH:cl,0.5-dx/30-(y-16)/22,i,j);}
  /* Rumpf */
  const hw=o.long?5.2+Math.max(0,y-18)*0.34:6-(y>19?0.5:0),bot=o.long?29.4:26;
  if(ax<hw&&y>=15.2&&y<bot){
    if(o.shawl&&y<19.5&&ax>1.5-(y-15.2)*0.2)return (Math.floor(x+y)%3===0)?pick(WH,0.7,i,j):pick(cl2,0.75-dx/14,i,j);
    if(y<18&&ax<(18-y)*0.75)return o.sleeve||o.apron?pick(WH,0.75,i,j):pick(P_SKIN,0.45,i,j);
    if(o.apron&&ax<3.6&&y>17.6){if(y>22&&y<25&&ax<2.4&&(Math.abs(y-22.3)<0.5||Math.abs(ax-2)<0.5))return pick(WH,0.45,i,j);return pick(WH,0.8-dx/12-(y-17)/22,i,j);}
    if(o.armor){if(Math.abs(y-19)<0.5||Math.abs(dx)<0.5)return pick(ST,0.4,i,j);if(y<22)return pick(ST,0.72-dx/12-(y-15)/14,i,j);}
    if(!o.long&&y>=21.4&&y<22.8)return ax<1.1?pick(GD,0.75,i,j):pick(WD,0.35,i,j);
    if(o.long&&y>bot-1.6)return pick(cl,0.92,i,j);
    if(o.long&&y>20&&Math.abs((dx+20)%3.4-1.7)<0.45)return pick(cl,0.3,i,j);
    if(o.vest&&ax>2.2&&y<22)return pick(cl2,0.6-dx/14-(y-15)/16,i,j);
    if(!o.long&&y>=22.8)return pick(cl2,0.6-dx/12-(y-22)/12,i,j);
    return pick(cl,0.64-dx/12-(y-15)/24,i,j);}
  /* Beine und Schuhe */
  if(!o.long&&(Math.abs(x-12.6)<2.2||Math.abs(x-17.4)<2.2)&&j>=26&&j<30){if(j>=28)return j===29?[30,22,26]:pick(WD,0.3,i,j);return pick(cl2,0.5-(j-26)/8,i,j);}
  return null;});}
Object.assign(FOLK_DEF.brenna,{tool:'hammer',head:'bandana',hat:'#b03a30',sleeve:0});Object.assign(FOLK_DEF.wirt,{tool:'mug',sleeve:1,bald:1});Object.assign(FOLK_DEF.reisender,{head:'hat',tool:'bag',vest:1});
Object.assign(FOLK_DEF.oma,{bun:1,shawl:1,tool:'cane'});Object.assign(FOLK_DEF.baeckerin,{head:'bonnet',tool:'bread',sleeve:1});Object.assign(FOLK_DEF.kind,{freckles:1,vest:1});
Object.assign(FOLK_DEF.bauer,{head:'straw',tool:'fork',vest:1});Object.assign(FOLK_DEF.fischer,{head:'hat',tool:'rod',vest:1});Object.assign(FOLK_DEF.lena,{braid:1,sleeve:1,apron:1});
Object.assign(FOLK_DEF.wache,{head:'helm',tool:'spear',armor:1});Object.assign(FOLK_DEF.geistw,{head:'helm',tool:'spear',armor:1});Object.assign(FOLK_DEF.bote,{head:'hood',tool:'bag'});Object.assign(FOLK_DEF.meister,{scar:1,vest:1,bald:1});
if(FOLK_DEF.mira)Object.assign(FOLK_DEF.mira,{tool:'scroll',braid:1,vest:1});
for(const k in FOLK_DEF)FOLK[k]=[folkImg2(FOLK_DEF[k],0),folkImg2(FOLK_DEF[k],1)];
/* Möbel und Deko für die einzelnen Häuser */
const R_ST=ramp('#8e96a6'),R_WD=ramp('#8a5a34'),R_DK=ramp('#4a3424'),R_GD=ramp('#e0b040'),R_WH=ramp('#e8e0d0'),R_HAY=ramp('#d8b850');
OBJ['@']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(y>=9&&y<15&&Math.abs(dx)<11-(dx<0?0:(y-9)*0.4)&&!(dx<-7&&y>12))return pick(R_ST,0.8-dx/26-(y-9)/9,i,j);if(dx<-8&&y>=10&&y<13&&dx>-14)return pick(R_ST,0.7,i,j);if(y>=15&&y<21&&Math.abs(dx)<4.5)return pick(R_ST,0.5-dx/14,i,j);if(y>=21&&y<25&&Math.abs(dx)<8)return pick(R_ST,0.42-dx/20,i,j);if(y>=25&&y<30&&Math.abs(dx)<9)return pick(R_WD,0.5-dx/22-(y-25)/12,i,j);return null;});
OBJ['&']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;const w=8.5-((y-17)/12)**2*2.2;if(y<5||y>29||Math.abs(dx)>w)return null;if(y<8)return (dx/8)**2+((y-6.5)/2)**2<1?pick(R_WD,0.8-Math.abs(dx)/20,i,j):null;if(Math.abs(y-11)<0.9||Math.abs(y-24)<0.9)return pick(R_ST,0.6-dx/16,i,j);return Math.abs(dx%4)<0.6?pick(R_WD,0.3,i,j):pick(R_WD,0.68-dx/14-(y-8)/40,i,j);});
OBJ['$']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(y<8||y>30)return null;if(y<13)return pick(R_WD,0.85-(y-8)/14+((i>>2)%2?0.05:0),i,j);if(y<14.5)return pick(R_DK,0.5,i,j);if(i%8===0||y>28)return pick(R_DK,0.45,i,j);return pick(R_WD,0.5-(y-14)/40,i,j);});
OBJ['*']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(y>=7&&y<20&&x>=2&&x<30){if(x>5&&x<27&&y>8.5&&y<18.5){if(segDist(x,y,8,16,13,11)<0.6||segDist(x,y,13,11,19,14)<0.6||segDist(x,y,19,14,24,10)<0.6)return [150,60,50];if(Math.hypot(x-24,y-10)<1.1)return [190,40,40];if(Math.abs(Math.hypot(x-10,y-12)-2.4)<0.5)return [90,130,170];return [236,222,186];}return pick(R_WD,0.7-(y-7)/30,i,j);}if(y>=20&&y<23&&x>=2&&x<30)return pick(R_DK,0.5,i,j);if(y>=23&&y<30&&(Math.abs(x-5)<2||Math.abs(x-27)<2))return pick(R_DK,0.45,i,j);return null;});
OBJ['^']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<3||y>30)return null;if(x<5||x>27||y<5||y>28||Math.abs(y-13)<1||Math.abs(y-21)<1)return pick(R_WD,0.5-(y-3)/60,i,j);const cy=y<13?10.4:y<21?18.4:26.4,cx=8+Math.floor((x-5)/7.4)*7.4+0.5;if(((x-cx)/3)**2+((y-cy)/2.2)**2<1)return Math.abs(x-cx)<0.5?[150,90,40]:pick(R_GD,0.5-(y-cy)/6-(x-cx)/12,i,j);return [40,28,26];});
OBJ['{']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,r=Math.hypot(x-16,y-13);if(r<8.5){const land=Math.sin(x*0.9+1)+Math.cos(y*0.8+x*0.3)>0.5;return land?[90,150,80].map(v=>v*(1.1-r/20)):[70,120,190].map(v=>v*(1.15-(x-12)/30-r/26));}if(Math.abs(r-9.6)<0.8&&x>12)return pick(R_GD,0.6,i,j);if(Math.abs(x-16)<1.2&&y>=22&&y<27)return pick(R_WD,0.5,i,j);if(y>=27&&y<30&&Math.abs(x-16)<6)return pick(R_WD,0.4-(x-16)/20,i,j);return null;});
OBJ['}']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const s=(cx,cy)=>((x-cx)/6.5)**2+((y-cy)/6)**2<1;if(s(11,22)||s(21,22)||s(16,13)){const cy=s(16,13)&&y<17?13:22,cx=s(16,13)&&y<17?16:(x<16?11:21);if(Math.abs(y-(cy-4.6))<0.7&&Math.abs(x-cx)<2.5)return pick(R_WD,0.4,i,j);return pick(R_WH,0.72-(x-cx)/14-(y-cy)/12,i,j);}return null;});
OBJ['<']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<9||y>29)return null;if(Math.abs(x-11)<0.8||Math.abs(x-21)<0.8)return pick(R_WD,0.4,i,j);return pick(R_HAY,0.62-(y-9)/30+hash2(i,j>>1,7)*0.25,i,j);});
OBJ['>']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(y>=15&&y<29&&Math.abs(dx)<10-(y-15)*0.22){if(y<19){for(const cx of [-5,0,5])if(((dx-cx)/2.6)**2+((y-16)/3)**2<1)return [246,240,226];}return (Math.floor(x/2)+Math.floor(y/2))%2?pick(R_HAY,0.5,i,j):pick(R_WD,0.62,i,j);}if(Math.abs(Math.hypot(dx,y-16)-9.5)<0.8&&y<15)return pick(R_WD,0.5,i,j);return null;});
OBJ['(']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<3||y>30)return null;if(y>26)return pick(R_WD,0.4,i,j);if(Math.abs(y-9)<1)return pick(R_WD,0.55,i,j);for(const cx of [8,16,24]){if(Math.abs(x-cx)<1.1&&y>4&&y<22)return pick(R_ST,0.85-(x-cx)/3,i,j);if(Math.abs(y-22.5)<0.9&&Math.abs(x-cx)<3)return pick(R_GD,0.6,i,j);if(Math.abs(x-cx)<0.9&&y>=23&&y<27)return pick(R_DK,0.6,i,j);}return null;});
OBJ[')']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(y>29||y<14-Math.max(0,8-Math.abs(x-16))*0.9+hash2(i>>2,3,1)*2||Math.abs(x-16)>12-(29-y)*0.1)return null;const h=hash2(i>>1,j>>1,12);return h>0.3?[255,120,40]:h>0.1?[120,40,30]:[36,30,36];});
OBJ['|']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(Math.abs(y-5)<1.2&&Math.abs(dx)<9)return pick(R_WD,0.5,i,j);if(y>=6&&y<26&&Math.abs(dx+4)<2.6+Math.sin(y*0.5)*0.8)return Math.floor(y)%5===0?[250,220,120]:pick(P_RED,0.62-(y-6)/40,i,j);if(y>=6&&y<24&&Math.abs(dx-5)<3.6-(y>20?(y-20)*0.6:0))return pick(R_DK,0.7-(dx-5)/10-(y-6)/30,i,j);return null;});
OBJ[':']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x>=9&&x<23&&y>=6&&y<16)return (Math.abs(x-12)<0.8||Math.abs(x-20)<0.8||y<8.5)?pick(R_WD,0.55,i,j):null;if(x>=8&&x<24&&y>=16&&y<20)return pick(R_WD,0.75-(y-16)/10,i,j);if(y>=20&&y<28&&(Math.abs(x-10)<1.5||Math.abs(x-22)<1.5))return pick(R_DK,0.5,i,j);return null;});
for(const c of '@&$*^{}<>()|:'){SOLID.add(c);TALL.add(c);SHOTBLOCK.add(c);}
/* je Haus eigener Boden, eigene Wand, eigene Einrichtung */
function hausSet(fl,wf){const base=bioSet('haus');const F=[0,1,2,3,4].map(v=>tileArt((i,j)=>fl(i,j,v)));const Wf=[0,1].map(v=>tileArt((i,j)=>wf(i,j,v)));return Object.assign({},base,{floor:F,wallFace:Wf,bones:F[0]});}
const plank=(hex,ph)=>{const R=ramp(hex);return (i,j,v)=>{const row=Math.floor(j/ph),off=(row*11+v*5)%32,seam=(i+off)%32===0||j%ph===0;const sh=0.52+hash2(row+v*3,Math.floor((i+off)/32),4)*0.16+hash2(i,j,v)*0.05;return pick(R,seam?sh-0.22:sh,i,j);};};
const slab=(hex)=>{const R=ramp(hex);return (i,j,v)=>{const s=i%16===0||j%16===0;return pick(R,(s?0.3:0.56)+hash2(i>>4,(j>>4)+v,3)*0.14+hash2(i,j,v)*0.05,i,j);};};
const tile2=(a,b)=>{const A=ramp(a),B=ramp(b);return (i,j,v)=>{const c=((i>>3)+(j>>3))%2,s=i%8===0||j%8===0;return pick(c?A:B,(s?0.4:0.62)+hash2(i,j,v)*0.05,i,j);};};
const plaster=(hex,beam)=>{const P=ramp(hex),B=ramp(beam);return (i,j,v)=>{if(j<3||j>28||(i+v*16)%16<2)return pick(B,0.42-(j>28?0.1:0),i,j);return pick(P,0.75+hash2(i>>1,j>>1,6+v)*0.06,i,j);};};
const stonew=(hex)=>{const R=ramp(hex);return (i,j,v)=>{const row=j>>3,s=j%8===0||(i+(row%2)*8+v*4)%16===0;return pick(R,(s?0.28:0.55)+hash2((i+(row%2)*8)>>4,row,v)*0.16,i,j);};};
const HAUS_LOOK=[[slab('#6a6e7a'),stonew('#5a5e6a')],[tile2('#8a5a34','#c8a070'),plaster('#e8d8b0','#6a4024')],[plank('#b08a54',8),plaster('#d8e0e8','#4a5a7a')],[tile2('#b85a40','#d8a080'),plaster('#f4e8d0','#8a5a34')],[plank('#9a7a44',16),plaster('#e0d0a0','#5a7a3a')],[plank('#a06a3a',8),plaster('#e8dcc0','#7a4a2a')],[plank('#5a3a2a',8),plaster('#c8c0d8','#3a2a4a')]];
const HAUS_ROWS2=[
 ['t_((__??__))_t','______________','___@______&&__','______________','______________','______________','_)____________','_)_________0:_','______________','t_____ee_____t'],
 ['t&&_$$$$$__?_t','______________','______________','__:0__:0__:0__','______________','__:0__:0__:0__','______________','_&_________9__','______________','t_____ee_____t'],
 ['t!!!__|__!!!_t','______________','__**______{___','______________','______**______','______________','__{________P__','___________P__','_9____________','t_____ee_____t'],
 ['t_??_??__^^^_t','______________','__$$$$______}_','____________}_','______________','______________','_}____________','_}}________9__','______________','t_____ee_____t'],
 ['t_<<___?___9_t','__<________9__','______________','______0:______','______________','_>____________','_>_________&__','___________&__','__<<__________','t_____ee_____t'],
 ['t_9_|?___!___t','______________','______________','__0:_______C__','______________','______________','_P__________(_','______________','____________P_','t_____ee_____t'],
 ['t!!!!!_?_!!!{t','______________','__*:______C___','______________','______________','______**______','_9__________!_','____________!_','__t___________','t_____ee_____t']];
HAUS_ROWS2.forEach((rows,n)=>{if(rows.length!==10||rows.some(r=>r.length!==14))throw new Error('Hausplan '+n);const b='haus'+n;BIO_DEF[b]=Object.assign({},BIO_DEF.haus);BIO_SETS[b]=hausSet(HAUS_LOOK[n][0],HAUS_LOOK[n][1]);SONGS[b]=SONGS.haus||SONGS.shop;const d=DUN[(70+n)+',0'];d.rows=rows.slice();d.biome=b;d.haus=1;});
