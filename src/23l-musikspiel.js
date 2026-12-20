/* ---------------- Edo 20.12. 13:40: Musik im Spiel verankert (eigene Stücke für Lager, Kloster; Vareks Motiv und Kampfmusik), Soundeffekte über das neue Klangwerk, Kael kniet an der Quelle und hebt beim Siegel ab ---------------- */
const MUSIK_ORT={'-2,1':'lager','-1,4':'lager','3,0':'lager','3,-2':'lager','1,-2':'kloster'};
{const _ls=loadScreen;loadScreen=function(){const r=_ls.apply(this,arguments);const m=S.map;if(m&&S.area==='over'&&MUSIK_ORT[m.key]&&curSong&&!/^boss|^varek/.test(curSong))setMusic(MUSIK_ORT[m.key]);return r;};}
{const _u=r5Update;r5Update=function(dt){_u(dt);const v=S.ents.some(e=>e.type==='varek'&&!e.dead&&e.hp>0);if(v&&curSong!=='varek'){M2.vor=curSong;setMusic('varek');}else if(!v&&curSong==='varek'){const m=S.map;setMusic((m&&S.area==='over'&&MUSIK_ORT[m.key])||M2.vor||'over');}};}
/* Vareks Motiv als Einwurf bei jedem Auftritt */
function varekMotiv(){try{M2.einwurf(TH_VAR,'orgel',.2,104);}catch(e){}}
{const _v=varekNew;varekNew=function(){varekMotiv();return _v.apply(this,arguments);};
 if(CUTS.herold1){const _s=CUTS.herold1.start;CUTS.herold1.start=function(c){if(_s)_s(c);setTimeout(varekMotiv,900);};}}
/* Soundeffekte: Pulswelle statt nacktem Rechteck, weicher Anschlag, kurzer Raumhall, Unterton bei tiefen Schlägen */
M2.sfxHall=function(){if(M2.sh)return M2.sh;const d=AC.createDelay(.5),fb=AC.createGain(),lp=AC.createBiquadFilter(),inn=AC.createGain();d.delayTime.value=.105;fb.gain.value=.28;lp.type='lowpass';lp.frequency.value=3200;inn.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(sfxGain);return M2.sh=inn;};
{const _t=tone;tone=function(f,dur,type,vol,when,slide,dest){if(dest||!AC)return _t(f,dur,type,vol,when,slide,dest);try{type=type||'square';vol=vol==null?.3:vol;const t=AC.currentTime+Math.max(0,when||0),o=AC.createOscillator(),gn=AC.createGain();if(type==='square')o.setPeriodicWave(M2.wave('p25'));else o.type=type;
   o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+dur);gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(vol*(type==='square'?1.25:1),t+0.004);gn.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(gn);gn.connect(sfxGain);const sg=AC.createGain();sg.gain.value=.2;gn.connect(sg);sg.connect(M2.sfxHall());o.start(t);o.stop(t+dur+0.03);
   if(f<330&&dur>=.1&&type!=='sine'){const u=AC.createOscillator(),ug=AC.createGain();u.type='sine';u.frequency.setValueAtTime(f/2,t);if(slide)u.frequency.exponentialRampToValueAtTime(Math.max(25,f/2*slide),t+dur);ug.gain.setValueAtTime(vol*.45,t);ug.gain.exponentialRampToValueAtTime(0.001,t+dur);u.connect(ug);ug.connect(sfxGain);u.start(t);u.stop(t+dur+0.03);}}catch(e){return _t(f,dur,type,vol,when,slide,dest);}};}
/* Kael kniet an der Quelle und hebt beim Siegel ab */
{const _dp=drawPlayer;drawPlayer=function(X,Y){const c=S.cut;if(c&&c.id==='quelle'){const k=Math.min(1,c.t/0.35)*(c.t>c.T-0.35?Math.max(0,(c.T-c.t)/0.35):1),sy=1-0.24*k;g.save();g.translate(X+8,Y+16);g.scale(1+0.06*k,sy);g.translate(-(X+8),-(Y+16));_dp(X,Y);g.restore();return;}
  if(c&&c.id==='siegelreise'&&c.hebt!=null&&!c.hideP){const u=Math.min(1,(c.t-c.hebt)/0.8),e=u*u;g.save();g.globalAlpha=Math.max(0,1-e*1.05);g.translate(X+8,Y+16);g.scale(1-0.25*e,1+0.5*e);g.translate(-(X+8),-(Y+16));_dp(X,Y-e*26);g.restore();return;}
  _dp(X,Y);};}
