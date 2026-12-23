/* ---------------- Edo 23.12. 13:31: Aldrics Stab gehört an Emriks Grab ----------------
   «ich finde 3. cool. eventuell kombiniert wie man ihn dahinbringt, sollte man das Grab bis dahin nicht besucht haben.»
   Nach dem Ende steht der Stab wie bisher auf dem Dorfplatz. Spricht man ihn an, erfährt man, wohin er gehört (der Hinweis
   beschreibt den Weg, falls man den stillen Hain noch nie betreten hat); beim zweiten Mal nimmt Kael ihn mit. Am Grab im Hain (9,9)
   stellt er ihn neben den Stein. Auf dem Dorfplatz bleibt der junge Trieb zurück.
   Flags: stabTipp (Hinweis gelesen), stabTr (Kael trägt den Stab), stabHain (steht am Grab). */
const SG_HAIN=[9*16+3,2*16-9];   // neben Emriks Stein (Kachel 8,2)
function sgTraegt(){const F=S.flags;return !!F.stabTr&&!F.stabHain;}
{const _sd=stabDa;stabDa=function(){return _sd()&&!S.flags.stabTr;};
 const dorf=()=>!S.cut&&!!S.flags.won&&S.area==='over'&&!!S.map&&S.map.key==='1,2';
 const hain=()=>S.area==='over'&&!!S.map&&S.map.key==='9,9';
 const _ti=tryInteract;tryInteract=function(){const F=S.flags;if(S.dialog||S.cut||S.hold)return _ti();const [fx,fy]=frontPoint(10);
   if(dorf()&&fx>STAB_ORT[0]-2&&fx<STAB_ORT[0]+10&&fy>STAB_ORT[1]+8&&fy<STAB_ORT[1]+26){
     if(F.stabTr){showMsg(['Ein junger Trieb, wo Aldrics Stab gestanden hat. Er hat schon zwei neue Blätter.']);return true;}
     if(!F.stabTipp){F.stabTipp=1;showMsg(['Aldrics Stab. Er steckt fest in der Erde, und aus dem alten Holz treibt ein grüner Zweig.',
        F.hainDa?'Du denkst an den Stein im stillen Hain. «Und Aldric, sein Schildträger», steht jetzt darauf. Der Stab gehört an seine Seite.'
                :'«Dorthin, wo er hingehört», hat Brenna gesagt. Aber dreihundert Jahre lang ging Aldric jeden Tag denselben Weg: zur Dornenhecke östlich von seinem Haus. Sie steht jetzt offen.',
        'Wenn du ihn mitnehmen willst, fass ihn noch einmal an.']);return true;}
     F.stabTr=1;sfx('secret');burst(STAB_ORT[0]+4,STAB_ORT[1]+10,'#7ad45a',10,'#eaffea');
     showMsg(['Du ziehst den Stab aus der Erde. Er löst sich leicht, als hätte er darauf gewartet.','Der junge Trieb bleibt stehen, mitten unter ihnen.',F.hainDa?'Bring den Stab zu Emriks Grab im stillen Hain.':'Bring den Stab hinter die Dornenhecke östlich von Aldrics Haus, nördlich des Dorfplatzes.']);return true;}
   if(hain()){const t=tileAt(fx,fy),ch=t&&t.ch;
     if(ch==='Ҩ'&&sgTraegt()){F.stabHain=1;sfx('fanfare');S.shake=0.1;burst(SG_HAIN[0]+4,SG_HAIN[1]+6,'#aaf496',16,'#fff6d0');
       showMsg(['In den Stein ist ein Name gemeisselt: EMRIK. Darunter, kleiner und frischer: «und Aldric, sein Schildträger».','Du stösst den Stab neben dem Stein in die Erde. Er steht sofort fest, als hätte er immer hier gestanden.','Der Kristall leuchtet einmal hell auf. Der verblichene Schal am Stein bewegt sich, obwohl kein Wind geht.','Jetzt sind sie wieder beieinander.']);return true;}
     if(F.stabHain&&fx>SG_HAIN[0]-2&&fx<SG_HAIN[0]+10&&fy>SG_HAIN[1]+6&&fy<SG_HAIN[1]+26){showMsg(['Aldrics Stab steht neben Emriks Stein. Der Kristall leuchtet ruhig und grün.']);return true;}}
   return _ti();};
 const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(hain()&&S.flags.stabHain){const bx=SG_HAIN[0]+1,by=SG_HAIN[1]+17;if(x<bx+6&&x+w>bx&&y<by+5&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);const F=S.flags;
   if(m.area==='over'&&m.key==='9,9'&&F.stabHain)drawStab(ox+SG_HAIN[0],oy+SG_HAIN[1]+HUDH,0);
   if(m.area==='over'&&m.key==='1,2'&&F.won&&F.stabTr&&!S.cut){const x=ox+STAB_ORT[0]+3,y=oy+STAB_ORT[1]+HUDH+22;   // der Trieb
     g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-2,y,6,1);g.fillStyle='#2e6a2a';g.fillRect(x,y-6,1,6);g.fillStyle='#3f9a3a';g.fillRect(x+1,y-5,1,2);g.fillRect(x-2,y-4,2,1);g.fillStyle='#6fd45a';g.fillRect(x+1,y-7,2,1);g.fillRect(x-3,y-5,2,1);g.fillRect(x,y-8,1,1);}};
 /* auf dem Dorfplatz wird der Stab nicht mehr gezeichnet, sobald Kael ihn genommen hat (23a-ende.js zeichnet ihn sonst bei F.won) */
 const _ds=drawStab;drawStab=function(x,y,grow){if(S.flags.stabTr&&!S.cut&&S.area==='over'&&S.map&&S.map.key==='1,2')return;_ds(x,y,grow);};
 /* Kael trägt den Stab sichtbar */
 const _dp=drawPlayer;drawPlayer=function(X,Y){const tr=sgTraegt()&&!S.cut&&S.area!=='shop',d=S.p.dir;if(tr&&d==='up')g.drawImage(STAB,X+11,Y-9);_dp(X,Y);if(tr&&d!=='up')g.drawImage(STAB,d==='left'?X-3:X+11,Y-9);};
 const _nz=notizZeilen;notizZeilen=function(){const Z=_nz(),F=S.flags;if(F.stabTipp||F.stabTr){Z.push(['k','Aldrics Stab']);
   if(F.stabHain)Z.push(['e','Der Stab steht im stillen Hain neben Emriks Stein. Auf dem Dorfplatz wächst der junge Trieb weiter.']);
   else if(F.stabTr)Z.push(['e',F.hainDa?'Du trägst Aldrics Stab. Er gehört an Emriks Grab im stillen Hain.':'Du trägst Aldrics Stab. Er gehört hinter die Dornenhecke östlich von Aldrics Haus, nördlich des Dorfplatzes.']);
   else Z.push(['e','Aldrics Stab steht auf dem Dorfplatz. Er gehört an einen anderen Ort.']);}return Z;};}
