# Baut src/23zq-tausch.js aus items/tausch.json (Bilder aus tausch.py) und dem Programmteil unten. Diese Datei ändern, nicht die erzeugte.
import json
D=json.load(open('items/tausch.json'))
JS=r'''/* ---------------- Edo 23.12. 10:33/10:54: Tauschkette «Das Erbstück» ----------------
   Grossmutters Konfitüre wandert über sieben Hände durchs ganze Tal und wird am Ende bei Brenna zur Schalnadel der Aschewanderer.
   Stand in S.flags.tausch: 0 = noch nicht begonnen, 1–7 = Kael trägt Gegenstand Nr. n, 8 = Schalnadel (S.flags.nadel).
   Die Schalnadel zieht von jedem Treffer ein halbes Herz ab (hurtPlayer in 20-logik.js). Erzeugt von vorschlaege/tausch_einbauen.py. */
const TS_B=__DATA__,TS_IMG={};
for(const k in TS_B){const im=new Image();im.src=TS_B[k];TS_IMG[k]=im;if(k!=='zeichen'){ITEMSPR['ts_'+k]=pixArt(32,32,()=>null);im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(ITEMSPR['ts_'+k],c);};}}
/* n = Nummer des Gegenstands, den man bei dieser Person BEKOMMT */
const TSK=[null,
 {v:'oma',item:'konfi',name:'Brombeerkonfitüre',wer:'die Grossmutter',von:'von der Grossmutter',
  sagt:['«Kael, warte. Ich habe eingekocht.» Die Grossmutter drückt dir ein Glas in die Hand.','«Brombeeren vom Hang hinter der Mühle. Gib es jemandem, der es nötig hat. Du wirst schon merken, wem.»'],
  hat:['Ein Glas BROMBEERKONFITÜRE. Es ist noch warm.','Der Bäckerin im Westen des Dorfes geht seit Tagen die Füllung aus.'],weiter:'Die Bäckerin im Westen des Dorfes braucht Füllung für ihre Wecken.'},
 {v:'baeckerin',item:'brot',name:'Frisches Brot',wer:'die Bäckerin',von:'von der Bäckerin',
  sagt:['«Ist das Brombeer? Von deiner Grossmutter?» Die Bäckerin schraubt das Glas auf und riecht daran.','«Damit fülle ich morgen die Wecken. Hier, nimm dafür einen Laib. Frisch aus dem Ofen.»'],
  hat:['Ein FRISCHES BROT. Die Kruste knackt.','Der Fischer am Weiher nördlich der Bäckerei isst seit Wochen nur, was er selbst fängt.'],weiter:'Der Fischer am Weiher nördlich der Bäckerei hat seit Wochen kein Brot gesehen.'},
 {v:'fischer',item:'fisch',name:'Geräucherter Fisch',wer:'der Fischer',von:'vom Fischer',
  sagt:['«Brot! Richtiges Brot!» Der Fischer bricht ein Stück ab, bevor du etwas sagen kannst.','«Fisch kann ich nicht mehr sehen. Nimm den hier mit, den habe ich über Buchenholz geräuchert.»'],
  hat:['Ein GERÄUCHERTER FISCH, in Blätter gewickelt.','Im Holzfällerlager im Wald gibt es seit Monaten nur Grütze.'],weiter:'Im Holzfällerlager im Wald sehnt sich jemand nach etwas Geräuchertem.'},
 {v:'odo',item:'harz',name:'Harzklumpen',wer:'Odo im Holzfällerlager',von:'von Odo im Holzfällerlager',
  sagt:['«Riecht das nach Rauch? Nach gutem Rauch?» Odo nimmt den Fisch mit beiden Händen.','«Seit das Lager steht, gibt es hier nur Grütze. Ich habe nichts als Harz, aber davon reichlich. Die Mönche im Norden fragen immer danach.»'],
  hat:['Ein KLUMPEN HARZ. Er klebt und duftet nach Wald.','Die Mönche im Kloster am Frostkamm ziehen daraus ihre Kerzen.'],weiter:'Die Mönche im Kloster am Frostkamm brauchen Harz für ihre Kerzen.'},
 {v:'ylva',item:'kerze',name:'Duftkerze',wer:'Ylva im Kloster',von:'von Ylva im Kloster',
  sagt:['«Harz aus dem alten Wald?» Ylva hält den Klumpen gegen das Licht. «Daraus ziehen wir die Kerzen für die Gebetslampen.»','«Wir hatten seit dem Winter keines mehr. Nimm eine von den fertigen. Die Händler der Karawane fragen jedes Jahr danach.»'],
  hat:['Eine DUFTKERZE aus dem Kloster. Sie riecht nach Harz und Honig.','Die Karawane lagert auf der Gläsernen Ebene.'],weiter:'Die Händler der Karawane auf der Gläsernen Ebene fragen jedes Jahr nach Klosterkerzen.'},
 {v:'tarik',item:'linse',name:'Geschliffene Linse',wer:'Tarik von der Karawane',von:'von Tarik aus der Karawane',
  sagt:['«Eine Klosterkerze! Weisst du, was die im Süden wert ist?» Tarik rollt sie in ein Tuch, als wäre sie aus Glas.','«Ich gebe dir dafür eine Linse aus unserem Wagen. Sauber geschliffen. Wer mit Feuer arbeitet, reisst sie dir aus der Hand.»'],
  hat:['Eine GESCHLIFFENE LINSE. Sie bündelt das Licht zu einem heissen Punkt.','Im Schmelzerlager arbeitet Hedda den ganzen Tag am Feuer.'],weiter:'Hedda im Schmelzerlager arbeitet mit Feuer. Eine Linse käme ihr gelegen.'},
 {v:'hedda',item:'silber',name:'Silberbarren',wer:'Hedda im Schmelzerlager',von:'von Hedda im Schmelzerlager',
  sagt:['«Zeig her.» Hedda hält die Linse über ein Stück Schlacke, bis es zu rauchen beginnt.','«Damit sehe ich endlich, wann die Schmelze rein ist. Hier: der erste saubere Barren seit Jahren. Bring ihn zu Brenna, die weiss, was man daraus macht.»'],
  hat:['Ein kleiner SILBERBARREN. Er ist schwerer, als er aussieht.','Brenna in der Dorfschmiede weiss, was man daraus macht.'],weiter:'Brenna in der Dorfschmiede weiss, was man aus dem Silber macht.'},
 {v:'brenna',item:'nadel',name:'Schalnadel',wer:'Brenna',von:'von Brenna',
  sagt:['«Silber aus dem Schmelzerlager?» Brenna dreht den Barren im Licht. «Meine Urgrossmutter hat daraus die Nadeln für den Orden geschmiedet. Ihre Form liegt noch in der Truhe.»','Sie arbeitet, ohne aufzusehen. Als sie fertig ist, liegt eine kleine Spange auf dem Amboss: eine Flamme aus Silber.','«Die Schalnadel der Aschewanderer. Jeder im Orden trug eine. Halt still, ich stecke sie dir an.»'],
  hat:['Die SCHALNADEL der Aschewanderer! Der Schal sitzt fester, und jeder Schlag trifft dich ein halbes Herz weniger hart.']}];
function tsStand(){return S.flags.tausch|0;}
/* Pause: der Tauschgegenstand unten links (aufgerufen aus 22-titel.js) */
function tsPause(oy){const n=tsStand();if(n<1)return;const T=TSK[Math.min(n,8)],im=TS_IMG[T.item];if(im&&im.complete&&im.naturalWidth){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,10,oy+165,12,12);g.imageSmoothingEnabled=alt;}text((n>=8?'Schalnadel: ein halbes Herz weniger Schaden':'Tausch: '+T.name),25,oy+170,{size:5,c:n>=8?'#7be07b':'#ffcd75',maxw:130});}
function tsBereit(){const F=S.flags;return !!F.dawn&&!!S.p.sword;}
/* Wer ist als Nächstes dran? (Kürzel der Figur oder null) */
function tsZiel(){const n=tsStand();if(n>=8)return null;if(n===0)return tsBereit()?'oma':null;return TSK[n+1].v;}
{const _ft=folkTalk;folkTalk=function(e){const F=S.flags,n=tsStand();if(e&&e.v&&e.v===tsZiel()&&!S.cut&&!S.hold){const T=TSK[n+1];
    showMsg(T.sagt,()=>{F.tausch=n+1;if(n+1===8)F.nadel=1;sfx('secret');giveItem('ts_'+T.item,T.hat);});return;}return _ft(e);};
 /* Zeichen über dem Kopf: ein grünes Ausrufezeichen (Edo 11:10; Farbe aus 23zr-zeichen.js) */
 const _qm=qMark;qMark=function(e){if(e&&e.v&&e.type==='folk'&&e.v===tsZiel())return '!';return _qm(e);};
 /* Notizbuch */
 const _nz=notizZeilen;notizZeilen=function(){const Z=_nz(),n=tsStand();if(n>0){Z.push(['k','Tauschhandel']);
   if(n>=8)Z.push(['e','Aus Grossmutters Konfitüre ist über sieben Hände die Schalnadel der Aschewanderer geworden.']);
   else{Z.push(['e','Im Gepäck: '+TSK[n].name+', bekommen '+TSK[n].von+'.']);Z.push(['e',TSK[n].weiter]);}}return Z;};
 /* Schalnadel am Schal sichtbar */
 const _dp=drawPlayer;drawPlayer=function(X,Y){_dp(X,Y);if(!S.flags.nadel||!hatSchal()||S.dying)return;const d=S.hold?'down':S.p.dir;let x,y;if(d==='down'){x=X+9;y=Y+10;}else if(d==='right'){x=X+8;y=Y+10;}else if(d==='left'){x=X+7;y=Y+10;}else return;
   g.fillStyle='#e6ecf4';g.fillRect(x,y,1,1);g.fillStyle='#ff9a3c';g.fillRect(x,y-1,1,1);};}
'''
open('/home/claude/ashfold-src/src/23zq-tausch.js','w',encoding='utf8').write(JS.replace('__DATA__',json.dumps(D)))
print('ok')
