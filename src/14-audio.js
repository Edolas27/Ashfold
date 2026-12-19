/* ---------------- Audio ---------------- */
let AC=null,master,musicGain,sfxGain,musicOn=true,curSong=null,seqStep=0,nextTime=0;
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=0.55;master.connect(AC.destination);
  musicGain=AC.createGain();musicGain.gain.value=0.22;musicGain.connect(master);sfxGain=AC.createGain();sfxGain.gain.value=0.5;sfxGain.connect(master);nextTime=AC.currentTime+0.1;}catch(e){AC=null;}}
function tone(f,dur,type='square',vol=0.3,when=0,slide=0,dest){if(!AC)return;dest=dest||sfxGain;const t=AC.currentTime+Math.max(0,when);
  const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+dur);
  gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(gn);gn.connect(dest);o.start(t);o.stop(t+dur+0.03);}
let NOISE=null;
function noise(dur,vol=0.3,freq=1500,when=0){if(!AC)return;if(!NOISE){NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const t=AC.currentTime+when;const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=0.8;
  const gn=AC.createGain();gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(0.001,t+dur);s.connect(f);f.connect(gn);gn.connect(sfxGain);s.start(t);s.stop(t+dur+0.03);}
let lastBlip=0;
const SFX={
 sword:()=>{noise(.12,.3,3000);tone(900,.08,'triangle',.08,0,.5);},
 hit:()=>{tone(300,.12,'square',.22,0,.4);noise(.06,.2,1200);},
 kill:()=>{noise(.3,.32,700);tone(520,.2,'square',.12,0,.25);},
 hurt:()=>{tone(220,.3,'sawtooth',.3,0,.35);},
 rupee:()=>{tone(1320,.06,'square',.13);tone(1760,.14,'square',.13,.06);},
 heart:()=>{tone(880,.08,'triangle',.3);tone(1175,.14,'triangle',.3,.08);},
 item:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.16,'square',.14,i*.08));},
 fanfare:()=>{[392,392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i==7?.6:.14,'square',.15,i*.12));[196,262,330,392].forEach((f,i)=>tone(f,.4,'triangle',.25,i*.24));},
 secret:()=>{[523,659,784,988,1175,1568].forEach((f,i)=>tone(f,.2,'triangle',.25,i*.07));tone(2093,.5,'sine',.12,.45);},
 rumble:()=>{noise(0.95,.55,80);noise(0.7,.35,150,.12);tone(50,.9,'sawtooth',.13,0,.7);},
 roar:()=>{tone(190,.75,'sawtooth',.2,0,.35);tone(125,.85,'square',.14,.05,.4);noise(.75,.38,420);noise(.5,.25,900,.1);},
 door:()=>{noise(.25,.35,250);tone(110,.25,'square',.15,0,.6);},
 unlock:()=>{tone(1200,.05,'square',.15);tone(800,.08,'square',.15,.05);noise(.2,.3,300,.1);},
 arrow:()=>{noise(.08,.2,4000);tone(1400,.1,'triangle',.1,0,.4);},
 clank:()=>{tone(1800,.07,'square',.18);tone(2400,.12,'triangle',.12,.02);noise(.05,.2,5000);},
 spit:()=>{noise(.08,.22,900);tone(400,.08,'square',.12,0,1.6);},
 thud:()=>{noise(.4,.5,150);tone(70,.35,'square',.25,0,.5);},
 bosshit:()=>{tone(160,.25,'sawtooth',.3,0,.5);noise(.15,.3,800);},
 bossdie:()=>{for(let i=0;i<8;i++){noise(.3,.35,300+i*150,i*.12);tone(400-i*30,.2,'square',.12,i*.12,.5);}},
 cut:()=>{noise(.1,.25,2200);},
 pot:()=>{noise(.15,.3,1600);tone(700,.06,'square',.1,0,.5);},
 empty:()=>{tone(200,.08,'square',.15);},
 blip:()=>{if(!AC)return;if(AC.currentTime-lastBlip<0.05)return;lastBlip=AC.currentTime;tone(1100,.025,'square',.05);},
 stun:()=>{tone(300,.3,'triangle',.25,0,3);},
 dead:()=>{[392,370,349,330,311,294].forEach((f,i)=>tone(f,.2,'square',.15,i*.15));}
};
function sfx(n){try{SFX[n]&&SFX[n]();}catch(e){}}
const SONGS={
 thron:{bpm:60,lw:'square',bw:'square',lv:.06,bv:.09,
  lead:[48,0,0,0,0,0,51,0,0,0,0,0,50,0,0,0,47,0,0,0,0,0,0,0,48,0,0,0,0,0,0,0],
  bass:[24,0,0,0,0,0,0,0,24,0,0,0,0,0,0,0,23,0,0,0,0,0,0,0,24,0,0,0,31,0,0,0]},
 glas:{bpm:104,lw:'triangle',bw:'triangle',lv:.18,bv:.16,
  lead:[79,0,83,0,86,0,83,0,81,0,84,0,88,0,84,0,79,0,83,0,86,0,91,0,90,0,86,0,83,0,0,0,76,0,79,0,83,0,79,0,78,0,81,0,84,0,81,0,79,0,83,0,86,0,83,0,81,0,78,0,79,0,0,0],
  bass:[43,0,0,0,50,0,0,0,45,0,0,0,52,0,0,0,43,0,0,0,50,0,0,0,47,0,0,0,54,0,0,0,40,0,0,0,47,0,0,0,42,0,0,0,49,0,0,0,43,0,0,0,50,0,0,0,45,0,0,0,43,0,0,0]},
 sternwarte:{bpm:72,lw:'triangle',bw:'triangle',lv:.17,bv:.12,
  lead:[72,0,0,79,0,0,84,0,83,0,0,0,79,0,0,0,70,0,0,77,0,0,82,0,81,0,0,0,77,0,0,0],
  bass:[36,0,0,0,43,0,0,0,48,0,0,0,43,0,0,0,34,0,0,0,41,0,0,0,46,0,0,0,41,0,0,0]},
 frost:{bpm:88,lw:'triangle',bw:'triangle',lv:.2,bv:.14,
  lead:[76,0,0,79,0,0,83,0,81,0,0,0,79,0,0,0,74,0,0,78,0,0,81,0,79,0,0,0,76,0,0,0,76,0,0,79,0,0,83,0,84,0,83,0,81,0,0,0,79,0,78,0,76,0,74,0,76,0,0,0,0,0,0,0],
  bass:[52,0,0,0,59,0,0,0,52,0,0,0,59,0,0,0,50,0,0,0,57,0,0,0,50,0,0,0,57,0,0,0,48,0,0,0,55,0,0,0,48,0,0,0,55,0,0,0,47,0,0,0,54,0,0,0,52,0,0,0,59,0,0,0]},
 frostbau:{bpm:76,lw:'triangle',bw:'square',lv:.16,bv:.05,
  lead:[71,0,0,0,76,0,0,0,74,0,71,0,0,0,0,0,69,0,0,0,74,0,0,0,72,0,69,0,0,0,0,0],
  bass:[40,0,0,0,0,0,47,0,0,0,0,0,40,0,0,0,38,0,0,0,0,0,45,0,0,0,0,0,38,0,0,0]},
 schlacke:{bpm:112,lw:'square',bw:'triangle',lv:.08,bv:.26,
  lead:[64,0,64,67,0,64,0,62,64,0,0,0,59,0,0,0,64,0,64,67,0,69,0,67,66,0,0,0,62,0,0,0,64,0,64,67,0,71,0,72,71,0,69,0,67,0,0,0,66,0,64,0,62,0,61,0,64,0,0,0,0,0,0,0],
  bass:[40,0,40,0,47,0,40,0,40,0,40,0,47,0,40,0,36,0,36,0,43,0,36,0,38,0,38,0,45,0,38,0,40,0,40,0,47,0,40,0,36,0,36,0,43,0,36,0,38,0,38,0,45,0,37,0,40,0,40,0,47,0,0,0]},
 schmiede:{bpm:100,lw:'square',bw:'square',lv:.07,bv:.1,
  lead:[52,0,0,55,0,0,52,0,58,0,57,0,55,0,0,0,52,0,0,55,0,0,52,0,60,0,58,0,57,0,0,0],
  bass:[28,0,28,0,0,0,28,0,28,0,28,0,0,0,35,0,28,0,28,0,0,0,28,0,26,0,26,0,0,0,33,0]},
 moor:{bpm:78,lw:'triangle',bw:'triangle',lv:.18,bv:.2,
  lead:[62,0,0,0,65,0,64,0,62,0,0,0,57,0,0,0,60,0,0,0,63,0,62,0,60,0,0,0,55,0,0,0,62,0,0,0,65,0,69,0,68,0,0,0,65,0,0,0,64,0,62,0,61,0,62,0,57,0,0,0,0,0,0,0],
  bass:[38,0,0,0,0,0,45,0,38,0,0,0,0,0,45,0,36,0,0,0,0,0,43,0,36,0,0,0,0,0,43,0,38,0,0,0,0,0,45,0,41,0,0,0,0,0,48,0,37,0,0,0,0,0,45,0,38,0,0,0,0,0,0,0]},
 hoehle:{bpm:66,lw:'triangle',bw:'square',lv:.16,bv:.05,
  lead:[57,0,0,0,0,0,60,0,0,0,0,0,64,0,63,0,0,0,0,0,56,0,0,0,59,0,0,0,0,0,0,0],
  bass:[33,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,32,0,0,0,0,0,0,0,39,0,0,0,0,0,0,0]},
 wald:{bpm:96,lw:'triangle',bw:'triangle',lv:.2,bv:.16,
  lead:[69,0,0,72,0,0,76,0,74,0,72,0,71,0,0,0,67,0,0,71,0,0,74,0,72,0,71,0,69,0,0,0,69,0,0,72,0,0,76,0,79,0,77,0,76,0,0,0,74,0,72,0,71,0,68,0,69,0,0,0,0,0,0,0],
  bass:[45,0,0,0,52,0,0,0,45,0,0,0,52,0,0,0,43,0,0,0,50,0,0,0,43,0,0,0,50,0,0,0,41,0,0,0,48,0,0,0,41,0,0,0,48,0,0,0,40,0,0,0,47,0,0,0,45,0,0,0,52,0,0,0]},
 muehle:{bpm:84,lw:'square',bw:'triangle',lv:.07,bv:.22,
  lead:[64,0,67,0,71,0,67,0,64,0,67,0,72,0,67,0,62,0,66,0,69,0,66,0,62,0,66,0,71,0,66,0],
  bass:[40,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,38,0,0,0,0,0,0,0,38,0,0,0,47,0,0,0]},
 over:{bpm:138,lw:'square',bw:'triangle',lv:.1,bv:.28,
  lead:[72,0,76,79,77,76,74,0,72,0,67,0,69,71,72,0,74,0,77,81,79,77,76,0,74,0,72,71,72,0,0,0,
        76,0,79,84,83,81,79,0,77,0,76,74,72,74,76,0,77,76,74,72,71,72,74,71,67,0,0,0,0,0,0,0],
  bass:[48,0,55,0,48,0,55,0,53,0,57,0,55,0,55,0,50,0,57,0,53,0,57,0,55,0,59,0,48,0,55,0,
        45,0,52,0,45,0,52,0,41,0,48,0,43,0,50,0,41,0,48,0,43,0,50,0,43,0,47,0,43,0,50,0]},
 dun:{bpm:92,lw:'triangle',bw:'square',lv:.2,bv:.07,
  lead:[69,0,72,0,76,0,75,0,74,0,0,0,69,0,0,0,68,0,71,0,76,0,74,0,72,0,0,0,71,0,0,0],
  bass:[45,0,0,0,52,0,0,0,44,0,0,0,52,0,0,0,41,0,0,0,48,0,0,0,40,0,0,0,47,0,0,0]},
 shop:{bpm:104,lw:'triangle',bw:'triangle',lv:.2,bv:.22,
  lead:[76,0,79,0,81,79,76,0,74,0,76,0,72,0,0,0,76,0,79,0,84,83,81,0,79,0,77,76,74,0,0,0],
  bass:[48,0,55,0,52,0,55,0,45,0,52,0,48,0,52,0,41,0,48,0,45,0,48,0,43,0,50,0,47,0,50,0]},
 boss:{bpm:168,lw:'square',bw:'triangle',lv:.09,bv:.3,
  lead:[69,72,69,75,69,72,69,76,68,71,68,74,68,71,68,76,65,69,65,72,65,69,65,74,64,68,64,71,64,68,71,74],
  bass:[45,45,0,45,45,0,45,0,44,44,0,44,44,0,44,0,41,41,0,41,41,0,41,0,40,40,0,40,40,0,40,0]}
};
const mid=n=>440*Math.pow(2,(n-69)/12);
SONGS.fin=Object.assign({},SONGS.over,{bpm:92,lw:'triangle',bw:'triangle',lv:.22,bv:.2});
function setMusic(n){if(curSong===n)return;curSong=n;seqStep=0;if(AC)nextTime=AC.currentTime+0.1;}
function musicTick(){if(!AC||!curSong||!musicOn)return;const s=SONGS[curSong];const st=60/s.bpm/2;
  if(nextTime<AC.currentTime-0.3)nextTime=AC.currentTime+0.05;
  while(nextTime<AC.currentTime+0.15){const w=nextTime-AC.currentTime;const l=s.lead[seqStep%s.lead.length];if(l)tone(mid(l),st*0.95,s.lw,s.lv,w,0,musicGain);
    const b=s.bass[seqStep%s.bass.length];if(b)tone(mid(b),st*1.7,s.bw,s.bv,w,0,musicGain);seqStep++;nextTime+=st;}}
