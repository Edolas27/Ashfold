/* ---------------- Edo 22.12. 09:54: Spielstände sichern und übertragen ----------------
   Auf dem Titelbild unten links: «Spielstände sichern». Alle drei Stände lassen sich als Datei speichern oder als Code kopieren
   und auf einem anderen Gerät (oder nach dem Löschen des Browsers) wieder einlesen. Läuft als Fenster über dem Spiel, damit Dateiauswahl
   und Zwischenablage auf PC und Handy gleich funktionieren. */
(function(){
 const css=document.createElement('style');css.textContent=`
 #sichernBtn{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));z-index:60;display:none;font:15px 'AshBody',serif;color:#ffcd75;background:rgba(12,9,20,.86);border:1px solid #b8862c;border-radius:4px;padding:6px 11px;cursor:pointer}
 #sichernBtn:hover{background:#2a1e36}
 body.touch #sichernBtn{bottom:auto;top:max(8px,env(safe-area-inset-top));font-size:13px;padding:5px 9px}
 #sichern{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(6,4,12,.82)}
 #sichern .k{width:min(560px,92vw);max-height:92vh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;box-sizing:border-box;background:#120e1c;border:2px solid #b8862c;border-radius:6px;padding:16px 18px;color:#d8d4e2;font:16px/1.4 'AshBody',serif}
 #sichern h3{margin:0 0 6px;font:24px 'AshTitle','AshBody',serif;color:#ffcd75;font-weight:normal}
 #sichern h4{margin:14px 0 4px;font:17px 'AshBody',serif;color:#ffcd75;font-weight:normal}
 #sichern p{margin:4px 0}
 #sichern button,#sichern label.b{display:inline-block;font:15px 'AshBody',serif;color:#120e1c;background:#ffcd75;border:0;border-radius:4px;padding:7px 12px;margin:4px 6px 4px 0;cursor:pointer}
 #sichern button.z{background:#3a3048;color:#d8d4e2}
 #sichern textarea{width:100%;box-sizing:border-box;height:64px;background:#0a0812;color:#b8c8d8;border:1px solid #4a4058;border-radius:4px;font:11px monospace;padding:6px;margin-top:4px}
 #sichern .m{min-height:22px;color:#8ad46a}#sichern .m.f{color:#ff8a7a}
 #sichern ul{margin:4px 0;padding-left:20px}`;document.head.appendChild(css);
 const btn=document.createElement('button');btn.id='sichernBtn';btn.textContent='Spielstände sichern';document.body.appendChild(btn);
 const box=document.createElement('div');box.id='sichern';box.innerHTML=`<div class="k"><h3>Spielstände sichern</h3>
  <p>Die Spielstände liegen nur in diesem Browser. Hier kannst du sie als Datei oder als Code sichern und auf einem anderen Gerät wieder einlesen.</p>
  <div id="siListe"></div>
  <h4>Sichern</h4><button id="siDatei">Als Datei speichern</button><button id="siCode">Code kopieren</button>
  <h4>Einlesen</h4><p>Vorhandene Stände mit derselben Nummer werden überschrieben.</p>
  <label class="b">Datei wählen<input id="siWahl" type="file" accept=".json,application/json,text/plain" style="display:none"></label><button id="siLies">Code aus dem Feld einlesen</button>
  <textarea id="siFeld" placeholder="Hier erscheint der Code zum Kopieren. Zum Einlesen einen Code einfügen."></textarea>
  <p class="m" id="siMeld"></p><button class="z" id="siZu">Schliessen</button></div>`;document.body.appendChild(box);
 const $=id=>document.getElementById(id);
 const schluessel=()=>{const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('ashfold')===0)o.push(k);}}catch(e){}return o;};
 const paket=()=>{const d={};for(const k of schluessel())d[k]=localStorage.getItem(k);return JSON.stringify({app:'ashfold',v:1,zeit:new Date().toISOString(),daten:d});};
 const alsCode=t=>btoa(unescape(encodeURIComponent(t))),ausCode=c=>decodeURIComponent(escape(atob(c.replace(/\s+/g,''))));
 const meld=(t,f)=>{const m=$('siMeld');m.textContent=t;m.className='m'+(f?' f':'');};
 function liste(){let h='';for(let k=0;k<3;k++){const s=typeof slotInfo==='function'?slotInfo(k):null;h+='<li>Stand '+(k+1)+': '+(s?s.hearts+' Herzen, '+(s.seals!=null?s.seals:(s.n!=null?s.n:'?'))+' Siegel':'leer')+'</li>';}$('siListe').innerHTML='<ul>'+h+'</ul>';}
 function lies(text){let o=null;text=String(text||'').trim();if(!text){meld('Das Feld ist leer.',1);return;}
  try{o=JSON.parse(text);}catch(e){try{o=JSON.parse(ausCode(text));}catch(e2){o=null;}}
  if(!o||o.app!=='ashfold'||!o.daten||typeof o.daten!=='object'){meld('Das ist keine Ashfold-Sicherung.',1);return;}
  let n=0;try{for(const k in o.daten){if(k.indexOf('ashfold')!==0||typeof o.daten[k]!=='string')continue;if(typeof SAVE_KEYS!=='undefined'&&SAVE_KEYS.indexOf(k)>=0){const d=JSON.parse(o.daten[k]);if(!d||!d.p||!d.loc)continue;n++;}localStorage.setItem(k,o.daten[k]);}}catch(e){meld('Einlesen fehlgeschlagen: '+e.message,1);return;}
  liste();if(window.EINST_WENDE)window.EINST_WENDE();meld(n?n+(n===1?' Spielstand':' Spielstände')+' eingelesen'+(o.zeit?' (gesichert am '+o.zeit.slice(0,10)+')':'')+'.':'In der Sicherung war kein Spielstand.',!n);}
 function auf(){box.style.display='flex';liste();meld('');$('siFeld').value='';window.SICHERN_OFFEN=1;}
 function zu(){box.style.display='none';window.SICHERN_OFFEN=0;if(typeof pressed!=='undefined')for(const k in pressed)pressed[k]=false;if(typeof keys!=='undefined')for(const k in keys)keys[k]=false;}
 btn.addEventListener('click',e=>{e.stopPropagation();auf();});$('siZu').addEventListener('click',zu);box.addEventListener('pointerdown',e=>e.stopPropagation());box.addEventListener('keydown',e=>e.stopPropagation(),true);box.addEventListener('keyup',e=>e.stopPropagation(),true);
 btn.addEventListener('pointerdown',e=>e.stopPropagation());
 $('siDatei').addEventListener('click',()=>{if(!schluessel().length){meld('Es gibt noch keinen Spielstand.',1);return;}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([paket()],{type:'application/json'}));a.download='Ashfold-Spielstaende-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);meld('Datei gespeichert.');});
 $('siCode').addEventListener('click',()=>{if(!schluessel().length){meld('Es gibt noch keinen Spielstand.',1);return;}const c=alsCode(paket());$('siFeld').value=c;$('siFeld').select();const ok=()=>meld('Code kopiert. Du kannst ihn dir schicken und auf dem anderen Gerät hier einfügen.');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(ok,()=>meld('Der Code steht im Feld. Bitte von Hand kopieren.'));else{try{document.execCommand('copy');ok();}catch(e){meld('Der Code steht im Feld. Bitte von Hand kopieren.');}}});
 $('siLies').addEventListener('click',()=>lies($('siFeld').value));
 $('siWahl').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>lies(r.result);r.onerror=()=>meld('Die Datei liess sich nicht lesen.',1);r.readAsText(f);e.target.value='';});
 setInterval(()=>{const an=typeof G!=='undefined'&&G.mode==='title'&&!window.SICHERN_OFFEN;btn.style.display=an?'block':'none';},250);
 if(typeof titleUpdate==='function'){const _tu=titleUpdate;titleUpdate=function(){if(window.SICHERN_OFFEN){for(const k in pressed)pressed[k]=false;return;}return _tu.apply(this,arguments);};}
})();
