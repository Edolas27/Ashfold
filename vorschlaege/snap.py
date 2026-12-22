import asyncio,json,sys,hashlib
from playwright.async_api import async_playwright
JS=r'''(()=>{const h=s=>{let a=5381;for(let i=0;i<s.length;i++)a=((a<<5)+a+s.charCodeAt(i))|0;return a;};const o={fn:{},welt:{},sonst:{}};
for(const k of NAMEN){let v;try{v=eval(k);}catch(e){o.fn[k]="FEHLT";continue;}o.fn[k]=typeof v==="function"?h(v.toString()):"kein:"+typeof v;}
newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.schal=1;S.flags.startOut=1;S.flags.dawn=1;S.p.sword=true;
for(const [ar,O] of [["over",OVER],["dun",DUN]])for(const k of Object.keys(O)){const [cx,cy]=k.split(",").map(Number);S.area=ar;S.cx=cx;S.cy=cy;try{loadScreen();}catch(e){o.welt[ar+k]="FEHLER "+e;continue;}S.cut=null;S.dialog=null;o.welt[ar+k]=h(S.map.t.map(r=>r.join("")).join("|")+"#"+S.ents.map(e=>e.type+":"+(e.v||"")+":"+Math.round(e.x)+":"+Math.round(e.y)+":"+e.hp).join(","));}
o.sonst.songs=Object.keys(SONGS).sort().join(",");o.sonst.obj=Object.keys(OBJ).sort().join("");o.sonst.cuts=Object.keys(CUTS).sort().join(",");o.sonst.quest=Object.keys(QUEST).sort().join(",");o.sonst.spr=Object.keys(SPR).sort().join(",");o.sonst.item=Object.keys(ITEMSPR).sort().join(",");
return JSON.stringify(o)})()'''
async def main():
    namen=json.load(open('/home/claude/acorn/namen.json'))
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(3500)
        r=await pg.evaluate(JS.replace('NAMEN',json.dumps(namen))); open(sys.argv[1],'w').write(r); d=json.loads(r); print(len(d['fn']),len(d['welt']),[k for k,v in d['fn'].items() if v=='FEHLT'][:8],errs); await b.close()
asyncio.run(main())
