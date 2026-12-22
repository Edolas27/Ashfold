/* ---------------- Etappe 6: Aschethron, Morgenklinge, Malgrim, Aldrics Opfer, Tagebuch ---------------- */
OBJ.f=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<9||x>23||y<8||y>26)return null;if(x<10.5||x>21.5||y<9.5||y>24.5)return pick(P_LEATHER,0.5,i,j);if((j%4===1)&&x>12&&x<20)return [110,90,70];return pick(P_SHIRT,0.75-(x-16)/30-(y-16)/40,i,j);});
ITEMSPR.shard=pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;const d=segDist(x,y,9,26,22,6);if(d<3.2-(26-y)*0.04){if(Math.abs(vnoise(i/3,j/3,5)-0.5)<0.03)return [120,150,180];return d<1?[255,255,255]:pick(P_STEEL,0.75-(x-16)/24,i,j);}return null;});
const PAGES=['Tagebuch, Seite 1: «Wir waren zu zweit, als wir Malgrim stellten. Er, der Held ohne Namen, und ich, sein Schildträger.»','Seite 2: «Sieben Siegel sollten es sein. Sechs hielten sofort. Das siebte verlangte ein Leben.»','Seite 3: «Er war bereit, es zu geben. Ich war es nicht. Ich hatte Angst.»','Seite 4: «In der Nacht vor dem Bann flüsterte Malgrim mir zu: Lass ein Siegel offen, und du wirst nicht sterben. Niemals.»','Seite 5: «Ich habe den Stein verrückt. Nur eine Handbreit. Der Held starb trotzdem, und ich lebte weiter. Dreihundert Jahre lang.»','Seite 6: «Jeder Riss in den Siegeln ist meine Handbreit. Der Junge mit dem roten Schal soll es nie erfahren. Oder doch. Er soll es besser machen.»','Seite 7: «Wenn du das liest, Kael: Das siebte Siegel braucht noch immer ein Leben. Es wird nicht deines sein.»'];
const PAGE_AT={'0,1':[12,9],'-2,0':[3,2],'1,4':[12,2],'3,1':[10,9],'1,-1':[13,8],'3,-1':[8,10]};{let n=0;for(const k in PAGE_AT){OVER[k].page=n++;OVER[k].pageAt=PAGE_AT[k];}}
function readPage(t){const n=S.map.def.page;S.flags['page:'+n]=1;S.map.t[t.ty][t.tx]=S.area==='over'?'.':'_';sfx('page');let c=0;for(let k=0;k<7;k++)if(S.flags['page:'+k])c++;showMsg([PAGES[n],c>=7?'Du hast alle sieben Seiten von Aldrics Tagebuch gefunden.':'Aldrics Tagebuch: '+c+' von 7 Seiten.']);}
/* Gegner */
const GARDIST=[0,1].map(f=>bioRc(RITTER[f],(h,s,l)=>(h<25||h>330)&&s>0.4?[h,s,l]:[352,0.35,l*0.75],new Map()));
function gardistAI(e,dt,dx,dy,dist){const want=Math.atan2(dy,dx);let d=want-(e.face||0);while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;e.face=(e.face||0)+Math.max(-1.6*dt,Math.min(1.6*dt,d));moveBox(e,e.hb,Math.cos(e.face)*32*dt,Math.sin(e.face)*32*dt,false);}
function gardistBlocks(e){const P=S.p;const a=Math.atan2(P.y+12-(e.y+8),P.x+8-(e.x+8));let d=a-(e.face||0);while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;return Math.abs(d)<1.1;}
/* aufgeräumt 22.12.: frühere Fassung von drawGardist() entfernt, es gilt die spätere */
const SCHEMEN=bioRc(SCHATTEN,(h,s,l)=>l>0.9?[0,1,0.6]:[350,0.12,0.25+l*0.9],new Map());
function schemenAI(e,dt,dx,dy,dist){moveBox(e,e.hb,dx/dist*42*dt,dy/dist*42*dt,false);e.t-=dt;if(e.t<=0){e.t=5;if(S.ents.filter(q=>q.type==='schemen'&&q.hp>0).length<5){const n=spawn('schemen',Math.floor(e.x/16),Math.floor(e.y/16));n.x=e.x+10;n.y=e.y;}}}
/* Malgrim, der Aschekönig */
const P_ASH=['#08060a','#120e14','#1c1620','#28202c','#362c3a','#463a4a','#5a4c5e','#7a6a7e'].map(hx3);
const MALGRIM=pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,31);
  if(segDist(x,y,52,46,57,8)<1.6)return pick(P_STEEL,0.8-(y-8)/60,i,j);if(Math.abs(y-44)<1.3&&Math.abs(x-52.5)<5)return pick(P_GOLD,0.6,i,j);
  for(const sx of [-8,-4,0,4,8]){const h=sx===0?9:Math.abs(sx)===8?7:5;if(y<=9&&y>9-h&&Math.abs(dx-sx)<(y-(9-h))*0.36)return pick(P_GOLD,0.6-dx/30,i,j);}if(ax<9&&y>=9&&y<12)return Math.hypot(dx,y-10.5)<1.4?[255,60,70]:pick(P_GOLD,0.5-dx/26,i,j);
  if(Math.abs(y-18)<1.2&&Math.abs(ax-3.4)<1.5)return [255,60,60];if(Math.abs(y-18)<1.9&&ax<6.5)return [8,4,8];
  if((dx/8.5)**2+((y-18)/8)**2<1)return pick(P_ASH,0.6-dx/22-(y-18)/20+(n-0.5)*0.2,i,j);
  if(ax>=12&&ax<21-(60-y)*0.04&&y>=24&&y<60)return pick(P_RED,0.4-dx/60-(y-24)/90+(i%5===0?-0.1:0),i,j);
  if(Math.hypot(ax-14,y-28)<6.5)return pick(P_ASH,0.85-dx/36-(y-28)/14,i,j);
  if(ax<13&&y>=24&&y<52){let v=0.55-dx/28-(y-24)/56+(n-0.5)*0.2;if(Math.abs(vnoise(i/6,j/6,3)-0.5)<0.03)return [200,30,40];if((j-24)%7===0)v-=0.2;return pick(P_ASH,v,i,j);}
  if((Math.abs(x-26)<4.5||Math.abs(x-38)<4.5)&&y>=52&&y<61)return pick(P_ASH,0.4-(y-52)/20,i,j);return null;});
const DRACHE=pixArt(64,64,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-32,ax=Math.abs(dx);const n=vnoise(i/4,j/4,37);
  if(Math.abs(y-17)<1.3&&Math.abs(ax-3)<1.4)return [255,90,40];for(const s of [-1,1])if(segDist(x,y,32+s*4,10,32+s*8,2)<1.5)return pick(P_ASH,0.8,i,j);
  if((dx/6.5)**2+((y-17)/8)**2<1)return pick(P_ASH,0.65-dx/18-(y-17)/20+(n-0.5)*0.2,i,j);
  if(ax>7&&ax<31&&y>14+(ax-7)*0.25&&y<40-(ax-7)*0.55+Math.sin(ax*0.9)*2.2){if(Math.abs((ax-7)%8-4)<0.7)return pick(P_ASH,0.3,i,j);return pick(P_RED,0.35-ax/80+(n-0.5)*0.25,i,j);}
  if((dx/8)**2+((y-33)/13)**2<1)return Math.abs(dx)<1&&y>24?[200,30,40]:pick(P_ASH,0.55-dx/20-(y-33)/34+(n-0.5)*0.2,i,j);
  if(segDist(x,y,32,45,32+Math.sin(y/4)*3,61)<2.4-(y-45)*0.1)return pick(P_ASH,0.5-(y-45)/40,i,j);return null;});
const MAL_NAMES=['Malgrim, der Aschekönig','Malgrim, der Aschedrache','Malgrim, der Aschesturm'];
function malgrimAI(e,dt,dx,dy,dist){e.t-=dt;const P=S.p,ph=e.phase;
  if(ph===0){if(e.state==='stun'){if(e.t<=0){e.state='walk';e.t=1.2;}return;}moveBox(e,e.hb,dx/dist*22*dt,dy/dist*22*dt,false);if(e.t<=0){e.t=e.hp<=3?1.5:2.2;const a=Math.atan2(dy,dx);for(const o of (e.hp<=3?[-0.3,0,0.3]:[0]))S.shots.push({kind:'rock',orb:true,big:true,fireb:true,x:e.x+16,y:e.y+14,vx:Math.cos(a+o)*108,vy:Math.sin(a+o)*108,life:3.5});sfx('fireball');}}
  else if(ph===1){if(e.state==='stun'){if(e.t<=0){e.state='fly';e.t=2;}return;}e.ang=(e.ang||0)+dt*(e.hp<=3?1.5:1.1);e.x=104+Math.cos(e.ang)*74;e.y=72+Math.sin(e.ang)*44;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=0.28;S.burns.push({x:e.x+16,y:e.y+22,t:2.2});}
    if(e.t<=0){e.t=2.6;const a=Math.atan2(P.y+12-(e.y+16),P.x+8-(e.x+16));for(const o of [-0.25,0,0.25])S.shots.push({kind:'rock',orb:true,big:true,x:e.x+16,y:e.y+16,vx:Math.cos(a+o)*112,vy:Math.sin(a+o)*112,life:3.5});sfx('orb');}}
  else{e.x=104;e.y=72;const l=Math.hypot(104+16-(P.x+8),72+16-(P.y+12))||1;if(l<150&&!P.dash)moveBox(P,PHB,(120-(P.x+8))/l*26*dt,(88-(P.y+12))/l*26*dt,true);e.sp=(e.sp||0)-dt;e.ang=(e.ang||0)+dt*2.2;
    if(e.sp<=0){e.sp=e.hp<=3?0.26:0.38;S.shots.push({kind:'rock',big:true,x:120,y:88,vx:Math.cos(e.ang)*84,vy:Math.sin(e.ang)*84,life:3.2});}
    e.cyc=((e.cyc||0)+dt)%4.6;e.open=e.cyc>3.0;}}
function malgrimHit(e,src){const P=S.p;const ph=e.phase;let ok=false;if(ph===0||ph===1){if(e.state==='stun'&&src==='sword')ok=true;else if(ph===1&&src==='arrow'&&e.state!=='stun'){e.wing=(e.wing||0)+1;sfx('hitarmor');burst(e.x+16,e.y+16,'#c8453a',6);if(e.wing>=3){e.wing=0;e.state='stun';e.t=3.4;sfx('bossstun');S.shake=0.4;}return;}}else if(e.open&&src==='sword')ok=true;
  if(!ok){if(src==='sword'){sfx('block');const dx=P.x+8-(e.x+16),dy=P.y+12-(e.y+16),l=Math.hypot(dx,dy)||1;P.kx=dx/l*150;P.ky=dy/l*150;P.kt=0.12;P.atk=0;}return;}
  e.hp-=1;e.inv=0.35;S.hitstop=0.09;sfx('bosshit');S.shake=0.14;burst(e.x+16,e.y+16,'#ff4040',10);if(e.hp>0)return;
  if(ph<2){e.phase++;e.hp=e.max=6;e.state=e.phase===1?'fly':'storm';e.t=2;e.fly=true;e.inv=1.5;S.shots=[];S.burns=[];S.shake=0.8;sfx('bossdie');for(let i=0;i<6;i++)burst(e.x+16+(Math.random()-.5)*30,e.y+16+(Math.random()-.5)*30,['#c8453a','#3a3040','#ffcd75'][i%3],12);e.name=['Malgrim','Aschedrache','Aschesturm'][e.phase];S.banner={t0:S.time,name:MAL_NAMES[e.phase]};
    if(e.phase===2){S.flags.aldricOpfer=1;showMsg(['Eine Hand legt sich auf deine Schulter. Aldric steht neben dir, grau wie Asche.','«Kael. Vor dreihundert Jahren habe ich ein Siegel offen gelassen, weil ich nicht sterben wollte. Jeder Riss seither ist meine Schuld.»','«Emrik hätte nicht gezögert. So hiess er, Kael: Emrik. Dreihundert Jahre lang habe ich seinen Namen nicht ausgesprochen.»','«Das siebte Siegel braucht ein Leben. Es wird meines sein. Ich halte ihn fest. Du schneidest den Sturm.»','Aldric tritt in den Wirbel. Der Sturm zögert, und in seinem Innern öffnet sich ein glühendes Auge ...']);}return;}
  e.dead=true;e.hp=0;S.shots=[];sfx('bossdie');S.shake=1;setMusic(null);S.flags['clear:61,0']=1;for(let i=0;i<8;i++)burst(120+(Math.random()-.5)*50,88+(Math.random()-.5)*40,['#ffcd75','#ef7d57','#f4f4f4'][i%3],14);
  let pg=0;for(let k=0;k<7;k++)if(S.flags['page:'+k])pg++;const L=['Der Sturm zerreisst. Asche rieselt lautlos zu Boden, und zum ersten Mal seit dreihundert Jahren ist es still unter dem Tal.','Wo Aldric stand, liegt nur noch sein Stab. Das siebte Siegel leuchtet.'];
  if(pg>=7)L.push('In der Asche schimmert eine zweite Gestalt: ein Mann mit rotem Schal. Emrik. Er nickt dir zu, legt Aldric die Hand auf die Schulter, und beide verblassen im Morgenlicht.');L.push('Aus der Asche schiebt sich ein erster grüner Trieb.');
  startCut('abschied',{pg});}
/* aufgeräumt 22.12.: frühere Fassung von drawMalgrim() entfernt, es gilt die spätere */
function updateE6(dt){const B=S.ents.find(e=>e.type==='malgrim'&&!e.dead);if(B&&B.phase===0&&B.state!=='stun')for(const s of S.shots){if(!s.refl||s.dead)continue;if(Math.hypot(s.x-(B.x+16),s.y-(B.y+16))<17){s.dead=true;B.state='stun';B.t=3.4;sfx('bossstun');S.shake=0.4;burst(B.x+16,B.y+16,'#ffe07a',16,'#ffffff');}}}
/* Morgenklinge */
const _brenna=QUEST.brenna;QUEST.brenna=function(e){const P=S.p;if((P.shards||0)>=3&&!S.flags.morgen){S.flags.morgen=1;P.swordLv=3;giveItem('sword',['Drei Bruchstücke ... das ist sie. Die Klinge, von der mein Urgrossvater sang. Tritt zurück, das dauert die ganze Nacht.','Die MORGENKLINGE ist neu geschmiedet! Sie trifft dreifach, ausser bei Fürsten und ihrem Herold, und schneidet, was kein Stahl schneiden kann.','Östlich vom Dorfplatz liegt ein Tor im Fels, das sich nie geöffnet hat. Ich glaube, es hat auf diese Klinge gewartet.']);return;}_brenna(e);};
const _mira=QUEST.mira;QUEST.mira=function(e){const F=S.flags,P=S.p;if(F['clear:52,1']&&!F.shardM){F.shardM=1;P.shards=(P.shards||0)+1;giveItem('shardP',['Kael! Sechs Siegel, ich habe mitgezählt. Schau, was ich im Schlamm gefunden habe: die PARIERSTANGE der Morgenklinge.','Drei sollen es sein. Eines hat Aldric, das weiss ich. Das dritte liegt laut meiner Karte in einer Truhe auf der Gläsernen Ebene, gleich beim Tor der Sternwarte.']);return;}_mira(e);};
