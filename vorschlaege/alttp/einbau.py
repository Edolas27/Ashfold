import importlib, re, base64, io
from PIL import Image
from px import render, stunify
SH={'nerida':(52,99,22,4),'borvak':(52,99,26,4),'ignar':(52,99,24,4),'ysolde':(52,99,16,3),'seraphon':(52,99,22,4),'malgrim':(64,122,28,4)}
out=[]
for mod in ['nerida','borvak','ignar','ysolde','seraphon','malgrim']:
    f=getattr(importlib.import_module(mod),mod)
    o=[render(f(a,s),shadow=SH[mod]) for a,s in [(0,0),(0,1),(1,0)]]; o[1]=stunify(o[1]); out+=o
d=importlib.import_module('drache'); out+=[render(d.drache(k),shadow=(64,122,32,4)) for k in (0,1)]
def b64(o):
    b=io.BytesIO(); Image.fromarray(o,'RGBA').save(b,'PNG'); return base64.b64encode(b.getvalue()).decode()
p='/home/claude/Ashfold/src/20t-bossneu.js'; s=open(p).read()
parts=re.split(r"(put\(\(\)=>[A-Z_0-9\[\]]+,-?\d+,-?\d+,')[^']+'",s)
assert len(parts)==2*len(out)+1, len(parts)
new=parts[0]
for i,o in enumerate(out): new+=parts[2*i+1]+b64(o)+"'"+parts[2*i+2]
new=new.replace(new[:new.index('*/')+2],"/* ---------------- Bosse neu im A-Link-to-the-Past-Stil (19.12., 20:45): klare Flächen, 4 Farbstufen je Material, dunkle Umrisse, gedrungene Proportionen. Quelle vorschlaege/alttp/*.py (Python), je Ruhe-, Taumel- und Angriffsbild, Drache mit Flügelschlag; als PNG eingebettet ---------------- */",1)
open(p,'w').write(new); print('ok',len(out))
