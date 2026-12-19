/* ---------------- Kollision ---------------- */
function tileAt(px,py){const tx=Math.floor(px/16),ty=Math.floor(py/16);if(tx<0||tx>15||ty<0||ty>11)return null;return {tx,ty,ch:S.map.t[ty][tx]};}
function solidFor(px,py,isP,fly){const tx=Math.floor(px/16),ty=Math.floor(py/16);
  if(tx<0||tx>15||ty<0||ty>11)return !isP;
  if(!isP&&(tx===0||tx===15||ty===0||ty===11))return true;
  if(fly)return false;return SOLID.has(S.map.t[ty][tx]);}
function boxHit(x,y,w,h,isP,fly){const xs=[x,x+w/2,x+w-0.01],ys=[y,y+h/2,y+h-0.01];
  for(const a of xs)for(const b of ys)if(solidFor(a,b,isP,fly))return true;
  if(isP)for(const e of S.ents)if(e.friendly&&x<e.x+e.hb.x+e.hb.w&&x+w>e.x+e.hb.x&&y<e.y+e.hb.y+e.hb.h&&y+h>e.y+e.hb.y)return true;
  return false;}
function moveBox(e,hb,dx,dy,isP){let blocked=false;const fly=!!e.fly;
  if(dx){const nx=e.x+dx;if(!boxHit(nx+hb.x,e.y+hb.y,hb.w,hb.h,isP,fly))e.x=nx;else{blocked=true;
    if(isP&&!dy){outer:for(let k=1;k<=6;k++)for(const s of [-1,1])if(!boxHit(nx+hb.x,e.y+hb.y+s*k,hb.w,hb.h,isP,fly)&&!boxHit(e.x+hb.x,e.y+hb.y+s*Math.min(k,1),hb.w,hb.h,isP,fly)){e.y+=s*Math.min(k,Math.abs(dx));break outer;}}}}
  if(dy){const ny=e.y+dy;if(!boxHit(e.x+hb.x,ny+hb.y,hb.w,hb.h,isP,fly))e.y=ny;else{blocked=true;
    if(isP&&!dx){outer2:for(let k=1;k<=6;k++)for(const s of [-1,1])if(!boxHit(e.x+hb.x+s*k,ny+hb.y,hb.w,hb.h,isP,fly)&&!boxHit(e.x+hb.x+s*Math.min(k,1),e.y+hb.y,hb.w,hb.h,isP,fly)){e.x+=s*Math.min(k,Math.abs(dy));break outer2;}}}}
  return blocked;}
const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const pBox=()=>({x:S.p.x+PHB.x,y:S.p.y+PHB.y,w:PHB.w,h:PHB.h});
const eBox=(e,pad=0)=>({x:e.x+e.hb.x-pad,y:e.y+e.hb.y-pad,w:e.hb.w+2*pad,h:e.hb.h+2*pad});
