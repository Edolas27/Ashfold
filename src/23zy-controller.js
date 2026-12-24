/* ---------------- Edo 24.12. 15:50 / 15:58: Controller-Unterstützung, «komplett zu 100 % mit Controller spielbar» ----------------
   Ein angeschlossener Controller (Xbox, PlayStation, Switch Pro u. ä., «Standard»-Belegung des Browsers) wird jede Bildfolge abgefragt
   und in dieselben Tasten übersetzt, die das Spiel schon kennt. Damit geht alles, was mit der Tastatur geht: Spiel, Menüs, Laden, Titel.
     Stick links / Steuerkreuz -> Pfeile          A (unten) -> J  Schwert, ansprechen, bestätigen (auf dem Titelbild auch Enter)
     B, X und RT -> K  Gegenstand (RT ist der Schuss beim Zielen; Druck auf den Stick war Edo 16:20 «doch nicht gut»)
                     Y, LB, RB -> Q  Gegenstand wechseln
     Start -> Enter  Pause                        Back -> H  Tipp · im Pausemenü N  Notizbuch · auf dem Titelbild «Spielstände sichern»
     X im Pausemenü -> E  Einstellungen           Stick rechts -> freies Zielen für Bogen, Enterhaken und Feuerstab (wie der Mauszeiger)
   Fenster über dem Spiel (Einstellungen, Spielstände sichern): Stick/Kreuz wählt, links/rechts stellt Regler, A drückt, B oder Start schliesst.
   Hinweistexte: hw(handy,tastatur) nennt Controller-Knöpfe, solange zuletzt der Controller benutzt wurde (PADAN).
   Tastatur, Maus und Handy bleiben unverändert. */
var PADAN=false;
const PADTXT_K={'E: ':'X: ','N: ':'Back: ','Enter: weiter':'Start: weiter','Tipp: H':'Tipp: Back','N: schliessen':'Back: schliessen','   Pfeile: blättern':'   Steuerkreuz: blättern',
  'Nochmals Q: Stand wirklich löschen':'Nochmals Y: Stand wirklich löschen','Maus oder Pfeiltasten: wählen · Klick oder Enter: starten · Q: löschen':'Stick: wählen · A: starten · Y: löschen · Back: sichern',
  'Maus: zeigen und klicken  ·  W/S und J gehen auch':'Stick: wählen  ·  A: bestätigen','Maus oder J halten: hoch · Loslassen: sinken':'A halten: hoch · Loslassen: sinken',
  'Bewegen: WASD oder Pfeile · Sprechen und Schwert: Linksklick oder J · Gegenstand: Rechtsklick oder K':'Bewegen: Stick · Sprechen und Schwert: A · Gegenstand: B · Zielen: Stick rechts, RT schiesst','Q':'Y'};
/* Edo 24.12. 16:47: die Beschriftung über den zwei Gegenstandsfeldern passt zum Eingabegerät: Controller (auch am Handy/Tablet) A und RT, Finger A und B, Maus L-Klick und R-Klick */
function slotLab(l){return PADAN?(l==='A'?'A':'RT'):isTouch?l:(l==='A'?'L-Klick':'R-Klick');}
function hw(handy,tast){if(!PADAN)return isTouch?handy:tast;if(tast in PADTXT_K)return PADTXT_K[tast];return handy.replace(/^Tippen:/,'A:');}
{const PADC={0:'KeyJ',1:'KeyK',2:'KeyK',7:'KeyK',3:'KeyQ',4:'KeyQ',5:'KeyQ',9:'Enter',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'};
 let alt={},hin=null,hinT=0,gemeldet=false,ziel=null,zielM=0,fensterAlt=null,ruhe=null;
 const taste=(code,runter)=>{try{dispatchEvent(new KeyboardEvent(runter?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}));}catch(e){}};
 function melde(txt){if(!hin){hin=document.createElement('div');hin.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:90;background:rgba(18,14,28,.92);color:#ffe9c0;border:1px solid #b8862c;border-radius:6px;padding:8px 14px;font:14px/1.3 system-ui,sans-serif;pointer-events:none;transition:opacity .4s;opacity:0';document.body.appendChild(hin);}
  hin.textContent=txt;hin.style.opacity='1';clearTimeout(hinT);hinT=setTimeout(()=>{hin.style.opacity='0';},4200);}
 function pad(){let gs=[];try{gs=navigator.getGamepads?navigator.getGamepads():[];}catch(e){}for(const g of gs)if(g&&g.connected&&g.buttons&&g.buttons.length>=4)return g;return null;}
 /* echte Tastatur, Maus oder Finger: Hinweise wieder für diese Eingabe */
 addEventListener('keydown',e=>{if(e.isTrusted)PADAN=false;},true);addEventListener('pointerdown',e=>{if(e.isTrusted)PADAN=false;},true);addEventListener('pointermove',e=>{if(e.isTrusted&&e.pointerType==='mouse'&&(Math.abs(e.movementX)+Math.abs(e.movementY))>2)PADAN=false;},true);
 const css=document.createElement('style');css.textContent='#einst .padf,#sichern .padf{outline:3px solid #fff6d0;outline-offset:2px;box-shadow:0 0 0 6px rgba(255,205,117,.35)}';document.head.appendChild(css);
 /* ---- Fenster über dem Spiel mit dem Controller bedienen ---- */
 function fenster(){for(const id of ['einst','sichern']){const b=document.getElementById(id);if(b&&getComputedStyle(b).display!=='none')return b;}return null;}
 function felder(b){return [...b.querySelectorAll('button,input,select,textarea,label.b')].filter(e=>e.offsetParent!==null&&!e.disabled&&e.type!=='file');}
 let fIdx=0;
 function zeigFeld(b){const L=felder(b);b.querySelectorAll('.padf').forEach(e=>e.classList.remove('padf'));if(!L.length)return null;fIdx=Math.max(0,Math.min(L.length-1,fIdx));const e=L[fIdx];e.classList.add('padf');try{e.scrollIntoView({block:'nearest'});}catch(_){}return e;}
 function fensterTaste(b,c){const L=felder(b);let e=zeigFeld(b);if(!e)return;
  const regler=e.tagName==='INPUT'&&e.type==='range';
  if(c==='ArrowDown'||(c==='ArrowRight'&&!regler)){fIdx=(fIdx+1)%L.length;zeigFeld(b);}
  else if(c==='ArrowUp'||(c==='ArrowLeft'&&!regler)){fIdx=(fIdx+L.length-1)%L.length;zeigFeld(b);}
  else if(regler&&(c==='ArrowLeft'||c==='ArrowRight')){const st=+(e.step||1),mn=+(e.min||0),mx=+(e.max||100);e.value=Math.max(mn,Math.min(mx,+e.value+(c==='ArrowRight'?st:-st)));e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}
  else if(c==='KeyJ'){if(!regler)e.click();}
  else if(c==='KeyK'||c==='Enter'){const zu=b.querySelector('#eiZu,#siZu');if(zu)zu.click();}}
 /* ---- Abfrage ---- */
 function lies(){requestAnimationFrame(lies);const p=pad(),jetzt={};let rx=0,ry=0;
  if(p&&!document.hidden){const titel=typeof G!=='undefined'&&G.mode==='title',pause=typeof G!=='undefined'&&G.mode==='pause';
   for(const b in PADC){const B=p.buttons[b];if(B&&(B.pressed||B.value>0.5)){let c=PADC[b];if(+b===0&&titel)jetzt.Enter=1;if(+b===2&&pause)c='KeyE';jetzt[c]=1;}}
   const B8=p.buttons[8];if(B8&&B8.pressed)jetzt[titel?'PadSichern':pause?'KeyN':'KeyH']=1;
   const x=p.axes[0]||0,y=p.axes[1]||0,s=c=>alt[c]?0.3:0.5;   /* Stick: ein ab 0.5, aus erst unter 0.3, damit er nicht flattert */
   if(x<-s('ArrowLeft'))jetzt.ArrowLeft=1;if(x>s('ArrowRight'))jetzt.ArrowRight=1;if(y<-s('ArrowUp'))jetzt.ArrowUp=1;if(y>s('ArrowDown'))jetzt.ArrowDown=1;
   /* rechter Stick: bei Standard-Belegung Achsen 2/3. Sonst (manche Controller melden Schultertasten als Achsen): die ersten zwei Achsen nach 0/1, die in Ruhe nahe 0 stehen */
   if(p.mapping==='standard'||p.axes.length<=4){rx=p.axes[2]||0;ry=p.axes[3]||0;}
   else{if(!ruhe||ruhe.length!==p.axes.length)ruhe=p.axes.slice();const fr=[];for(let i=2;i<p.axes.length;i++)if(Math.abs(ruhe[i])<0.5)fr.push(i);rx=p.axes[fr[0]]||0;ry=p.axes[fr[1]]||0;}}
  const m=Math.hypot(rx,ry);ziel=m>0.45?[rx/m,ry/m]:null;zielM=m;
  const f=fenster();if(f!==fensterAlt){fensterAlt=f;if(f){fIdx=0;if(PADAN)zeigFeld(f);}}
  for(const c in jetzt)if(!alt[c]){PADAN=true;if(!gemeldet){gemeldet=true;document.body.classList.add('pad');melde('Controller erkannt. Belegung: Pause, X, Reiter «Steuerung».');}
   if(f){fensterTaste(f,c);continue;}
   if(c==='PadSichern'){const b=document.getElementById('sichernBtn');if(b&&getComputedStyle(b).display!=='none')b.click();continue;}
   if(c==='KeyK'&&ziel&&typeof MOUSE!=='undefined'&&typeof S!=='undefined'&&S.p&&G.mode==='play'&&!S.cut&&!S.dialog&&S.area!=='shop')MOUSE.aim={x:S.p.x+8+ziel[0]*80,y:S.p.y+10+ziel[1]*80};
   taste(c,true);}
  for(const c in alt)if(!jetzt[c]&&c!=='PadSichern')taste(c,false);
  alt=jetzt;}
 /* Zielmarke, solange der rechte Stick gehalten wird. Edo 24.12. 16:30: «man kann zielen und schiessen, aber man sieht nicht wohin» –
    die Marke hing an der Gegenstandswahl und fehlte beim Bogen (der ist gewählt, wenn nichts anderes gewählt ist). Jetzt immer sichtbar, grösser,
    mit Punktlinie von Kael aus; je weiter der Stick, desto weiter draussen. */
 const _dr=drawR2;drawR2=function(){_dr();if(!ziel||!PADAN||G.mode!=='play'||S.cut||S.dialog||S.area==='shop')return;const P=S.p;if(!P)return;
  const d=26+30*Math.min(1,(zielM-0.45)/0.5),cx=P.x+8,cy=P.y+10+HUDH,x=Math.round(cx+ziel[0]*d),y=Math.round(cy+ziel[1]*d);g.save();
  /* Edo 16:39: «etwas dezenter … nicht zu sehr im Fokus, sondern eine Hilfe»: kleines, halb durchsichtiges Kreuz, feine Punkte, kein Pulsieren */
  g.fillStyle='#fff6d0';for(let k=2;k*7<d-5;k++){g.globalAlpha=0.4;g.fillRect(Math.round(cx+ziel[0]*k*7)-0.5,Math.round(cy+ziel[1]*k*7)-0.5,1,1);}
  g.globalAlpha=0.42;g.fillStyle='#1a1c2c';g.fillRect(x-3.5,y-1,7,2);g.fillRect(x-1,y-3.5,2,7);
  g.globalAlpha=0.8;g.fillStyle='#fff6d0';g.fillRect(x-3,y-0.5,2,1);g.fillRect(x+1,y-0.5,2,1);g.fillRect(x-0.5,y-3,1,2);g.fillRect(x-0.5,y+1,1,2);g.restore();};
 addEventListener('gamepadconnected',e=>{melde('Controller verbunden: '+String(e.gamepad&&e.gamepad.id||'').replace(/\s*\(.*$/,'').slice(0,40));});
 addEventListener('gamepaddisconnected',()=>{melde('Controller getrennt.');PADAN=false;});
 requestAnimationFrame(lies);}
