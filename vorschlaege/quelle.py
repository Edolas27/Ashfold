import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;S.flags.miraTipp=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=16;P.hp=3;P.bottles=2;P.fairies=0;})()')
        fr=[]
        async def snap():
            await pg.screenshot(path='q.png'); fr.append(Image.open('q.png').crop((200,0,1400,900)))
        async def skip():
            for i in range(20):
                if await ev('!!(S.dialog||S.hold)'): await pg.keyboard.press('j')
                elif i>4: break
                await pg.wait_for_timeout(200)
        def zoom(im,px,py,w=150):
            cx=px*1200/256; cy=(py+16)*900/208
            return im.crop((int(cx-w),int(cy-w*0.94),int(cx+w),int(cy+w*0.94))).resize((800,750),Image.NEAREST)
        res=[]
        for key in ['0,1','1,4','3,1','1,-1','3,-1','-2,0']:
            cx,cy=key.split(',')
            await ev(f'S.area="over";S.cx={cx};S.cy={cy};loadScreen();S.cut=null;S.dialog=null;S.ents=[];S.p.inv=999;S.p.x=8;S.p.y=90'); await pg.wait_for_timeout(500); await ev('S.cut=null;S.dialog=null')
            pos=await ev('(()=>{const t=S.map.t;for(let y=0;y<12;y++)for(let x=0;x<16;x++)if(t[y][x]==="2")return [x,y,t[y][x-1],t[y][x+1],(t[y+1]||[])[x]];})()'); res.append((key,pos))
            if key=='0,1':
                qx,qy=pos[0],pos[1]
                await pg.wait_for_timeout(500); await snap()
                await ev(f'S.p.x={qx*16};S.p.y={(qy+2)*16-4};S.p.dir="up"'); await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(900); await pg.keyboard.up('ArrowUp')
                print('nach Laufen: hp',await ev('S.p.hp'),'cut',await ev('!!S.cut'),'pos',await ev('[S.p.x,S.p.y]')); await pg.wait_for_timeout(900); await snap()
                await pg.keyboard.press('j'); await pg.wait_for_timeout(1300); print('szene',await ev('S.cut&&[S.cut.id,S.cut.T,S.p.hp]')); await snap()
                for _ in range(40):
                    if not await ev('!!S.cut'): break
                    if await ev('S.cut.flug!=null') and len(fr)<4: await pg.wait_for_timeout(300); await snap()
                    await pg.wait_for_timeout(120)
                print('danach: hp',await ev('S.p.hp'),'feen',await ev('S.p.fairies'),'dialog',await ev('!!S.dialog'),'quelle',await ev('!!S.flags["spring:0,1"]')); await skip()
            else:
                await pg.wait_for_timeout(250); await snap()
        print('quellen',res)
        # Siegel: frisch besiegt (Erscheinen) in der Schmiede, dann Reise
        await ev('S.entry={area:"dun",cx:31,cy:2,x:120,y:150};S.area="dun";S.cx=32;S.cy=1;loadScreen();S.cut=null;S.dialog=null;S.p.inv=999;S.p.x=40;S.p.y=150'); await pg.wait_for_timeout(1500)
        await ev('S.cut=null;S.dialog=null;S.ents=[];S.items=[];S.shots=[];S.flags["clear:32,1"]=1'); await pg.wait_for_timeout(700)
        ruhig=0
        for _ in range(120):
            if await ev('!!(S.cut||S.dialog||S.hold)'): ruhig=0; await pg.keyboard.press('j')
            else:
                ruhig+=1
                if ruhig>8: break
            await pg.wait_for_timeout(250)
        await pg.wait_for_timeout(500); print('tpA',await ev('S.map._tpA!=null'),await ev('S.map.t.some(r=>r.includes("%"))')); await snap(); await pg.wait_for_timeout(1500)
        await ev('S.p.x=120;S.p.y=110;S.p.dir="up"'); await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(500); await pg.keyboard.up('ArrowUp'); await pg.wait_for_timeout(500)
        print('im Siegel: drin',await ev('siegelDrin(S.map)'),'raum',await ev('S.map.key'),'cut',await ev('S.cut&&[S.cut.id,S.cut.t]'),await ev('[S.p.x,S.p.y]')); await snap()
        await pg.keyboard.press('j'); await pg.wait_for_timeout(1100); print('reise',await ev('S.cut&&S.cut.id')); await snap(); await pg.wait_for_timeout(1700); print('raum',await ev('S.map.key'),await ev('[S.p.x,S.p.y]')); await pg.wait_for_timeout(250); await snap(); await skip()
        o=Image.new('RGB',(3200,2100))
        o.paste(fr[0].resize((1600,1200),Image.NEAREST),(0,0))
        o.paste(zoom(fr[1],qx*16+8,qy*16-6,110),(1600,0)); o.paste(zoom(fr[2],qx*16+8,qy*16+2,110),(2400,0))
        for i in range(5):
            k,pp=res[i+1]; o.paste(zoom(fr[4+i],pp[0]*16+8,pp[1]*16-6,150).resize((480,450)),(1600+(i%3)*533,750+(i//3)*450)) if False else None
        n=len(fr)
        tp=fr[n-4:]
        o.paste(zoom(fr[3],qx*16+8,qy*16+2,110).resize((640,600)),(1600,750))
        for i,f in enumerate(tp[:3]): o.paste(zoom(f,128,96,170).resize((640,600)),(2240 if i==0 else (i-1)*640+ (0),750 if i==0 else 1200)) if False else None
        o.paste(zoom(tp[0],128,96,150).resize((800,750)),(2400,750))
        o.paste(zoom(tp[1],128,96,150).resize((800,750)),(0,1350)) if False else None
        o2=Image.new('RGB',(3200,2250)); o2.paste(o.crop((0,0,3200,1500)),(0,0))
        o2.paste(zoom(tp[1],128,96,150),(0,1500)); o2.paste(zoom(tp[2],128,96,150),(800,1500)); o2.paste(tp[3].resize((1000,750),Image.NEAREST),(1600,1500))
        o2.paste(fr[4].resize((600,450),Image.NEAREST),(2600,1500)); o2.paste(fr[6].resize((600,450),Image.NEAREST),(2600,1800)) if False else None
        o2.save('/home/claude/ashfold/Vorschau-Quelle.png')
        o3=Image.new('RGB',(3000,450))
        for i in range(5): o3.paste(fr[4+i].resize((600,450),Image.NEAREST),(i*600,0))
        o3.save('/home/claude/test/quellen5.png'); print('errors',errs); await b.close()
asyncio.run(main())
