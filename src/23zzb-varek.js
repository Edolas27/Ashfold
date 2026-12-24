/* ---------------- Edo 24.12. 16:56: Varek im Kampf ----------------
   1) «Kann es sein, dass man Varek immer noch in Objekte mit Kollision reinschiessen kann?» – Varek bewegt sich selbst nur durch Auftauchen auf freien
      Feldern; ein Treffer konnte ihn aber in Felsen, Bäume, Zäune oder Falks Grab schieben. Jetzt bleibt er an seinem letzten freien Platz stehen.
   2) «Er sollte Falks Grab nicht überlappen, wenn er dahinter steht» – steht er hinter dem Stein, wird der Stein nach ihm nochmals gezeichnet.
   3) Die Auftrittsszene spielt sein Thema von Anfang an (die Musik-Regel dazu steht in 23l-musikspiel.js). */
{const zu=e=>boxHit(e.x+3,e.y+6,10,8,true);
 const _ue=updateEnt;updateEnt=function(e,dt){if(e.type!=='varek')return _ue(e,dt);const frei=!zu(e),x=e.x,y=e.y;const r=_ue(e,dt);
  if(frei&&zu(e)){e.x=x;e.y=y;if(zu(e)){/* nur eine Achse war schuld */}e.kx=0;e.ky=0;}return r;};
 const _de=drawEnt;drawEnt=function(e,ox,oy){const r=_de(e,ox,oy);try{if(e.type==='varek'&&falkDa()){const gx=FALK_T[0]*16,gy=FALK_T[1]*16;if(e.y+14<=gy+17&&e.x+16>gx-2&&e.x<gx+18&&e.y+16>gy-10){const im=ordOk('falkstein');if(im){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,ox+gx,oy+HUDH+gy-8,16,24);g.imageSmoothingEnabled=alt;}}}}catch(_){}return r;};
 for(const id in CUTS)if(/^herold/.test(id)){const C=CUTS[id],s=C.start,en=C.end;
  C.start=function(c){const r=s.apply(this,arguments);try{M2.vHalt=1;if(curSong!=='varek'){M2.vor=(S.map&&S.area==='over'&&MUSIK_ORT[S.map.key])||'over';setMusic('varek');}}catch(_){}return r;};
  C.end=function(c){const sm=setMusic;setMusic=function(){};/* das Thema läuft im Gespräch danach weiter und wird nicht neu gestartet */try{return en.apply(this,arguments);}finally{setMusic=sm;}};}}
