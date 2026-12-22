/* ---------------- Edo 21.12. 23:18: Notizbuch im Pausemenü ----------------
   Hält fest, was Kael über die Geschichte erfahren hat (Schal, Erlass-Tafeln, Mira, Gräber, Hain) und was als Nächstes ansteht.
   Öffnen: Taste N, Klick oder Tipp auf «Notizbuch» oben rechts im Pausemenü. Blättern: links/rechts. Schliessen: N, Q oder nochmal antippen. */
function notizZeilen(){const F=S.flags,P=S.p,Z=[],n=sealCount(),K=(t)=>Z.push(['k',t]),E=(t)=>Z.push(['e',t]);
  K('Als Nächstes');
  if(!P.sword)E('Aldric im Dorf aufsuchen.');
  else if(F['clear:61,0'])E('Das Tal ist frei. Es gibt noch Orte, die du nicht gesehen hast.');
  else if(F['clear:52,1'])E((P.shards||0)<3?'Die drei Bruchstücke der Morgenklinge finden: bei Aldric, bei Mira und in einer Truhe auf der Gläsernen Ebene.':F.morgen?'Der Aschethron wartet: das Tor im Fels östlich des Dorf-Südens.':'Brenna kann die Morgenklinge schmieden.');
  else E(['Das erste Siegel liegt in der Ruine nördlich des Dorfes.','Das zweite Siegel: die Versunkene Mühle weit im Westen des Flüsterwalds.','Das dritte Siegel: die Glühwurmhöhlen tief im Moor.','Das vierte Siegel: die Schlackeschmiede in den Schlackebergen.','Das fünfte Siegel: der Frostbau am Frostkamm.','Das sechste Siegel: die Sternwarte auf der Gläsernen Ebene.'][Math.min(5,n)]);
  E('Siegel: '+Math.min(7,n)+' von 7.   Tagebuchseiten: '+seitenZahl()+' von 7.');
  if(F.schal||F.her1){K('Der Schal');if(F.schal)E('Aldric gab mir den Schal der Aschewanderer. Einst trug ihn jeder im Orden.');if(F.her1)E('Es war Vareks Schal. Er warf ihn in der Nacht des Banns in die Asche; Aldric hob ihn auf. Seinen eigenen trägt Aldric nicht mehr.');}
  const T={1:'Nerida, Müllerin: wollte, dass ihre Mühle die Asche übersteht. Die Mühle steht, solange sie darin bleibt.',2:'Borvak, Grubenmeister: wollte einen sicheren Ort für sein Volk. Er gräbt und kann nicht aufhören.',3:'Ignar, Schmied der Morgenklinge: wollte eine Esse, die nie erlischt. Er verlässt sie nie.',4:'Ysolde, Wächterin des Passes: wollte den Schmerz um ihre Gefallenen nicht mehr fühlen. Sie fühlt nichts mehr.',5:'Seraphon, Sternleser: wollte sehen, was kommt. Er sieht es und kann nichts ändern. Er hat es gewusst.'};
  const tn=[1,2,3,4,5].filter(k=>F['tafel:'+k]);if(tn.length){K('Malgrims Erlasse ('+tn.length+' von 5)');for(const k of tn)E(T[k]);if(tn.length>=2)E('Jede Tafel ist bezeugt von Varek, Herold.');}
  if(F.miraS3||F.miraS4||F.miraS5||F.miraW||F.shardM){K('Mira');if(F.miraS3)E('Ihre Familie zeichnet seit dreihundert Jahren Karten. Die erste Mira war Kartografin des Ordens.');if(F.miraS4)E('Das siebte Siegel liegt eine Handbreit neben seinem Platz. «Wer hat den Stein verrückt?»');if(F.miraS5)E('Aldric weicht ihr aus, wenn sie nach dem siebten Stein fragt. Der Name des Helden beginnt mit E.');if(F.miraW)E('Sie hat verstanden, wer den Stein verrückt hat. Sie schreibt es noch nicht auf.');if(F.shardM)E('Die Parierstange der Morgenklinge ist ein Erbstück ihrer Familie.');}
  const pg=[0,1,2,3,4,5,6].filter(k=>F['page:'+k]);if(pg.length){K('Die Gräber');E('Aldric hat an sieben Gräbern je eine Seite seiner Beichte abgelegt. Gelesen bei: '+pg.map(k=>PG[k].wer).join(', ')+'.');}
  if(F.hain||F.hainDa){K('Der stille Hain');if(!F.hainDa)E('Hinter der Dornenhecke am Ostrand des Dorfes liegt ein Grab, das es nicht geben dürfte.');else E(F['clear:61,0']?'Emriks Grab. Sein Name steht jetzt auf dem Stein, und darunter der seines Schildträgers.':'Ein Stein ohne Namen. Darum ist ein verblichener Schal geknotet: Aldrics eigener.');}
  return Z;}
function notizSeiten(){const Z=notizZeilen(),out=[[]];let h=0;const B=206,hoch=(art,t)=>wrapW(t,B,art==='k'?6:5).length*(art==='k'?(isTouch?13:10):(isTouch?12:8.5))+(art==='k'?2:2.5);
  Z.forEach(([art,t],i)=>{const L=wrapW(t,B,art==='k'?6:5);let need=hoch(art,t);const mit=art==='k'&&Z[i+1]?need+hoch(Z[i+1][0],Z[i+1][1]):need;   // Überschrift nie allein am Seitenende
    if(art==='k'&&h>0)h+=5;if(h+mit>128&&out[out.length-1].length){out.push([]);h=0;}out[out.length-1].push([art,L,h]);h+=need;});return out;}
{const N_X0=196,N_X1=248;
 addEventListener('keydown',e=>{if(e.code==='KeyN'&&typeof G!=='undefined'&&G.mode==='pause'){G.notiz=G.notiz?0:1;G.notizS=0;G.notizT=performance.now();sfx('page');}});
 const tipp=e=>{if(typeof G==='undefined'||G.mode!=='pause')return;const q=e.touches?e.changedTouches[0]:e;if(!q)return;const dpr=Math.min(window.devicePixelRatio||1,2),x=(q.clientX*dpr-VX)/VS-PX0,y=(q.clientY*dpr-VY)/VS,oy=Math.max(0,Math.round((H-192)/2));if(x>=N_X0-4&&x<N_X1+6&&y>=oy+18&&y<oy+34){G.notiz=G.notiz?0:1;G.notizS=0;G.notizT=performance.now();sfx('page');}};
 addEventListener('pointerdown',tipp,true);
 const _pu=pauseUpdate;pauseUpdate=function(){if(!G.notiz)return _pu();const n=notizSeiten().length;if(pressed.c){G.notiz=0;sfx('page');return;}const jetzt=performance.now(),frei=!G.notizT||jetzt-G.notizT>260;if((pressed.right||pressed.a)&&frei){G.notizT=jetzt;G.notizS=((G.notizS||0)+1)%n;sfx('page');}else if(pressed.left&&frei){G.notizT=jetzt;G.notizS=((G.notizS||0)+n-1)%n;sfx('page');}pressed.a=false;};
 const _dp=drawPause;drawPause=function(){const oy=Math.max(0,Math.round((H-192)/2));
  if(!G.notiz){_dp();text((isTouch?'':'N: ')+'Notizbuch',N_X1,oy+25.5,{size:4.5,k:0.7,align:'right',c:'#ffcd75'});return;}
  g.fillStyle='rgba(8,6,16,.99)';g.fillRect(-PX0,0,W,H);tlCover(-PX0,0,W,H,1);text('Pause',128,oy+4,{size:12,align:'center',c:'#ffcd75'});
  g.fillStyle='#b8862c';g.fillRect(70,oy+19,40,0.5);g.fillRect(146,oy+19,40,0.5);uiBox(10,oy+30,236,152,'Notizbuch');
  const S0=notizSeiten(),s=Math.min(S0.length-1,G.notizS||0);text(isTouch?'antippen: schliessen':'N: schliessen',N_X1,oy+25.5,{size:4.5,k:0.7,align:'right',c:'#8a7aa0'});
  for(const [art,L,h] of S0[s]){let y=oy+41+h;for(const z of L){text(z,art==='k'?16:20,y,{size:art==='k'?6:5,c:art==='k'?'#ffcd75':'#d8d4e2'});y+=art==='k'?(isTouch?13:10):(isTouch?12:8.5);}}
  if(S0.length>1)text('Seite '+(s+1)+' von '+S0.length+(isTouch?'   A: blättern':'   Pfeile: blättern'),128,oy+173,{size:4.5,align:'center',c:'#8a7aa0'});};
 const _lp=typeof continueGame==='function'?continueGame:null;}
