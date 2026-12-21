/* ---------------- Edo 21.12. 11:34: «Die Touchflächen sind immer noch nicht gut» ----------------
   Auf dem iPhone lagen die Tippflächen neben den gezeichneten Knöpfen (unterhalb). Drei Massnahmen, weil sich das hier nicht am echten Gerät nachstellen lässt:
   1) Bekannter iOS-Fehler bei Apps vom Startbildschirm im Querformat: ohne «black-translucent»-Statusleiste verschiebt iOS das Bild gegenüber den
      Berührungen um die Höhe der Statusleiste. Der Seitenkopf setzt das jetzt (wirkt erst, wenn die App einmal entfernt und neu hinzugefügt wird).
   2) Die Seite kann nicht mehr verrutschen: Körper fest verankert, jedes Verschieben wird sofort zurückgesetzt.
   3) Die Knöpfe nehmen selbst keine Berührungen mehr an. Jede Berührung wird zentral ausgewertet: Welcher Knopf liegt unter dem Finger (Kreis um die
      Knopfmitte, etwas grosszügiger als das Bild)? So hängt nichts mehr davon ab, wie der Browser Tippflächen von Elementen berechnet.
   Prüfhilfe: Mit drei Fingern gleichzeitig tippen blendet Messwerte und einen Punkt an der gemeldeten Berührstelle ein (nochmals = aus). */
(function(){if(typeof document==='undefined')return;
 const st=document.createElement('style');st.textContent='body.touch{position:fixed;left:0;top:0;right:0;bottom:0;width:100%;height:100%;overscroll-behavior:none}.touch #stick,.touch .btn,.touch #fs{pointer-events:none!important}'+
  '#tippinfo{position:fixed;left:50%;top:6px;transform:translateX(-50%);z-index:40;background:#000c;color:#9f9;font:11px monospace;padding:4px 6px;white-space:pre;pointer-events:none;display:none}#tipppunkt{position:fixed;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid #f44;z-index:41;pointer-events:none;display:none}';document.head.appendChild(st);
 const $=id=>document.getElementById(id),TASTE={btnA:'a',btnB:'b',btnP:'start',btnC:'c'},aktiv=new Map();let pruef=false,info=null,punkt=null,finger=0;
 function gerade(){try{if(window.scrollY||window.scrollX)window.scrollTo(0,0);const se=document.scrollingElement;if(se&&(se.scrollTop||se.scrollLeft)){se.scrollTop=0;se.scrollLeft=0;}if(document.body.scrollTop)document.body.scrollTop=0;}catch(e){}}
 addEventListener('scroll',gerade,{passive:true});addEventListener('resize',()=>setTimeout(gerade,0));addEventListener('orientationchange',()=>{setTimeout(gerade,50);setTimeout(gerade,400);});setInterval(gerade,1000);
 document.addEventListener('touchmove',e=>{if(isTouch)e.preventDefault();},{passive:false});
 function treffer(x,y){if(document.body.classList.contains('szene'))return null;const dreh=$('dreh');if(dreh&&dreh.classList.contains('an'))return null;let best=null,bq=1e9;
   for(const id of ['btnA','btnB','btnC','btnP','fs','stick']){const e=$(id);if(!e)continue;const r=e.getBoundingClientRect();if(r.width<4)continue;const R=r.width/2,d=Math.hypot(x-(r.left+R),y-(r.top+R)),grenz=R+(id==='stick'?16:9);if(d<=grenz&&d/grenz<bq){bq=d/grenz;best=id;}}return best;}
 function zeig(e,id){if(!pruef)return;if(!info){info=document.createElement('div');info.id='tippinfo';document.body.appendChild(info);punkt=document.createElement('div');punkt.id='tipppunkt';document.body.appendChild(punkt);}
   const vv=window.visualViewport;info.style.display='block';punkt.style.display='block';punkt.style.left=e.clientX+'px';punkt.style.top=e.clientY+'px';
   info.textContent='Tipp '+Math.round(e.clientX)+','+Math.round(e.clientY)+' -> '+(id||'Bild')+'\nFenster '+innerWidth+'x'+innerHeight+'  Schirm '+screen.width+'x'+screen.height+(vv?'\nSicht '+Math.round(vv.width)+'x'+Math.round(vv.height)+' Versatz '+Math.round(vv.offsetLeft)+','+Math.round(vv.offsetTop)+' Zoom '+vv.scale.toFixed(2):'')+'\nRollen '+Math.round(window.scrollX)+','+Math.round(window.scrollY)+'  App '+(navigator.standalone?'ja':'nein');}
 function ab(e){if(e.pointerType==='mouse'||typeof isTouch==='undefined'||!isTouch)return;finger++;if(finger>=3){pruef=!pruef;if(!pruef&&info){info.style.display='none';punkt.style.display='none';}}
   const id=treffer(e.clientX,e.clientY);zeig(e,id);if(!id)return;e.preventDefault();e.stopImmediatePropagation();try{audioInit();}catch(_){}aktiv.set(e.pointerId,id);const el=$(id);
   if(id==='stick'){stickId=e.pointerId;const r=el.getBoundingClientRect();sc.x=r.left+r.width/2;sc.y=r.top+r.height/2;moveStick(e);return;}
   el.style.filter='brightness(1.6)';const k=TASTE[id];if(k){pressed[k]=true;if(k!=='c')keys[k]=true;}}
 function zieh(e){if(aktiv.get(e.pointerId)==='stick'){e.preventDefault();e.stopImmediatePropagation();moveStick(e);}else if(aktiv.has(e.pointerId)){e.stopImmediatePropagation();}}
 function auf(e){if(e.pointerType!=='mouse')finger=Math.max(0,finger-1);const id=aktiv.get(e.pointerId);if(!id)return;aktiv.delete(e.pointerId);e.stopImmediatePropagation();const el=$(id);
   if(id==='stick'){endStick(e);return;}if(el)el.style.filter='';const k=TASTE[id];if(k&&k!=='c')keys[k]=false;if(id==='fs'&&e.type==='pointerup'){try{toggleFS();}catch(_){}}}
 addEventListener('pointerdown',ab,true);addEventListener('pointermove',zieh,true);addEventListener('pointerup',auf,true);addEventListener('pointercancel',auf,true);})();
