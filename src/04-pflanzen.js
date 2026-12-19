/* ---------------- Pflanzen & Deko (32x32, handgezeichnet) ---------------- */
function leafCluster(x,cx,cy,r,pal){fov(x,cx,cy,r,r*0.86,pal[0],pal[1],pal[2]);px(x,pal[3],Math.round(cx-r*0.45),Math.round(cy-r*0.55),2,1);px(x,pal[3],Math.round(cx-r*0.55),Math.round(cy-r*0.35),1,1);
  px(x,pal[2],Math.round(cx+r*0.1),Math.round(cy+r*0.55),Math.max(2,Math.round(r*0.6)),1);}
const TREEPAL=['#2f8a3a','#4fb04a','#1d5e2a','#8ad86a'];
function treeTile(fruit,seed){return C32(x=>{px(x,'rgba(0,0,0,.26)',5,27,23,4);
  px(x,'#4a2e16',12,22,8,9);px(x,'#6b4423',13,22,5,9);px(x,'#8a5a2b',14,23,2,7);px(x,'#3a2410',16,24,1,5);px(x,'#3a2410',14,27,1,3);
  px(x,'#4a2e16',9,29,4,2);px(x,'#4a2e16',19,29,5,2);px(x,'#6b4423',10,29,2,1);px(x,'#6b4423',20,29,2,1);
  const cl=[[16,5,5.5],[9,9,5.5],[23,9,5.5],[16,10,6.5],[5,15,4.5],[27,15,4.5],[11,15,6.5],[21,15,6.5],[16,17,6],[9,20,4.5],[23,20,4.5],[16,21,4.5]];
  for(const [a,b,r] of cl)leafCluster(x,a,b,r,TREEPAL);
  const rr=rng(seed);for(let k=0;k<14;k++){const a=4+Math.floor(rr()*24),b=3+Math.floor(rr()*19);px(x,rr()<.5?'#6cc85a':'#3a9a44',a,b,1,1);}
  if(fruit){px(x,'#e04050',8,12,2,2);px(x,'#ffa0b0',8,12,1,1);px(x,'#e04050',22,18,2,2);px(x,'#ffa0b0',22,18,1,1);}});}
OBJ.T=treeTile(false,7);OBJ.T2=treeTile(true,9);
function treeTall(fruit,seed){return C32(x=>{
  px(x,'#4a2e16',12,26,8,20);px(x,'#6b4423',13,26,5,20);px(x,'#8a5a2b',14,27,2,18);px(x,'#3a2410',16,30,1,6);px(x,'#3a2410',14,38,1,4);px(x,'#5a3a1c',17,34,1,3);
  px(x,'#4a2e16',8,44,5,3);px(x,'#4a2e16',19,44,6,3);px(x,'#6b4423',9,44,3,1);px(x,'#6b4423',20,44,3,1);
  const cl=[[16,6,6],[9,11,6],[23,11,6],[16,12,7],[5,18,4.5],[27,18,4.5],[10,18,7],[22,18,7],[16,20,6.5],[9,24,5],[23,24,5],[16,26,5]];
  for(const [a,b,r] of cl)leafCluster(x,a,b,r,TREEPAL);
  const rr=rng(seed);for(let k=0;k<18;k++){const a=5+Math.floor(rr()*22),b=3+Math.floor(rr()*26);px(x,rr()<.5?'#6cc85a':'#3a9a44',a,b,1,1);}
  if(fruit)for(const [a,b] of [[8,13],[22,20],[15,9],[12,24]]){px(x,'#e04050',a,b,2,2);px(x,'#ffa0b0',a,b,1,1);}},32,48);}