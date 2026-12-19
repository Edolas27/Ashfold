/* ---------------- Gebiete (Biome): eigene Kacheln, Licht und Wetter pro Gebiet ---------------- */
const BIO_BASE={grass:T.grass,flower:T.flower,path:T.path,water:T.water,cliff:T.cliff,cave:T.cave,bridge:T.bridge,deco:DECO.grass,pedge:{...PEDGE},foam:FOAM.map(f=>({...f})),trees:[TREE_OAK,TREE_APPLE,TREE_PINE],rocks:[...ROCKS],bush:OBJ.b,floor:T.floor,wallFace:T.wallFace,wallTop:T.wallTop,bones:T.bones};
const bGreen=h=>h>62&&h<185;
const BIO_DEF={
 tal:{name:'Tal von Ashfold'},
 thron:{name:'Aschethron',r:{floor:(h,s,l)=>[350,0.1,l*0.62],wall:(h,s,l)=>[355,0.3,l*0.7],water:(h,s,l)=>[10+l*42,1,Math.min(0.9,0.2+l*0.72)]}},
 sternwarte:{name:'Sternwarte',r:{floor:(h,s,l)=>[262,0.22,0.16+l*0.9],wall:(h,s,l)=>[250,0.4,l*0.95]}},
 frostbau:{name:'Frostbau',r:{floor:(h,s,l)=>[206,0.3,0.2+l*0.95],wall:(h,s,l)=>[212,0.35,l*1.25]}},
 schmiede:{name:'Schlackeschmiede',r:{floor:(h,s,l)=>[14,0.28,l*0.85],wall:(h,s,l)=>[8,0.22,l*0.8],water:(h,s,l)=>[10+l*42,1,Math.min(0.9,0.2+l*0.72)]}},
 hoehle:{name:'Glühwurmhöhlen',r:{floor:(h,s,l)=>[275,0.16,l*0.8],wall:(h,s,l)=>[268,0.2,l*0.85]}},
 muehle:{name:'Versunkene Mühle',r:{floor:(h,s,l)=>[188,0.26,l*1.05],wall:(h,s,l)=>[196,0.3,l*1.1],water:(h,s,l)=>[178,s*0.8,l*0.8]}},
 wald:{name:'Flüsterwald',tint:'#bccfe2',fx:'wald',r:{grass:(h,s,l)=>bGreen(h)?[h+38,s*0.8,l*0.66]:[h,s*0.8,l*0.8],tree:(h,s,l)=>bGreen(h)?[h+46,s*0.85,l*0.72]:[h-6,s*0.7,l*0.7],path:(h,s,l)=>[h+18,s*0.55,l*0.58],rock:(h,s,l)=>bGreen(h)?[h+30,s,l*0.8]:[h,s,l*0.78]}},
 moor:{name:'Schlammmoor',tint:'#aebd92',fx:'moor',r:{grass:(h,s,l)=>bGreen(h)?[74+(h-110)*0.2,s*0.5,l*0.74]:[h,s*0.6,l*0.8],tree:(h,s,l)=>bGreen(h)?[70,s*0.28,l*0.62]:[h,s*0.5,l*0.6],water:(h,s,l)=>[172-(l-0.5)*40,0.38,l*0.36+(l>0.7?0.2:0)],path:(h,s,l)=>[h-4,s*0.5,l*0.5],bridge:(h,s,l)=>[h,s*0.6,l*0.75],rock:(h,s,l)=>[h,s,l*0.8]}},
 schlacke:{name:'Schlackeberge',tint:'#ffac8c',fx:'asche',r:{grass:(h,s,l)=>bGreen(h)?[18,0.10,l*0.42]:[14,s*0.6,l*0.5],tree:(h,s,l)=>bGreen(h)?(l>0.5?[22,0.95,0.5+(l-0.5)*0.5]:[12,0.25,l*0.38]):[h,s*0.4,l*0.35],water:(h,s,l)=>[10+l*42,1,Math.min(0.9,0.2+l*0.72)],path:(h,s,l)=>[12,s*0.45,l*0.42],cliff:(h,s,l)=>[8,s*0.7,l*0.52],rock:(h,s,l)=>bGreen(h)?[24,1,0.45+l*0.3]:[0,0.05,l*0.5],bridge:(h,s,l)=>[0,0.06,l*0.7]}},
 frost:{name:'Frostkamm',tint:'#d4e2ff',fx:'schnee',r:{grass:(h,s,l)=>bGreen(h)?[212,0.32,0.70+l*0.42]:[212,s*0.3,0.6+l*0.4],tree:(h,s,l)=>bGreen(h)?(l>0.36?[208,0.35,0.72+l*0.35]:[160,s*0.6,l*0.9]):[h,s*0.7,l*0.8],water:(h,s,l)=>[196,0.42,0.58+l*0.38],path:(h,s,l)=>[215,0.22,0.5+l*0.3],cliff:(h,s,l)=>[212,0.16,0.25+l*0.9],rock:(h,s,l,j)=>bGreen(h)||j<26?[212,0.25,Math.min(0.97,l*1.25+(j<22?0.18:0))]:[215,s,l]}},
 glas:{name:'Gläserne Ebene',tint:'#ffe6f2',fx:'glanz',r:{grass:(h,s,l)=>bGreen(h)?[32+l*20,0.38,0.50+l*0.5]:[30,s*0.5,0.5+l*0.5],tree:(h,s,l)=>bGreen(h)?[175+l*150,0.7,0.25+l*0.75]:[265,0.35,l*1.1],rock:(h,s,l)=>[285-l*110,0.6,0.2+l*0.8],water:(h,s,l)=>[190+l*120,0.45,0.62+l*0.36],path:(h,s,l)=>[285,0.14,0.42+l*0.5],cliff:(h,s,l)=>[280,0.2,0.3+l*0.8]}}};
function bioHsl(r,g2,b){r/=255;g2/=255;b/=255;const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g2-b)/d+(g2<b?6:0):mx===g2?(b-r)/d+2:(r-g2)/d+4;h*=60;}return [h,s,l];}
function bioRgb(h,s,l){h=((h%360)+360)%360/360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;const f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};return [f(h+1/3)*255,f(h)*255,f(h-1/3)*255];}
function bioRc(c,fn,memo){if(!fn||!c||!c.getContext)return c;if(memo.has(c))return memo.get(c);const [n,x]=cnv(c.width,c.height);x.drawImage(c,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;
  for(let k=0;k<a.length;k+=4){if(!a[k+3])continue;const [h,s,l]=bioHsl(a[k],a[k+1],a[k+2]);const o=fn(h,s,l,Math.floor(k/4/c.width));const q=bioRgb(o[0],o[1],o[2]);a[k]=q[0];a[k+1]=q[1];a[k+2]=q[2];}
  x.putImageData(d,0,0);for(const k of Object.keys(c))n[k]=c[k];memo.set(c,n);return n;}
const BIO_SETS={tal:BIO_BASE};
function bioSet(b){if(BIO_SETS[b])return BIO_SETS[b];const d=BIO_DEF[b];if(!d||!d.r)return BIO_BASE;const r=d.r,m=new Map(),B=BIO_BASE;const L=(arr,fn)=>arr.map(c=>bioRc(c,fn,m));const O=(o,fn)=>{const n={};for(const k in o)n[k]=bioRc(o[k],fn,m);return n;};
  return BIO_SETS[b]={grass:L(B.grass,r.grass),flower:L(B.flower,r.grass),deco:L(B.deco,r.grass),path:L(B.path,r.path),pedge:O(B.pedge,r.path),water:L(B.water,r.water),foam:B.foam.map(f=>O(f,r.water)),cliff:bioRc(B.cliff,r.cliff,m),cave:bioRc(B.cave,r.cliff,m),bridge:bioRc(B.bridge,r.bridge,m),trees:L(B.trees,r.tree),rocks:L(B.rocks,r.rock),bush:bioRc(B.bush,r.tree,m),floor:L(B.floor,r.floor),wallFace:L(B.wallFace,r.wall),wallTop:L(B.wallTop,r.wall),bones:bioRc(B.bones,r.floor,m)};}
let CUR_BIO='tal',BTREES=BIO_BASE.trees;
function useBiome(b){b=b||'tal';if(b===CUR_BIO)return;CUR_BIO=b;const s=bioSet(b);T.grass=s.grass;T.flower=s.flower;T.path=s.path;T.water=s.water;T.cliff=s.cliff;T.cave=s.cave;T.bridge=s.bridge;DECO.grass=s.deco;Object.assign(PEDGE,s.pedge);
  FOAM.forEach((f,i)=>Object.assign(f,s.foam[i]));ROCKS.splice(0,ROCKS.length,...s.rocks);OBJ.b=s.bush;BTREES=s.trees;T.floor=s.floor;T.wallFace=s.wallFace;T.wallTop=s.wallTop;T.bones=s.bones;}
function mapBiome(m){return m&&(m.area==='over'||m.area==='dun')?(m.def.biome||'tal'):'tal';}
/* Licht und Wetter über dem Spielfeld */
function biomeFx(m){const d=BIO_DEF[mapBiome(m)];if(!d||!d.tint||m.area!=='over')return;const t=animT,Y0=HUDH;
  g.globalCompositeOperation='multiply';g.fillStyle=d.tint;g.fillRect(0,Y0,PW,PH);g.globalCompositeOperation='lighter';
  const q=v=>Math.round(v*2)/2,hx=(i,k)=>hash2(i,k,77),wrap=(v,n)=>((v%n)+n)%n;
  const fog=(col,n)=>{for(let i=0;i<n;i++){const x=wrap(hx(i,1)*PW+t*(3+hx(i,2)*4),PW+120)-60,y=Y0+hx(i,3)*PH,w=50+hx(i,4)*50;const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(0,y*0.62);g.scale(1,0.38);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore();}};
  if(d.fx==='wald'){fog('rgba(110,190,180,.10)',6);for(let i=0;i<20;i++){const x=q(hx(i,5)*PW+Math.sin(t*0.6+i*1.7)*7),y=q(Y0+hx(i,6)*PH+Math.cos(t*0.5+i)*5),a=0.35+0.65*Math.abs(Math.sin(t*1.4+i*2.1));g.fillStyle=`rgba(190,255,110,${0.16*a})`;g.fillRect(x-1.5,y-1.5,3.5,3.5);g.fillStyle=`rgba(236,255,170,${a})`;g.fillRect(x,y,0.5,0.5);}}
  else if(d.fx==='moor'){fog('rgba(190,210,170,.13)',8);for(let i=0;i<4;i++){const x=hx(i,7)*PW+Math.sin(t*0.4+i*2)*18,y=Y0+hx(i,8)*PH+Math.cos(t*0.3+i)*12,f=0.7+0.3*Math.sin(t*5+i);const gr=g.createRadialGradient(x,y,0,x,y,16);gr.addColorStop(0,`rgba(120,240,220,${0.5*f})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-16,y-16,32,32);g.fillStyle='#ffffff';g.fillRect(q(x)-0.5,q(y)-0.5,1.5,1.5);}}
  else if(d.fx==='asche'){for(let i=0;i<46;i++){const em=i%4===0;const x=q(wrap(hx(i,9)*PW+Math.sin(t+i)*6+t*(em?0:5),PW)),y=q(Y0+wrap(hx(i,10)*PH+(em?-1:1)*t*(8+hx(i,11)*10),PH));g.fillStyle=em?'rgba(255,170,60,.9)':'rgba(190,180,180,.55)';g.fillRect(x,y,em?0.5:1,em?0.5:1);}}
  else if(d.fx==='schnee'){for(let i=0;i<70;i++){const x=q(wrap(hx(i,12)*PW+Math.sin(t*0.9+i)*8-t*6,PW)),y=q(Y0+wrap(hx(i,13)*PH+t*(16+hx(i,14)*18),PH));g.fillStyle='rgba(255,255,255,.85)';const s=i%5===0?1:0.5;g.fillRect(x,y,s,s);}}
  else if(d.fx==='glanz'){for(let i=0;i<26;i++){const a=Math.max(0,Math.sin(t*1.8+i*2.4));if(a<0.3)continue;const x=q(hx(i,15)*PW),y=q(Y0+hx(i,16)*PH);g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(x,y,0.5,0.5);g.fillStyle=`rgba(255,255,255,${a*0.6})`;g.fillRect(x-1,y,2.5,0.5);g.fillRect(x,y-1,0.5,2.5);}}
  g.globalCompositeOperation='source-over';}
function drawAreaBanner(){const b=S.banner;if(!b)return;const k=S.time-b.t0;if(k>3.2||k<0){S.banner=null;return;}const a=Math.min(1,k*2.5)*Math.min(1,(3.2-k)*1.6);
  g.fillStyle=`rgba(10,6,14,${0.55*a})`;g.fillRect(0,HUDH+34,PW,24);g.fillStyle=`rgba(255,205,117,${0.7*a})`;g.fillRect(0,HUDH+34,PW,0.5);g.fillRect(0,HUDH+57.5,PW,0.5);
  text(b.name,128,HUDH+40,{size:12,align:'center',c:`rgba(255,236,190,${a})`});}
