/* ---------------- Edo 22.12. 09:03: Neue Stücke für die neuen Stellen der Geschichte ----------------
   schal: Aldric überreicht den Schal.  hain: der stille Hain mit dem Grab.  emrik: derselbe Ort nach dem Ende, wenn der Name auf dem Stein steht.
   mira: Miras Gespräche über ihre Familie und den verrückten Stein.  asche: das veraschte Feld vor dem Aschethron (Malgrims Motiv, fast leer). */
/*STUECKE*/
Object.assign(SONGS,{
 schal:{bpm:76,echo:[4,.4],lead:{i:'floete',v:.17},bass:{p:'halb',i:'bassT',v:.16},arp:{p:'auf',e:2,i:'harfe',v:.05},pad:{i:'luft',v:.035},order:'IAB',
  sec:{I:{ch:'F C Dm Am',ohne:'bass',li:'spiel',lv:.17,lead:'A4/8 C5/8 | G4/8 E5/8 | F4/4 A4/4 D5/8 | E5/12 -/4'},
   A:{ch:'F C Dm Am F C G C',lead:'A4/4 C5/4 F5/6 E5/2 | E5/4 G5/4 C5/8 | D5/4 F5/2 A5/6 G5/2 F5/2 | E5/8 C5/4 A4/4 | A4/4 C5/4 F5/4 A5/4 | G5/6 E5/2 C5/8 | D5/4 E5/2 F5/2 G5/4 B5/4 | C6/12 -/4'},
   B:{ch:'Am F C G',li:'spiel',lv:.17,lead:'A4/4 C5/2 E5/6 D5/2 C5/2 | C5/4 A4/2 F4/6 G4/4 | E5/4 G5/2 E5/6 D5/2 C5/2 | D5/8 B4/4 G4/4'}}},
 hain:{bpm:58,bar:12,echo:[6,.5],lead:{i:'spiel',v:.23},bass:{p:'wiege',i:'bassT',v:.12},pad:{i:'luft',v:.05},order:'AB',
  sec:{A:{ch:'Am F C G Am F E Am',lead:'E5/6 A5/6 | A5/4 G5/2 F5/6 | E5/6 G5/6 | D5/8 B4/4 | C5/6 E5/6 | F5/4 E5/2 D5/6 | E5/6 G#5/6 | A5/12'},
   B:{ch:'F C Dm A',ohne:'bass',lead:'A5/6 C6/6 | G5/8 E5/4 | F5/4 E5/2 D5/6 | C#5/12'}}},
 emrik:{bpm:66,echo:[4,.4],lead:{i:'floete',v:.17},zwei:{i:'luft',v:.07},bass:{p:'halb',i:'bassT',v:.16},arp:{p:'auf',e:2,i:'harfe',v:.055},pad:{i:'luft',v:.035},order:'ABH',
  sec:{A:{ch:'A E F#m D A E D A',lead:'E5/4 A5/4 C#6/8 | B5/6 G#5/2 E5/8 | F#5/4 A5/4 C#6/4 A5/4 | F#5/8 D5/8 | E5/4 A5/4 C#6/6 E6/2 | E6/4 B5/4 G#5/8 | F#5/4 A5/2 D6/6 C#6/2 B5/2 | A5/12 -/4'},
   B:{ch:'D A E A',li:'spiel',lv:.18,lead:'A4/4 C#5/2 E5/6 D5/2 C#5/2 | C#5/4 A4/2 E5/6 C#5/4 | B4/4 E5/2 G#5/6 F#5/2 E5/2 | A5/12 -/4'},
   H:{aus:'A',zwei:'auto',dr:'t...............'}}},
 mira:{bpm:92,echo:[3,.3],lead:{i:'floete',v:.16},bass:{p:'lauf',i:'bassT',v:.15},arp:{p:'gebrochen',e:2,i:'harfe',v:.06},pad:{i:'luft',v:.025},order:'AB',
  sec:{A:{ch:'Dm G Dm C Dm G Am Dm',lead:'D5/2 F5/2 A5/4 G5/2 F5/2 E5/4 | D5/4 B4/4 G4/4 B4/4 | D5/2 F5/2 A5/4 C6/4 A5/4 | G5/4 E5/4 C5/8 | D5/2 F5/2 A5/4 G5/2 F5/2 E5/4 | D5/4 G5/4 B5/8 | C6/4 A5/2 E5/2 A5/4 C6/4 | D6/12 -/4',dr:'..r...r...r...r.'},
   B:{ch:'Bb C Am Dm',li:'spiel',lv:.17,ohne:'bass',lead:'F5/4 D5/4 Bb4/8 | G5/4 E5/4 C5/8 | A5/4 E5/2 C5/2 E5/8 | D5/4 F5/4 A5/4 -/4'}}},
 asche:{bpm:52,echo:[6,.5],lead:{i:'orgel',v:.09},bass:{p:'pedal',i:'tief',v:.1},pad:{i:'luft',v:.045},order:'AB',
  sec:{A:{ch:'Dm Dm Bb A',lead:'D4/8 A4/4 G#4/4 | F4/4 E4/4 D4/8 | Bb4/8 A4/4 F4/4 | E4/8 C#4/8',dr:['T...............','........m.......']},
   B:{ch:'Gm Dm Edim A',li:'floete',lv:.13,lead:'G4/8 Bb4/8 | A4/8 F4/8 | G4/4 E4/4 Bb4/8 | A4/16',dr:'........m.......'}}}});
/*ENDE-STUECKE*/
/* ---- Verankerung im Spiel ---- */
const M3={n:null,vor:null,t:0};
function musikKurz(n){if(!SONGS[n]||curSong===n||/^boss|^varek/.test(curSong||''))return;M3.vor=curSong;M3.n=n;M3.t=0;setMusic(n);}   // spielt bis das Gespräch vorbei ist, dann wieder das Stück von vorher
{const _u=updateR2;updateR2=function(dt){_u(dt);if(!M3.n)return;if(curSong!==M3.n){M3.n=null;return;}if(S.dialog||S.hold||S.cut)M3.t=0;else{M3.t+=dt;if(M3.t>0.7){const v=M3.vor;M3.n=null;setMusic(v);}}};
 const _ss=schalSzene;schalSzene=function(){musikKurz('schal');return _ss.apply(this,arguments);};
 const _qm=QUEST.mira;QUEST.mira=function(e){const F=S.flags,v=[F.miraS3,F.miraS4,F.miraS5,F.miraW,F.shardM].join();const r=_qm.apply(this,arguments);if([F.miraS3,F.miraS4,F.miraS5,F.miraW,F.shardM].join()!==v||(S.dialog&&F['clear:52,1']&&!F.shardM))musikKurz('mira');return r;};
 const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);const m=S.map;if(m&&S.area==='over'&&curSong&&!/^boss|^varek/.test(curSong)){if(m.key==='9,9')setMusic(S.flags['clear:61,0']?'emrik':'hain');else if(m.key==='2,2'&&!S.flags['clear:61,0'])setMusic('asche');}return r;};
 const _ti=tryInteract;tryInteract=function(){const F=S.flags,v=[1,2,3,4,5].map(k=>F['tafel:'+k]).join();const r=_ti();if([1,2,3,4,5].map(k=>F['tafel:'+k]).join()!==v){try{M2.einwurf('D4/4 A4/2 G#4/6 F4/4','glocke',.2,72);}catch(e){}}return r;};}
