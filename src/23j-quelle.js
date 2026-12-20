/* ---------------- Edo 20.12. 11:07: Feenquelle und Rückkehr-Teleporter neu gezeichnet; beide sind feste Objekte und werden aktiv angesprochen (J / A / Klick), nicht mehr durch Drauflaufen ausgelöst ---------------- */
{const ST=['#16141c','#26242e','#3a3844','#52505e','#6e6c7c','#8e8c9e','#b4b2c4','#dcdaea'].map(hx3),WA=['#124a5c','#1a6a80','#2a90a4','#48b8c4','#7cdcdc','#b8f4ec','#ffffff'].map(hx3),PK=['#5a1e5a','#8a3088','#b84cb4','#e07ad8','#f4b0ee','#ffe0fc','#ffffff'].map(hx3),MO=['#1e3a1c','#2e5a26','#447a30','#62a040'].map(hx3);
 const pal=(p,v)=>p[Math.max(0,Math.min(p.length-1,Math.round(v*(p.length-1))))];
 /* Feenquelle: rundes Steinbecken mit Moos, leuchtendes Wasser, in der Mitte eine Blütensäule aus Rosenkristall */
 OBJ['2']=pixArt(48,56,(i,j)=>{const x=(i+0.5)/1.5,y=(j+0.5)/1.75,dx=x-16;
  /* Kristallblüte */
  const cy=6.5,ad=Math.abs(dx),ky=y-cy;if(ad+Math.abs(ky)*0.62<4.6){if(ad+Math.abs(ky)*0.62>3.7)return pal(PK,0.05);return pal(PK,0.5-dx/9-ky/14+(Math.abs(dx+ky*0.5)<0.8?0.35:0));}
  for(const s of [-1,1]){const px=16+s*5.5,py=10.5,a=Math.abs(x-px)+Math.abs(y-py)*0.8;if(a<2.6)return a>1.8?pal(PK,0.08):pal(PK,0.62-s*(x-px)/8);}
  /* Säule */
  if(ad<2.6&&y>10&&y<20.5){if(ad>1.7)return pal(ST,dx<0?0.5:0.12);return pal(ST,0.78-dx/7-(y>18?0.2:0));}
  if(ad<4&&y>=12&&y<13.6)return pal(ST,ad>3?0.15:0.85-dx/10);
  /* Wasser */
  const ew=(dx/10.6)**2+((y-20)/5.4)**2;if(ew<1){const ring=Math.abs(Math.hypot(dx/10.6,(y-20)/5.4)-0.55)<0.07;return pal(WA,0.34+(1-ew)*0.34-dx/60+(ring?0.24:0)+(((i*7+j*13)%11)===0?0.2:0));}
  /* Beckenrand oben */
  const er=(dx/14)**2+((y-20)/8)**2;if(er<1){const mo=((i*5+j*3)%9<2)&&y<19&&ad>6;if(mo)return pal(MO,0.4+((i+j)%3)*0.25);return pal(ST,er>0.86?0.1:0.86-dx/34-(y-13)/26);}
  /* Beckenwand vorn */
  const ef=(dx/14)**2+((y-24.5)/8)**2;if(ef<1&&y>20){if(ef>0.86||y>31)return pal(ST,0.05);const fuge=(j%6===0)||((i+Math.floor(j/6)*5)%11===0);return pal(ST,(fuge?0.18:0.42)-dx/40-(y-22)/30+(((i+j)%8===0&&y>27)?-0.1:0));}
  return null;});
 /* Teleporter: Steinsockel mit sieben Runenkerben; darüber schwebt (gezeichnet in der Überlagerung) ein Siegelkristall */
 OBJ['%']=pixArt(48,56,(i,j)=>{const x=(i+0.5)/1.5,y=(j+0.5)/1.75,dx=x-16;
  const et=(dx/13.5)**2+((y-20)/7.4)**2;
  if(et<1){if(et>0.88)return pal(ST,0.08);const r=Math.sqrt(et),a=Math.atan2((y-20)/7.4,dx/13.5);
   if(r<0.36)return pal(ST,0.1);if(r<0.44)return pal(P_GOLD,0.75-dx/30);
   const k=((a+Math.PI)/(2*Math.PI)*7)%1;if(r>0.56&&r<0.8&&k>0.38&&k<0.62)return pal(ST,0.02);
   if(Math.abs(r-0.5)<0.035||Math.abs(r-0.84)<0.03)return pal(P_GOLD,0.55-dx/40);
   return pal(ST,0.8-dx/36-(y-14)/30);}
  const ef=(dx/13.5)**2+((y-24.5)/7.4)**2;if(ef<1&&y>20){if(ef>0.86||y>31)return pal(ST,0.05);const st=(i%9===0);return pal(ST,(st?0.16:0.4)-dx/40-(y-22)/26);}
  return null;});
 for(const k of ['2','%']){OBJ[k]._ox2=-4;OBJ[k]._oy2=-12;}}
SOLID.add('2');SOLID.add('%');if(typeof TALL!=='undefined'){TALL.add('2');TALL.add('%');}
function quelleNutzen(t){const P=S.p,m=S.map,F=S.flags;P.hp=P.max;P.fairies=P.bottles||0;sfx('fairy');burst(t.tx*16+8,t.ty*16+4,'#f4c0f4',18,'#ffffff');m._qT=animT;F['spring:'+m.key]=1;let c=0;for(const s of SPRINGS)if(F['spring:'+s])c++;
 if(c>=6&&!F.springAll){F.springAll=1;P.bottles=(P.bottles||0)+1;P.fairies=P.bottles;giveItem('bottle',['Du hast alle sechs Feenquellen gefunden! Die Feen schenken dir eine FLASCHE.','In jeder Flasche reist eine Fee mit. Fällst du im Kampf, bringt sie dich einmal zurück.']);}
 else showMsg(['Du tauchst die Hände in das leuchtende Wasser.',P.bottles?'Die Feenquelle heilt dich, und in jede deiner Flaschen schlüpft eine Fee.':'Die Feenquelle heilt alle deine Wunden. Mit einer Flasche könntest du eine Fee mitnehmen. ('+c+' von 6 Quellen gefunden)']);}
function siegelReise(){const P=S.p;if(S.fade||S.trans)return;sfx('warp');const en=S.entry&&S.entry.area==='dun'&&Math.floor(S.entry.cx/10)===dunNo()?S.entry:null;if(!en){exitDungeon();return;}fade(()=>{S.cx=en.cx;S.cy=en.cy;loadScreen();P.x=en.x;P.y=en.y;P.dir='up';showMsg('Das Siegel trägt dich zurück zum Eingang.');});}
{const _ti=tryInteract;tryInteract=function(){const [fx,fy]=frontPoint(10),t=tileAt(fx,fy);if(t&&t.ch==='2'&&!S.dialog&&!S.hold){quelleNutzen(t);return true;}if(t&&t.ch==='%'&&!S.dialog&&!S.hold){S.map._tpT=animT;siegelReise();return true;}return _ti();};}
{const _u=r5Update;r5Update=function(dt){_u(dt);const m=S.map,P=S.p;if(!m||!m.t)return;
  /* steht Kael in einem der neuen festen Objekte (Teleporter erscheint unter ihm), wird er daneben gesetzt */
  const tx=Math.floor((P.x+8)/16),ty=Math.floor((P.y+13)/16),c=(m.t[ty]||[])[tx];if(c==='%'||c==='2'){for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1],[0,2]]){const n=(m.t[ty+dy]||[])[tx+dx];if(n&&!SOLID.has(n)&&n!=='A'&&n!=='W'){P.x=(tx+dx)*16;P.y=(ty+dy)*16-4;break;}}}};
 const _dr=drawR2;drawR2=function(){_dr();if(G.mode!=='play'&&G.mode!=='pause')return;const m=S.map,t=animT,P=S.p;if(!m||!m.t)return;
  for(let y=0;y<m.t.length;y++)for(let x=0;x<m.t[y].length;x++){const ch=m.t[y][x];if(ch!=='2'&&ch!=='%')continue;const X=x*16+8,Y=y*16+HUDH;
   if(ch==='2'){const use=m._qT!=null&&t-m._qT<1.2?1-(t-m._qT)/1.2:0;
    g.save();g.globalCompositeOperation='lighter';let r=19+1.5*Math.sin(t*2.2)+use*10,gr=g.createRadialGradient(X,Y+5.5,1,X,Y+5.5,r);gr.addColorStop(0,'rgba(140,240,235,'+(0.34+use*0.4).toFixed(2)+')');gr.addColorStop(1,'rgba(140,240,235,0)');g.fillStyle=gr;g.fillRect(X-r,Y+5.5-r,r*2,r*2);
    r=8+Math.sin(t*3.1)+use*5;gr=g.createRadialGradient(X,Y-6,0.5,X,Y-6,r);gr.addColorStop(0,'rgba(255,170,245,'+(0.55+use*0.3).toFixed(2)+')');gr.addColorStop(1,'rgba(255,170,245,0)');g.fillStyle=gr;g.fillRect(X-r,Y-6-r,r*2,r*2);
    /* Wasserglitzern und aufsteigende Funken */
    for(let k=0;k<5;k++){const u=(t*0.9+k*0.37)%1,a=k*2.4+Math.floor(t*0.9+k*0.37)*1.7;g.fillStyle='rgba(220,255,250,'+(Math.sin(u*Math.PI)*0.9).toFixed(2)+')';g.fillRect(X+Math.cos(a)*6.3-0.5,Y+5.5+Math.sin(a)*3.2-0.5,1,1);}
    for(let k=0;k<6+Math.round(use*8);k++){const u=(t*0.45+k*0.19)%1,sx=X+Math.sin(k*2.1+t*0.8)*7;g.fillStyle='rgba(255,210,250,'+((1-u)*0.85).toFixed(2)+')';g.fillRect(sx,Y+4-u*(20+use*8),1,1);}
    /* zwei Feen umkreisen die Blüte */
    for(let k=0;k<2;k++){const a=t*1.5+k*Math.PI,fx=X+Math.cos(a)*11,fy=Y-5+Math.sin(a)*4.2+Math.sin(t*5+k)*0.8,fl=Math.sin(t*26+k)>0?2.2:1.2;gr=g.createRadialGradient(fx,fy,0.3,fx,fy,4.5);gr.addColorStop(0,'rgba(255,230,255,.9)');gr.addColorStop(1,'rgba(255,150,240,0)');g.fillStyle=gr;g.fillRect(fx-5,fy-5,10,10);g.fillStyle='rgba(255,255,255,.95)';g.fillRect(fx-0.5,fy-0.5,1,1);g.fillStyle='rgba(230,250,255,.7)';g.fillRect(fx-fl-0.5,fy-1,fl,1);g.fillRect(fx+0.5,fy-1,fl,1);}
    g.restore();}
   else{const dn=typeof dunNo==='function'&&S.area==='dun'?dunNo():0,hex=(typeof SEAL_COL!=='undefined'&&SEAL_COL[dn])||'#78dcff',c=hx3(hex).join(','),use=m._tpT!=null&&t-m._tpT<1?1:0,bob=Math.sin(t*2.4)*1.3,KY=Y-8+bob;
    g.save();g.globalCompositeOperation='lighter';
    /* Lichtsäule */
    let gr=g.createLinearGradient(0,Y-26,0,Y+6);gr.addColorStop(0,'rgba('+c+',0)');gr.addColorStop(1,'rgba('+c+','+(0.3+0.08*Math.sin(t*4)+use*0.4).toFixed(2)+')');g.fillStyle=gr;g.beginPath();g.moveTo(X-3.5,Y-26);g.lineTo(X+3.5,Y-26);g.lineTo(X+8,Y+6);g.lineTo(X-8,Y+6);g.fill();
    let r=17+Math.sin(t*3);gr=g.createRadialGradient(X,Y+5.5,1,X,Y+5.5,r);gr.addColorStop(0,'rgba('+c+',.42)');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(X-r,Y+5.5-r,r*2,r*2);
    /* sieben Runenlichter laufen um den Sockel */
    for(let k=0;k<7;k++){const a=t*0.9+k*Math.PI*2/7,rx=X+Math.cos(a)*13.6,ry=Y+5.5+Math.sin(a)*7.6,f=0.45+0.55*Math.max(0,Math.sin(a));g.fillStyle='rgba('+c+','+f.toFixed(2)+')';g.fillRect(rx-0.5,ry-0.5,1.5,1.5);}
    for(let k=0;k<7;k++){const u=(t*0.6+k*0.143)%1;g.fillStyle='rgba(255,255,255,'+((1-u)*0.7).toFixed(2)+')';g.fillRect(X+Math.sin(k*1.9+t)*5,Y+4-u*28,1,1);}
    g.restore();
    /* schwebender Siegelkristall */
    const w=4.2*Math.abs(Math.cos(t*1.6))+1.4;g.fillStyle='#16141c';g.beginPath();g.moveTo(X,KY-8);g.lineTo(X+w+1,KY);g.lineTo(X,KY+8);g.lineTo(X-w-1,KY);g.fill();g.fillStyle=hex;g.beginPath();g.moveTo(X,KY-7);g.lineTo(X+w,KY);g.lineTo(X,KY+7);g.lineTo(X-w,KY);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.moveTo(X,KY-7);g.lineTo(X-w,KY);g.lineTo(X-w*0.2,KY);g.fill();g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.moveTo(X,KY+7);g.lineTo(X+w,KY);g.lineTo(X+w*0.2,KY);g.fill();
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(X,Y+5.5,4.5-bob*0.3,1.8,0,0,7);g.fill();}
   /* Hinweis, sobald Kael davorsteht und hinschaut */
   if(!S.dialog&&!S.hold&&!S.cut&&!S.fade){const [fx,fy]=frontPoint(10),ft=tileAt(fx,fy);if(ft&&ft.tx===x&&ft.ty===y){const by=Y-(ch==='%'?26:22)+Math.sin(t*5)*1,lab=isTouch?'A':'J';g.fillStyle='#16141c';g.fillRect(X-5,by-5,10,9);g.fillRect(X-1,by+4,2,1.5);g.fillStyle='#fff6e0';g.fillRect(X-4,by-4,8,7);text(lab,X,by-3.4,{size:5,align:'center',c:'#16141c'});}}}};}
