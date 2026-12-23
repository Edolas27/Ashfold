# schreibt src/23zv-einrichtung.js aus raum/einrichtung.json (siehe einrichten.py)
import json
D=json.load(open('/home/claude/varianten/raum/einrichtung2.json'))   # Bild aus einrichten2.py (Zeichenmaschine des Sägewerks), Aufbau aus einrichten.py
js='''/* ---------------- Edo 23.12. 16:23: Inneneinrichtung der Häuser ----------------
   «Richte alle Häuser sehr detailhaft ein … viel Möblierung, auch grosse Elemente, so dass man nicht frei im Raum herumlaufen kann.»
   ERZEUGT von vorschlaege/einrichten.py + einrichten_einbauen.py, nicht von Hand ändern.
   Je Raum: ein Bild über den ganzen Innenraum (224x160), feste Flächen, Ansehtexte, Lichtpunkte. Die alten Möbelkacheln und der
   alte Teppich des Raums fallen weg (23za überspringt den Teppich, wenn EIN[key] da ist). Tür, Matte und Fackeln unten bleiben. */
const EIN=%s;
for(const k in EIN){const e=EIN[k];e.im=new Image();e.im.src=e.bild;delete e.bild;if(k==='shop'){if(e.rows)SHOP.rows=e.rows.slice();}else if(DUN[k]&&e.rows)DUN[k].rows=e.rows.slice();}
function einDa(m){m=m||S.map;if(!m)return null;const a=m.area||S.area;return a==='shop'?(EIN.shop||null):a==='dun'?(EIN[m.key]||null):null;}
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){const e=einDa();if(e){const X=x-16,Y=y-16;for(const r of e.fest)if(X<r[0]+r[2]&&X+w>r[0]&&Y<r[1]+r[3]&&Y+h>r[1])return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);const e=einDa(m);if(!e||!e.im.complete||!e.im.naturalWidth)return;const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(e.im,ox+16,oy+HUDH+16,224,160);g.imageSmoothingEnabled=alt;};
 const _cl=collectLights;collectLights=function(m,ox,oy,withEnts){const L=_cl(m,ox,oy,withEnts),e=einDa(m);if(e)e.licht.forEach((l,i)=>{const fk=Math.sin(animT*9+i*1.7)*2+Math.sin(animT*23+i)*1.2;L.push({x:ox+16+l.x,y:oy+HUDH+16+l.y,r:l.r+fk,c:'rgba('+l.c+','+(l.a*0.6).toFixed(2)+')'});});return L;};
 const _ti=tryInteract;tryInteract=function(){const e=einDa();if(e&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10),X=fx-16,Y=fy-16;let best=null,bf=1e9;for(const t of e.texte){if(X>=t.x-1&&X<=t.x+t.w+1&&Y>=t.y-1&&Y<=t.y+t.h+3){const f=t.w*t.h;if(f<bf){bf=f;best=t;}}}if(best){showMsg(best.t);return true;}}return _ti();};}
'''%json.dumps(D,ensure_ascii=False)
open('/home/claude/ashfold-src/src/23zv-einrichtung.js','w',encoding='utf8').write(js); print(len(js)//1024,'KB')
