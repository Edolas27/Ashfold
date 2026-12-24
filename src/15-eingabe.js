/* ---------------- Eingabe ---------------- */
const keys={},pressed={};
const KMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',
  KeyJ:'a',Space:'a',KeyK:'b',KeyX:'b',KeyL:'b',Enter:'start',Escape:'start',KeyP:'start',KeyM:'music',KeyF:'fs'};
function autoFS(){try{if(G.mode==='title'&&!isTouch&&!(document.fullscreenElement||document.webkitFullscreenElement)){const el=document.documentElement;const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>{});/* 24.12.: ohne echte Tasten-/Mausgeste (Controller) lehnt der Browser ab – still hinnehmen */}}catch(e){}}
addEventListener('keydown',e=>{const k=KMAP[e.code];if(!k)return;e.preventDefault();audioInit();if(k==='a'||k==='start')autoFS();if(!keys[k])pressed[k]=true;keys[k]=true;});
addEventListener('keyup',e=>{const k=KMAP[e.code];if(k)keys[k]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const touch={x:0,y:0};let isTouch=false;
function enableTouch(){if(isTouch)return;isTouch=true;document.body.classList.add('touch');resize();}
addEventListener('touchstart',()=>enableTouch(),{passive:true});
const stick=$('stick'),knob=$('knob');let stickId=null;const sc={x:0,y:0};
function moveStick(e){let dx=e.clientX-sc.x,dy=e.clientY-sc.y;const m=Math.hypot(dx,dy),R=50*((stick.getBoundingClientRect().width||140)/140);if(m>R){dx*=R/m;dy*=R/m;}
  knob.style.transform=`translate(${dx}px,${dy}px)`;const n=Math.hypot(dx,dy)/R;touch.x=n>0.3?dx/R:0;touch.y=n>0.3?dy/R:0;}
stick.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();stickId=e.pointerId;try{stick.setPointerCapture(e.pointerId);}catch(_){}const r=stick.getBoundingClientRect();sc.x=r.left+r.width/2;sc.y=r.top+r.height/2;moveStick(e);});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)moveStick(e);});
const endStick=e=>{if(e.pointerId===stickId){stickId=null;touch.x=touch.y=0;knob.style.transform='';}};
stick.addEventListener('pointerup',endStick);stick.addEventListener('pointercancel',endStick);
for(const [id,k] of [['btnA','a'],['btnB','b'],['btnP','start']]){const el=$(id);
  el.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();pressed[k]=true;keys[k]=true;el.style.filter='brightness(1.6)';});
  const up=()=>{keys[k]=false;el.style.filter='';};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',up);}
const MOUSE={x:128,y:96,on:false,idle:99,aim:null};
function mouseGame(e){const dpr=Math.min(window.devicePixelRatio||1,2);MOUSE.x=(e.clientX*dpr-VX)/VS-PX0;MOUSE.y=(e.clientY*dpr-VY)/VS-HUDH;}
view.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mouseGame(e);MOUSE.on=true;MOUSE.idle=0;});
view.addEventListener('pointerdown',e=>{audioInit();autoFS();
  if(e.pointerType!=='mouse'){if(G.mode!=='play'||S.cut||S.dialog)pressed.a=true;return;} /* Edo 21.12.: in Szenen und Dialogen zählt Tippen aufs Bild als A */
  e.preventDefault();mouseGame(e);MOUSE.on=true;MOUSE.idle=0;
  if(G.mode==='pause'){if(e.button===2)pressed.start=true;else pressed.a=true;return;}
  if(G.mode!=='play'){pressed.a=true;return;}
  const free=!S.cut&&!S.dialog&&S.area!=='shop'&&S.p&&!S.trans;
  if(e.button===2){if(free)MOUSE.aim={x:MOUSE.x,y:MOUSE.y};pressed.b=true;}
  else if(e.button===0){if(free){const P=S.p;P.dir=dirTo(MOUSE.x-(P.x+8),MOUSE.y-(P.y+10));}pressed.a=true;}});
view.addEventListener('contextmenu',e=>e.preventDefault());
view.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')MOUSE.on=false;});
function toggleFS(){const d=document,el=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);}else{(el.requestFullscreen||el.webkitRequestFullscreen).call(el);}}catch(e){}}
$('fs').addEventListener('click',e=>{e.stopPropagation();toggleFS();});
function inputDir(){let x=0,y=0;if(keys.left)x-=1;if(keys.right)x+=1;if(keys.up)y-=1;if(keys.down)y+=1;if(!x&&!y){x=touch.x;y=touch.y;}return [x,y];}
