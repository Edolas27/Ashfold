/* ---------------- Runde 3e: Tempelrätsel über mehrere Räume ----------------
   Ω Kristallschalter (Schwert, Pfeil oder Feuerstab): wechselt im ganzen Tempel rote und blaue Sperren.
   я/Я rote Sperre (unten/oben, oben bei Zustand 0), б/Б blaue Sperre (oben bei Zustand 1).
   Σ/σ Runenstein (schlafend/erwacht), Γ Runentor vor dem Bosstor (öffnet, wenn alle Runen des Tempels erwacht sind). */
for(const c of 'ЯБΩΣσΓ'){SOLID.add(c);SHOTBLOCK.add(c);TALL.add(c);}
const RBAD=[],RTOT={},RLIST={};
(()=>{const FEN={w:[[0,3],[1,3],[1,4],[1,5],[1,6],[0,6]],e:[[13,3],[12,3],[12,4],[12,5],[12,6],[13,6]],n:[[5,0],[5,1],[6,1],[7,1],[8,1],[8,0]],s:[[5,9],[5,8],[6,8],[7,8],[8,8],[8,9]]};
 const put=(key,x,y,ch)=>{const d=DUN[key],r=d.rows[y],cur=r[x],bad=(d.ents||[]).some(e=>e[1]===x+1&&e[2]===y+1)||[d.chestAppear,d.litChest,d.pageAt].some(p=>p&&p[0]===x+1&&p[1]===y+1);
   if(ch==='W'&&cur==='W')return;if(cur!=='_'||bad){RBAD.push(key+':'+x+','+y+'='+cur+(bad?'!':''));return;}d.rows[y]=r.slice(0,x)+ch+r.slice(x+1);
   if(ch==='Σ'){const n=Math.floor(parseInt(key)/10);RTOT[n]=(RTOT[n]||0)+1;(RLIST[n]=RLIST[n]||[]).push('rune:'+key+':'+(x+1)+','+(y+1));}};
 const ring=(key,cx,cy,ch)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)put(key,cx+i,cy+j,i||j?ch:'Σ');};
 const isl=(key,cx,cy)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)put(key,cx+i,cy+j,i||j?'W':'Ω');};
 const fen=(key,dir,ch)=>{for(const [x,y] of FEN[dir])put(key,x,y,ch);};
 const mv=(key,ox,oy,nx,ny)=>{const e=(DUN[key].ents||[]).find(e=>e[1]===ox&&e[2]===oy);if(e){e[1]=nx;e[2]=ny;}else RBAD.push('mv '+key+':'+ox+','+oy);};
 mv('10,2',4,4,5,5);mv('30,2',8,8,10,9);mv('31,1',4,5,6,5);mv('42,2',4,3,6,3);mv('42,2',4,7,6,8);mv('41,1',4,5,6,2);mv('61,2',4,6,9,8);mv('61,1',4,5,6,5);mv('60,1',11,3,12,5);
 /* Mühle */      put('12,2',3,2,'Ω');ring('12,2',3,7,'я');fen('11,2','w','я');isl('10,2',2,2);ring('10,2',9,3,'б');DUN['10,2'].potArrows=true;put('10,2',6,2,'P');put('10,2',5,7,'P');ring('11,1',11,4,'б');fen('11,1','w','Γ');
 /* Höhlen */     put('22,2',2,5,'Ω');ring('21,2',3,7,'я');fen('21,1','s','я');isl('21,1',2,5);ring('21,1',10,2,'б');fen('21,1','e','Γ');ring('22,0',10,5,'я');
 /* Schmiede */   put('32,2',7,2,'Ω');ring('32,2',3,5,'я');fen('31,2','w','я');fen('31,2','n','я');isl('30,2',6,7);ring('30,2',11,7,'б');isl('31,1',2,5);ring('31,1',10,8,'б');fen('31,1','e','Γ');
 /* Frostbau */   put('41,2',9,6,'Ω');fen('41,2','e','я');isl('42,2',2,1);ring('42,2',4,5,'б');ring('41,1',2,5,'я');ring('41,0',7,2,'б');fen('41,1','e','Γ');
 /* Sternwarte */ put('52,2',7,2,'Ω');ring('52,2',2,5,'я');fen('51,1','s','я');isl('51,1',2,5);ring('51,1',7,4,'б');ring('51,0',11,7,'б');fen('51,1','e','Γ');
 /* Aschethron */ isl('61,2',6,5);ring('61,2',2,5,'я');fen('61,2','n','б');isl('61,1',10,8);ring('61,1',2,5,'я');fen('61,1','n','Γ');ring('60,1',10,1,'б');ring('62,2',1,2,'я');
 for(const k of ['10,2','21,1','30,2','31,1','42,2','51,1','61,2','61,1'])if(!DUN[k].potBombs)DUN[k].potArrows=true;
})();
/* Kacheln beim Raumaufbau dem Zustand anpassen */
function rApply(m){const F=S.flags||{},d=Math.floor(m.cx/10),s=F['sw:'+d]?1:0;m.t.forEach((r,y)=>r.forEach((c,x)=>{if(c==='я'&&!s)r[x]='Я';else if(c==='б'&&s)r[x]='Б';else if(c==='Σ'&&F['rune:'+m.key+':'+x+','+y])r[x]='σ';else if(c==='Γ'&&F['runes:'+d])r[x]='_';}));return m;}
{const _bm=buildMap;buildMap=function(a,cx,cy){const m=_bm(a,cx,cy);return a==='dun'&&S&&S.flags?rApply(m):m;};}
function rSwap(){const s=S.flags['sw:'+dunNo()]?1:0;S.map.t.forEach((r,y)=>r.forEach((c,x)=>{let n=c;if(c==='Я'||c==='я')n=s?'я':'Я';if(c==='Б'||c==='б')n=s?'Б':'б';if(n!==c){r[x]=n;burst(x*16+8,y*16+8,(n==='Я'||n==='я')?'#e0604a':'#5a9aee',5,'#ffffff');}}));S.map._lp=null;}
function runeCount(d){return [(RLIST[d]||[]).filter(k=>S.flags[k]).length,RTOT[d]||0];}
function rHit(tx,ty,src){const P=S.p,F=S.flags,ch=S.map.t[ty][tx],d=dunNo();if(src==='sword'){if(S._rh===P.atkId)return;S._rh=P.atkId;}
  if(ch==='Ω'){F['sw:'+d]=F['sw:'+d]?0:1;rSwap();sfx('switch');sfx('barrier');S.shake=Math.max(S.shake||0,0.15);burst(tx*16+8,ty*16+2,F['sw:'+d]?'#5a9aee':'#e0604a',14,'#ffffff');
    if(!F.rTipA){F.rTipA=1;showMsg(['Ein KRISTALLSCHALTER! Sein Schlag hallt durch das ganze Gemäuer.','Rote und blaue SPERREN wechseln überall zugleich: Hebt sich die eine Farbe, senkt sich die andere. Manche Schalter erreicht nur ein Pfeil oder eine Flamme aus dem Feuerstab.']);}}
  else if(ch==='Σ'){F['rune:'+S.map.key+':'+tx+','+ty]=1;S.map.t[ty][tx]='σ';burst(tx*16+8,ty*16+2,'#ffe07a',16,'#fff6c8');const [n,tot]=runeCount(d);
    if(n>=tot){F['runes:'+d]=1;sfx('runegate');S.map.t.forEach((r,y)=>r.forEach((c,x)=>{if(c==='Γ'){r[x]='_';burst(x*16+8,y*16+8,'#ffd75a',10,'#ffffff');}}));showMsg('Die letzte RUNE erwacht! Irgendwo in diesem Gemäuer versinkt das RUNENTOR vor dem roten Tor im Boden.');}
    else{sfx('rune');showMsg(n===1&&!F.rTipB?['Der RUNENSTEIN erwacht. Rune '+n+' von '+tot+'.','Erst wenn alle Runen dieses Ortes leuchten, gibt das RUNENTOR den Weg zum roten Tor frei.']:'Der RUNENSTEIN erwacht. Rune '+n+' von '+tot+'.');F.rTipB=1;}}}
/* Aussehen */
(()=>{const up=col=>{const R=rmp(col);const im=pixArt(32,44,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<3||x>29||y<2||y>42)return null;
    if(y<17){const gem=Math.abs(x-16)+Math.abs(y-9.5)*1.5;if(gem<5)return gem<2?WHT:pick(R,0.95,i,j);if(gem<6.4)return pick(R,0.25,i,j);return pick(R,0.72+(x<6||y<4?0.14:0)-(x>26||y>14?0.2:0),i,j);}
    const gr=(Math.abs(y-27)<1||Math.abs(y-36)<1);return pick(R,(gr?0.16:0.44)-(y-17)/70-(x>25?0.14:0)+(x<6?0.1:0)+((x%8<1.2)&&!gr?-0.1:0),i,j);});im._oy2=-6;return im;};
  const dn=col=>{const R=rmp(col),D=rmp('#3a3644');return pixArt(32,32,(i,j)=>{const x=i+0.5,y=j+0.5;if(x<4||x>28||y<4||y>28)return null;const e=x<6||x>26||y<6||y>26;if(e)return pick(D,0.3,i,j);const gem=Math.abs(x-16)+Math.abs(y-16);if(gem<4)return pick(R,0.6,i,j);if((Math.abs(x-9)<1.5||Math.abs(x-23)<1.5)&&(Math.abs(y-9)<1.5||Math.abs(y-23)<1.5))return pick(R,0.45,i,j);return pick(D,0.5+((i+j)%2)*0.04,i,j);});};
  OBJ['Я']=up('#c8402e');OBJ['Б']=up('#2e6ac8');OBJ['я']=dn('#c8402e');OBJ['б']=dn('#2e6ac8');
  const orb=col=>{const R=rmp(col),ST=rmp('#7a7488'),GD=rmp('#d8a838');const im=pixArt(32,44,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;const d=Math.hypot(dx,y-13);
    if(d<10){const l=Math.hypot(dx+3.5,y-9.5);return l<2.2?WHT:pick(R,0.92-l/16-(d>8?0.2:0),i,j);}
    if(y>=21&&y<26&&Math.abs(dx)<8-(y-21)*0.4)return pick(GD,0.75-dx/18-(y-21)/12,i,j);if(y>=26&&y<36&&Math.abs(dx)<5)return pick(ST,0.62-dx/12,i,j);if(y>=36&&y<42&&Math.abs(dx)<10)return pick(ST,(y<37.5?0.85:0.55)-dx/24,i,j);return null;});im._oy2=-6;return im;};
  RORB=[orb('#e04a36'),orb('#3a7ae0')];OBJ['Ω']=RORB[0];
  const rune=(lit)=>{const ST=rmp(lit?'#6a6478':'#565262'),G=lit?[255,224,120]:[40,36,48];const im=pixArt(32,44,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;const top=y<14?Math.sqrt(Math.max(0,1-((14-y)/11)**2))*10:10+(y-14)*0.05;if(y<3||y>42||Math.abs(dx)>top)return null;if(y>38)return pick(ST,0.36-dx/30,i,j);
    const gl=(Math.abs(dx)<1.1&&y>9&&y<32)||(Math.abs(y-14-Math.abs(dx))<1.1&&Math.abs(dx)<6)||(Math.abs(y-27+Math.abs(dx)*0.8)<1.1&&Math.abs(dx)<6)||(Math.hypot(dx,y-35)<1.6);if(gl)return G;
    return pick(ST,0.62-dx/22-(y-3)/90+(hash2(i>>1,j>>1,7))*0.12+(Math.abs(hash2(i>>2,j>>2,3))<0.03?-0.2:0),i,j);});im._oy2=-6;return im;};
  OBJ['Σ']=rune(0);OBJ['σ']=rune(1);
  {const GD=rmp('#d8a838'),ST=rmp('#5a5262');const im=pixArt(32,46,(i,j)=>{const x=i+0.5,y=j+0.5,dx=x-16;if(x<2||x>30||y<2||y>44)return null;if(y<7)return pick(GD,0.85-dx/30-(y<3.5?0:0.15),i,j);if(y>40)return pick(GD,0.55-dx/30,i,j);
    const bar=(x-2)%7<3.2;if(bar)return pick(GD,0.7-((x-2)%7)/6-(y-7)/90,i,j);if(Math.abs(y-23)<2.2)return pick(GD,0.6-dx/30,i,j);const sig=Math.hypot(dx,y-23)<4.5;return sig?[255,236,160]:pick(ST,0.22,i,j);});im._oy2=-7;OBJ['Γ']=im;}
})();
var RORB;
{const _do=drawObj;drawObj=function(o){const ch=o.ch;if(ch==='Ω')OBJ['Ω']=RORB[S.flags['sw:'+Math.floor(o.m.cx/10)]?1:0];_do(o);
  if(ch==='Ω'||ch==='σ'||ch==='Γ'){const {X,Y}=o,bl=ch==='Ω'&&S.flags['sw:'+Math.floor(o.m.cx/10)];g.save();g.globalCompositeOperation='lighter';const cy=Y+(ch==='Ω'?0:4),r=ch==='Γ'?10:13+Math.sin(animT*3+X)*1.5;const gr=g.createRadialGradient(X+8,cy,1,X+8,cy,r);gr.addColorStop(0,ch==='Ω'?(bl?'rgba(90,150,255,.6)':'rgba(255,100,70,.6)'):'rgba(255,214,110,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X+8-r,cy-r,2*r,2*r);g.restore();}};}
/* Runenanzeige oben links im Raum */
{const _dr=drawR2;drawR2=function(){_dr();if(S.area!=='dun')return;const d=dunNo(),tot=RTOT[d];if(!tot)return;const [n]=runeCount(d),sw=S.flags['sw:'+d]?1:0;g.save();g.fillStyle='rgba(8,6,14,.78)';g.fillRect(18,HUDH+3,tot*7+44,10);g.strokeStyle='rgba(216,176,72,.7)';g.lineWidth=0.5;g.strokeRect(18.25,HUDH+3.25,tot*7+43.5,9.5);text('Runen',21,HUDH+5.2,{size:4.5,k:0.62,maxw:22,c:'#e8d8a8'});g.translate(26,-15);
  for(let k=0;k<tot;k++){const x=22+k*7,y=HUDH+22.5;g.fillStyle=k<n?'#ffd75a':'#4a4456';g.beginPath();g.moveTo(x,y-3);g.lineTo(x+2.6,y);g.lineTo(x,y+3);g.lineTo(x-2.6,y);g.fill();}
  g.fillStyle=sw?'#4a8af0':'#e0503a';g.beginPath();g.arc(22+tot*7+4,HUDH+22.5,2.6,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.fillRect(22+tot*7+3,HUDH+21,1,1);g.restore();};}
/* Hebt sich eine Sperre unter Kael, landet er auf dem nächsten freien Feld */
function rUnstick(){const P=S.p;if(S.area!=='dun'||S.trans||S.fade||S.hookA)return;const b=pBox(),cx=b.x+b.w/2,cy=b.y+b.h/2;let hit=false;for(const [x,y] of [[b.x+1,b.y+1],[b.x+b.w-1,b.y+1],[b.x+1,b.y+b.h-1],[b.x+b.w-1,b.y+b.h-1]]){const t=tileAt(x,y);if(t&&'ЯБΣσΩΓ'.includes(t.ch))hit=true;}if(!hit)return;
  let best=null,bd=1e9;for(let y=1;y<11;y++)for(let x=1;x<15;x++){const c=S.map.t[y][x];if(SOLID.has(c)||c==='A')continue;const d=Math.hypot(x*16+8-cx,y*16+8-cy);if(d<bd){bd=d;best=[x,y];}}
  if(best){P.x+=best[0]*16+8-cx;P.y+=best[1]*16+8-cy;P.kt=0;burst(best[0]*16+8,best[1]*16+8,'#ffffff',6,'#c8c8d8');}}
{const _u=updateR2;updateR2=function(dt){_u(dt);rUnstick();};}
