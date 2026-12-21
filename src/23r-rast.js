/* ---------------- Edo 20.12. 15:15: Besiegte bleiben besiegt, bis du rastest ----------------
   Jeder einzelne besiegte Gegner bleibt weg (draussen und im Dungeon, auch in halb geräumten Feldern).
   Zurück kommen sie erst, wenn Kael an einer Feenquelle heilt oder stirbt. Bosse und geräumte Dungeonräume bleiben wie bisher.
   Merker: S.flags['tot:<gebiet>:<feld>:<nr>'] (wird mitgespeichert). */
function rastKey(){return 'tot:'+S.area+':'+S.cx+','+S.cy+':';}
function rastNeu(){for(const k of Object.keys(S.flags))if(k.startsWith('tot:'))delete S.flags[k];}
{const _sp=spawn;let nr=-1,liste=null;
 spawn=function(type,tx,ty){if(liste){nr++;while(nr<liste.length&&(liste[nr][0]!==type||liste[nr][1]!==tx||liste[nr][2]!==ty))nr++;if(nr<liste.length&&S.flags[rastKey()+nr])return;const n0=S.ents.length;const r=_sp(type,tx,ty);if(nr<liste.length&&S.ents.length>n0)S.ents[S.ents.length-1]._si=nr;return r;}return _sp(type,tx,ty);};
 const _ls=loadScreen;loadScreen=function(){const d=(S.area==='over'?OVER:S.area==='dun'?DUN:null),def=d&&d[S.cx+','+S.cy];liste=def&&def.ents?def.ents:null;nr=-1;try{return _ls();}finally{liste=null;}};
 const _ke=killEnemy;killEnemy=function(e){if(e&&e._si!=null&&!e.friendly)S.flags[rastKey()+e._si]=1;return _ke(e);};
 const _ql=quelleLohn;quelleLohn=function(){rastNeu();return _ql();};
 const _cg=continueGame;continueGame=function(){rastNeu();return _cg();};}
/* ---------------- Edo 20.12. 15:28: Erinnerungsbilder (Sepia) bleiben stehen, bis der Spieler selbst weiterdrückt ----------------
   Die Szene hält an, sobald Bild und alle drei Zeilen da sind. Ein Druck vorher blendet nur den Rest des Textes sofort ein, statt die Szene zu überspringen. */
{const _cu=cutUpdate;cutUpdate=function(dt){const c=S.cut;if(c&&c.id==='siegel'&&!c.weiter){const p=pressed.a||pressed.start;
   if(c.t<5.0){if(p&&c.t>0.6){pressed.a=false;pressed.start=false;dt=Math.max(dt,4.95-c.t);}}
   else{pressed.a=false;pressed.start=false;if(p){c.weiter=1;sfx('menu');}else{c.t=5.0;return;}}}
  return _cu(dt);};
 const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(c&&c.id==='siegel'&&!c.weiter&&c.t>=4.9&&Math.floor(animT*2)%2===0)text(isTouch?'Tippen: weiter':'Klick oder J: weiter',128,HUDH+PH-13,{size:5,align:'center',c:'rgba(255,246,224,.9)'});};}
/* ---------------- Edo 20.12. 15:50: Softlock beim Schlackekoloss (Golems sind nur mit Bomben verwundbar, Raum ist verriegelt, Bomben alle) ----------------
   Notvorrat: Steht ein Golem im Feld und Kael hat keine einzige Bombe mehr (auch keine gelegte), rollt nach kurzer Zeit ein Bombensack mit 3 Bomben in den Raum.
   Gilt überall, wo Golems vorkommen (Schmiede, Schlackeberge, Wellenkampf). */
{const _ub=updateBombs;updateBombs=function(dt){_ub(dt);const P=S.p,m=S.map;if(!m||!P||!P.bombBag||G.mode!=='play'||S.cut||S.dialog)return;
  const golem=S.ents.some(e=>e.type==='golem'&&!e.dead&&e.hp>0);if(!golem||P.bombs>0||(S.bombs&&S.bombs.length)){m._bnot=0;return;}
  m._bnot=(m._bnot||0)+dt;if(m._bnot<2.2)return;m._bnot=0;P.bombs=Math.min(bombMax(),3);sfx('pickup');burst(P.x+8,P.y+4,'#3a3640',10,'#ffcd75');
  if(!S.flags.bnot){S.flags.bnot=1;showMsg(['Aus einer Mauerritze rollt ein vergessener Bombensack vor deine Füsse. Drei Bomben! Solange ein Schlackewesen vor dir steht, gehen sie dir nie ganz aus.']);}};}
