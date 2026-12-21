# Edo 21.12. 23:09: Häuser wohnlicher: grosser gewebter Teppich je Haus und eine Matte an der Tür
import json,base64,io
from PIL import Image
from teppich import teppich,b64
P=[('#8a2e3a','#d8b048','#f0e0b8'),('#2e5a8a','#d8b048','#f0e0b8'),('#5a3a6a','#d8b048','#f0e0b8'),('#3a6a52','#f0e0b8','#d8b048'),('#7a4a2a','#d8b048','#f0e0b8'),('#8a2e3a','#f0e0b8','#d8b048'),('#2e5a6a','#d8b048','#f0e0b8')]
# freie Mitte je Haus (Kachel x,y,w,h im vollen Raster) von Hand gewählt
ORT=[(5,4,6,3),(5,7,5,2),(5,3,5,2),(5,5,6,3),(6,5,5,3),(6,5,5,3),(4,4,3,2)]
out=[]
for n,(a,b,c) in enumerate(P):
    x,y,w,h=ORT[n]; im,(dx,dy)=teppich(w*16-6,h*16-8,a,b,c,n*11+3); mat,(mx,my)=teppich(26,8,'#6a5a48','#a08a68','#d8c8a0',n+50)
    out.append({'t':[x*16+3+dx/2,y*16+4+dy/2,im.width/2,im.height/2,b64(im)],'m':[7*16+3+mx/2,9*16+7+my/2,mat.width/2,mat.height/2,b64(mat)]})
json.dump(out,open('items/hausteppich.json','w'))
