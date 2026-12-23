/* ---------------- Edo 23.12. 11:10: Farben der Zeichen über den Köpfen ----------------
   «mach das der main story ab jetzt überall gelb, nebenquests wie auch die tauschquest grün»
   Gelb = Hauptgeschichte (Aldric, die Leute vor den Toren, Brennas Schwertarbeit, Miras Geschichte, Kaels Herkunft).
   Grün = Nebenaufträge (Tauschkette, Herzteil-Bitten, Briefe, Käfer, Händler, Geister, Miras Schatzkarten und alles Übrige).
   Die Form bleibt: «!» = es gibt etwas Neues, «?» = du kannst etwas abgeben. Neue Figuren hier eintragen, sonst sind sie grün. */
const QF_HAUPT='#ffd75a',QF_NEBEN='#7be07b',QF_TORLEUTE=['runa','tobin','jorun','hedda','abt','zahra','corvin','brenna'];
function qHaupt(e){const F=S.flags;if(!e)return false;if(e.type==='npc')return true;
  if(e.type==='folk'&&typeof tsZiel==='function'&&e.v===tsZiel())return false;
  const hz=e.type==='folk'&&typeof HZF!=='undefined'&&HZF[e.v];if(hz&&!hzGot('over',hz.key)){const st=F['hq:'+hz.key]||0;if(!st||st===2)return false;}
  const q=e.quest;if(QF_TORLEUTE.includes(q))return true;
  if(q==='oma')return !!F.schal&&!F.omaEltern;
  if(q==='mira'){const n=sealCount();if(!F['q:mira1'])return true;
    return !!((F['clear:52,1']&&!F.shardM)||(F['q:mira1done']&&((n>=3&&!F.miraS3)||(n>=4&&!F.miraS4)||(n>=5&&!F.miraS5)||(seitenZahl()>=5&&!F.miraW)||!F.miraDorf))||(F['clear:61,0']&&F.miraS3&&!F.miraEnde));}
  return false;}
function qFarbe(e){return qHaupt(e)?QF_HAUPT:QF_NEBEN;}
