/* ---------------- Gegenstände v2 ---------------- */
const P_GREEN=['#0c3a1c','#145a2a','#1e7a38','#2e9c48','#4cc062','#8ae890','#d4ffd8'].map(hx3);
const P_RED=['#3a0810','#6a1020','#9a1a30','#c82c40','#ec5060','#ff98a0','#ffe0e4'].map(hx3);
const P_BLUE=['#0a1640','#142a6a','#1e4294','#2e5ebe','#4a82e0','#86b6f4','#d8ecff'].map(hx3);
const P_STEEL=['#1c2028','#323844','#4e5666','#727c8e','#9aa4b6','#c6cedc','#f0f4fa'].map(hx3);
const P_LEATHER=['#2a160c','#422414','#5c341c','#784626','#945a32','#b07444'].map(hx3);
const P_GLASS=['#3a5060','#5a7a8c','#86a8b8','#b8d4e0','#e8f6fc'].map(hx3);
function rot90(c,k){const [n,x]=cnv(k%2?c.height:c.width,k%2?c.width:c.height);x.translate(n.width/2,n.height/2);x.rotate(k*Math.PI/2);x.drawImage(c,-c.width/2,-c.height/2);n._hd=c._hd;return n;}
const sph=(dx,dy)=>{const e=dx*dx+dy*dy;if(e>=1)return null;const z=Math.sqrt(1-e);return -0.5*dx-0.6*dy+0.62*z;};
function gem(w,h,pal){return pixArt(w,h,(i,j)=>{const cx=w/2,x=i+0.5-cx,y=j+0.5;const top=3.5,bot=h-3.5,hw=w/2-1.2;
    let lim;if(y<top)lim=hw*(y/top);else if(y>bot)lim=hw*((h-y)/(h-bot));else lim=hw;if(Math.abs(x)>lim||y<0.5||y>h-0.5)return null;
    let v;if(Math.abs(x)<hw*0.38&&y>top-0.5&&y<bot+0.5)v=0.68;else if(y<top)v=x<0?0.95:0.75;else if(y>bot)v=x<0?0.35:0.15;else v=x<0?0.55:0.3;
    if(Math.abs(x)<1&&y>2&&y<5)v=1;return pick(pal,v,i,j,0.2);});}
function keyV2(w,h,big){return pixArt(w,h,(i,j)=>{const cx=w/2,x=i+0.5-cx,y=j+0.5;const R=big?7.5:5,r0=big?3.2:2.2,cy=R+1;
    const d=Math.hypot(x,y-cy);if(d<R&&d>r0){if(big&&d<r0+1.6&&false)return null;const v=0.55-(x/R)*0.25-((y-cy)/R)*0.3+(d>R-1?-0.1:0);return pick(P_GOLD,v,i,j,0.3);}
    if(big&&d<=r0){return pick(P_RED,0.6-(x+y-cy)*0.1+(d<1?0.3:0),i,j,0.2);}
    const sw=big?2.2:1.5;if(Math.abs(x)<sw&&y>=cy+R-1&&y<h-1){return pick(P_GOLD,0.6-x/sw*0.3,i,j,0.3);}
    const tx=x-sw;if(tx>=0&&tx<(big?5:3.5)&&((y>h-(big?8:6)&&y<h-(big?6:4.5))||(y>h-(big?4:3)&&y<h-1))){return pick(P_GOLD,0.45-(y>h-3?0.1:0),i,j,0.3);}
    return null;});}
function bowV2(){return pixArt(32,28,(i,j)=>{const x=i+0.5,y=j+0.5;
    const cy=14,cx=22;const d=Math.hypot((x-cx)/16,(y-cy)/12.5);const inArc=x<cx-1&&Math.abs(d-1)<0.09*(1.2-Math.abs(y-cy)/14);
    if(inArc){const grip=Math.abs(y-cy)<3.5;if(grip)return pick(P_LEATHER,0.5+((j%2)?0.15:-0.1),i,j);const ang=(y-cy)/12.5;return pick(P_WOOD,0.62-ang*0.2-(d-1)*3,i,j,0.4);}
    const tipT=Math.abs(y-(cy-12.2))<1.2||Math.abs(y-(cy+12.2))<1.2;if(tipT&&x>cx-4&&x<cx+0.5)return pick(P_GOLD,0.6,i,j);
    if(Math.abs(x-(cx-0.5))<0.5&&y>cy-12&&y<cy+12)return hx3('#e8e0d0');return null;});}
function swordV2(){return pixArt(32,30,(i,j)=>{const x=i+0.5,y=j+0.5;const u=(x-5+y-25)/Math.SQRT2,v=(x-5-(y-25))/Math.SQRT2;
    // u entlang Klinge (von Griff unten links nach Spitze oben rechts)
    const L=(x-4)*0.7071-(y-26)*0.7071,S=(x-4)*0.7071+(y-26)*0.7071;
    if(L>8&&L<33){const w=L>29?2.2*(33-L)/4:2.2;if(Math.abs(S)<w){const v2=S<-0.6?0.85:S>0.6?0.35:0.6;return pick(P_STEEL,Math.abs(S)<0.5&&L<28?0.98:v2,i,j,0.2);}}
    if(L>5.5&&L<8.5&&Math.abs(S)<6){return pick(P_GOLD,0.62-S*0.06-(L-7)*0.1,i,j,0.3);}
    if(L>0.5&&L<=5.5&&Math.abs(S)<1.4){return pick(P_LEATHER,((Math.round(L*1.4))%2?0.6:0.3),i,j);}
    if(L>-2.5&&L<=0.5&&Math.abs(S)<2){return pick(P_RED,0.7-(L+1)*0.15-S*0.1,i,j,0.2);}return null;});}
function heartV2(w,h){return pixArt(w,h,(i,j)=>{const x=(i+0.5-w/2)/(h*0.5),y=(j+0.5-h*0.5)/(h*0.5);
    const c1=Math.hypot(x+0.46,y+0.32)<0.56,c2=Math.hypot(x-0.46,y+0.32)<0.56,tri=y>-0.4&&y<0.92&&Math.abs(x)<(0.92-y)*0.98;if(!(c1||c2||tri))return null;
    let v=0.55-x*0.22-y*0.32;const hl=Math.hypot(x+0.52,y+0.45);if(hl<0.13)v=0.99;else if(hl<0.26)v+=0.22;
    const edge=!(Math.hypot(x+0.46,y+0.32)<0.46||Math.hypot(x-0.46,y+0.32)<0.46||(y>-0.4&&y<0.8&&Math.abs(x)<(0.8-y)*0.98));if(edge)v-=0.18;return pick(P_RED,v,i,j,0.3);});}
function arrowV2(){return pixArt(28,10,(i,j)=>{const y=j+0.5-5,x=i+0.5;
    if(x>21){const w=(27.5-x)/6.5*3;if(Math.abs(y)<w)return pick(P_STEEL,0.7-y*0.15,i,j,0.2);return null;}
    if(x>4&&x<=21&&Math.abs(y)<0.9)return pick(P_WOOD,0.65-y*0.3,i,j);
    if(x<=7&&x>0.5){const f=Math.abs(y)<0.6?0:(Math.abs(y)<4-(7-x)*0.3&&Math.abs(y)>0.6);if(f)return pick(['#a83c48','#d85a5a','#f4f4f4'].map(hx3),y<0?0.85:0.4,i,j);}
    return null;});}
function arrowBundle(w,h,n){const one=arrowV2();const up=rot90(one,3);return pixArt(w,h,()=>null,x=>{for(let k=0;k<n;k++){const ox=Math.round(w/2-((n-1)/2-k)*(w>24?4.5:4))-5;x.drawImage(up,ox,Math.max(0,h-up.height-(k%2)*2));}
    if(n>3){x.fillStyle='#784626';x.fillRect(2,h-12,w-4,3);x.fillStyle='#a06a3a';x.fillRect(2,h-12,w-4,1);}});}
function potionV2(){return pixArt(32,28,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    if(y<4.5&&Math.abs(x)<2.6)return pick(P_WOOD,0.6-x*0.1,i,j);if(y>=4.5&&y<9&&Math.abs(x)<2.2)return pick(P_GLASS,0.7-x*0.15,i,j);
    if(y>=8&&y<9.6&&Math.abs(x)<3.4)return pick(P_GLASS,0.85,i,j);
    const dx=x/10,dy=(y-18)/9;const s=sph(dx,dy);if(s==null)return null;const liquid=y>13+Math.sin(x*0.6+animT)*0;
    let v=0.45+s*0.45;if(Math.hypot(dx+0.45,dy+0.4)<0.18)return P_GLASS[4];if(Math.hypot(dx+0.3,dy+0.55)<0.12)return P_GLASS[3];
    if(!liquid)return pick(P_GLASS,0.3+s*0.3,i,j);if(Math.abs(y-13.5)<0.6)return P_RED[5];if(hash2(i,j,5)>0.93&&y>15)return P_RED[5];return pick(P_RED,v,i,j,0.3);});}
function lanternV2(){return pixArt(32,24,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    const hd=Math.hypot(x,(y-4.5)*1.3);if(hd<4.2&&hd>2.8&&y<5.5)return pick(P_IRON,0.6-x*0.08,i,j);
    if(y>=5&&y<8&&Math.abs(x)<5.5)return pick(P_IRON,0.7-(y-5)*0.15,i,j);if(y>=19&&y<22&&Math.abs(x)<6)return pick(P_IRON,0.55-(y-19)*0.12,i,j);
    if(y>=8&&y<19&&Math.abs(x)<5){if(Math.abs(x)>4||Math.abs(x)<0.6)return pick(P_IRON,0.4-x*0.05,i,j);const g2=1-Math.hypot(x/5,(y-13.5)/5.5);
      if(Math.hypot(x,(y-14)*0.8)<1.6)return hx3('#fff6d0');return pick(['#a84a1a','#e07a2a','#ffb040','#ffd880','#fff0c0'].map(hx3),0.35+g2*0.6,i,j,0.3);}
    return null;});}
function bootsV2(){return pixArt(32,26,(i,j)=>{const x=i+0.5,y=j+0.5;
    const shaft=x>8&&x<18&&y>2&&y<17,foot=x>8&&x<27&&y>=14&&y<22&&(x<24||y>16+((x-24)*0.9));
    if(y>=21.5&&y<24&&x>7.5&&x<27.5)return pick(P_LEATHER,0.12+(y<22.5?0.1:0),i,j);
    if(shaft||foot){let v=0.5+(tn(i,j,4,3)-.5)*0.12;if(x<10)v+=0.2;if(x>16&&shaft&&!foot)v-=0.15;if(y>=14&&y<15.5)v-=0.12;if(y<4)v+=0.18;
      if(shaft&&y>5&&y<13&&(Math.round(y)%3===0)&&x>12&&x<16)return P_GOLD[4];if(x>7&&x<9.5&&y>4&&y<11)return hx3('#f4f4f4');
      return pick(P_LEATHER,v,i,j,0.4);}
    if(x>3&&x<9&&y>4&&y<11){const wing=(x-3)>(y-4)*0.6;if(wing)return pick(['#c8ccd8','#e8ecf2','#ffffff'].map(hx3),0.3+(x-3)/6,i,j);}
    return null;});}
function shieldV2(){return pixArt(32,24,(i,j)=>{const x=i+0.5-16,y=j+0.5;const hw=y<14?9.5:9.5*Math.sqrt(Math.max(0,1-((y-14)/9.5)**2))*1.0;
    if(y<1.5||y>23.5||Math.abs(x)>hw)return null;const edge=Math.abs(x)>hw-1.6||y<3;
    if(edge)return pick(P_IRON,0.7-x*0.04-y*0.02,i,j,0.3);
    if(Math.abs(x)<1.6||Math.abs(y-10)<1.4)return pick(P_GOLD,0.65-x*0.05-(y-10)*0.04,i,j,0.3);
    return pick(P_BLUE,0.55-x*0.03-y*0.025+(x<0&&y<10?0.08:0),i,j,0.4);});}
function amuletV2(){return pixArt(32,24,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    const chain=Math.abs(Math.abs(x)-(11-y*0.95))<0.8&&y<12&&y>0.5;if(chain)return ((i+j)%2)?P_GOLD[4]:P_GOLD[2];
    if(y>=11&&y<13.5&&Math.abs(x)<2)return pick(P_GOLD,0.7,i,j);
    const dx=x/4.5,dy=(y-17.5)/(y<17.5?4.5:5.5);if(dx*dx+dy*dy<1&&(y>13)){const fr=dx*dx+dy*dy>0.6;if(fr)return pick(P_GOLD,0.6-dx*0.3-dy*0.2,i,j,0.3);
      let v=0.5-dx*0.3-dy*0.3;if(Math.hypot(dx+0.3,dy+0.35)<0.22)v=0.99;return pick(['#0a3a5a','#0e5a8a','#1a86c0','#4ac0f0','#a8ecff','#ffffff'].map(hx3),v,i,j,0.3);}
    return null;});}
function jarV2(){return pixArt(32,24,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    if(y<4&&Math.abs(x)<5.5)return pick(P_CLAY,y<2?0.75:0.5-x*0.04,i,j);if(y>=4&&y<6&&Math.abs(x)<4)return pick(P_CLAY,0.35-x*0.04,i,j);
    const dx=x/9,dy=(y-14.5)/9;const s=sph(dx,dy);if(s==null||y>22.5)return null;let v=0.4+s*0.45;if(Math.abs(y-12)<1){v-=0.15;if(i%3===0)return P_CLAY[7];}return pick(P_CLAY,v,i,j,0.4);});}
function bookV2(){return pixArt(32,24,(i,j)=>{const x=i+0.5,y=j+0.5;
    if(x>3&&x<29&&y>13&&y<20){if(y>18.5)return pick(P_BLUE,0.25,i,j);return pick(['#c8bca0','#e4dcc4','#f8f2e0'].map(hx3),((j%2)?0.4:0.7),i,j);}
    if(x>2&&x<30&&y>5&&y<14){const ex=Math.min(x-2,30-x),ey=y-5;let v=0.55-ey*0.03+(tn(i,j,4,9)-.5)*0.1;if(ey<1.2)v+=0.2;
      if((x<6||x>26)&&(y<8.5||y>11))return pick(P_GOLD,0.7-ey*0.05,i,j);if(Math.abs(x-16)<4&&Math.abs(y-9.5)<1.6)return pick(P_GOLD,0.75-(y-9.5)*0.2,i,j);return pick(P_BLUE,v,i,j,0.4);}
    if(x>2&&x<30&&y>=20&&y<21.5)return pick(P_BLUE,0.2,i,j);return null;});}
function plantV2(){const r=rng(5);const lv=[];for(let k=0;k<7;k++){const a=-Math.PI/2+(k-3)*0.42+(r()-.5)*0.2;lv.push([a,7+r()*5]);}
  return pixArt(32,26,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    if(y>=16&&y<25){const w=y<18?7:6-(y-18)*0.25;if(Math.abs(x)<w){let v=0.55-x*0.05;if(y<18)v+=0.15;if(y>=17&&y<18)v-=0.2;return pick(P_CLAY,v,i,j,0.4);}}
    for(const [a,L] of lv){const ex=Math.cos(a)*L,ey=16+Math.sin(a)*L;const vx=ex,vy=ey-16;const t=Math.max(0,Math.min(1,(x*vx+(y-16)*vy)/(vx*vx+vy*vy)));const px0=vx*t,py0=16+vy*t;const d=Math.hypot(x-px0,y-py0);const w=Math.sin(t*Math.PI)*2.4+0.4;
      if(d<w&&y<17){const side=(x-px0)*(-vy)+(y-py0)*vx;return pick(LEAF.apple,0.55+(side>0?0.18:-0.12)+t*0.15,i,j,0.3);}}
    return null;});}
function blobV2(){return pixArt(32,32,(i,j)=>{const x=i+0.5-16,y=j+0.5;
    const dx=x/11.5,dy=(y-21)/(y<21?11:5.5);const e=dx*dx+dy*dy;if(e>=1)return y>25&&y<29&&Math.abs(x)<12?[10,14,20,70]:null;
    const z=Math.sqrt(1-e);let v=0.38+(-0.45*dx-0.6*(y<21?dy:dy*0.4)+0.6*z)*0.4;
    for(const s of [-1,1]){const ex=x-s*4.2,ey=y-18.5;if(Math.hypot(ex,ey*0.8)<2.6){if(Math.hypot(ex-s*0.4,ey+0.2)<1.3)return hx3('#120818');if(Math.hypot(ex+0.6,ey+1)<0.7)return hx3('#ffffff');return hx3('#f4f0fa');}}
    if(y>22&&y<23.4&&Math.abs(x)<2.5)return hx3('#2a0a3a');
    if(Math.hypot(dx+0.42,dy+0.5)<0.16)v=1;else if(Math.hypot(dx+0.3,dy+0.62)<0.24)v+=0.25;
    for(const [bx,by,br] of [[5,24,1.3],[-6,25,0.9],[2,13,0.8]])if(Math.hypot(x-bx,y-by)<br)v+=0.25;
    if(e>0.86)v-=0.15;return pick(['#1e0a36','#341458','#4c2080','#6a32a8','#8a4ccc','#b07ae6','#dcc0fa','#ffffff'].map(hx3),v,i,j,0.4);});}
Object.assign(SPR,{rupee:gem(12,16,P_GREEN),rupee5:gem(12,16,P_RED),key:keyV2(14,20,false),bossKey:keyV2(20,28,true),bow:bowV2(),sword:swordV2(),hc:heartV2(32,22),
  arrows:arrowBundle(20,20,3),potion:potionV2(),lantern:lanternV2(),boots:bootsV2(),shield:shieldV2(),amulet:amuletV2(),jar:jarV2(),book:bookV2(),plant:plantV2(),arrows10:arrowBundle(32,32,5),blob:blobV2()});
{const ar=arrowV2();SPR.arrow={right:ar,down:rot90(ar,1),left:rot90(ar,2),up:rot90(ar,3)};}