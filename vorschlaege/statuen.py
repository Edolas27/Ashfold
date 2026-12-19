import numpy as np, base64, json, colorsys
from PIL import Image
# Steinton je Gebiet, Glutfarbe je Boss
B={'nerida':((96,128,132),(90,230,240)),'borvak':((126,112,96),(255,170,60)),'ignar':((92,80,84),(255,110,40)),'ysolde':((150,176,200),(170,240,255)),'seraphon':((138,124,168),(255,226,120)),'malgrim':((84,76,92),(255,70,60))}
def ramp(c,n=7): c=np.array(c,float); return [np.clip(c*(0.30+0.95*k/(n-1))+np.array([10,6,22])*(1-k/(n-1))+np.array([40,40,30])*max(0,k/(n-1)-0.7)*2,0,255) for k in range(n)]
BAY=np.array([[0,2],[3,1]])/4
def statue(name):
    st,gl=B[name]; R=ramp(st); im=Image.open(f'/home/claude/sheet/{name}_0.png').convert('RGBA'); im=im.crop(im.getbbox())
    a=np.array(im).astype(float); a[...,:3]*=a[...,3:4]/255; im=Image.fromarray(a.astype(np.uint8),'RGBA')
    s=min(30/im.width,38/im.height); w,h=max(1,round(im.width*s)),max(1,round(im.height*s)); sm=np.array(im.resize((w,h),Image.LANCZOS)).astype(float)
    al=sm[...,3]>110; rgb=sm[...,:3]/np.maximum(sm[...,3:4],1)*255
    lum=(rgb*[0.3,0.59,0.11]).sum(-1); lo,hi=np.percentile(lum[al],4),np.percentile(lum[al],97); v=np.clip((lum-lo)/max(1,hi-lo),0,1)
    mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/np.maximum(mx,1); emis=al&(mx>232)&(sat>0.6); sc=np.where(emis,mx*sat,0); th=np.sort(sc.ravel())[-9] if emis.sum()>9 else 0; emis&=sc>=th
    W,H=32,54; out=np.zeros((H,W,4),np.uint8); ox=(W-w)//2; oy=H-13-h
    yy,xx=np.mgrid[0:h,0:w]; v=v*0.8+0.2*(1-xx/w)*0.6+0.12*(1-yy/h)   # Licht von links oben
    idx=np.clip(np.floor(v*7+BAY[yy%2,xx%2]*0.8-0.3),0,6).astype(int)
    for j in range(h):
        for i in range(w):
            if al[j,i]: out[oy+j,ox+i]=list(R[idx[j,i]])+[255]
            if emis[j,i]: out[oy+j,ox+i]=list(np.array(gl)*0.85)+[255]
    # Moosflecken / Risse
    rng=np.random.RandomState(hash(name)%999)
    for _ in range(2):
        i,j=rng.randint(ox,ox+w),rng.randint(oy+h//3,oy+h)
        for k in range(rng.randint(3,6)):
            if 0<=j+k<H and out[j+k,i,3]: out[j+k,i,:3]=R[0]; i+=rng.randint(-1,2); i=min(W-1,max(0,i))
    # Sockel: zwei Stufen mit Tafel und Glutrune
    def box(x0,x1,y0,y1,top):
        for j in range(y0,y1):
            for i in range(x0,x1):
                t=(i-x0)/(x1-x0); k=5 if j<y0+top else (4 if t<0.5 else 3)-(1 if (j-y0)%5==4 else 0)-(1 if t>0.86 else 0)+(1 if t<0.1 else 0)
                out[j,i]=list(R[int(np.clip(k,0,6))])+[255]
    box(5,27,H-13,H-8,2); box(3,29,H-8,H-1,2)
    for j in range(H-6,H-3):
        for i in range(12,20): out[j,i]=list(R[1])+[255]
    for i,j in [(14,H-5),(15,H-6),(16,H-5),(17,H-4),(15,H-4),(17,H-6)]: out[j,i]=list(gl)+[255]
    # Umriss
    A=out[...,3]>0; ol=np.zeros_like(A); ol[1:]|=A[:-1]; ol[:-1]|=A[1:]; ol[:,1:]|=A[:,:-1]; ol[:,:-1]|=A[:,1:]; ol&=~A; out[ol]=(16,10,20,255)
    return Image.fromarray(out,'RGBA')
D={}; sh=Image.new('RGB',(6*140,230),(70,84,70))
for n,k in enumerate(B):
    im=statue(k); im.save(f'items/statue_{k}.png'); D[k]=base64.b64encode(open(f'items/statue_{k}.png','rb').read()).decode(); big=im.resize((128,216),Image.NEAREST); sh.paste(big,(n*140+6,7),big)
json.dump(D,open('items/statuen.json','w')); sh.save('/tmp/st.png')
