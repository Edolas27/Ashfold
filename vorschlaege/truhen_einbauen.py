# schreibt src/23zw-truhen.js aus items/truhe_*.png (siehe truhen.py). Edo 23.12. 20:05: «wir nehmen A, A und C».
import base64
W={'normal':('normalA',0,-3),'boss':('bossA',-1,-4),'item':('itemC',-2,-6)}
d={}
for art,(n,ox,oy) in W.items():
    for z in ('zu','auf'): d[art+'_'+z]=base64.b64encode(open('/home/claude/varianten/items/truhe_%s_%s.png'%(n,z),'rb').read()).decode()
import json
js='''/* ---------------- Edo 23.12. 19:47/20:05: Truhen neu, drei Arten statt einer ----------------
   gewöhnlich (Holz, Eisenbänder), Boss-Schlüssel (Eisen, Goldbänder, Hörner, Rubin), Gegenstand des Dungeons (heller Stein, Gold, Siegelscheibe, Sockel).
   Offen ist der Deckel nach hinten geklappt. ERZEUGT von vorschlaege/truhen.py + truhen_einbauen.py, nicht von Hand ändern.
   Die Art ergibt sich aus dem Inhalt des Raums (def.chest); die Kacheln bleiben 'C' (zu) und 'c' (offen). */
const TRH_D=%s,TRH_V=%s,TRH={};
const TRH_ITEM=['bow','hook','bombs','fire','pegasus','mirror','kohle'];
function truhenArt(m){const c=m&&m.def&&m.def.chest;return c==='bossKey'?'boss':TRH_ITEM.includes(c)?'item':'normal';}
for(const art in TRH_V){TRH[art]=['zu','auf'].map(z=>{const c0=pixArt(32,32,()=>null);c0._ox2=TRH_V[art][0];c0._oy2=TRH_V[art][1];const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(c0,c);c0._ox2=TRH_V[art][0];c0._oy2=TRH_V[art][1];c0._ok=1;};im.src='data:image/png;base64,'+TRH_D[art+'_'+z];return c0;});}
{const _do=drawObj;drawObj=function(o){if((o.ch==='C'||o.ch==='c')&&o.m&&o.m.area!=='shop'){const t=TRH[truhenArt(o.m)][o.ch==='c'?1:0];if(t._ok){const alt=OBJ[o.ch];OBJ[o.ch]=t;try{_do(o);}finally{OBJ[o.ch]=alt;}return;}}_do(o);};
 const _cl=collectLights;collectLights=function(m,ox,oy,withEnts){const L=_cl(m,ox,oy,withEnts),art=truhenArt(m);if(art!=='normal'&&m&&m.t)for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(m.t[y][x]==='C')L.push({x:ox+x*16+8,y:oy+HUDH+y*16+6,r:20+Math.sin(animT*3)*1.5,c:art==='boss'?'rgba(255,80,60,.16)':'rgba(140,230,255,.13)'});return L;};}
'''%(json.dumps(d),json.dumps({a:[v[1],v[2]] for a,v in W.items()}))
open('/home/claude/ashfold-src/src/23zw-truhen.js','w',encoding='utf8').write(js); print(len(js)//1024,'KB')
