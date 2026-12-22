/* ---------------- Edo 22.12. 17:33: Touch-Steuerung komplett geprüft ----------------
   «Die touch steuerung auf dem handy bitte noch komplett überprüfen … auch mit dem überlappen der texten».
   Gefunden und hier behoben (alles nur für Berührungen, am PC ändert sich nichts):
   1) Pausemenü: Das Steuerkreuz bewegte die Auswahl nicht (Richtungen kamen nur von der Tastatur). Jetzt wählt das Steuerkreuz,
      und ein Feld lässt sich direkt antippen (nochmals antippen = A). «⇄: Gepäck» lässt sich antippen.
      Tippen neben die Felder löst nichts mehr aus (vorher zählte jedes Tippen als A und legte Zubehör an oder ab).
   2) Laden, Schmiede, Glutaltar: Zeile antippen wählt, nochmals antippen bestätigt.
   3) Schlussbild: A und B waren ausgeblendet, jedes Tippen zählte als A (Neues Spiel+). Jetzt sind die Knöpfe da (siehe 23v-knoepfe.js),
      Tippen aufs Bild löst dort nichts mehr aus.
   Textüberlappungen bei grosser Schrift: behoben in 22-titel.js, 22b-runde4.js, 23u-handy.js, 23zg-einstellungen.js. */
(function(){if(typeof document==='undefined'||typeof pauseUpdate!=='function')return;
 /* 4) Fenster «Einstellungen» und «Spielstände sichern»: auf niedrigen Bildschirmen kompakter, und «Fertig»/«Schliessen» bleibt beim Rollen unten sichtbar. */
 {const st=document.createElement('style');st.textContent='body.touch #einst .k,body.touch #sichern .k{padding:9px 14px 0;font-size:14px;line-height:1.3;max-height:96vh}body.touch #einst .k h2,body.touch #sichern .k h2{margin:0 0 4px}'
  +'body.touch #einst .k>div:last-child{position:sticky;bottom:0;background:#120e1c;padding:2px 0 9px;margin-top:4px}body.touch #einst .k>div:last-child button{margin-top:4px}'
  +'body.touch #siZu{position:sticky;bottom:8px;margin:6px 0 8px;outline:8px solid #120e1c;outline-offset:-1px}';document.head.appendChild(st);}
 let alt='',zeit=0;const N_X0=196,N_X1=248,E_X0=8,E_X1=96; /* Tipp-Bereiche von «Notizbuch» (23zb) und «Einstellungen» (23zg) */
 const _pu=pauseUpdate;pauseUpdate=function(){
  if(isTouch&&!window.EINST_OFFEN){const d=Math.abs(touch.x)>Math.abs(touch.y)?(touch.x>0.5?'right':touch.x<-0.5?'left':''):(touch.y>0.5?'down':touch.y<-0.5?'up':'');const t=performance.now();if(d&&(d!==alt||t-zeit>320)){pressed[d]=true;zeit=t;}alt=d;}
  return _pu.apply(this,arguments);};
 function zeile(x,y,n,h,x0,x1,erste,hoch){const y0=HUDH+Math.round((PH-h)/2);if(x<x0||x>=x1||y<y0||y>=y0+h)return -1;const i=Math.floor((y-(y0+erste))/hoch);return i>=0&&i<n?i:-2;}
 addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||typeof G==='undefined'||typeof S==='undefined'||!S)return;if(window.EINST_OFFEN||window.SICHERN_OFFEN)return;
  const el=e.target;if(el&&el.closest&&el.closest('.btn,#stick,#fs,button,#einst,#sichern'))return;
  const dpr=Math.min(window.devicePixelRatio||1,2),x=(e.clientX*dpr-VX)/VS-PX0,y=(e.clientY*dpr-VY)/VS,stopp=()=>{e.stopImmediatePropagation();};
  if(G.mode==='end'){stopp();return;}
  if(G.mode==='pause'&&!G.notiz){const oy=Math.max(0,Math.round((H-192)/2));
   if(x>=N_X0-4&&x<N_X1+6&&y>=oy+18&&y<oy+34)return;                       /* «Notizbuch»: eigener Tipp-Bereich */
   if(x>=E_X0-4&&x<E_X1+6&&y>=oy+3&&y<oy+17)return;                        /* «Einstellungen, Steuerung» */
   const cx=Math.floor((x-14)/20),cy=Math.floor((y-(oy+37))/18);
   if(cx>=0&&cx<6&&cy>=0&&cy<3){const i=cy*6+cx;stopp();if((G.inv==null?1:G.inv)===i)pressed.a=true;else{G.inv=i;sfx('cursor');}return;}
   if(x>=86&&x<142&&y>=oy+19&&y<oy+36){stopp();G.invPage=G.invPage?0:1;sfx('swap');return;}
   stopp();return;}
  if(G.mode==='play'&&!S.dialog&&!S.cut){
   const w=S.menu||S.forge;if(w){const n=S.menu?w.rows().length:FORGE.length,i=zeile(x,y,n,34+n*12+(S.menu?24:33),30,226,18.5,12);stopp();if(i>=0){if(w.sel===i)pressed.a=true;else{w.sel=i;w.msg='';sfx('cursor');}}return;}
   if(S.warp){const n=S.warp.list.length,i=zeile(x,y,n,22+n*11,58,198,13,11);stopp();if(i>=0){if(S.warp.sel===i)pressed.a=true;else{S.warp.sel=i;sfx('cursor');}}return;}}
 },true);
})();
