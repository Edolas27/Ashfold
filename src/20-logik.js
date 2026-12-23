/* ---------------- Spiellogik ---------------- */
/* aufgeräumt 22.12.: frühere Fassung von startGame() entfernt, es gilt die spätere */
function update(dt){animT+=dt;musicTick();
  if(pressed.music){musicOn=!musicOn;}
  if(pressed.fs)toggleFS();
  if(G.mode==='title'){titleUpdate();return;}
  if(G.mode==='pause'){if(pressed.start||pressed.b)G.mode='play';else pauseUpdate();return;}
  if(G.mode==='over'){if(pressed.a||pressed.start)continueGame();return;}
  if(G.mode==='end'){if(pressed.a){if(G.ngpAsk){G.ngpAsk=0;S.cut=null;startNGP();}else{G.ngpAsk=1;sfx('confirm');}}else if(pressed.b||pressed.start){G.ngpAsk=0;G.mode='title';setMusic(null);S.cut=null;}return;}
  S.time+=dt;if(S.shake>0)S.shake-=dt;
  if(S.fade){const f=S.fade;f.t+=dt;if(!f.done&&f.t>=f.dur/2){f.done=true;f.fn();}if(f.t>=f.dur)S.fade=null;return;}
  if(S.trans){S.trans.t+=dt;if(S.trans.t>=S.trans.dur){S.p.x=S.trans.to.x;S.p.y=S.trans.to.y;S.trans=null;if(S.area==='dun'&&S.map.def.boss===true&&!S.flags['clear:'+S.map.key]&&!S.flags.bossIntro){S.flags.bossIntro=1;startCut('boss');}else if(typeof fuerstCut==='function')fuerstCut();}return;}
  if(S.dying>0){S.dying-=dt;if(S.dying<=0){G.mode='over';setMusic(null);}return;}
  if(S.dialog){updateDialog(dt);return;}
  if(S.cut){cutUpdate(dt);return;}
  if(S.hitstop>0){S.hitstop-=dt;return;}
  if(warpUpdate())return;if(fishUpdate(dt))return;autosave(dt);updateE7(dt);updateQuests(dt);updateD(dt);updateR2(dt);updateBombs(dt);updateE4(dt);updateE5(dt);updateE5b(dt);updateE6(dt);if(updateHook(dt))return;
  if(S.hold){S.hold.t-=dt;if(S.hold.t<=0&&S.hold.after){const a=S.hold.after;S.hold.after=null;a();}return;}
  if(pressed.start){G.mode='pause';return;}
  updatePlayer(dt);
  for(const e of S.ents)updateEnt(e,dt*(e.rage||1));
  updateShots(dt);updateItems(dt);updateParts(dt);
  S.ents=S.ents.filter(e=>!e.dead);S.shots=S.shots.filter(s=>!s.dead);S.items=S.items.filter(i=>!i.dead);
  updateDoors();}
function updatePlayer(dt){const P=S.p;if(P.inv>0)P.inv-=dt;if(P.bowPose>0)P.bowPose-=dt;
  if(P.kt>0){P.kt-=dt;moveBox(P,PHB,P.kx*dt,P.ky*dt,true);}
  else{const swinging=P.atk>0;if(swinging){P.atk-=dt;swordHits();}
    let [ix,iy]=inputDir();if(P.sliding||P.frozen>0){ix=0;iy=0;}if(P.conf>0){P.conf-=dt;ix=-ix;iy=-iy;if(Math.random()<dt*14)S.parts.push({x:P.x+8+(Math.random()-.5)*12,y:P.y+2,vx:0,vy:-14,life:0.5,c:'#d8b0f0',s:1});}
    if(ix||iy){const ax=Math.abs(ix),ay=Math.abs(iy);let nd=P.dir;
      if(ax>ay*1.2)nd=ix>0?'right':'left';else if(ay>ax*1.2)nd=iy>0?'down':'up';else{const hx=ix>0?'right':'left',vy=iy>0?'down':'up';if(P.dir!==hx&&P.dir!==vy)nd=vy;}
      if(!swinging)P.dir=nd;const l=Math.hypot(ix,iy);const sp=(P.boots?96:80)*(swinging?0.8:1)*speedMul();moveBox(P,PHB,ix/l*sp*dt,iy/l*sp*dt,true);P.walk+=dt;
      const [fx,fy]=frontPoint(7);const t=tileAt(fx,fy);if(t&&t.ch==='L'&&P.keys>0)tryUnlock(t);if(t&&t.ch==='B'&&P.bossKey&&P.bossKeyD===dunNo())tryBoss(t);}
    else{P.walk=0;if(!swinging&&MOUSE.on&&!isTouch&&MOUSE.idle<1.5&&S.area!=='shop'){const dx=MOUSE.x-(P.x+8),dy=MOUSE.y-(P.y+10);if(Math.hypot(dx,dy)>10)P.dir=dirTo(dx,dy);}}
    if(S.area==='shop'){if(pressed.a)shopA();else if(pressed.b&&S.shop&&S.shop.confirm){S.shop.confirm=null;say(['Kein Problem. Lass dir Zeit.','Schon gut, schau dich weiter um.'][Math.floor(Math.random()*2)]);}}
    else if(swinging){}
    else if(pressed.a){if(!tryInteract()&&P.sword){P.atk=ATK;P.atkId++;P.bowPose=0;sfx('sword');}}
    else if(pressed.b)useItem();
    if(pressed.c)cycleItem();
    if(!pressed.b)MOUSE.aim=null;}
  if(S.area==='shop')updateShop(dt);
  // Gegnerkontakt
  if(P.inv<=0){const pb=pBox();for(const e of S.ents){if(e.friendly||e.hp<=0)continue;if(e.type==='nerida'||e.type==='hand')continue;if((e.type==='borvak'||e.type==='ignar'||e.type==='ysolde')&&e.state==='stun')continue;if(e.type==='maus'&&e.state==='hide')continue;if(e.type==='wurm'&&e.state==='dig')continue;if(e.type==='seraphon'&&e.state!=='cast')continue;if(e.type==='malgrim'&&e.state==='stun')continue;if(e.type==='boss'&&e.state==='stun')continue;if(e.type==='bat'&&e.state==='rest')continue;if(e.spawnT>0)continue;
    if(overlap(pb,eBox(e,-1))){hurtPlayer(e.dmg,e.x+e.hb.x+e.hb.w/2,e.y+e.hb.y+e.hb.h/2);break;}}}
  // Ausgänge
  const cx=P.x+8,cy=P.y+12;
  if(cx<0)edge(-1,0);else if(cx>256)edge(1,0);else if(cy<0)edge(0,-1);else if(cy>192)edge(0,1);
  else{const t=tileAt(cx,cy);if(t&&t.ch==='d')enterShop();else if(t&&t.ch==='D')enterDungeon();else if(t&&t.ch==='e'&&S.area==='dun')exitDungeon();}}
function frontPoint(dist){const P=S.p,v=DV[P.dir];return [P.x+8+v[0]*dist,P.y+12+v[1]*dist];}
function hurtPlayer(d,fx,fy){const P=S.p;if(P.inv>0||S.dying)return;if(S.flags.ngp)d+=S.flags.ngp;if(typeof bossSchaden==='function')d=bossSchaden(d);if(P.armor)d=Math.max(1,Math.round(d*[1,0.75,0.6,0.5][Math.min(3,P.armor)]));if(S.flags.nadel)d=Math.max(1,d-1);/* Edo 23.12.: Schalnadel aus der Tauschkette, ein halbes Herz weniger */P.hp-=d;P.inv=1.1;   /* Edo 21.12. 23:18: Rüstung zieht 25/40/50 % ab statt zu teilen, Schonzeit immer 1,1 s */
  sfx('hurt');S.shake=0.15;
  const dx=P.x+8-fx,dy=P.y+12-fy,l=Math.hypot(dx,dy)||1;P.kx=dx/l*170;P.ky=dy/l*170;P.kt=0.16;P.atk=0;
  if(P.hp<=0&&!fairySave(P)){P.hp=0;S.dying=1.4;setMusic(null);sfx('dead');}}
function edge(dx,dy){const P=S.p;if(S.area==='shop'){if(dy===1)exitShop();else{P.x=Math.max(-7,Math.min(247,P.x));P.y=Math.max(-11,Math.min(179,P.y));}return;}const defs=S.area==='over'?OVER:DUN;const nk=(S.cx+dx)+','+(S.cy+dy);
  if(!defs[nk]){P.x=Math.max(-7,Math.min(247,P.x));P.y=Math.max(-11,Math.min(179,P.y));return;}
  const old=S.map,from={x:P.x,y:P.y};S.cx+=dx;S.cy+=dy;loadScreen();const ins=S.area==='dun';
  const to={x:P.x,y:P.y};if(dx===1)to.x=ins?18:0;if(dx===-1)to.x=ins?222:240;if(dy===1)to.y=ins?14:-6;if(dy===-1)to.y=ins?158:176;
  S.trans={dx,dy,t:0,dur:0.55,old,from,to};}
function fade(fn){S.fade={t:0,dur:0.8,fn,done:false};}
function enterShop(){fade(()=>{S.area='shop';S.cx=0;S.cy=0;loadScreen();S.p.x=120;S.p.y=150;S.p.dir='up';
  S.shop={look:null,bubble:null,mx:120,happy:0,idx:{},seen:!!S.flags.shopSeen};S.flags.shopSeen=1;
  say(S.shop.seen?'Ah, du schon wieder! Schau dich ruhig um.':'Willkommen bei Oswin! Schau dich in Ruhe um – anschauen kostet nichts.');});}
function exitShop(){fade(()=>{S.area='over';S.cx=1;S.cy=1;loadScreen();S.p.x=168;S.p.y=56;S.p.dir='down';S.shop=null;});}
function say(text){if(!S.shop)return;S.shop.bubble={text,chars:0,t:0};}
function shopItemAt(tx,ty){return SHOPITEMS.find(i=>i.tx===tx&&i.ty===ty&&!shopHidden(i));}
function shopLine(it){const k=S.shop.idx[it.id]||0;S.shop.idx[it.id]=k+1;let l=it.lines[k%it.lines.length];
  if(it.id==='arrows'&&!S.p.bow&&k%2===1)l='Ohne Bogen wirfst du die von Hand, oder wie?';return it.deco?l:l;}
function updateShop(dt){const sh=S.shop;if(!sh)return;const P=S.p;
  const [fx,fy]=frontPoint(10);const t=tileAt(fx,fy);const it=t?shopItemAt(t.tx,t.ty):null;
  if(it!==sh.look){sh.look=it;sh.confirm=null;if(it)say(shopLine(it));}
  const tx=it?Math.max(40,Math.min(200,it.tx*16+8)):120;sh.mx+=(tx-sh.mx)*Math.min(1,dt*3);
  if(sh.happy>0)sh.happy-=dt;
  const b=sh.bubble;if(b){const before=Math.floor(b.chars);b.chars=Math.min(b.text.length,b.chars+dt*48);if(Math.floor(b.chars)>before&&b.chars<b.text.length)sfx('blip');if(b.chars>=b.text.length)b.t+=dt;if(!sh.look&&b.t>3.5)sh.bubble=null;}
  const m=S.ents.find(e=>e.type==='merchant');if(m){m.x=Math.round(sh.mx-8);}}
function shopA(){const sh=S.shop,P=S.p;const it=sh.look;
  if(!it&&sh.bubble){sh.bubble=null;sfx('confirm');return;}
  if(!it){say(['He! Das Schwert bleibt in der Scheide!','Bitte nichts kaputt machen, ja?','Suchst du etwas Bestimmtes?'][Math.floor(Math.random()*3)]);return;}
  if(it.deco){say(shopLine(it));return;}
  if(it.full&&it.full(P)){say(it.fullTxt);return;}
  if(it.id==='potion'&&P.hp>=P.max){say('Du bist doch kerngesund! Spar dir das Geld.');return;}
  if(it.id==='heart'&&P.max>=20){say('Mehr Herzen passen nicht in dich rein.');return;}
  if(P.rupees<it.price){const n=it.price-P.rupees;say('Da fehlen dir noch '+n+' Rubin'+(n===1?'':'e')+'. Kein Kredit, tut mir leid!');sfx('deny');return;}
  if(sh.confirm!==it){sh.confirm=it;say(it.name+' für '+it.price+' Rubine – abgemacht?');sfx('confirm');return;}
  sh.confirm=null;P.rupees-=it.price;sh.happy=0.6;sfx('buy');burst(it.tx*16+8,it.ty*16+4,'#ffcd75',12,'#f4f4f4');
  if(it.buy)it.buy(P);else if(it.id==='potion'){P.hp=P.max;sfx('drink');}
  else if(it.id==='arrows'){P.arrows=Math.min(Math.max(40,arrowMax()),P.arrows+10);if(P.bombBag)P.bombs=Math.min(bombMax(),(P.bombs||0)+5);}
  else if(it.id==='lantern')P.lantern=true;
  else if(it.id==='heart'){P.max+=2;P.hp=P.max;sfx('fanfare');}
  else if(it.id==='boots')P.boots=true;
  else if(it.id==='shield')P.shield=true;
  else if(it.id==='amulet')P.lucky=true;
  if(!it.rep){S.flags['sold:'+it.id]=1;sh.look=null;}
  say(['Gute Wahl!','Danke dir! Viel Spass damit.','Ein Vergnügen, mit dir Geschäfte zu machen!','Weise Entscheidung!'][Math.floor(Math.random()*4)]);}
function enterDungeon(){const d=S.map.def.dun||{cx:1,cy:2,flag:'seenDun',msg:'Die Ruine des Panzerkäfers. Kalte Luft weht dir entgegen ...'};
  if(d.need&&!S.flags[d.need]){S.p.y+=8;S.p.dir='down';showMsg(d.locked);return;}
  const back={cx:S.cx,cy:S.cy,x:Math.floor((S.p.x+8)/16)*16,y:Math.floor((S.p.y+12)/16)*16+18};
  fade(()=>{S.flags.dunExit=back;S.area='dun';S.cx=d.cx;S.cy=d.cy;loadScreen();S.p.x=120;S.p.y=126;S.p.dir='up';S.entry={area:'dun',cx:d.cx,cy:d.cy,x:120,y:126};const f=d.flag||('seen:'+d.cx+','+d.cy);if(!S.flags[f]){S.flags[f]=1;showMsg(d.msg);}});}
function exitDungeon(){fade(()=>{const o=S.flags.dunExit||{cx:2,cy:0,x:112,y:34};const win=S.flags['clear:1,0']&&!S.flags.dawn;S.area='over';S.cx=o.cx;S.cy=o.cy;loadScreen();S.p.x=o.x;S.p.y=o.y;S.p.dir='down';S.entry={area:'over',cx:o.cx,cy:o.cy,x:o.x,y:o.y};
  if(win)startCut('dawn');});}
function continueGame(){G.mode='play';const P=S.p;P.hp=Math.min(P.max,6);P.inv=1.5;P.kt=0;P.atk=0;S.dying=0;S.hold=null;S.dialog=null;
  const e=S.entry;S.area=e.area;S.cx=e.cx;S.cy=e.cy;loadScreen();P.x=e.x;P.y=e.y;P.dir='down';}
function tryInteract(){const [fx,fy]=frontPoint(10);
  for(const e of S.ents)if(e.friendly&&fx>e.x-2&&fx<e.x+18&&fy>e.y-2&&fy<e.y+26){talk(e);return true;}
  const t=tileAt(fx,fy);if(!t)return false;
  if(t.ch==='N'){showMsg(S.map.def.sign||'...',()=>{if(S.map.def.starShow&&!S.flags['lit:'+S.map.key])S.map.demoT=0;});return true;}
  if(t.ch==='g'){if(enterHouse(t))return true;showMsg((S.map.def.doorMsg||{})[t.tx+','+t.ty]||'Aldrics Haus. Die Tür ist verschlossen – er steht ja auch draussen.');return true;}
  if(t.ch==='C'){openChest(t);return true;}
  if(t.ch==='V'){pullLever(t);return true;}
  if(t.ch==='y'||t.ch==='r'){S.map.t[t.ty][t.tx]=t.ch==='y'?'r':'y';sfx('switch');return true;}
  if(t.ch==='3'){openWarp();return true;}
  if(t.ch==='5'){ringBell();return true;}
  if(t.ch==='6'){startRace();return true;}
  if(t.ch==='f'){readPage(t);return true;}
  if(t.ch==='q'){digSpot(t);return true;}
  if(t.ch==='w'){showMsg('Oswins Wagen. Ein Rad steckt tief im Schlamm.');return true;}
  if(t.ch==='L'){tryUnlock(t,true);return true;}
  if(t.ch==='B'){tryBoss(t,true);return true;}
  return false;}
let hintIdx=0;
function talk(e){const P=S.p;if(e.type==='folk'){folkTalk(e);return;}if(S.flags.dawn){if(S.flags['clear:52,1']){const F=S.flags;if(!F.shardA){F.shardA=1;P.shards=(P.shards||0)+1;giveItem('shardG',['Sechs Siegel leuchten wieder, Kael. Nur eines ist noch dunkel, und es liegt direkt unter unseren Füssen.','Nimm dies. Der GRIFF der Morgenklinge. Ich trage ihn seit ... sehr langer Zeit bei mir.','Die Morgenklinge zerbrach in drei Teile: Griff, Parierstange und Klinge. Mira, die Kartografin, sucht schon lange danach, und eines soll auf der Gläsernen Ebene liegen. Bring alle drei zu Brenna.']);return;}
    showMsg(F.morgen?['Die Morgenklinge. Ich hätte nicht gedacht, sie noch einmal leuchten zu sehen.','Das Tor zum Aschethron liegt östlich vom Dorfplatz. Geh voraus, Kael. Ich komme nach, wenn es so weit ist.']:['Drei Bruchstücke braucht die Morgenklinge: meines hast du, eines hat Mira, eines liegt auf der Gläsernen Ebene.','Bring sie zu Brenna. Nur diese Klinge öffnet das Tor unter dem Tal.']);return;}
  if(S.flags['clear:42,1']){showMsg(['Fünf Siegel leuchten wieder, Kael. Ysolde hielt einst den Pass für das ganze Tal. Du hast ihr den Frieden zurückgegeben.','Das sechste Siegel liegt in der Sternwarte auf der Gläsernen Ebene, östlich des Frostbaus.','Ein Abgrund trennt den Frostkamm von der Ebene. Deine Pegasusstiefel tragen dich hinüber.']);return;}
  if(S.flags['clear:32,1']){showMsg(['Vier Siegel leuchten wieder, Kael. Der Schmiedefürst ist gefallen, und die Berge kommen endlich zur Ruhe.','Das fünfte Siegel liegt im Frostbau auf dem Frostkamm. Geh über die Flusswiesen nach Norden.','Eis versperrt den Weg. Dein Feuerstab schmilzt es.']);return;}
  if(S.flags['clear:22,1']){showMsg(['Drei Siegel leuchten wieder, Kael. Selbst Borvak, der die Berge aushöhlte, konnte dich nicht aufhalten.','Das vierte Siegel liegt in der Schlackeschmiede, tief in den Schlackebergen. Geh über die Felder nach Osten.','Felsbrocken versperren den Pass. Deine Bomben räumen sie weg. Und gib acht: Seit Borvaks Fall wird es nachts wieder richtig dunkel.']);return;}
  if(S.flags['clear:10,1']){showMsg(['Zwei Siegel leuchten wieder, Kael. Du trägst den Schal der Aschewanderer zu Recht.','Nerida war Müllerin, keine Fürstin. Malgrim gab jedem der fünf, worum er bat, und band ihn damit an seinen Thron. Varek trug die Angebote aus. In ihren Hallen hängen noch die Tafeln.','Das dritte Siegel liegt in den Glühwurmhöhlen, jenseits des Schlammmoors. Geh vom Dorfplatz nach Süden.','Das Moor verschluckt jede Brücke. Dein Enterhaken wird dich hinübertragen.']);return;}
  if(!S.flags.schal){schalSzene();return;}
  showMsg(['Du hast es geschafft! Der Rauch ist fort, und die Sonne scheint wieder über dem Tal.','Doch der Panzerkäfer war nur ein Wächter. Sieben Siegel halten König Malgrim unter dem Tal gefangen, und sie brechen eines nach dem anderen.','Das zweite Siegel liegt in der Versunkenen Mühle, tief im Flüsterwald. Geh durch die Büsche am Waldrand im Nordwesten und dann immer nach Westen.']);return;}if(!P.sword){/* Edo 22.12. 19:40: erst spricht Aldric, dann übergibt er das Schwert (Szene «schwert»), erst danach hält Kael es hoch. Vorher schwebte es schon während der Rede über Kael. */ showMsg(['In der Ruine schlief dreihundert Jahre lang ein Wächter aus Stein: der PANZERKÄFER. Heute Nacht ist er erwacht.','Die Aschewanderer trugen einst einen roten Schal. Heute trägt ihn niemand mehr. Vielleicht ändert sich das.','Nimm dieses SCHWERT. Mit {A} schlägst du zu. Auch Büsche und Töpfe kannst du damit zerschlagen.','Geh nach Norden über die Brücke und dann nach Osten. Pass auf dich auf, Junge!'],()=>{S.flags.swPend=1;});return;}
  const hints=['Die Ruine liegt hinter dem Fluss: zuerst nach Norden, dann nach Osten.','Oswin hat im Haus nebenan einen Laden. Rubine lohnen sich!','Im Wald im Nordwesten soll eine alte Truhe stehen. Vielleicht macht sie dich stärker.','Verschlossene Türen brauchen kleine Schlüssel. Truhen verbergen oft einen.','Man sagt, das Auge in der Ruine öffnet sich nur einem Pfeil ...'];
  showMsg(hints[hintIdx++%hints.length]);}
function openChest(t){const key='chest:'+S.area+':'+S.map.key;if(S.flags[key])return;S.flags[key]=1;S.map.t[t.ty][t.tx]='c';const item=S.map.def.chest;const P=S.p;if(chestExtra(item))return;
  if(item==='key'){P.keys++;giveItem('key','Ein KLEINER SCHLÜSSEL! Er öffnet eine verschlossene Tür an diesem Ort.');}
  else if(item==='bow'){P.bow=true;P.arrows=Math.max(P.arrows,15);giveItem('bow',['Du hast den BOGEN gefunden!','Mit {B} schiesst du Pfeile. Pfeile findest du in Töpfen und bei besiegten Gegnern.']);}
  else if(item==='rupees'){P.rupees=Math.min(rupeeMax(),P.rupees+50);giveItem('rupees','Ein Beutel voller RUBINE! Du erhältst 50 Rubine.');}
  else if(item==='shard'){P.shards=(P.shards||0)+1;S.flags.shardC=1;giveItem('shardK','Die KLINGE der Morgenklinge! Sie ist am Ansatz abgebrochen und summt leise in deiner Hand. Du hast jetzt '+P.shards+' von 3 Teilen.');}
  else if(item==='mirror'){P.mirror=true;P.bsel='shield';giveItem('mirror',['Du hast den SPIEGELSCHILD gefunden!','Mit {Q} wählst du ihn aus, mit {B} hebst du ihn kurz. Geschosse, die ihn treffen, fliegen zurück.','Ein Trugbild zerplatzt, wenn sein eigener Zauber es trifft. Nur das Echte taumelt.']);}
  else if(item==='pegasus'){P.pegasus=true;P.bsel='boots';giveItem('pegasus',['Du hast die PEGASUSSTIEFEL gefunden!','Mit {Q} wählst du sie aus, mit {B} stürmst du los. Im Sturmlauf fliegst du über schmale Abgründe.','Ein Rammstoss wirft Gegner zurück. Selbst ein Eisschild hält ihm nicht stand.']);}
  else if(item==='fire'){P.fire=true;P.bsel='fire';giveItem('fire',['Du hast den FEUERSTAB gefunden!','Mit {Q} wählst du ihn aus, mit {B} schiesst du eine Flamme. Sie fliegt auch über Lava.','Flammen entzünden kalte Feuerschalen, schmelzen Eis und erhitzen selbst die dickste Rüstung.']);}
  else if(item==='kohle'){P.kohle=true;giveItem('kohle','GLUTKOHLE! Sie glimmt noch. Schmiedin Brenna im Dorf wartet genau darauf.');}
  else if(item==='bombs'){P.bombBag=true;P.bombs=10;P.bsel='bomb';giveItem('bombs',['Du hast die BOMBEN gefunden!','Mit {Q} wechselst du zwischen Bogen und Bomben, mit {B} legst du eine. Geh rasch in Deckung!','Bomben sprengen rissige Felsen und Wände. Nachschub findest du in Töpfen dieser Höhlen.']);}
  else if(item==='hook'){P.hook=true;giveItem('hook',['Du hast den ENTERHAKEN gefunden!','Stell dich in gerader Linie vor einen Pfosten mit Eisenring und benutze den Haken mit {B}. Er zieht dich über Wasser und Abgründe.','Man sagt, er zieht auch Dinge aus dem Wasser, die dort nicht hingehören ...']);}
  else if(item==='bossKey'){P.bossKey=true;P.bossKeyD=dunNo();giveItem('bossKey','Der GROSSE SCHLÜSSEL! Er öffnet das rote Tor zum Hüter dieses Ortes.');}
  else if(item==='hc'){P.max+=2;P.hp=P.max;giveItem('hc','Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.');}}
function doorDir(t){return t.ty===0?'n':t.ty===11?'s':t.tx===0?'w':'e';}
function tryUnlock(t,talkative){const P=S.p;if(P.keys>0){P.keys--;const dir=doorDir(t);S.flags[doorKey(S.cx,S.cy,dir)]=1;setDoor(S.map,dir,'O');sfx('unlock');burst(t.tx*16+8,t.ty*16+8,'#ffcd75',10);}
  else if(talkative)showMsg('Die Tür ist verschlossen. Ein kleiner Schlüssel würde hier passen.');}
function tryBoss(t,talkative){const P=S.p;if(P.bossKey&&P.bossKeyD===dunNo()){P.bossKey=false;P.bossKeyD=null;const dir=doorDir(t);S.flags[doorKey(S.cx,S.cy,dir)]=1;setDoor(S.map,dir,'O');sfx('unlock');sfx('door');burst(t.tx*16+8,t.ty*16+8,'#ff4040',14);}
  else if(talkative)showMsg('Ein mächtiges rotes Tor. Ein gewöhnlicher Schlüssel passt hier nicht.');}
function useItem(){const P=S.p;if(P.bsel==='hook'&&P.hook){if(!useHook())sfx('deny');return;}if(useHook())return;if(P.fire&&P.bsel==='fire'){useFire();return;}if(P.pegasus&&P.bsel==='boots'){useDash();return;}if(P.mirror&&P.bsel==='shield'){useMirror();return;}if(P.bombBag&&P.bsel==='bomb'){useBomb();return;}if(!P.bow)return;if(P.arrows<=0){sfx('noammo');return;}if(S.shots.filter(s=>s.kind==='arrow').length>=2)return;
  P.arrows--;let v=DV[P.dir],ang=null;if(MOUSE.aim){const dx=MOUSE.aim.x-(P.x+8),dy=MOUSE.aim.y-(P.y+10),l=Math.hypot(dx,dy);if(l>4){v=[dx/l,dy/l];ang=Math.atan2(dy,dx);P.dir=dirTo(dx,dy);}MOUSE.aim=null;}
  S.shots.push({kind:'arrow',dir:P.dir,ang,x:P.x+8+v[0]*6,y:P.y+10+v[1]*6,vx:v[0]*230,vy:v[1]*230,life:2});sfx('bow');P.atk=0.12;P.atkId++;P.bowPose=0.15;P.poseItem='bow';}
function swordGeom(){const P=S.p;const base={right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[P.dir];const k=1-P.atk/ATK;
  const e=k<0.12?-0.18*(k/0.12):k<0.62?-0.18+1.33*(1-Math.pow(1-(k-0.12)/0.5,3)):1.15-0.15*((k-0.62)/0.38);return {a:base-1.45+1.75*e,ox:P.x+8,oy:P.y+10,k,a0:base-1.45-0.32,base};}
function swordHits(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy}=swordGeom();const ca=Math.cos(a),sa=Math.sin(a);
  for(const e of S.ents){if(e.friendly||e.hp<=0||e.hitBy===P.atkId)continue;const b=eBox(e,2);
    for(const d of [5,8,11,13.5]){const px=ox+ca*d,py=oy+sa*d;if(px>b.x&&px<b.x+b.w&&py>b.y&&py<b.y+b.h){e.hitBy=P.atkId;damageEnemy(e,P.swordLv||1,'sword');break;}}}
  for(const d of [9,13]){const t=tileAt(ox+ca*d,oy+sa*d);if(!t)continue;
    if(t.ch==='b'){S.map.t[t.ty][t.tx]='.';sfx('bush');burst(t.tx*16+8,t.ty*16+8,'#4fae3c',10,'#7ad45a');const r=Math.random();if(r<0.2)addItem('r1',t.tx*16+8,t.ty*16+8);else if(r<0.3)addItem('heart',t.tx*16+8,t.ty*16+8);}
    else if(t.ch==='k'){lightCrystal(t.tx,t.ty);}
    else if(t.ch==='Ω'||t.ch==='Σ'){rHit(t.tx,t.ty,'sword');}
    else if(t.ch==='P'){S.map.t[t.ty][t.tx]='_';sfx('pot');burst(t.tx*16+8,t.ty*16+8,'#b0623a',10,'#d98a55');
      if(S.map.def.potBombs&&S.p.bombBag){S.p.bombs=Math.min(bombMax(),S.p.bombs+3);sfx('pickup');}else if(S.map.def.potArrows)addItem('arrows',t.tx*16+8,t.ty*16+8);else drop(t.tx*16+8,t.ty*16+8,0.75);}}}
function damageEnemy(e,d,src){const P=S.p;if(e.inv>0||e.dead||e.hp<=0)return;
  if(e.type==='hand'&&e.state!=='out')return;if(e.type==='irrlicht'&&src!=='arrow'&&src!=='bomb'&&src!=='fire')return; /* Edo 22.12. 22:05: Irrlichter auch mit dem Feuerstab */
  if(e.type==='golem'&&src!=='bomb'){sfx('block');if(src==='sword'){const dx=P.x+8-(e.x+8),dy=P.y+12-(e.y+8),l=Math.hypot(dx,dy)||1;P.kx=dx/l*120;P.ky=dy/l*120;P.kt=0.1;P.atk=0;}return;}
  if(e.type==='malgrim'){malgrimHit(e,src);return;}if(e.type==='gardist'&&src!=='bomb'&&src!=='fire'&&gardistBlocks(e)){sfx('block');if(src==='sword'){const dx=P.x+8-(e.x+8),dy=P.y+12-(e.y+8),l=Math.hypot(dx,dy)||1;P.kx=dx/l*120;P.ky=dy/l*120;P.kt=0.1;P.atk=0;}return;}
  if(e.type==='wirbel')return;if(e.type==='skorpion'&&src==='arrow'){sfx('block');return;}
  if(e.type==='seraphon'){if(e.state!=='stun'){if(e.state==='cast'&&src==='sword')sfx('block');return;}e.hp-=1;e.inv=0.35;S.hitstop=0.09;sfx('bosshit');S.shake=0.12;burst(e.x+16,e.y+16,'#c8a0ff',8);if(e.hp<=0)killEnemy(e);return;}
  if(e.type==='wurm'&&e.state==='dig')return;
  if(e.type==='maus'&&e.state==='hide'){if(src==='fire'){e.state='up';e.t=2.5;e.shot=true;}return;}
  if(e.type==='borvak'||e.type==='ignar'||e.type==='ysolde'){if(e.state!=='stun'){if(src==='bomb'||src==='fire'||src==='dash')return;sfx('block');burst(e.x+16,e.y+16,'#f4f4f4',6);if(src!=='arrow'){const dx=P.x+8-(e.x+16),dy=P.y+12-(e.y+16),l=Math.hypot(dx,dy)||1;P.kx=dx/l*140;P.ky=dy/l*140;P.kt=0.12;P.atk=0;}return;}e.hp-=1;e.inv=0.35;S.hitstop=0.09;sfx('bosshit');S.shake=0.12;burst(e.x+16,e.y+16,'#ff4040',8);if(e.hp<=0)killEnemy(e);return;}
  if(e.type==='nerida'){if(e.state!=='stun'){if(e.state==='up'&&src!=='arrow')sfx('block');return;}e.hp-=1;e.inv=0.3;S.hitstop=0.09;sfx('bosshit');S.shake=0.12;burst(e.x+8,e.y+8,'#7ab4e8',8);if(e.hp<=0)killEnemy(e);return;}
  if(e.type==='boss'){
    if(e.state!=='stun'){
      if(src==='arrow'&&e.state!=='charge'&&!(e.arrowCd>0)){e.arrowCd=8;e.state='stun';e.t=1.5;sfx('bossstun');burst(e.x+16,e.y+16,'#ffcd75',8);return;}
      sfx('block');burst(e.x+16,e.y+16,'#f4f4f4',6);const dx=P.x+8-(e.x+16),dy=P.y+12-(e.y+16),l=Math.hypot(dx,dy)||1;P.kx=dx/l*140;P.ky=dy/l*140;P.kt=0.12;P.atk=0;return;}
    if(src==='arrow'){sfx('block');burst(e.x+16,e.y+16,'#f4f4f4',4);return;}
    e.hp-=1;e.inv=0.35;S.hitstop=0.09;sfx('bosshit');S.shake=0.12;burst(e.x+16,e.y+16,'#ff4040',8);if(e.hp<=0)killEnemy(e);return;}
  e.hp-=d;e.inv=0.3;S.hitstop=0.05;sfx('hit');
  const dx=e.x+8-(P.x+8),dy=e.y+8-(P.y+12),l=Math.hypot(dx,dy)||1;e.kx=dx/l*170;e.ky=dy/l*170;e.kt=0.14;
  if(e.type==='bat'||e.type==='blob'||e.hp<=0)if(e.hp<=0)killEnemy(e);}
function killEnemy(e){e.dead=true;e.hp=0;S.hitstop=0.08;if(e.lastImg)S.fx.push({img:e.lastImg,x:e.x+e.hb.x+e.hb.w/2,y:e.y+e.hb.y+e.hb.h/2,t:0.2});S.flashes.push({x:e.x+e.hb.x+e.hb.w/2,y:e.y+e.hb.y+e.hb.h/2,t:0.25});const cx=e.x+e.hb.x+e.hb.w/2,cy=e.y+e.hb.y+e.hb.h/2;
  if(e.type==='boss'||e.type==='nerida'||e.type==='borvak'||e.type==='ignar'||e.type==='ysolde'||e.type==='seraphon'){sfx('bossdie');S.shake=0.8;for(let i=0;i<5;i++)burst(cx+(Math.random()-.5)*24,cy+(Math.random()-.5)*24,['#ffcd75','#ef7d57','#f4f4f4'][i%3],12);
    setMusic(null);S.flags['clear:'+S.map.key]=1;if(e.type==='boss')addItem('hc',120,72);else addItem('hc',Math.max(24,Math.min(232,cx)),cy<96?28:164);return;}
  if(e.type==='pilz')pilzDie(e);
  sfx('kill');burst(cx,cy,'#f4f4f4',10,'#94b0c2');drop(cx,cy,0.55);
  if(S.area==='dun'&&!S.ents.some(o=>!o.friendly&&!o.dead&&o.hp>0))roomClear();}
function roomClear(){const key=S.map.key,def=S.map.def;S.flags['clear:'+key]=1;
  if(def.chestAppear&&!S.flags['chest:dun:'+key]){const [x,y]=def.chestAppear;S.map.t[y][x]='C';sfx('appear');burst(x*16+8,y*16+8,'#ffcd75',16,'#f4f4f4');}}
function triggerEye(){const key=S.map.key;if(S.flags['gate:'+key])return;S.flags['gate:'+key]=1;
  for(let y=0;y<12;y++)for(let x=0;x<16;x++){const ch=S.map.t[y][x];if(ch==='Q'){S.map.t[y][x]='_';burst(x*16+8,y*16+8,'#c2c8d4',4);}if(ch==='E')S.map.t[y][x]='F';}
  sfx('secret');S.shake=0.25;}
function drop(x,y,chance){if(S.p.lucky)chance=Math.min(1,chance+0.2);if(Math.random()>chance)return;const r=Math.random();const P=S.p;if(r>=0.45&&r<0.85&&Math.random()<0.5){const n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++)addItem('r1',x,y);return;}
  if(P.bow&&P.arrows<8&&r<0.3)addItem('arrows',x,y);else if(P.hp<P.max&&r<0.45)addItem('heart',x,y);else if(r<0.85)addItem('r1',x,y);else addItem('r5',x,y);}
function addItem(type,x,y){const fix=(type==='hc'||type==='key');const a=Math.random()*Math.PI*2,sp=fix?0:20+Math.random()*50;S.items.push({type,x:x-5,y:y-5,t:0,life:fix?null:9,z:8,vz:-70-Math.random()*40,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp});}
function updateItems(dt){const P=S.p;const pb=pBox();
  const pcx=P.x+8,pcy=P.y+12;
  for(const it of S.items){it.t+=dt;
    if(it.vx||it.vy){const nx=it.x+it.vx*dt,ny=it.y+it.vy*dt;if(!solidFor(nx+5,it.y+5,false,false))it.x=nx;else it.vx*=-0.5;if(!solidFor(it.x+5,ny+5,false,false))it.y=ny;else it.vy*=-0.5;it.vx*=0.92;it.vy*=0.92;if(Math.abs(it.vx)<1)it.vx=0;if(Math.abs(it.vy)<1)it.vy=0;}
    if(it.t>0.45&&it.type!=='hc'&&it.type!=='key'){const dx=pcx-(it.x+5),dy=pcy-(it.y+5),d=Math.hypot(dx,dy);if(d<34&&d>0.5){const sp=(70+180*(1-d/34))*dt;it.x+=dx/d*sp;it.y+=dy/d*sp;}}if(it.z>0||it.vz<0){it.vz+=320*dt;it.z-=it.vz*dt;if(it.z<=0){it.z=0;it.vz=it.vz>60?-it.vz*0.35:0;}}
    if(it.life!==null){it.life-=dt;if(it.life<=0){it.dead=true;continue;}}
    if(it.t>0.15&&overlap(pb,{x:it.x,y:it.y,w:10,h:10})){it.dead=true;
      if(it.type==='r1'){P.rupees=Math.min(rupeeMax(),P.rupees+1);sfx('rupee');}
      else if(it.type==='r5'){P.rupees=Math.min(rupeeMax(),P.rupees+5);sfx('rupee');}
      else if(it.type==='heart'){P.hp=Math.min(P.max,P.hp+2);sfx('heart');}
      else if(it.type==='arrows'){P.arrows=Math.min(arrowMax(),P.arrows+5);sfx('pickup');}
      else if(it.type==='key'){P.keys++;sfx('key');}
      else if(it.type==='hc'){P.max+=2;P.hp=P.max;giveItem('hc',S.map.key==='52,1'?['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Seraphon ist besiegt. Das sechste Siegel leuchtet wieder.','Verlass die Sternwarte und kehr zu Aldric ins Dorf zurück.']:S.map.key==='42,1'?['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Ysolde ist besiegt. Das fünfte Siegel leuchtet wieder.','Verlass den Frostbau und kehr zu Aldric ins Dorf zurück.']:S.map.key==='32,1'?['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Ignar ist besiegt. Das vierte Siegel leuchtet wieder.','Verlass die Schmiede und kehr zu Aldric ins Dorf zurück.']:S.map.key==='22,1'?['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Borvak ist besiegt. Das dritte Siegel leuchtet wieder.','Verlass die Höhlen und kehr zu Aldric ins Dorf zurück.']:S.map.key==='10,1'?['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Nerida ist besiegt. Das zweite Siegel leuchtet wieder.','Verlass die Mühle und kehr zu Aldric ins Dorf zurück.']:['Ein HERZCONTAINER! Deine Lebensenergie steigt um ein Herz.','Der Panzerkäfer ist besiegt – die Ruine verstummt.','Verlass die Ruine und kehr zu Aldric ins Dorf zurück.']);}}}}
function updateShots(dt){const P=S.p;
  for(const s of S.shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;if(s.life<=0||s.x<-10||s.x>266||s.y<-10||s.y>202){s.dead=true;continue;}
    const t=tileAt(s.x,s.y);if(t&&SHOTBLOCK.has(t.ch)&&!(t.ch==='W'&&(s.orb||s.kind==='arrow'))){if(s.kind==='arrow'&&t.ch==='E')triggerEye();if(s.kind==='arrow'&&t.ch==='k')lightCrystal(t.tx,t.ty);if(s.kind==='arrow'&&(t.ch==='Ω'||t.ch==='Σ'))rHit(t.tx,t.ty,'arrow');s.dead=true;burst(s.x,s.y,'#c2c8d4',4);sfx(s.kind==='arrow'?'clank':'cut');continue;}
    if(s.kind==='arrow'){for(const e of S.ents){if(e.friendly||e.hp<=0)continue;const b=eBox(e,1);if(s.x>b.x&&s.x<b.x+b.w&&s.y>b.y&&s.y<b.y+b.h){damageEnemy(e,1,'arrow');s.dead=true;break;}}}
    else{const pb=pBox();pb.y-=4;pb.h+=4;if(P.inv<=0&&s.x>pb.x&&s.x<pb.x+pb.w&&s.y>pb.y&&s.y<pb.y+pb.h){const v=DV[P.dir],spd=Math.hypot(s.vx,s.vy)||1;if(P.shield&&P.atk<=0&&(v[0]*s.vx+v[1]*s.vy)/spd<-0.6){s.dead=true;sfx('shield');burst(s.x,s.y,'#ffcd75',6,'#f4f4f4');}else{if(s.web){P.frozen=1.3;sfx('web');}else hurtPlayer(1,s.x,s.y);s.dead=true;}}}}}
function burst(x,y,col,n,col2){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=30+Math.random()*80;S.parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:0.3+Math.random()*0.35,c:(col2&&i%2)?col2:col,s:Math.random()<0.5?1:2});}}
function updateParts(dt){for(const f of S.fx)f.t-=dt;S.fx=S.fx.filter(f=>f.t>0);for(const f of S.flashes)f.t-=dt;S.flashes=S.flashes.filter(f=>f.t>0);for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=0.9;p.vy*=0.9;p.life-=dt;}S.parts=S.parts.filter(p=>p.life>0);}
function dirTo(dx,dy){return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');}
function updateEnt(e,dt){if(e.friendly||e.dead)return;if(e.inv>0)e.inv-=dt;e.anim+=dt;if(e.recoil>0)e.recoil-=dt;if(e.type==='nerida'){neridaAI(e,dt);return;}
  if(e.spawnT>0){e.spawnT-=dt;return;}
  if(e.kt>0){e.kt-=dt;moveBox(e,e.hb,e.kx*dt,e.ky*dt,false);return;}
  const P=S.p;const dx=P.x+8-(e.x+e.hb.x+e.hb.w/2),dy=P.y+12-(e.y+e.hb.y+e.hb.h/2);const dist=Math.hypot(dx,dy)||1;
  switch(e.type){
  case 'mimik':mimikAI(e,dt,dx,dy,dist);break;
  case 'ritter':ritterAI(e,dt,dx,dy,dist);break;
  case 'schrat':schratAI(e,dt,dx,dy,dist);break;
  case 'hand':handAI(e,dt,dx,dy,dist);break;
  case 'irrlicht':irrAI(e,dt,dx,dy,dist);break;
  case 'laeufer':laeuferAI(e,dt,dx,dy,dist);break;
  case 'schatten':schattenAI(e,dt,dx,dy,dist);break;
  case 'borvak':borvakAI(e,dt,dx,dy,dist);break;
  case 'schnecke':schneckeAI(e,dt,dx,dy,dist);break;
  case 'funke':funkeAI(e,dt,dx,dy,dist);break;
  case 'golem':golemAI(e,dt,dx,dy,dist);break;
  case 'ignar':ignarAI(e,dt,dx,dy,dist);break;
  case 'spinne':spinneAI(e,dt,dx,dy,dist);break;
  case 'wolf':wolfAI(e,dt,dx,dy,dist);break;
  case 'maus':mausAI(e,dt,dx,dy,dist);break;
  case 'wurm':wurmAI(e,dt,dx,dy,dist);break;
  case 'ysolde':ysoldeAI(e,dt,dx,dy,dist);break;
  case 'skorpion':skorpionAI(e,dt,dx,dy,dist);break;
  case 'geist':geistAI(e,dt);break;
  case 'seraphon':seraphonAI(e,dt,dx,dy,dist);break;
  case 'gardist':gardistAI(e,dt,dx,dy,dist);break;
  case 'schemen':schemenAI(e,dt,dx,dy,dist);break;
  case 'malgrim':malgrimAI(e,dt,dx,dy,dist);break;
  case 'pilz':pilzAI(e,dt,dx,dy,dist);break;
  case 'blob':{
    if(e.state==='hop'){e.ht+=dt;const k=e.ht/0.38;moveBox(e,e.hb,e.vx*dt,e.vy*dt,false);e.z=Math.sin(Math.min(1,k)*Math.PI)*7;if(k>=1){e.state='land';e.t=0.14;e.z=0;}break;}
    if(e.state==='land'){e.t-=dt;if(e.t<=0){e.state='idle';e.t=0.25+Math.random()*0.8;}break;}
    if(e.state==='wind'){e.t-=dt;if(e.t<=0){e.state='hop';e.ht=0;}break;}
    e.t-=dt;if(e.t<=0){let a=Math.random()<0.55?Math.atan2(dy,dx):Math.random()*6.283;a+=(Math.random()-.5)*0.7;e.vx=Math.cos(a)*62;e.vy=Math.sin(a)*62;e.face=e.vx<0;e.state='wind';e.t=0.18;}
    break;}
  case 'spuck':{e.t-=dt;
    if(e.state==='aim'){if(e.t<=0){const v=DV[e.dir];S.shots.push({kind:'rock',x:e.x+8+v[0]*8,y:e.y+8+v[1]*8,vx:v[0]*115,vy:v[1]*115,life:3});sfx('spit');e.recoil=0.15;burst(e.x+8+v[0]*9,e.y+8+v[1]*9,'#c2c8d4',4);e.state='walk';e.t=0.8+Math.random()*1.5;e.dir=DIRS[Math.floor(Math.random()*4)];}break;}
    if(e.recoil>0)break;
    const v=DV[e.dir];if(moveBox(e,e.hb,v[0]*34*dt,v[1]*34*dt,false))e.dir=DIRS[Math.floor(Math.random()*4)];
    if(e.t<=0){e.state='aim';e.t=0.5;e.dir=dirTo(dx,dy);}break;}
  case 'bat':{e.t-=dt;if(e.state==='rest'){if(e.t<=0){e.state='fly';e.t=1.8+Math.random()*2;e.wake=0.25;}break;}
    if(e.wake>0){e.wake-=dt;break;}
    if(e.state==='dive'){if(moveBox(e,e.hb,e.vx*dt,e.vy*dt,false)||e.t<=0){e.state='fly';e.t=1+Math.random()*1.5;}break;}
    e.ct=(e.ct||0)-dt;if(e.ct<=0){e.ct=0.25+Math.random()*0.3;
      if(dist<95&&Math.random()<0.22){e.state='dive';e.t=0.45;e.vx=dx/dist*125;e.vy=dy/dist*125;sfx('screech');break;}
      let a=Math.random()*Math.PI*2;if(Math.random()<0.5)a=Math.atan2(dy,dx)+(Math.random()-.5)*0.9;e.vx=Math.cos(a)*64;e.vy=Math.sin(a)*64;}
    if(moveBox(e,e.hb,e.vx*dt,e.vy*dt,false)){e.vx*=-1;e.vy*=-1;}if(e.t<=0){e.state='rest';e.t=0.6+Math.random()*1.2;}break;}
  case 'skel':{if(e.jump>0){e.jump-=dt;moveBox(e,e.hb,e.vx*dt,e.vy*dt,false);break;}
    e.jcd=(e.jcd||0)-dt;e.lcd=(e.lcd||0)-dt;
    if(e.state==='wind'){e.t-=dt;e.facex=dx;if(e.t<=0){e.state='lunge';e.t=0.22;e.vx=dx/dist*155;e.vy=dy/dist*155;sfx('sword');}break;}
    if(e.state==='lunge'){e.t-=dt;moveBox(e,e.hb,e.vx*dt,e.vy*dt,false);if(e.t<=0){e.state='rec';e.t=0.45;}break;}
    if(e.state==='rec'){e.t-=dt;if(e.t<=0){e.state='walk';e.t=0;}break;}
    if(P.atk>0&&dist<36&&e.jcd<=0&&Math.random()<0.6){e.jump=0.3;e.jcd=1.4;e.vx=-dx/dist*120;e.vy=-dy/dist*120;e.facex=dx;break;}
    if(dist<30&&e.lcd<=0){e.state='wind';e.t=0.38;e.lcd=1.8;break;}
    e.t-=dt;if(e.t<=0){e.t=0.4+Math.random()*0.6;e.dir=Math.random()<0.7?dirTo(dx,dy):DIRS[Math.floor(Math.random()*4)];}
    const v=DV[e.dir];if(v[0])e.facex=v[0];if(moveBox(e,e.hb,v[0]*30*dt,v[1]*30*dt,false))e.t=0;break;}
  case 'boss':aiBoss(e,dt,dx,dy);break;}}
function aiBoss(e,dt,dx,dy){e.t-=dt;const dist=Math.hypot(dx,dy)||1;const rage=e.hp<=4?1.35:1;
  switch(e.state){
  case 'walk':e.dir=dirTo(dx,dy);moveBox(e,e.hb,dx/dist*24*rage*dt,dy/dist*24*rage*dt,false);
    if(e.t<=0){if(Math.random()<0.35){e.state='spit';e.t=0.9;e.shot=false;}else{e.state='wind';e.t=0.75/rage;e.windT=e.t;}}break;
  case 'spit':if(!e.shot&&e.t<0.45){e.shot=true;const a=Math.atan2(dy,dx);for(const o of [-0.35,0,0.35])S.shots.push({kind:'rock',big:true,x:e.x+16,y:e.y+16,vx:Math.cos(a+o)*105,vy:Math.sin(a+o)*105,life:3});sfx('volley');}
    if(e.t<=0){e.state='walk';e.t=1.2+Math.random();}break;
  case 'wind':if(e.t<=0){e.state='charge';sfx('charge');e.vx=dx/dist*155*rage;e.vy=dy/dist*155*rage;e.dir=dirTo(dx,dy);e.t=3;}break;
  case 'charge':{const bx=e.x,by=e.y;moveBox(e,e.hb,e.vx*dt,e.vy*dt,false);const mv=Math.hypot(e.x-bx,e.y-by);
    if(Math.random()<0.5)S.parts.push({x:e.x+16,y:e.y+28,vx:(Math.random()-.5)*30,vy:-10,life:0.3,c:'#57506e',s:2});
    if(mv<0.45*155*rage*dt||e.t<=0){e.state='stun';e.t=2.3;S.shake=0.35;sfx('crash');burst(e.x+16,e.y+16,'#94b0c2',12);}break;}
  case 'stun':if(e.t<=0){e.state='walk';e.t=1.3;}break;}}
