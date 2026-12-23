/* ---------------- Titelbildschirm ---------------- */
const GLYPH={A:['.####.','##..##','##..##','######','##..##','##..##','##..##','##..##'],S:['.#####','##....','##....','.####.','....##','....##','....##','#####.'],
 H:['##..##','##..##','##..##','######','##..##','##..##','##..##','##..##'],F:['######','##....','##....','#####.','##....','##....','##....','##....'],
 O:['.####.','##..##','##..##','##..##','##..##','##..##','##..##','.####.'],L:['##....','##....','##....','##....','##....','##....','##....','######'],
 D:['#####.','##..##','##..##','##..##','##..##','##..##','##..##','#####.']};
const LOGO=(()=>{const word='ASHFOLD',S=6,gw=6,gh=8,gap=2;const wpx=(word.length*(gw+gap)-gap)*S+12,hpx=gh*S+12;const [c,x]=cnv(wpx,hpx);
  const grad=['#fff6c8','#ffe08a','#ffc860','#ffa640','#f47a30','#e0582a','#c03a22','#8a2418'];
  for(let k=0;k<word.length;k++){const gl=GLYPH[word[k]];for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)if(gl[j][i]==='#'){const X=6+(k*(gw+gap)+i)*S,Y=6+j*S;
    px(x,grad[j],X,Y,S,S);if(j===0||gl[j-1][i]!=='#')px(x,'#fffbe8',X,Y,S,2);if(i===0||gl[j][i-1]!=='#')px(x,shadeHex(grad[j],1.12),X,Y,1,S);if(j===gh-1||gl[j+1][i]!=='#')px(x,shadeHex(grad[j],0.65),X,Y+S-2,S,2);}}
  outline(x,wpx,hpx);outline(x,wpx,hpx);c._hd=true;return c;})();
const TITLE={emb:[],smoke:[],t0:0};
for(let i=0;i<60;i++)TITLE.emb.push({x:Math.random(),y:Math.random(),s:Math.random(),p:Math.random()*6.28});
for(let i=0;i<14;i++)TITLE.smoke.push({k:i/14,p:Math.random()*6.28});
function ridge(x0,x1,base,amp,seed,col,freq){const r=rng(seed);const pts=[];let v=0;for(let xx=x0;xx<=x1;xx+=4){v=v*0.6+(r()-.5)*amp*0.8;pts.push([xx,base+Math.sin(xx*freq+seed)*amp+v]);}
  g.fillStyle=col;g.beginPath();g.moveTo(x0,H+5);for(const [a,b] of pts)g.lineTo(a,Math.round(b*2)/2);g.lineTo(x1,H+5);g.closePath();g.fill();}
let LOGO_F=null;
function makeFontLogo(){const FS=72,txt='Ashfold';MCTX.font=`${FS}px ${FONT_T}`;const m=MCTX.measureText(txt);const asc=Math.ceil(m.actualBoundingBoxAscent),des=Math.ceil(m.actualBoundingBoxDescent);
  const pad=14,w=Math.ceil(m.width)+pad*2,h=asc+des+pad*2+8;const [c,x]=cnv(w,h);x.font=`${FS}px ${FONT_T}`;x.textBaseline='alphabetic';const bx=pad,by=pad+asc;
  // Extrusion nach unten
  const ext=['#3a0a10','#5a1418','#7a1e1e'];for(let k=8;k>=1;k--){x.fillStyle=ext[Math.min(2,Math.floor((8-k)/3))];x.fillText(txt,bx,by+k);}
  // dicke Kontur
  x.fillStyle='#1a0606';for(const [dx,dy] of [[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,-3],[-3,3],[3,3],[-4,2],[4,2],[0,10],[-3,9],[3,9]])x.fillText(txt,bx+dx,by+dy);
  const gr=x.createLinearGradient(0,by-asc,0,by+des);gr.addColorStop(0,'#fffbe6');gr.addColorStop(0.28,'#ffe08a');gr.addColorStop(0.55,'#ffb04a');gr.addColorStop(0.8,'#e8603a');gr.addColorStop(1,'#a8303a');
  x.fillStyle=gr;x.fillText(txt,bx,by);
  // Glanzkante oben
  // harte Pixelkanten
  const id=x.getImageData(0,0,w,h),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;x.putImageData(id,0,0);
  c._hd=true;return c;}
function getLogo(){if(LOGO_F)return LOGO_F;try{if(document.fonts&&document.fonts.check(`20px ${FONT_T}`)&&document.fonts.status==='loaded'){LOGO_F=makeFontLogo();return LOGO_F;}}catch(e){}return LOGO;}
function drawTitle(){const LG=getLogo();const L=-PX0,R=W-PX0,hz=Math.round(H*0.6);const t=animT;drawScene(false);
  // Logo
  const ly=LAYOUT==='wide'?14:18;const lw=LW(LG),lh=LH(LG);const lx=128-lw/2;
  const lg=g.createRadialGradient(128,ly+lh/2,6,128,ly+lh/2,lw*0.7);lg.addColorStop(0,`rgba(255,140,60,${0.28+0.06*Math.sin(t*2)})`);lg.addColorStop(1,'rgba(255,100,40,0)');g.fillStyle=lg;g.fillRect(128-lw,ly-lh,lw*2,lh*3);
  g.save();g.globalAlpha=0.55;g.drawImage(blackOf(LG),lx+2,ly+3);g.restore();g.drawImage(LG,lx,ly);

  // Banner
  const by=ly+lh+6,bw=150,bx=128-bw/2;g.fillStyle='#1a1c2c';g.beginPath();g.moveTo(bx-8,by-1);g.lineTo(bx+bw+8,by-1);g.lineTo(bx+bw+2,by+8);g.lineTo(bx+bw+8,by+17);g.lineTo(bx-8,by+17);g.lineTo(bx-2,by+8);g.closePath();g.fill();
  g.fillStyle='#7a2230';g.fillRect(bx,by,bw,16);g.fillStyle='#9a2a36';g.fillRect(bx,by,bw,7);g.fillStyle='#ffcd75';g.fillRect(bx,by+0.5,bw,0.5);g.fillRect(bx,by+15,bw,0.5);
  text('Das Erbe der Aschewanderer',128,by+8,{size:6,align:'center',c:'#ffe9c0',mid:1,k:0.9});

  // Start
  titleMenuDraw();
  
  }
function uiBox(x,y,w,h,title){g.fillStyle='rgba(6,4,12,.6)';g.fillRect(x+1.5,y+2,w,h);g.fillStyle='#120e1c';g.fillRect(x,y,w,h);g.fillStyle='#3a2e4a';g.fillRect(x,y,w,0.5);g.fillRect(x,y+h-0.5,w,0.5);g.fillRect(x,y,0.5,h);g.fillRect(x+w-0.5,y,0.5,h);
  g.fillStyle='#1c1628';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='#b8862c';for(const [cx,cy] of [[x,y],[x+w-1.5,y],[x,y+h-1.5],[x+w-1.5,y+h-1.5]])g.fillRect(cx,cy,1.5,1.5);
  if(title){const tw2=tw(title,6)+8;g.fillStyle='#120e1c';g.fillRect(x+6,y-6,tw2,11);g.fillStyle='#b8862c';g.fillRect(x+6,y-6,tw2,0.5);g.fillRect(x+6,y+4.5,tw2,0.5);text(title,x+10,y-6,{size:6,c:'#ffcd75',sh:false});}}
function drawPause(){g.fillStyle='rgba(8,6,16,.99)';g.fillRect(-PX0,0,W,H);tlCover(-PX0,0,W,H,1);const P=S.p;const oy=Math.max(0,Math.round((H-192)/2));
  text('Pause',128,oy+4,{size:12,align:'center',c:'#ffcd75'});
  g.fillStyle='#b8862c';g.fillRect(70,oy+19,40,0.5);g.fillRect(146,oy+19,40,0.5);g.fillRect(108,oy+18.5,1.5,1.5);g.fillRect(146.5,oy+18.5,1.5,1.5);
  // Ausrüstung
  uiBox(10,oy+30,128,64,G.invPage?'Gepäck':'Ausrüstung');text((isTouch?'⇄':'Q')+': '+(G.invPage?'Ausrüstung':'Gepäck'),134,oy+25.5,{size:4.5,k:0.7,align:'right',c:'#8a7aa0'});
  const inv=G.invPage?bagList(P):[[P.sword,swordIcon(P)||SPR.sword,P.swordLv>1?'St.'+P.swordLv:''],[P.bow,SPR.bow,P.bow?String(P.arrows):''],[P.hook,ITEMSPR.hook,''],[P.bombBag,ITEMSPR.bombs,P.bombBag?String(P.bombs):''],[P.fire,ITEMSPR.fire,''],[P.pegasus,ITEMSPR.pegasus,''],
    [P.mirror,ITEMSPR.mirror,''],[P.own&&P.own.shield,SPR.shield,''],[P.own&&P.own.boots,SPR.boots,''],[P.own&&P.own.lantern,SPR.lantern,''],[P.own&&P.own.lucky,SPR.amulet,''],[P.armor,(typeof RUEST_B!=='undefined'&&RUEST_B[P.armor])||SPR.shield,''],
    [P.bottles>0,ITEMSPR.bottle,P.bottles?(P.fairies||0)+'/'+P.bottles:''],[true,ITEMSPR.hpiece,(P.hpieces?((P.hpieces%4)||4):0)+'/4'],[P.shards>0,ITEMSPR.shard,P.shards?Math.min(3,P.shards)+'/3':''],[P.kohle,ITEMSPR.kohle,''],[P.keys>0,SPR.key,P.keys>0?'x'+P.keys:''],[P.bossKey,SPR.bossKey,'']];
  inv.forEach(([has,sp,lab],i)=>{const x=15+(i%6)*20,y=oy+38+Math.floor(i/6)*18;if(i===(G.inv==null?1:G.inv)){g.fillStyle='#ffcd75';g.fillRect(x-1.5,y-1.5,20,19);}if(!G.invPage&&EQUIP[i]&&EQUIP[i]===P.bsel&&has){g.fillStyle='#41a6f6';g.fillRect(x-0.5,y+16,18,1.5);}if(accAt(i)&&has){if(P.acc&&P.acc.includes(accAt(i))){g.fillStyle='#7be07b';g.fillRect(x-0.5,y+16,18,1.5);}}g.fillStyle=has?'#2c2440':'#17121f';g.fillRect(x,y,17,16);g.fillStyle=has?'#4a3e64':'#241c30';g.fillRect(x,y,17,0.5);g.fillRect(x,y,0.5,16);
    if(has){const sc=Math.min(1,13/Math.max(LW(sp),LH(sp)));const w=LW(sp)*sc,h=LH(sp)*sc;g.drawImage(sp,Math.round((x+7-w/2)*2)/2,Math.round((y+7-h/2)*2)/2,w,h);}
    else{g.fillStyle='#2a2238';g.fillRect(x+7,y+6,3,3);}
    if(lab)text(lab,x+17,y+(BIGTXT?9:10),BIGTXT?{size:4.5,align:'right',c:'#f4f4f4',k:0.74,maxw:17}:{size:4.5,align:'right',c:'#f4f4f4'});}); /* Edo 22.12. 17:33: bei grosser Schrift (Handy) ragten die Zahlen ins Nachbarfeld */
  // Ruine
  const dx0=S.area==='dun'?Math.floor(S.cx/10)*10:0,mr=dx0===10?4:3,mh=mr===4?12.5:17;uiBox(146,oy+30,100,64,(S.area!=='dun'&&S.flags['q:mira1'])?'Karte':dx0===70?'Haus':dx0===60?'Aschethron':dx0===50?'Sternwarte':dx0===40?'Frostbau':dx0===30?'Schmiede':dx0===20?'Höhlen':dx0===10?'Mühle':'Ruine');
  for(let y=0;y<mr;y++)for(let x=0;x<3;x++){const k=(dx0+x)+','+y;if(!DUN[k])continue;const rx=160+x*24,ry=oy+38+y*mh;const vis=S.visited[k];
    g.fillStyle=vis?'#4a3e64':'#2a2238';g.fillRect(rx,ry,20,mh-3);g.fillStyle=vis?'#6a5a88':'#342a44';g.fillRect(rx,ry,20,0.5);if(!vis){g.fillStyle='#3a3050';g.fillRect(rx+9,ry+mh/2-2.5,2,2);}
    if(S.area==='dun'&&S.cx===dx0+x&&S.cy===y&&Math.floor(animT*3)%2){g.fillStyle='#ffcd75';g.fillRect(rx+8,ry+mh/2-3.5,4,4);}
    if(DUN[k].boss&&(vis||P.bossKey)){g.fillStyle='#c8453a';g.fillRect(rx+1.5,ry+1.5,3,3);}}
  /* Edo 22.12. 11:36: Die Steuerung steht jetzt in den Einstellungen (eigener Reiter). Hier steht stattdessen die Beschreibung des gewählten Gegenstands. */
  uiBox(10,oy+102,236,44,'Beschreibung');
  if(S.area!=='dun'&&S.flags['q:mira1'])drawWorldMap(oy);
  {const inf=invInfo().map(x=>typeof x==='string'?x.replace(/J\/A/g,isTouch?'A':'Klick oder J'):x);text(inf[0],16,oy+111,{size:5.5,c:inf[2],k:0.78});if(inf[1])text(inf[1],16,oy+123,{size:5.5,c:'#c8c5d2',k:0.78});}
  /* Edo 23.12.: echte Spielzeit statt Tagesuhr; links der Tauschgegenstand */text('Spielzeit '+(typeof zeitText==='function'?zeitText():'–'),246,oy+170,{size:5,align:'right',c:'#8a7aa0'});if(typeof tsPause==='function')tsPause(oy);}
function drawOver(){g.fillStyle='rgba(20,4,10,.88)';g.fillRect(-PX0,0,W,H);tlCover(-PX0,0,W,H,0.9);text('Game Over',128,80,{size:16,align:'center',c:'#c8453a'});
  if(Math.floor(animT*2)%2)text(isTouch?'Tippen: weiter':'Enter: weiter',128,124,{size:8,align:'center'});}
function render(){TXT.length=0;tlBegin();g.setTransform(2,0,0,2,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.translate(PX0,0);drawPanels();
  if(G.mode==='title')drawTitle();
  else if(G.mode==='end')drawEnd();
  else if(S.cut&&S.cut.prolog)drawProlog();else if(S.cut&&S.cut.pano)drawPano();else if(S.cut&&S.cut.blend>0&&S.cut.blend<1)drawBlend();else{drawPlay();if(G.mode==='pause')drawPause();if(G.mode==='over')drawOver();}
  drawReticle();blit();}

/* ---- Titel-/Abspann-Landschaft im Spiel-Pixelstil ---- */
const SCPAL={dusk:['#0e0a1c','#140a18','#1c0f20','#24102a','#2a1230','#2c1636','#3a1a40','#4a1c42','#5d275d','#6a2a52','#7a2e4e','#8a3048','#a83c48','#c04a44','#d85a38','#e8703a','#ef7d57','#f49a5a','#ffb070','#ffcd75','#ffe6a0','#fff6d0','#33203c','#45304e','#5a3a58'],
  dawn:['#1c2036','#232a44','#2a2442','#2c4a86','#3a3258','#3b5dc9','#4a4070','#4a4472','#5a74b8','#6a6898','#6f8cc4','#8a86b8','#8aa0d0','#a8b4dc','#c8c0d8','#e8b8a8','#f2b89a','#ffc890','#ffd890','#ffe8b0','#fff6d8','#fffbe8','#3a4a6a','#56607e','#7a7aa0']};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const SCCACHE={};
function pxify(dn){const w=buf.width,h=buf.height;const id=g.getImageData(0,0,w,h),d=id.data;
  const pal=SCPAL[dn?'dawn':'dusk'].map(c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]);
  const memo=new Map();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;const th=(BAYER[(y&3)*4+(x&3)]/16-0.5)*34;
    const r=Math.max(0,Math.min(255,d[i]+th)),gg=Math.max(0,Math.min(255,d[i+1]+th)),b=Math.max(0,Math.min(255,d[i+2]+th));
    const key=(r>>2)<<12|(gg>>2)<<6|(b>>2);let best=memo.get(key);
    if(best===undefined){let bd=1e9;best=0;for(let k=0;k<pal.length;k++){const p=pal[k];const dr=r-p[0],dg=gg-p[1],db=b-p[2];const dd=dr*dr*0.3+dg*dg*0.59+db*db*0.11;if(dd<bd){bd=dd;best=k;}}memo.set(key,best);}
    const p=pal[best];d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=255;}
  const [c,x]=cnv(w,h);x.putImageData(id,0,0);c._hd=true;return c;}
function sceneStatic(dn){const L=-PX0,R=W-PX0,hz=Math.round(H*0.6);
  const sky=g.createLinearGradient(0,0,0,hz);
  if(dn){sky.addColorStop(0,'#2c4a86');sky.addColorStop(0.45,'#6f8cc4');sky.addColorStop(0.8,'#f2b89a');sky.addColorStop(1,'#ffd890');}
  else{sky.addColorStop(0,'#120a24');sky.addColorStop(0.45,'#3a1a40');sky.addColorStop(0.8,'#8a3048');sky.addColorStop(1,'#e8703a');}
  g.fillStyle=sky;g.fillRect(L,0,W,hz+2);g.fillStyle=dn?'#ffd890':'#e8703a';g.fillRect(L,hz,W,H-hz);
  const sx=186,sy=dn?hz-42:hz-6;
  const sg=g.createRadialGradient(sx,sy,2,sx,sy,dn?90:75);
  if(dn){sg.addColorStop(0,'rgba(255,252,225,.95)');sg.addColorStop(0.15,'rgba(255,225,150,.6)');sg.addColorStop(0.5,'rgba(255,190,120,.2)');sg.addColorStop(1,'rgba(255,190,120,0)');}
  else{sg.addColorStop(0,'rgba(255,230,160,.95)');sg.addColorStop(0.15,'rgba(255,170,90,.7)');sg.addColorStop(0.5,'rgba(240,100,60,.25)');sg.addColorStop(1,'rgba(240,100,60,0)');}
  g.fillStyle=sg;g.fillRect(sx-95,sy-95,190,190);
  if(dn){for(let i=0;i<12;i++){const a=i/12*Math.PI*2+0.1;g.fillStyle='rgba(255,236,190,.09)';g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a-0.07)*170,sy+Math.sin(a-0.07)*170);g.lineTo(sx+Math.cos(a+0.07)*170,sy+Math.sin(a+0.07)*170);g.fill();}}
  // Sonnenscheibe in Pixelreihen
  const disc=(cx,cy,r,col)=>{g.fillStyle=col;for(let yy=-r;yy<=r;yy+=0.5){const w=Math.sqrt(Math.max(0,r*r-yy*yy));g.fillRect(Math.round((cx-w)*2)/2,cy+yy,Math.round(w*4)/2,0.5);}};
  disc(sx,sy,dn?12:13,dn?'#ffe8b0':'#ffe6a0');disc(sx-2.5,sy-2.5,8,dn?'#fffbe8':'#fff6d0');
  if(!dn)for(let i=0;i<4;i++){g.fillStyle='#7a2e4e';g.fillRect(sx-22,sy-8+i*5,44,1.5);}
  if(dn)for(let i=0;i<6;i++){const cx=L+((i*71+17)%(W+40))-20,cy=14+(i*23)%54,w2=20+(i%3)*8;g.fillStyle='#ffe8b0';g.fillRect(cx-w2,cy,w2*2,3);g.fillRect(cx-w2*0.7,cy-1.5,w2*1.3,1.5);g.fillStyle='#fffbe8';g.fillRect(cx-w2*0.6,cy-1.5,w2*0.8,1);g.fillStyle='#e8b8a8';g.fillRect(cx-w2+2,cy+3,w2*2-4,1);}
  // Bergketten mit Lichtkante
  const ridgeLit=(base,amp,seed,col,freq,lit)=>{ridge(L-10,R+10,base,amp,seed,col,freq);const r=rng(seed);let v=0;g.fillStyle=lit;for(let xx=L-10;xx<=R+10;xx+=4){v=v*0.6+(r()-.5)*amp*0.8;const yy=base+Math.sin(xx*freq+seed)*amp+v;g.fillRect(xx,Math.round(yy*2)/2,4,1);}};
  ridgeLit(hz-34,10,3,dn?'#8a86b8':'#6a2a52',0.03,dn?'#c8c0d8':'#a83c48');
  ridgeLit(hz-18,8,8,dn?'#6a6898':'#4a1c42',0.05,dn?'#a8b4dc':'#7a2e4e');
  // Ruine mit Mauerwerk
  const rx=206,ry=hz+8;const rc=dn?'#3a3258':'#24102a',hl=dn?'#9a98c0':'#c04a44',dk=dn?'#2a2442':'#140a18',roof=dn?'#2c2444':'#1a0a1e';
  g.fillStyle=dn?'#4a4070':'#2a1230';g.beginPath();g.ellipse(rx,ry+6,66,22,0,Math.PI,0);g.fill();
  const poly=(pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
  const cren=(x0,x1,y)=>{for(let x=x0;x<=x1-2.5;x+=4.5)g.fillRect(x,y-3,2.5,3);};
  g.fillStyle=rc;
  // Felsmassiv der Ruine (wie der Höhleneingang im Spiel)
  const massif=[[rx-54,ry+2],[rx-50,ry-11],[rx-43,ry-16],[rx-39,ry-24],[rx-30,ry-27],[rx-25,ry-33],[rx-17,ry-35],[rx-12,ry-40],[rx-6,ry-38],[rx+2,ry-41],[rx+9,ry-36],[rx+20,ry-34],[rx+26,ry-27],[rx+35,ry-25],[rx+40,ry-16],[rx+49,ry-12],[rx+54,ry+2]];
  poly(massif,rc);
  g.save();g.beginPath();massif.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
  {const r=rng(41);g.fillStyle=dk;for(let yy=ry-48;yy<ry+2;yy+=4.5){let xx=rx-54+r()*8;while(xx<rx+54){const w=5+r()*12;g.fillRect(Math.round(xx*2)/2,yy+((r()*2)|0)*0.5,w,0.5);if(r()<0.5)g.fillRect(Math.round((xx+w)*2)/2,yy,0.5,2+r()*2.5);xx+=w+2+r()*6;}}
   g.fillStyle=dn?'#4a4270':'#34183a';for(let i=0;i<26;i++){const xx=rx-48+r()*96,yy=ry-46+r()*44;g.fillRect(Math.round(xx*2)/2,Math.round(yy*2)/2,1.5+r()*2,1);}}
  g.restore();
  g.fillStyle=hl;for(let k=0;k<massif.length-1;k++){const [x0,y0]=massif[k],[x1,y1]=massif[k+1];if(k<6&&y1>=y0)continue;const n=Math.max(1,Math.ceil(Math.abs(x1-x0)*2));for(let q=0;q<=n;q++){const xx=x0+(x1-x0)*q/n,yy=y0+(y1-y0)*q/n;if(k>=7||y1<y0)g.fillRect(Math.round(xx*2)/2,Math.round(yy*2)/2,0.5,k>=7?1:0.5);}}
  // Portal aus Mauerwerk
  const pc=dn?'#4a4270':'#34183a';g.fillStyle=pc;g.fillRect(rx-12,ry-21,5,23);g.fillRect(rx+7,ry-21,5,23);g.fillRect(rx-14,ry-26,28,5);g.fillRect(rx-9,ry-29,18,3);
  g.fillStyle=dk;for(let yy=ry-18;yy<ry+2;yy+=3.5){g.fillRect(rx-12,yy,5,0.5);g.fillRect(rx+7,yy,5,0.5);}for(let xx=rx-10;xx<rx+13;xx+=5)g.fillRect(xx,ry-26,0.5,5);g.fillRect(rx-14,ry-21.5,28,0.5);
  g.fillStyle=hl;g.fillRect(rx-14,ry-26,28,0.5);g.fillRect(rx-9,ry-29,18,0.5);g.fillRect(rx+11.5,ry-21,0.5,23);g.fillRect(rx+13.5,ry-26,0.5,5);g.fillRect(rx-7.5,ry-21,0.5,23);
  g.fillStyle=dn?'#1e1a30':'#0e0408';g.fillRect(rx-7,ry-14,14,16);g.beginPath();g.arc(rx,ry-14,7,Math.PI,0);g.fill();
  g.fillStyle=dk;g.fillRect(rx-2.5,ry-28,5,3);
  // Stufen, Säulenstümpfe, Feuerschalen
  g.fillStyle=pc;g.fillRect(rx-11,ry+2,22,1.5);g.fillRect(rx-13,ry+3.5,26,1.5);
  g.fillStyle=rc;for(const [x,y,w,h2] of [[rx-44,ry-22,4,24],[rx-45,ry-23.5,6,1.5],[rx+41,ry-12,4,14],[rx+40,ry-13,5,1.5],[rx+47,ry-1,4,3],[rx-51,ry,3,2]])g.fillRect(x,y,w,h2);
  g.fillStyle=hl;g.fillRect(rx-40.5,ry-22,0.5,24);g.fillRect(rx+44.5,ry-12,0.5,14);g.fillRect(rx-45,ry-23.5,6,0.5);
  g.fillStyle=dk;g.fillRect(rx-17,ry-3,5,1.5);g.fillRect(rx-15.5,ry-1.5,2,3.5);g.fillRect(rx+12,ry-3,5,1.5);g.fillRect(rx+13.5,ry-1.5,2,3.5);
  ridge(L-10,R+10,hz+6,6,15,dn?'#4a4472':'#2c1232',0.07);
  const fog=g.createLinearGradient(0,hz-6,0,hz+24);
  if(dn){fog.addColorStop(0,'rgba(255,230,190,0)');fog.addColorStop(0.5,'rgba(255,235,200,.35)');fog.addColorStop(1,'rgba(255,230,190,0)');}
  else{fog.addColorStop(0,'rgba(240,120,90,0)');fog.addColorStop(0.5,'rgba(240,140,110,.28)');fog.addColorStop(1,'rgba(240,120,90,0)');}
  g.fillStyle=fog;g.fillRect(L,hz-6,W,30);
  // Vordergrund-Klippe mit Grasnarbe und Textur
  const fg=dn?'#2a2442':'#1c0f20';g.fillStyle=fg;g.beginPath();g.moveTo(L-5,H+2);g.lineTo(L-5,hz+22);g.lineTo(30,hz+20);g.lineTo(62,hz+26);g.lineTo(84,hz+36);g.lineTo(100,H*0.92);g.lineTo(R+5,H*0.95);g.lineTo(R+5,H+2);g.closePath();g.fill();
  const lip=[[L-5,hz+22],[30,hz+20],[62,hz+26],[84,hz+36],[100,H*0.92],[R+5,H*0.95]];
  for(let k=0;k<lip.length-1;k++){const [x0,y0]=lip[k],[x1,y1]=lip[k+1];for(let xx=x0;xx<x1;xx+=0.5){const yy=y0+(y1-y0)*(xx-x0)/(x1-x0);const yq=Math.round(yy*2)/2;g.fillStyle=dn?'#56607e':'#5d275d';g.fillRect(xx,yq,0.5,0.5);g.fillStyle=dn?'#3a4a6a':'#33203c';g.fillRect(xx,yq+0.5,0.5,1);if(((xx*2)|0)%7===0){g.fillStyle=dn?'#ffc890':'#c04a44';g.fillRect(xx,yq,0.5,0.5);}}}
  const rr=rng(77);g.fillStyle=dn?'#3a3258':'#2a1230';for(let i=0;i<260;i++){const xx=L+rr()*W,yy=hz+30+rr()*(H-hz-30);if(yy>hz+24+((xx-L)/W)*30)g.fillRect(Math.round(xx*2)/2,Math.round(yy*2)/2,1+((rr()*2)|0)*0.5,0.5);}}
function pxDisc(cx,cy,r,col){g.fillStyle=col;for(let yy=-r;yy<=r;yy+=0.5){const w=Math.sqrt(Math.max(0,r*r-yy*yy));if(w<0.25)continue;g.fillRect(Math.round((cx-w)*2)/2,Math.round((cy+yy)*2)/2,Math.max(0.5,Math.round(w*4)/2),0.5);}}
function sceneTree(img,x,y,sway,dn,dark){
  if(!SCRIM.has(img)){const [c,xx]=cnv(img.width,img.height);xx.drawImage(tintOf(img,'#ffffff'),0,0);xx.globalCompositeOperation='destination-out';xx.drawImage(img,-1,1);c._hd=img._hd;SCRIM.set(img,c);}
  if(!SCRIML.has(img)){const [c,xx]=cnv(img.width,img.height);xx.drawImage(tintOf(img,'#ffffff'),0,0);xx.globalCompositeOperation='destination-out';xx.drawImage(img,1,1);c._hd=img._hd;SCRIML.set(img,c);}
  g.save();g.translate(x+8,y);g.transform(1,0,Math.sin(animT*1.3+x*0.3)*0.03*sway,1,0,0);
  const ox=-LW(img)/2,oy=-LH(img);g.drawImage(img,ox,oy);g.save();g.globalAlpha=dark;g.drawImage(tintOf(img,dn?'#1c2036':'#140a18'),ox,oy);g.restore();
  g.globalAlpha=dn?0.55:0.8;g.drawImage(tintOf(dn?SCRIML.get(img):SCRIM.get(img),dn?'#ffe8b0':'#ff8a48'),ox,oy);g.restore();}
const SCRIM=new Map(),SCRIML=new Map();
function sceneSprite(img,x,y,dn,dark){g.drawImage(img,x,y);g.save();g.globalAlpha=dark;g.drawImage(tintOf(img,dn?'#1c2036':'#140a18'),x,y);g.restore();}
function drawScene(dn){const L=-PX0,R=W-PX0,hz=Math.round(H*0.6);const t=animT;
  const key=(dn?'d':'n')+W+'x'+H;if(!SCCACHE[key]){sceneStatic(dn);SCCACHE[key]=pxify(dn);}
  g.drawImage(SCCACHE[key],L,0);
  if(!dn){for(let i=0;i<70;i++){const sx=L+((i*97.3)%W),sy=(i*53.7)%(hz*0.55);const a=0.3+0.7*Math.abs(Math.sin(t*1.5+i));g.fillStyle=`rgba(255,240,220,${a*(1-sy/(hz*0.6))})`;g.fillRect(Math.round(sx*2)/2,Math.round(sy*2)/2,i%7===0?1:0.5,i%7===0?1:0.5);if(i%7===0&&a>0.85){g.fillRect(Math.round(sx*2)/2-0.5,Math.round(sy*2)/2+0.25,2,0.5);}}}
  else for(let i=0;i<5;i++){const bx=Math.round((L+((t*11+i*57)%(W+40))-20)*2)/2,by=Math.round((26+i*8+Math.sin(t*1.7+i)*3)*2)/2,up=Math.floor(t*6+i)%2;g.fillStyle='#3a3258';g.fillRect(bx-0.5,by,1.5,0.5);g.fillRect(bx-2,by-(up?0.5:-0.5),1.5,0.5);g.fillRect(bx+1,by-(up?0.5:-0.5),1.5,0.5);}
  const rx=206,ry=hz+8;
  if(!dn){const gl=g.createRadialGradient(rx,ry-2,0,rx,ry-2,22);const gf=0.8+0.2*Math.sin(t*5);gl.addColorStop(0,`rgba(255,110,40,${.45*gf})`);gl.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=gl;g.fillRect(rx-24,ry-26,48,30);
    g.fillStyle=`rgba(255,${120+Math.round(gf*60)},50,${0.55*gf})`;g.fillRect(rx-4,ry-3,8,5);g.fillStyle=`rgba(255,220,140,${0.5*gf})`;g.fillRect(rx-2,ry-1,4,3);
    {const fl=0.7+0.3*Math.sin(t*4);g.fillStyle='#c0281e';g.fillRect(rx-2,ry-27.5,4,2);g.fillStyle=fl>0.85?'#ffb0a0':'#ff4a4a';g.fillRect(rx-1,ry-27,2,1);const wg=g.createRadialGradient(rx,ry-26.5,0,rx,ry-26.5,9);wg.addColorStop(0,`rgba(255,60,50,${.4*fl})`);wg.addColorStop(1,'rgba(255,60,50,0)');g.fillStyle=wg;g.fillRect(rx-9,ry-36,18,18);}
    drawFlame(rx-14.5,ry-3,1);drawFlame(rx+14.5,ry-3,5);
    for(const fx of [rx-14.5,rx+14.5]){const wg=g.createRadialGradient(fx,ry-6,0,fx,ry-6,13);wg.addColorStop(0,'rgba(255,150,60,.32)');wg.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=wg;g.fillRect(fx-13,ry-19,26,26);}
    for(const s of TITLE.smoke){const k=(s.k+t*0.06)%1;const x2=rx+1+Math.sin(t*0.8+s.p)*3+k*26,y2=ry-43-k*66,r2=3+k*14;smokePuffDraw(x2,y2,r2,0.85*(1-k)*Math.min(1,k*6),'dusk',s.p);}}
  for(const sx2 of [rx-36,rx+20]){sceneSprite(STATUE,sx2,ry-21,dn,dn?0.45:0.6);}
  // Bäume und Büsche aus dem Spiel
  const T1=TREE1,T2=TREE2;const DS=(v)=>dn?v*0.55:v;
  const far=[];for(let x=176,i=0;x<R+12;x+=21,i++)far.push([i%3===1?TREE_PINE:i%2?T1:T2,x,hz+48+((i*5)%3)]);
  far.sort((a,b)=>a[2]-b[2]);for(const [img,x,y] of far)sceneTree(img,Math.round(x),Math.round(y),0.6,dn,DS(0.82));
  
  const cliff=[];
  cliff.sort((a,b)=>a[2]-b[2]);for(const [img,x,y] of cliff)sceneTree(img,Math.round(x),Math.round(y),1,dn,DS(0.62));
  const decos=[[DECO.tuft,L+14,hz+6],[DECO.stones,L+66,hz+13]];
  for(const [d,x,y] of decos){const img=Array.isArray(d)?d[0]:d;if(img)sceneSprite(img,Math.round(x),Math.round(y),dn,DS(0.5));}
  const fr=[];for(let x=L-12,i=0;x<R+12;x+=21,i++){if(x>60&&x<196)continue;fr.push([i%4===2?TREE_PINE:i%3?T2:T1,x,H+10+((i*11)%5)]);}
  fr.sort((a,b)=>a[2]-b[2]);
  // Held (und im Finale der Wächter)
  const hx=46,hy=hz+24,hd=dn?0.18:0.5;
  if(dn){const om=Math.floor(t*2)%2?SPR.oldman2:SPR.oldman;const ow=om._hd?om.width/2:om.width,oh=om._hd?om.height/2:om.height;const ox=hx+15-ow/2,oy=hy-oh;shadow(ox+ow/2,hy-1,9);g.drawImage(om,ox,oy);g.save();g.globalAlpha=hd;g.drawImage(blackOf(om),ox,oy);g.restore();g.save();g.globalAlpha=0.45;g.drawImage(tintOf(om,'#fff2c8'),ox-0.5,oy-0.5);g.restore();g.drawImage(om,ox,oy);g.save();g.globalAlpha=hd;g.drawImage(blackOf(om),ox,oy);g.restore();}
  shadow(hx,hy-1,9);const hi=HERO.up[0];
  g.save();g.globalAlpha=dn?0.45:0.85;g.drawImage(tintOf(hi,dn?'#fff2c8':'#ff9a58'),hx-8+(dn?-0.5:0.5),hy-16.5);g.restore();
  g.drawImage(hi,hx-8,hy-16);g.save();g.globalAlpha=hd;g.drawImage(blackOf(hi),hx-8,hy-16);g.restore();drawScarf(hx-8,hy-16,'left',true);
  for(const [img,x,y] of fr)sceneTree(img,Math.round(x),Math.round(y),1.2,dn,DS(0.86));
  // Grashalme
  for(let i=0;i<90;i++){const bx=Math.round((L+((i*13.7)%W))*2)/2,bh=3+(i*7)%7,sw=Math.sin(t*2+i*0.7);g.fillStyle=dn?(i%3?'#232a44':'#3a4a6a'):(i%3?'#140a18':'#33203c');
    for(let k=0;k<bh;k+=0.5){const off=Math.round(sw*(k/bh)*(k/bh)*3)/2;g.fillRect(bx+off,H-k,0.5,0.5);}}
  // Glut (Abend) oder Lichtstaub (Morgen)
  for(const e of TITLE.emb){e.y-=(0.0012+e.s*0.002)*(dn?0.35:1);e.x+=Math.sin(t+e.p)*0.0006;if(e.y<-0.05){e.y=1.05;e.x=Math.random();}const ex=L+e.x*W,ey=e.y*H;const fl=0.5+0.5*Math.sin(t*6+e.p);
    if(dn){if(e.s>0.5){g.fillStyle=`rgba(255,245,200,${0.25+fl*0.45})`;g.fillRect(Math.round(ex*2)/2,Math.round(ey*2)/2,0.5,0.5);}}
    else{g.fillStyle=e.s>0.6?(fl>0.6?'#ffcd75':'#ef7d57'):'#94b0c2';g.globalAlpha=e.s>0.6?0.6+fl*0.4:0.45;g.fillRect(Math.round(ex*2)/2,Math.round(ey*2)/2,e.s>0.85?1:0.5,e.s>0.85?1:0.5);g.globalAlpha=1;}}
  // Farbstimmung + Vignette wie im Spiel
  g.globalCompositeOperation='soft-light';g.fillStyle=dn?'rgba(255,225,170,.25)':'rgba(255,150,100,.3)';g.fillRect(L,0,W,H);g.globalCompositeOperation='source-over';
  const vg=g.createRadialGradient(128,H*0.5,H*0.35,128,H*0.5,W*0.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,dn?'rgba(20,16,40,.35)':'rgba(16,4,12,.55)');g.fillStyle=vg;g.fillRect(L,0,W,H);}

function drawEnd(){const LG=getLogo();drawScene(true);const P=S.p,t=animT;
  const ly=LAYOUT==='wide'?14:18;const lw=LW(LG),lh=LH(LG);const lx=128-lw/2;
  const lg=g.createRadialGradient(128,ly+lh/2,6,128,ly+lh/2,lw*0.7);lg.addColorStop(0,`rgba(255,240,180,${0.35+0.06*Math.sin(t*2)})`);lg.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=lg;g.fillRect(128-lw,ly-lh,lw*2,lh*3);
  g.save();g.globalAlpha=0.4;g.drawImage(blackOf(LG),lx+2,ly+3);g.restore();g.drawImage(LG,lx,ly);
  const y0=ly+lh+6;g.fillStyle='rgba(30,24,56,.55)';g.fillRect(128-82,y0,164,34);g.fillStyle='#ffcd75';g.fillRect(128-82,y0,164,0.5);g.fillRect(128-82,y0+33.5,164,0.5);
  text('Ende',128,y0+4,{size:9,align:'center',c:'#fff6d0'});
  text('Zeit '+(typeof zeitText==='function'?zeitText():'–')+'   Rubine '+P.rupees+'   Herzen '+(P.max/2),128,y0+19,{size:5,align:'center',c:'#e8e0f0',maxw:BIGTXT?156:0});
  /* Edo 22.12. 22:39: beide Wege stehen fest da, zurück zum Titel ohne neuen Lauf */
  text('Danke fürs Spielen!',128,H-(LAYOUT==='wide'?44:50),{size:5.5,align:'center',c:'#f4e8d8'});
  if(G.ngpAsk)text(isTouch?'Nochmals A: Neues Spiel+ ersetzt diesen Stand':'Nochmals Klick oder J: Neues Spiel+ ersetzt diesen Stand',128,H-26,{size:5,align:'center',c:'#ff9a8a',maxw:244});
  else{text(isTouch?'B: zurück zum Titel':'Enter oder K: zurück zum Titel',128,H-31,{size:5,align:'center',c:'#ffe9c0',maxw:244});text(isTouch?'A: Neues Spiel+ (härter)':'Klick oder J: Neues Spiel+ (härter)',128,H-21,{size:5,align:'center',c:'#c8bcd0',maxw:244});}}
