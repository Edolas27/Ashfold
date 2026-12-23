# Tauschkette «Das Erbstück» (Edo 23.12. 10:33/10:54): acht Gegenstandsbilder (32x32, im Spiel 16x16) und das Tauschzeichen.
from PIL import Image, ImageDraw
import json,base64,io
O=(30,24,34)
def neu(): 
    im=Image.new('RGBA',(32,32)); return im,ImageDraw.Draw(im)
def konfi():
    im,d=neu(); d.rounded_rectangle([7,10,24,29],4,fill=O); d.rounded_rectangle([8,11,23,28],3,fill=(110,34,78)); d.rectangle([9,13,11,26],fill=(170,70,120)); d.rectangle([20,13,22,27],fill=(78,22,56)); d.rectangle([12,17,19,23],fill=(236,226,200)); d.line([(13,19),(18,19)],fill=(110,34,78)); d.line([(13,21),(17,21)],fill=(110,34,78))
    d.rectangle([6,5,25,11],fill=O); d.rectangle([7,6,24,10],fill=(206,72,50)); d.line([(7,6),(24,6)],fill=(255,150,110)); 
    for x in range(8,24,4): d.rectangle([x,8,x+1,9],fill=(255,236,220))
    d.line([(6,11),(25,11)],fill=(150,104,62)); return im
def brot():
    im,d=neu(); d.ellipse([3,9,28,27],fill=O); d.ellipse([4,10,27,26],fill=(196,128,62)); d.ellipse([6,11,25,20],fill=(226,164,88)); d.ellipse([8,12,16,15],fill=(246,200,130))
    for x in (10,15,20): d.line([(x,13),(x+3,20)],fill=(150,90,40)); d.line([(x+1,13),(x+4,20)],fill=(255,226,170))
    d.arc([4,10,27,26],20,160,fill=(140,82,36)); return im
def fisch():
    im,d=neu(); d.polygon([(3,16),(9,9),(20,8),(25,13),(30,8),(30,24),(25,19),(20,24),(9,23)],fill=O); d.polygon([(5,16),(10,11),(20,10),(24,15),(20,22),(10,21)],fill=(176,124,70)); d.polygon([(10,11),(20,10),(23,14),(10,14)],fill=(214,164,96)); d.polygon([(25,15),(29,10),(29,22)],fill=(150,96,52))
    d.rectangle([8,14,9,15],fill=O); d.point((8,14),fill=(255,255,255))
    for x in (13,16,19): d.arc([x-2,12,x+2,20],-60,60,fill=(130,84,44))
    d.line([(6,26),(24,27)],fill=(70,110,60)); d.line([(8,28),(20,29)],fill=(90,140,74)); return im
def harz():
    im,d=neu(); d.polygon([(6,22),(8,12),(14,6),(22,8),(26,16),(24,25),(14,28)],fill=O); d.polygon([(8,21),(10,13),(15,8),(21,10),(24,16),(22,24),(14,26)],fill=(214,140,40)); d.polygon([(10,14),(15,9),(19,10),(14,16)],fill=(255,206,96)); d.polygon([(18,18),(23,16),(22,23),(16,25)],fill=(160,92,24)); d.rectangle([12,11,13,12],fill=(255,246,200)); d.point((19,21),fill=(255,206,96)); return im
def kerze():
    im,d=neu(); d.ellipse([7,24,24,30],fill=O); d.ellipse([8,25,23,29],fill=(150,104,62)); d.rectangle([11,10,20,27],fill=O); d.rectangle([12,11,19,26],fill=(236,214,150)); d.rectangle([12,11,13,26],fill=(255,240,196)); d.rectangle([18,12,19,26],fill=(196,164,100)); d.rectangle([14,13,15,17],fill=(255,240,196))
    d.line([(15,8),(15,10)],fill=O); d.polygon([(15,1),(19,6),(17,9),(13,9),(12,6)],fill=(255,150,50)); d.polygon([(15,4),(17,7),(15,9),(14,7)],fill=(255,236,150)); return im
def linse():
    im,d=neu(); d.ellipse([5,5,26,26],fill=O); d.ellipse([6,6,25,25],fill=(196,156,70)); d.ellipse([8,8,23,23],fill=(150,206,230)); d.ellipse([9,9,18,18],fill=(206,236,246)); d.ellipse([10,10,13,13],fill=(255,255,255)); d.arc([8,8,23,23],10,100,fill=(96,150,186))
    d.point((21,20),fill=(255,255,255)); d.rectangle([14,26,17,29],fill=O); d.rectangle([15,26,16,28],fill=(246,214,120)); return im
def silber():
    im,d=neu(); d.polygon([(4,24),(8,12),(24,12),(28,24)],fill=O); d.polygon([(6,23),(9,14),(23,14),(26,23)],fill=(176,186,204)); d.polygon([(9,14),(23,14),(22,17),(10,17)],fill=(232,238,246)); d.polygon([(22,17),(23,14),(26,23),(24,23)],fill=(120,130,150)); d.line([(6,23),(26,23)],fill=(104,112,132)); d.rectangle([12,15,14,15],fill=(255,255,255)); d.rectangle([14,19,18,20],fill=(132,142,162)); return im
def nadel():
    im,d=neu(); d.line([(4,27),(27,4)],fill=O,width=3); d.line([(5,26),(26,5)],fill=(206,214,228)); d.point((5,27),fill=(120,130,150))
    d.polygon([(16,4),(23,11),(24,17),(20,22),(13,22),(9,17),(11,11),(14,13)],fill=O)
    d.polygon([(16,7),(21,12),(22,17),(19,20),(14,20),(11,17),(12,13),(14,15)],fill=(206,214,228)); d.polygon([(16,10),(19,14),(19,17),(17,19),(15,19),(14,17)],fill=(255,150,60)); d.polygon([(16,13),(18,16),(16,18),(15,16)],fill=(255,236,150)); d.point((13,14),fill=(255,255,255)); return im
def zeichen():
    # zwei Pfeile im Kreis: Tauschen
    im=Image.new('RGBA',(22,22)); d=ImageDraw.Draw(im); G=(124,224,140); 
    for col,off in ((O,None),):
        pass
    def pf(c,dx,dy):
        d.line([(4+dx,7+dy),(15+dx,7+dy)],fill=c,width=2); d.polygon([(14+dx,3+dy),(19+dx,7+dy),(14+dx,12+dy)],fill=c)
        d.line([(6+dx,15+dy),(17+dx,15+dy)],fill=c,width=2); d.polygon([(7+dx,11+dy),(2+dx,15+dy),(7+dx,20+dy)],fill=c)
    for dx,dy in ((-1,0),(1,0),(0,-1),(0,1)): pf(O,dx,dy)
    pf(G,0,0); return im
ALLE={'konfi':konfi,'brot':brot,'fisch':fisch,'harz':harz,'kerze':kerze,'linse':linse,'silber':silber,'nadel':nadel,'zeichen':zeichen}
if __name__=='__main__':
    D={}; S=Image.new('RGB',(9*76+12,96),(58,54,70))
    for i,(k,f) in enumerate(ALLE.items()):
        im=f(); b=io.BytesIO(); im.save(b,'PNG'); D[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(); im.save('items/tausch_%s.png'%k)
        g=im.resize((im.size[0]*2,im.size[1]*2),Image.NEAREST); S.paste(g,(12+i*76,14),g)
    json.dump(D,open('items/tausch.json','w')); S.save('/tmp/tausch.png')
