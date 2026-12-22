/* ---------------- Edo 22.12. 09:54: Sauberer Start ----------------
   Viele überarbeitete Bilder (Häuser, Gegner, Enterhaken, Rüstung) werden kurz nach dem Laden über die alten gemalt. In der ersten Sekunde
   blitzten deshalb alte Bilder auf. Jetzt liegt so lange ein dunkler Vorhang über dem Spiel, bis alles fertig gemalt ist (rund eine Sekunde). */
(function(){const v=document.createElement('div');v.id='vorhang';v.style.cssText="position:fixed;inset:0;z-index:90;background:#0a0812;display:flex;align-items:center;justify-content:center;color:#b8862c;font:22px 'AshTitle','AshBody',serif;letter-spacing:2px;transition:opacity .35s";v.textContent='Ashfold';document.body.appendChild(v);
 const t0=performance.now();const weg=()=>{v.style.opacity='0';setTimeout(()=>v.remove(),400);};
 const warte=()=>{const t=performance.now()-t0;if(t>1250||t>4000){weg();return;}setTimeout(warte,60);};warte();})();
/* Offline-Modus: sw.js im Hauptordner hält die zuletzt geladene Fassung bereit. Nur über https (GitHub Pages), nicht bei der lokalen Datei. */
if('serviceWorker' in navigator&&location.protocol==='https:'){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});}
