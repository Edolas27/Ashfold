/* ---------------- Edo 20.12. 14:04: Gegenstände sehen im Einsatz genauso aus wie ihr Bild im Inventar. Schwertschwung, Feuerstab und Enterhaken zeichnen jetzt das Item-Bild selbst, gedreht in die Richtung der Bewegung. ---------------- */
/* Die Item-Bilder liegen schräg (Griff unten links, Spitze oben rechts). itemZeig dreht ein Bild so, dass diese Achse in Richtung ang zeigt; (cx,cy) ist der Griffpunkt, len die Länge am Bildschirm. */
function itemZeig(img,cx,cy,ang,len,gx,gy,sp){if(!img)return;const w=LW(img),h=LH(img),ax=gx==null?1.25:gx,ay=gy==null?h-1.5:gy,bx=sp?sp[0]:w-2,by=sp?sp[1]:1.5,dl=Math.hypot(bx-ax,by-ay),a0=Math.atan2(by-ay,bx-ax),sc=len/dl,alt=g.imageSmoothingEnabled;
 g.save();g.imageSmoothingEnabled=false;g.translate(cx,cy);g.rotate(ang-a0);g.scale(sc,sc);g.drawImage(img,-ax,-ay,w,h);g.restore();g.imageSmoothingEnabled=alt;}
drawSword=function(){const P=S.p;if(P.bowPose>0)return;const {a,ox,oy}=swordGeom(),X0=ox+SX,Y0=oy+HUDH+SY,W=swLv(),lv=Math.max(1,Math.min(3,P.swordLv||1)),L=4+13.5*W.len*1.08,ca=Math.cos(a),sa=Math.sin(a);
 if(lv>=2)shotGlow(X0+ca*11,Y0+sa*11,lv>=3?13:10,lv>=3?'#ffe680':'#ff7a2a',lv>=3?0.75:0.55);
 itemZeig(SWICON[lv]||SPR.sword,X0,Y0,a,L+1.5);
 if(P.atk>0){const k=1-P.atk/ATK;if(k>0.35&&k<0.7){g.fillStyle='rgba(255,255,255,.85)';const tx=Math.round((X0+ca*L*0.86)*2)/2,ty=Math.round((Y0+sa*L*0.86)*2)/2;g.fillRect(tx-1.5,ty-0.25,3,0.5);g.fillRect(tx-0.25,ty-1.5,0.5,3);}}};
/* Enterhaken: am Ende der Kette fliegt das Hakenbild, in Flugrichtung gedreht */
{const _dh=drawHook;drawHook=function(){_dh();const a=S.hookA;if(!a)return;const P=S.p,x0=P.x+8,y0=P.y+10+HUDH,x1=a.ent?a.ent.x+8:a.ax,y1=(a.ent?a.ent.y+8:a.ay)+HUDH,an=Math.atan2(y1-y0,x1-x0);itemZeig(ITEMSPR.hook,x1-Math.cos(an)*9,y1-Math.sin(an)*9,an,11);};}
