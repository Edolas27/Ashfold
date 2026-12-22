/* ---------------- Edo 22.12. 09:54: Raumhilfe ----------------
   Wer in einem Dungeon-Raum länger als 75 Sekunden festhängt, bekommt oben rechts ein kleines «Tipp: H» (auf dem Handy antippen).
   Der Tipp sagt nur, worum es in diesem Raum geht, nicht die Lösung. Pro Raumbesuch einmal; wer ihn nicht will, drückt einfach nicht. */
function raumTipp(m){if(!m||S.area!=='dun'||!m.def||m.def.haus||m.def.boss||S.cx>=70)return null;const d=m.def,F=S.flags,P=S.p,t=m.t,hat=c=>t.some(r=>r.indexOf(c)>=0),fertig=F['lit:'+m.key];
  if(d.lasten&&!fertig)return ['In den Eisblöcken stecken Steine. Die goldenen Punkte darunter zählen sie.','Feuer schmilzt das Eis. Fang beim Block mit einem Stein an und arbeite dich zum schwersten vor.'];
  if(d.dark&&!pageLicht())return ['Hier ist es stockdunkel. Mit einer Laterne oder dem Feuerstab siehst du mehr.'];
  if(hat('u')&&hat('o'))return ['Die Steine in diesem Raum lassen sich schieben, aber nicht ziehen.','Jeder gehört auf eine goldene Platte. Überleg zuerst, welcher Stein welchen Weg braucht.','Hast du einen Stein in eine Ecke geschoben? Verlass den Raum und komm wieder: Dann liegt alles wieder wie am Anfang.'];
  if(S.ents.some(e=>!e.friendly&&!e.dead&&e.hp>0)&&(d.chestAppear||Object.keys(d.doors||{}).length))return ['Solange hier noch Gegner stehen, bleibt etwas verschlossen. Manche sind nur mit einem bestimmten Gegenstand zu treffen.'];
  if(hat('Ω'))return ['Der Kristallschalter hebt und senkt die roten und blauen Sperren, überall zugleich.','Ein Pfeil oder eine Flamme trifft ihn auch aus der Ferne.'];
  if(hat('Ѿ')||hat('i'))return ['Eis versperrt den Weg. Feuer schmilzt es.'];
  if(hat('x'))return ['Manche Wände und Felsen haben Risse. Eine Bombe öffnet sie.'];
  if(hat('Y'))return ['Siehst du die Pfosten? Der Enterhaken zieht dich hinüber.'];
  if(d.sign&&!fertig)return ['In diesem Raum hängt ein Schild. Es beschreibt, was hier zu tun ist. Lies es noch einmal genau.'];
  return null;}
{const WARTE=75;
 function zeigTipp(){const m=S.map,tp=m&&m._hilfe&&m._hilfe.bereit&&raumTipp(m);if(!tp||S.dialog||S.cut||G.mode!=='play')return false;m._hilfe.bereit=0;m._hilfe.gezeigt=1;showMsg(tp);return true;}
 addEventListener('keydown',e=>{if(e.code==='KeyH'&&typeof G!=='undefined'&&G.mode==='play')zeigTipp();});
 addEventListener('pointerdown',e=>{if(typeof G==='undefined'||G.mode!=='play'||!S.map||!S.map._hilfe||!S.map._hilfe.bereit)return;const dpr=Math.min(window.devicePixelRatio||1,2),x=(e.clientX*dpr-VX)/VS-PX0,y=(e.clientY*dpr-VY)/VS-HUDH;if(x>206&&x<258&&y>-2&&y<16){if(zeigTipp()){e.stopPropagation();}}},true);
 const _u=updateR2;updateR2=function(dt){_u(dt);const m=S.map;if(!m||S.area!=='dun'||S.dialog||S.cut)return;const h=m._hilfe||(m._hilfe={t:0,bereit:0,gezeigt:0});if(h.gezeigt||h.bereit)return;h.t+=dt;if(h.t>WARTE){if(raumTipp(m)){h.bereit=1;sfx('cursor');}else h.t=WARTE-20;}};
 const _d=drawR2;drawR2=function(){_d();const m=S.map;if(!m||!m._hilfe||!m._hilfe.bereit||G.mode!=='play'||S.dialog||S.cut)return;const p=0.6+0.4*Math.sin(animT*4),X=250,Y=HUDH+4;g.fillStyle='rgba(12,9,20,.82)';g.fillRect(X-40,Y-2,42,11);g.fillStyle='rgba(184,134,44,'+p.toFixed(2)+')';g.fillRect(X-40,Y-2,42,0.5);g.fillRect(X-40,Y+8.5,42,0.5);text(isTouch?'Tipp?':'Tipp: H',X-19,Y+0.5,{size:5,align:'center',c:'#ffcd75'});};}
