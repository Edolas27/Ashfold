/* ---------------- Hauptschleife ---------------- */
let last=performance.now(),acc=0;const STEP=1/60;
function loop(now){acc+=Math.min(0.1,(now-last)/1000);last=now;
  while(acc>=STEP){MOUSE.idle+=STEP;try{update(STEP);}catch(err){console.error(err);}for(const k in pressed)pressed[k]=false;acc-=STEP;}
  try{render();}catch(err){console.error(err);/* Edo 22.12. 22:29: nach einem Zeichenfehler offene Zeichenzustände schliessen, sonst verschwinden Leiste und Herzen und es ruckelt */try{for(let i=0;i<64;i++)g.restore();}catch(e){}}requestAnimationFrame(loop);}
if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('24px AshTitle'),document.fonts.load('12px AshBody')]).then(()=>{TXC.clear();FU=null;LOGO_F=null;}).catch(()=>{});}
requestAnimationFrame(loop);
window.__game={G,get S(){return S;},OVER,DUN,update,render,pressed,keys};