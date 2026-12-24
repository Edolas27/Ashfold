# Baut src/23zs-gesichter.js aus items/gesichter.json (gesichter4.py). Diese Datei ändern, nicht die erzeugte.
import json
from gesichter4 import NAMEN
D=json.load(open('items/gesichter.json'))
JS=r'''/* ---------------- Edo 23.12. 10:33–11:51: Gesichter in Gesprächen ----------------
   Jede Figur hat ein Brustbild (64x64 px, im Spiel 32x32). Es steht LINKS NEBEN dem Text: Mit Bild beginnt der Text bei x=51
   und wird schmaler umbrochen (188 statt 224), damit nichts überdeckt wird (Edo 11:51).
   Wer spricht: die Figur, die man gerade angesprochen hat (talk), oder der Name am Seitenanfang («VAREK: …», wird dann entfernt).
   Seiten ohne Sprecher (Erzähltext, Fundstücke) bleiben ohne Bild und in voller Breite.
   Erzeugt von vorschlaege/gesichter_einbauen.py aus vorschlaege/gesichter2.py, gesichter3.py, gesichter4.py. */
const GS_B=__DATA__,GS_NAME=__NAMEN__,GS_IMG={},GS_VOR={'VAREK':'varek','ABT SEVRIN':'abt','ZAHRA':'zahra','MIRA':'mira','ALDRIC':'aldric','BRENNA':'brenna','HEDDA':'hedda','CORVIN':'corvin'};
for(const k in GS_B){const im=new Image();im.src=GS_B[k];GS_IMG[k]=im;}
/* Edo 24.12. 15:43: solange Kael den Schal noch nicht hat, zeigt sein Gesicht ihn auch nicht (Bild kael0) */
function gsBild(w){return GS_IMG[(w==='kael'&&typeof hatSchal==='function'&&!hatSchal()&&GS_IMG.kael0)?'kael0':w];}
let GS_AKT=null;
function gsSeite(p){if(typeof p!=='string')return [p,null];const m=/^([A-ZÄÖÜ][A-ZÄÖÜ ]{2,18}): /.exec(p);if(m&&GS_VOR[m[1]])return [p.slice(m[0].length),GS_VOR[m[1]]];return [p,GS_AKT];}
{const _t=talk;talk=function(e){const k=e?(e.type==='npc'?'aldric':e.type==='folk'?e.v:null):null;GS_AKT=k&&GS_IMG[k]?k:null;try{return _t(e);}finally{GS_AKT=null;}};
 const _sm=showMsg;showMsg=function(pages,onDone){if(!Array.isArray(pages))pages=[pages];const S2=pages.map(gsSeite),wer=S2.map(x=>x[1]);if(!wer.some(Boolean))return _sm(pages,onDone);
   const _w=wrapW,anz=[],n=BIGTXT?3:4;let i=0;
   wrapW=function(t,w,s){if(w===224&&s===7&&i<wer.length){const L=_w(t,wer[i]?188:224,s);anz.push(Math.ceil(L.length/n));i++;return L;}return _w(t,w,s);};
   let r;try{r=_sm(S2.map(x=>x[0]),onDone);}finally{wrapW=_w;}
   const d=S.dialog;if(d&&anz.length===wer.length){d.wer=[];wer.forEach((w,k)=>{for(let j=0;j<anz[k];j++)d.wer.push(w);});}
   return r;};}
function drawDialog(){const d=S.dialog;const top=S.p.y>110;const by=top?HUDH+6:HUDH+PH-60;tlCover(8,by,240,54,1);
  g.fillStyle='rgba(12,10,24,.94)';g.fillRect(8,by,240,54);g.fillStyle='#f4f4f4';g.fillRect(9,by+1,238,1);g.fillRect(9,by+52,238,1);g.fillRect(9,by+1,1,52);g.fillRect(246,by+1,1,52);
  g.fillStyle='#57506e';g.fillRect(11,by+3,234,1);g.fillRect(11,by+50,234,1);
  const w=d.wer&&d.wer[d.idx],im=w&&gsBild(w),da=!!(im&&im.complete&&im.naturalWidth),tx=da?51:15;
  if(da){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,14,by+6,32,32);g.imageSmoothingEnabled=alt;if(GS_NAME[w])text(GS_NAME[w],30,by+41,{size:4.5,align:'center',c:'#ffe9c0',maxw:36,k:0.8});}
  let n=Math.floor(d.chars);const lines=d.pages[d.idx];for(let i=0;i<lines.length;i++){const l=lines[i];const show=l.slice(0,Math.max(0,n));n-=l.length+1;text(show,tx,by+(BIGTXT?5:6)+i*(BIGTXT?15:11.5),{size:7});}
  const full=lines.join('\n').length;if(d.chars>=full&&Math.floor(animT*3)%2){g.fillStyle='#ffcd75';g.fillRect(234,by+44,6,2);g.fillRect(235,by+46,4,1);g.fillRect(236,by+47,2,1);}}
/* Kaels Bild hängt in Aldrics Haus an der Wand (Edo 23.12. 16:13). Edo 16:18: «mach es doch so wie der Charakter aussieht»:
   Im Rahmen steht darum Kaels eigene Spielfigur (Blick nach vorn, mit Schal), in derselben Pixelgrösse wie im Spiel, Ausschnitt Kopf und Schultern.
   Von der Wand sind oben nur etwa 11 Pixel sichtbar, darum ist das Bild 16 breit und 11 hoch. */
const GS_BILD={x:7*16,y:5,w:16,h:11};
{const da=m=>{m=m||S.map;return !!m&&S.area==='dun'&&m.key==='76,0';};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(!da(m))return;const x=ox+GS_BILD.x,y=oy+GS_BILD.y+HUDH,w=GS_BILD.w,h=GS_BILD.h,fr=typeof HEROA!=='undefined'&&HEROA.down&&HEROA.down[0];
   g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+1,y+1,w,h);g.fillStyle='#8a5a22';g.fillRect(x,y,w,h);g.fillStyle='#e0b050';g.fillRect(x,y,w-1,1);g.fillRect(x,y,1,h-1);g.fillStyle='#5e3a16';g.fillRect(x+1,y+h-1,w-1,1);g.fillRect(x+w-1,y+1,1,h-1);
   g.fillStyle='#e6dcc0';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='#d6c8a6';g.fillRect(x+1,y+h-4,w-2,3);
   if(fr){const alt=g.imageSmoothingEnabled;g.save();g.beginPath();g.rect(x+1,y+1,w-2,h-2);g.clip();g.imageSmoothingEnabled=false;g.drawImage(fr,x,y-1,16,16);g.imageSmoothingEnabled=alt;g.restore();}};
 const _ti=tryInteract;tryInteract=function(){if(da()&&!S.dialog&&!S.cut&&S.p.dir==='up'){const [fx,fy]=frontPoint(10);if(fx>=GS_BILD.x&&fx<GS_BILD.x+16&&fy<30){const F=S.flags;F.kaelBild=1;
   showMsg(['Ein kleines Bild in einem Holzrahmen: ein Junge mit weissem Haar und einem rot-orangen Schal.',
     F.schal?'Das bist du. Aldric hat dich mit dem Schal gezeichnet, lange bevor er ihn dir gegeben hat.':'Das bist du. Nur den Schal kennst du nicht. Du hast nie einen getragen.',
     'In der Ecke steht in Aldrics Schrift: «Damit ich nicht vergesse, wofür.»']);return true;}}return _ti();};}
'''
N=dict(NAMEN); N['oma']='Grossmutter'; N['abt']='Abt Sevrin'; N['geistw']='Falk'
N={k:v for k,v in N.items() if k in D}
open('/home/claude/ashfold-src/src/23zs-gesichter.js','w',encoding='utf8').write(JS.replace('__DATA__',json.dumps(D)).replace('__NAMEN__',json.dumps(N,ensure_ascii=False)))
print('ok',len(D))
