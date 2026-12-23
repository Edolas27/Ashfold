# Baut src/23zp-weltkarte.js aus items/weltkarte.json (Bild und Tor-Punkte aus weltkarte.py). Diese Datei ändern, nicht die erzeugte.
import json
D=json.load(open('items/weltkarte.json'))
JS=r'''/* ---------------- Edo 23.12. 10:33: Miras grosse Weltkarte ----------------
   «Mach in Miras Haus eine grosse Weltkarte in der Mitte. Also wirklich gross, damit man nur am Rand herumlaufen kann.»
   Kartentisch 12x6 Felder mitten in der Kartenstube (Raum 72,0), gezeichnet aus den echten Bildschirmen der Oberwelt
   (vorschlaege/weltkarte.py). Erledigte Tore werden auf der Karte durchgestrichen. Erzeugt von vorschlaege/weltkarte_einbauen.py. */
const WK=__DATA__,WK_R={x:32,y:48,w:192,h:96},WK_BILD=(()=>{const im=new Image();im.src=WK.bild;return im;})();
function wkDa(m){m=m||S.map;return !!m&&S.area==='dun'&&m.key==='72,0';}
if(DUN['72,0']){const r=DUN['72,0'].rows.slice(),leer='______________';for(let i=1;i<=8;i++)r[i]=leer;r[0]='t!!!{_|_P!!!9t';r[9]='t_____ee_____t';DUN['72,0'].rows=r;}
if(typeof HAUS_DOOR!=='undefined'&&HAUS_DOOR['1,2:11,9'])HAUS_DOOR['1,2:11,9'][1]='Miras Kartenstube. Ein einziger Tisch füllt fast den ganzen Raum, und darauf liegt das Tal, Weg für Weg mit Tusche gezeichnet.';
function wkTorDone(k){const d=OVER[k]&&OVER[k].dun,n=d?Math.floor(d.cx/10):0,F=S.flags;return n===0?!!F.dawn:n===6?!!F['clear:61,0']:!!F['clear:'+(n*10+(n===1?0:2))+',1'];}
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(wkDa()&&x<WK_R.x+WK_R.w&&x+w>WK_R.x&&y<WK_R.y+WK_R.h-2&&y+h>WK_R.y+2)return true;return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(!wkDa(m)||!WK_BILD.complete||!WK_BILD.naturalWidth)return;const X=ox+WK_R.x,Y=oy+HUDH+WK_R.y,alt=g.imageSmoothingEnabled;
   g.fillStyle='rgba(0,0,0,.28)';g.fillRect(X+2,Y+WK_R.h-2,WK_R.w-2,4);g.imageSmoothingEnabled=false;g.drawImage(WK_BILD,X,Y,WK_R.w,WK_R.h);g.imageSmoothingEnabled=alt;
   g.fillStyle='#5a1410';for(const k in WK.tore){if(!wkTorDone(k))continue;const p=WK.tore[k],px=Math.round(X+p[0]),py=Math.round(Y+p[1]);for(let i=-3;i<=3;i++){g.fillRect(px+i,py+i,1,1);g.fillRect(px+i,py-i,1,1);}}};
 const ZW=['kein','Eines','Zwei','Drei','Vier','Fünf','Sechs','Alle sieben'];
 const _ti=tryInteract;tryInteract=function(){if(wkDa()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10);if(fx>=WK_R.x-2&&fx<=WK_R.x+WK_R.w+2&&fy>=WK_R.y-2&&fy<=WK_R.y+WK_R.h+6){const F=S.flags,n=Object.keys(WK.tore).filter(wkTorDone).length;
   const L=['Eine Karte des ganzen Tals, so gross wie der Tisch. Jeder Weg und jeder Wald ist mit Tusche nachgezogen.',
     n===0?'Sieben Tore sind rot eingekreist. Neben jedem steht ein kleines Fragezeichen.':n>=7?'Alle sieben Tore sind durchgestrichen. Unter das letzte hat Mira einen kleinen Stern gemalt.':'Sieben Tore sind rot eingekreist. '+ZW[n]+(n===1?' ist':' sind')+' durchgestrichen.',
     'Der Südosten ist nur ein Bleistiftgitter. «Noch nicht vermessen», steht dort in kleiner Schrift.'];
   if(F.miraEnde)L.push('Am Rand steht in frischer Tinte: «Aldric, Schildträger. Er hat den Stein verrückt, und er hat ihn zurückgerückt.»');
   F.wkGesehen=1;showMsg(L);return true;}}return _ti();};}
'''
open('/home/claude/ashfold-src/src/23zp-weltkarte.js','w',encoding='utf8').write(JS.replace('__DATA__',json.dumps(D)))
print('ok')
