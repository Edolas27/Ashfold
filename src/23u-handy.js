/* ---------------- Edo 21.12. 10:22: Handyformat ----------------
   Handy quer: das Spiel füllt die ganze Bildhöhe (Breitformat), die Anzeige sitzt kompakt oben in den Seitenfeldern,
   die Knöpfe liegen darunter über den Seitenfeldern statt über dem Spielfeld. */
{const _hw=drawHUDWide;drawHUDWide=function(){if(!isTouch){_hw();return;}const P=S.p,L=-PX0+4,R=260,pb=PX0-6;
  const pr=Math.max(3,Math.floor(pb/9));for(let i=0;i<P.max/2;i++){const v=P.hp-i*2;g.drawImage(v>=2?HEARTF:v===1?HEARTH:HEARTE,L+(i%pr)*9,3+Math.floor(i/pr)*9);}
  let y=3+Math.ceil(P.max/2/pr)*9+3;const sp=pb>=58?2:1,Z=[];
  Z.push([SPR.rupee,String(P.rupees).padStart(3,'0'),'#f4f4f4',LW(SPR.rupee),LH(SPR.rupee)]);Z.push([SPR.key,'x'+P.keys,'#f4f4f4',5,7]);
  if(P.bow)Z.push([SPR.arrows,String(P.arrows).padStart(2,'0'),'#f4f4f4',8,8]);if(P.bombBag)Z.push([ITEMSPR.bombs,String(P.bombs).padStart(2,'0'),P.bsel==='bomb'?'#ffcd75':'#f4f4f4',8,8]);
  if(P.bossKey)Z.push([SPR.bossKey,'Boss','#ffcd75',6,8]);if(P.bottles)Z.push([null,'Fee '+(P.fairies||0)+'/'+P.bottles,'#f4c0f4',0,0]);
  Z.forEach((z,i)=>{const x=L+(i%sp)*Math.floor(pb/sp),yy=y+Math.floor(i/sp)*11;if(z[0])g.drawImage(z[0],x,yy,z[3],z[4]);text(z[1],x+(z[0]?10:0),yy+1,{size:6,c:z[2]});});
  const bx0=R+Math.max(0,(PX0-4-56)/2);[['A',swordIcon(P)],['B',bIcon(P)]].forEach(([lab,spr],i)=>{const bx=bx0+i*30,by=10;g.fillStyle='#1a1c2c';g.fillRect(bx,by,26,26);g.fillStyle='#57506e';g.fillRect(bx+1,by+1,24,24);g.fillStyle='#0b0a12';g.fillRect(bx+2,by+2,22,22);if(spr)g.drawImage(spr,bx+5,by+5,16,16);text(lab,bx+1,by-7,{size:5,c:lab==='A'?'#ef7d57':'#41a6f6'});});
  if(S.area==='dun'&&S.cx<70){const bx=R+Math.max(0,(PX0-4-36)/2),dx0=Math.floor(S.cx/10)*10;text(dx0===60?'Aschethron':dx0===50?'Sternwarte':dx0===40?'Frostbau':dx0===30?'Schmiede':dx0===20?'Höhlen':dx0===10?'Mühle':'Ruine',bx,42,{size:5,c:'#94b0c2',maxw:Math.max(20,256+PX0-bx-3)});
    for(let yy=0;yy<4;yy++)for(let x=0;x<3;x++){const k=(dx0+x)+','+yy;if(!DUN[k])continue;const vis=S.visited[k];g.fillStyle=vis?'#57506e':'#221d32';g.fillRect(bx+x*12,51+yy*9,11,8);if(S.cx===dx0+x&&S.cy===yy){g.fillStyle='#ffcd75';g.fillRect(bx+x*12+4,51+yy*9+3,3,2);}if(DUN[k].boss&&(vis||P.bossKey)){g.fillStyle='#c8453a';g.fillRect(bx+x*12+1,51+yy*9+1,2,2);}}}};}
/* ---------------- Edo 21.12. 10:38: Knöpfe dürfen nie ins Spielfeld (und damit in Textboxen) ragen ----------------
   Quer wird der freie Rand neben dem Spielfeld gemessen (Seitenfeld bzw. schwarzer Rand). Ist er schmaler als die Knopfgruppe (168 px),
   werden Steuerkreuz und Knöpfe samt ihren Abständen passend verkleinert (CSS zoom). Hochformat: Knöpfe liegen unter dem Bild, bleiben gross. */
(function(){if(typeof document==='undefined')return;let alt=-1;
 function mess(){try{if(!isTouch)return;const dpr=Math.min(window.devicePixelRatio||1,2),s=VS/dpr,hoch=innerHeight>innerWidth,rand=VX/dpr+(LAYOUT==='wide'?PX0*s:0);
   const k=hoch?1:Math.max(0.55,Math.min(1,(rand-2)/168)),kk=Math.round(k*100)/100;if(kk===alt)return;alt=kk;for(const id of ['stick','btnA','btnB','btnC','btnP','fs']){const e=document.getElementById(id);if(e)e.style.zoom=kk;}}catch(e){}}
 addEventListener('resize',()=>setTimeout(mess,0));setInterval(mess,500);mess();})();
