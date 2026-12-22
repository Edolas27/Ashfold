/* ---------------- Edo 22.12. 22:39: Ende ----------------
   1) Abschied (nach Malgrim) und Heimkehr (im Dorf): Jede Textzeile bleibt stehen, bis man selbst weiterdrückt.
      Diese beiden Szenen lassen sich darum nicht mehr mit einem Druck überspringen.
   2) Aldric steht im letzten Kampf und in der Abschiedsszene deutlich sichtbar neben dem Siegel;
      sein Stab bleibt genau dort liegen, wo er stand.
   3) Echte Spielzeit: zählt in S.flags.zeit (Sekunden), wird mitgespeichert und steht auf dem Schlussbild.
      Alte Spielstände ohne Zähler: Es zählt ab jetzt, die Zeit bekommt ein «+». */
const ENDE_TAKT={abschied:23.3,heimkehr:34.8},ENDE_ALD=[112,114];
{const _cu=cutUpdate;cutUpdate=function(dt){const c=S.cut;if(!c||!(c.id in ENDE_TAKT)||!c.L)return _cu(dt);
  const druck=pressed.a||pressed.start;pressed.a=false;pressed.start=false;if(!c.ok)c.ok={};
  let i=-1;for(let k=0;k<c.L.length;k++)if(c.t>=c.L[k][0]&&c.t<c.L[k][1])i=k;
  const halt=i>=0?Math.min(c.L[i][1]-1,ENDE_TAKT[c.id]-0.05):0;
  if(i>=0&&druck&&c.t>c.L[i][0]+0.4){if(c.halt)sfx('confirm');c.ok[i]=1;}
  c.halt=i>=0&&!c.ok[i]&&c.t>=halt;
  if(c.halt){const t0=c.t;_cu(dt);if(S.cut===c)c.t=t0;}else _cu(dt);};}
{const _ui=drawCutUI;drawCutUI=function(){_ui();const c=S.cut,p=c&&c.cap;if(c&&c.halt&&p&&Math.floor(animT*2)%2){const n=p[3].length,y=HUDH+PH-18-n*9-(p[2]?12:3)-9;
  text(isTouch?'Tippen: weiter':'Klick oder J: weiter',246,y,{size:4.5,align:'right',c:'rgba(255,233,192,.95)'});}};}
/* Aldric in der Abschiedsszene. Edo 22:43: Er sagt noch ein paar letzte Worte und vergeht dann im Licht.
   Dafür ist die Szene ab Sekunde 9,2 um ENDE_V Sekunden verlängert (c.versatz, auch in 23zh-orden.js beachtet). */
const ENDE_V=4;
{const A=CUTS.abschied,_st=A.start,_up=A.up;A.dur=20.5+ENDE_V;
  A.start=function(c){_st(c);S.ents=S.ents.filter(e=>e.type!=='malgrim');c.versatz=0;
    c.L=c.L.map(p=>p[0]>9.3?[p[0]+ENDE_V,p[1]+ENDE_V,p[2],p[3]]:p);c.L.splice(2,0,[9.4,13,'Aldric',['«Es hält, Kael. Das siebte Siegel hält.»','«Trag den Schal weiter. Ich gehe jetzt zu Emrik.»']]);};
  A.up=function(c,dt,once){const t=c.t;c.versatz=t<9.19?0:t<9.19+ENDE_V?t-9.19:ENDE_V;c.t=t-c.versatz;_up(c,dt,once);c.t=t;capAt(c,c.L);if(c.stab)c.stab=[ENDE_ALD[0]+4,ENDE_ALD[1]-6];};
  const _dr=drawR2;drawR2=function(){_dr();const c=S.cut,T=9.2+ENDE_V;if(c&&c.id==='abschied'&&c.t<T&&SPR.oldman){const a=Math.max(0,Math.min(1,(T-c.t)/1.2)),x=ENDE_ALD[0],y=ENDE_ALD[1]+HUDH,hell=1-a;
    g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+8,y+8,1,x+8,y+8,14+hell*14);gr.addColorStop(0,'rgba(255,226,170,'+(0.25+hell*0.55).toFixed(3)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-22,y-22,60,60);g.restore();
    g.save();g.globalAlpha=a;g.drawImage(SPR.oldman,x,y);g.restore();}};}
/* Heimkehr: Die Dorfleute hüpfen weiter, auch wenn der Text wartet */
{const Hk=CUTS.heimkehr,_up=Hk.up;Hk.up=function(c,dt,once){_up(c,dt,once);const t=c.t;if(t>4.9&&t<16.4)c.folk.forEach((e,i)=>{e.hop=Math.abs(Math.sin(animT*8+i*1.3))*4;});};}
/* Spielzeit */
{const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);S.flags.zeit=0;return r;};
  const _u=update;update=function(dt){if(G.mode==='play'&&S&&S.flags){const F=S.flags;if(F.zeit==null){F.zeit=0;F.zeitAlt=1;}F.zeit+=dt;}return _u(dt);};}
function zeitText(){const F=S.flags,s=Math.floor(F.zeit||0),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h+':'+String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+(F.zeitAlt?'+':'');}
