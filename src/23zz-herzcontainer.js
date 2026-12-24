/* ---------------- Edo 24.12. 16:18: «wenn man den Boss besiegt und im selben Moment stirbt, despawnt das Herzteil» ----------------
   Der Herzcontainer eines Fürsten lag nur als loser Gegenstand im Raum. Starb Kael im selben Augenblick, wurde der Raum neu geladen:
   der Fürst blieb besiegt, das Herz war weg. Jetzt merkt sich der Spielstand ein liegengebliebenes Herz (hcOffen:<Raum>) und legt es
   beim nächsten Betreten des Raums wieder hin, bis es aufgehoben ist.
   Dazu eine einmalige Nachlieferung für Spielstände, denen genau so ein Herz schon fehlt (hcSoll vergleicht mit dem, was erspielt wurde). */
{const _ai=addItem;addItem=function(type,x,y){if(type==='hc'&&S.map&&S.area==='dun')S.flags['hcOffen:'+S.map.key]=[Math.round(x),Math.round(y)];return _ai(type,x,y);};
 const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);try{const o=S.area==='dun'&&S.map&&S.flags['hcOffen:'+S.map.key];if(o&&!S.items.some(i=>i.type==='hc'))S.items.push({type:'hc',x:o[0]-5,y:o[1]-5,t:0,life:null,z:0,vz:0,vx:0,vy:0});}catch(e){}return r;};}
/* Was Kael an Herzen haben müsste: 3 am Anfang, je 1 für jeden besiegten Fürsten mit Herzcontainer, je 1 für vier Herzteile, die Schatten, das Schmiede-Herz, die Truhe im Tal */
function hcSoll(){const F=S.flags,P=S.p;let n=6;for(const k in DUN){const d=DUN[k];if(d&&d.boss&&k!=='61,0'&&F['clear:'+k])n+=2;}
  n+=2*Math.floor((P.hpieces||0)/4);if(F.shadesDone)n+=2;if(P.up&&P.up.herz)n+=2;if(F['chest:over:0,0'])n+=2;return n;}
{const _up=update;update=function(dt){const r=_up.apply(this,arguments);try{const F=S.flags,P=S.p;
  /* aufgehoben? Das Herz war eben noch da, ist jetzt weg und Kael hat ein Herz mehr -> Merker löschen. (Raum neu geladen oder gestorben zählt nicht.) */
  {const m=S.map,k=m&&S.area==='dun'?'hcOffen:'+m.key:null;if(k&&F[k]){const da=S.items.some(i=>i.type==='hc');if(m._hcDa&&!da&&P.max>m._hcMax)delete F[k];m._hcDa=da;m._hcMax=P.max;}}
  if(G.mode==='play'&&!F.hcNach&&!S.cut&&!S.dialog&&!S.hold&&!S.fade&&!S.trans&&P&&P.hp>0&&!S.dying){
   const offen=Object.keys(F).some(k=>k.indexOf('hcOffen:')===0)||S.items.some(i=>i.type==='hc');
   if(!offen){F.hcNach=1;const fehlt=hcSoll()-P.max;if(fehlt>=2&&fehlt<=4&&!F.ngp&&!P.ngp){P.max+=fehlt;P.hp=P.max;giveItem('hc',['Dir fehlte noch '+(fehlt>2?'mehr als ein Herzcontainer':'ein Herzcontainer')+' von einem besiegten Fürsten. Hier ist er.','Deine Lebensenergie steigt um '+(fehlt/2===1?'ein Herz':(fehlt/2)+' Herzen')+'.']);}}}}catch(e){}return r;};}
