/* ---------------- Edo 23.12. 13:31/13:38: Aldrics Stab kommt an Emriks Grab ----------------
   «man hat ihn, wenn man zurückkehrt, und bringt ihn dann mit den Dorfbewohnern, die sich versammeln, zum Grab.»
   Die Heimkehr-Szene hat darum zwei Teile: erst der Dorfplatz wie bisher (Jubel, Miras Frage, Kael hält den Stab hoch),
   dann gehen alle zusammen in den stillen Hain (Bildschirm 9,9), und Kael stellt den Stab neben Emriks Stein.
   Wer den Hain noch nie betreten hat, sieht ihn hier zum ersten Mal. Nach dem Ende steht der Stab im Hain, nicht mehr auf dem Dorfplatz.
   Die ganze Szene steht hier (früher in 23a-ende.js); eine erste Fassung, in der man den Stab selbst hintragen musste, ist entfernt. */
const SG_HAIN=[9*16+3,2*16-9];   // neben Emriks Stein (Kachel 8,2)
{const T_WEG=32.6,T_HAIN=33.8,T_STAB=44.4,T_AUS=57.8;   // T_AUS steht auch in ENDE_TAKT (23zn-ende.js)
 const Hk=CUTS.heimkehr={dur:59.2,
  start(c){const P=S.p;S.ents=S.ents.filter(e=>e.friendly&&e.type!=='folk');S.shots=[];const V=['lena','oswin','mira','kind','brenna','wirt','baeckerin','wache','oma'].filter(v=>FOLK[v]);c.folk=[];
    V.forEach((v,i)=>{const a=Math.PI*(1.08+0.84*i/(V.length-1)),e={type:'folk',friendly:true,x:120+Math.cos(a)*52,y:104+Math.sin(a)*40,v,lines:[['...']],hb:{x:2,y:4,w:12,h:12},hp:1,inv:0};S.ents.push(e);c.folk.push(e);});
    P.x=120;P.y=176;P.dir='up';P.walk=0;c.black=1;c.lowBars=true;setMusic(null);
    c.L=[[5,8.3,'Lena',['«Da ist er! Kael ist zurück!»']],[8.7,12.3,'Oswin',['«Der Rauch ist fort. Sieben Siegel,','und alle leuchten. Das warst du, Junge.»']],[12.7,16,'Das Kind',['«Hast du den Aschekönig wirklich besiegt?','Ganz allein?»']],[16.6,20,'Mira',['«Kael ... wo ist Aldric?»']],[20.6,24.4,null,['Kael hält den Stab des Alten hoch.','Niemand sagt ein Wort.']],
   [24.8,28.4,'Brenna',['«Dann bringen wir ihn dorthin,','wo er hingehört.»']],
   [28.8,32.4,'Mira',['«Ich kenne den Ort. Hinter der Hecke','bei seinem Haus. Kommt.»']],
   [35.2,39.2,null,['Hinter der Dornenhecke liegt ein stiller Hain.','In der Mitte steht ein Stein mit einem verblichenen Schal.']],
   [39.6,43.2,null,['EMRIK steht darauf. Und darunter, frisch gemeisselt:','«und Aldric, sein Schildträger».']],
   [43.6,47,null,['Kael stösst den Stab neben dem Stein in die Erde.']],
   [47.4,51,null,['Wo der Stab die Erde berührt, schiebt sich','ein grüner Trieb durch das Gras.']],
   [51.4,54.8,'Grossmutter',['«Jetzt sind sie wieder beieinander.»']],
   [55.2,58.6,null,['An diesem Abend brennt auf dem Dorfplatz ein Feuer.','Zum ersten Mal seit dem Beben fällt keine Asche.']]];}};
 Hk.up=function(c,dt,once){const P=S.p,t=c.t;
   c.black=Math.max(1-t/1.4,t<T_HAIN?(t-T_WEG)/1.2:1-(t-T_HAIN)/1.2,(t-T_AUS)/1.2,0);capAt(c,c.L);
   if(t>1&&t<4.6){P.y=176-(176-112)*Math.min(1,(t-1)/3.6);P.walk+=dt*0.75;}else P.walk=0;
   once(4.9,'jub',()=>{sfx('fanfare');setMusic('heim');});const jub=t>4.9&&t<16.4;c.folk.forEach((e,i)=>{e.hop=jub?Math.abs(Math.sin(animT*8+i*1.3))*4:0;});
   if(jub&&Math.random()<dt*20)S.parts.push({x:30+Math.random()*196,y:20+Math.random()*20,vx:(Math.random()-.5)*20,vy:24+Math.random()*20,life:2.6,c:['#ffcd75','#ef7d57','#7ad45a','#5ab4ff','#f4f4f4'][Math.floor(Math.random()*5)],s:1.4});
   once(16.5,'still',()=>setMusic(null));once(20.6,'hoch',()=>{sfx('sparkle');burst(P.x+8,P.y-4,'#aaf496',10,'#fff6d0');});
   /* Wechsel in den Hain, im Schwarzen */
   once(T_HAIN,'hain',()=>{const cc=S.cut;S.area='over';S.cx=9;S.cy=9;loadScreen();S.cut=cc;S.dialog=null;S.flags.hainDa=1;S.shots=[];S.ents=S.ents.filter(e=>e.friendly&&e.type!=='folk');
     c.folk.forEach((e,i)=>{const a=Math.PI*(0.1+0.8*i/Math.max(1,c.folk.length-1));e.x=128+Math.cos(a)*44;e.y=68+Math.sin(a)*34;e.hop=0;S.ents.push(e);});
     P.x=128;P.y=52;P.dir='up';P.walk=0;});
   once(T_STAB,'stab',()=>{c.stab=[SG_HAIN[0],SG_HAIN[1]];sfx('secret');S.shake=0.12;burst(SG_HAIN[0]+4,SG_HAIN[1]+22,'#7ad45a',16,'#fff6d0');setMusic('heim');});if(t>T_STAB+0.2)c.grow=Math.min(1,(t-T_STAB-0.2)/3);
   if(t>T_STAB&&t<T_STAB+2.6)c.folk.forEach((e,i)=>{e.hop=Math.max(0,Math.sin((t-T_STAB)*3-i*0.3))*2;});};
 Hk.end=function(c){const P=S.p;S.area='over';S.cx=1;S.cy=2;loadScreen();S.cut=null;S.dialog=null;P.x=120;P.y=112;P.dir='down';startCut('finale');};
 /* nach dem Ende: der Stab steht im Hain, der Dorfplatz ist frei */
 const imHain=()=>S.area==='over'&&!!S.map&&S.map.key==='9,9'&&!!S.flags.won;
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(m.area==='over'&&m.key==='9,9'&&S.flags.won&&!(S.cut&&S.cut.id==='heimkehr'))drawStab(ox+SG_HAIN[0],oy+SG_HAIN[1]+HUDH,1);};
 const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(imHain()){const bx=SG_HAIN[0]+1,by=SG_HAIN[1]+17;if(x<bx+6&&x+w>bx&&y<by+5&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _ti=tryInteract;tryInteract=function(){if(imHain()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10);if(fx>SG_HAIN[0]-2&&fx<SG_HAIN[0]+10&&fy>SG_HAIN[1]+6&&fy<SG_HAIN[1]+36){showMsg(['Aldrics Stab steht neben Emriks Stein. Aus dem alten Holz treibt ein grüner Zweig.','Der Kristall leuchtet ruhig. Das ganze Dorf hat ihn hergebracht.']);return true;}}return _ti();};
 const _nz=notizZeilen;notizZeilen=function(){const Z=_nz();if(S.flags.won){Z.push(['k','Aldrics Stab']);Z.push(['e','Der Stab steht im stillen Hain neben Emriks Stein, hinter der Dornenhecke östlich von Aldrics Haus. Das ganze Dorf hat ihn hingebracht.']);}return Z;};}
