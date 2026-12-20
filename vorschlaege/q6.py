import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;S.flags.miraTipp=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=16;P.hp=16;})()')
        o=Image.new('RGB',(2400,1500))
        for n,key in enumerate(['0,1','-2,0','1,4','3,1','1,-1','3,-1']):
            cx,cy=key.split(',')
            await ev(f'S.area="over";S.cx={cx};S.cy={cy};loadScreen();S.cut=null;S.dialog=null;S.banner=null;S.ents=[];S.p.inv=999'); await pg.wait_for_timeout(400)
            pos=await ev('(()=>{const t=S.map.t;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(t[y][x]==="2")return [x,y];})()'); qx,qy=pos
            await ev(f'S.cut=null;S.dialog=null;S.banner=null;S.p.x={(qx+2)*16+6};S.p.y={(qy+1)*16-2};S.p.dir="left"'); await pg.wait_for_timeout(2600)
            await pg.screenshot(path='q.png'); im=Image.open('q.png').crop((200,0,1400,900))
            px=(qx*16+8)*1200/256; py=(qy*16-6+16)*900/208
            o.paste(im.crop((int(px-190),int(py-180),int(px+190),int(py+175))).resize((800,750),Image.NEAREST),((n%3)*800,(n//3)*750))
        o.save('/home/claude/ashfold/Vorschau-Feenquellen.png'); print('errors',errs); await b.close()
asyncio.run(main())
