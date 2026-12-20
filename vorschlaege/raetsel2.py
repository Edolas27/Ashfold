import asyncio
from collections import deque
from playwright.async_api import async_playwright
from PIL import Image
def bfs():
    ops=[(1,1,0),(0,1,1),(1,0,1)];d={(0,0,0):[]};q=deque([(0,0,0)])
    while q:
        s=q.popleft()
        for i,o in enumerate(ops):
            n=tuple((a+b)%3 for a,b in zip(s,o))
            if n not in d: d[n]=d[s]+[i];q.append(n)
    return d[(0,1,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;S.flags.miraTipp=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=40;P.hp=40;})()')
        async def go(key,x,y):
            cx,cy=key.split(',')
            await ev(f'(()=>{{S.cut=null;S.area="dun";S.cx={cx};S.cy={cy};loadScreen();S.dialog=null;S.banner=null;S.ents=[];S.p.inv=999;S.p.x={x};S.p.y={y};}})()'); await pg.wait_for_timeout(700); await ev('S.cut=null;S.dialog=null')
        async def skip(n=8):
            for i in range(n*3):
                if await ev('!!(S.dialog||S.hold)'): await pg.keyboard.press('j')
                elif i>5: break
                await pg.wait_for_timeout(180)
        fr=[]
        async def snap():
            await pg.screenshot(path='q.png'); fr.append(Image.open('q.png').crop((200,0,1400,900)).resize((600,450),Image.NEAREST))
        # Ruine: Zugang und echter Schiebeversuch
        print('tür 0,1',await ev('DUN["0,1"].doors'),'karte',await ev('!!DUN["0,0"]'))
        await go('0,0',120,150); await snap()
        await ev('S.p.x=3*16;S.p.y=3*16-4;S.p.dir="right"'); await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(1500); await pg.keyboard.up('ArrowRight'); print('geschoben',await ev('[S.map.t[3][4],S.map.t[3][5],S.map.t[3][6]]'))
        await ev('S.p.x=5*16;S.p.y=2*16-6;S.p.dir="down"'); await pg.keyboard.down('ArrowDown'); await pg.wait_for_timeout(2600); await pg.keyboard.up('ArrowDown'); print('spalte 5',await ev('[3,4,5,6,7].map(y=>S.map.t[y][5]).join("")'),await ev('[3,4,5,6,7].map(y=>S.map.t[y][6]).join("")'))
        await ev('(()=>{const m=S.map;for(let y=1;y<11;y++)for(let x=1;x<15;x++)if(m.t[y][x]==="o")m.t[y][x]="_";m.t[6][5]="o";m.t[4][8]="o";})()'); await pg.wait_for_timeout(300); print('zwei',await ev('!!S.flags["lit:0,0"]'))
        await ev('S.map.t[6][11]="o"'); await pg.wait_for_timeout(400); await skip(); print('drei',await ev('[!!S.flags["lit:0,0"],S.map.t[9][8]]')); await ev('S.p.x=120;S.p.y=150'); await pg.wait_for_timeout(300); await snap()
        await ev('S.p.x=8*16;S.p.y=10*16-4;S.p.dir="up";tryInteract()'); await pg.wait_for_timeout(600); await skip(); print('stahl',await ev('(S.p.mats||{}).stahl'))
        # Mühle
        print('tür 11,3',await ev('DUN["11,3"].doors'))
        await go('12,3',30,70); await snap(); sol=bfs(); print('lösung',sol)
        hx=[3,8,12]
        for k,i in enumerate(sol):
            await ev('S.p.x=30;S.p.y=80'); await pg.wait_for_timeout(200); await ev(f'S.p.x={hx[i]*16};S.p.y={3*16+12}'); await pg.wait_for_timeout(300)
            if k==2: await snap()
        await skip(); print('stand',await ev('S.map._sl'),'gelöst',await ev('!!S.flags["lit:12,3"]'),await ev('[S.map.t[7][7],S.map.t[8][8],S.map.t[10][8]]'))
        await ev('S.p.x=120;S.p.y=60'); await pg.keyboard.down('ArrowDown'); await pg.wait_for_timeout(1800); await pg.keyboard.up('ArrowDown'); print('über den Steg',await ev('S.p.y')); await snap()
        await go('12,3',30,70); print('wieder',await ev('[S.map._sl,S.map.t[7][7]]'))
        # Höhle: Melodie
        print('tür 21,0',await ev('DUN["21,0"].doors'))
        await go('20,0',120,100); kp=[[3,6],[5,3],[8,2],[11,3],[13,6]]
        async def hit(n):
            x,y=kp[n]; await ev(f'S.p.x={x*16};S.p.y={(y+1)*16-4};S.p.dir="up"'); await pg.wait_for_timeout(120); await pg.keyboard.press('j'); await pg.wait_for_timeout(330)
        for r in range(3):
            for _ in range(80):
                if await ev('S.map._mel.ph')=='ein': break
                await pg.wait_for_timeout(150)
                if r==1 and _==8: await snap()
            seq=await ev('S.map._mel.seq')
            if r==0:
                await hit((seq[0]+1)%5); print('falsch ->',await ev('S.map._mel.ph'))
                for _ in range(80):
                    if await ev('S.map._mel.ph')=='ein': break
                    await pg.wait_for_timeout(150)
            for n in seq: await hit(n)
            print('runde',r,seq,await ev('[S.map._mel.runde,S.map._mel.ph]'))
        await skip(); print('höhle',await ev('[!!S.flags["lit:20,0"],S.map.t[9][7],S.map.t[6][3]]')); await ev('S.p.x=120;S.p.y=100'); await pg.wait_for_timeout(300); await snap()
        # Schmiede: Lore
        print('tür 31,0',await ev('DUN["31,0"].doors'))
        await go('32,0',30,90); await pg.wait_for_timeout(300)
        gut=[]
        for k in range(8):
            st=[k&1,(k>>1)&1,(k>>2)&1]; r=await ev(f'loreLauf(S.map,{st})')
            if r['ziel']: gut.append(st)
            print(st,r['ziel'],len(r['weg']),r['weg'][-1])
        print('richtig',gut); hb=[[7,5],[9,10],[14,6],[3,1]]
        async def lev(i):
            await ev('S.p.x=110;S.p.y=100'); await pg.wait_for_timeout(150); hx,hy=hb[i]; await ev(f'S.p.x={hx*16};S.p.y={hy*16+12}'); await pg.wait_for_timeout(250); await ev('S.p.x=110;S.p.y=100'); await pg.wait_for_timeout(100)
        await snap(); await lev(3); await pg.wait_for_timeout(900); await snap(); await pg.wait_for_timeout(1500); print('falsch: gelöst',await ev('!!S.flags["lit:32,0"]'),'lore weg',await ev('S.map._ba.lore===null'))
        for i in range(3):
            if gut[0][i]: await lev(i)
        print('weichen',await ev('S.map._ba.st')); await lev(3); await pg.wait_for_timeout(2500); await snap(); await pg.wait_for_timeout(3500); await skip(); print('schmiede',await ev('[!!S.flags["lit:32,0"],S.map.t[7][7]]')); await pg.wait_for_timeout(300); await snap()
        # Frostbau: Lasten
        fr.clear(); print('tür 41,0',await ev('DUN["41,0"].doors'))
        await go('40,0',120,150); await ev('S.p.fire=true;S.p.bsel="fire";S.p.magic=99;S.p.mp=99'); bl=[[3,3],[6,5],[9,3],[12,5],[8,7]]; nn=[3,5,1,4,2]
        async def feuer(k):
            x,y=bl[k]; await ev(f'S.p.x={x*16};S.p.y={(y+2)*16-4};S.p.dir="up";S.p.fireCd=0;MOUSE.aim=null;useFire()'); await pg.wait_for_timeout(700)
        await snap(); await feuer(2); print('eins',await ev('S.map._la.i'),await ev('S.map.t[3][9]'))
        await feuer(0); print('falsch',await ev('S.map._la.i'),await ev('S.map.t[3][9]'))
        for n in range(1,6):
            await feuer(nn.index(n))
            if n==3: await snap()
        await skip(); print('frost',await ev('[S.map._la.i,!!S.flags["lit:40,0"],S.map.t[9][8]]')); await ev('S.p.x=30;S.p.y=100'); await pg.wait_for_timeout(300); await snap()
        # Aschethron: drei Siegel
        print('tür 61,2',await ev('DUN["61,2"].doors'))
        await go('60,2',200,90); await pg.wait_for_timeout(300); await snap()
        async def push(px,py,d,key,ms):
            await ev(f'S.p.x={px};S.p.y={py};S.p.dir="{d}"'); await pg.keyboard.down(key); await pg.wait_for_timeout(ms); await pg.keyboard.up(key); await pg.wait_for_timeout(250)
        await push(6*16,7*16-4,'left','ArrowLeft',1000); print('stein',await ev('[1,2,3,4,5].map(x=>S.map.t[7][x]).join("")'))
        await push(3*16,8*16-4,'up','ArrowUp',1000); print('stein',await ev('[4,5,6,7].map(y=>S.map.t[y][3]).join("")'),'siegel',await ev('S.map._pr.siegel'))
        if await ev('S.map._pr.siegel')==0:
            await ev('(()=>{const m=S.map;for(let y=1;y<11;y++)for(let x=1;x<15;x++)if(m.t[y][x]==="o")m.t[y][x]="_";m.t[5][3]="o";})()'); await pg.wait_for_timeout(300); print('gesetzt, siegel',await ev('S.map._pr.siegel'))
        await snap()
        async def lev(i):
            hx=[7,9][i]; await ev('S.p.x=120;S.p.y=110'); await pg.wait_for_timeout(150); await ev(f'S.p.x={hx*16};S.p.y={2*16+12}'); await pg.wait_for_timeout(250)
        for i in [0,0,1]: await lev(i)
        await ev('S.p.x=120;S.p.y=110'); print('pegel',await ev('[S.map._pr.lv,S.map._pr.siegel]'))
        for _ in range(80):
            if await ev('S.map._pr.ph')=='ein': break
            await pg.wait_for_timeout(150)
            if _==9: await snap()
        seq=await ev('S.map._pr.seq'); kk=[[12,2],[13,5],[12,9]]
        for n in seq:
            x,y=kk[n]; await ev(f'S.p.x={x*16};S.p.y={(y+1)*16-4};S.p.dir="up"'); await pg.wait_for_timeout(120); await pg.keyboard.press('j'); await pg.wait_for_timeout(330)
        await skip(); print('thron',seq,await ev('[S.map._pr.siegel,!!S.flags["lit:60,2"],S.map.t[9][8]]')); await ev('S.p.x=120;S.p.y=110'); await pg.wait_for_timeout(300); await snap()
        o=Image.new('RGB',(1800,1350))
        for i,f in enumerate(fr[:9]): o.paste(f,((i%3)*600,(i//3)*450))
        o.save('/home/claude/ashfold/Vorschau-Raetsel2.png'); print('errors',errs); await b.close()
asyncio.run(main())
