/* ---------------- Edo 21.12. 22:45: Feinschliff ----------------
   1) Aldrics Stab (nach dem Ende im Dorf-Süden): fester Fuss, richtige Tiefe (Kael kann davor und dahinter stehen), lässt sich ansehen.
   2) Enterhaken neu gezeichnet (vorschlaege/haken.py): Wurfanker mit drei Krallen, Holzgriff, Kettenring.
   3) Schiebestein auf Druckplatte: Platte bleibt sichtbar, bis der Stein darauf sitzt, sinkt dann mit Klick, Funken und Lichtring ein; danach glimmt ein goldener Rand unter dem Stein. */
const STAB_ORT=[118,62];
function stabDa(){return !S.cut&&!!S.flags.won&&S.area==='over'&&!!S.map&&S.map.key==='1,2';}
function stabVorn(){return S.p.y>STAB_ORT[1]+7;}   // Kael steht vor dem Stab: Stab wird vor den Figuren gezeichnet
{const _bh=boxHit;boxHit=function(x,y,w,h,isP,fly){if(isP&&stabDa()){const bx=STAB_ORT[0]+1,by=STAB_ORT[1]+17;if(x<bx+6&&x+w>bx&&y<by+5&&y+h>by)return true;}return _bh(x,y,w,h,isP,fly);};
 const _ds=drawStab;let frueh=false;drawStab=function(x,y,grow){if(!frueh&&stabDa()&&stabVorn())return;_ds(x,y,grow);};
 const _od=ofenDraw;ofenDraw=function(m,ox,oy){_od(m,ox,oy);if(stabDa()&&stabVorn()){frueh=true;_ds(ox+STAB_ORT[0],oy+STAB_ORT[1]+HUDH,1);frueh=false;}};
 const _ti=tryInteract;tryInteract=function(){if(stabDa()&&!S.dialog){const [fx,fy]=frontPoint(10);if(fx>STAB_ORT[0]-2&&fx<STAB_ORT[0]+10&&fy>STAB_ORT[1]+8&&fy<STAB_ORT[1]+26){showMsg(['Aldrics Stab. Er steckt fest in der Erde, als wäre er hier gewachsen.','Aus dem alten Holz treibt ein grüner Zweig.']);return true;}}return _ti();};}
/* 2) Enterhaken */
setTimeout(()=>{const im=new Image();im.onload=()=>{const t=ITEMSPR.hook;if(!t||!t.getContext)return;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const ox=t._ox,oy=t._oy;redraw(t,c);t._ox=ox;t._oy=oy;if(typeof WHITE!=='undefined')WHITE.delete(t);};im.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACfUlEQVR4Xs1WPUhbURS+ShTcO4UWOokWCm0qEYIWBwmOHQqBLO0QilOXSgehKh06SHWUri5ODg8cIsGhNKFgsFlSFDKUYCFT9haXJ9/FL9zcvPvuef5/8Mjj5t1zvnPud865St0xhq7iP/3gcWju73TbV7InBhzj+d06DetHzbBQWtLvNqEo2N8Mi71eAAYqP3+o2VevVT73Um1829b/VA5qeo3kbLtcx16TRCIC2Bjs72lnABxWg139HDYaeg3/k4hJmusgbR5VKmkGADiDU4DGqsHuQNQASSNT2GPrREwAhhCZy5BJBNECIIX3Wr3pjFOkWjhf+vxFfV1Z7ovaJTIQtREVPZBIAyARB2bp08f36sPiGzWdyTATzhIVHwGADPhqHY4pUgm8BMz0+5wD0Agjh1hBiHogIdOO6Ajy8zPeYKh2VgnLkn0CYowqUbEI46Jnc0LqzRI1YQvTJcrEgHO0482tHd2SXe3YbN/md6IMuBAVeVymAFbKhS5kGnDVO9sy0+5zTqBMCZEIbTBydLgkzhk95sGlIT1zV9Y4vqkVbx8wgU35R2e90kqiZJc4xSKEga13E6rV7qrjk46q/B0VnTkdc0DZw0yUAUb+LPtfBeWO+PjYRWeyT51Z82bAjnxtdVzlSu3Y6Bk1h1fU/YGIJcDIn0ymddoBX+oZNcDxDUhLtAfd25cXwnYwF759ng6L2YfeSyf28HLqEl0s2C7xW14vhOvFKe0cJKQGpd8NHAGnGafX2K8d/c3ZyLD6/ieVPIVC6E5oOudl89+LojZxk86BXitmfQIk4RPcdaBvFnBms2ncBnplaI5JZiFx6VwCfX3AVPBtOL8XOAdSrcwlIF4SKQAAAABJRU5ErkJggg==';},900);
/* 3) Druckplatte unter dem Schiebestein */
{const _do=drawObj;drawObj=function(o){const {x,y,X,Y,ch,m}=o;if(ch!=='G'||m.area==='shop'){_do(o);return;}
  const a=m.pushAnim,k=x+','+y;m._pl=m._pl||{};let st=m._pl[k];if(a&&a.tx===x&&a.ty===y&&!st)st=m._pl[k]={an:a.t0+0.16,kl:0};
  const t=st?animT-st.an:9,pl=OBJ.u;
  if(t<0){g.drawImage(pl,X+(pl._ox2||0),Y+(pl._oy2||0));_do(o);return;}                     // Stein rutscht noch: Platte liegt erhaben da
  if(st&&!st.kl){st.kl=1;sfx('plate');S.shake=Math.max(S.shake||0,0.07);burst(x*16+8,y*16+13,'#ffcd75',9,'#fff6d0');}
  const puls=0.55+0.25*Math.sin(animT*2.4+x),neu=Math.max(0,1-t/0.6);
  g.fillStyle='#6a4a18';g.fillRect(X+1,Y+13.5,14,2);g.fillStyle=`rgba(255,${200+Math.round(40*neu)},${100+Math.round(120*neu)},${Math.min(1,puls+neu)})`;g.fillRect(X+1.5,Y+14.5,13,1);   // eingesunkene Platte: goldener Rand
  const dip=t<0.14?Math.sin(t/0.14*Math.PI)*1.5:0;_do(dip?Object.assign({},o,{Y:Y+dip}):o);
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X+8,Y+14,1,X+8,Y+14,11);gr.addColorStop(0,`rgba(255,200,90,${0.10*puls+0.5*neu})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-4,Y+3,24,22);
  if(t<0.45){g.strokeStyle=`rgba(255,225,140,${0.8*(1-t/0.45)})`;g.lineWidth=1;g.beginPath();g.ellipse(X+8,Y+14,7+t*26,(7+t*26)*0.45,0,0,7);g.stroke();}g.restore();};}

/* 4) Edo 21.12. 22:53: Quellen, Leuchtfeuer und Herzteil-Verstecke werden automatisch auf ein freies Feld gesetzt. Dabei konnten sie Durchgänge versperren
      (Quelle am Frostkamm, Leuchtfeuer am See) oder auf einem Grab landen. Jetzt wird nur noch ein Feld genommen, das keinen Weg abschneidet. */
let BIO_RES=[];
function bioFrei(t,x,y){if(x<0||x>15||y<0||y>11)return false;const c=t[y][x];return !SOLID.has(c)||c==='b'||c==='x';}
function bioTeile(t,zu){const id=[],n=[];let k=0;for(let y=0;y<12;y++)id.push(new Array(16).fill(0));
  for(let y=0;y<12;y++)for(let x=0;x<16;x++){if(id[y][x]||zu.has(x+','+y)||!bioFrei(t,x,y))continue;k++;const st=[[x,y]];id[y][x]=k;while(st.length){const [a,b]=st.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=a+dx,v=b+dy;if(u<0||u>15||v<0||v>11||id[v][u]||zu.has(u+','+v)||!bioFrei(t,u,v))continue;id[v][u]=k;st.push([u,v]);}}}
  return id;}
function bioSicher(t,ch,p){const zu=new Set([p[0]+','+p[1]]);if(ch==='2')for(const d of [-1,1]){const c=t[p[1]][p[0]+d];if(c==='.'||c===','||c==='_')zu.add((p[0]+d)+','+p[1]);}
  for(const r of BIO_RES)if(zu.has(r[0]+','+r[1]))return false;
  const vor=bioTeile(t,new Set()),nach=bioTeile(t,zu),map={};
  for(let y=0;y<12;y++)for(let x=0;x<16;x++){const a=vor[y][x],b=nach[y][x];if(!a||!b)continue;if(map[a]==null)map[a]=b;else if(map[a]!==b)return false;}
  return true;}
function bioPlace(t,ch,seed,open){if(open===true)open=4;const ok=q=>q==='.'||q==='_'||q===',';const c=[];for(let y=2;y<10;y++)for(let x=2;x<14;x++){if(!ok(t[y][x]))continue;const nb=ok(t[y-1][x])+ok(t[y+1][x])+ok(t[y][x-1])+ok(t[y][x+1]);if(open&&nb<open)continue;c.push([x,y]);}
  if(!c.length){if(open===true||open>3)return bioPlace(t,ch,seed,3);return;}const i0=Math.floor(Math.abs(hash2(seed,c.length,7))*c.length)%c.length;let p=c[i0];
  const weit=q=>{if(ch!=='2'&&ch!=='3')return true;const r=ch==='2'?2:1;for(let dy=-1;dy<=1;dy++)for(let dx=-r;dx<=r;dx++){const v=(t[q[1]+dy]||[])[q[0]+dx];if(!(dx===0&&dy===0)&&!ok(v))return false;}return true;};   // Quelle und Leuchtfeuer nur auf offenen Plätzen, nie in Durchgängen
  let da=false;for(let k=0;k<c.length&&!da;k++){const q=c[(i0+k)%c.length];if(weit(q)&&bioSicher(t,ch,q)){p=q;da=true;}}
  if(!da){let best=-1;for(let k=0;k<c.length;k++){const q=c[(i0+k)%c.length];if(!bioSicher(t,ch,q))continue;let n=0;for(let dy=-2;dy<=2;dy++)for(let dx=-3;dx<=3;dx++)if(ok((t[q[1]+dy]||[])[q[0]+dx]))n++;if(n>best){best=n;p=q;}}}
  t[p[1]][p[0]]=ch;}
{const _pe=_placeExtras;_placeExtras=function(t,area,key,def,F){BIO_RES=[];if(def.pageAt){const [x,y]=def.pageAt;BIO_RES.push([x,y],[x,y+1],[x-1,y],[x+1,y]);}for(const k of ['chestAppear','litChest'])if(def[k])BIO_RES.push(def[k]);_pe(t,area,key,def,F);};}

/* 5) Edo 21.12. 22:45: Die Rüstung stand im Gepäck als Schild mit «R2». Jetzt eigenes Bild je Stufe (vorschlaege/ruestung.py) und der Name im Infotext. */
const RUEST_D={"r1": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAByUlEQVR4XmNgGAUDDBjJtV9KROE/ut5nbx6QbB7JGrBZTIlDmEgJAZDltgEheLWA5IlxJAywEHIAsmEbdmxm6J2xEK8WcyMjsPzhDWvgUYQvalAcgM3lIEth4Mipy4TcCwYgRxRnxIPZIAcjOwYGYI6CpwGQ5ciWYbP05LlzcPHDG9ZgOAYWPbBQgKmHOQYGoI4COwIjCnD5EmRYbVke2Ixde46AaRj/26ePYEOR5bGpxwYIpgFk0NTSBeZaWFiBaVL5ZDsAFpQwi0nl4wMEQwA9KEnlEwIEHUBOUKNHDdEhgC2Pw1I0CJAa9Mi5BhdACYH/v37gVEhq0COrh4UINoBSF+AqiEBZE2QgzIGgxEgK/8i2LRh2wwoilBBALzJhDiI36GEOBQF0s2GAYCJELmCauyahFEDE8vEBvNUxKASOzVHAqV/eqQEs93AfhMYFrFIe4AwBkqpjWgCCDnglM5lh3bM0hvItJgxftBaBMUgMxL/6QgmMYXx0eRifoigA1ZDUyAVkJ0JKCiDkXEBUQYQNEKpmCRVQhADBXABqZJBbAMFCANR4wRUFRDmAUoDPAQQLInz1AzUA3hAAAVKa2LgAOR2WUUA3AAChlJPp/pAJyAAAAABJRU5ErkJggg==", "r2": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABx0lEQVR4Xu1XIU9DMRAuhGR/AAWCGQxZCBqJxhIsAhLEE/sJaIJALDMgSFCAnZogBIEkBAgGMwRgJiYQgIFcX75H29f2em8DzD7zXtf27tt317s+pcb4Z0xU9T8zXf9y9770e2J74g0+x8MQmZQoQM5nVxvRLTSfQhKY4giYxprHe+rs5Ci6ZX5hMZ/vqCJEsdBYBHzMySlwc3fN8dUgEmvrG/pdEzbIACBV5AA5N535nD4+3Ba/P3fuS2QQHqiA9SADECnaTyRKIQj9SzK21cy0jYvupX5iPHh900bNed96H9gcMNHabethYylPROm4MgFICcfScQysAq6U0jEHlkAVqd3QJCvgO+PFuVZKLL15akKwFPj4DBdGqfTmeijig9ULQoWIjiYZBEFKRsm43/2pHwAKkaWAWzJBSJr15nq8u7YBNgnNAnOw37IKUOo4hmg7JgWuDuvB/XMrO3ru6Tx/hrC82QsqIGrHvwE2BKe1rEjCUu2vv2tOg1pmhcrtDUptB7mzIaAOOYpTUDkJhylAOK7JldAHrs1yBYoDGwK6ZFQtQFAAlw+2ErpIuYSmIEaAPQWx/jAKRENAkFyxQ6jywTLGn+Ebx25+kWplFxwAAAAASUVORK5CYII=", "r3": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB/0lEQVR4Xu1XvUoDQRBeRRQUCQElKKIpfAUbsZKQ1EFEG1sLH8OHMCBiYaVCsA9BRCS95AW0UYIJEkwk/oAye87d3t7uzO0lapOvSTaT2fnyzd9FiCH+GSNJ48/PZL9034fmnfN9zg6mwP0QGXVRAILPpVKkC9jjkESMcQTUy3Y2i6JauSRdMpnZH3uQIio1IQIm5hAUUb+tc3wlgEQuvy7fe4Tt9eLXAARXg5mCNhpP/ueP7XaEDKYHVcDvIxkEkAJ/UCaSAtuvhMu2ihvyjqvatXzFc6v7LC9V7abvmxBRgCLw8taVdywvZmUAl7MK8LUqYAJKiYHVM4A7U2C7QJXy7KIsyisf4nxh20+FLnVc6RFsClyknp6YkgTzN+9+qmyKYgpCBExDJujrQGq9yrmzCcYawKJSkRHeYOGkpuxHpyfWMgjtAtsggs5wSYXeJZ3eZ4QATsdQEeojEwlxVU7ZwdbpeUPHJAPbBeqAgS5QB1DcMwVyHYMCtdyk1X/p8EDa7nf3yCCr1VerAk7r+DfApqCULvhFGJn9+95OaKULoVTpu0GI43hdoAM35CC6IHER4gwAQHup58rauFQIH1J0O7YjdIENbAqoNVuyrGHcF7i2++oCGM8ua9c0sHDsmoiwbcg9hMYBRYBNgWk/DBKkAgCXR2wbkvxhGeLP8A1RP9BQoA4GIAAAAABJRU5ErkJggg=="};
const RUEST_B=[null];for(const k of ['r1','r2','r3']){const t=pixArt(32,32,()=>null),im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);redraw(t,c);};im.src='data:image/png;base64,'+RUEST_D[k];RUEST_B.push(t);}

/* 6) Edo 21.12. 23:18: Bosse am Ende waren zu leicht (bis 14 Herzen, Rüstung teilte den Schaden, drei Feen).
      a) Rüstung zieht 25/40/50 % ab (in hurtPlayer).  b) Boss-Schaden steigt je Dungeon.  c) Schonzeit immer 1,1 s (in hurtPlayer).
      d) Pro Bosskampf belebt nur eine Fee wieder.  e) Unter 30 % Leben wird der Boss wütend und handelt schneller. */
const BOSS_MAL=[1,1,1.5,2,2.5,3,3];
function bossKampf(){const m=S.map;if(!m||S.area!=='dun'||!m.def||!m.def.boss)return null;return S.ents.find(e=>BOSS_T[e.type]&&!e.dead&&e.hp>0&&!e.friendly)||null;}
function bossSchaden(d){if(!bossKampf())return d;return Math.ceil(d*(BOSS_MAL[Math.min(6,dunNo())]||1));}
function bossWut(e){if(!e||!BOSS_T[e.type]||e.dead||e.hp<=0)return false;if(e.type==='malgrim')return (e.phase||0)>=2&&(e.hitsN||0)>=bossHits(e)*0.5;return (e.hitsN||0)>=bossHits(e)*0.7;}
{const _fs=fairySave;fairySave=function(P){const m=S.map;if(bossKampf()){if(m._feeBoss){if(P.fairies>0&&!m._feeSag){m._feeSag=1;}return false;}const r=_fs(P);if(r)m._feeBoss=1;return r;}return _fs(P);};
 const _ue=updateEnt;updateEnt=function(e,dt){if(bossWut(e)){if(!e._wut){e._wut=1;sfx('screech');S.shake=Math.max(S.shake||0,0.3);burst(e.x+(e.hb?e.hb.x+e.hb.w/2:8),e.y+(e.hb?e.hb.y+e.hb.h/2:8),'#ff5a3a',18,'#ffd0a0');S.banner={t0:S.time,name:'Raserei!'};}dt*=1.3;}_ue(e,dt);};
 const _dr=drawR2;drawR2=function(){_dr();const e=bossKampf();if(!e||!e._wut)return;const w=e.hb?e.hb.w:16,h=e.hb?e.hb.h:16,X=e.x+(e.hb?e.hb.x:0)+w/2,Y=e.y+(e.hb?e.hb.y:0)+h/2+HUDH,r=Math.max(w,h)*0.9+3*Math.sin(animT*9);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X,Y,2,X,Y,r);gr.addColorStop(0,'rgba(255,70,40,'+(0.22+0.1*Math.sin(animT*9)).toFixed(2)+')');gr.addColorStop(1,'rgba(255,70,40,0)');g.fillStyle=gr;g.fillRect(X-r,Y-r,r*2,r*2);g.restore();};}

/* 7) Edo 21.12. 23:07: Das Feld vor dem Aschethron (2,2) ist verascht: graue Asche statt Gras, kahle dunkle Bäume, Ascheregen mit Glut.
      Nach Malgrims Fall wird es wieder grün. */
BIO_DEF.asche={name:'Aschefeld',tint:'#c9c2c6',fx:'asche',r:{grass:(h,s,l)=>bGreen(h)?[255,0.04,0.26+l*0.44]:[255,s*0.08,0.24+l*0.5],tree:(h,s,l)=>bGreen(h)?[260,0.05,0.10+l*0.28]:[20,s*0.2,l*0.4],path:(h,s,l)=>[250,0.03,l*0.46],rock:(h,s,l)=>[280,0.04,l*0.62],cliff:(h,s,l)=>[350,0.08,l*0.50],water:(h,s,l)=>[10+l*30,0.5,0.12+l*0.4],bridge:(h,s,l)=>[h,s*0.3,l*0.6]}};
{const _ls=loadScreen;loadScreen=function(){if(OVER['2,2']){if(S.flags['clear:61,0'])delete OVER['2,2'].biome;else OVER['2,2'].biome='asche';}return _ls.apply(this,arguments);};}
