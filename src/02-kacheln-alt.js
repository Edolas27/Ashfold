/* ---------------- Kacheln (32x32) ---------------- */
function grassBase(x,seed){const r=rng(seed);px(x,'#58a63e',0,0,32,32);
  for(let k=0;k<90;k++)px(x,r()<.5?'#4e9836':'#63b247',Math.floor(r()*32),Math.floor(r()*32));
  for(let k=0;k<16;k++){const a=1+Math.floor(r()*30),b=4+Math.floor(r()*27),hh=2+Math.floor(r()*3);px(x,'#3e832f',a,b-hh,1,hh);if(r()<.6)px(x,'#3e832f',a-1,b-hh+1,1,hh-1);px(x,'#82cc5e',a,b-hh,1,1);}
  for(let k=0;k<6;k++)px(x,'#94d870',Math.floor(r()*32),Math.floor(r()*32));}
const T={};
T.grass=[0,1,2,3].map(i=>tile(x=>grassBase(x,i*977+13)));
T.flower=[0,1].map(i=>tile(x=>{grassBase(x,i*311+7);const r=rng(i*57+3);const cols=[['#f4f4f4','#c8ccd8'],['#ffcd75','#e0a040'],['#ef7d57','#c8453a'],['#c99af0','#8f4ec7']];
  for(let k=0;k<4;k++){const a=4+Math.floor(r()*24),b=4+Math.floor(r()*22),c=cols[Math.floor(r()*4)];px(x,'#3e832f',a,b+2,1,3);px(x,'#3e832f',a+1,b+3,1,1);
    px(x,c[0],a-1,b,1,1);px(x,c[0],a+1,b,1,1);px(x,c[0],a,b-1,1,1);px(x,c[1],a,b+1,1,1);px(x,c[1],a-1,b+1,1,1);px(x,c[1],a+1,b+1,1,1);px(x,'#fff3c4',a,b,1,1);}}));
T.path=[0,1,2].map(i=>tile(x=>{const r=rng(i*733+5);px(x,'#d4ae74',0,0,32,32);
  for(let k=0;k<80;k++)px(x,r()<.5?'#c49c62':'#e2c28c',Math.floor(r()*32),Math.floor(r()*32));
  for(let k=0;k<6;k++){const a=Math.floor(r()*29),b=Math.floor(r()*29);const c=r()<.5?'#a8a29a':'#b08a5a';px(x,'#8a6a42',a,b+1,3,1);px(x,c,a,b,3,1);px(x,'#f4e4c0',a,b,1,1);}}));
T.water=[0,1,2,3].map(f=>tile(x=>{for(let j=0;j<32;j++)px(x,j<12?'#3c7ecf':j<24?'#3776c4':'#3270bc',0,j,32,1);
  const r=rng(77);for(let k=0;k<8;k++){const yy=Math.floor(r()*29)+2,xx=(Math.floor(r()*32)+f*3)%32,w=3+Math.floor(r()*6);px(x,'#7ab6f2',xx,yy,w,1);px(x,'#a8d4ff',xx+1,yy-1,Math.max(1,w-3),1);px(x,'#2c5ea6',(xx+3)%32,yy+2,w,1);}
  px(x,'#ffffff',(7+f*7)%32,(9+f*5)%32,1,1);px(x,'#e8f6ff',(21+f*5)%32,(19+f*9)%32,1,1);}));
T.bridge=tile(x=>{px(x,'#a8743f',0,0,32,32);for(let j=0;j<32;j+=8){px(x,'#4a2e16',0,j,32,1);px(x,'#c89a62',0,j+1,32,1);px(x,'#8a5a2b',0,j+6,32,1);px(x,'#6b4423',0,j+7,32,1);
  const r=rng(j+3);for(let k=0;k<5;k++)px(x,'#94622f',Math.floor(r()*28),j+2+Math.floor(r()*4),3+Math.floor(r()*4),1);px(x,'#2a1a0c',6,j+4,1,1);px(x,'#2a1a0c',25,j+4,1,1);px(x,'#e0b884',6,j+3,1,1);px(x,'#e0b884',25,j+3,1,1);}
  px(x,'#2a1a0c',0,0,3,32);px(x,'#2a1a0c',29,0,3,32);px(x,'#6b4423',1,0,1,32);px(x,'#6b4423',30,0,1,32);});
function cliff(x,seed){const r=rng(seed);px(x,'#7f6145',0,0,32,32);
  for(let row=0;row<4;row++){const y0=row*8;let xx=-(row%2)*6;while(xx<32){const w=8+Math.floor(r()*8);
    px(x,'#8f6f50',xx+1,y0+1,w-2,6);px(x,'#a8865e',xx+1,y0+1,w-2,1);px(x,'#c0a07a',xx+1,y0+1,2,1);px(x,'#6a4e34',xx+1,y0+6,w-2,1);px(x,'#5a4028',xx+w-1,y0,1,8);px(x,'#4a3624',xx,y0+7,w,1);
    for(let k=0;k<2;k++)px(x,r()<.5?'#9a7a58':'#7a5c40',xx+2+Math.floor(r()*(w-4)),y0+2+Math.floor(r()*4));
    if(r()<.4)px(x,'#4a3624',xx+3+Math.floor(r()*(w-5)),y0+2,1,3);xx+=w;}}
  px(x,'#3a2a1c',0,30,32,2);}
T.cliff=tile(x=>cliff(x,1));
T.cave=tile(x=>{cliff(x,2);ell(x,8,12,7,8.5,'#8b93a3','#c2c8d4','#5b6273','#2e3340');ell(x,8,13.5,4.8,6.6,'#0b0a12','#0b0a12','#0b0a12','#0b0a12');px(x,'#0b0a12',7,26,18,6);
  for(let k=0;k<5;k++)px(x,'#2a2436',10+k*3,22+(k%2),1,1);px(x,'#e4e8ee',8,6,4,1);});
function floorBase(x,seed){const r=rng(seed);px(x,'#3a2e27',0,0,32,32);
  for(let k=0;k<120;k++)px(x,r()<.5?'#33281f':'#44372e',Math.floor(r()*32),Math.floor(r()*32));
  for(let k=0;k<5;k++){const a=Math.floor(r()*29),b=Math.floor(r()*29),w=2+Math.floor(r()*3);px(x,'#221a14',a,b+2,w,1);px(x,'#5a4a3e',a,b,w,2);px(x,'#7e6a58',a,b,1,1);}
  if(r()<.6){let a=2+Math.floor(r()*18),b=2+Math.floor(r()*18);for(let k=0;k<10;k++){px(x,'#201813',a,b);a+=r()<.65?1:0;b+=r()<.55?1:0;if(r()<.2)px(x,'#201813',a+1,b-1);}}}
T.floor=[0,1,2,3,4].map(i=>tile(x=>floorBase(x,i*5+1)));
T.bones=tile(x=>{floorBase(x,13);px(x,'#8a8070',8,22,15,1);px(x,'#e4dccc',8,20,15,2);px(x,'#ffffff',9,20,5,1);
  for(const [a,b] of [[6,18],[6,22],[22,18],[22,22]]){px(x,'#e4dccc',a,b,3,3);px(x,'#8a8070',a,b+2,3,1);}
  px(x,'#e4dccc',13,6,7,6);px(x,'#e4dccc',14,12,5,2);px(x,'#ffffff',13,6,3,1);px(x,'#2a201a',14,8,2,2);px(x,'#2a201a',17,8,2,2);px(x,'#8a8070',14,13,1,1);px(x,'#8a8070',16,13,1,1);});
T.wallFace=[0,1].map(v=>tile(x=>{const r=rng(v*17+5);px(x,'#2a1f18',0,0,32,32);
  for(let row=0;row<4;row++){const y0=row*8;let xx=((row+v)%2)?-5:0;while(xx<32){const w=9+Math.floor(r()*6);const base=r()<.5?'#5a4636':'#524032';
    px(x,base,xx+1,y0+1,w-2,6);px(x,'#7a604a',xx+1,y0+1,w-2,1);px(x,'#937658',xx+1,y0+1,2,1);px(x,'#3e2f24',xx+1,y0+6,w-2,1);px(x,'#3e2f24',xx+w-2,y0+2,1,4);
    for(let k=0;k<3;k++)px(x,r()<.5?'#665040':'#46362a',xx+2+Math.floor(r()*Math.max(1,w-4)),y0+2+Math.floor(r()*4));
    if(r()<.25)px(x,'#2a1f18',xx+2+Math.floor(r()*Math.max(1,w-5)),y0+1,2,1);xx+=w;}}
  px(x,'rgba(0,0,0,.5)',0,28,32,4);px(x,'rgba(0,0,0,.28)',0,25,32,3);px(x,'#9a7e64',0,0,32,1);}));
T.wallTop=[0,1].map(v=>tile(x=>{const r=rng(v*29+7);px(x,'#1d1511',0,0,32,32);
  for(let k=0;k<26;k++){const a=Math.floor(r()*30),b=Math.floor(r()*30),s=1+Math.floor(r()*3);px(x,'#2a1f19',a,b,s+1,s);px(x,'#38291f',a,b,s,1);}
  for(let k=0;k<20;k++)px(x,'#120c09',Math.floor(r()*32),Math.floor(r()*32));}));
T.doorway=tile(x=>{px(x,'#120d0a',0,0,32,32);px(x,'#1a130f',3,3,26,26);px(x,'#211913',7,7,18,18);});
T.locked=tile(x=>{px(x,'#2a1f18',0,0,32,32);px(x,'#1a1c2c',1,1,30,30);px(x,'#8a5a2b',2,2,28,28);
  for(let i=2;i<30;i+=7){px(x,'#6b4423',i,2,1,28);px(x,'#a06a36',i+1,2,1,28);}
  for(const y0 of [6,23]){px(x,'#5b6273',2,y0,28,3);px(x,'#9aa3b5',2,y0,28,1);for(const a of [4,27])px(x,'#e4e8ee',a,y0+1,1,1);}
  px(x,'#1a1c2c',10,11,12,11);px(x,'#ffcd75',11,12,10,9);px(x,'#d9a23a',11,20,10,1);px(x,'#fff3c4',11,12,10,1);px(x,'#1a1c2c',15,14,2,3);px(x,'#1a1c2c',14,16,4,3);});
T.shutter=tile(x=>{px(x,'#120d0a',0,0,32,32);for(let i=1;i<32;i+=6){px(x,'#3a3f4e',i,0,4,32);px(x,'#9aa3b5',i+1,0,2,32);px(x,'#e4e8ee',i+1,0,1,32);}
  for(const y0 of [7,22]){px(x,'#2e3340',0,y0,32,4);px(x,'#8b93a3',0,y0,32,1);for(let i=3;i<32;i+=6)px(x,'#e4e8ee',i,y0+2,1,1);}});
T.bossdoor=tile(x=>{px(x,'#2a1f18',0,0,32,32);px(x,'#1a1c2c',1,1,30,30);px(x,'#7a2230',2,2,28,28);px(x,'#9a2a36',3,3,26,26);
  for(let i=5;i<29;i+=5)px(x,'#7a2230',i,3,1,26);px(x,'#ffcd75',2,2,28,2);px(x,'#ffcd75',2,28,28,2);px(x,'#d9a23a',2,4,2,24);px(x,'#d9a23a',28,4,2,24);
  ell(x,8,8,4.6,4.6,'#ffcd75','#fff3c4','#d9a23a','#1a1c2c');px(x,'#1a1c2c',12,12,8,4);px(x,'#1a1c2c',14,16,4,5);px(x,'#ff4040',12,12,2,2);px(x,'#ff4040',18,12,2,2);});
T.stairs=tile(x=>{px(x,'#07060a',0,0,32,32);const cols=['#7a6655','#5e4c3e','#47392e','#33281f','#241b15'];
  for(let k=0;k<5;k++){const y0=2+k*6,ins=2+k*2;px(x,cols[k],ins,y0,32-ins*2,5);px(x,'#a08a74',ins,y0,32-ins*2,1);px(x,'#120c09',ins,y0+5,32-ins*2,1);}});
T.eyeOpen=tile(x=>{ell(x,8,8,6.5,4.3,'#f4f4f4','#ffffff','#c2c8d4','#1a1c2c');ell(x,8,8,2.8,2.8,'#c8453a','#ff6060','#7a2230','#1a1c2c');
  ell(x,8,8,1.1,1.5,'#1a1c2c','#1a1c2c','#1a1c2c','#1a1c2c');px(x,'#ffffff',12,12,2,2);
  px(x,'#ffcd75',5,3,22,2);px(x,'#ffcd75',5,27,22,2);px(x,'#d9a23a',5,5,22,1);px(x,'#d9a23a',5,26,22,1);});
T.eyeShut=tile(x=>{px(x,'#1a1c2c',4,16,24,2);px(x,'#94b0c2',6,14,20,2);px(x,'#566c86',6,13,20,1);for(let i=7;i<26;i+=4)px(x,'#1a1c2c',i,18,1,3);px(x,'#d9a23a',5,3,22,2);px(x,'#d9a23a',5,27,22,2);});
// Objekte
const OBJ={};
OBJ.T=tile(x=>{px(x,'rgba(0,0,0,.26)',5,26,23,5);px(x,'rgba(0,0,0,.16)',3,25,27,3);
  px(x,'#3a2410',11,21,10,11);px(x,'#6b4423',13,21,6,11);px(x,'#8a5a2b',14,22,2,9);px(x,'#4a2e16',17,24,1,4);px(x,'#3a2410',9,30,14,2);
  ell(x,8,7.2,7.8,7.1,'#2f8a3a','#4caf4a','#1f6a2c','#173d22');
  const r=rng(42);for(let k=0;k<16;k++){const a=6+Math.floor(r()*20),b=4+Math.floor(r()*20);if(!inE(a,b,16,14.4,12,11))continue;px(x,'#226430',a,b+2,4,1);px(x,'#3a9a44',a,b,3,2);px(x,'#5cbf52',a,b,2,1);}
  for(let k=0;k<7;k++){const a=7+Math.floor(r()*12),b=4+Math.floor(r()*8);if(inE(a,b,16,14.4,12,11))px(x,'#8ad86a',a,b,1,1);}});
OBJ.b=tile(x=>{px(x,'rgba(0,0,0,.24)',5,26,22,4);ell(x,8,9.2,6.8,6.2,'#4fae3c','#7ad45a','#3a8a2e','#1f4d1e');
  const r=rng(9);for(let k=0;k<14;k++){const a=6+Math.floor(r()*20),b=8+Math.floor(r()*18);if(inE(a,b,16,18.4,11,10)){px(x,'#3a8a2e',a,b+1,3,1);px(x,'#66c44a',a,b,2,1);}}
  px(x,'#b8f080',10,8,3,1);px(x,'#b8f080',9,9,1,2);px(x,'#d83a4a',12,15,2,2);px(x,'#d83a4a',20,20,2,2);px(x,'#ff90a0',12,15,1,1);px(x,'#ff90a0',20,20,1,1);});
OBJ.R=tile(x=>{px(x,'rgba(0,0,0,.24)',5,27,22,4);ell(x,8,9.4,7,6.2,'#8b93a3','#c2c8d4','#5b6273','#2e3340');
  px(x,'#4a5060',14,12,1,6);px(x,'#4a5060',15,17,3,1);px(x,'#4a5060',18,18,1,3);px(x,'#4a5060',10,23,8,1);px(x,'#eef0f4',9,9,4,1);px(x,'#eef0f4',8,10,1,2);
  px(x,'#4f8f34',7,24,6,2);px(x,'#78c04e',8,24,3,1);px(x,'#4f8f34',21,25,3,1);});
OBJ.N=tile(x=>{px(x,'rgba(0,0,0,.25)',8,29,16,3);px(x,'#3a2410',14,18,4,14);px(x,'#6b4423',15,18,2,14);
  px(x,'#1a1c2c',2,4,28,18);px(x,'#a8743f',3,5,26,16);px(x,'#c4925a',3,5,26,2);px(x,'#8a5a2b',3,19,26,2);for(const yy of [9,12,15])px(x,'#5a3a1c',7,yy,yy===15?12:18,1);px(x,'#3a2410',4,6,1,1);px(x,'#3a2410',27,6,1,1);});
OBJ.X=tile(x=>{px(x,'rgba(0,0,0,.3)',3,27,27,5);px(x,'#2e3340',4,2,24,28);px(x,'#8b93a3',5,3,22,26);px(x,'#c2c8d4',5,3,22,2);px(x,'#a4acbb',5,5,2,22);px(x,'#5b6273',5,27,22,2);px(x,'#6e7686',25,5,2,22);
  px(x,'#5b6273',9,9,14,9);px(x,'#3a3f4e',10,10,12,7);px(x,'#ff4040',12,12,2,2);px(x,'#ff4040',18,12,2,2);px(x,'#ffa0a0',12,12,1,1);px(x,'#ffa0a0',18,12,1,1);px(x,'#2e3340',14,20,4,4);
  for(let i=6;i<26;i+=4)px(x,'#6e7686',i,23,2,1);});
OBJ.P=tile(x=>{px(x,'rgba(0,0,0,.3)',6,27,21,4);ell(x,8,10,6.2,5.6,'#b0623a','#d98a55','#7a3e22','#3a1e12');px(x,'#3a1e12',10,5,12,4);px(x,'#7a3e22',11,5,10,2);px(x,'#d98a55',11,5,10,1);
  px(x,'#e6c992',8,17,16,2);px(x,'#7a3e22',8,19,16,1);for(let i=9;i<24;i+=4)px(x,'#c8453a',i,17,2,2);px(x,'#f0b080',9,11,3,2);});
OBJ.t=tile(x=>{px(x,'rgba(0,0,0,.3)',6,27,21,4);px(x,'#1a1c2c',6,16,20,14);px(x,'#6e6790',7,17,18,4);px(x,'#9a93b8',7,17,18,1);px(x,'#463e60',9,21,14,7);px(x,'#2c2640',11,28,10,2);px(x,'#ff9a40',8,16,16,1);
  for(let i=9;i<23;i+=3)px(x,'#2c2640',i,23,1,3);});
OBJ.Q=tile(x=>{for(const i of [2,10,18,26]){px(x,'#3a3f4e',i,0,4,32);px(x,'#8b93a3',i+1,0,2,32);px(x,'#e4e8ee',i+1,0,1,32);}
  for(const y0 of [6,24]){px(x,'#3a3f4e',0,y0,32,3);px(x,'#9aa3b5',0,y0,32,1);}for(const i of [3,11,19,27])px(x,'#e4e8ee',i,0,2,2);});
OBJ.C=mk(['','','','..kkkkkkkkkkkk..','.kmmmmmmmmmmmmk.','.kmmmmmmmmmmmmk.','.kMMMMMyyMMMMMk.','.kkkkkkykkkkkkk.','.kmmmmkyykmmmmk.','.kmmmmmkkmmmmmk.','.kmmmmmmmmmmmmk.','.kMmmmmmmmmmmMk.','.kMMMMMMMMMMMMk.','..kkkkkkkkkkkk..']);
OBJ.c=mk(['','','','..kkkkkkkkkkkk..','.kMMMMMMMMMMMMk.','.kmmmmmmmmmmmmk.','.kkkkkkkkkkkkkk.','.kVVVVVVVVVVVVk.','.kmmmmmmmmmmmmk.','.kmmmmmmmmmmmmk.','.kmmmmmmmmmmmmk.','.kMmmmmmmmmmmMk.','.kMMMMMMMMMMMMk.','..kkkkkkkkkkkk..']);
const SOLID=new Set(['T','b','R','M','N','C','c','X','P','t','E','F','Q','#','L','Z','B','W','h','g','K','J','S','H','U','p']);
const SHOTBLOCK=new Set([...SOLID].filter(c=>c!=='W'));
