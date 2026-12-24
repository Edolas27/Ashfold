/* ---------------- Edo 24.12. 16:42/16:47: Zielen am Handy und Tablet, Wahl «2. aufs Bild tippen» ----------------
   Ist Bogen, Enterhaken oder Feuerstab gewählt, schiesst ein Tipp aufs Spielbild genau dorthin (wie ein Rechtsklick mit der Maus).
   Der B-Knopf bleibt wie bisher (Schuss in Blickrichtung). In Menüs, Laden, Gesprächen und Szenen ändert sich nichts. Maus und Controller sind nicht betroffen. */
{let tipp=null;
 const zielbar=()=>{try{if(G.mode!=='play'||S.cut||S.dialog||S.area==='shop'||S.menu||S.forge||S.warp||S.hold||S.fade||S.trans)return false;const P=S.p,b=P.bsel;return (!b||b==='bow')?!!P.bow:b==='hook'?!!P.hook:b==='fire'?!!P.fire:false;}catch(e){return false;}};
 view.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!isTouch||!zielbar())return;mouseGame(e);const x=MOUSE.x,y=MOUSE.y;if(x<0||x>256||y<0||y>PH)return;
  MOUSE.aim={x,y};pressed.b=true;tipp={x,y,t:animT};});
 /* kurze, dezente Marke an der getippten Stelle (gleiches Kreuz wie beim Controller) */
 const _dr=drawR2;drawR2=function(){_dr();if(!tipp)return;const a=1-(animT-tipp.t)/0.45;if(a<=0||G.mode!=='play'){tipp=null;return;}const x=Math.round(tipp.x),y=Math.round(tipp.y+HUDH);g.save();
  g.globalAlpha=0.42*a;g.fillStyle='#1a1c2c';g.fillRect(x-3.5,y-1,7,2);g.fillRect(x-1,y-3.5,2,7);g.globalAlpha=0.8*a;g.fillStyle='#fff6d0';g.fillRect(x-3,y-0.5,2,1);g.fillRect(x+1,y-0.5,2,1);g.fillRect(x-0.5,y-3,1,2);g.fillRect(x-0.5,y+1,1,2);g.restore();};}
/* Beim Fund von Bogen, Haken und Feuerstab steht dabei, wie man zielt (Handy und Controller) */
{const _gi=giveItem;giveItem=function(item,txt,onDone){if((item==='bow'||item==='hook'||item==='fire')&&(isTouch||PADAN)){const z=PADAN?'Zielen: Der rechte Stick gibt die Richtung, RT schiesst.':'Zielen: Tipp aufs Bild, und Kael schiesst genau dorthin. B schiesst in Blickrichtung.';txt=(Array.isArray(txt)?txt:[txt]).concat([z]);}return _gi(item,txt,onDone);};}
