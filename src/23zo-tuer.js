/* ---------------- Edo 22.12. 22:57/22:58 ----------------
   1) Hauseintritt: Kael lief unter dem Hausbild durch. Jetzt wird er in dieser Szene über dem Haus gezeichnet,
      auf die Türöffnung beschnitten, und verblasst im Eingang.
   2) Raumwechsel im Dungeon: Steht direkt hinter dem Eingang etwas Festes (Krug, Block, Statue),
      landet Kael auf dem nächsten freien Fleck daneben statt im Gegenstand. */
{const _dp=drawPlayer;let oben=false;drawPlayer=function(X,Y){const c=S.cut;if(c&&c.id==='hauseintritt'&&!oben)return;_dp(X,Y);};
  const _dr=drawR2;drawR2=function(){_dr();const c=S.cut;if(c&&c.id==='hauseintritt'&&HAUS_ZIEL){const P=S.p,t=HAUS_ZIEL;g.save();g.beginPath();g.rect(t.tx*16-6,t.ty*16-1+HUDH,28,60);g.clip();oben=true;try{drawPlayer(Math.round(P.x),Math.round(P.y)+HUDH);}finally{oben=false;}g.restore();}};}
function freiNahe(x,y,ok){const P=S.p,ax=P.x,ay=P.y,frei=(u,v)=>{P.x=u;P.y=v;const b=pBox();return !boxHit(b.x,b.y,b.w,b.h,true);};let r=null;
  try{if(frei(x,y))r=[x,y];else for(let d=2;d<=48&&!r;d+=2)for(let k=0;k<16&&!r;k++){const a=k/16*Math.PI*2,u=x+Math.cos(a)*d,v=y+Math.sin(a)*d;if(u<8||u>232||v<4||v>164)continue;if(ok&&!ok(u,v))continue;if(frei(u,v))r=[u,v];}}finally{P.x=ax;P.y=ay;}return r;}
{const _ed=edge;edge=function(dx,dy){_ed(dx,dy);const tr=S.trans;if(!tr||S.area!=='dun'||!tr.to)return;try{const z=tr.to,r=freiNahe(z.x,z.y,(u,v)=>(dx===1?u>=z.x:dx===-1?u<=z.x:true)&&(dy===1?v>=z.y:dy===-1?v<=z.y:true));if(r){z.x=r[0];z.y=r[1];}}catch(e){}};}
/* Sicherheitsnetz: Steckt Kael im Dungeon länger als eine Viertelsekunde in etwas Festem (zum Beispiel weil sich hinter ihm
   eine Tür schliesst oder etwas erscheint), setzt ihn das Spiel auf den nächsten freien Fleck. */
{let steckT=0;const _u=updateR2;updateR2=function(dt){_u(dt);const P=S.p;if(S.area!=='dun'||S.trans||S.fade||S.cut||S.dialog||P.dash||S.hookA||S.dying){steckT=0;return;}
  try{const b=pBox();if(!boxHit(b.x,b.y,b.w,b.h,true)){steckT=0;return;}steckT+=dt;if(steckT>0.25){const r=freiNahe(P.x,P.y);if(r){P.x=r[0];P.y=r[1];}steckT=0;}}catch(e){steckT=0;}};}
