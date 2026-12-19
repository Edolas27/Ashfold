/* ---------------- Etappe 7a: drei Speicherplätze, B-Feld, Munition ---------------- */
let SAVE_SLOT=0;const SAVE_KEYS=['ashfold_save_v1','ashfold_save_v1_2','ashfold_save_v1_3'];const BOSS_KEYS=['1,0','10,1','22,1','32,1','42,1','52,1','61,0'];
function slotInfo(k){try{const d=JSON.parse(localStorage.getItem(SAVE_KEYS[k]));if(!d||!d.p)return null;let n=0;for(const b of BOSS_KEYS)if(d.flags&&d.flags['clear:'+b])n++;return {hearts:Math.round(d.p.max/2),seals:n,min:Math.floor((d.time||0)/60)};}catch(e){return null;}}
function hasSave(){return !!slotInfo(SAVE_SLOT);}
function saveGame(){try{const P=S.p,p={};for(const k of SAVE_F)p[k]=P[k];const loc=S.area==='over'?{area:'over',cx:S.cx,cy:S.cy,x:Math.round(P.x),y:Math.round(P.y)}:S.entry;localStorage.setItem(SAVE_KEYS[SAVE_SLOT],JSON.stringify({v:1,p,flags:S.flags,visited:S.visited,loc,time:S.time}));}catch(e){}}
function loadSave(){let d=null;try{d=JSON.parse(localStorage.getItem(SAVE_KEYS[SAVE_SLOT]));}catch(e){}if(!d||!d.p||!d.loc){startGame();return;}
  newGame();Object.assign(S.p,d.p);S.p.hp=Math.max(S.p.hp,Math.min(S.p.max,6));S.flags=d.flags||{};S.visited=d.visited||{};S.time=d.time||0;const l=d.loc;S.area=l.area;S.cx=l.cx;S.cy=l.cy;S.entry={...l};loadScreen();S.p.x=l.x;S.p.y=l.y;SAVE_SIG='';G.mode='play';}
function titleUpdate(){const T=TITLE;if(T.sel==null)T.sel=0;if(pressed.up){T.sel=(T.sel+2)%3;T.del=0;sfx('blip');}if(pressed.down||pressed.b){T.sel=(T.sel+1)%3;T.del=0;sfx('blip');}
  if(pressed.c&&slotInfo(T.sel)){if(T.del){try{localStorage.removeItem(SAVE_KEYS[T.sel]);}catch(e){}T.del=0;sfx('cut');}else{T.del=1;sfx('empty');}}
  if(pressed.a||pressed.start){SAVE_SLOT=T.sel;T.del=0;SAVE_SIG='';if(slotInfo(SAVE_SLOT))loadSave();else startGame();}}
function titleMenuDraw(){const t=animT,T=TITLE,sel=T.sel||0;const pa=0.55+0.45*Math.sin(t*3);const py=H-(LAYOUT==='wide'?58:66);
  for(let k=0;k<3;k++){const s=slotInfo(k),on=k===sel,yy=py+k*12;const msg='Stand '+(k+1)+':  '+(s?s.hearts+' Herzen, '+s.seals+' von 7 Siegeln, '+s.min+' Min.':'leer – neues Spiel');
    text(msg,128,yy,{size:6,align:'center',c:on?`rgba(255,240,210,${0.75+0.25*pa})`:'rgba(210,170,180,.5)'});if(on){const half=tw(msg,6)/2+6;g.save();g.globalAlpha=pa;g.drawImage(SPR.sword,128-half-10,yy-1,8,8);g.save();g.translate(128+half+10,yy-1);g.scale(-1,1);g.drawImage(SPR.sword,0,0,8,8);g.restore();g.restore();}}
  const hint=T.del?(isTouch?'Nochmals ⇄: Stand wirklich löschen':'Nochmals Q: Stand wirklich löschen'):(isTouch?'A: wählen · B: nächster · ⇄: löschen':'Pfeiltasten: wählen · Enter: starten · Q: löschen');text(hint,128,py+38,{size:4.5,align:'center',c:T.del?'rgba(255,120,110,.9)':'rgba(210,170,180,.55)'});}
function bIcon(P){const s=P.bsel;if(s==='bomb'&&P.bombBag)return ITEMSPR.bombs;if(s==='fire'&&P.fire)return ITEMSPR.fire;if(s==='boots'&&P.pegasus)return ITEMSPR.pegasus;if(s==='shield'&&P.mirror)return ITEMSPR.mirror;return P.bow?SPR.bow:P.hook?ITEMSPR.hook:null;}
