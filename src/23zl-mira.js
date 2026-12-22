/* ---------------- Edo 22.12. 21:29–21:31: Mira zieht ins Dorf ----------------
   «irgendwie müssen wir auch einen weg finden wie wir sie so einbringen das sie öfter gesehen oder angesprochen wird … nach dem dungeon hat man
   ja nicht wirklich einen grund ins moor zu gehen» – nach seinem «so wie du denkst» Fassung A mit den Hinweisen aus C:
   1) Sobald Miras erste Schatzkarte gehoben ist (q:mira1done), steht sie vor ihrer Kartenstube am Dorfplatz (Feld 1,2). Alle weiteren Karten
      und Erzählstufen gibt es dort. Das erste Treffen bleibt im Moor.
   2) An ihrem alten Platz im Moor steht ein Pflock mit Zettel, der ins Dorf weist.
   3) Hat sie etwas zu sagen, erwähnt Aldric es einmal, und im Notizbuch steht es unter «Mira».
   Ihr Ausrufezeichen gab es schon (23z-geschichte.js); neu zeigt es auch den Umzug an. */
const MIRA_DORF=[9,9],MIRA_ZETTEL=(()=>{const im=new Image();im.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABNUlEQVR4XmNgGAWjgEIgJaPznxIjmCjRDLI8wYSJIkdQ5ACQ5SAAo8kBZDsAPejJjQqyHAALemRAblSQ5YBnT64wLjjzj0FNTgTuBhAfJE5qNODVQG6wogN8DmMh5OIrJ+bgVOIXVgeW27SqCacaHYsUvFaQFQXUBARDAAZy0kow7JUTgAhhk5syq4codxLtAGINJBUQ7QBsvsQGSHUo0Q4g1WBiAdEOwBcCyI5zaFsEtvtAVRxRbiBYDuDLhsQAUDakqBx4cO8OMfaQDQiGANkmIwF8IUBy2Q0DoGK6LUiM4dajN2AhcuuCAS8JRx0w4CFAdEGEBNzw5AyY3C48alAAsQ7AZyk2gKwer2OIiQJSLUcHePUTGwJYQdW6V9glSADEFkSUhALeKCDWAcQmQhggOhECAFdgUPD7C4DOAAAAAElFTkSuQmCC';return im;})();
function miraImDorf(){return !!S.flags['q:mira1done'];}
function miraWill(){const F=S.flags;if(!F['q:mira1done'])return '';const n=sealCount();
 if(!F.miraDorf)return 'dorf';if(F['clear:52,1']&&!F.shardM)return 'stange';if(n>=3&&!F.miraS3)return 's3';if(n>=4&&!F.miraS4)return 's4';if(n>=5&&!F.miraS5)return 's5';if(seitenZahl()>=5&&!F.miraW)return 'w';
 if(F['clear:61,0']&&F.miraS3&&!F.miraEnde)return 'ende';return '';}
{const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);try{const m=S.map;if(m&&S.area==='over'&&miraImDorf()){
   if(m.key==='1,4'){const e=S.ents.find(x=>x.quest==='mira');if(e){m._zettel=[Math.round(e.x/16),Math.round(e.y/16)];S.ents=S.ents.filter(x=>x!==e);}}
   if(m.key==='1,2'&&!S.ents.some(x=>x.quest==='mira'))S.ents.push({type:'folk',friendly:true,x:MIRA_DORF[0]*16,y:MIRA_DORF[1]*16,v:'mira',lines:[['...']],quest:'mira',hb:{x:2,y:4,w:12,h:12},hp:1,inv:0});}}catch(e){}return r;};
 const _qm=QUEST.mira;QUEST.mira=function(e){const F=S.flags;if(miraImDorf()&&!F.miraDorf){F.miraDorf=1;showMsg(['Da bist du ja. Die Kassette hast du gefunden, also taugt meine Karte.','Das Moor ist vermessen. Ab jetzt findest du mich hier, vor meiner Kartenstube. Im Moor holt man sich auf Dauer nur nasse Füsse.','Komm vorbei, wenn wieder ein Siegel leuchtet. Ich zeichne mit, und manches erzähle ich lieber, als es aufzuschreiben.']);return;}return _qm.apply(this,arguments);};
 const _qk=qMark;qMark=function(e){if(e&&e.quest==='mira'&&miraImDorf()&&!S.flags.miraDorf)return '!';return _qk(e);};
 /* Zettel im Moor */
 const zDa=()=>S.area==='over'&&!!S.map&&S.map.key==='1,4'&&!!S.map._zettel;
 const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(zDa()){const z=S.map._zettel,bx=z[0]*16+4,by=z[1]*16+8;if(x<bx+8&&x+w>bx&&y<by+8&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(m.area==='over'&&m.key==='1,4'&&m._zettel&&MIRA_ZETTEL.complete&&MIRA_ZETTEL.width){const alt=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(MIRA_ZETTEL,ox+m._zettel[0]*16,oy+HUDH+m._zettel[1]*16,16,16);g.imageSmoothingEnabled=alt;}};
 const _ti=tryInteract;tryInteract=function(){if(zDa()&&!S.dialog&&!S.cut){const [fx,fy]=frontPoint(10),z=S.map._zettel;if(Math.floor(fx/16)===z[0]&&fy>=z[1]*16&&fy<z[1]*16+24){sfx('page');showMsg(['Ein Pflock mit einem Zettel, in sauberer Schrift: «Das Moor ist vermessen. Du findest mich in meiner Kartenstube am Dorfplatz. Mira»']);return true;}}return _ti();};
 /* Aldric erwähnt es einmal je Stufe */
 const _t=talk;talk=function(e){const r=_t(e);try{const F=S.flags,w=miraWill();if(e&&e.type==='npc'&&w&&F.dawn&&F['miraSag']!==w&&S.dialog&&S.dialog.pages&&!S.cut&&!S.hold){F.miraSag=w;const L=wrapW('«Ach ja: Mira hat nach dir gefragt. Sie steht vor ihrer Kartenstube am Dorfplatz.»',224,7),n=BIGTXT?3:4;for(let i=0;i<L.length;i+=n)S.dialog.pages.push(L.slice(i,i+n));}}catch(x){}return r;};
 /* Notizbuch */
 const _nz=notizZeilen;notizZeilen=function(){const Z=_nz(),F=S.flags;if(miraImDorf()){Z.push(['k','Mira']);Z.push(['e',miraWill()?'Mira will dich sprechen. Sie steht vor ihrer Kartenstube am Dorfplatz.':'Mira ist aus dem Moor ins Dorf gezogen. Sie steht vor ihrer Kartenstube am Dorfplatz.']);}return Z;};}
