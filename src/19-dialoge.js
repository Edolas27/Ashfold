/* ---------------- Dialoge ---------------- */
function showMsg(pages,onDone){if(!Array.isArray(pages))pages=[pages];const out=[];
  for(const p of pages){const lines=wrapW(p,224,7);const n=BIGTXT?3:4;for(let i=0;i<lines.length;i+=n)out.push(lines.slice(i,i+n));}
  S.dialog={pages:out,idx:0,chars:0,onDone};}
function updateDialog(dt){const d=S.dialog;const full=d.pages[d.idx].join('\n').length;const before=Math.floor(d.chars);d.chars=Math.min(full,d.chars+dt*55);
  if(Math.floor(d.chars)>before&&d.chars<full)sfx('blip');
  if(pressed.a||pressed.b){if(d.chars<full)d.chars=full;else{d.idx++;d.chars=0;if(d.idx>=d.pages.length){S.dialog=null;d.onDone&&d.onDone();}}}}
function giveItem(item,text,onDone){S.hold={item,t:0.9};sfx(item==='hc'||item==='bossKey'||item==='bow'||item==='sword'?'fanfare':'item');S.hold.after=()=>showMsg(text,()=>{S.hold=null;onDone&&onDone();});}
