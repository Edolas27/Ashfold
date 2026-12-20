import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(2000)
        d=await pg.evaluate('''(()=>{const o={};for(const k in SONGS)o[k]=SONGS[k];const use={};for(const [A,ar] of [[OVER,'over'],[DUN,'dun']])for(const k in A){const d=A[k],b=d.biome||(ar==='over'?'over':'ruine');const s=ar==='over'?(SONGS[b]?b:'over'):(SONGS[b]?b:'dun');(use[s]=use[s]||{})[ (BIO_DEF[b]&&BIO_DEF[b].name)||b ]=1;}return {songs:o,use,same:Object.keys(SONGS).filter(k=>Object.keys(SONGS).some(j=>j<k&&SONGS[j]===SONGS[k]))};})()''')
        json.dump(d,open('songs.json','w'));print(list(d['songs'].keys()));print({k:list(v.keys()) for k,v in d['use'].items()});print(d['same'],errs)
        # Titelmusik wird gesetzt?
        await pg.mouse.click(300,300); await pg.wait_for_timeout(600); print('titel',await pg.evaluate('[__game.G.mode,curSong]')); await b.close()
asyncio.run(main())
