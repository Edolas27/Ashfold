/* ---------------- Edo 20.12. 14:35: Bedienungshinweise passen sich dem Eingabegerät an (hauptsächlich Maus), und das Reisesiegel zeigt kein «J» mehr ----------------
   Texte: {A} = Aktion/Schwert, {B} = Gegenstand, {Q} = Gegenstand wechseln. Am PC steht die Maus zuerst, die Taste in Klammern; auf Touch die Knöpfe. */
function bedienText(s){return typeof s!=='string'?s:s.replace(/\{A\}/g,hw('A','Linksklick (oder J)')).replace(/\{B\}/g,hw('B','Rechtsklick (oder K)')).replace(/\{Q\}/g,hw('⇄','Q'));}
{const _sm=showMsg;showMsg=function(pages,onDone){if(!Array.isArray(pages))pages=[pages];return _sm(pages.map(bedienText),onDone);};}
/* Hinweisblase über ansprechbaren Dingen: am PC eine kleine Maus mit leuchtender linker Taste, auf Touch der A-Knopf */
const MAUSBLASE=pixArt(24,28,(i,j)=>{const O=hx3('#16141c'),W_=hx3('#fff6e0'),Sx=hx3('#d8ccb4');
  // Blase
  const inB=i>=1&&i<=22&&j>=1&&j<=21&&!((i<=2||i>=21)&&(j<=2||j>=20)),randB=inB&&(i<=2||i>=21||j<=2||j>=20||((i===3||i===20)&&(j===3||j===19)));
  const zipf=j>=22&&j<=26&&Math.abs(i-11.5)<=(27-j)*0.7;
  if(!inB&&!zipf)return null;if(randB)return O;if(zipf)return (Math.abs(i-11.5)>(27-j)*0.7-1||j===26)?O:W_;
  // Maus im Innern: Körper 8..15 x 5..17
  const mx=i-11.5,my=j-11,inM=Math.abs(mx)<=4.5&&my>=-6&&my<=6&&!(Math.abs(mx)>3.4&&(my<-5||my>5));
  if(inM){const rand=Math.abs(mx)>3.5||my<-5||my>5||(Math.abs(mx)>2.4&&(my<-4.2||my>4.2));if(rand)return O;if(my>-1.2&&my<-0.2)return O;if(my<=-1.2){if(Math.abs(mx)<0.6)return O;return mx<0?hx3('#ffb02a'):Sx;}return hx3('#8e94a0');}
  return W_;});
const ABLASE=pixArt(24,28,(i,j)=>{const O=hx3('#16141c'),W_=hx3('#fff6e0');const inB=i>=1&&i<=22&&j>=1&&j<=21&&!((i<=2||i>=21)&&(j<=2||j>=20)),randB=inB&&(i<=2||i>=21||j<=2||j>=20);const zipf=j>=22&&j<=26&&Math.abs(i-11.5)<=(27-j)*0.7;if(!inB&&!zipf)return null;if(randB)return O;if(zipf)return (Math.abs(i-11.5)>(27-j)*0.7-1||j===26)?O:W_;const r=Math.hypot(i-11.5,j-11);if(r<7.2&&r>5.8)return hx3('#c03a2a');if(r<=5.8)return hx3('#e0584a');return W_;});
function hinweisBlase(X,by0){const by=by0+Math.sin(animT*5);if(isTouch||(typeof PADAN!=='undefined'&&PADAN)){/* 24.12.: mit Controller der A-Knopf statt der Maus */g.drawImage(ABLASE,Math.round(X-6),Math.round(by-7),12,14);text('A',X,by-(BIGTXT?4.6:4.1),{size:BIGTXT?3.2:4,align:'center',c:'#fff6e0',maxw:4.4});/* Edo 24.12. 16:32: am PC mit Controller war das A «etwas gross geraten», jetzt so schmal wie am Handy */}else g.drawImage(MAUSBLASE,Math.round(X-6),Math.round(by-7),12,14);}
/* Reisesiegel: statt einer Taste über Kael leuchtet das Siegel selbst auf (zweiter, gegenläufiger Runenring, heller Kern), unten steht klein, was die Aktion tut */
function siegelHinweis(X,Y,R,col,t){g.save();g.globalCompositeOperation='lighter';const ry=R*0.62,p=0.5+0.5*Math.sin(t*4);
  for(let k=0;k<12;k++){const a=-t*0.9+k*Math.PI/6,x=X+Math.cos(a)*R*0.74,y=Y+Math.sin(a)*ry*0.74;g.fillStyle='rgba('+col+','+(0.35+0.4*((k%3)===0?p:1-p)).toFixed(2)+')';g.fillRect(x-0.5,y-0.5,(k%3)===0?1.5:1,(k%3)===0?1.5:1);}
  const gr=g.createRadialGradient(X,Y,1,X,Y,R*0.9);gr.addColorStop(0,'rgba('+col+','+(0.22+0.12*p).toFixed(2)+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.save();g.translate(X,Y);g.scale(1,0.62);g.fillRect(-R,-R,R*2,R*2);g.restore();g.restore();
  const s=hw('A: zum Eingang reisen','Linksklick oder J: zum Eingang reisen'),a=(0.7+0.3*p).toFixed(2);text(s,129,HUDH+PH-11,{size:4.5,align:'center',c:'rgba(10,8,16,.8)'});text(s,128,HUDH+PH-12,{size:4.5,align:'center',c:'rgba(255,246,224,'+a+')'});}
/* ---------------- Edo 20.12. 15:08: Escape verlässt das Vollbild nicht mehr, nur noch F ----------------
   Der Browser gibt Escape im Vollbild nur frei, wenn die Seite die Taste «sperrt» (Keyboard Lock, Chrome/Edge/Opera).
   Kurz gedrücktes Escape öffnet dann wie gewohnt nur das Gepäck. Escape lange halten verlässt das Vollbild weiterhin: das erzwingt der Browser.
   Firefox und Safari kennen die Sperre nicht, dort bleibt Escape beim Alten. */
function escSperre(){try{const d=document;if(navigator.keyboard&&navigator.keyboard.lock){if(d.fullscreenElement||d.webkitFullscreenElement)navigator.keyboard.lock(['Escape']).catch(()=>{});else if(navigator.keyboard.unlock)navigator.keyboard.unlock();}}catch(e){}}
document.addEventListener('fullscreenchange',escSperre);document.addEventListener('webkitfullscreenchange',escSperre);
