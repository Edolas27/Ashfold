/* ---------------- Edo 20.12. 22:39: Dungeon betreten – Kael «teleportiert» nicht mehr in die Tür ----------------
   Bisher sprang Kael beim Berühren der Tür an den Türplatz und das Bild blendete ab. Neu läuft er sichtbar hinein:
   - Tor schon offen: kurze Szene «eintritt» – Kael geht von dort, wo er steht, in die Türöffnung und verschwindet im Dunkel.
   - Erstes Öffnen (Szene «tor»): Kael geht an seinen Platz statt zu springen, und nach dem Aufgehen läuft er hinein. */
function eintrittTuer(){const m=S.map,P=S.p;let b=null,bd=1e9;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='D'){const d=Math.hypot(x*16-P.x,y*16-P.y);if(d<bd){bd=d;b=[x*16+8,y*16+8];}}return b||[P.x+8,P.y];}
CUTS.eintritt={dur:0.8,
  start(c){const P=S.p,[dx,dy]=eintrittTuer();c.sx=P.x;c.sy=Math.max(P.y,dy+2);c.zx=dx-8;c.zy=dy-9;P.y=c.sy;P.dir='up';c.pAlpha=1;c.noBars=1;},
  up(c,dt){const P=S.p,q=Math.min(1,c.t/0.7);P.x=c.sx+(c.zx-c.sx)*Math.min(1,q*1.6);P.y=c.sy+(c.zy-c.sy)*q;P.dir='up';P.walk+=dt;c.pAlpha=1-Math.max(0,Math.min(1,(q-0.45)/0.5));},
  end(c){S.p.walk=0;S._einDirekt=1;try{enterDungeon();}finally{S._einDirekt=0;}}};
{const _ed=enterDungeon;enterDungeon=function(){const m=S.map,d=m.def.dun,n=m.def.gate||0;
   if(S.area==='over'&&!S.cut&&!S._einDirekt&&!S.fade){const zu=(d&&d.need&&!S.flags[d.need])||(n>=1&&typeof evDone==='function'&&!evDone(n));const seen=d?(S.flags[d.flag||('seen:'+d.cx+','+d.cy)]):S.flags.seenDun;
     if(!zu&&(S.flags['tor:'+n]||seen)){S.flags['tor:'+n]=1;startCut('eintritt');return;}}
   _ed();};
 const T=CUTS.tor,_s=T.start,_u=T.up,_e=T.end;
 T.dur=5.0;
 T.start=function(c){const P=S.p;c.sx=P.x;c.sy=P.y;_s(c);c.pAlpha=1;};
 T.up=function(c,dt,once){_u(c,dt,once);const P=S.p,t=c.t,zy=c.py+12;
   if(t<0.7){const q=ease(t/0.7);P.x=c.sx+(c.dx-8-c.sx)*q;P.y=c.sy+(zy-c.sy)*q;}
   else if(t>4.0){const q=Math.min(1,(t-4.0)/0.9);P.y=zy+(c.dy-9-zy)*q;P.walk+=dt;c.pAlpha=1-Math.max(0,Math.min(1,(q-0.45)/0.5));}};
 T.end=function(c){S._einDirekt=1;try{_e(c);}finally{S._einDirekt=0;}};
 const _dp=drawPlayer;drawPlayer=function(X,Y){const c=S.cut;if(c&&c.pAlpha!=null&&c.pAlpha<1){if(c.pAlpha<=0.02)return;g.save();g.globalAlpha=c.pAlpha;_dp(X,Y);g.restore();return;}_dp(X,Y);};}
