/* ---------------- Edo 24.12. 15:50: Controller-Unterstützung ----------------
   Ein angeschlossener Controller (Xbox, PlayStation, Switch Pro u. ä., «Standard»-Belegung des Browsers) wird jede Bildfolge abgefragt
   und in dieselben Tasten übersetzt, die das Spiel schon kennt. Damit geht alles, was mit der Tastatur geht: Spiel, Menüs, Laden, Titel.
     Stick links / Steuerkreuz -> Pfeile        A (unten)  -> J  Schwert, ansprechen, bestätigen
     B (rechts) und X (links)  -> K  Gegenstand  Y (oben), LB, RB -> Q  Gegenstand wechseln
     Start/Menü -> Enter  Pause                  Back/Ansicht -> H  Tipp (im Pausemenü: N  Notizbuch)
   Tastatur, Maus und Handy bleiben unverändert. */
{const PADC={0:'KeyJ',1:'KeyK',2:'KeyK',3:'KeyQ',4:'KeyQ',5:'KeyQ',9:'Enter',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'};
 let alt={},aktiv=false,hin=null,hinT=0;
 const taste=(code,runter)=>{try{dispatchEvent(new KeyboardEvent(runter?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}));}catch(e){}};
 function melde(txt){if(!hin){hin=document.createElement('div');hin.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:60;background:rgba(18,14,28,.92);color:#ffe9c0;border:1px solid #b8862c;border-radius:6px;padding:8px 14px;font:14px/1.3 system-ui,sans-serif;pointer-events:none;transition:opacity .4s;opacity:0';document.body.appendChild(hin);}
  hin.textContent=txt;hin.style.opacity='1';clearTimeout(hinT);hinT=setTimeout(()=>{hin.style.opacity='0';},4200);}
 function pad(){let gs=[];try{gs=navigator.getGamepads?navigator.getGamepads():[];}catch(e){}for(const g of gs)if(g&&g.connected&&g.buttons&&g.buttons.length>=4)return g;return null;}
 function lies(){requestAnimationFrame(lies);const p=pad(),jetzt={};
  if(p&&!document.hidden){for(const b in PADC){const B=p.buttons[b];if(B&&(B.pressed||B.value>0.5))jetzt[PADC[b]]=1;}
   const B8=p.buttons[8];if(B8&&B8.pressed)jetzt[(typeof G!=='undefined'&&G.mode==='pause')?'KeyN':'KeyH']=1;
   const x=p.axes[0]||0,y=p.axes[1]||0,s=c=>alt[c]?0.3:0.5;   /* Stick: ein ab 0.5, aus erst unter 0.3, damit er nicht flattert */
   if(x<-s('ArrowLeft'))jetzt.ArrowLeft=1;if(x>s('ArrowRight'))jetzt.ArrowRight=1;if(y<-s('ArrowUp'))jetzt.ArrowUp=1;if(y>s('ArrowDown'))jetzt.ArrowDown=1;}
  for(const c in jetzt)if(!alt[c]){if(!aktiv){aktiv=true;document.body.classList.add('pad');melde('Controller erkannt. Belegung: Pause, E, Reiter «Steuerung».');}taste(c,true);}
  for(const c in alt)if(!jetzt[c])taste(c,false);
  alt=jetzt;}
 addEventListener('gamepadconnected',e=>{melde('Controller verbunden: '+String(e.gamepad&&e.gamepad.id||'').replace(/\s*\(.*$/,'').slice(0,40));});
 addEventListener('gamepaddisconnected',()=>{melde('Controller getrennt.');});
 requestAnimationFrame(lies);
 window.PAD_TEST={codes:PADC};}
