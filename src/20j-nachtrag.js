/* ---------------- Etappe 7d: Nachgeholtes ---------------- */
/* Minibosse in Dungeons 3 bis 7 */
const MINI={'22,0':['schatten',7,5,12,'Höhlenschrecken'],'32,2':['golem',7,6,3,'Schlackekoloss'],'42,2':['wolf',4,5,12,'Rudelführer'],'52,2':['skorpion',7,6,14,'Glaskönig'],'60,1':['gardist',9,5,14,'Hauptmann der Aschegarde']};
/* Bohrwurm */
const WURM=[0,1].map(f=>pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16-(f?1.5:-1.5)*Math.sin(y*0.35);if(y<6||y>28)return null;const w=5.5-Math.max(0,8-y)*0.9;if(Math.abs(dx)<w){if(y<10&&Math.abs(dx)<2.2&&y>7)return [40,10,14];if(Math.floor(y)%5===0)return pick(P_SKIN,0.2,i,j);return pick(P_SKIN,0.7-dx/12-(y-6)/60,i,j);}if(y>24&&((x-16)/11)**2+((y-27)/3.5)**2<1)return pick(P_WOOD,0.35+hash2(i,j,3)*0.3,i,j);return null;}));
const WURM_M=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(((x-16)/9)**2+((y-24)/4)**2<1)return pick(P_WOOD,0.4+hash2(i,j,5)*0.35-(y-24)/12,i,j);return null;});
function wurmAI(e,dt,dx,dy,dist){e.t-=dt;if(e.state==='dig'){moveBox(e,e.hb,dx/dist*58*dt,dy/dist*58*dt,false);if(Math.random()<dt*14)S.parts.push({x:e.x+8+(Math.random()-.5)*10,y:e.y+12,vx:(Math.random()-.5)*20,vy:-20-Math.random()*20,life:0.3,c:'#7a5a3a',s:1});if(e.t<=0||dist<14){e.state='up';e.t=1.7;sfx('spit');burst(e.x+8,e.y+10,'#7a5a3a',10,'#c8a070');}}
  else if(e.t<=0){e.state='dig';e.t=1.6+Math.random()*1.2;}}
for(const k of ['1,3','1,4','0,4','-2,0'])(OVER[k].ents=OVER[k].ents||[]).push(['wurm',k==='1,3'?11:9,k==='1,3'?7:5]);DUN['22,0'].ents.push(['wurm',7,8]);
/* Loren in der Schmiede */
DUN['31,2'].lore=[[5,1,14,70]];DUN['31,1'].lore=[[9,1,14,90]];
const LORE=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(y>=8&&y<22&&x>=4&&x<28){if(y<11)return pick(P_EMB,0.55+hash2(i,j,2)*0.4,i,j);return pick(P_STONE2,0.6-(y-11)/22+(i%6===0?0.2:0),i,j);}if(Math.hypot(x-9,y-24)<3.4||Math.hypot(x-23,y-24)<3.4)return pick(P_STONE2,0.25,i,j);return null;});
/* Häuser von innen */
BIO_DEF.haus={name:'Haus',r:{floor:(h,s,l)=>[28,0.34,l*1.12],wall:(h,s,l)=>[24,0.3,l*1.05],water:(h,s,l)=>[200,s,l]}};
if(SONGS.shop)SONGS.haus=SONGS.shop;
const HAUS_ROWS={a:['t____________t','_PP________X__','____________P_','______________','___XX_________','______________','______________','_P__________P_','______________','t_____ee_____t'],b:['t___PP_______t','______________','__X________X__','______________','______________','_________XX___','______________','_P____________','_P__________P_','t_____ee_____t']};
const HAEUSER=[['1,2','2,3','Die Schmiede. Amboss und Esse sind kalt, an den Wänden hängen halbfertige Klingen.','a'],['1,2','12,3','Das Gasthaus «Zur Glut». Es riecht nach Eintopf, und die Bänke sind leer.','b'],['1,2','11,9','Miras Kartenstube. Auf jedem Tisch liegen Karten, die meisten nur halb gezeichnet.','a'],['0,2','3,3','Die Bäckerei. Der Ofen ist noch warm, und Mehl liegt wie Schnee auf dem Boden.','b'],['0,2','11,3','Der Bauernhof. Im Stroh gackert es, irgendwo fehlt wieder ein Huhn.','a'],['0,2','9,9','Deine Hütte. Hier bist du aufgewachsen. Aldrics alter Schal hängt noch am Haken.','b',1],['1,1','2,3','Aldrics Haus. Überall stapeln sich Schriften über die sieben Siegel.','a',1]];
const HAUS_DOOR={};HAEUSER.forEach((h,n)=>{const k=(70+n)+',0';DUN[k]={biome:'haus',doors:{},rows:HAUS_ROWS[h[3]].slice(),ents:[],potArrows:n%2===0};if(h[4]){DUN[k].rows[4]=DUN[k].rows[4].slice(0,10)+'C'+DUN[k].rows[4].slice(11);DUN[k].chest='rupees';}HAUS_DOOR[h[0]+':'+h[1]]=[70+n,h[2]];});
function enterHouse(t){const h=HAUS_DOOR[S.map.key+':'+t.tx+','+t.ty];if(!h||S.area!=='over')return false;const back={cx:S.cx,cy:S.cy,x:t.tx*16,y:t.ty*16+10};
  fade(()=>{S.flags.dunExit=back;S.area='dun';S.cx=h[0];S.cy=0;loadScreen();S.p.x=120;S.p.y=126;S.p.dir='up';S.entry={area:'dun',cx:h[0],cy:0,x:120,y:126};if(!S.flags['seen:haus'+h[0]]){S.flags['seen:haus'+h[0]]=1;showMsg(h[1]);}});return true;}
/* Rüstung */
const ARMOR_NAME=['','KETTENHEMD','SCHUPPENPANZER','ASCHEPANZER'];
function armorUp(){const P=S.p;P.armor=Math.min(3,(P.armor||0)+1);return ARMOR_NAME[P.armor];}
/* Rückkehr der Fürsten */
const SHADES=[['Nerida','#7ab4e8',8],['Borvak','#c8a070',10],['Ignar','#ef7d57',12],['Ysolde','#c2e4f4',14],['Seraphon','#c8a0ff',16]];
/* Lava-Leuchten */
const LAVAGLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const gr=q.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,150,50,0.55)');gr.addColorStop(0.5,'rgba(255,90,20,0.22)');gr.addColorStop(1,'rgba(255,60,0,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);return c;})();
function lavaHere(){const b=mapBiome(S.map);return b==='schlacke'||b==='schmiede';}
function updateD(dt){const P=S.p,m=S.map,F=S.flags;ngpScale();if(P.armor&&!F.kettenhemd&&!F.armorSeen){F.armorSeen=1;F.kettenhemd=1;}
  if(!m.dInit){m.dInit=1;m.lores=(m.def.lore||[]).map(l=>({y:l[0]*16,x:l[1]*16,x0:l[1]*16,x1:l[2]*16,v:l[3]}));
    if(S.area==='dun'){const mi=MINI[m.key];if(mi&&!F['mini:'+m.key]){const e=spawn(mi[0],mi[1],mi[2]);e.hp=e.max=mi[3];e.name=mi[4];e.mini=1;e.dmg=(e.dmg||1)+1;m.miniOn=1;}
      if(m.key==='61,2'&&!F.shadesDone){m.shadeOn=1;m.shadeT=1.5;}}}
  if(m.miniOn&&!S.ents.some(e=>e.mini&&!e.dead)){m.miniOn=0;F['mini:'+m.key]=1;gain(60);sfx('secret');S.banner={t0:S.time,name:MINI[m.key][4]+' besiegt: 60 Rubine'};}
  if(m.shadeOn&&!S.dialog&&!S.hold){const al=S.ents.find(e=>e.shade&&!e.dead);if(al){if(Math.random()<dt*20)S.parts.push({x:al.x+8+(Math.random()-.5)*14,y:al.y+14,vx:0,vy:-25,life:0.5,c:al.col,s:1});}
    else{m.shadeT-=dt;if(m.shadeT<=0){const n=F.shadeN||0;if(m.shadeLive){m.shadeLive=0;F.shadeN=n+1;m.shadeT=1.6;if(n+1>=SHADES.length){m.shadeOn=0;F.shadesDone=1;P.max+=2;P.hp=P.max;giveItem('hc','Der letzte Schatten zerfällt zu Asche. Die fünf Fürsten sind endgültig frei, und ihre Kraft geht auf dich über: ein HERZCONTAINER!');}}
      else{const sd=SHADES[n],e=spawn('ritter',7,4);e.shade=1;e.col=sd[1];e.hp=e.max=sd[2];e.name='Schatten von '+sd[0];e.dmg=2+(n>2?1:0);m.shadeLive=1;m.shadeT=0;sfx('stun');burst(e.x+8,e.y+8,sd[1],18,'#1a1c2c');if(n===0)showMsg('Aus der Asche des Thronsaals erheben sich die Schatten der fünf Fürsten. Malgrim hält ihre Seelen noch immer fest.');}}}}
  for(const l of m.lores){l.x+=l.v*dt;if(l.x>=l.x1){l.x=l.x1;l.v=-Math.abs(l.v);}if(l.x<=l.x0){l.x=l.x0;l.v=Math.abs(l.v);}
    if(P.inv<=0&&Math.abs(P.x-l.x)<12&&Math.abs(P.y+6-l.y)<10){hurtPlayer(2,0,0);P.kx=0;P.ky=(P.y+6<l.y?-1:1)*150;P.kt=0.14;}}}
function drawD(){const m=S.map;if(lavaHere()){g.save();g.globalCompositeOperation='lighter';for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='W'){g.globalAlpha=0.5+0.2*Math.sin(animT*2.2+x*1.3+y*0.9);g.drawImage(LAVAGLOW,x*16-12,HUDH+y*16-12,40,40);}g.restore();}
  for(const l of m.lores||[]){g.fillStyle='#2a2630';g.fillRect(l.x0,HUDH+l.y+11,l.x1-l.x0+16,1);g.fillRect(l.x0,HUDH+l.y+14,l.x1-l.x0+16,1);for(let x=l.x0;x<l.x1+16;x+=6)g.fillRect(x,HUDH+l.y+10,1,6);g.drawImage(LORE,Math.round(l.x),HUDH+l.y,16,16);}}
/* ---------------- Etappe 7e: Neues Spiel+ ---------------- */
function startNGP(){const o=S.p,n=(S.flags.ngp||0)+1,keep={rupees:o.rupees,armor:o.armor||0,bottles:o.bottles||0,lucky:o.lucky,swordLv:o.swordLv||1};const tm=S.time;
  newGame();Object.assign(S.p,keep);S.p.fairies=0;S.flags.ngp=n;if(keep.armor)S.flags.kettenhemd=1,S.flags.armorSeen=1;S.time=tm;G.mode='play';SAVE_SIG='';setMusic(null);startCut('prolog',{prolog:true,noBars:true});}
function ngpScale(){const n=S.flags.ngp;if(!n)return;for(const e of S.ents)if(!e.friendly&&!e.ngp){e.ngp=1;const f=1+0.5*n;e.hp=Math.ceil(e.hp*f);if(e.max)e.max=Math.ceil(e.max*f);}}
