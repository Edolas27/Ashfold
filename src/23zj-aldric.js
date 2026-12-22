/* ---------------- Edo 22.12. 20:34: «wenn aldric etwas zu sagen hat sollte über ihm ein ausrufezeichen sein» ----------------
   Aldric bekommt ein Ausrufezeichen, sobald er etwas Neues zu sagen hat: vor der Schwertübergabe, für den Schal, nach jedem neuen Siegel,
   für den Griff der Morgenklinge und wenn die Klinge geschmiedet ist. Gehört ist eine Stufe, sobald man ihn in dieser Stufe angesprochen hat
   (Merker S.flags.aldGehoert). Das bisherige Fragezeichen für den Griff bleibt. */
function aldricStufe(){const F=S.flags,P=S.p;if(!P.sword)return F.start2?'schwert':'';if(!F.dawn)return '';
 return 's'+sealCount()+(F.schal?'':'+schal')+(F['clear:52,1']&&!F.shardA?'+griff':'')+(F.morgen?'+morgen':'');}
{const _qm=qMark;qMark=function(e){if(e&&e.type==='npc'){const r=_qm(e);if(r)return r;const s=aldricStufe();return s&&S.flags.aldGehoert!==s?'!':null;}return _qm(e);};
 const _t=talk;talk=function(e){const npc=!!e&&e.type==='npc',s=npc?aldricStufe():'';const r=_t(e);if(npc&&s)S.flags.aldGehoert=s;return r;};}
