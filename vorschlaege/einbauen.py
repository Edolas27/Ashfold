# Baut die grossen Bauten ins Spiel ein: Bild -> Stilangleich (stil.py) -> base64 in src/23d-runde5.js
import re,base64,subprocess,sys,os
P='/home/claude/ashfold-src/src/23d-runde5.js'; s=open(P).read()
def lit(name):
    i=s.index('const '+name+'=pixArt'); m=re.compile(r'[A-Za-z0-9+/=]{1000,}').search(s,i); return m
for name,png in (('OFEN','ofen_gross'),('KLOSTER','kloster'),('KARA',None),('HALLE','halle'),('SAEGE','saege')):
    m=lit(name)
    if png is None:
        png='kara_alt'; 
        if not os.path.exists('items/kara_alt.png'): open('items/kara_alt.png','wb').write(base64.b64decode(m.group(0)))
    subprocess.check_output([sys.executable,'stil.py','items/'+png+'.png','items/'+png+'_stil.png'])
    b=base64.b64encode(open('items/'+png+'_stil.png','rb').read()).decode(); s=s[:m.start()]+b+s[m.end():]; print(name,len(b))
# HAFEN: zweites Literal nach SAEGE
i=s.index("',SAEGE)"); m=re.compile(r'[A-Za-z0-9+/=]{1000,}').search(s,i)
subprocess.check_output([sys.executable,'stil.py','items/hafen.png','items/hafen_stil.png']); b=base64.b64encode(open('items/hafen_stil.png','rb').read()).decode(); s=s[:m.start()]+b+s[m.end():]; print('HAFEN',len(b))
open(P,'w').write(s)
