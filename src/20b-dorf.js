/* ---------------- Dorf Ashfold: Häuser und Bewohner ---------------- */
const ramp=hex=>[0.42,0.6,0.8,1,1.18,1.36].map(f=>hx3(shadeHex(hex,f)));
function mkHouse(roof,wall,o){return houseLTTP(Object.assign({roof:{base:roof,hi:shadeHex(roof,1.28),lo:shadeHex(roof,0.76),dark:shadeHex(roof,0.3),base2:shadeHex(roof,0.76),lo2:shadeHex(roof,0.62),dark2:shadeHex(roof,0.45),ridge:shadeHex(roof,1.5)},wall,glass:'#7ab0d8',chim:68,flower:'#ffcd75'},o||{}));}
SPR.h3=mkHouse('#5a5a6e','#d8d0c0',{sign:true});SPR.h4=mkHouse('#c89a3e','#e8dcc0',{dormer:true,sign:true,flower:'#e04050'});SPR.h5=mkHouse('#4e8a4a','#e0d8c0',{sign:true});
SPR.h6=mkHouse('#c8708a','#f0e4d0',{flower:'#ffffff'});SPR.h7=mkHouse('#8a5a34','#d8c8a8',{dormer:true});SPR.h8=mkHouse('#4a6aa8','#e0d8c8',{flower:'#e04050'});
function folkImg(o,f){const hair=ramp(o.hair),cl=ramp(o.cloth);return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5+(j<26?f:0),dx=x-16,ax=Math.abs(dx);
  if(o.hat&&((dx/7.5)**2+((y-5.5)/2.2)**2<1||(ax<4.5&&y>2&&y<6)))return pick(ramp(o.hat),0.6-dx/16-(y-4)/8,i,j);
  if(Math.abs(y-11)<0.8&&Math.abs(ax-2.2)<0.8)return [30,22,26];
  if(o.beard&&(dx/4.6)**2+((y-14)/3.2)**2<1&&y>12.2)return pick(hair,0.7-dx/12,i,j);
  if((dx/6)**2+((y-8.2)/5.6)**2<1&&y<9.6-(ax<3?1.2:0))return pick(hair,0.62-dx/14-(y-6)/10,i,j);
  if(o.long&&ax>4.2&&ax<6.8&&y>=9&&y<18)return pick(hair,0.5-dx/16,i,j);
  if((dx/5.4)**2+((y-10.2)/5.4)**2<1)return pick(P_SKIN,0.62-dx/13-(y-10)/14,i,j);
  if(ax>=5&&ax<7.6&&y>=15.5&&y<24)return y>22?pick(P_SKIN,0.55,i,j):pick(cl,0.4-dx/40,i,j);
  const hw=5.4+(o.long?(y-15)*0.28:0);if(ax<hw&&y>=15&&y<(o.long?29:26)){if(o.apron&&ax<3.2&&y>17)return pick(P_SHIRT,0.7-dx/10-(y-17)/20,i,j);if(Math.abs(y-22)<0.8&&!o.long)return pick(P_LEATHER,0.5,i,j);return pick(cl,0.62-dx/12-(y-15)/26,i,j);}
  if(!o.long&&(Math.abs(x-13.4)<2.1||Math.abs(x-18.6)<2.1)&&j>=26&&j<30)return pick(P_LEATHER,0.35-(j-26)/12,i,j);return null;});}
const FOLK_DEF={brenna:{hair:'#b04a2a',cloth:'#5a4a40',apron:1},wirt:{hair:'#3a2a20',cloth:'#7a3a2a',beard:1,apron:1},reisender:{hair:'#6a5a40',cloth:'#3a5a4a',hat:'#4a3a2a'},oma:{hair:'#c8c8d0',cloth:'#6a4a7a',long:1},
  baeckerin:{hair:'#d8b060',cloth:'#c86a7a',long:1,apron:1},kind:{hair:'#e0c070',cloth:'#4a8ab0'},bauer:{hair:'#8a6a3a',cloth:'#5a7a3a',hat:'#c8a850'},fischer:{hair:'#4a4a52',cloth:'#3a5a8a',beard:1,hat:'#3a4a5a'},lena:{hair:'#7a3a20',cloth:'#b06a3a',long:1},wache:{hair:'#2a2a30',cloth:'#6a6e7a',hat:'#8a8e9a'}};
const FOLK={};for(const k in FOLK_DEF)FOLK[k]=[folkImg(FOLK_DEF[k],0),folkImg(FOLK_DEF[k],1)];
function folkTalk(e){if(e.quest){QUEST[e.quest](e);return;}const act=S.flags['clear:10,1']?2:S.flags.dawn?1:0;showMsg(e.lines[Math.min(act,e.lines.length-1)]);}
function drawFolk(e,X,Y,D,sh){sh(10);D(FOLK[e.v][Math.floor(animT*1.6+e.x*0.37)%2],X,Y-Math.round(e.hop||0));}
