/* ---------------- Runde 3f: eigene Bossmusik je Boss, Abschied und Heimkehr ins Dorf ---------------- */
var MUSR=1;
function musicTick(){if(!AC||!curSong||!musicOn)return;const s=SONGS[curSong];const st=60/(s.bpm*(s.boss?MUSR:1))/2;
  if(nextTime<AC.currentTime-0.3)nextTime=AC.currentTime+0.05;
  while(nextTime<AC.currentTime+0.15){const w=nextTime-AC.currentTime,n=seqStep;const l=s.lead[n%s.lead.length];if(l)tone(mid(l),st*(s.ll||0.95),s.lw,s.lv,w,0,musicGain);
    const b=s.bass[n%s.bass.length];if(b)tone(mid(b),st*(s.bl||1.7),s.bw,s.bv,w,0,musicGain);
    if(s.echo&&n>=s.echo[0]){const h=s.lead[(n-s.echo[0])%s.lead.length];if(h)tone(mid(h+s.echo[1]),st*0.9,s.ew||'triangle',s.lv*0.5,w,0,musicGain);}
    if(s.drum){const d=s.drum[n%s.drum.length];if(d===1)tone(140,0.11,'sine',0.5,w,0.3,musicGain);else if(d===2){tone(240,0.07,'square',0.1,w,0.45,musicGain);tone(2100,0.035,'sawtooth',0.045,w,0,musicGain);}else if(d===3)tone(5400,0.02,'square',0.025,w,0,musicGain);}
    seqStep++;nextTime+=st;}}
(()=>{const R=(a,n)=>{let o=[];for(let k=0;k<n;k++)o=o.concat(a);return o;};
 SONGS.boss={boss:1,bpm:150,lw:'square',bw:'triangle',lv:.085,bv:.3,drum:[1,0,2,0,1,1,2,0],
  lead:[64,64,67,64,71,69,67,64, 62,62,66,62,69,67,66,62, 64,64,67,64,71,72,74,71, 76,0,74,0,71,69,67,66, 76,0,76,74,71,0,74,0, 72,0,72,71,67,0,71,0, 69,0,69,67,64,0,67,69, 71,74,71,67,66,0,63,0],
  bass:[40,0,40,40,0,40,47,0, 38,0,38,38,0,38,45,0, 40,0,40,40,0,40,47,0, 36,0,36,36,38,0,38,0, 36,0,36,36,0,36,43,0, 36,0,36,36,0,36,43,0, 33,0,33,33,0,33,40,0, 35,0,35,35,35,0,35,0]};
 SONGS.boss_nerida={boss:1,bpm:132,lw:'triangle',bw:'triangle',lv:.2,bv:.2,bl:1.1,echo:[3,-12],ew:'sine',
  lead:[74,0,77,81,0,77,74,0, 72,0,76,79,0,76,72,0, 70,0,74,77,0,74,70,0, 69,0,73,76,0,81,0,0, 81,82,81,77,74,0,77,0, 79,81,79,76,72,0,76,0, 77,79,77,74,70,0,74,77, 76,0,73,0,69,73,76,81],
  bass:R([38,45,50,45,38,45,50,45, 36,43,48,43,36,43,48,43, 34,41,46,41,34,41,46,41, 33,40,45,40,33,40,45,40],2)};
 SONGS.boss_borvak={boss:1,bpm:108,lw:'square',bw:'sawtooth',lv:.085,bv:.14,bl:0.9,drum:[1,0,0,3,2,0,1,3],
  lead:[57,0,0,57,63,0,57,0, 56,0,0,56,62,0,56,0, 57,0,0,57,63,0,65,0, 68,0,66,0,63,0,60,0, 69,0,69,0,75,74,69,0, 68,0,68,0,74,72,68,0, 69,0,72,0,75,0,77,0, 80,78,75,72,69,66,63,60],
  bass:R([33,33,0,33,33,0,39,0, 32,32,0,32,32,0,38,0, 33,33,0,33,33,0,39,0, 32,0,30,0,27,0,24,0],2)};
 SONGS.boss_ignar={boss:1,bpm:184,lw:'sawtooth',bw:'square',lv:.06,bv:.1,bl:0.8,drum:[1,3,2,3,1,1,2,3],
  lead:[76,77,76,72,76,77,79,77, 76,72,71,72,76,0,76,0, 77,79,77,74,77,79,81,79, 77,74,72,74,77,0,79,0, 83,0,81,79,77,0,76,0, 81,0,79,77,76,0,72,0, 83,84,83,79,81,83,81,77, 76,77,76,72,71,72,76,0],
  bass:[40,40,52,40,40,52,40,41, 40,40,52,40,40,52,40,41, 41,41,53,41,41,53,41,43, 41,41,53,41,43,43,55,43, 45,45,57,45,45,57,45,45, 43,43,55,43,43,55,43,43, 41,41,53,41,41,53,41,41, 40,40,52,40,47,47,59,47]};
 SONGS.boss_ysolde={boss:1,bpm:120,lw:'triangle',bw:'triangle',lv:.2,bv:.17,ll:1.6,echo:[2,12],ew:'sine',drum:[0,0,3,0,0,0,3,0],
  lead:[85,0,0,81,0,0,78,0, 80,0,0,76,0,0,73,0, 78,0,81,0,85,0,88,0, 87,0,0,0,85,0,83,0, 90,0,88,85,0,81,85,0, 88,0,87,83,0,80,83,0, 85,0,83,81,0,78,81,0, 80,0,81,0,83,0,80,0],
  bass:R([42,0,49,0,54,0,49,0, 40,0,47,0,52,0,47,0, 38,0,45,0,50,0,45,0, 37,0,44,0,49,0,44,0],2)};
 SONGS.boss_seraphon={boss:1,bpm:152,lw:'square',bw:'triangle',lv:.07,bv:.24,echo:[4,7],ew:'square',drum:[1,0,3,0,2,0,3,3],
  lead:[72,76,78,83,78,76,72,0, 74,78,80,85,80,78,74,0, 72,76,78,83,84,83,78,76, 79,0,78,0,74,0,71,0, 84,0,83,0,78,76,78,0, 86,0,85,0,80,78,80,0, 84,83,78,76,72,76,78,83, 86,0,0,83,0,0,79,0],
  bass:R([36,0,43,0,48,0,43,0, 38,0,45,0,50,0,45,0, 36,0,43,0,48,0,43,0, 31,0,38,0,43,0,38,0],2)};
 SONGS.boss_malgrim={boss:1,bpm:176,lw:'sawtooth',bw:'sawtooth',lv:.065,bv:.11,bl:0.8,echo:[8,-12],ew:'square',drum:[1,3,2,1,1,3,2,3],
  lead:[72,0,75,79,0,84,82,79, 80,0,79,75,0,72,74,75, 77,0,80,84,0,89,87,84, 86,0,83,79,0,74,79,83, 84,84,0,82,80,0,79,0, 80,80,0,79,77,0,75,0, 77,79,80,82,84,86,87,89, 91,0,0,86,0,83,79,74],
  bass:R([36,0,36,36,36,0,36,36, 32,0,32,32,32,0,32,32, 29,0,29,29,29,0,29,29, 31,0,31,31,31,0,31,35],2)};
 SONGS.abschied={bpm:66,lw:'triangle',bw:'sine',lv:.2,bv:.2,ll:2.6,bl:2,
  lead:[69,0,0,72,0,0,76,0, 74,0,0,72,0,0,71,0, 69,0,0,72,0,0,77,0, 76,0,0,0,0,0,0,0, 81,0,0,79,0,0,76,0, 77,0,0,76,0,0,72,0, 74,0,0,72,0,0,71,0, 69,0,0,0,0,0,0,0],
  bass:[45,0,52,0,57,0,52,0, 41,0,48,0,53,0,48,0, 45,0,52,0,57,0,52,0, 40,0,47,0,52,0,47,0, 41,0,48,0,53,0,48,0, 43,0,50,0,55,0,50,0, 40,0,47,0,52,0,47,0, 45,0,52,0,57,0,0,0]};
 SONGS.heim={bpm:100,lw:'triangle',bw:'triangle',lv:.2,bv:.18,ll:1.3,echo:[4,-12],ew:'sine',
  lead:[72,0,76,79,0,76,79,84, 83,0,79,76,0,79,0,0, 77,0,81,84,0,81,84,89, 88,0,84,79,0,0,0,0, 84,0,83,84,0,88,0,84, 81,0,79,81,0,84,0,81, 77,79,81,84,83,0,79,0, 84,0,0,0,0,0,0,0],
  bass:[48,0,55,0,60,0,55,0, 43,0,50,0,55,0,50,0, 41,0,48,0,53,0,48,0, 48,0,55,0,60,0,55,0, 48,0,55,0,60,0,55,0, 41,0,48,0,53,0,48,0, 43,0,50,0,55,0,50,0, 48,0,55,0,60,0,0,0]};
})();
{const _u=updateR2;updateR2=function(dt){_u(dt);let r=1;for(const e of S.ents)if(BOSS_T[e.type]&&!e.dead&&e.rage>1)r=1.1;MUSR=r;};}
/* Aldrics Stab */
const STAB=pixArt(16,44,(i,j)=>{const x=i+0.5,y=j+0.5,WD=rmp('#7a5230'),GD=rmp('#e0b040');const d=Math.hypot(x-8,y-7);if(d<6&&d>3.4&&!(x>8&&y>8))return pick(GD,0.75-(x-8)/12,i,j);if(Math.hypot(x-8,y-7)<1.6)return [255,240,170];if(y>11&&y<43&&Math.abs(x-5.2-(y-11)*0.03)<1.5)return pick(WD,0.62-(x-5)/5-(y%9<1?0.2:0),i,j);return null;});
function drawStab(x,y,grow){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+3,y+22,5,1.6,0,0,7);g.fill();g.drawImage(STAB,x,y);
  if(grow>0){const k=Math.min(1,grow);g.fillStyle='#3f9a3a';g.fillRect(x+6,y+22-6*k,1,6*k);g.fillRect(x-1,y+22-3*k,1,3*k);if(k>0.5){g.fillStyle='#6fd45a';g.fillRect(x+7,y+19-4*k,2,1);g.fillRect(x+4,y+20-5*k,2,1);g.fillRect(x-2,y+21-3*k,2,1);}if(k>=1){g.fillStyle='#fff2c0';g.fillRect(x+6,y+14,1.4,1.4);g.fillStyle='#ffd0e0';g.fillRect(x-1.2,y+18,1.4,1.4);g.fillRect(x+10,y+20,1.4,1.4);}}
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+4,y+4,0.5,x+4,y+4,9);gr.addColorStop(0,`rgba(255,220,130,${0.4+0.15*Math.sin(animT*2)})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-6,y-6,20,20);g.restore();}
{const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(c&&c.stab)drawStab(c.stab[0],c.stab[1]+HUDH,c.grow||0);else if(!c&&S.flags.won&&S.area==='over'&&S.map.key==='1,2')drawStab(118,62+HUDH,1);};}
/* Untertitel und Weissblende in Zwischenszenen */
{const _ui=drawCutUI;drawCutUI=function(){const c=S.cut,L=-PX0;if(c.white>0){g.fillStyle=`rgba(255,246,230,${Math.min(1,c.white)})`;g.fillRect(L,0,W,H);}_ui();const p=c.cap;if(p&&c.black<0.3){const a=Math.max(0,Math.min(1,(c.t-p[0])*2.5,(p[1]-c.t)*2.5));if(a>0.02){const n=p[3].length,y=HUDH+PH-18-n*9;g.save();g.globalAlpha=a*0.82;g.fillStyle='#0c0610';g.fillRect(10,y-(p[2]?12:3),236,n*9+(p[2]?17:8));g.restore();
    if(p[2])text(p[2],16,y-10,{size:5,c:`rgba(255,205,117,${a})`});p[3].forEach((l,i)=>text(l,p[2]?16:128,y+i*9,{size:5.5,maxw:224,align:p[2]?'left':'center',c:`rgba(244,236,222,${a})`}));}}};}
const capAt=(c,L)=>{c.cap=null;for(const p of L)if(c.t>=p[0]&&c.t<p[1])c.cap=p;};
CUTS.abschied={dur:20.5,
  start(c){setMusic(null);S.shots=[];S.burns=[];S.banner=null;c.noBars=false;c.lowBars=true;c.white=1;c.L=[[1.6,5,null,['Der Sturm zerreisst.','Asche rieselt lautlos zu Boden.']],[5.4,9,null,['Zum ersten Mal seit dreihundert Jahren','ist es still unter dem Tal.']],[9.4,13,null,['Wo Aldric stand, liegt nur noch sein Stab.','Das siebte Siegel leuchtet.']],
    c.pg>=7?[13.4,17,null,['In der Asche steht ein Fremder mit rotem Schal.','Er nickt dir zu, und beide verblassen im Licht.']]:[13.4,17,null,['Du hebst den Stab auf.','Er ist noch warm.']],[17.3,20,null,['Aus der Asche schiebt sich','ein erster grüner Trieb.']]];},
  up(c,dt,once){const t=c.t;c.white=Math.max(0,1-t/1.6);capAt(c,c.L);if(Math.random()<dt*14)S.parts.push({x:20+Math.random()*216,y:10+Math.random()*30,vx:(Math.random()-.5)*6,vy:10+Math.random()*10,life:4,c:Math.random()<0.3?'#ffcd75':'#8a8490',s:1});
    once(5.2,'mus',()=>setMusic('abschied'));once(9.2,'stab',()=>{c.stab=[124,74];sfx('sparkle');burst(128,90,'#ffcd75',14,'#fff6d0');});if(t>17.2)c.grow=Math.min(1,(t-17.2)/2);c.black=Math.max(0,(t-19.3)/1.1);},
  end(c){S.area='over';S.cx=1;S.cy=2;S.flags.dawn=1;S.time=10;loadScreen();S.entry={area:'over',cx:1,cy:2,x:120,y:120};startCut('heimkehr');}};
CUTS.heimkehr={dur:36,
  start(c){const P=S.p;S.ents=S.ents.filter(e=>e.friendly&&e.type!=='folk');S.shots=[];const V=['lena','oswin','mira','kind','brenna','wirt','baeckerin','wache','oma'].filter(v=>FOLK[v]);c.folk=[];
    V.forEach((v,i)=>{const a=Math.PI*(1.08+0.84*i/(V.length-1)),e={type:'folk',friendly:true,x:120+Math.cos(a)*52,y:104+Math.sin(a)*40,v,lines:[['...']],hb:{x:2,y:4,w:12,h:12},hp:1,inv:0};S.ents.push(e);c.folk.push(e);});
    P.x=120;P.y=176;P.dir='up';P.walk=0;c.black=1;c.lowBars=true;setMusic(null);
    c.L=[[5,8.3,'Lena',['«Da ist er! Kael ist zurück!»']],[8.7,12.3,'Oswin',['«Der Rauch ist fort. Sieben Siegel,','und alle leuchten. Das warst du, Junge.»']],[12.7,16,'Das Kind',['«Hast du den Aschekönig wirklich besiegt?','Ganz allein?»']],[16.6,20,'Mira',['«Kael ... wo ist Aldric?»']],[20.6,24.4,null,['Kael hält den Stab des Alten hoch.','Niemand sagt ein Wort.']],[24.8,28.4,'Brenna',['«Dann stellen wir ihn dorthin, wo er hingehört.','Mitten unter uns.»']],[29,32.2,null,['Wo der Stab die Erde berührt, schiebt sich','ein grüner Trieb durch die Asche.']],[32.5,35.6,null,['An diesem Abend brennt auf dem Dorfplatz ein Feuer.','Zum ersten Mal seit dreihundert Jahren fällt keine Asche.']]];},
  up(c,dt,once){const P=S.p,t=c.t;c.black=Math.max(1-t/1.4,(t-34.8)/1.2,0);capAt(c,c.L);
    if(t>1&&t<4.6){P.y=176-(176-112)*Math.min(1,(t-1)/3.6);P.walk+=dt*0.75;}else P.walk=0;
    once(4.9,'jub',()=>{sfx('fanfare');setMusic('heim');});const jub=t>4.9&&t<16.4;c.folk.forEach((e,i)=>{e.hop=jub?Math.abs(Math.sin(t*8+i*1.3))*4:0;});
    if(jub&&Math.random()<dt*20)S.parts.push({x:30+Math.random()*196,y:20+Math.random()*20,vx:(Math.random()-.5)*20,vy:24+Math.random()*20,life:2.6,c:['#ffcd75','#ef7d57','#7ad45a','#5ab4ff','#f4f4f4'][Math.floor(Math.random()*5)],s:1.4});
    once(16.5,'still',()=>setMusic(null));once(20.6,'hoch',()=>{sfx('sparkle');burst(P.x+8,P.y-4,'#ffcd75',10,'#fff6d0');});
    once(28.4,'stab',()=>{c.stab=[118,62];sfx('secret');S.shake=0.12;burst(122,84,'#7ad45a',16,'#fff6d0');setMusic('heim');});if(t>28.6)c.grow=Math.min(1,(t-28.6)/3);
    if(t>28.4&&t<31)c.folk.forEach((e,i)=>{e.hop=Math.max(0,Math.sin((t-28.4)*3-i*0.3))*2;});},
  end(c){S.ents=S.ents.filter(e=>!c.folk.includes(e));for(const n of S.map.def.folk||[])S.ents.push({type:'folk',friendly:true,x:n[0]*16,y:n[1]*16,v:n[2],lines:n[3],quest:n[4],hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});S.p.x=120;S.p.y=112;startCut('finale');}};
