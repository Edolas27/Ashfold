/* ---------------- Edo 20.12. 12:47: Musik komplett neu. Neues Klangwerk (mehrere Stimmen: Melodie, Bass, Akkordfläche, Arpeggio, Schlagwerk; Hüllkurven, Vibrato, Pulswellen, Echo, Stereo) und 25 neu geschriebene Stücke mit eigenen Tonarten, Taktarten und Leitmotiven. ---------------- */
var MUSR=typeof MUSR==='undefined'?1:MUSR;
const M2={pc:{C:0,D:2,E:4,F:5,G:7,A:9,B:11},q:{'':[0,4,7],m:[0,3,7],dim:[0,3,6],sus4:[0,5,7],sus2:[0,2,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]},wav:{},bus:null,
 I:{puls:{w:'p25',a:.006,d:.09,s:.65,r:.07},hell:{w:'p12',a:.004,d:.1,s:.55,r:.07},quad:{w:'square',a:.005,d:.07,s:.7,r:.06},kurz:{w:'square',a:.003,d:.06,s:.25,r:.04,g:.6},
  floete:{w:'triangle',a:.035,d:.1,s:.9,r:.12,vib:[5.2,7]},glocke:{w:'sine',a:.002,d:.55,s:.02,r:.35,ob:[12,.35,'triangle']},spiel:{w:'triangle',a:.002,d:.3,s:.05,r:.2,ob:[12,.25,'sine']},
  orgel:{w:'square',a:.05,d:.1,s:.9,r:.22,det:9},saege:{w:'sawtooth',a:.008,d:.1,s:.7,r:.08,lp:2200},tief:{w:'sawtooth',a:.01,d:.12,s:.75,r:.1,lp:900,det:6},
  bassT:{w:'triangle',a:.004,d:.12,s:.8,r:.06},bassP:{w:'p25',a:.004,d:.1,s:.6,r:.05,lp:700},pad:{w:'sawtooth',a:.3,d:.2,s:.85,r:.5,lp:850,det:8},luft:{w:'triangle',a:.35,d:.2,s:.9,r:.6},
  harfe:{w:'triangle',a:.002,d:.22,s:.08,r:.12},funkel:{w:'sine',a:.002,d:.16,s:.03,r:.1},tropf:{w:'sine',a:.002,d:.35,s:0,r:.3,sl:.92}},
 BP:{pedal:B=>[[0,0,B]],halb:B=>[[0,0,B/2],[B/2,1,B/2]],marsch:B=>{const o=[];for(let s=0;s<B;s+=4)o.push([s,(s/4)%2?1:0,3]);return o;},
  treib:B=>{const o=[],d=[0,0,2,0];for(let s=0;s<B;s+=2)o.push([s,d[(s/2)%4],1.8]);return o;},pump:B=>{const o=[];for(let s=0;s<B;s+=2)o.push([s,0,1.3]);return o;},
  lauf:B=>{const o=[],d=[0,3,1,3];for(let s=0;s<B;s+=4)o.push([s,d[(s/4)%4],3.4]);return o;},walzer:B=>[[0,0,4],[4,1,3],[8,1,3]],wiege:B=>[[0,0,6],[6,1,6]],
  galopp:B=>{const o=[];for(let s=0;s<B;s+=8)for(const k of [0,3,4,6])if(s+k<B)o.push([s+k,k===4?2:0,1.4]);return o;},stampf:B=>[[0,0,3],[6,0,2],[8,2,3],[12,0,3]].filter(e=>e[0]<B),sieben:B=>[[0,0,3],[4,1,2],[6,0,3],[10,1,3]]},
 AP:{puls:[0,0,2,0],auf:[0,1,2,3],aufab:[0,1,2,3,2,1],gebrochen:[0,2,1,2],hoch:[0,2,3,2]},
 note(n){const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)throw new Error('Note '+n);return 12*(+m[3]+1)+M2.pc[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);},
 chord(c){const m=/^([A-G])([#b]?)(.*)$/.exec(c);if(!m||!M2.q[m[3]])throw new Error('Akkord '+c);return {pc:M2.pc[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),iv:M2.q[m[3]]};},
 compile(s,name){const B=s.bar||16,ev=[],V=s.vol||1,teile=[];let off=0;const add=(st,o)=>{if(o.v)o.v*=V;else o.dv=V;(ev[st]=ev[st]||[]).push(o);};
  for(const sec of s.order||'A'){const S0=s.sec[sec];if(!S0)throw new Error(name+': Teil '+sec);let S=S0;if(S0.aus){const Q=s.sec[S0.aus],[a,b]=S0.takte||[0,999],sl=x=>x.split('|').slice(a,b).join('|');S=Object.assign({},Q,{ch:Q.ch.trim().split(/\s+/).slice(a,b).join(' '),lead:Q.lead&&sl(Q.lead),zwei:typeof Q.zwei==='string'&&Q.zwei.indexOf('auto')!==0?sl(Q.zwei):Q.zwei},S0);}const bars=S.ch.trim().split(/\s+/).map(b=>b.split('|').map(M2.chord)),at=(b,st)=>{const c=bars[b];return c[Math.min(c.length-1,Math.floor(st/B*c.length))];};
   if(S.zwei==='auto'||S.zwei==='auto2'){const Z=s.zwei||{i:'luft',v:.075};bars.forEach((cs,bi)=>{const n=2;for(let h=0;h<n;h++){const st=Math.round(h*B/n),c=at(bi,st);let r=60+c.pc;if(r>67)r-=12;const m=S.zwei==='auto'?(h?r+c.iv[1]:r):(h?r+c.iv[2]:r+c.iv[1]);add(off+bi*B+st,{m:m+(S.ztr||0),d:B/n,i:Z.i,v:Z.v*(S.zv||1),p:.25,dl:.4});}});}
   for(const v of ['lead','zwei'])if(S[v]&&!(v==='lead'&&S.stumm)&&!(v==='zwei'&&S.zwei.indexOf('auto')===0)){let I=s[v]||(v==='zwei'?{i:'luft',v:.075}:s.lead);if(v==='lead'&&(S.li||S.lv))I=Object.assign({},I,{i:S.li||I.i,v:S.lv||I.v,dbl:S.li?S.ld:I.dbl});const bl=S[v].split('|');if(bl.length!==bars.length)throw new Error(name+' '+sec+' '+v+': '+bl.length+' Takte statt '+bars.length);
     bl.forEach((bar,bi)=>{let p=0;for(const tk of bar.trim().split(/\s+/)){const [n,l]=tk.split('/'),len=l?+l:(s.L||2);if(n!=='-')add(off+bi*B+p,{m:M2.note(n)+(v==='lead'?S.tr||0:S.ztr||0),d:len,i:I.i,v:I.v,p:I.p||0,dl:I.dl,dbl:I.dbl});p+=len;}if(p!==B)throw new Error(name+' '+sec+' '+v+' Takt '+(bi+1)+': '+p+' statt '+B);});}
   bars.forEach((_,bi)=>{const o=off+bi*B;
    if(s.bass&&!(S.ohne||'').includes('bass')){const f=M2.BP[S.bp||s.bass.p];for(const [st,dg,len] of f(B)){const c=at(bi,st);let r=36+c.pc;if(r>43)r-=12;const m=dg===0?r:dg===1?r+7:dg===2?r+12:r+c.iv[1];add(o+st,{m:m+(s.bass.o||0),d:len,i:s.bass.i||'bassT',v:s.bass.v||.2,p:0});}}
    if(s.pad&&!(S.ohne||'').includes('pad')){const c0=bars[bi];c0.forEach((c,k)=>{const st=Math.round(k*B/c0.length),len=B/c0.length;c.iv.slice(0,3).forEach((iv,q)=>add(o+st,{m:48+c.pc+iv+(s.pad.o||0),d:len,i:s.pad.i||'pad',v:s.pad.v||.03,p:[-.4,.4,0][q]}));});}
    if(s.arp&&!(S.ohne||'').includes('arp')){const A=s.arp,e=A.e||2;if(A.st){for(const [st,ix] of A.st){const c=at(bi,st),t=c.iv.concat([12]);add(o+st,{m:48+c.pc+t[ix%t.length]+(A.o||12),d:A.d||e,i:A.i||'harfe',v:A.v||.05,p:(st%4<2?-.5:.5),dl:1});}}
     else{const sq=M2.AP[A.p||'auf'];for(let st=0,k=0;st<B;st+=e,k++){const c=at(bi,st),t=c.iv.slice(0,3).concat([12]);add(o+st,{m:48+c.pc+t[sq[k%sq.length]]+(A.o||12),d:A.d||e,i:A.i||'harfe',v:A.v||.05,p:(k%2?.45:-.45),dl:A.dl});}}}
    const dr=S.dr||s.dr;if(dr)for(const ln of [].concat(dr))for(let st=0;st<B;st++){const ch=ln[st%ln.length];if(ch&&ch!=='.')add(o+st,{dr:ch});}
    if(S.wirbel&&bi===bars.length-1){const w=S.wirbel===2?'mmmM':'ssSS';for(let k=0;k<4;k++)add(o+B-4+k,{dr:w[k]});}});
   teile.push([sec,off,off+bars.length*B]);off+=bars.length*B;}
  return {len:off,ev,teile};},
 wave(n){if(M2.wav[n])return M2.wav[n];const d=n==='p25'?.25:.125,N=32,re=new Float32Array(N),im=new Float32Array(N);for(let k=1;k<N;k++)re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*d);return M2.wav[n]=AC.createPeriodicWave(re,im);},
 init(){if(M2.bus)return;const b=M2.bus={};b.dry=AC.createGain();b.dry.connect(musicGain);b.send=AC.createGain();b.del=AC.createDelay(1.5);b.fb=AC.createGain();b.fb.gain.value=.36;b.lp=AC.createBiquadFilter();b.lp.type='lowpass';b.lp.frequency.value=2600;b.wet=AC.createGain();b.wet.gain.value=.5;
  b.send.connect(b.del);b.del.connect(b.lp);b.lp.connect(b.fb);b.fb.connect(b.del);b.lp.connect(b.wet);b.wet.connect(musicGain);const L=AC.sampleRate;b.noise=AC.createBuffer(1,L,L);const d=b.noise.getChannelData(0);for(let i=0;i<L;i++)d[i]=Math.random()*2-1;},
 osc(w,f,t,stop){const o=AC.createOscillator();if(w==='p25'||w==='p12')o.setPeriodicWave(M2.wave(w));else o.type=w;o.frequency.setValueAtTime(f,t);o.start(t);o.stop(stop);return o;},
 play(e,t,st,mix){const b=M2.bus;if(e.dr)return M2.drum(e.dr,t,e.dv||1);const I=M2.I[e.i]||M2.I.puls,f=440*Math.pow(2,(e.m-69)/12),dur=Math.max(.03,e.d*st*(I.g||.94)),v=e.v,end=t+dur+I.r+.05,gn=AC.createGain();
  gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(v,t+I.a);gn.gain.exponentialRampToValueAtTime(Math.max(.0002,v*I.s),t+I.a+I.d);gn.gain.setValueAtTime(Math.max(.0002,v*I.s*(I.s<.2?.5:1)),t+Math.max(I.a+I.d,dur));gn.gain.exponentialRampToValueAtTime(.0001,t+Math.max(I.a+I.d,dur)+I.r);
  let out=gn;if(I.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=I.lp;fl.Q.value=.7;gn.connect(fl);out=fl;}
  if(AC.createStereoPanner&&e.p){const pn=AC.createStereoPanner();pn.pan.value=e.p;out.connect(pn);out=pn;}out.connect(b.dry);if(e.dl!==0&&mix>0){const sg=AC.createGain();sg.gain.value=mix*(e.dl||.6);out.connect(sg);sg.connect(b.send);}
  const os=[M2.osc(I.w,f,t,end)];if(I.det){const o2=M2.osc(I.w,f,t,end);o2.detune.value=I.det;os.push(o2);os[0].detune.value=-I.det;}
  if(I.sl)os[0].frequency.exponentialRampToValueAtTime(f*I.sl,t+dur);
  if(I.vib){const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=I.vib[0];lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(I.vib[1],t+Math.min(.25,dur*.6));lf.connect(lg);for(const o of os)lg.connect(o.detune);lf.start(t);lf.stop(end);}
  for(const o of os){const og=AC.createGain();og.gain.value=os.length>1?.6:1;o.connect(og);og.connect(gn);}
  if(I.ob){const o=M2.osc(I.ob[2],f*Math.pow(2,I.ob[0]/12),t,end),og=AC.createGain();og.gain.value=I.ob[1];o.connect(og);og.connect(gn);}
  if(e.dbl){const o=M2.osc(I.w,f*Math.pow(2,e.dbl/12),t,end),og=AC.createGain();og.gain.value=.42;o.connect(og);og.connect(gn);}},
 nz(t,dur,v,fq,q,type){const b=M2.bus,s=AC.createBufferSource();s.buffer=b.noise;const f=AC.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=fq;f.Q.value=q||.8;const g2=AC.createGain();g2.gain.setValueAtTime(v,t);g2.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g2);g2.connect(b.dry);s.start(t,Math.random()*.5);s.stop(t+dur+.02);},
 tn(t,f0,f1,dur,v,w){const o=AC.createOscillator(),g2=AC.createGain();o.type=w||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g2.gain.setValueAtTime(v,t);g2.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g2);g2.connect(M2.bus.dry);o.start(t);o.stop(t+dur+.02);},
 drum(c,t,dv){const a=(c===c.toUpperCase()&&c!==c.toLowerCase()?1.35:1)*(dv||1);c=c.toLowerCase();
  if(c==='k'){M2.tn(t,150,42,.16,.7*a);M2.nz(t,.02,.12,1800);}else if(c==='s'){M2.nz(t,.13,.3*a,1900,.6);M2.tn(t,230,150,.07,.2*a,'triangle');}else if(c==='h')M2.nz(t,.03,.09*a,8000,1.2,'highpass');
  else if(c==='o')M2.nz(t,.16,.08*a,7000,1,'highpass');else if(c==='t'){M2.tn(t,95,58,.5,.55*a);M2.nz(t,.05,.1,400);}else if(c==='m')M2.tn(t,180,110,.2,.4*a);
  else if(c==='c'){M2.tn(t,1890,1880,.22,.1*a,'square');M2.tn(t,2670,2650,.16,.07*a,'square');M2.nz(t,.04,.16*a,5200,2);}else if(c==='r')M2.nz(t,.05,.05*a,5200,3);else if(c==='p'){M2.nz(t,.07,.2*a,1300,1.4);M2.nz(t+.012,.06,.15*a,1500,1.4);}}};
function musicTick(){if(typeof G!=='undefined'&&G.mode==='title'&&curSong!=='titel')setMusic('titel');if(!AC||!curSong||!musicOn)return;const s=SONGS[curSong];if(!s||!s.sec)return;M2.init();
 if(!s._c)s._c=M2.compile(s,curSong);const c=s._c,st=60/(s.bpm*(s.boss?MUSR:1))/4;if(M2.cur!==curSong){M2.cur=curSong;const dt=Math.min(1.4,(s.echo?s.echo[0]:3)*st);M2.bus.del.delayTime.setValueAtTime(dt,AC.currentTime);}
 if(nextTime<AC.currentTime-0.3)nextTime=AC.currentTime+0.05;const mix=s.echo?s.echo[1]:.2;
 while(nextTime<AC.currentTime+0.2){const E=c.ev[seqStep%c.len];if(E)for(const e of E)M2.play(e,nextTime,st,mix);const sw=s.sw?(seqStep%2?1-s.sw:1+s.sw):1;seqStep++;nextTime+=st*sw;}}
/* ---- Leitmotive ---- */
const TH_ASH='A4/4 C5/2 E5/6 D5/2 C5/2 | C5/4 A4/2 F4/6 G4/4 | E5/4 G5/2 E5/6 D5/2 C5/2 | D5/8 B4/4 G4/4 | A4/4 C5/2 E5/6 G5/2 A5/2 | A5/4 G5/2 F5/6 E5/4 | D5/4 F5/2 E5/2 D5/4 E5/4 | A4/12 -/4';
const TH_TAL='E4/2 G4/2 C5/4 B4/2 C5/2 D5/4 | D5/4 B4/2 G4/6 A4/2 B4/2 | C5/2 E5/2 A5/4 G5/2 E5/2 C5/4 | A4/4 C5/2 F5/6 E5/2 D5/2 | E5/2 G5/2 C6/4 B5/2 G5/2 E5/4 | D5/4 G5/2 B5/6 A5/2 G5/2 | F5/2 E5/2 D5/2 C5/2 A4/4 C5/4 | D5/6 B4/2 G4/8';
const TH_MAL='D4/8 A4/4 G#4/4 | F4/4 E4/4 D4/8 | Bb4/8 A4/4 F4/4 | E4/8 C#4/8';
const NEU={
 titel:{bpm:76,echo:[3,.32],lead:{i:'puls',v:.15,dbl:-12},bass:{p:'halb',i:'bassT',v:.2},pad:{v:.03},arp:{p:'aufab',e:2,i:'harfe',v:.045},dr:'t...............',order:'AAB',
  sec:{A:{ch:'Am F C G Am F Dm|E Am',lead:TH_ASH},B:{ch:'Dm Bb Gm A',lead:'D4/6 F4/2 A4/4 G#4/4 | Bb4/6 A4/2 G4/4 F4/4 | G4/4 Bb4/4 D5/4 C#5/4 | E5/8 C#5/4 A4/4',dr:'t.......t...t.t.'}}},
 over:{bpm:126,echo:[3,.16],lead:{i:'quad',v:.12},bass:{p:'marsch',i:'bassT',v:.22},pad:{v:.022},arp:{p:'gebrochen',e:2,i:'harfe',v:.03},dr:['k...h.s.k.k.h.s.','..r...r...r...r.'],order:'AABA',
  sec:{A:{ch:'C G Am F C G F G',lead:TH_TAL},B:{ch:'Am Em F C Dm Am G G',lead:'A4/4 C5/4 E5/6 D5/2 | E5/4 B4/4 G4/8 | A4/4 C5/4 F5/6 E5/2 | E5/8 C5/4 G4/4 | F5/4 D5/4 A4/6 D5/2 | E5/4 C5/4 A4/8 | B4/4 D5/4 G5/4 B5/4 | A5/4 G5/4 D5/8',dr:['k.....s.k.....s.','h.h.h.h.h.h.h.h.']}}},
 wald:{bpm:100,bar:12,echo:[3,.3],lead:{i:'floete',v:.17},bass:{p:'wiege',i:'bassT',v:.18},arp:{p:'aufab',e:2,i:'harfe',v:.05},pad:{i:'luft',v:.025},dr:'r.....r..r..',order:'AAB',
  sec:{A:{ch:'Dm G Dm C Dm G Am Dm',lead:'D5/4 F5/2 A5/6 | B5/2 A5/2 G5/2 D5/6 | F5/4 E5/2 D5/4 A4/2 | C5/2 E5/2 G5/2 E5/6 | D5/4 F5/2 A5/4 C6/2 | B5/6 G5/4 B5/2 | A5/2 G5/2 E5/2 C5/4 E5/2 | D5/12'},
   B:{ch:'F C Gm Dm F C Am Dm',lead:'A5/6 F5/4 A5/2 | G5/6 E5/4 C5/2 | Bb5/4 A5/2 G5/6 | F5/2 E5/2 D5/8 | C6/6 A5/4 F5/2 | G5/2 E5/2 C5/2 E5/6 | E5/4 C5/2 A4/6 | D5/12'}}},
 moor:{bpm:70,echo:[6,.4],lead:{i:'hell',v:.13,dbl:-12},bass:{p:'pedal',i:'bassP',v:.16},pad:{i:'luft',v:.03,o:-12},arp:{st:[[6,2],[13,3]],i:'tropf',v:.07,d:3},dr:'.......m.....m..',order:'A',
  sec:{A:{ch:'Gm Ab Gm Eb Gm Ab Fm Gm',lead:'-/2 G3/4 Ab3/2 G3/4 D4/4 | Eb4/6 C4/2 Ab3/8 | -/2 G3/4 Bb3/2 D4/4 F4/4 | Eb4/4 D4/4 Bb3/8 | -/2 G4/4 Ab4/2 G4/4 D4/4 | C4/6 Eb4/2 Ab3/8 | F3/4 Ab3/4 C4/4 Ab3/4 | G3/12 -/4'}}},
 schlacke:{bpm:118,echo:[3,.12],lead:{i:'saege',v:.1,dbl:-12},bass:{p:'treib',i:'bassP',v:.19},pad:{v:.02},dr:['k.h.c.h.k.k.c.h.'],order:'AAB',
  sec:{A:{ch:'Em Em C B Em G Am B',lead:'E4/2 E4/2 G4/2 E4/2 B4/4 A4/2 G4/2 | E4/2 E4/2 G4/2 B4/2 E5/6 -/2 | C5/4 E5/2 G5/2 F#5/2 E5/2 C5/4 | B4/4 D#5/4 F#5/6 -/2 | E5/2 E5/2 G5/2 E5/2 B5/4 A5/2 G5/2 | G5/4 B5/2 D6/2 B5/4 G5/4 | A5/2 G5/2 E5/2 C5/2 A4/4 C5/4 | B4/6 D#5/2 B4/8'},
   B:{ch:'C D Em Em C D B B',lead:'G5/4 E5/4 C5/4 E5/4 | F#5/4 D5/4 A4/4 D5/4 | G5/2 F#5/2 E5/4 B4/8 | E5/8 -/8 | G5/4 E5/4 C5/4 G5/4 | A5/4 F#5/4 D5/4 A5/4 | B5/8 A5/4 F#5/4 | D#5/8 B4/8',dr:['k...c...k...c.c.','h.h.h.h.h.h.h.h.']}}},
 frost:{bpm:92,bar:12,echo:[4,.42],lead:{i:'glocke',v:.2},bass:{p:'walzer',i:'bassT',v:.16},arp:{p:'auf',e:2,i:'funkel',v:.05,o:24},pad:{i:'luft',v:.025},order:'AAB',
  sec:{A:{ch:'F#m D A E F#m D C#m F#m',lead:'C#5/4 F#5/4 A5/4 | F#5/6 D5/2 F#5/4 | E5/4 A5/4 C#6/4 | B5/8 G#5/4 | C#6/4 A5/4 F#5/4 | D5/4 F#5/4 A5/4 | G#5/6 E5/2 C#5/4 | F#5/12'},
   B:{ch:'A E F#m C#m D A E C#',lead:'E5/8 C#5/4 | B4/4 E5/4 G#5/4 | A5/8 F#5/4 | E5/4 C#5/4 G#4/4 | F#5/4 A5/4 D6/4 | C#6/8 A5/4 | B5/4 G#5/4 E5/4 | F5/12'}}},
 glas:{bpm:108,echo:[3,.4],lead:{i:'spiel',v:.18},bass:{p:'halb',i:'bassT',v:.15},arp:{p:'hoch',e:1,i:'funkel',v:.035,o:24},pad:{i:'luft',v:.025},dr:'h...h...h...h.h.',order:'AAB',
  sec:{A:{ch:'F G Em Am F G C C',lead:'A5/2 C6/2 E6/4 D6/2 B5/2 G5/4 | B5/2 D6/2 G6/4 E6/2 D6/2 B5/4 | G5/2 B5/2 E6/4 D6/2 B5/2 G5/4 | A5/4 C6/4 E6/8 | A5/2 C6/2 F6/4 E6/2 C6/2 A5/4 | B5/2 D6/2 G6/4 D6/4 B5/4 | G5/2 C6/2 E6/2 G6/2 E6/4 C6/4 | C6/12 -/4'},
   B:{ch:'Am G F F Am G Em Em',ohne:'arp',lead:'E6/6 C6/2 A5/8 | D6/6 B5/2 G5/8 | C6/4 A5/4 F5/4 A5/4 | B5/8 A5/8 | E6/6 C6/2 A5/8 | D6/6 B5/2 G5/8 | B5/4 G5/4 E5/4 G5/4 | B5/12 -/4'}}},
 dun:{bpm:84,echo:[6,.35],lead:{i:'floete',v:.15,dbl:-12},bass:{p:'pedal',i:'bassT',v:.2},arp:{p:'gebrochen',e:2,i:'hell',v:.03,o:0},pad:{v:.025},dr:'k.......t.......',order:'AAB',
  sec:{A:{ch:'Am Am F E Am Am Dm E',lead:'A3/4 E4/4 D4/2 C4/2 B3/4 | C4/4 E4/4 A4/6 -/2 | F4/4 A4/2 C5/2 B4/4 A4/4 | G#4/8 E4/8 | A3/4 E4/4 D4/2 C4/2 B3/4 | C4/4 E4/4 A4/4 C5/4 | D5/4 A4/2 F4/2 D4/4 F4/4 | E4/12 -/4'},
   B:{ch:'C G Am E',lead:'E5/6 D5/2 C5/4 G4/4 | D5/6 B4/2 G4/8 | C5/4 A4/4 E4/4 A4/4 | B4/8 G#4/8'}}},
 muehle:{bpm:96,bar:12,echo:[3,.28],lead:{i:'puls',v:.13},bass:{p:'walzer',i:'bassT',v:.18},arp:{p:'aufab',e:1,i:'harfe',v:.04},pad:{v:.02},dr:'k...r...r...',order:'AAB',
  sec:{A:{ch:'Em C G D Em C B Em',lead:'B4/4 E5/4 G5/4 | E5/8 C5/4 | D5/4 G5/4 B5/4 | A5/8 F#5/4 | G5/4 E5/4 B4/4 | C5/4 E5/4 G5/4 | F#5/6 D#5/2 B4/4 | E5/12'},
   B:{ch:'G D Em Bm C G B B',lead:'D5/8 B4/4 | A4/4 D5/4 F#5/4 | G5/8 E5/4 | D5/4 B4/4 F#4/4 | E5/4 G5/4 C6/4 | B5/8 G5/4 | F#5/4 D#5/4 B4/4 | B4/12'}}},
 hoehle:{bpm:60,echo:[6,.6],lead:{i:'tropf',v:.2},bass:{p:'pedal',i:'bassP',v:.13,o:-12},pad:{v:.03,o:-12},dr:'........t.......',order:'A',
  sec:{A:{ch:'C#m C#m A G# C#m E A G#',lead:'-/4 G#4/2 -/6 E5/4 | -/8 C#5/2 -/2 D#5/4 | -/4 E5/2 -/2 C#5/4 A4/4 | G#4/8 -/8 | -/4 G#4/2 -/6 B4/4 | -/4 E5/2 -/2 G#5/8 | A5/4 -/4 E5/4 C#5/4 | D#5/8 -/8'}}},
 schmiede:{bpm:104,echo:[3,.1],lead:{i:'puls',v:.14,dbl:-12},bass:{p:'treib',i:'bassP',v:.18},pad:{v:.018},dr:['k...c...k.k.c...','..h...h...h...h.'],order:'AAB',
  sec:{A:{ch:'Dm Dm Bb A Dm F Gm A',lead:'D3/2 D3/2 -/2 F3/2 D3/2 -/2 A3/2 G3/2 | D3/2 D3/2 -/2 F3/2 A3/4 C4/4 | Bb3/2 Bb3/2 -/2 D4/2 F4/4 D4/4 | A3/2 A3/2 -/2 C#4/2 E4/4 -/4 | D4/2 D4/2 -/2 F4/2 D4/2 -/2 A4/2 G4/2 | F4/4 A4/4 C5/4 A4/4 | G4/2 Bb4/2 D5/4 Bb4/4 G4/4 | A4/4 C#5/4 E5/4 -/4'},B:{ch:'F C Gm A',lead:'A4/4 C5/4 F5/4 C5/4 | G4/4 C5/4 E5/4 C5/4 | Bb4/4 D5/4 G5/4 D5/4 | A4/4 C#5/4 E5/8'}}},
 frostbau:{bpm:72,echo:[4,.45],lead:{i:'spiel',v:.2},bass:{p:'pedal',i:'bassT',v:.14},arp:{p:'aufab',e:2,i:'funkel',v:.04,o:12},pad:{i:'luft',v:.02},order:'A',
  sec:{A:{ch:'Bm G D A Bm G F# Bm',lead:'F#5/4 B5/4 D6/4 C#6/4 | B5/4 G5/4 D5/8 | A5/4 D6/4 F#6/4 E6/4 | C#6/8 A5/8 | F#5/4 B5/4 D6/4 F#6/4 | G6/4 D6/4 B5/8 | A#5/4 C#6/4 F#6/4 C#6/4 | B5/12 -/4'}}},
 sternwarte:{bpm:80,bar:12,echo:[6,.5],lead:{i:'hell',v:.11},bass:{p:'wiege',i:'bassT',v:.15},arp:{p:'auf',e:2,i:'funkel',v:.045,o:24},pad:{i:'luft',v:.03},order:'AAB',
  sec:{A:{ch:'C D Em Bm C D G G',lead:'E5/6 G5/4 B5/2 | A5/6 F#5/6 | G5/4 B5/2 E6/6 | D6/6 B5/6 | E6/6 G6/4 E6/2 | F#6/6 D6/4 A5/2 | B5/4 D6/2 G6/6 | G6/12'},
   B:{ch:'Am Bm C D',lead:'C6/6 A5/6 | D6/6 B5/6 | E6/4 G6/2 E6/4 C6/2 | F#6/12'}}},
 thron:{bpm:58,echo:[4,.3],lead:{i:'orgel',v:.12,dbl:-12},bass:{p:'pedal',i:'bassP',v:.17,o:-12},pad:{v:.04},dr:'t.......t...t...',order:'A',
  sec:{A:{ch:'Dm Dm Bb A Dm Gm Edim A',lead:TH_MAL+' | D4/8 A4/4 G#4/4 | G4/4 Bb4/4 D5/8 | E5/4 Bb4/4 G4/4 E4/4 | A4/12 -/4'}}},
 shop:{bpm:116,sw:.16,echo:[3,.1],lead:{i:'kurz',v:.15},bass:{p:'lauf',i:'bassT',v:.2},pad:{v:.015},dr:'k.h.p.h.k.h.p.hh',order:'AAB',
  sec:{A:{ch:'F Bb C F F Dm Gm C',lead:'C5/2 F5/2 A5/2 F5/2 C5/2 F5/2 A5/4 | D5/2 F5/2 Bb5/2 F5/2 D5/4 F5/4 | E5/2 G5/2 C6/2 G5/2 E5/2 G5/2 Bb5/4 | A5/4 F5/4 C5/8 | C5/2 F5/2 A5/2 C6/2 A5/4 F5/4 | D5/2 F5/2 A5/2 D6/2 A5/4 F5/4 | G5/2 Bb5/2 D6/4 Bb5/2 G5/2 D5/4 | E5/4 G5/4 C6/4 -/4'},B:{ch:'Bb F Gm C',lead:'D5/4 F5/2 Bb5/6 A5/2 G5/2 | F5/4 A5/2 C6/6 A5/4 | G5/2 Bb5/2 D6/4 C6/2 Bb5/2 G5/4 | E5/4 G5/4 C6/8'}}},
 boss:{boss:1,vol:1.5,arp:{p:'puls',e:1,i:'kurz',v:.04,o:0},bpm:160,echo:[3,.1],lead:{i:'puls',v:.12,dbl:-12},bass:{p:'treib',i:'bassP',v:.2},pad:{v:.02},dr:['k.h.s.h.k.k.s.h.','T...............'],order:'AAB',
  sec:{A:{ch:'Am Am Dm E Am Am F E',lead:'A4/2 A4/2 C5/2 A4/2 E5/2 A4/2 D5/2 C5/2 | A4/2 A4/2 C5/2 E5/2 A5/4 G5/4 | F5/2 F5/2 A5/2 F5/2 C6/4 A5/4 | G#5/2 G#5/2 B5/2 E6/2 B5/4 G#5/4 | A5/2 A5/2 C6/2 A5/2 E6/2 A5/2 D6/2 C6/2 | A5/2 C6/2 E6/2 C6/2 A5/4 E5/4 | F5/2 A5/2 C6/2 A5/2 F5/4 A5/4 | G#5/4 B5/4 E6/4 -/4'},B:{ch:'Dm Dm E E Dm F E E',lead:'D5/2 F5/2 A5/2 F5/2 D5/2 F5/2 A5/4 | D6/4 C6/2 A5/2 F5/4 D5/4 | E5/2 G#5/2 B5/2 G#5/2 E5/2 G#5/2 B5/4 | E6/4 D6/2 B5/2 G#5/4 E5/4 | D5/2 F5/2 A5/2 D6/2 F6/4 E6/2 D6/2 | C6/2 A5/2 F5/2 A5/2 C6/4 A5/4 | B5/2 G#5/2 E5/2 G#5/2 B5/4 D6/4 | E6/6 F6/2 E6/8',dr:['k...s...k.k.s...','h.h.h.h.h.h.h.h.']}}},
 boss_nerida:{boss:1,vol:1.5,bpm:132,bar:12,echo:[3,.25],lead:{i:'floete',v:.15,dbl:-12},bass:{p:'wiege',i:'bassT',v:.2},arp:{p:'aufab',e:1,i:'harfe',v:.045},pad:{v:.02},dr:['k..h..s..h..','T...........'],order:'AAB',
  sec:{A:{ch:'Dm Bb Gm Dm Dm Bb A A',lead:'D5/2 F5/2 A5/2 D6/4 A5/2 | Bb5/4 D6/2 F6/4 D6/2 | Bb5/2 D6/2 G6/2 D6/4 Bb5/2 | A5/6 F5/4 D5/2 | D5/2 F5/2 A5/2 D6/4 F6/2 | F6/4 D6/2 Bb5/4 D6/2 | E6/4 C#6/2 A5/4 C#6/2 | E6/12'},B:{ch:'Gm Dm Edim A',lead:'Bb5/6 D6/6 | A5/6 F5/6 | Bb5/4 A5/2 G5/4 E5/2 | E5/4 A5/2 C#6/6'}}},
 boss_borvak:{boss:1,vol:1.5,arp:{p:'puls',e:2,i:'kurz',v:.04,o:0},bpm:96,echo:[3,.08],lead:{i:'tief',v:.16},bass:{p:'stampf',i:'bassP',v:.2,o:-12},pad:{v:.03,o:-12},dr:['k.......s...k.k.','....m.........m.','T.......T.......'],order:'AAB',
  sec:{A:{ch:'Cm Cm Ab G Cm Cm Fm G',lead:'C3/4 -/2 C3/2 Eb3/4 G3/4 | C3/4 -/2 C3/2 Bb2/4 G2/4 | Ab2/4 -/2 Ab2/2 C3/4 Eb3/4 | G2/4 -/2 G2/2 B2/4 D3/4 | C4/4 -/2 C4/2 Eb4/4 G4/4 | Eb4/4 G4/4 Bb4/8 | F4/4 Ab4/4 C5/4 Ab4/4 | G4/6 B4/2 D5/8'},B:{ch:'Ab G Cm Cm',lead:'Ab4/4 C5/4 Eb5/8 | B4/4 D5/4 G5/8 | G5/4 Eb5/4 C5/4 G4/4 | C5/12 -/4'}}},
 boss_ignar:{boss:1,vol:1.5,arp:{p:'puls',e:1,i:'kurz',v:.04,o:0},bpm:176,echo:[3,.08],L:2,lead:{i:'saege',v:.1,dbl:-12},bass:{p:'galopp',i:'bassP',v:.2},pad:{v:.02},dr:['k.hks.hkk.hks.hk','....c.......c...','T.......t.......'],order:'AAB',
  sec:{A:{ch:'Em F Em F Em Dm F E',lead:'E4/2 E4/1 E4/1 G4/2 E4/2 B4/2 E4/1 E4/1 A4/2 G4/2 | F4/2 F4/1 F4/1 A4/2 F4/2 C5/4 A4/4 | E4/2 E4/1 E4/1 G4/2 B4/2 E5/2 E5/1 E5/1 D5/2 B4/2 | F5/4 E5/2 C5/2 A4/4 F4/4 | E5/2 E5/1 E5/1 G5/2 E5/2 B5/2 E5/1 E5/1 A5/2 G5/2 | F5/4 A5/4 D6/4 A5/4 | F5/2 A5/2 C6/4 A5/2 F5/2 C5/4 | E5/4 G#5/4 B5/4 -/4'},B:{ch:'Am Dm F E',lead:'A5/4 E5/2 C5/2 A5/4 C6/4 | A5/4 F5/2 D5/2 A5/4 D6/4 | C6/2 A5/2 F5/2 A5/2 C6/4 F6/4 | E6/4 B5/4 G#5/4 E5/4'}}},
 boss_ysolde:{boss:1,vol:1.5,bpm:150,bar:12,echo:[4,.3],lead:{i:'glocke',v:.2,dbl:-12},bass:{p:'walzer',i:'bassT',v:.2},arp:{p:'auf',e:2,i:'hell',v:.03},pad:{v:.02},dr:['k...s...s...','T...........'],order:'AAB',
  sec:{A:{ch:'F#m D C#m F#m F#m D C# C#',lead:'C#5/4 F#5/4 A5/4 | F#5/4 D5/4 A4/4 | G#5/4 B5/4 E6/4 | C#6/8 A5/4 | C#6/4 A5/4 F#5/4 | D6/4 A5/4 F#5/4 | F5/4 G#5/4 C#6/4 | C#6/12'},B:{ch:'Bm C#m D C#',lead:'D5/8 F#5/4 | E5/8 G#5/4 | A5/4 D6/4 F#6/4 | F6/8 C#6/4'}}},
 boss_seraphon:{boss:1,vol:1.5,bpm:150,bar:14,echo:[4,.35],lead:{i:'hell',v:.12,dbl:-12},bass:{p:'sieben',i:'bassT',v:.2},arp:{p:'hoch',e:2,i:'funkel',v:.04,o:24},pad:{i:'luft',v:.025},dr:['k...h.s...h.s.','T.......t.....'],order:'AAB',
  sec:{A:{ch:'Em Edim Am B Em Edim Am B',lead:'E5/2 G5/2 B5/2 E6/2 D6/2 B5/2 G5/2 | E5/2 G5/2 Bb5/2 E6/2 C#6/2 Bb5/2 G5/2 | C5/2 E5/2 A5/2 C6/2 B5/2 A5/2 E5/2 | B4/2 D#5/2 F#5/2 B5/4 A5/2 F#5/2 | E6/4 B5/2 G5/2 E6/2 D6/2 B5/2 | E6/4 Bb5/2 G5/2 E6/2 C#6/2 Bb5/2 | C6/4 A5/2 E5/2 C6/2 B5/2 A5/2 | B5/6 D#6/4 F#6/4'},B:{ch:'Am F#dim B B',lead:'A5/4 E5/2 C5/2 A5/2 E5/2 C6/2 | A5/4 F#5/2 C5/2 A5/2 F#5/2 C6/2 | B5/4 F#5/2 D#5/2 B5/2 F#5/2 D#6/2 | F#6/8 D#6/6'}}},
 boss_malgrim:{boss:1,vol:1.5,arp:{p:'puls',e:1,i:'kurz',v:.04,o:0},bpm:168,echo:[3,.14],lead:{i:'saege',v:.1,dbl:-12},zwei:{i:'orgel',v:.05},bass:{p:'treib',i:'bassP',v:.2},pad:{v:.03},dr:['k.h.s.hkk.h.s.hh','t...............'],order:'AAB',
  sec:{A:{ch:'Dm Dm Bb A Dm Gm Bb A',lead:'D5/4 A5/2 G#5/2 F5/2 E5/2 D5/4 | D5/2 F5/2 A5/2 D6/2 A5/4 F5/4 | Bb5/4 D6/2 F6/2 D6/4 Bb5/4 | A5/4 C#6/4 E6/6 -/2 | D6/4 A6/2 G#6/2 F6/2 E6/2 D6/4 | G5/2 Bb5/2 D6/4 Bb5/2 G5/2 D6/4 | Bb5/2 D6/2 F6/4 E6/2 D6/2 Bb5/4 | A5/4 E6/4 C#6/8',zwei:TH_MAL+' | '+TH_MAL},
   B:{ch:'Bb Gm Edim A',lead:'Bb5/4 D6/4 F6/6 E6/2 | D6/4 Bb5/4 G5/8 | G5/4 Bb5/4 E6/4 G6/4 | A6/8 E6/4 C#6/4',zwei:'F4/8 Bb4/8 | D4/8 G4/8 | E4/8 Bb4/8 | E4/8 A4/8'}}},
 fin:{bpm:84,echo:[3,.35],lead:{i:'floete',v:.17},bass:{p:'halb',i:'bassT',v:.18},arp:{p:'aufab',e:2,i:'harfe',v:.055},pad:{i:'luft',v:.03},order:'AB',
  sec:{A:{ch:'C G Am F C G F G',lead:TH_TAL},B:{ch:'Am F C G Am F Dm|E Am',lead:TH_ASH}}},
 abschied:{bpm:60,echo:[6,.45],lead:{i:'floete',v:.17},bass:{p:'pedal',i:'bassT',v:.16},arp:{p:'auf',e:4,i:'harfe',v:.06},pad:{i:'luft',v:.035},order:'AB',
  sec:{A:{ch:'Am Em F C Dm Am E Am',lead:'E5/8 C5/4 A4/4 | B4/8 G4/8 | A4/4 C5/4 F5/6 E5/2 | E5/12 -/4 | F5/8 D5/4 A4/4 | C5/8 A4/8 | B4/4 G#4/4 E4/4 G#4/4 | A4/12 -/4'},
   B:{ch:'Am F C G',lead:'A4/4 C5/2 E5/6 D5/2 C5/2 | C5/4 A4/2 F4/6 G4/4 | E5/4 G5/2 E5/6 D5/2 C5/2 | D5/8 B4/4 G4/4'}}},
 heim:{bpm:92,echo:[3,.3],lead:{i:'quad',v:.12,dbl:-12},zwei:{i:'orgel',v:.06},bass:{p:'treib',i:'bassT',v:.2},arp:{p:'aufab',e:2,i:'harfe',v:.045},pad:{v:.03},order:'IAQBD',
  sec:{I:{ch:'Am F G Am',ohne:'bass',li:'floete',lv:.17,lead:'E5/8 D5/4 C5/4 | A4/8 C5/4 D5/4 | E5/4 G5/4 D5/8 | E5/12 -/4',dr:'................'},
   A:{ch:'Am F C G',lead:'A4/4 C5/2 D5/2 E5/6 G5/2 | A5/4 G5/2 E5/2 C5/4 D5/4 | E5/4 G5/2 E5/2 D5/2 C5/2 G4/4 | D5/6 E5/2 D5/4 B4/4',dr:['t...t.t.t...t.tt','..r...r...r...r.']},
   Q:{ch:'Am Dm F E',ohne:'bass',li:'floete',lv:.18,lead:'A4/8 E5/8 | D5/8 C5/4 A4/4 | C5/8 D5/4 E5/4 | E5/8 -/8',dr:'................'},
   B:{ch:'F G Am C F G E E',lead:'C6/6 A5/2 F5/4 A5/4 | D6/6 B5/2 G5/4 B5/4 | E6/4 C6/2 A5/2 E6/4 G6/4 | G6/8 E6/4 C6/4 | F6/4 E6/2 C6/2 A5/4 C6/4 | D6/4 B5/2 G5/2 D6/4 G6/4 | E6/8 B5/4 G#5/4 | E6/12 -/4',zwei:'A4/8 C5/8 | B4/8 D5/8 | C5/8 E5/8 | E5/8 G5/8 | A4/8 C5/8 | B4/8 D5/8 | G#4/8 B4/8 | G#4/16',dr:['T.t.t.T.t.t.T.tt','k...s...k...s.s.','h.h.h.h.h.h.h.h.']},
   D:{ch:'C G Am F',bp:'halb',li:'floete',lv:.18,lead:TH_TAL.split('|').slice(0,4).join('|'),dr:'t...............'}}}};

/* ---- Edo 13:11: alle Stücke so ausgearbeitet wie die Heimkehr: Auftakt, Thema, ruhiger Teil, Höhepunkt mit zweiter Stimme und vollerem Schlagwerk ---- */
const AUFBAU={
 titel:['IAQHB',{I:{aus:'A',takte:[0,4],li:'glocke',lv:.2,ohne:'bass',dr:'.'},Q:{aus:'A',takte:[4,8],li:'floete',lv:.17,ohne:'bass',dr:'.'},H:{aus:'A',tr:12,zwei:'auto',dr:['t...t.t.t...t.tt','....s.......s...','..r...r...r...r.'],wirbel:1}}],
 over:['IABHE',{I:{aus:'A',takte:[0,4],li:'floete',lv:.17,ohne:'bass',dr:'.'},H:{aus:'A',zwei:'auto2',dr:['k...h.s.k.k.h.s.','..r.r.r...r.r.r.','T...............'],wirbel:1},E:{aus:'A',takte:[4,8],li:'floete',lv:.17,zwei:'auto',dr:'t...............'}}],
 wald:['IABHQ',{I:{aus:'A',takte:[0,4],li:'spiel',lv:.18,ohne:'bass',dr:'.'},H:{aus:'A',zwei:'auto',dr:['k.....s.....','r..r..r..r..'],wirbel:2},Q:{aus:'B',takte:[4,8],li:'spiel',lv:.17,ohne:'bass',dr:'.'}}],
 moor:['IAHQ',{I:{aus:'A',takte:[0,4],li:'tropf',lv:.18,ld:0,tr:12,ohne:'bass',dr:'.'},H:{aus:'A',tr:12,zwei:'auto',ztr:-12,dr:['.......m.....m..','t...............','..r.....r.r.....']},Q:{aus:'A',takte:[4,8],li:'floete',lv:.14,ohne:'bass',dr:'.'}}],
 schlacke:['IABHQ',{I:{aus:'A',takte:[0,4],stumm:1,ohne:'pad',dr:['k...c...k.k.c...']},H:{aus:'A',zwei:'auto',dr:['k.h.c.h.k.k.c.h.','T.......T.......','..r.r...r.r.r.r.'],wirbel:1},Q:{aus:'B',takte:[0,4],li:'floete',lv:.15,ohne:'bass',dr:'....c.......c...'}}],
 frost:['IABHQ',{I:{aus:'A',takte:[0,4],ohne:'bass arp',dr:'.'},H:{aus:'A',zwei:'auto2',dr:['k...r...r...','........h...']},Q:{aus:'A',takte:[4,8],li:'floete',lv:.16,ohne:'bass',dr:'.'}}],
 glas:['IABHQ',{I:{aus:'A',takte:[0,4],ohne:'bass arp',dr:'.'},H:{aus:'A',zwei:'auto',dr:['k...h...k.h.h...','..r...r...r...r.']},Q:{aus:'B',takte:[4,8],li:'glocke',lv:.2,ohne:'bass',dr:'.'}}],
 dun:['IABHQ',{I:{aus:'A',takte:[0,4],stumm:1,dr:'t.......t.......'},H:{aus:'A',tr:12,zwei:'auto',ztr:-12,dr:['k...t...k.t.t...','..r...r...r...r.'],wirbel:2},Q:{aus:'B',li:'spiel',lv:.17,ohne:'bass',dr:'.'}}],
 muehle:['IABHQ',{I:{aus:'A',takte:[0,4],li:'spiel',lv:.17,ohne:'bass',dr:'.'},H:{aus:'A',zwei:'auto',dr:['k...s...r...','r.r.r.r.r.r.'],wirbel:1},Q:{aus:'B',takte:[4,8],li:'floete',lv:.16,ohne:'bass',dr:'.'}}],
 hoehle:['AHQ',{H:{aus:'A',zwei:'auto',zv:.8,dr:['........t.......','....r.......r.r.']},Q:{aus:'A',takte:[4,8],tr:-12,ohne:'bass',dr:'.'}}],
 schmiede:['IABHQ',{I:{aus:'A',takte:[0,4],stumm:1,ohne:'pad',dr:['k...c...k.k.c...']},H:{aus:'A',tr:12,zwei:'auto',ztr:-12,dr:['k.h.c.h.k.k.c.h.','T.......T.......'],wirbel:1},Q:{aus:'B',li:'floete',lv:.15,tr:12,dr:['....c.......c...']}}],
 frostbau:['IAHQ',{I:{aus:'A',takte:[0,4],ohne:'bass arp',dr:'.'},H:{aus:'A',zwei:'auto2',dr:'t...............'},Q:{aus:'A',takte:[4,8],li:'floete',lv:.15,tr:-12,ohne:'bass',dr:'.'}}],
 sternwarte:['IABHQ',{I:{aus:'A',takte:[0,4],ohne:'bass',dr:'.'},H:{aus:'A',zwei:'auto',dr:['t.....r.....','...r.....r..']},Q:{aus:'B',li:'glocke',lv:.2,tr:-12,ohne:'bass arp',dr:'.'}}],
 thron:['IAHQ',{I:{aus:'A',takte:[0,4],stumm:1,dr:'t...............'},H:{aus:'A',tr:12,zwei:'auto',ztr:-12,dr:['t...t...t.t.t.tt','....m.......m...'],wirbel:2},Q:{aus:'A',takte:[0,4],li:'floete',lv:.14,ohne:'bass',dr:'.'}}],
 shop:['IABH',{I:{aus:'A',takte:[0,4],ohne:'bass',dr:'..h...h...h...hh'},H:{aus:'A',zwei:'auto2',dr:['k.h.p.h.k.h.p.hh','..r...r...r...r.'],wirbel:1}}],
 fin:['IABH',{I:{aus:'A',takte:[0,4],li:'spiel',lv:.18,ohne:'bass',dr:'.'},H:{aus:'A',zwei:'auto',dr:['t.......t.......','..r...r...r...r.']}}],
 abschied:['IABHQ',{I:{aus:'A',takte:[0,4],stumm:1},H:{aus:'A',zwei:'auto',zv:1.2,dr:'t...............'},Q:{aus:'B',li:'spiel',lv:.18,ohne:'bass'}}],
 boss:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,ohne:'pad',wirbel:1},H:{aus:'A',zwei:'auto',zv:1.1,dr:['k.h.s.hkk.k.s.hh','T.......T.......'],wirbel:1}}],
 boss_nerida:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,wirbel:1},H:{aus:'A',zwei:'auto',zv:1.1,dr:['k..h..s..hkk','T.....T.....'],wirbel:1}}],
 boss_borvak:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,wirbel:2},H:{aus:'A',takte:[4,8],zwei:'auto',zv:1.1,ztr:-12,dr:['k...k...s...k.k.','T...m...T...m.m.'],wirbel:2}}],
 boss_ignar:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,wirbel:1},H:{aus:'A',zwei:'auto',zv:1.1,dr:['k.kks.kkk.kks.kk','T...c...T...c...'],wirbel:1}}],
 boss_ysolde:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,wirbel:1},H:{aus:'A',zwei:'auto',zv:1.1,dr:['k...s.k.s...','T...........','..r...r...r.'],wirbel:1}}],
 boss_seraphon:['IABH',{I:{aus:'A',takte:[0,4],stumm:1,wirbel:1},H:{aus:'A',zwei:'auto',zv:1.1,dr:['k...h.s.k.h.s.','T.......t.....'],wirbel:1}}],
 boss_malgrim:['IAABH',{I:{aus:'A',takte:[0,4],stumm:1,zwei:TH_MAL,wirbel:2},H:{aus:'A',tr:0,dr:['k.hks.hkk.hks.hk','T...T...T...T.tt'],wirbel:2}}]};
for(const k in AUFBAU){const [o,S]=AUFBAU[k];NEU[k].order=o;Object.assign(NEU[k].sec,S);}
for(const k in NEU)SONGS[k]=NEU[k];for(const k in SONGS)if(k==='haus'||/^haus\d+$/.test(k))SONGS[k]=NEU.shop;
