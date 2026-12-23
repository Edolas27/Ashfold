# Baut src/23zh-orden.js aus den Bildern (items/orden.json, items/ordenshalle.json) und dem Programmteil unten.
import json
A=json.load(open('items/orden.json')); B=json.load(open('items/ordenshalle.json'))
D={}
for k,v in A.items(): D[k+'_0'],D[k+'_1']=v
D.update(B)
JS=r'''/* ---------------- Edo 22.12. 12:33–12:56: Der alte Orden ----------------
   «könnte man die anderen alten aschewanderer irgendwie einbauen?» – gebaut nach seinem Ja zu den Entwürfen (vorschlaege/geister.py, ordenshalle.py):
   1) Drei Geister aus drei Jahrhunderten: Ansgar (vor dem Aschethron), Edda (am gefrorenen See), Falk (die bisherige Geisterwache nördlich des Dorfplatzes).
      Nur nachts, Duell, danach Name und ein Stück Geschichte. Schals in Kaels Farben (Edo 12:52).
   2) Die Ordenshalle unter Aldrics Haus (Raum 77,0): Falltür ab dem Schal, 14 Haken mit Namensschildern, Schwurbuch auf dem Pult.
   3) Das Ende: Emrik, Aldric und der Orden stehen als Lichtgestalten in der Asche (nur in der Fassung mit allen sieben Seiten).
   4) Notizbuch: Seite «Der Orden».
   Der Name Emrik fällt weder bei den Geistern noch in der Halle, bevor das Spiel ihn selbst nennt. */
const ORD_D=__DATA__;
const ORD_B={};for(const k in ORD_D){const im=new Image();im.src='data:image/png;base64,'+ORD_D[k];ORD_B[k]=im;}
const ordOk=k=>{const im=ORD_B[k];return im&&im.complete&&im.width?im:null;};
const ORD={
 ansgar:{name:'Ansgar',ort:'2,2',x:8,y:6,hp:12,flag:'orden:ansgar',lohn:40,
  vor:()=>['Halt. Hinter diesem Tor liegt der Thron. Ich habe es in der Nacht des Banns bewacht, und ich bewache es noch.','Du trägst unseren Schal. Zeig mir, dass du ihn zu Recht trägst. Zieh dein Schwert!'],
  nach:()=>['Der Geist senkt den Speer. «Gut gekämpft. Ich bin Ansgar, Torwache des Ordens.»','«Ich stand am Tor, als er hineinging, der Beste von uns. Sein Schildträger ging hinter ihm, bleich wie Kalk. Nur einer von beiden kam wieder heraus.»','Er löst sich auf wie Atem in kalter Luft. Am Boden bleiben 40 RUBINE liegen.'],
  notiz:'Ansgar, Torwache in der Nacht des Banns: Der Held und sein Schildträger gingen hinein. Nur einer kam wieder heraus.'},
 edda:{name:'Edda',ort:'1,-1',x:8,y:8,hp:10,flag:'orden:edda',lohn:40,
  vor:()=>['Steh gerade, wenn du mit mir sprichst. Gut. Ich habe seit zweihundert Jahren keinen Schüler mehr gehabt.','Zeig mir, was der Alte dir beigebracht hat. Zieh dein Schwert!'],
  nach:()=>['Der Geist klappt das Buch zu. «Bestanden. Ich bin Edda. Ich habe die Jungen des Ordens gelehrt.»','«Zu meiner Zeit waren wir noch zwölf. Jedes Jahr schritten wir die Tore der Siegel ab. Der Alte kam immer mit, bis zum sechsten. Zum siebten Tor ging er nie.»','Sie verblasst. Im Schnee bleiben 40 RUBINE liegen.'],
  notiz:'Edda, Lehrmeisterin vor zweihundert Jahren: Damals waren sie noch zwölf. Aldric schritt die Tore der Siegel mit ab, aber nie das siebte.'},
 falk:{name:'Falk',ort:'1,1',x:8,y:5,hp:10,flag:'q:geistdone',lohn:30,
  vor:()=>['Halt. Ich wache seit hundert Jahren an diesem Weg. Kein Lebender kommt nachts vorbei.',S.flags.schal?'Du trägst den Schal der Aschewanderer? Dann beweise es. Zieh dein Schwert!':'Du willst trotzdem vorbei? Dann beweise, dass du es wert bist. Zieh dein Schwert!'],
  nach:()=>['Der Geist senkt das Schwert. «Ein würdiger Wanderer. Ich bin Falk. Meine Wache ist zu Ende.»','«Ich war der Letzte, der den Schwur gesprochen hat. Nach mir kam keiner mehr. Aldric hat mein Grab allein geschaufelt.»','Wo er stand, bleibt seine Rüstung zurück ('+armorUp()+'), dazu ein paar Rubine und etwas, das schwach schlägt ...'],
  notiz:'Falk, Wache vor hundert Jahren: der Letzte, der den Schwur gesprochen hat. Aldric hat sein Grab allein geschaufelt.'}};
/* Figuren: eigene Bilder für die drei Geister (Falk ersetzt das Bild der Geisterwache) */
(()=>{for(const k of ['ansgar','edda','falk']){const ziel=k==='falk'?'geistw':k;if(!FOLK[ziel])FOLK[ziel]=[folkImg(FOLK_DEF.geistw,0),folkImg(FOLK_DEF.geistw,1)];
  [0,1].forEach(f=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const t=FOLK[ziel][f],ox=t._ox,oy=t._oy;redraw(t,c);t._ox=ox;t._oy=oy;t._ok=1;};im.src='data:image/png;base64,'+ORD_D[k+'_'+f];});}})();
const ordBild=k=>FOLK[k==='falk'?'geistw':k];
function ordFrage(k){return function(e){const o=ORD[k],F=S.flags;if(k==='falk')F['q:geist']=1;showMsg(o.vor(),()=>{e.dead=true;const g=spawn('ritter',Math.round(e.x/16),Math.round(e.y/16));g.ghost=1;g.geistK=k;g.hp=g.max=o.hp;g.name=o.name+', Geist des Ordens';S.map.ordenFight=k;burst(e.x+8,e.y+8,'#bfe0f0',14,'#ffffff');});};}
QUEST.geistw=ordFrage('falk');QUEST.ansgar=ordFrage('ansgar');QUEST.edda=ordFrage('edda');
{const _qm=qMark;qMark=function(e){if(e&&(e.quest==='ansgar'||e.quest==='edda'))return '!';return _qm(e);};
 const _uq=updateQuests;updateQuests=function(dt){const m=S.map,F=S.flags;
  if(m&&!m.oInit){m.oInit=1;if(S.area==='over'&&S.night&&F.schal)for(const k of ['ansgar','edda']){const o=ORD[k];if(m.key===o.ort&&!F[o.flag]){const [x,y]=freeSpot(o.x,o.y);S.ents.push({type:'folk',friendly:true,x:x*16,y:y*16,v:k,lines:[['...']],quest:k,hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});}}}
  _uq(dt);
  if(m&&m.ordenFight&&!S.ents.some(e=>e.geistK&&!e.dead)&&!S.dialog&&!S.hold&&S.p.hp>0){const k=m.ordenFight,o=ORD[k];m.ordenFight=0;F[o.flag]=1;gain(o.lohn);sfx('secret');if(k==='falk')showMsg(o.nach(),()=>gainPiece());else showMsg(o.nach());}};
 /* Geister sind durchscheinend; im Duell behalten sie ihr eigenes Aussehen */
 const _de=drawEnt;drawEnt=function(e,ox,oy){
  if(e.type==='folk'&&(e.v==='ansgar'||e.v==='edda'||e.v==='geistw')){g.save();g.globalAlpha=0.84+0.08*Math.sin(animT*3+e.x);_de(e,ox,oy-Math.sin(animT*2+e.x)*0.8);g.restore();return;}
  if(!e.geistK)return _de(e,ox,oy);
  const B=ordBild(e.geistK),img=B[e.state==='walk'||e.state==='dash'?Math.floor(e.anim*8)%2:0],X=Math.round(e.x+ox),Y=Math.round(e.y+oy+HUDH),fl=e.inv>0.17,w=e.state==='wind',sp=e.spawnT>0?Math.max(0.05,1-e.spawnT/0.35):1;
  e.lastImg=img;shadow(X+8,Y+15,10*sp,0.6);
  if(w||e.state==='dash'){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X+8,Y+8,1,X+8,Y+8,13);gr.addColorStop(0,'rgba(255,138,74,'+(w?0.55:0.3)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-6,Y-6,28,28);g.restore();}
  g.save();g.globalAlpha=(fl?1:0.86)*sp;g.drawImage(fl?whiteOf(img):img,X+(img._ox||0)+(w?Math.round(Math.sin(animT*60)):0),Y+(img._oy||0)-1);g.restore();
  if(w){g.fillStyle='#ff4a4a';g.fillRect(X+7,Y-7,2,4);g.fillRect(X+7,Y-2,2,1.5);}};}

/* ---- 2) Die Ordenshalle ---- */
const HALLE_K='77,0',LUKE_T=[11,9];
DUN[HALLE_K]={biome:'haus0',doors:{},haus:1,halle:1,ents:[],rows:['______________','______________','______________','______________','______________','______________','t____________t','______________','______________','t_____ee_____t']};
const HAKEN_N=['E','ALDRIC','V','ANSGAR','THESSA','WENZEL','LINDE','HALVAR','RONJA','EDDA','GARRICK','MERTE','FALK',''];
function hakenText(i){const F=S.flags,aus=!!F['clear:61,0'];switch(i){
 case 0:return aus?['Auf dem ersten Schild steht wieder ein Name, frisch nachgezogen: EMRIK.','Der Haken ist blank. An ihm hat nie etwas gehangen.']:['Das erste Schild ist glatt gerieben, als wäre jemand dreihundert Jahre lang mit dem Daumen darübergefahren. Nur der erste Buchstabe ist geblieben: ein E.','Der Haken ist blank. An ihm hat nie etwas gehangen.'];
 case 1:return ['ALDRIC, Schildträger. Der Haken ist leer.',F.hainDa?'Du weisst, wo sein Schal ist.':'Wo sein Schal ist, hat er dir nie gesagt.'];
 case 2:return ['Jemand hat den Namen mit einem Messer getilgt. Man kann noch ein V lesen.',F.her1?'Vareks Haken. Sein Schal liegt um deine Schultern.':'Der Haken darunter ist leer.'];
 case 3:return F['orden:ansgar']?['ANSGAR, Torwache. Der Schal ist nur noch ein grauer Fetzen.','«Nur einer von beiden kam wieder heraus.»']:['ANSGAR, Torwache. Der Schal ist nur noch ein grauer Fetzen.'];
 case 4:return ['THESSA, Siegelhüterin. An ihrem Schal hängt noch eine Klette.'];
 case 5:return ['WENZEL, Bote. Sein Schal ist am Saum mit grobem Garn geflickt, dreimal.'];
 case 6:return ['LINDE, Heilerin. Jemand hat ihr eine getrocknete Blume an den Haken gebunden.'];
 case 7:return ['HALVAR, Waffenmeister. Der Schal hat einen Schnitt, der sauber genäht wurde.'];
 case 8:return ['RONJA, Späherin. Ihr Schal ist kürzer als die anderen. Sie hat ihn wohl gekürzt, um schneller zu laufen.'];
 case 9:return F['orden:edda']?['EDDA, Lehrmeisterin. Unter ihrem Schild hat jemand mit Kreide zwölf Striche gezogen.','«Zum siebten Tor ging er nie.»']:['EDDA, Lehrmeisterin. Unter ihrem Schild hat jemand mit Kreide zwölf Striche gezogen.'];
 case 10:return ['GARRICK, Schmied des Ordens. Der Schal riecht noch nach Rauch.'];
 case 11:return ['MERTE, Kartenleserin. Neben ihrem Schal hängt ein Senkblei am Haken.'];
 case 12:return F['q:geistdone']?['FALK. Der letzte Schal, der hier aufgehängt wurde. Er ist noch fast rot.','«Nach mir kam keiner mehr.»']:['FALK. Der letzte Schal, der hier aufgehängt wurde. Er ist noch fast rot.'];
 default:return aus?['Auf dem letzten Schild steht ein Name, fein eingeritzt wie die Schrift auf einer Karte: KAEL.','Der Haken bleibt leer. Du trägst deinen Schal noch.']:['Der letzte Haken ist leer. Das Schild darunter ist ein blankes Brett.'];}}
function buchText(){const aus=!!S.flags['clear:61,0'];return ['Das Schwurbuch des Ordens. Auf jeder Seite steht ein Name und darunter derselbe Satz: «Ich wache, bis die Asche ruht.»','Die erste Seite ist in einer engen, alten Handschrift geschrieben: «Nach dem Bann blieb einer übrig. Er hat den Orden neu gegründet, damit jemand wacht, wenn er es nicht mehr kann.»','Zwischen den späten Einträgen liegen immer mehr Jahre. An einem Rand steht: «Das Tal hat vergessen, wovor wir es bewachen. Wer nichts fürchtet, schwört nicht.»','Der letzte Eintrag ist von Falk, vor hundert Jahren. Danach kommen nur noch leere Seiten.'].concat(aus?['Auf der ersten leeren Seite liegt jetzt eine Feder.']:[]);}
function halleDa(){return S.area==='dun'&&!!S.map&&S.map.key===HALLE_K;}
function lukeDa(){return !!S.flags.schal&&S.area==='dun'&&!!S.map&&S.map.key==='76,0';}
const PULT_X=120,PULT_Y=4*16;
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(halleDa()){if(y<40)return true;if(x<PULT_X+14&&x+w>PULT_X+2&&y<PULT_Y+19&&y+h>PULT_Y+9)return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);const alt=g.imageSmoothingEnabled;
  if(m.area==='dun'&&m.key===HALLE_K){g.imageSmoothingEnabled=false;const w=ordOk(S.flags['clear:61,0']?'wand_nach':'wand_vor');if(w)g.drawImage(w,ox+16,oy+HUDH,224,32);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(ox+16,oy+HUDH+32,224,3);
   const p=ordOk('pult');if(p){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(ox+PULT_X+8,oy+HUDH+PULT_Y+19,8,2.5,0,0,7);g.fill();g.drawImage(p,ox+PULT_X,oy+HUDH+PULT_Y,16,20);
    g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(ox+PULT_X+8,oy+HUDH+PULT_Y+6,1,ox+PULT_X+8,oy+HUDH+PULT_Y+6,20);gr.addColorStop(0,'rgba(255,220,150,'+(0.16+0.05*Math.sin(animT*2)).toFixed(3)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(ox+PULT_X-14,oy+HUDH+PULT_Y-16,44,44);g.restore();}
   g.imageSmoothingEnabled=alt;}
  else if(m.area==='dun'&&m.key==='76,0'&&S.flags.schal){const l=ordOk('luke');if(l){g.imageSmoothingEnabled=false;g.drawImage(l,ox+LUKE_T[0]*16,oy+HUDH+LUKE_T[1]*16,16,16);g.imageSmoothingEnabled=alt;}}};
 const _ti=tryInteract;tryInteract=function(){if(halleDa()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10),P=S.p;
   if(fx>PULT_X-1&&fx<PULT_X+17&&fy>PULT_Y+2&&fy<PULT_Y+30){sfx('page');showMsg(buchText());return true;}
   if(fy<40&&P.dir==='up'&&fx>=16&&fx<240){const i=Math.max(0,Math.min(13,Math.floor((fx-16)/16)));S.flags['haken:'+i]=1;showMsg(hakenText(i));return true;}}
  return _ti();};
 const _ex=exitDungeon;exitDungeon=function(){if(!halleDa())return _ex();fade(()=>{S.area='dun';S.cx=76;S.cy=0;loadScreen();const x=(LUKE_T[0]-1)*16,y=LUKE_T[1]*16-3;S.p.x=x;S.p.y=y;S.p.dir='left';S.entry={area:'dun',cx:76,cy:0,x:120,y:126};});};
 const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);if(S.map&&S.area==='dun'&&S.map.key===HALLE_K){S.flags.halle=1;try{setMusic('hain');}catch(e){}}return r;};
 const _u=updateR2;updateR2=function(dt){_u(dt);if(!lukeDa()||S.fade||S.cut||S.dialog||S.hold||G.mode!=='play')return;const F=S.flags,P=S.p;
  if(!F.halleTipp){F.halleTipp=1;showMsg(['Im Boden steht eine Falltür offen. Der Teppich, der sie verdeckt hat, liegt zur Seite geschlagen.','Aldric hat sie wohl für dich geöffnet.']);return;}
  if(Math.floor((P.x+8)/16)===LUKE_T[0]&&Math.floor((P.y+13)/16)===LUKE_T[1]){const erst=!F.halleGesehen;sfx('plate');fade(()=>{S.area='dun';S.cx=77;S.cy=0;loadScreen();S.p.x=120;S.p.y=126;S.p.dir='up';S.entry={area:'dun',cx:76,cy:0,x:120,y:126};
   if(erst){F.halleGesehen=1;showMsg(['Die Halle des Ordens. Kalte Luft, kein Staub: Jemand hat hier jede Woche gefegt.','An der Wand hängt eine lange Reihe roter Schals. Unter jedem steht ein Name.']);}});}};}

/* ---- 3) Das Ende: der Orden im Aschelicht ---- */
let ORD_ALD=null;
function ordAldric(){if(ORD_ALD)return ORD_ALD;try{const o=Array.isArray(SPR.oldman)?SPR.oldman[0]:SPR.oldman;if(!o||!o.width)return null;const c=document.createElement('canvas');c.width=o.width;c.height=o.height;const q=c.getContext('2d');q.drawImage(o,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(240,214,166,.62)';q.fillRect(0,0,c.width,c.height);c._w=o._hd?o.width/2:o.width;c._h=o._hd?o.height/2:o.height;c._ox=o._ox||0;c._oy=o._oy||0;ORD_ALD=c;return c;}catch(e){return null;}}
{const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;
  if(c&&c.id==='abschied'&&c.pg>=7&&c.t-(c.versatz||0)>13.2&&c.t-(c.versatz||0)<17.3){const ct=c.t-(c.versatz||0),F=S.flags,a=Math.max(0,Math.min(1,(ct-13.2)/1.1,(17.3-ct)/1.3)),f=Math.floor(animT*2)%2,alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
   const R=[['still0',58,56,0],[F['orden:ansgar']?'ansgar_licht':'still1',82,49,1],['still2',104,45,0],[F['orden:edda']?'edda_licht':'still0',136,45,1],['still1',158,49,0],[F['q:geistdone']?'falk_licht':'still2',180,55,1],['still3',40,68,0],['still3',198,67,0]];
   const schein=(x,y,r,k)=>{g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,226,170,'+(k*a).toFixed(3)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.restore();};
   schein(124,HUDH+66,78,0.2);
   R.forEach(([k,x,y,hell],i)=>{const im=ordOk(k+'_'+f);if(!im)return;const yy=HUDH+y+Math.sin(animT*1.6+i)*0.7;schein(x+8,yy+8,13,0.22);g.save();g.globalAlpha=a*(hell?0.95:0.8);g.drawImage(im,x,yy,16,16);g.restore();});
   const em=ordOk('emrik_'+f);if(em){schein(114,HUDH+78,17,0.34);g.save();g.globalAlpha=a;g.drawImage(em,106,HUDH+70,16,16);g.restore();}
   const al=ordAldric();if(al){schein(144,HUDH+78,17,0.3);g.save();g.globalAlpha=a*0.95;g.drawImage(al,136+al._ox,HUDH+70+al._oy,al._w,al._h);g.restore();}
   g.imageSmoothingEnabled=alt;}};}

/* ---- 4) Notizbuch ---- */
{const _nz=notizZeilen;notizZeilen=function(){const Z=_nz(),F=S.flags,L=[];
  for(const k of ['ansgar','edda','falk'])if(F[ORD[k].flag])L.push(ORD[k].notiz);
  if(F.halleGesehen){const n=HAKEN_N.filter((_,i)=>F['haken:'+i]).length;L.push('Unter Aldrics Haus liegt die Halle des Ordens: vierzehn Haken, an zehn hängt noch ein Schal. Schilder gelesen: '+n+' von 14.');}
  else if(F.halleTipp)L.push('In Aldrics Haus steht eine Falltür offen.');
  if(L.length){Z.push(['k','Der Orden']);for(const t of L)Z.push(['e',t]);}return Z;};}

/* ---- 5) Edo 22.12. 14:50: Lücken der Geschichte schliessen ----
   Falks Grab am Wegrand (er sagt, Aldric habe es allein geschaufelt) und Miras Abschluss nach dem Ende (die Antwort am Kartenrand). */
const FALK_T=[6,4];
function falkDa(){return S.area==='over'&&!!S.map&&S.map.key==='1,1';}
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(falkDa()){const bx=FALK_T[0]*16+3,by=FALK_T[1]*16+2;if(x<bx+10&&x+w>bx&&y<by+17&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(m.area==='over'&&m.key==='1,1'){const im=ordOk('falkstein');if(im){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,ox+FALK_T[0]*16,oy+HUDH+FALK_T[1]*16-8,16,24);/* Edo 23.12. 07:15: neuer Stein (Entwurf A, mit Helm), 16x24 */g.imageSmoothingEnabled=alt;}}};
 const _ti=tryInteract;tryInteract=function(){if(falkDa()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10);if(Math.floor(fx/16)===FALK_T[0]&&fy>=FALK_T[1]*16&&fy<FALK_T[1]*16+24){S.flags.falkGrab=1;showMsg(['Ein Grabstein am Wegrand, unten von Moos bewachsen. Obenauf liegt ein alter Wachhelm. Jemand hat ein Schwert in den Stein geritzt und darunter vier Buchstaben: FALK.',S.flags['q:geistdone']?'Seine Wache ist zu Ende.':'Der Boden davor ist festgetreten, als stünde hier jede Nacht jemand.']);return true;}}return _ti();};
 const miraEnde=()=>{const F=S.flags;return !!F['clear:61,0']&&!!F.miraS3&&!F.miraEnde;};
 const _qmi=QUEST.mira;QUEST.mira=function(e){if(miraEnde()){S.flags.miraEnde=1;try{musikKurz('mira');}catch(x){}showMsg(['Ich habe die Antwort an den Rand der Karte geschrieben, Kael. Dreihundert Jahre lang stand dort nur die Frage.','«Aldric, Schildträger. Er hat den Stein verrückt, und er hat ihn zurückgerückt.» Mehr steht da nicht. Mehr braucht es nicht.','Meine Familie hat so lange nach einem Schuldigen gesucht. Ich bin froh, dass ich die bin, die aufhören darf.']);return;}return _qmi.apply(this,arguments);};
 const _qk=qMark;qMark=function(e){if(e&&e.quest==='mira'&&miraEnde())return '!';return _qk(e);};
 const _nz2=notizZeilen;notizZeilen=function(){const Z=_nz2(),F=S.flags;if(F.miraEnde){Z.push(['k','Miras Karte']);Z.push(['e','Am Rand der alten Karte steht jetzt die Antwort: «Aldric, Schildträger. Er hat den Stein verrückt, und er hat ihn zurückgerückt.»']);}return Z;};}

/* ---- 6) Edo 22.12. 14:59: Kaels Herkunft, Fassung A (gewöhnliches Waisenkind, kein besonderes Blut) ----
   Erzählt von der Grossmutter (einmal, sobald Kael den Schal trägt), durch die drei Becher in Kaels Hütte, eine Zeile in Aldrics Brief und im Notizbuch. */
const BECHER_T=[8,1];
function huetteDa(){return S.area==='dun'&&!!S.map&&S.map.key==='75,0';}
HEIM_BRIEF.splice(2,0,'«Ines und Tamo konnten dich mir nicht anvertrauen, dafür blieb ihnen keine Zeit. Ich habe dich trotzdem genommen. Es war das Einzige in dreihundert Jahren, das ich ohne Angst getan habe.»');
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(isP&&huetteDa()){const bx=BECHER_T[0]*16+1,by=BECHER_T[1]*16+6;if(x<bx+14&&x+w>bx&&y<by+16&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(m.area==='dun'&&m.key==='75,0'){const im=ordOk('becher');if(im){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,ox+BECHER_T[0]*16,oy+HUDH+BECHER_T[1]*16,16,16);g.imageSmoothingEnabled=alt;}}};
 const _ti=tryInteract;tryInteract=function(){if(huetteDa()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10);if(Math.floor(fx/16)===BECHER_T[0]&&fy>=BECHER_T[1]*16&&fy<BECHER_T[1]*16+24){S.flags.becher=1;showMsg(['Ein Bord mit drei Holzbechern. In die beiden grossen ist je ein Buchstabe geschnitzt: I und T. Im kleinen steht ein K.','Aus dem kleinen hast du getrunken, solange du denken kannst. Die beiden grossen hat nie wieder jemand benutzt.']);return true;}}return _ti();};
 const _qo=QUEST.oma;QUEST.oma=function(e){const F=S.flags;if(F.schal&&e&&e.lines&&!e._schalText){e._schalText=1;e.lines=e.lines.map(L=>Array.isArray(L)?L.map(z=>typeof z==='string'?z.replace('Ich habe nie einen gesehen, Kind.','Dass ich noch einmal einen sehe, hätte ich nicht gedacht, Kind.'):z):L);} /* 19:44: ihr Satz über den Schal passt sich an, sobald Kael ihn trägt */ if(F.schal&&!F.omaEltern){F.omaEltern=1;showMsg(['Der Schal steht dir, Kind. Deine Mutter hätte geweint vor Stolz. Du hast ihr weisses Haar, weisst du das?','Ines und Tamo. Sie fuhren im Herbst mit dem Kahn ins Moor, Torf holen. Der Nebel kam, und sie kamen nicht wieder. Du warst noch keine zwei Jahre alt und lagst bei mir in der Stube.','Niemand im Dorf hatte Platz für ein weiteres Kind. Da stand der alte Aldric in meiner Tür und sagte nur: «Ich habe Zeit.»','Er hat dich in der Hütte deiner Eltern grossgezogen, damit du weisst, woher du kommst.']);return;}return _qo.apply(this,arguments);};
 const _qk=qMark;qMark=function(e){if(e&&e.quest==='oma'&&S.flags.schal&&!S.flags.omaEltern)return '!';return _qk(e);};
 const _nz3=notizZeilen;notizZeilen=function(){const Z=_nz3(),F=S.flags;if(F.omaEltern||F.becher){Z.push(['k','Woher du kommst']);
   if(F.omaEltern)Z.push(['e','Ines und Tamo, deine Eltern, blieben im Nebel über dem Moor, als du keine zwei Jahre alt warst. Aldric nahm dich auf: «Ich habe Zeit.»']);
   if(F.becher)Z.push(['e','In deiner Hütte stehen drei Becher: I, T und ein kleiner mit K.']);}return Z;};}
'''
open('/home/claude/ashfold-src/src/23zh-orden.js','w',encoding='utf8').write(JS.replace('__DATA__',json.dumps(D)))
print(len(JS),sum(len(v) for v in D.values()))
