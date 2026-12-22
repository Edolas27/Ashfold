/* ---------------- Runde 2d: Dungeonräume individueller, neue Rätselräume ---------------- */
/* Bodendekor je Dungeon (nur gezeichnet, nicht fest) */
const dec=fn=>tileArt(fn);
const crack=(col,seed)=>dec((i,j)=>{const a=segDist(i,j,4+seed%5,6,15,14+seed%4)<0.8||segDist(i,j,15,14+seed%4,12,26)<0.8||segDist(i,j,15,14+seed%4,26,18)<0.8;return a?col:null;});
const blob=(cols,seed,n,r)=>dec((i,j)=>{for(let k=0;k<n;k++){const cx=6+((seed*7+k*11)%20),cy=6+((seed*5+k*13)%20),d=Math.hypot(i-cx,j-cy);if(d<r)return cols[d<r*0.5?0:1];}return null;});
const BIO_DECO={
 tal:[crack([30,26,34,200],1),blob([[110,112,124],[70,72,84]],3,4,2.4),crack([30,26,34,200],4)],
 muehle:[blob([[70,130,140,170],[50,100,116,130]],2,2,6),dec((i,j)=>(j>10&&j<22&&i>3&&i<29)?[(j%4===2)?70:104,(j%4===2)?46:70,34,220]:null),blob([[90,110,70],[60,80,50]],6,5,2)],
 hoehle:[blob([[120,255,220],[40,150,130]],1,3,2.2),dec((i,j)=>{for(const [cx,cy,h] of [[9,22,9],[16,24,13],[23,22,8]]){if(j<=cy&&j>cy-h&&Math.abs(i-cx)<(cy-j)/h*-2.4+2.6)return [150+(cy-j)*6,120,230];}return null;}),blob([[86,80,96],[56,52,66]],8,5,2.2)],
 schmiede:[dec((i,j)=>{const a=segDist(i,j,5,8,16,16)<1||segDist(i,j,16,16,26,12)<1||segDist(i,j,16,16,14,27)<1;return a?[255,120+(i*7+j*3)%80,30]:null;}),blob([[60,56,60],[40,36,40]],5,5,2.6),dec((i,j)=>(i>6&&i<26&&j>6&&j<26&&(i%5===1||j%5===1))?[26,22,26,230]:null)],
 frostbau:[dec((i,j)=>{const d=Math.hypot(i-16,j-16),a=Math.atan2(j-16,i-16);return d<12&&Math.abs(Math.sin(a*3))<0.12+ (d>6&&Math.abs(d-8)<0.8?1:0)?[220,244,255,210]:null;}),blob([[240,250,255],[190,216,236]],4,3,3.4),crack([190,230,255,220],2)],
 sternwarte:[dec((i,j)=>{const d=Math.hypot(i-16,j-16),a=Math.atan2(j-16,i-16);const r=5+4*Math.abs(Math.cos(a*2.5));return d<r*0.9?[250,220,120]:Math.abs(d-12)<0.7?[200,170,90]:null;}),dec((i,j)=>{const P=[[6,8],[14,12],[24,7],[20,22],[9,24]];for(let k=0;k<P.length;k++){if(Math.hypot(i-P[k][0],j-P[k][1])<1.4)return [255,246,200];if(k&&segDist(i,j,P[k-1][0],P[k-1][1],P[k][0],P[k][1])<0.45)return [170,150,210,200];}return null;}),blob([[250,220,120],[190,160,90]],9,4,1.4)],
 thron:[dec((i,j)=>(i>4&&i<28)?[(i===5||i===27)?224:150+(j%6===0?-30:0),(i===5||i===27)?176:26,(i===5||i===27)?64:40]:null),blob([[90,84,90],[60,56,62]],3,5,2.8),crack([20,14,18,220],3)]};
BIO_DECO.haus=[];
/* aufgeräumt 22.12.: frühere Fassung von drawBioDeco() entfernt, es gilt die spätere */
/* Feste Wandstücke je Dungeon */
const R2ST=ramp('#8e96a6'),R2WD=ramp('#8a5a34');
OBJ[';']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(y>=8+Math.abs(Math.sin(x*0.9))*3&&y<26&&Math.abs(dx)<7)return Math.abs(dx%3.5)<0.6?pick(R2ST,0.35,i,j):pick(R2ST,0.7-dx/18-(y-8)/60,i,j);if(y>=26&&y<30&&Math.abs(dx)<9.5)return pick(R2ST,0.5-dx/24,i,j);return null;});
OBJ['[']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;for(const [cx,cy,r] of [[10,23,6],[20,24,5.5],[15,16,5],[23,17,3]])if(Math.hypot(x-cx,(y-cy)*1.15)<r)return pick(R2ST,0.72-(x-cx)/14-(y-cy)/10,i,j);return null;});
OBJ[']']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,d=Math.hypot(x-16,y-17),a=Math.atan2(y-17,x-16);if(d<3)return [30,24,26];if(d<9+(Math.cos(a*8)>0.2?3:0))return Math.abs(d-6)<0.7?pick(R2WD,0.3,i,j):pick(R2WD,0.72-(x-16)/26-(y-17)/26,i,j);return null;});
OBJ['+']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;for(const [cx,h,w] of [[10,14,4.5],[17,22,6],[24,11,4]]){const t=(29-y)/h;if(t>=0&&t<1&&Math.abs(x-cx)<w*(1-t))return pick(ramp('#7a6a8e'),0.5+t*0.4-(x-cx)/14,i,j);}return null;});
OBJ['-']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(((dx)/11)**2+((y-13)/6.5)**2<1&&y<15){const sp=Math.hypot(dx-3,y-10)<1.6||Math.hypot(dx+5,y-12)<1.4||Math.hypot(dx+1,y-8)<1.2;return sp?[220,255,250]:pick(ramp('#3ac8b4'),0.7-dx/22-(y-8)/14,i,j);}if(Math.abs(dx)<3-(y-15)*0.03&&y>=15&&y<29)return pick(ramp('#d8e0d0'),0.7-dx/8,i,j);return null;});
OBJ['/']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;for(const [cx,h,w,l] of [[9,15,4,-0.3],[17,24,5.5,0.05],[24,13,3.6,0.35]]){const t=(29-y)/h,px=cx+l*(29-y);if(t>=0&&t<1&&Math.abs(x-px)<w*(1-t*0.9))return (x-px)<-w*0.2?[236,250,255]:pick(ramp('#8ec8ee'),0.6+t*0.3-(x-px)/12,i,j);}return null;});
OBJ['~']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(segDist(x,y,8,20,25,7)<3.2-((x-8)/17)*1.2)return Math.abs(segDist(x,y,8,20,25,7)-1.6)<0.5&&x>20?pick(ramp('#e0b040'),0.7,i,j):pick(ramp('#c8963c'),0.75-(y-7)/30,i,j);if(Math.hypot(x-26,y-6)<2.4)return [160,220,255];for(const lx of [10,16,22])if(segDist(x,y,16,16,lx,29)<0.9)return pick(R2WD,0.5,i,j);return null;});
OBJ['z']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(Math.abs(dx)<1&&y>=2&&y<30)return pick(R2WD,0.45,i,j);if(Math.abs(y-4.5)<1.2&&Math.abs(dx)<9)return pick(ramp('#e0b040'),0.6,i,j);if(y>=6&&y<24-Math.abs(dx)*0.5&&Math.abs(dx)<7.5&&Math.abs(dx)>1){if(Math.hypot(Math.abs(dx)-4.2,y-12)<2)return pick(ramp('#e0b040'),0.7,i,j);return pick(ramp('#a01c2c'),0.62-dx/20-(y-6)/40,i,j);}if(y>=28&&Math.abs(dx)<5)return pick(R2ST,0.4,i,j);return null;});
for(const c of ';[]+-/~z'){SOLID.add(c);TALL.add(c);SHOTBLOCK.add(c);}
const BIO_PROP={tal:';[',muehle:']&}',hoehle:'+-',schmiede:'@()',frostbau:'/X',sternwarte:'~{!',thron:'z(;'};
const PROP_CHARS=';[]+-/~z';
function placeProps(t,key,def){if(def.haus||def.boss||def.noProps)return;const P=BIO_PROP[def.biome||'tal'];if(!P)return;const [kx,ky]=key.split(',').map(Number);let n=0;
  const F=(x,y)=>x>=1&&x<=14&&y>=1&&y<=10&&t[y][x]==='_';
  const tryAt=(x,y,ix,iy,lx,ly)=>{if(n>=4)return;const h=hash2(x+kx*17,y+ky*31,91);if(Math.abs(h)>0.14)return;if(!F(x,y)||!F(x+ix,y+iy)||!F(x+lx,y+ly)||!F(x-lx,y-ly)||!F(x+ix+lx,y+iy+ly)||!F(x+ix-lx,y+iy-ly)||!F(x+2*ix,y+2*iy))return;t[y][x]=P[Math.floor(Math.abs(h)*997)%P.length];n++;};
  for(let x=2;x<=13;x++){if(x<6||x>9){tryAt(x,1,0,1,1,0);tryAt(x,10,0,-1,1,0);}}for(let y=2;y<=9;y++){if(y<4||y>7){tryAt(1,y,1,0,0,1);tryAt(14,y,-1,0,0,1);}}}
/* Neue Belohnungen aus Truhen */
const HP_TOTAL=28;
function gainPiece(){const P=S.p;P.hpieces=(P.hpieces||0)+1;const r=P.hpieces%4;if(r===0){P.max+=2;P.hp=P.max;giveItem('hc','Vier HERZTEILE ergeben einen neuen Herzcontainer! Deine Lebensenergie steigt um ein Herz.');}else giveItem('hpiece','Ein HERZTEIL als Lohn für das Rätsel! Noch '+(4-r)+' bis zum nächsten Herz. ('+P.hpieces+' von '+HP_TOTAL+')');}
function chestExtra(item){if(item==='hpiece'){gainPiece();return true;}if(item==='schatz'){S.p.rupees=Math.min(rupeeMax(),S.p.rupees+200);giveItem('rupees','Eine Schatzkiste des Ordens! Du erhältst 200 RUBINE.');return true;}return false;}
/* Sechs neue Rätselräume, je einer in Dungeon 2 bis 7 */
Object.assign(DUN,{
 '11,3':{biome:'muehle',doors:{w:'open'},chest:'hpiece',litChest:[8,5],noProps:1,sign:'Drei Mahlsteine, drei Mulden. Geschoben wird nur, was noch nicht ruht.',rows:['______________','__u_______WW__','__________WW__','____o_________','__________o___','______________','___WW_____u___','___WW_________','______o___u___','______________'],ents:[['bat',12,8]]},
 '20,2':{biome:'hoehle',dark:true,doors:{e:'open'},chest:'hpiece',litChest:[10,6],noProps:1,rows:['_____AA_______','_k___AA____xx_','_____AA____xkx','_____AA____xx_','_____AA_______','_____AA_______','_____AA____xx_','_____AA____xkx','_k___AA____xx_','_____AA_______'],ents:[['schatten',9,5]]},
 '30,0':{biome:'schmiede',doors:{e:'open'},chest:'hpiece',litChest:[7,5],noProps:1,rows:['______________','_WWWW____WWWW_','_WjWW____WWjW_','_WWWW____WWWW_','_______o______','______________','_WWWW____WWWW_','_WjWW____WWjW_','_WWWW____WWWW_','_____u________'],ents:[['funke',7,7]]},
 '42,0':{biome:'frostbau',doors:{w:'open'},chest:'hpiece',noProps:1,rows:['IIIXIIIIIIIIIX','IIIIIIIIIIIIII','IIIIIXIIIIIIII','IIIIIIXIIIIIII','_IXIIIIIIIIIIX','_IIIIIIIIIIIII','IIIIIIIIIIIIII','IIIIIXIIIIIIII','IIIIICIIIIIIII','IIXIIIIXIIIIII'],ents:[]},
 '50,0':{biome:'sternwarte',doors:{e:'open'},chest:'schatz',litChest:[8,7],noProps:1,hidePips:1,stars:{'13,6':1,'5,9':2,'5,2':3,'11,9':4,'2,6':5,'11,2':6,'8,1':7},sign:['Sieben Sterne, sieben Siegel. Sechs stehen im Kreis, der siebte wacht im Norden.','Beginne, wo die Sonne aufgeht, und folge ihrem Lauf über Süden nach Westen. Aber tritt nur auf jeden zweiten Stern.','Hast du den Kreis einmal umrundet, hole die übersprungenen in derselben Richtung nach. Der Nordstern wacht zuletzt.'],rows:['______________','______________','______________','______________','______________','_______N______','______________','______________','______________','______________'],ents:[['skorpion',4,3],['skorpion',10,8]]},
 '62,2':{biome:'thron',doors:{w:'open'},chest:'schatz',litChest:[3,6],noProps:1,rows:['____AAA_______','____AAA___j___','____AAA_______','____AAA__o____','____AAA_______','____AAA_______','____AAA_____u_','____AAA_______','____AAA___j___','____AAA_______'],ents:[['schemen',10,5]]}});
DUN['10,3'].doors.e='open';DUN['21,2'].doors.w='open';DUN['31,0'].doors.w='open';DUN['41,0'].doors.e='open';DUN['51,0'].doors.w='open';DUN['61,2'].doors.e='open';
