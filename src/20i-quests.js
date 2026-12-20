/* ---------------- Etappe 7c: Nebenquests ---------------- */
SOLID.add('5');TALL.add('5');SOLID.add('6');TALL.add('6');
OBJ['4']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if((dx/6)**2+((y-19)/5)**2<1)return Math.abs(dx)<0.7?[30,40,30]:pick(P_GREEN,0.6-dx/14-(y-19)/12,i,j);if(Math.hypot(dx,y-13)<2.6)return [40,50,40];if(Math.abs(Math.abs(dx)-7)<0.8&&y>16&&y<23&&(j%3===0))return [40,50,40];return null;});
OBJ['5']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(Math.abs(dx)<1.5&&y>=2&&y<7)return pick(P_WOOD,0.5,i,j);if(y>=6&&y<22&&Math.abs(dx)<3.5+(y-6)*0.42)return pick(P_GOLD,0.75-dx/14-(y-6)/40,i,j);if(y>=22&&y<24&&Math.abs(dx)<11)return pick(P_GOLD,0.4-dx/22,i,j);if(Math.hypot(dx,y-25.5)<2)return pick(P_GOLD,0.3,i,j);if(Math.abs(dx)<9&&y>=27&&y<30)return pick(P_STONE2,0.5-dx/20,i,j);return null;});
function flagArt(pal){return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(Math.abs(x-9)<1.3&&y>=3&&y<30)return pick(P_WOOD,0.6,i,j);if(x>=10&&x<26-(Math.abs(y-9)*0.9)&&y>=4&&y<14)return pick(pal,0.6-(x-10)/30+Math.sin(x*0.7)*0.15,i,j);return null;});}
OBJ['6']=flagArt(P_RED);OBJ['7']=flagArt(P_GOLD);OBJ['8']=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const d=Math.min(Math.abs((x-16)-(y-18)),Math.abs((x-16)+(y-18)));if(d<2.2&&Math.abs(x-16)<8&&Math.abs(y-18)<8)return pick(P_RED,0.6-(y-18)/24,i,j);return null;});
ITEMSPR.kaefer=OBJ['4'];ITEMSPR.brief=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<6||x>26||y<9||y>23)return null;if(Math.abs((y-9)-Math.min(x-6,26-x)*0.6)<1)return [150,130,110];if(Math.hypot(x-16,y-17)<2.2)return [200,60,60];return [240,232,214];});
FOLK_DEF.geistw={hair:'#d0ecf8',cloth:'#7aa6c8',hat:'#b8dcf0'};FOLK_DEF.bote={hair:'#e8e8f0',cloth:'#4a6a9a',hat:'#8a2a2a'};FOLK_DEF.meister={hair:'#2a2020',cloth:'#8a3a2a',beard:1};
for(const k of ['geistw','bote','meister'])FOLK[k]=[folkImg(FOLK_DEF[k],0),folkImg(FOLK_DEF[k],1)];
function folkOf(name){for(const k in OVER)for(const n of OVER[k].folk||[])if(n[2]===name)return [k,n];return null;}
function addFolk(key,x,y,v,quest){const d=OVER[key],ok=(a,b)=>'.,'.includes(d.rows[b][a])&&!(d.folk||[]).some(n=>n[0]===a&&n[1]===b);let best=null;for(let b=2;b<10;b++)for(let a=2;a<14;a++)if(ok(a,b)){const q=Math.abs(a-x)+Math.abs(b-y);if(!best||q<best[0])best=[q,a,b];}(d.folk=d.folk||[]).push([best[1],best[2],v,[['...']],quest]);}
function setQuest(name,q){const f=folkOf(name);if(f)f[1][4]=q;}
function gain(n){S.p.rupees=Math.min(rupeeMax(),S.p.rupees+n);}
function addBottle(txt){const P=S.p;P.bottles=(P.bottles||0)+1;giveItem('bottle',txt);}
/* Käferkinder */
const KAEFER=['0,0','2,0','-1,0','1,3','3,1'];
setQuest('kind','kind');
QUEST.kind=function(e){const F=S.flags,n=KAEFER.filter(k=>F['kaefer:'+k]).length;
  if(!F.dawn){folkTalkLines(e);return;}
  if(!F['q:kaefer']){F['q:kaefer']=1;showMsg(['Kael! Skarni hat Kinder bekommen, fünf Stück. Und alle sind weggekrabbelt!','Einer wollte zur Ruine, einer nach Osten, einer in den Wald, einer ins Moor und einer zu den heissen Bergen. Bringst du sie mir zurück?']);}
  else if(F['q:kaeferdone'])showMsg('Skarni und seine fünf Kinder wohnen jetzt in meiner Schachtel. Danke, Kael!');
  else if(n>=5){F['q:kaeferdone']=1;addBottle(['Alle fünf! Du bist der beste Käfersucher der Welt. Hier, die FLASCHE habe ich am Bach gefunden.','In jeder Flasche reist eine Fee mit, wenn du eine Feenquelle besuchst.']);}
  else showMsg('Du hast erst '+n+' von fünf Käferkindern. Such bei der Ruine, im Osten, im Wald, im Moor und bei den heissen Bergen.');};
/* Miras Karten 2 bis 5 */
const MAPS={2:['3,1','clear:22,1',100,'Das Kreuz liegt in den Schlackebergen, auf der ersten Ebene hinter dem Tal.'],3:['1,-1','clear:32,1',150,'Das Kreuz liegt am Frostkamm, beim zugefrorenen See.'],4:['3,-1','clear:42,1',200,'Das Kreuz liegt in der Gläsernen Ebene, gleich am Eingang.'],5:['0,1','clear:52,1',300,'Das letzte Kreuz liegt ganz nah: am See im Tal von Ashfold, westlich der Ruine.']};
function mapActive(){const F=S.flags;for(let n=2;n<=5;n++)if(F['q:mira'+n]&&!F['q:mira'+n+'done'])return n;return 0;}
const _mira7=QUEST.mira;QUEST.mira=function(e){const F=S.flags;if(F['clear:52,1']&&!F.shardM){_mira7(e);return;}const a=mapActive();if(a){showMsg(MAPS[a][3]);return;}
  if(F['q:mira1done'])for(let n=2;n<=5;n++){if(F['q:mira'+n+'done'])continue;if(F[MAPS[n][1]]){F['q:mira'+n]=1;giveItem('brief',['Du kommst wie gerufen. Ich habe eine neue SCHATZKARTE gezeichnet, Nummer '+n+' von fünf.',MAPS[n][3]]);return;}break;}
  if(F['q:mira5done']){showMsg('Fünf Karten, fünf Schätze. Mehr weiss selbst ich nicht. Der Rest der Welt gehört dir, Kael.');return;}_mira7(e);};
/* Fischer */
(()=>{const f=folkOf('fischer');if(!f)return;const o=OVER[f[0]];o.folk=o.folk.filter(n=>n!==f[1]);const d=OVER['0,1'],r=d.rows;let best=null;for(let y=2;y<10;y++)for(let x=2;x<14;x++){if(!'.,'.includes(r[y][x]))continue;if(!(r[y-1][x]==='W'||r[y+1][x]==='W'||r[y][x-1]==='W'||r[y][x+1]==='W'))continue;if((d.folk||[]).some(n=>n[0]===x&&n[1]===y))continue;const free=['.',',','s'].includes(r[y+1][x])+['.',',','s'].includes(r[y-1][x])+['.',',','s'].includes(r[y][x-1])+['.',',','s'].includes(r[y][x+1]);if(!best||free>best[0])best=[free,x,y];}if(best){f[1][0]=best[1];f[1][1]=best[2];(d.folk=d.folk||[]).push(f[1]);}else o.folk.push(f[1]);})();
setQuest('fischer','fischer');
QUEST.fischer=function(e){const F=S.flags,P=S.p;if(!F['q:fisch']){F['q:fisch']=1;showMsg(['Willst du angeln? Zehn Rubine pro Wurf. Wirf aus und warte, bis der Schwimmer zuckt.','Dann sofort die Schwert-Taste drücken! Zu früh oder zu spät, und der Fisch ist weg. Sprich mich wieder an, wenn du bereit bist.']);return;}
  if(P.rupees<10){showMsg('Zehn Rubine pro Wurf, Junge. Ohne Rubine kein Köder.');return;}P.rupees-=10;S.fish={ph:'wait',t:1.2+Math.random()*2.6};sfx('plop');};
function fishUpdate(dt){const f=S.fish;if(!f)return false;const F=S.flags;f.t-=dt;
  const end=(ok)=>{S.fish=null;if(!ok){sfx('wrong');showMsg(ok===0?'Zu früh gezogen! Der Fisch hat den Köder nicht einmal angesehen.':'Zu spät! Der Fisch ist mit dem Köder davon.');return;}F.fishN=(F.fishN||0)+1;const r=15+Math.floor(Math.random()*26);gain(r);
    if(F.fishN===5)addBottle(['Fünf Fische! So einen Fang hatte ich seit Jahren nicht. Nimm diese FLASCHE, die hing letzte Woche an meinem Haken.','Und '+r+' Rubine für den Fisch bekommst du auch.']);else giveItem('rupees','Ein Prachtkerl! Der Fischer zahlt dir '+r+' RUBINE. ('+F.fishN+(F.fishN<5?' von 5 Fischen bis zur Belohnung)':' Fische gefangen)'));};
  if(f.ph==='wait'){if(pressed.a){end(0);return true;}if(f.t<=0){f.ph='bite';f.t=0.42;sfx('bite');}}
  else{if(pressed.a){end(1);return true;}if(f.t<=0)end(null);}return true;}
/* Glockenturm */
const BELLS=['2,1','1,0','0,1','1,2'];
setQuest('oma','oma');
QUEST.oma=function(e){const F=S.flags;if(!F.dawn||F.bellDone){folkTalkLines(e);return;}F['q:glocke']=1;showMsg(['Früher läuteten die vier Glocken des Tals jeden Abend. Seit dem Rauch schweigen sie.','Läute sie in der alten Reihenfolge: erst im Osten, dann im Norden, dann im Westen am See und zuletzt hier im Dorf. Dann wacht der Glockengeist auf.']);};
function ringBell(){const F=S.flags,k=S.map.key;sfx('bell');S.shake=0.1;if(F.bellDone){showMsg('Die Glocke klingt hell über das Tal.');return;}let n=F.bellN||0;if(k===BELLS[n])n++;else n=k===BELLS[0]?1:0;F.bellN=n;
  if(n>=4){F.bellDone=1;gain(30);S.p.bottles=(S.p.bottles||0)+1;S.p.hp=S.p.max;giveItem('bottle',['Alle vier Glocken klingen zusammen! Aus dem Sockel der Dorfglocke rollt eine FLASCHE, dazu ein Beutel mit 30 Rubinen.','Das Geläut vertreibt die Müdigkeit. Deine Herzen sind wieder voll.']);}
  else showMsg(n?'Die Glocke klingt klar. Irgendwo antwortet ein Echo. ('+n+' von 4)':'Die Glocke scheppert dumpf. Das war die falsche Reihenfolge.');}
/* Geisterwache */
QUEST.geistw=function(e){const F=S.flags;F['q:geist']=1;showMsg(['Halt. Ich wache seit hundert Jahren an diesem Weg. Kein Lebender kommt nachts vorbei.','Du trägst den Schal der Aschewanderer? Dann beweise es. Zieh dein Schwert!'],()=>{e.dead=true;const g=spawn('ritter',Math.round(e.x/16),Math.round(e.y/16));g.ghost=1;g.hp=g.max=10;g.name='Geisterwache';S.map.ghostFight=1;burst(e.x+8,e.y+8,'#bfe0f0',14,'#ffffff');});};
/* Arena der Schlacke */
const WAVES=[[['schnecke',3,3],['schnecke',12,3],['schnecke',8,8]],[['funke',3,3],['funke',12,8],['funke',12,3],['schnecke',4,8]],[['golem',8,4],['funke',3,8],['funke',12,8]]];
addFolk('3,1',4,5,'meister','meister');
QUEST.meister=function(e){const F=S.flags,P=S.p;if(S.arena){showMsg('Kämpfen, nicht reden!');return;}if(!F['q:arena']){F['q:arena']=1;showMsg(['Willkommen in der Arena der Schlacke! Drei Wellen, kein Zurück. 20 Rubine Startgeld.','Wer besteht, bekommt 200 Rubine. Wer den Platz verlässt, hat verloren. Sprich mich an, wenn du dich traust.']);return;}
  if(P.rupees<20){showMsg('20 Rubine Startgeld. Ohne Einsatz kein Kampf.');return;}P.rupees-=20;for(const o of S.ents)if(!o.friendly)o.dead=true;S.arena={wave:0,t:1};showMsg('Erste Welle! Zeig, was du kannst!');};
function arenaUpdate(dt){const a=S.arena;if(!a)return;const F=S.flags;if(S.area!=='over'||S.map.key!=='3,1'){S.arena=null;return;}if(S.ents.some(e=>!e.friendly&&!e.dead))return;a.t-=dt;if(a.t>0)return;
  if(a.wave>=WAVES.length){S.arena=null;const first=!F.arenaDone,r=50;F.arenaDone=1;gain(r);giveItem('rupees',first?['Der Arenameister brüllt vor Begeisterung: Sieg! Du erhältst '+r+' RUBINE.','Dazu das Preisstück der Arena: '+armorUp()+'. Treffer tun dir jetzt weniger weh.']:'Der Arenameister brüllt vor Begeisterung: Sieg! Du erhältst '+r+' RUBINE.');return;}
  for(const w of WAVES[a.wave]){const e=spawn(w[0],w[1],w[2]);burst(e.x+8,e.y+8,'#ef7d57',8,'#ffcd75');}a.wave++;a.t=1.2;sfx('gong');}
/* Rennen gegen Mira */
const RACE_T=9;
function startRace(){const F=S.flags;if(!F['q:mira1done']){showMsg('Eine Fahne mit einem Zettel: «Miras Rennstrecke. Nur für Partner.»');return;}if(S.race)return;
  showMsg(['Miras Rennstrecke: Von dieser Fahne bis zur goldenen Fahne im Norden, hinter der Ruinenwiese.','Mira schafft es in '+RACE_T+' Sekunden. Die Zeit läuft ab jetzt!'],()=>{S.race={t:RACE_T};sfx('racego');});}
function raceUpdate(dt){const r=S.race;if(!r)return;r.t-=dt;if(S.area!=='over'){S.race=null;return;}if(r.t<=0){S.race=null;sfx('timeup');showMsg('Zu langsam! Mira wäre längst im Ziel. Versuch es an der Fahne im Dorf noch einmal.');S.map.t.forEach(q=>q.forEach((c,i)=>{if(c==='7')q[i]='.';}));}}
/* Frostbriefe */
const BRIEF=['lena','wache','baeckerin'];for(const b of BRIEF)setQuest(b,'briefempf');
const BRIEF_TXT={lena:'Ein Brief von meinem Bruder am Frostkamm! Er lebt. Sag ihm, die Hühner sind wohlauf.',wache:'Post vom alten Botenmeister? Er schuldet mir noch ein Bier. Sag ihm, ich warte.',baeckerin:'Ein Brief für mich? Er will zwanzig Brote für die Passwache. Sag ihm, die bekommt er.'};
QUEST.briefempf=function(e){const F=S.flags;if(F['q:brief']&&!F['q:briefdone']&&!F['brief:'+e.v]){F['brief:'+e.v]=1;giveItem('brief',BRIEF_TXT[e.v]);return;}folkTalkLines(e);};
addFolk('2,-1',4,7,'bote','bote');
QUEST.bote=function(e){const F=S.flags,n=BRIEF.filter(b=>F['brief:'+b]).length;if(!F['q:brief']){F['q:brief']=1;giveItem('brief',['Meine Beine sind halb erfroren, und ich habe noch drei FROSTBRIEFE fürs Tal. Trägst du sie für mich aus?','Einer ist für Lena, einer für den Wächter an der Ruinenwiese und einer für die Bäckerin im Dorf.']);}
  else if(F['q:briefdone'])showMsg('Alle Briefe zugestellt. Du wärst ein guter Bote geworden, Kael.');
  else if(n>=3){F['q:briefdone']=1;gain(30);S.p.quiver=1;giveItem('koecher',['Alle drei zugestellt, und Antworten bringst du auch noch! Rubine habe ich kaum, aber nimm den hier.','Der GROSSE KÖCHER eines Ordensboten: Du trägst jetzt bis zu 50 Pfeile. Dazu 30 Rubine für den Weg.']);}
  else showMsg('Noch '+(3-n)+' Briefe sind unterwegs: an Lena, den Wächter an der Ruinenwiese und die Bäckerin.');};
/* Platzierung, Update, Anzeige */
function placeQuest(t,area,key,def,F){if(area!=='over')return;if(BELLS.includes(key))bioPlace(t,'5',21,true);if(key==='1,2')bioPlace(t,'6',33,true);if(key==='1,0'&&S&&S.race)bioPlace(t,'7',41,true);
  if(F['q:kaefer']&&KAEFER.includes(key)&&!F['kaefer:'+key])bioPlace(t,'4',52,false);const a=S?mapActive():0;if(a&&MAPS[a][0]===key)bioPlace(t,'8',60+a,true);}
function updateQuests(dt){const P=S.p,m=S.map,F=S.flags;arenaUpdate(dt);raceUpdate(dt);
  if(!m.qInit){m.qInit=1;if(S.area==='over'&&m.key==='1,1'&&S.night&&!F['q:geistdone']){const [x,y]=freeSpot(8,5);S.ents.push({type:'folk',friendly:true,x:x*16,y:y*16,v:'geistw',lines:[['...']],quest:'geistw',hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});}}
  if(m.ghostFight&&!S.ents.some(e=>e.ghost&&!e.dead)&&!S.dialog&&!S.hold){m.ghostFight=0;F['q:geistdone']=1;gain(30);showMsg(['Die Geisterwache senkt das Schwert. «Ein würdiger Wanderer. Meine Wache ist zu Ende.»','Wo sie stand, bleibt ihre Rüstung zurück ('+armorUp()+'), dazu ein paar Rubine und etwas, das schwach schlägt ...'],()=>gainPiece());}
  const t=tileAt(P.x+8,P.y+13);if(!t||S.dialog||S.hold)return;const fl=S.area==='over'?'.':'_';
  if(t.ch==='4'){m.t[t.ty][t.tx]=fl;F['kaefer:'+m.key]=1;const n=KAEFER.filter(k=>F['kaefer:'+k]).length;giveItem('kaefer','Ein KÄFERKIND! Es krabbelt in deine Tasche. ('+n+' von 5)');}
  else if(t.ch==='8'){const a=mapActive();m.t[t.ty][t.tx]=fl;if(a){F['q:mira'+a+'done']=1;mapLoot(a);}}
  else if(t.ch==='7'&&S.race){m.t[t.ty][t.tx]=fl;const left=S.race.t;S.race=null;const r=30,fr=!F.raceDone;F.raceDone=1;gain(r);if(fr)S.p.bombMax=30;giveItem(fr?'tasche':'rupees',fr?['Im Ziel, mit '+left.toFixed(1)+' Sekunden Vorsprung! Unter der Fahne liegt Miras Wetteinsatz.','Eine GROSSE BOMBENTASCHE: Du trägst jetzt bis zu 30 Bomben. Dazu 30 Rubine.']:'Im Ziel, mit '+left.toFixed(1)+' Sekunden Vorsprung! Unter der Fahne liegen '+r+' RUBINE.');}}
function drawQuestHud(){if(S.race){const s='Rennen '+Math.max(0,S.race.t).toFixed(1),y=HUDH+3;tlCover(98,y-1,60,10,1);g.fillStyle='#141220';g.fillRect(98,y-1,60,10);text(s,128,y,{size:6,align:'center',c:S.race.t<3?'#ff6a5a':'#ffcd75'});}
  if(S.arena){const y=HUDH+3;tlCover(98,y-1,60,10,1);g.fillStyle='#141220';g.fillRect(98,y-1,60,10);text('Welle '+Math.max(1,S.arena.wave)+' von 3',128,y,{size:6,align:'center',c:'#ef7d57'});}
  const f=S.fish;if(f){const y0=HUDH+70;tlCover(68,y0,120,44,1);g.fillStyle='#141220';g.fillRect(68,y0,120,44);g.fillStyle='#ffcd75';g.fillRect(68,y0,120,0.5);g.fillRect(68,y0+43.5,120,0.5);g.fillStyle='#29366f';g.fillRect(74,y0+22,108,16);
    const bob=f.ph==='bite'?4:Math.sin(animT*3)*1;g.fillStyle='#f4f4f4';g.fillRect(126,y0+24+bob,4,3);g.fillStyle='#c8453a';g.fillRect(126,y0+22+bob,4,2);text(f.ph==='bite'?'Jetzt ziehen!':'Warte auf den Biss ...',128,y0+5,{size:6,align:'center',c:f.ph==='bite'?'#ff6a5a':'#fff6d0'});}}
