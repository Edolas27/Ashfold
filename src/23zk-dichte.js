/* ---------------- Edo 22.12. 20:46–20:50: zu viele Gegner (Moor, Wald, Ruine) ----------------
   «das moor hat zu viele gegner» / «fällt dir sowas noch an anderen orten auf?» – nach seinem Ja:
   Moor höchstens 3 Gegner pro Feld, Flüsterwald höchstens 4, Ruine (erster Dungeon) höchstens 4 pro Raum.
   Die Obergrenze gilt für gewöhnliche Gegner. Nicht mitgezählt und nie entfernt: Wächter der Herzteile, Krähen aus Ereignissen,
   Zwischen- und Endgegner, unverwundbare Hindernisse. Bereits Besiegte (Merker «tot:») zählen zur Grenze, damit für sie niemand nachrückt.
   Behalten wird reihum je einer pro Art, damit die Felder abwechslungsreich bleiben. Die Wächter im Moor und auf der Gläsernen Ebene
   sind in 23f-herzteile.js verkleinert. */
const DICHTE={moor:3,wald:4};const DICHTE_RUINE=4;
function dichteGrenze(m){if(!m)return 0;if(S.area==='over')return DICHTE[mapBiome(m)]||0;if(S.area==='dun'&&S.cx<3&&!(m.def&&m.def.boss))return DICHTE_RUINE;return 0;}
{const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);try{const m=S.map,g=dichteGrenze(m);if(g){
   const zaehlt=e=>!e.friendly&&e.type!=='folk'&&!e._hg&&!e.geistK&&!e.name&&!(e.hp>=50)&&e.type!=='kraehe'&&e.type!=='skraehe'&&!(typeof BOSS_T!=='undefined'&&BOSS_T[e.type])&&!(typeof MINI!=='undefined'&&MINI[e.type]);
   /* Auswahl auf der vollen Liste des Felds (auch schon Besiegte), damit immer dieselben bleiben und für Besiegte niemand nachrückt */
   const def=(S.area==='over'?OVER:DUN)[S.cx+','+S.cy],vor=rastKey(),lebt={},V=[];
   for(const e of S.ents)if(e._si!=null)lebt[e._si]=e;
   ((def&&def.ents)||[]).forEach((d,i)=>{const e=lebt[i];if(e){if(zaehlt(e))V.push({type:e.type,e});}else if(S.flags[vor+i]&&zaehlt({type:d[0]}))V.push({type:d[0],e:null});});
   for(const e of S.ents)if(e._si==null&&zaehlt(e))V.push({type:e.type,e});
   if(V.length>g){const arten=[];for(const v of V)if(!arten.includes(v.type))arten.push(v.type);const rest=arten.map(a=>V.filter(v=>v.type===a)),bleibt=new Set();let n=0;
    while(n<g){let k=0;for(const L of rest){if(n>=g)break;const v=L.shift();if(v){n++;k++;if(v.e)bleibt.add(v.e);}}if(!k)break;}
    S.ents=S.ents.filter(e=>!zaehlt(e)||bleibt.has(e));}}}catch(e){}
  return r;};}
