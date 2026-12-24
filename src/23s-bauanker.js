/* ---------------- Edo 20.12. 15:12/15:15: grosse Bauten in die Umgebung einbinden (Punkt 1 und 2) ----------------
   1) Die Bilder bringen keinen eigenen Hintergrund mehr mit; Wald und Boden kommen von der Karte.
   2) Jeder Bau wird verankert: weicher Schlagschatten am Boden, Grasbüschel und Steinchen, die den Sockel überlappen. */
function bauSchatten(cx,cy,rx,ry){g.save();g.fillStyle='rgba(10,14,10,.30)';for(let k=0;k<3;k++){g.beginPath();g.ellipse(Math.round(cx)+2,Math.round(cy)+1,rx+2-k*2,ry+1.5-k,0,0,7);g.fill();}g.restore();}
const BAUGRAS={};
function bauGrasBild(bio){if(BAUGRAS[bio])return BAUGRAS[bio];const F={wald:['#1c3a22','#2e5a2e','#3f7a3a','#5a9a48'],moor:['#2a3220','#48522c','#6a7038','#8a8c4a'],frost:['#6a8a9a','#a8c8d8','#d8ecf4','#ffffff'],schlacke:['#2a2024','#4a3a3a','#6a5248','#8a6a58'],grab:['#2e2a36','#4a4456','#6a6278','#8c8498']/* Edo 24.12. 16:54: im Tal der Fürsten kein grünes Gras, sondern aschgrau-violett wie der Boden dort */}[bio]||['#1e4a24','#34702e','#4c9a3c','#74c058'];
  const c=F.map(hx3);return BAUGRAS[bio]=[0,1,2,3].map(v=>pixArt(16,12,(i,j)=>{const H=[[3,7,5,9,4,8,6,3],[6,4,9,5,8,3,7,5],[4,9,6,3,7,5,9,4],[8,5,3,7,4,9,5,7]][v],h=H[i>>1]+((i&1)?-1:0),y=11-j;if(y>=h)return null;if(v===3&&i>10&&y<3)return hx3(y===2?'#8a8692':'#5a5462');return y===h-1?c[3]:y>h-4?c[2]:(i&1)?c[1]:c[0];}));}
function bauGras(x0,x1,yBase,seed){const B=bauGrasBild(typeof mapBiome==='function'?mapBiome(S.map):'');let k=seed||0;for(let x=x0;x<x1;){k=(k*29+11)%97;const v=k%4,lu=k%5;if(lu!==0)g.drawImage(B[v],Math.round(x),Math.round(yBase-4+(k%3)),8,6);x+=5+(k%7);}}
/* ---------------- Edo 20.12. 15:41: Blasebälge am Hochofen neu ----------------
   Schmiedebalg von vorn: Bodenbrett, Lederbalg mit drei Falten (zieht sich wie eine Ziehharmonika), beschlagenes Deckbrett mit Griffbügel, Messingdüse zum Ofen.
   k = 0 zusammengedrückt … 1 ganz aufgezogen. Alles auf halbe Pixel gerastert wie die übrige Grafik. */
function blasebalg(cx,by,k,s){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x*2)/2,Math.round(y*2)/2,w,h);},O='#1a1216',h=Math.round((5+k*11)*2)/2,top=by-2.5-h;
  // Düse (zum Ofen hin), sitzt am Bodenbrett
  for(let i=0;i<7;i++){const d=2-i*0.25;R(cx+s*(11+i)-(s<0?1:0),by-3.5-d/2-0.5,1,d+1,O);}for(let i=0;i<6;i++){const d=2-i*0.25;R(cx+s*(11+i)-(s<0?1:0),by-3.5-d/2,1,d,i%3===1?'#fff0b0':'#d8a23a');}
  // Bodenbrett
  R(cx-12.5,by-3,25,3.5,O);R(cx-12,by-2.5,24,2.5,'#6a4424');R(cx-12,by-2.5,24,0.5,'#a8703a');R(cx-12,by-0.5,24,0.5,'#3e2612');
  // Lederbalg: drei Falten, jede Falte oben hell (Kante), unten dunkel (Tal)
  const n=3,fh=h/n;for(let y=0;y<h;y+=0.5){const u=(y%fh)/fh,aus=Math.sin(u*Math.PI)*(1+k*1.5),w=9.5+aus,yy=top+2.5+y;R(cx-w-0.5,yy,w*2+1,0.5,O);const c=u<0.18?'#c8703a':u<0.5?'#a04e28':u<0.82?'#7a3420':'#4a1e12';R(cx-w,yy,w*2,0.5,c);R(cx-w,yy,1,0.5,u<0.5?'#e09050':'#a04e28');R(cx+w-1.5,yy,1.5,0.5,'#4a1e12');}
  for(let f=1;f<n;f++)R(cx-9.5,top+2.5+f*fh-0.5,19,0.5,'#2e120c');
  // Deckbrett mit Eisenbeschlag
  R(cx-12.5,top-0.5,25,3.5,O);R(cx-12,top,24,2.5,'#8a5a30');R(cx-12,top,24,0.5,'#d09a54');R(cx-12,top+2,24,0.5,'#4e3018');for(const x of [-10,-5,0,5,10])R(cx+x-0.5,top+1,1,0.5,'#c8ccd8');R(cx-12,top,1,2.5,'#5a5462');R(cx+11,top,1,2.5,'#5a5462');
  // Griffbügel und Zugkette nach oben
  R(cx-4.5,top-3.5,9,1.5,O);R(cx-4,top-3,8,0.5,'#b4b0c0');R(cx-4.5,top-3,1.5,3,O);R(cx+3,top-3,1.5,3,O);R(cx-4,top-2.5,0.5,2.5,'#746e7e');R(cx+3.5,top-2.5,0.5,2.5,'#746e7e');
  for(let y=top-5;y>by-36;y-=2){R(cx-0.5,y,1,1,'#3a3640');R(cx-0.5,y+1,1,0.5,'#8a8692');}}
