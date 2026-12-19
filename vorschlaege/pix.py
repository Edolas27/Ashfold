import numpy as np, cv2, sys
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
from rembg import remove,new_session
S=new_session('isnet-general-use')
H={'nerida':96,'borvak':104,'ignar':104,'ysolde':104,'seraphon':100,'malgrim':128,'drache':128}
import os; os.makedirs('pix',exist_ok=True)
sheet=Image.new('RGB',(7*300+10,640),(16,12,22)); cv2.setNumThreads(2); x0=10
for nm,h in H.items():
    src='ysolde2' if nm=='ysolde' else nm
    im=Image.open(f'ref/{src}.png').convert('RGB'); mp=f'pix/{src}_mask.png'
    if not os.path.exists(mp):
        if src=='ysolde2':
            a0=np.array(im).astype(int); bgc=np.median(a0[:30,:30].reshape(-1,3),0); dd=np.abs(a0-bgc).sum(-1); Image.fromarray(((dd>46)*255).astype(np.uint8)).save(mp)
        else: remove(im,session=S,only_mask=True).save(mp)
    m=np.array(Image.open(mp).convert('L')); A=np.array(im).astype(int); Hh,Ww=m.shape
    thr={'seraphon':28,'borvak':45}.get(nm,127); fg=m>thr
    if nm in('ignar','malgrim','drache'):
        R,G_,B_=A[...,0],A[...,1],A[...,2]; yy=np.mgrid[0:Hh,0:Ww][0]
        cand=((R-G_>16)&(R-B_>10)&(R<185)&(G_<95)&(R>42)&(yy<Hh*0.66))|(m>40)
        cand=cv2.morphologyEx(cand.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); cand=cv2.morphologyEx(cand,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
        n2,lab2,st2,_=cv2.connectedComponentsWithStats(cand); near=cv2.dilate(fg.astype(np.uint8),np.ones((9,9),np.uint8))>0; un=fg.copy()
        for k in range(1,n2):
            if st2[k,4]>1500 and (near&(lab2==k)).any(): un|=lab2==k
        gm=np.full(m.shape,cv2.GC_BGD,np.uint8); gm[cv2.dilate(un.astype(np.uint8),np.ones((31,31),np.uint8))>0]=cv2.GC_PR_BGD; gm[un]=cv2.GC_PR_FGD; gm[m>215]=cv2.GC_FGD
        bgd=np.zeros((1,65));fgd=np.zeros((1,65)); cv2.grabCut(np.array(im)[...,::-1].copy(),gm,None,bgd,fgd,4,cv2.GC_INIT_WITH_MASK); fg=(gm==cv2.GC_FGD)|(gm==cv2.GC_PR_FGD)
        fg=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
    if nm in('malgrim','drache'):
        body=m>215; by,bx=np.where(body&(np.mgrid[0:Hh,0:Ww][0]<Hh*0.5)); cx=int(np.median(bx)); xx=np.mgrid[0:Hh,0:Ww][1]
        wing=fg&~(cv2.dilate(body.astype(np.uint8),np.ones((13,13),np.uint8))>0)&(np.mgrid[0:Hh,0:Ww][0]<Hh*0.7)&((xx<cx) if nm=='drache' else (xx>cx))
        pad=Ww; A2=np.zeros((Hh,Ww+2*pad,3),np.uint8); A2[:,pad:pad+Ww]=np.array(im); F2=np.zeros((Hh,Ww+2*pad),bool); F2[:,pad:pad+Ww]=fg; W2=np.zeros_like(F2); W2[:,pad:pad+Ww]=wing
        c2=cx+pad; idx=np.arange(Ww+2*pad); srcx=2*c2-idx; ok=(srcx>=0)&(srcx<Ww+2*pad); MW=np.zeros_like(W2); MA=np.zeros_like(A2); MW[:,ok]=W2[:,srcx[ok]]; MA[:,ok]=A2[:,srcx[ok]]
        put=MW&~F2; A2[put]=(MA[put]*0.82).astype(np.uint8); F2|=put; im=Image.fromarray(A2); fg=F2
    m=(fg*255).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats((m>127).astype(np.uint8)); big=1+np.argmax(st[1:,4]); keep=np.zeros_like(m,bool)
    for k in range(1,n):
        if st[k,4]>st[big,4]*0.02: keep|=lab==k
    m=np.where(keep,m,0).astype(np.uint8); ys,xs=np.where(m>127); x1,x2,y1,y2=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    im=ImageEnhance.Contrast(im).enhance(1.1).crop((x1,y1,x2,y2)); mm=Image.fromarray(m).crop((x1,y1,x2,y2))
    w=max(2,int(round((x2-x1)*h/(y2-y1)/2))*2); a=np.array(mm.resize((w,h),Image.BOX))>120
    b2=np.array(im.resize((w*3,h*3),Image.LANCZOS))[...,::-1].copy(); b2=cv2.pyrMeanShiftFiltering(b2,4,13) if nm!='ysolde' else b2
    sm=np.array(Image.fromarray(b2[...,::-1]).resize((w,h),Image.BOX).filter(ImageFilter.UnsharpMask(1,110,2))).astype(float)/255
    hsv=cv2.cvtColor(sm.astype(np.float32),cv2.COLOR_RGB2HSV); hsv[...,2]=np.clip(hsv[...,2]**(0.74 if nm!='ysolde' else 0.95)*1.06,0,1); hsv[...,1]=np.clip(hsv[...,1]*(1.3 if nm!='ysolde' else 1.05),0,1); sm=(cv2.cvtColor(hsv,cv2.COLOR_HSV2RGB)*255).astype(np.uint8)
    sm[~a]=0; q=Image.fromarray(sm).quantize(colors=24,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB'); rgb=np.array(q).astype(float)
    lum=rgb.mean(-1); gx=cv2.Sobel(lum,cv2.CV_64F,1,0,ksize=3); gy=cv2.Sobel(lum,cv2.CV_64F,0,1,ksize=3); ed=(np.hypot(gx,gy)>150)&(lum<cv2.blur(lum,(3,3))); rgb[ed]*=0.62; rgb=rgb.astype(np.uint8)
    out=np.zeros((h+2,w+2,4),np.uint8); out[1:-1,1:-1,:3]=rgb; out[1:-1,1:-1,3]=a*255; al=out[...,3]>0
    ol=np.zeros_like(al); ol[1:]|=al[:-1]; ol[:-1]|=al[1:]; ol[:,1:]|=al[:,:-1]; ol[:,:-1]|=al[:,1:]; ol&=~al; out[ol]=(14,10,18,255)
    Image.fromarray(out,'RGBA').save(f'pix/{nm}.png')
    d=out.astype(float); g=d[...,:3].mean(-1,keepdims=True); d[...,:3]=(d[...,:3]*0.45+g*0.55)*0.8; Image.fromarray(d.astype(np.uint8),'RGBA').save(f'pix/{nm}_stun.png')
    big=Image.fromarray(out,'RGBA'); sc=min(290/(w+2),4); big=big.resize((int((w+2)*sc),int((h+2)*sc)),Image.NEAREST)
    bg=Image.new('RGB',(290,600),(40,36,48)); bg.paste(big,((290-big.width)//2,600-big.height-10),big); sheet.paste(bg,(x0,30)); ImageDraw.Draw(sheet).text((x0+4,6),f'{nm} {w+2}x{h+2}',fill=(255,205,117)); x0+=300
sheet.save('pix/Bosse-Pixel.png')
