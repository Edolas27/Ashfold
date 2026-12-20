import asyncio,base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200)
        d=await pg.evaluate('''(()=>{const N=[['tal','Tal von Ashfold (See)','#4a8a34'],['wald','Flüsterwald','#2f5f2a'],['moor','Schlammmoor','#5a6430'],['schlacke','Schlackeberge','#5a3024'],['frost','Frostkamm','#dfe8f0'],['glas','Gläserne Ebene','#e2c890']];const Z=6,c=document.createElement('canvas');c.width=3*80*Z+4*40;c.height=2*(88*Z+70)+40;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#16141c';x.fillRect(0,0,c.width,c.height);
N.forEach((n,i)=>{const X=40+(i%3)*(80*Z+40),Y=30+Math.floor(i/3)*(88*Z+70);x.fillStyle=n[2];x.fillRect(X,Y,80*Z,88*Z);for(let k=0;k<160;k++){x.fillStyle='rgba(0,0,0,.06)';x.fillRect(X+((k*97)%80)*Z,Y+((k*53)%88)*Z,Z*2,Z);}x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(X+40*Z,Y+79*Z,39*Z,9*Z,0,0,7);x.fill();x.drawImage(quelleImg(n[0]),X,Y,80*Z,88*Z);x.fillStyle='#fff6e0';x.font='bold 30px sans-serif';x.fillText((i+1)+'  '+n[1],X,Y+88*Z+40);});return c.toDataURL('image/png');})()''')
        open('/home/claude/ashfold/Vorschlag-Feenquellen.png','wb').write(base64.b64decode(d.split(',')[1])); print('errors',errs); await b.close()
asyncio.run(main())
