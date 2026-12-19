import importlib, numpy as np
from PIL import Image, ImageDraw, ImageFont
from px import render, stunify
import px
B=[('Nerida, die Ertrunkene','nerida',(52,99,22,4)),('Borvak, der Grubenmeister','borvak',(52,99,26,4)),('Ignar, der Schmiedefürst','ignar',(52,99,24,4)),
   ('Ysolde, die Frostritterin','ysolde',(52,99,16,3)),('Seraphon, der Sternendeuter','seraphon',(52,99,22,4)),('Malgrim, der Aschekönig','malgrim',(64,122,28,4))]
def F(sz,b=False): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),sz)
SPR={}
for name,mod,sh in B:
    m=importlib.import_module(mod); f=getattr(m,mod)
    o=[render(f(a,s),shadow=sh) for a,s in [(0,0),(0,1),(1,0)]]; o[1]=stunify(o[1]); SPR[mod]=o
m=importlib.import_module('drache'); SPR['drache']=[render(m.drache(k),shadow=(64,122,32,4)) for k in (0,1)]
S=3; cell=128*S+20; W=20+3*cell; rows=[(n,mod) for n,mod,_ in B]+[('Drache (Malgrims zweite Gestalt)','drache')]
H=90+len(rows)*(cell+50)
im=Image.new('RGB',(W*2//2+0,H),(22,18,30)); d=ImageDraw.Draw(im)
d.text((20,20),'ASHFOLD – Bosse im A-Link-to-the-Past-Stil',font=F(40,True),fill=(255,205,117))
y=90
for n,mod in rows:
    d.text((20,y),n,font=F(28,True),fill=(255,236,190)); y+=44
    labs=['Ruhe','Taumeln','Angriff'] if mod!='drache' else ['Flügel unten','Flügel oben']
    for k,o in enumerate(SPR[mod]):
        x=20+k*cell; sz=o.shape[0]*S; bg=Image.new('RGB',(128*S,128*S),(48,42,60))
        dd=ImageDraw.Draw(bg)
        for g in range(0,128*S,32*S): dd.line([(g,0),(g,128*S)],fill=(54,48,66)); dd.line([(0,g),(128*S,g)],fill=(54,48,66))
        sp=Image.fromarray(o,'RGBA').resize((sz,sz),Image.NEAREST); bg.paste(sp,((128*S-sz)//2,128*S-sz),sp)
        im.paste(bg,(x,y)); d.text((x+8,y+8),labs[k],font=F(20),fill=(200,200,220))
    y+=cell+6
im.save('Bosse-ALttP-Stil.png'); print(im.size)
