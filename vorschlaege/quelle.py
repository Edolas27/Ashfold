import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;S.flags.miraTipp=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=12;P.hp=3;P.bottles=1;P.fairies=0;})()')
        fr=[]
        async def snap(zoom=None):
            await pg.screenshot(path='q.png'); im=Image.open('q.png')
            if zoom:
                x,y=zoom; sc=900/208; cx=200+ (x*16+8)*sc*(1200/ (256*sc)) if False else None
            fr.append(im.crop((200,0,1400,900)))
        async def skip():
            for i in range(20):
                if await ev('!!(S.dialog||S.hold)'): await pg.keyboard.press('j')
                elif i>4: break
                await pg.wait_for_timeout(200)
        await ev('S.area="over";S.cx=0;S.cy=1;loadScreen();S.cut=null;S.dialog=null;S.ents=[];S.p.inv=999'); await pg.wait_for_timeout(600); await ev('S.cut=null;S.dialog=null')
        pos=await ev('(()=>{const t=S.map.t;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(t[y][x]==="2")return [x,y];})()'); print('quelle',pos); qx,qy=pos
        # von unten dagegenlaufen: darf nichts auslösen
        await ev(f'S.p.x={qx*16};S.p.y={(qy+2)*16-4};S.p.dir="up"'); await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(900); await pg.keyboard.up('ArrowUp')
        print('nach Laufen: hp',await ev('S.p.hp'),'dialog',await ev('!!S.dialog'),'pos',await ev('[S.p.x,S.p.y]')); await pg.wait_for_timeout(300); await snap()
        await ev(f'S.p.x={(qx+2)*16};S.p.y={qy*16-4};S.p.dir="left"'); await pg.wait_for_timeout(250); await snap(); await ev(f'S.p.x={qx*16};S.p.y={(qy+1)*16-4};S.p.dir="up"'); await pg.wait_for_timeout(100)
        await pg.keyboard.press('j'); await pg.wait_for_timeout(350); print('nach J: hp',await ev('S.p.hp'),'feen',await ev('S.p.fairies'),'dialog',await ev('!!S.dialog')); await snap(); await skip()
        # Teleporter
        await ev('S.flags["clear:10,1"]=1;S.entry={area:"dun",cx:11,cy:2,x:120,y:150};S.area="dun";S.cx=10;S.cy=1;loadScreen();S.cut=null;S.dialog=null;S.ents=[];S.items=[];S.p.inv=999;S.p.x=7*16;S.p.y=4*16-4'); await pg.wait_for_timeout(900); await ev('S.cut=null;S.dialog=null')
        pp=await ev('(()=>{const t=S.map.t;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(t[y][x]==="%")return [x,y];})()'); print('teleporter',pp,'kael',await ev('[S.p.x,S.p.y]'),'raum',await ev('S.map.key'))
        px,py=pp; await ev(f'S.p.x={px*16};S.p.y={(py+2)*16-4};S.p.dir="up"'); await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(900); await pg.keyboard.up('ArrowUp'); await pg.wait_for_timeout(200)
        print('nach Laufen: raum',await ev('S.map.key'),'fade',await ev('!!S.fade')); await snap()
        await pg.keyboard.press('j'); await pg.wait_for_timeout(1800); await skip(); print('nach J: raum',await ev('S.map.key'))
        def zoom(im,tx,ty):
            cx=(tx*16+8)*1200/256; cy=((ty*16+2)+16)*900/208
            return im.crop((int(cx-120),int(cy-130),int(cx+120),int(cy+95))).resize((800,750),Image.NEAREST)
        o=Image.new('RGB',(2400,1350)); o.paste(fr[0].resize((800,600),Image.NEAREST),(0,0)); o.paste(fr[2].resize((800,600),Image.NEAREST),(800,0)); o.paste(fr[3].resize((800,600),Image.NEAREST),(1600,0))
        o.paste(zoom(fr[0],qx,qy),(0,600)); o.paste(zoom(fr[1],qx,qy),(800,600)); o.paste(zoom(fr[3],px,py),(1600,600))
        o.save('/home/claude/ashfold/Vorschau-Quelle.png'); print('errors',errs); await b.close()
asyncio.run(main())
