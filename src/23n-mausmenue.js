/* ---------------- Edo 20.12. 14:09: alle Listenmenüs mit der Maus bedienbar (drüberfahren wählt, Klick bestätigt): Händler-/Vogt-/Mira-Menü, Brennas Schmiede, Spielstände auf dem Titelbild, Inventar. Tasten gehen weiterhin. ---------------- */
{const klick=()=>pressed.a&&performance.now()-(MOUSE.clk||0)<150,
  liste=(w,n,h)=>{const y0=Math.round((PH-h)/2),i=Math.floor((MOUSE.y-(y0+18.5))/12);return MOUSE.x>=30&&MOUSE.x<226&&MOUSE.y>=y0&&MOUSE.y<y0+h?(i>=0&&i<n?i:-2):-1;},
  maus=(w,n,h,zu)=>{if(!MOUSE.on||isTouch)return false;const r=liste(w,n,h),moved=w.mx!==MOUSE.x||w.my!==MOUSE.y;w.mx=MOUSE.x;w.my=MOUSE.y;if(r>=0&&moved&&w.sel!==r){w.sel=r;w.msg='';sfx('cursor');}
   if(klick()&&!w.pa){if(r===-1){zu();pressed.a=false;sfx('confirm');return true;}if(r===-2)pressed.a=false;else w.sel=r;}return false;};
 const _mu=menuUpdate;menuUpdate=function(){const w=S.menu;if(w){const n=w.rows().length;if(maus(w,n,34+n*12+24,()=>{S.menu=null;}))return true;}return _mu();};
 const _fu=forgeUpdate;forgeUpdate=function(){const w=S.forge;if(w){const n=FORGE.length;if(maus(w,n,34+n*12+33,()=>{S.forge=null;}))return true;}return _fu();};
 /* Spielstände auf dem Titelbild */
 const _tu=titleUpdate;titleUpdate=function(){const T=TITLE;if(MOUSE.on&&!isTouch){const py=H-(LAYOUT==='wide'?58:66),sy=MOUSE.y+HUDH,k=Math.floor((sy-(py-2))/12),r=Math.abs(MOUSE.x-128)<104&&k>=0&&k<3&&sy<py+36?k:-1,moved=T.mx!==MOUSE.x||T.my!==MOUSE.y;T.mx=MOUSE.x;T.my=MOUSE.y;
   if(r>=0&&moved&&T.sel!==r){T.sel=r;T.del=0;sfx('cursor');}if(klick()){if(r<0)pressed.a=false;else T.sel=r;}}return _tu();};
 /* Inventar: Felder und der Umschalter Ausrüstung/Gepäck */
 const _pu=pauseUpdate;pauseUpdate=function(){if(MOUSE.on&&!isTouch){const oy=Math.max(0,Math.round((H-192)/2)),sy=MOUSE.y+HUDH,cx=Math.floor((MOUSE.x-14)/20),cy=Math.floor((sy-(oy+37))/18),inn=cx>=0&&cx<6&&cy>=0&&cy<3&&(MOUSE.x-14)%20<19&&(sy-(oy+37))%18<17,i=inn?cy*6+cx:-1,moved=G.mx!==MOUSE.x||G.my!==MOUSE.y;G.mx=MOUSE.x;G.my=MOUSE.y;
   if(i>=0&&moved&&G.inv!==i){G.inv=i;sfx('cursor');}
   if(klick()){if(i>=0)G.inv=i;else{pressed.a=false;if(MOUSE.x>=92&&MOUSE.x<138&&sy>=oy+22&&sy<oy+32){G.invPage=G.invPage?0:1;sfx('swap');}}}}return _pu();};}
/* Edo 20.12. 14:13: an der unteren Dungeonwand ragten Schal und Füsse unter der Mauerkante hervor. Die untere Wandreihe wird jetzt ganz über die Figuren gezeichnet, nicht nur ihre Oberkante. */
{const _wf=wallFront;wallFront=function(m){if(m.area!=='over'&&m.t&&m.t[11]){useBiome(mapBiome(m));for(let x=0;x<16;x++)if(m.t[11][x]==='#')drawTile(m,x,11,x*16,HUDH+176);}_wf(m);};}
