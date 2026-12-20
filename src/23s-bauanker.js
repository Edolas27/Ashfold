/* ---------------- Edo 20.12. 15:12/15:15: grosse Bauten in die Umgebung einbinden (Punkt 1 und 2) ----------------
   1) Die Bilder bringen keinen eigenen Hintergrund mehr mit; Wald und Boden kommen von der Karte.
   2) Jeder Bau wird verankert: weicher Schlagschatten am Boden, Grasbüschel und Steinchen, die den Sockel überlappen. */
function bauSchatten(cx,cy,rx,ry){g.save();g.fillStyle='rgba(10,14,10,.30)';for(let k=0;k<3;k++){g.beginPath();g.ellipse(Math.round(cx)+2,Math.round(cy)+1,rx+2-k*2,ry+1.5-k,0,0,7);g.fill();}g.restore();}
const BAUGRAS={};
function bauGrasBild(bio){if(BAUGRAS[bio])return BAUGRAS[bio];const F={wald:['#1c3a22','#2e5a2e','#3f7a3a','#5a9a48'],moor:['#2a3220','#48522c','#6a7038','#8a8c4a'],frost:['#6a8a9a','#a8c8d8','#d8ecf4','#ffffff'],schlacke:['#2a2024','#4a3a3a','#6a5248','#8a6a58']}[bio]||['#1e4a24','#34702e','#4c9a3c','#74c058'];
  const c=F.map(hx3);return BAUGRAS[bio]=[0,1,2,3].map(v=>pixArt(16,12,(i,j)=>{const H=[[3,7,5,9,4,8,6,3],[6,4,9,5,8,3,7,5],[4,9,6,3,7,5,9,4],[8,5,3,7,4,9,5,7]][v],h=H[i>>1]+((i&1)?-1:0),y=11-j;if(y>=h)return null;if(v===3&&i>10&&y<3)return hx3(y===2?'#8a8692':'#5a5462');return y===h-1?c[3]:y>h-4?c[2]:(i&1)?c[1]:c[0];}));}
function bauGras(x0,x1,yBase,seed){const B=bauGrasBild(typeof mapBiome==='function'?mapBiome(S.map):'');let k=seed||0;for(let x=x0;x<x1;){k=(k*29+11)%97;const v=k%4,lu=k%5;if(lu!==0)g.drawImage(B[v],Math.round(x),Math.round(yBase-4+(k%3)),8,6);x+=5+(k%7);}}
