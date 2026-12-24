/* ---------------- Edo 22.12. 11:33: Einstellungen ----------------
   Lautstärke für Musik und Geräusche getrennt (0 bis 100 %), gespeichert im Browser (wird mit den Spielständen gesichert).
   Öffnen: Titelbild «Einstellungen» neben «Spielstände sichern», oder im Pausemenü «Einstellungen» oben links (Taste E). */
(function(){
 const KEY='ashfold_einst',STD={musik:100,sfx:100};let E=Object.assign({},STD);
 try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){if(o.musik>=0&&o.musik<=100)E.musik=+o.musik;if(o.sfx>=0&&o.sfx<=100)E.sfx=+o.sfx;}}catch(e){}
 const wende=()=>{try{if(typeof AC!=='undefined'&&AC&&musicGain&&sfxGain){musicGain.gain.value=0.22*E.musik/100;sfxGain.gain.value=0.5*E.sfx/100;}}catch(e){}};
 const merke=()=>{try{localStorage.setItem(KEY,JSON.stringify(E));}catch(e){}};
 if(typeof audioInit==='function'){const _ai=audioInit;audioInit=function(){const neu=!AC;_ai.apply(this,arguments);if(neu)wende();};}
 window.EINST_WENDE=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o){E.musik=+o.musik;E.sfx=+o.sfx;}}catch(e){}wende();};
 const css=document.createElement('style');css.textContent=`
 #einstBtn{position:fixed;left:calc(max(10px,env(safe-area-inset-left)) + 172px);bottom:max(10px,env(safe-area-inset-bottom));z-index:60;display:none;font:15px 'AshBody',serif;color:#ffcd75;background:rgba(12,9,20,.86);border:1px solid #b8862c;border-radius:4px;padding:6px 11px;cursor:pointer}
 #einstBtn:hover{background:#2a1e36}
 body.touch #einstBtn{bottom:auto;top:max(8px,env(safe-area-inset-top));left:calc(max(10px,env(safe-area-inset-left)) + 150px);font-size:13px;padding:5px 9px}
 #einst{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(6,4,12,.82)}
 #einst .k{width:min(440px,90vw);max-height:92vh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;box-sizing:border-box;background:#120e1c;border:2px solid #b8862c;border-radius:6px;padding:16px 18px;color:#d8d4e2;font:16px/1.4 'AshBody',serif}
 #einst h3{margin:0 0 10px;font:24px 'AshTitle','AshBody',serif;color:#ffcd75;font-weight:normal}
 #einst .z{display:flex;align-items:center;gap:12px;margin:12px 0}#einst .z span:first-child{width:96px}#einst .z span:last-child{width:52px;text-align:right;color:#ffcd75}
 #einst input[type=range]{flex:1;accent-color:#ffcd75;height:28px}
 #einst .r{display:flex;gap:4px;border-bottom:1px solid #b8862c;margin-bottom:6px}#einst .r button{margin:0;border-radius:4px 4px 0 0;background:#2a2238;color:#b8b0c8}#einst .r button.an{background:#b8862c;color:#120e1c}
 #einst table{border-collapse:collapse;width:100%;margin:8px 0 2px}#einst td{padding:3px 6px 3px 0;vertical-align:top}#einst td:first-child{white-space:nowrap;width:1%}
 #einst kbd{display:inline-block;font:14px 'AshBody',serif;color:#ffe9c0;background:#3a2e4a;border-top:1px solid #5a4a72;border-radius:3px;padding:1px 7px;margin-right:3px}
 #einst h5{margin:10px 0 0;font:16px 'AshBody',serif;color:#ffcd75;font-weight:normal}
 #einst .k{max-height:92vh;overflow:auto}
 #einst button{font:15px 'AshBody',serif;color:#120e1c;background:#ffcd75;border:0;border-radius:4px;padding:7px 12px;margin:8px 6px 0 0;cursor:pointer}#einst button.g{background:#3a3048;color:#d8d4e2}`;document.head.appendChild(css);
 const btn=document.createElement('button');btn.id='einstBtn';btn.textContent='Einstellungen';document.body.appendChild(btn);
 const box=document.createElement('div');box.id='einst';box.innerHTML=`<div class="k"><h3>Einstellungen</h3>
  <div class="r"><button id="eiR1" class="an">Ton</button><button id="eiR2">Steuerung</button></div>
  <div id="eiTon"><div class="z"><span>Musik</span><input id="eiM" type="range" min="0" max="100" step="5"><span id="eiMw"></span></div>
  <div class="z"><span>Geräusche</span><input id="eiS" type="range" min="0" max="100" step="5"><span id="eiSw"></span></div>
  <button id="eiTest" class="g">Geräusch testen</button><button id="eiStd" class="g">Zurücksetzen</button></div>
  <div id="eiSteu" style="display:none"></div>
  <div><button id="eiZu">Fertig</button></div></div>`;document.body.appendChild(box);
 const $=id=>document.getElementById(id);
 const zeig=()=>{$('eiM').value=E.musik;$('eiS').value=E.sfx;$('eiMw').textContent=E.musik?E.musik+' %':'aus';$('eiSw').textContent=E.sfx?E.sfx+' %':'aus';};
 /* Edo 22.12. 11:36: Die Steuerung steht hier als eigener Reiter statt im Pausemenü */
 const K=(...t)=>t.map(x=>'<kbd>'+x+'</kbd>').join(''),Z=L=>'<table>'+L.map(([k,v])=>'<tr><td>'+k+'</td><td>'+v+'</td></tr>').join('')+'</table>';
 function steuer(){if(typeof isTouch!=='undefined'&&isTouch)return '<h5>Handy</h5>'+Z([[K('Stick'),'bewegen'],[K('A'),'Schwert, ansprechen, im Menü wählen'],[K('B'),'gewählten Gegenstand benutzen'],[K('Aufs Bild tippen'),'mit Bogen, Enterhaken oder Feuerstab: Kael schiesst genau dorthin'],[K('⇄'),'Gegenstand wechseln, im Pausemenü Ausrüstung und Gepäck'],[K('Pause'),'Pausemenü mit Gepäck, Karte und Notizbuch'],[K('Tippen'),'Text weiter. Im Pausemenü und im Laden: Feld oder Zeile antippen wählt, nochmals antippen bestätigt'],[K('Vollbild'),'Vollbild ein und aus']]);
  return '<h5>Maus</h5>'+Z([[K('Linksklick'),'Schwert, ansprechen, im Menü wählen'],[K('Rechtsklick'),'gewählten Gegenstand benutzen'],[K('Zeiger'),'bestimmt die Richtung für Bogen, Enterhaken und Feuerstab']])+
   '<h5>Tastatur</h5>'+Z([[K('W','A','S','D')+' oder '+K('Pfeile'),'bewegen'],[K('J')+' oder '+K('Leertaste'),'Schwert, ansprechen'],[K('K'),'gewählten Gegenstand benutzen'],[K('Q'),'Gegenstand wechseln'],[K('Tab')+' oder '+K('Enter'),'Pausemenü auf und zu'],[K('N'),'Notizbuch (im Pausemenü)'],[K('E'),'Einstellungen (im Pausemenü)'],[K('H'),'Tipp, wenn er angeboten wird'],[K('M'),'Musik ein und aus'],[K('F'),'Vollbild ein und aus']])+
   /* Edo 24.12. 15:50: Controller (src/23zy-controller.js) */'<h5>Controller</h5>'+Z([[K('Stick')+' oder '+K('Steuerkreuz'),'bewegen, im Menü wählen'],[K('A'),'Schwert, ansprechen, bestätigen'],[K('B')+', '+K('X')+' oder '+K('RT'),'gewählten Gegenstand benutzen, im Laden ablehnen'],[K('Stick rechts'),'zielen mit Bogen, Enterhaken und Feuerstab: Richtung halten und mit '+K('RT')+' auslösen'],[K('Y')+', '+K('LB')+' oder '+K('RB'),'Gegenstand wechseln, im Pausemenü Ausrüstung und Gepäck'],[K('Start'),'Pausemenü'],[K('Back'),'Tipp, wenn er angeboten wird; im Pausemenü das Notizbuch; auf dem Titelbild Spielstände sichern'],[K('X')+' im Pausemenü','Einstellungen. Dort: Stick wählt, links und rechts stellt die Regler, '+K('A')+' drückt, '+K('B')+' schliesst']]);}
 function reiter(n){$('eiTon').style.display=n===1?'block':'none';$('eiSteu').style.display=n===2?'block':'none';$('eiR1').className=n===1?'an':'';$('eiR2').className=n===2?'an':'';if(n===2)$('eiSteu').innerHTML=steuer();}
 function auf(n){box.style.display='flex';zeig();reiter(n===2?2:1);window.EINST_OFFEN=1;try{audioInit();}catch(e){}}
 function zu(){box.style.display='none';window.EINST_OFFEN=0;merke();if(typeof pressed!=='undefined')for(const k in pressed)pressed[k]=false;if(typeof keys!=='undefined')for(const k in keys)keys[k]=false;}
 window.EINST_AUF=auf;
 $('eiM').addEventListener('input',e=>{E.musik=+e.target.value;wende();zeig();});$('eiS').addEventListener('input',e=>{E.sfx=+e.target.value;wende();zeig();});
 $('eiS').addEventListener('change',()=>{try{sfx('coin');}catch(e){}});$('eiTest').addEventListener('click',()=>{try{audioInit();sfx('coin');}catch(e){}});
 $('eiR1').addEventListener('click',()=>reiter(1));$('eiR2').addEventListener('click',()=>reiter(2));$('eiStd').addEventListener('click',()=>{E=Object.assign({},STD);wende();zeig();});$('eiZu').addEventListener('click',zu);
 for(const el of [box,btn]){el.addEventListener('pointerdown',e=>e.stopPropagation());}box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')zu();},true);box.addEventListener('keyup',e=>e.stopPropagation(),true);
 btn.addEventListener('click',e=>{e.stopPropagation();auf(1);});
 setInterval(()=>{btn.style.display=(typeof G!=='undefined'&&G.mode==='title'&&!window.EINST_OFFEN&&!window.SICHERN_OFFEN)?'block':'none';},250);
 if(typeof titleUpdate==='function'){const _tu=titleUpdate;titleUpdate=function(){if(window.EINST_OFFEN){for(const k in pressed)pressed[k]=false;return;}return _tu.apply(this,arguments);};}
 /* Pausemenü: Schriftzug oben links und Taste E */
 const E_X0=8,E_X1=96;
 addEventListener('keydown',e=>{if(e.code==='KeyE'&&typeof G!=='undefined'&&G.mode==='pause'&&!G.notiz&&!window.EINST_OFFEN)auf(1);});
 addEventListener('pointerdown',e=>{if(typeof G==='undefined'||G.mode!=='pause'||G.notiz||window.EINST_OFFEN)return;const dpr=Math.min(window.devicePixelRatio||1,2),x=(e.clientX*dpr-VX)/VS-PX0,y=(e.clientY*dpr-VY)/VS,oy=Math.max(0,Math.round((H-192)/2));if(x>=E_X0-4&&x<E_X1+6&&y>=oy+3&&y<oy+17){e.stopPropagation();auf(1);}},true);
 if(typeof pauseUpdate==='function'){const _pu=pauseUpdate;pauseUpdate=function(){if(window.EINST_OFFEN){for(const k in pressed)pressed[k]=false;return;}return _pu.apply(this,arguments);};}
 if(typeof drawPause==='function'){const _dp=drawPause;drawPause=function(){_dp();if(G.notiz)return;const oy=Math.max(0,Math.round((H-192)/2));text((hw('','E: '))+'Einstellungen, Steuerung',E_X0+2,oy+7,{size:4.5,k:0.7,c:'#ffcd75',maxw:BIGTXT?E_X1-E_X0-6:0}); /* 22.12. 17:33: auf dem Handy lief die Zeile in den Titel «Pause» */};}
})();
