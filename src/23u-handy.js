/* ---------------- Edo 21.12. 10:22: Handyformat ----------------
   Handy quer: das Spiel füllt die ganze Bildhöhe (Breitformat), die Anzeige sitzt kompakt oben in den Seitenfeldern,
   die Knöpfe liegen darunter über den Seitenfeldern statt über dem Spielfeld. */
{const _hw=drawHUDWide;drawHUDWide=function(){if(!isTouch){_hw();return;}const P=S.p,L=-PX0+12,R=260,pb=PX0-16,Y0=7; /* 10:57: Anzeige eingerückt, runde Bildschirmecken schnitten das erste Herz an */
  const pr=Math.max(3,Math.floor(pb/9));for(let i=0;i<P.max/2;i++){const v=P.hp-i*2;g.drawImage(v>=2?HEARTF:v===1?HEARTH:HEARTE,L+(i%pr)*9,Y0+Math.floor(i/pr)*9);}
  let y=Y0+Math.ceil(P.max/2/pr)*9+3;const sp=pb>=52?2:1,Z=[];
  Z.push([SPR.rupee,String(P.rupees).padStart(3,'0'),'#f4f4f4',LW(SPR.rupee),LH(SPR.rupee)]);Z.push([SPR.key,'x'+P.keys,'#f4f4f4',5,7]);
  if(P.bow)Z.push([SPR.arrows,String(P.arrows).padStart(2,'0'),'#f4f4f4',8,8]);if(P.bombBag)Z.push([ITEMSPR.bombs,String(P.bombs).padStart(2,'0'),P.bsel==='bomb'?'#ffcd75':'#f4f4f4',8,8]);
  if(P.bossKey)Z.push([SPR.bossKey,'Boss','#ffcd75',6,8]);
  Z.forEach((z,i)=>{const cw=Math.floor(pb/sp),x=L+(i%sp)*cw,yy=y+Math.floor(i/sp)*11;if(z[0])g.drawImage(z[0],x,yy,z[3],z[4]);text(z[1],x+(z[0]?10:0),yy+1,{size:6,c:z[2],maxw:Math.max(8,cw-(z[0]?11:1))});});
  /* Edo 22.12. 17:33: «Fee x/y» bekommt eine eigene Zeile über die ganze Feldbreite, vorher ragte sie ins Spielfeld */
  if(P.bottles)text('Fee '+(P.fairies||0)+'/'+P.bottles,L,y+Math.ceil(Z.length/sp)*11+1,{size:6,c:'#f4c0f4',maxw:Math.max(12,pb-2)});
  const bx0=R+Math.max(0,(PX0-4-56)/2);[['A',swordIcon(P)],['B',bIcon(P)]].forEach(([lab,spr],i)=>{const bx=bx0+i*30,by=10;g.fillStyle='#1a1c2c';g.fillRect(bx,by,26,26);g.fillStyle='#57506e';g.fillRect(bx+1,by+1,24,24);g.fillStyle='#0b0a12';g.fillRect(bx+2,by+2,22,22);if(spr)g.drawImage(spr,bx+5,by+5,16,16);text(slotLab(lab),bx+1,by-7,{size:5,maxw:25,c:lab==='A'?'#ef7d57':'#41a6f6'});});
  if(S.area==='dun'&&S.cx<70){const bx=R+Math.max(0,(PX0-4-36)/2),dx0=Math.floor(S.cx/10)*10;text(dx0===60?'Aschethron':dx0===50?'Sternwarte':dx0===40?'Frostbau':dx0===30?'Schmiede':dx0===20?'Höhlen':dx0===10?'Mühle':'Ruine',bx,42,{size:5,c:'#94b0c2',maxw:Math.max(20,256+PX0-bx-3)});
    for(let yy=0;yy<4;yy++)for(let x=0;x<3;x++){const k=(dx0+x)+','+yy;if(!DUN[k])continue;const vis=S.visited[k];g.fillStyle=vis?'#57506e':'#221d32';g.fillRect(bx+x*12,51+yy*9,11,8);if(S.cx===dx0+x&&S.cy===yy){g.fillStyle='#ffcd75';g.fillRect(bx+x*12+4,51+yy*9+3,3,2);}if(DUN[k].boss&&(vis||P.bossKey)){g.fillStyle='#c8453a';g.fillRect(bx+x*12+1,51+yy*9+1,2,2);}}}};}
/* ---------------- Edo 21.12. 10:38 / 10:50: Knöpfe dürfen nie ins Spielfeld (und damit in Textboxen) ragen ----------------
   10:50 (Bild vom iPhone): die Knöpfe standen wegen des Sicherheitsabstands für Notch und runde Ecken zu weit innen und ragten über den Rand.
   Quer sitzen sie jetzt ganz aussen am Bildschirmrand (ohne diesen Abstand). Zusätzlich wird am echten Bildschirm nachgemessen:
   ragt trotzdem noch etwas ins Spielfeld, werden Steuerkreuz und Knöpfe schrittweise verkleinert, bis alles daneben liegt. */
/* Edo 21.12. 11:01 (Bild vom iPhone): die Tippfläche lag unter dem Knopf statt darauf. Ursache: die Verkleinerung per CSS «zoom» –
   Safari zeichnet damit den Knopf an einer Stelle und nimmt Berührungen an einer anderen an. Neu ohne zoom: Lage und Grösse jedes Knopfs
   werden als echte Pixelwerte gesetzt, Bild und Tippfläche sind damit dasselbe Rechteck. */
(function(){if(typeof document==='undefined')return;
 const $=id=>document.getElementById(id);let altKey='';
 /* Querformat, Masse in CSS-Pixel bei Grösse 1: [Breite, waagrecht(Seite,Wert), senkrecht(Seite,Wert)] */
 function plan(breit,h){const mitte=Math.round(h*0.43);return {stick:[140,'left',12,'bottom',20],btnA:[74,'right',10,'bottom',46],btnB:[74,'right',88,'bottom',12],btnC:[48,'right',100,'bottom',94],
   fs:breit?[46,'left',30,'top',mitte]:[46,'left',12,'top',14],btnP:breit?[46,'left',82,'top',mitte]:[46,'right',12,'top',14]};}
 const ALLE=['left','right','top','bottom','width','height'];
 const URS={};function merk(){for(const id of ['stick','btnA','btnB','btnC','fs','btnP','knob']){const e=$(id);if(e&&!URS[id]){URS[id]={};for(const p of ALLE)URS[id][p]=[e.style.getPropertyValue(p),e.style.getPropertyPriority(p)];}}}
 function leer(){for(const id in URS){const e=$(id);if(!e)continue;for(const p of ALLE){const [v,pr]=URS[id][p];if(v)e.style.setProperty(p,v,pr);else e.style.removeProperty(p);}e.style.removeProperty('zoom');}}
 function setz(k,breit,h){const P=plan(breit,h);for(const id in P){const e=$(id);if(!e)continue;const [w,sx,vx,sy,vy]=P[id],S=(p,v)=>e.style.setProperty(p,v,'important');e.style.removeProperty('zoom');
    for(const p of ['left','right','top','bottom'])S(p,'auto');S('width',Math.round(w*k)+'px');S('height',Math.round(w*k)+'px');S(sx,Math.round(vx*k)+'px');S(sy,(sy==='top'&&breit?Math.round(vy):Math.round(vy*k))+'px');}
   const kn=$('knob');if(kn){const S=(p,v)=>kn.style.setProperty(p,v,'important'),g=Math.round(50*k),o=Math.round((140*k-g)/2);S('width',g+'px');S('height',g+'px');S('left',o+'px');S('top',o+'px');}}
 function ragt(x0,x1){for(const id of ['stick','btnA','btnB','btnC','fs','btnP']){const e=$(id);if(!e)continue;const r=e.getBoundingClientRect();if(r.width<2)continue;const m=(r.left+r.right)/2;if(m<(x0+x1)/2?r.right>x0+0.5:r.left<x1-0.5)return true;}return false;}
 function mess(){try{if(!isTouch)return;const dpr=Math.min(window.devicePixelRatio||1,2),s=VS/dpr,hoch=innerHeight>innerWidth,breit=LAYOUT==='wide',rand=VX/dpr+(breit?PX0*s:0),x0=rand,x1=rand+256*s;
   const key=innerWidth+'x'+innerHeight+LAYOUT+(hoch?'h':'q')+(!!$('btnC'));if(key===altKey)return;altKey=key;
   merk();if(hoch){leer();return;}let k=Math.max(0.5,Math.min(1,(rand-2)/164));k=Math.round(k*100)/100;setz(k,breit,innerHeight);
   for(let n=0;n<14&&k>0.5&&ragt(x0,x1);n++){k=Math.round((k-0.04)*100)/100;setz(k,breit,innerHeight);}}catch(e){}}
 addEventListener('resize',()=>{altKey='';setTimeout(mess,0);});addEventListener('orientationchange',()=>{altKey='';setTimeout(mess,300);});setInterval(mess,500);mess();})();
/* ---------------- Edo 21.12. 11:06: Hinweis «Handy drehen», wenn man es hochkant hält ----------------
   Nur bei Touch und Hochformat. Zeigt ein gezeichnetes Handy, das sich ins Querformat dreht. Das Spiel geht dabei in die Pause.
   Wer trotzdem hochkant spielen will, tippt auf «Hochkant weiterspielen»; der Hinweis kommt dann erst nach erneutem Drehen wieder. */
(function(){if(typeof document==='undefined')return;
 const c=document.createElement('canvas');c.width=22;c.height=36;const x=c.getContext('2d');const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h);};
 R(2,0,18,36,'#16121a');R(0,2,22,32,'#16121a');R(2,1,18,34,'#5a5462');R(1,2,20,32,'#5a5462');R(2,2,18,32,'#928c9c');R(3,2,17,32,'#746e7e');R(3,4,16,27,'#1a1024');R(4,5,14,25,'#3f7a3a');R(4,5,14,8,'#2e5a2e');R(9,14,4,6,'#f4f4f4');R(9,20,4,3,'#c8453a');R(9,32,4,2,'#2a2630');R(8,2,6,1,'#2a2630');
 const st=document.createElement('style');st.textContent='#dreh{position:fixed;inset:0;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:#0b0a12f5;color:#ffe9c0;font-family:AshBody,serif;text-align:center;padding:24px;touch-action:none}'+
  '#dreh.an{display:flex}#dreh img{width:88px;height:144px;image-rendering:pixelated;animation:drehen 2.6s ease-in-out infinite}#dreh b{font-size:26px;font-weight:normal;color:#ffcd75;line-height:1.25}#dreh span{font-size:17px;color:#c2c8d4;line-height:1.35;max-width:300px}'+
  '#dreh button{font-family:AshBody,serif;font-size:16px;color:#c2c8d4;background:#2a2238;border:2px solid #5a4a72;padding:10px 16px;margin-top:10px}'+
  '@keyframes drehen{0%,25%{transform:rotate(0deg)}55%,85%{transform:rotate(-90deg)}100%{transform:rotate(0deg)}}';document.head.appendChild(st);
 const d=document.createElement('div');d.id='dreh';d.innerHTML='<img alt=""><b>Bitte dreh dein Handy</b><span>Ashfold spielt sich im Querformat. So ist das Bild grösser, und die Knöpfe liegen neben dem Spielfeld.</span><button type="button">Hochkant weiterspielen</button>';
 function bau(){if(d.parentNode)return;document.body.appendChild(d);d.querySelector('img').src=c.toDataURL();const bt=d.querySelector('button');const zu=e=>{e.preventDefault();e.stopPropagation();weg=true;d.classList.remove('an');};bt.addEventListener('pointerdown',zu);bt.addEventListener('click',zu);
  d.addEventListener('pointerdown',e=>{e.stopPropagation();});}
 let weg=false,an=false;
 function schau(){try{const hoch=innerHeight>innerWidth*1.05,soll=isTouch&&hoch&&!weg;if(!hoch)weg=false;if(soll===an)return;an=soll;bau();d.classList.toggle('an',soll);
   if(soll&&G.mode==='play'&&!S.cut&&!S.dialog)pressed.start=true;}catch(e){}}
 addEventListener('resize',()=>setTimeout(schau,50));addEventListener('orientationchange',()=>setTimeout(schau,300));setInterval(schau,600);})();
/* ---------------- Edo 21.12. 11:16: Titelbild auf dem Handy ohne Knöpfe ----------------
   Die Knöpfe sind im Titelbild ausgeblendet. Bedient wird durch Tippen: einen Stand antippen wählt ihn, den gewählten nochmals antippen startet.
   Unter der Liste steht «Löschen» zum Antippen (zweimal, wie bisher mit Sicherheitsfrage). */
(function(){if(typeof view==='undefined')return;let TIPP=null;
 view.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||G.mode!=='title')return;try{mouseGame(e);TIPP={x:MOUSE.x,y:MOUSE.y+HUDH};}catch(_){}});
 const _tu=titleUpdate;titleUpdate=function(){if(!isTouch){_tu();return;}const T=TITLE;if(T.sel==null)T.sel=0;const tp=TIPP;TIPP=null;pressed.a=false;pressed.start=false;pressed.b=false;pressed.c=false;pressed.up=false;pressed.down=false;
   if(tp){const py=H-(LAYOUT==='wide'?58:66),k=Math.floor((tp.y-(py-11))/15);
    if(Math.abs(tp.x-128)<118&&k>=0&&k<3){if(T.sel===k)pressed.a=true;else{T.sel=k;T.del=0;sfx('cursor');}}
    else if(slotInfo(T.sel)&&tp.x>=186&&tp.x<=250&&tp.y>=py-32&&tp.y<=py-13)pressed.c=true;
    else T.del=0;}
   _tu();};
 const _td=titleMenuDraw;titleMenuDraw=function(){_td();if(!isTouch)return;const T=TITLE,py=H-(LAYOUT==='wide'?58:66);if(slotInfo(T.sel||0)){const c=T.del?'rgba(255,120,110,.95)':'rgba(210,170,180,.7)';g.fillStyle='rgba(20,14,28,.6)';g.fillRect(192,py-29,54,12);g.fillStyle=c;g.fillRect(192,py-29,54,0.5);g.fillRect(192,py-17.5,54,0.5);g.fillRect(192,py-29,0.5,12);g.fillRect(245.5,py-29,0.5,12);text('Löschen',219,py-27,{size:5,align:'center',c});}};})();
