/* ---------------- Runde 3g: neuer Spielbeginn. Kael erwacht in seiner Hütte, sucht Aldric, der die Geschichte erzählt ---------------- */
PROLOG[3]=['Heute Nacht ist das erste Siegel gebrochen.','Und vom Orden bleibt nur ein alter Mann.'];
CUTS.erwachen={dur:10.2,
  start(c){const P=S.p,F=S.flags;F.start2=1;F['seen:haus75']=1;F.dunExit={cx:0,cy:2,x:9*16,y:9*16+10};S.area='dun';S.cx=75;S.cy=0;loadScreen();S.entry={area:'dun',cx:75,cy:0,x:48,y:30};
    P.x=48;P.y=9;P.dir='down';P.walk=0;c.bed=1;c.hideP=true;c.black=1;c.night=0.5;c.lowBars=true;setMusic(null);
    c.L=[[0.8,3.2,null,['Tief in der Nacht.','Das Tal schläft.']],[3.7,5.4,null,['Ein Beben!']],[6.6,9.8,'Kael',['«Was war das? Das kam nicht vom Himmel.','Das kam von unter der Erde ...»']]];},
  up(c,dt,once){const P=S.p,t=c.t;c.black=Math.max(0,1-t/1.4);capAt(c,c.L);
    if(c.bed&&Math.random()<dt*1.6)S.parts.push({x:58,y:20,vx:6,vy:-10,life:1.2,c:'#c8d8f0',s:1});
    const dust=n=>{for(let k=0;k<n;k++)S.parts.push({x:24+Math.random()*208,y:18+Math.random()*10,vx:(Math.random()-.5)*10,vy:30+Math.random()*30,life:1.6,c:Math.random()<0.5?'#b09a78':'#6a5a48',s:1});};
    once(3.4,'r1',()=>{sfx('rumble');S.shake=0.8;dust(26);});if(t>3.4&&t<6&&Math.random()<dt*14)dust(1);
    once(4.9,'r2',()=>{sfx('rumble');S.shake=1.1;dust(40);sfx('pot');});
    once(5.7,'auf',()=>{c.bed=0;c.hideP=false;P.x=48;P.y=30;P.dir='down';sfx('hurt');burst(56,40,'#ffffff',8,'#c8c8d8');c.jump=t;});
    if(c.jump&&t-c.jump<0.5)P.y=30-Math.sin((t-c.jump)/0.5*Math.PI)*5;else if(c.jump)P.y=30;
    c.night=t<5.7?0.5:Math.max(0.18,0.5-(t-5.7)*0.25);once(7.6,'look',()=>{P.dir='right';});once(8.4,'look2',()=>{P.dir='down';});},
  end(c){const P=S.p;c.bed=0;c.hideP=false;P.x=48;P.y=30;P.dir='down';P.walk=0;setMusic(SONGS.haus5?'haus5':null);
    showMsg(['Ein dumpfes Beben hat dich aus dem Schlaf gerissen. Staub rieselt von den Balken, und draussen bellt ein Hund.','Durch das Fenster siehst du Fackeln. Jemand ruft deinen Namen, dann ist es wieder still.','Der alte ALDRIC wüsste, was das bedeutet. Er wohnt am Weg nach Norden, gleich hinter dem Dorfplatz. Du solltest ihn suchen.',isTouch?'Bewegen: Stick · Sprechen und Schwert: A':'Bewegen: WASD oder Pfeile · Sprechen und Schwert: J']);}};
function startGame(){newGame();G.mode='play';startCut('erwachen');}
/* Kael im Bett und Nachtstimmung */
{const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(c&&c.bed){const X=48,Y=16+HUDH;const B=['#3a5a8a','#4a70a8','#2a4468'];g.fillStyle=B[0];g.fillRect(X+2,Y+9,12,8);g.fillStyle=B[1];g.fillRect(X+2,Y+9,12,1.5);g.fillRect(X+4,Y+12+Math.sin(animT*2)*0.5,8,1);g.fillStyle=B[2];g.fillRect(X+2,Y+15.5,12,1.5);g.fillStyle='#e8e0d0';g.fillRect(X+2,Y+8,12,1);const q=c.t>3.4?Math.sin(animT*40)*0.5:0;g.fillStyle='#1a1c2c';g.fillRect(X+4+q,Y+1.5,8,7);g.fillStyle='#f0c8a0';g.fillRect(X+5+q,Y+3.5,6,4.5);g.fillStyle='#e8ecf4';g.fillRect(X+4.5+q,Y+2,7,2.5);g.fillRect(X+4.5+q,Y+4,1.5,2);g.fillRect(X+10+q,Y+4,1.5,2);g.fillStyle='#3a2a2a';if(c.t>3.4){g.fillRect(X+6.5+q,Y+5.5,1,1.2);g.fillRect(X+8.5+q,Y+5.5,1,1.2);}else{g.fillRect(X+6.3,Y+6,1.4,0.5);g.fillRect(X+8.3,Y+6,1.4,0.5);}}};}
{const _ui=drawCutUI;drawCutUI=function(){const c=S.cut;if(c.night>0){g.fillStyle=`rgba(10,14,40,${c.night})`;g.fillRect(-PX0,0,W,H);}_ui();};}
/* Erster Schritt vor die Tür */
{const _u=updateR2;updateR2=function(dt){_u(dt);const F=S.flags;if(F.start2&&!F.startOut&&S.area==='over'&&!S.cut&&!S.dialog&&!S.fade&&!S.trans&&!S.hold){F.startOut=1;S.shake=0.3;sfx('rumble');
  showMsg(['Über der alten Ruine im Nordosten steigt dunkler Rauch auf. Das ganze Dorf steht vor den Türen und starrt hinauf.','Die Bäckerin ruft: «Kael! Aldric ist schon auf den Beinen. Er steht oben am Weg nach Norden, hinter dem Dorfplatz!»']);}};}
/* Aldric erzählt die Geschichte, bevor er den Auftrag gibt */
{const _talk=talk;talk=function(e){const F=S.flags;if(e.type==='npc'&&F.start2&&!F.aldricStory&&!S.p.sword){F.aldricStory=1;
  showMsg(['«Kael! Du bist wach. Dann hast du es auch gespürt.»','«Das Beben kam aus der alten Ruine. Dreihundert Jahre lang habe ich gehofft, diesen Tag nie zu erleben.»','«Hör mir gut zu. Du musst wissen, was unter diesem Tal liegt, wie es dorthin kam und warum es jetzt erwacht.»'],()=>startCut('prolog',{prolog:true,noBars:true,tale:1}));return;}_talk(e);};}
{const _pe=CUTS.prolog.end;CUTS.prolog.end=function(c){if(!c.tale){_pe(c);return;}const P=S.p,x=P.x,y=P.y;setMusic(null);startCut('intro',{tale:1});S.cut.t=3.3;S.cut.f.rumble=0;P.x=x;P.y=y;};
 const _ie=CUTS.intro.end;CUTS.intro.end=function(c){if(!c.tale){_ie(c);return;}const P=S.p;if(S.cx!==1||S.cy!==1||S.area!=='over'){S.area='over';S.cx=1;S.cy=1;loadScreen();}P.x=120;P.y=124;P.dir='left';P.walk=0;setMusic('over');const n=S.ents.find(e=>e.type==='npc');if(n){n.x=98;n.y=114;n.walking=false;n.hop=0;}
  showMsg(['«Das ist die Ruine. Dort unten liegt das erste der sieben Siegel, und heute Nacht ist es gebrochen.»','«Sieben Siegel halten Malgrim unter dem Tal fest: in der Ruine, der Mühle, den Höhlen, der Schmiede, dem Frostbau, der Sternwarte und unter dem Aschethron.»','«Jedes bewacht einer seiner alten Fürsten. Bricht ein Siegel, erwacht sein Fürst. Und sind alle sieben gebrochen, steht Malgrim selbst wieder auf.»','«Ich bin der letzte Aschewanderer, und ich bin zu alt für diesen Weg. Du musst die Siegel erneuern, eines nach dem anderen. Fang in der Ruine an.»'],()=>{if(n)_talkAldric(n);});};}
function _talkAldric(n){talk(n);}
