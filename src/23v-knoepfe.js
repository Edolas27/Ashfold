/* ---------------- Edo 21.12. 10:28: Joystick und alle Touch-Knöpfe im Stil der Spielgrafik ----------------
   Statt halbtransparenter Kreise: Pixelgrafik aus der Palette des Spiels. Steuerkreuz = gemeisselte Steinscheibe mit goldenen Richtungspfeilen,
   Knauf = Eisenknopf mit Glutstein, A/B = rote und blaue Edelsteine in Eisenfassung, kleine Knöpfe = Steinknöpfe. Symbole sind gezeichnet, nicht getippt. */
(function(){if(typeof document==='undefined')return;const H3=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 function bild(n,fn){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=fn(i,j,i-(n-1)/2,j-(n-1)/2);if(!p)continue;const o=(j*n+i)*4,q=typeof p==='string'?H3(p):p;d.data[o]=q[0];d.data[o+1]=q[1];d.data[o+2]=q[2];d.data[o+3]=q[3]==null?255:q[3];}x.putImageData(d,0,0);return c.toDataURL();}
 const ST=['#16121a','#2a2630','#443e4a','#5a5462','#746e7e','#928c9c'],GO=['#6a4414','#b8862e','#ffd070','#fff4c8'];
 /* Fassung: dunkler Rand, Eisenring mit Nieten; innen fn */
 function fassung(n,ring,innen){const R=(n-1)/2;return bild(n,(i,j,x,y)=>{const r=Math.hypot(x,y);if(r>R+0.2)return null;if(r>R-1)return ST[0];if(r>R-ring){const a=Math.atan2(y,x),niet=Math.abs(((a/(Math.PI/4)+8.5)%1)-0.5)<0.07&&r<R-1.6&&r>R-ring+0.8;return niet?ST[5]:(x+y<-R*0.25?ST[4]:x+y>R*0.5?ST[2]:ST[3]);}if(r>R-ring-1)return ST[0];return innen(i,j,x,y,r,R-ring-1);});}
 function stein(n,f){return fassung(n,4,(i,j,x,y,r,Ri)=>{const u=(x+y)/Ri;if(Math.hypot(x+Ri*0.34,y+Ri*0.38)<Ri*0.2)return f[3];if(r>Ri-1.6)return u<0?f[1]:f[0];return u<-0.55?f[2]:u>0.55?f[0]:((i+j)%2===0&&u>0.25)?f[0]:f[1];});}
 /* Zeichen als kleine Bitmuster */
 const Z={A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],B:['####.','#...#','#...#','####.','#...#','#...#','####.'],
  P:['##.##','##.##','##.##','##.##','##.##','##.##','##.##'],
  W:['...#...','...##..','######.','...##..','...#...','.......','..#....','.##....','.######','.##....','..#....'].map(s=>s),
  F:['###.###','#.....#','#.....#','.......','#.....#','#.....#','###.###']};
 function mitZeichen(url,n,z,gr,col){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.drawImage(im,0,0);const m=Z[z],w=m[0].length*gr,h=m.length*gr,x0=Math.round((n-w)/2),y0=Math.round((n-h)/2);
   for(const [dx,dy,cc] of [[1,1,'#16121a'],[-1,0,'#16121a'],[0,-1,'#16121a'],[1,0,'#16121a'],[0,1,'#16121a'],[0,0,col]]){x.fillStyle=cc;m.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='#')x.fillRect(x0+i*gr+dx,y0+j*gr+dy,gr,gr);});}res(c.toDataURL());};im.src=url;});}
 function setze(el,url){if(!el)return;const s=el.style;s.backgroundImage='url('+url+')';s.backgroundSize='100% 100%';s.backgroundColor='transparent';s.backgroundRepeat='no-repeat';s.imageRendering='pixelated';s.border='none';s.borderRadius='0';s.color='transparent';s.fontSize='0';s.boxShadow='none';}
 const $=id=>document.getElementById(id);
 function los(){
  // Steuerkreuz: Steinscheibe, Rille, vier goldene Pfeile, Mittelmulde
  setze($('stick'),bild(70,(i,j,x,y)=>{const r=Math.hypot(x,y),R=34.5;if(r>R+0.2)return null;if(r>R-1)return ST[0];if(r>R-4)return x+y<-8?ST[4]:x+y>14?ST[1]:ST[3];if(r>R-5)return ST[0];
    const ax=Math.abs(x),ay=Math.abs(y);for(const [px,py] of [[0,-23],[0,23],[-23,0],[23,0]]){const u=px===0?ax:ay,v=px===0?(py<0?y-py:py-y):(px<0?x-px:px-x);if(v>=-3&&v<=3&&u<=(v+3)*0.9){return v<=-2||u>(v+3)*0.9-1?GO[0]:(x+y<px+py?GO[3]:GO[2]);}}
    if(r<13)return r>12?ST[0]:r>10.5?ST[1]:[26,22,32];if(Math.abs(r-22)<0.6&&false)return ST[1];
    return ((i*5+j*3)%13===0)?[38,34,44,235]:((i*3+j*7)%17===0)?[52,46,58,235]:[44,40,50,235];}));
  setze($('knob'),fassung(25,3,(i,j,x,y,r,Ri)=>{if(Math.hypot(x+2,y+2.4)<1.6)return '#fff4c8';if(r>Ri-1.2)return x+y<0?'#ef7d57':'#8a2a1a';return x+y<-3?'#ffcd75':x+y>4?'#b13e2a':'#ef7d57';}));
  const A=stein(37,['#6a1414','#c8453a','#ff8a70','#ffe0d0']),B=stein(37,['#14246a','#3b5dc9','#73a8f8','#e0f0ff']),K=fassung(23,3,(i,j,x,y,r,Ri)=>r>Ri-1.2?(x+y<0?ST[4]:ST[2]):(x+y<-4?ST[4]:ST[3])),C=fassung(24,3,(i,j,x,y,r,Ri)=>r>Ri-1.2?(x+y<0?ST[4]:ST[2]):(x+y<-4?ST[4]:ST[3]));
  mitZeichen(A,37,'A',2,'#fff4e0').then(u=>setze($('btnA'),u));mitZeichen(B,37,'B',2,'#fff4e0').then(u=>setze($('btnB'),u));
  mitZeichen(K,23,'P',1,'#fff4e0').then(u=>setze($('btnP'),u));mitZeichen(K,23,'F',1,'#ffd070').then(u=>setze($('fs'),u));mitZeichen(C,24,'W',1,'#ffd070').then(u=>setze($('btnC'),u));
  const st=document.createElement('style');st.textContent='.touch .btn:active,.touch #fs:active{filter:brightness(1.35)}.touch #stick,.touch .btn,.touch #fs{opacity:.94}';document.head.appendChild(st);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',los);else los();})();
/* ---------------- Edo 21.12. 10:33: In Szenen verschwinden die Touch-Knöpfe ----------------
   Während einer Szene (Balken oben/unten) und im Abspann werden Steuerkreuz und alle Knöpfe ausgeblendet, damit sie nicht über Text und Bild liegen.
   Weiter und Überspringen geht dann durch Tippen irgendwo aufs Bild. Kurze Szenen ohne Balken (z. B. Eintritt) lassen die Knöpfe stehen. */
(function(){if(typeof document==='undefined')return;const st=document.createElement('style');st.textContent='.touch #stick,.touch .btn,.touch #fs{transition:opacity .25s}.touch.szene #stick,.touch.szene .btn,.touch.szene #fs{opacity:0!important;pointer-events:none!important}';document.head.appendChild(st);
 let an=false;setInterval(()=>{let soll=false;try{const c=(typeof S!=='undefined'&&S)?S.cut:null;soll=isTouch&&((G.mode==='play'&&!!c&&!c.noBars)||G.mode==='credits'||G.mode==='title'); /* 22.12. 17:33: im Schlussbild bleiben A und B sichtbar, dort steht «A: Neues Spiel+ · B: Titel» */}catch(e){}
  if(soll!==an){an=soll;document.body.classList.toggle('szene',soll);if(soll){try{touch.x=0;touch.y=0;const k=document.getElementById('knob');if(k)k.style.transform='';}catch(e){}}}},100);})();
