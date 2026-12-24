/* ---------------- Geheime Zusatzszene im Abspann (Edo 24.12. 18:10/18:13) ----------------
   Wer auf dem Ende-Bild 27 Sekunden nichts drückt: Es wird dunkel, Kael läuft ins Bild, winkt und bedankt sich. Jede Taste beendet sie. */
var GEHEIM={t0:0,an:0,test:0,wink:null};
function geheimWink(){if(GEHEIM.wink)return GEHEIM.wink;const src=HEROA.down[0],W=src.width,k=W/32,out=[];
  for(const f of [0,1]){const c=document.createElement('canvas');c.width=W;c.height=src.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(src,0,0);x.scale(k,k);
    const p=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
    x.clearRect(22,19,10,10);                     /* hängender rechter Arm weg */
    const R=[];for(let y=18;y>=14;y--)R.push([22+Math.round((18-y)*0.5),y,'a']);       /* Oberarm schräg von der Schulter weg */
    for(let y=13;y>=9;y--)R.push([24+(f?Math.round((13-y)*0.6):0),y,'a']);               /* Unterarm, kippt beim Winken */
    const hx=24+(f?3:0);R.push([hx,8,'g'],[hx,7,'g'],[hx,6,'h']);
    for(const [a,b] of R)p('#10142a',a-1,b-1,5,3);
    for(const [a,b,k] of R){if(k==='a'){p(HC.jac,a,b,3,1);p(HC.jacH,a,b,1,1);p(HC.jacL,a+2,b,1,1);}else if(k==='g')p(HC.glove,a,b,3,1);else{p(SKN.b,a,b,3,1);p('#f2c79a',a,b,1,1);}}
    p(HC.trim,24+(f?2:0),9,3,1);
    out.push(c);}
  return GEHEIM.wink=out;}
{const _de=drawEnd;drawEnd=function(){
  const jetzt=performance.now()/1000;
  if(!GEHEIM.t0||jetzt-GEHEIM.zuletzt>1)GEHEIM.t0=jetzt;GEHEIM.zuletzt=jetzt;
  if(!GEHEIM.test&&(G.ngpAsk||Object.keys(keys).some(k=>keys[k])||Object.keys(pressed).some(k=>pressed[k])))GEHEIM.t0=jetzt;
  const s=GEHEIM.test||(jetzt-GEHEIM.t0-27);
  if(s<=0){GEHEIM.an=0;_de();return;}
  GEHEIM.an=1;const a=Math.min(1,s/2.5),t=animT;
  if(a<1)_de();else drawScene(true);
  g.save();g.globalAlpha=a;
  g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(12,9,24,.93)';g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();
  const my=H*0.5;
  /* Glut im Wind: 27 Funken */
  for(let i=0;i<27;i++){const q=((t*0.05*(1+(i%5)*0.3)+i*0.137)%1),x=-10+q*280,y=my-56+((i*53)%104)+Math.sin(t*0.9+i)*5;g.globalAlpha=a*(0.25+0.5*Math.sin(q*Math.PI));g.fillStyle=i%4?'#ef7d57':'#ffcd75';g.fillRect(Math.round(x*2)/2,Math.round(y*2)/2,i%3?0.5:1,i%3?0.5:1);}
  g.globalAlpha=a;
  /* Kael: läuft von links herein (2 bis 5.5 s), dreht sich zum Spieler, winkt */
  const Z=3,T0=2,T1=5.5,ziel=128;
  if(s>T0){const k=Math.min(1,(s-T0)/(T1-T0)),kx=-30+(ziel+30)*k,geht=k<1,dir=geht?'right':'down';
    const winkt=s>T1+0.6,img=geht?HEROA.right[Math.floor((s-T0)*7)%4]:winkt?geheimWink()[Math.floor((s-T1)*3.2)%2]:HEROA.down[0];
    const lg=g.createRadialGradient(kx,my+2,4,kx,my+2,70);lg.addColorStop(0,'rgba(255,205,117,.16)');lg.addColorStop(1,'rgba(255,205,117,0)');g.fillStyle=lg;g.fillRect(kx-70,my-68,140,140);
    g.save();g.translate(Math.round(kx),Math.round(my+24));g.scale(Z,Z);
    g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,-0.5,6,1.8,0,0,6.3);g.fill();
    const sw=HC.ohne;HC.ohne=0;drawScarf(-8,-16,dir,geht);HC.ohne=sw;
    g.drawImage(img,-8,-16,16,16);g.restore();}
  const a2=Math.max(0,Math.min(1,(s-T1-1)/1.5)),a3=Math.max(0,Math.min(1,(s-T1-3.5)/1.5));
  if(a2>0.02){g.globalAlpha=a2;text('«Du bist geblieben.»',128,my-46,{size:7,align:'center',c:'#fff6d0'});}
  if(a3>0.02){g.globalAlpha=a3;text('«Danke fürs Spielen!»',128,my+34,{size:6,align:'center',c:'#e8e0f0'});}
  g.restore();};}
/* Die erste Taste während der Szene holt nur das Ende-Bild zurück, sie löst dort noch nichts aus. */
{const _u=update;update=function(dt){if(G.mode==='end'&&GEHEIM.an&&!GEHEIM.test&&Object.keys(pressed).some(k=>pressed[k])){for(const k in pressed)pressed[k]=false;GEHEIM.t0=performance.now()/1000;GEHEIM.an=0;return;}_u(dt);};}
