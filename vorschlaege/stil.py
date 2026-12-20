# Punkt 3 (Edo 20.12. 15:15): Bau an den Kartenstil angleichen: wenige Farbstufen aus fester Palette, dunkle Kontur, keine weichen Verläufe
import sys,json,base64,numpy as np
from PIL import Image,ImageFilter
PAL=['#1a1420','#2a1a10','#4a3020','#6a4830','#86603c','#a8804c','#d0a868','#ecd09a','#4a2018','#6e3226','#8e4632','#b0603e','#2e2a34','#443e4a','#5a5462','#746e7e','#928c9c','#b4b0c0','#2e5a2e','#3f7a3a','#5a9a48','#e8d0a0','#ffdc78','#c8ccd8']
P=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in PAL],float)
def stil(src,dst):
    im=Image.open(src).convert('RGBA'); a=np.array(im); al=a[...,3]>110
    rgb=np.array(im.convert('RGB'),float)
    # Sättigung und Kontrast leicht anheben, damit Stein Stein bleibt und Holz kräftiger wird
    m=rgb.mean(-1,keepdims=True); rgb=np.clip(m+(rgb-m)*1.25,0,255); rgb=np.clip((rgb-128)*1.12+128,0,255)
    # farbtreu: Helligkeit auf wenige Stufen, Sättigung grob, Farbton bleibt (Stein bleibt Stein, Stoff bleibt bunt)
    import colorsys
    hsv=np.array(Image.fromarray(rgb.astype(np.uint8),'RGB').convert('HSV'),float)
    V=np.array([18,44,74,104,134,166,198,228,252]); S_=np.array([0,40,84,128,172,216])
    hsv[...,2]=V[np.abs(hsv[...,2][...,None]-V).argmin(-1)]; hsv[...,1]=S_[np.abs(np.clip(hsv[...,1]*1.1,0,255)[...,None]-S_).argmin(-1)]; hsv[...,0]=np.round(hsv[...,0]/8)*8%256
    q=np.array(Image.fromarray(hsv.astype(np.uint8),'HSV').convert('RGB'),float)
    o=np.zeros_like(a); o[...,:3]=q; o[...,3]=np.where(al,255,0)
    pad=np.pad(al,1); nb=pad[:-2,1:-1]|pad[2:,1:-1]|pad[1:-1,:-2]|pad[1:-1,2:]
    rand=(~al)&nb; o[rand]=(26,20,32,255)
    Image.fromarray(o.astype(np.uint8),'RGBA').save(dst)
stil(sys.argv[1],sys.argv[2]); print(base64.b64encode(open(sys.argv[2],'rb').read()).decode()[:20])
