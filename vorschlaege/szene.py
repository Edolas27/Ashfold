import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=40;P.hp=40;})()')
        # Laufgeschwindigkeit
        await ev('S.area="over";S.cx=3;S.cy=2;loadScreen();S.cut=null;S.dialog=null;S.ents=[];S.p.x=30;S.p.y=100'); await pg.wait_for_timeout(500); await ev('S.cut=null;S.dialog=null')
        x0=await ev('S.p.x'); await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(1000); x1=await ev('S.p.x'); await pg.keyboard.up('ArrowRight'); print('tempo px/s',x1-x0)
        fr=[]
        async def shots(cid,n=4,dt=1300):
            for i in range(n):
                await pg.wait_for_timeout(dt); await pg.screenshot(path='q.png'); fr.append(Image.open('q.png').crop((200,0,1400,900)).resize((600,450)))
            print(cid,await ev('S.cut&&[S.cut.id,S.cut.t]'))
        k=await ev('Object.keys(OVER).find(k=>(OVER[k].folk||[]).some(f=>f[4]==="brenna"))'); print('brenna',k); cx,cy=k.split(',')
        await ev(f'S.area="over";S.cx={cx};S.cy={cy};loadScreen();S.dialog=null;S.cut=null;S.p.shards=3;const e=S.ents.find(e=>e.quest==="brenna");S.p.x=e.x;S.p.y=e.y+18;startCut("schmieden",{{e,fn:()=>{{}}}})')
        await shots('schmieden')
        await ev('S.cut=null;S.dialog=null;S.area="dun";S.cx=61;S.cy=0;loadScreen();S.dialog=null;S.cut=null;S.p.inv=999'); await pg.wait_for_timeout(1500)
        await ev('S.cut=null;S.dialog=null;const b=S.ents.find(e=>e.type==="malgrim");b.phase=1;'); await pg.wait_for_timeout(200)
        await shots('drache')
        o=Image.new('RGB',(2400,900))
        for i,f in enumerate(fr): o.paste(f,((i%4)*600,(i//4)*450))
        o.save('szene.png'); print('errors',errs); await b.close()
asyncio.run(main())
