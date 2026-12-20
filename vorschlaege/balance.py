import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2200);ev=pg.evaluate
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.startOut=1;S.flags.dawn=1;S.flags.miraTipp=1;for(let i=0;i<7;i++)S.flags["tor:"+i]=1;const P=S.p;P.sword=true;P.max=40;P.hp=40;})()')
        async def go(area,key):
            cx,cy=key.split(',')
            await ev(f'(()=>{{S.cut=null;S.area="{area}";S.cx={cx};S.cy={cy};loadScreen();S.dialog=null;S.banner=null;S.p.inv=999;S.p.x=120;S.p.y=150;}})()')
        # 1) Bosse: Treffer bis tot, je Schwertstufe
        for key in ['1,0','10,1','22,1','32,1','42,1','52,1','61,0']:
            res=[]
            for lv in [1,2,3]:
                await ev('for(const k in S.flags)if(k.indexOf("clear:")===0||k.indexOf("boss")===0)delete S.flags[k]')
                await go('dun',key); await pg.wait_for_timeout(1600)
                n=0;last=0
                for i in range(60):
                    await ev('S.cut=null;S.dialog=null;S.hold=null;S.p.inv=999;S.p.hp=40')
                    st=await ev(f'(()=>{{const e=S.ents.find(e=>BOSS_T[e.type]&&!e.dead);if(!e||e.hp<=0)return "tot";if(e.type==="dragon"||e.type==="drache")return "drache";const h=e.hp;e.inv=0;damageEnemy(e,{lv},"sword");if(e.hp>=h&&e.hp>0){{let d={lv};if((e.hitsN||0)<bossHits(e)-1&&d>=e.hp)d=Math.max(0.05,e.hp-0.05);e.hp-=d;}}return "hit";}})()')
                    if st in('tot','drache'): last=st;break
                    if st=='hit': n+=1
                    await pg.wait_for_timeout(150)
                res.append((n,last))
            print('boss',key,await ev('S.map.def.bossName||S.map.def.boss'),res)
        # 3) Gegnerwerte
        print('gegner',await ev('''(()=>{S.area="over";S.cx=3;S.cy=0;loadScreen();const o={};for(const [n,f] of [["glutling",()=>glutNew(5,5)],["swurm",()=>wurmNew(6,6)]]){const e=f();o[n]=[e.hp,e.dmg];}skrWelle();const k=S.ents.find(e=>e.type==="skraehe");o.skraehe=[k.hp,k.dmg];return o;})()'''))
        print('lampen',await ev('[KL_BURN,typeof KL_LAMP!=="undefined"?KL_LAMP:null]'))
        print('errors',errs[:5]); await b.close()
asyncio.run(main())
