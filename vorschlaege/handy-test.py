import asyncio,sys
from playwright.async_api import async_playwright
VW,VH=int(sys.argv[1]),int(sys.argv[2])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        cx=await b.new_context(viewport={'width':VW,'height':VH},has_touch=True,is_mobile=True,device_scale_factor=2); pg=await cx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(3200);ev=pg.evaluate
        cdp=await cx.new_cdp_session(pg)
        async def mitte(id):
            return await ev(f'(()=>{{const r=document.getElementById("{id}").getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,getComputedStyle(document.getElementById("{id}")).opacity,getComputedStyle(document.getElementById("{id}")).pointerEvents]}})()')
        async def tap(x,y,ms=90):
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]}); await pg.wait_for_timeout(ms); await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await pg.wait_for_timeout(160)
        async def tid(id,ms=90):
            m=await mitte(id); await tap(m[0],m[1],ms)
        async def spiel(x,y):   # Spielkoordinaten -> Bildschirm
            return await ev(f'(()=>{{const dpr=Math.min(devicePixelRatio,2);return [(({x})+PX0)*VS/dpr+VX/dpr,(({y}))*VS/dpr+VY/dpr]}})()')
        print('layout',await ev('[LAYOUT,BIGTXT]'))
        # 1 Titel
        await ev('(()=>{const s=JSON.stringify({v:1,p:{max:10,hp:10,sword:true,bow:true,arrows:20},flags:{startOut:1,dawn:1,schal:1,her1:1,halleTipp:1,"clear:10,1":1},visited:{},loc:{area:"over",cx:1,cy:2,x:120,y:100},time:5000});localStorage.setItem(SAVE_KEYS[1],s);})()'); await pg.wait_for_timeout(500)
        py=await ev('H-58'); a=await spiel(128,f'{py}-8+1*15+4')
        await tap(*a); s1=await ev('[TITLE.sel,__game.G.mode]'); await tap(*a); await pg.wait_for_timeout(1500); print('1 Titel: wählen',s1,'starten',await ev('[__game.G.mode,S.area,S.cx,S.cy]'))
        await ev('(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.fade=null;const F=S.flags;F.startOut=1;F.dawn=1;F.schal=1;F.her1=1;F.halleTipp=1;F.omaEltern=1;const P=S.p;P.sword=true;P.bow=true;P.arrows=20;S.area="over";S.cx=1;S.cy=2;loadScreen();S.cut=null;S.dialog=null;P.x=120;P.y=100;})()'); await pg.wait_for_timeout(500); await ev('S.cut=null;S.dialog=null')
        # 2 Stick
        st=await mitte('stick'); x0=await ev('S.p.x')
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':st[0],'y':st[1],'id':1}]}); await pg.wait_for_timeout(60)
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':st[0]+40,'y':st[1],'id':1}]}); await pg.wait_for_timeout(600); x1=await ev('S.p.x')
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':st[0],'y':st[1]-40,'id':1}]}); y0=await ev('S.p.y'); await pg.wait_for_timeout(500); y1=await ev('S.p.y')
        # gleichzeitig A drücken (Mehrfinger)
        A=await mitte('btnA'); await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':st[0],'y':st[1]-40,'id':1},{'x':A[0],'y':A[1],'id':2}]}); await pg.wait_for_timeout(120); sw=await ev('[S.p.atk,S.p.swing,S.p.sw,S.p.state].filter(v=>v!=null)')
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await pg.wait_for_timeout(400); x2=await ev('S.p.x'); await pg.wait_for_timeout(300)
        print('2 Stick: rechts',round(x1-x0,1),'hoch',round(y1-y0,1),'A dabei',sw,'steht danach still',round(await ev('S.p.x')-x2,2))
        # 3 A öffnet Text am Schild / Bewohner
        r=await ev('(()=>{const e=S.ents.find(e=>e.type==="folk"&&e.friendly);if(!e)return null;S.p.x=e.x;S.p.y=e.y+15;S.p.dir="up";return e.v})()'); await pg.wait_for_timeout(200); await tid('btnA'); await pg.wait_for_timeout(400); d1=await ev('!!S.dialog')
        n=0
        while await ev('!!S.dialog') and n<12: await tid('btnA'); await pg.wait_for_timeout(350); n+=1
        print('3 A spricht',r,d1,'A schliesst nach',n,'Tippern:',not await ev('!!S.dialog'))
        # Text durch Tippen aufs Spielfeld weiter?
        await ev('showMsg(["Eins.","Zwei."])'); await pg.wait_for_timeout(1200); t=await spiel(128,40); await tap(*t); await pg.wait_for_timeout(1200); i1=await ev('S.dialog&&S.dialog.idx'); await tap(*t); await pg.wait_for_timeout(600); print('  Tippen aufs Textfeld: Seite',i1,'danach offen',await ev('!!S.dialog')); await ev('S.dialog=null')
        # 4 B und ⇄
        await ev('S.p.x=120;S.p.y=100;S.p.dir="down";S.p.hook=true;S.p.bombBag=true;S.p.bombs=5;S.p.bsel="bow"'); a0=await ev('S.p.arrows'); await tid('btnB',250); await pg.wait_for_timeout(500); a1=await ev('S.p.arrows'); b0=await ev('S.p.bsel'); await tid('btnC'); await pg.wait_for_timeout(300); b1=await ev('S.p.bsel'); await tid('btnC'); print('4 B schiesst',a0,'->',a1,' ⇄ wechselt',b0,'->',b1,'->',await ev('S.p.bsel'))
        # 5 Pause
        await tid('btnP'); await pg.wait_for_timeout(400); m1=await ev('__game.G.mode'); i0=await ev('G.inv==null?1:G.inv')
        st=await mitte('stick'); await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':st[0],'y':st[1],'id':1}]}); await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':st[0]+40,'y':st[1],'id':1}]}); await pg.wait_for_timeout(250); await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await pg.wait_for_timeout(250); i1=await ev('G.inv')
        await tid('btnC'); await pg.wait_for_timeout(250); pg1=await ev('G.invPage'); await tid('btnC'); await pg.wait_for_timeout(250)
        # Feld direkt antippen
        f=await spiel(15+3*20+8,'Math.max(0,Math.round((H-192)/2))+38+8'); await tap(*f); await pg.wait_for_timeout(250); i2=await ev('G.inv')
        print('5 Pause',m1,'Stick wählt',i0,'->',i1,' ⇄ Seite',pg1,' Feld antippen ->',i2)
        q=await spiel(225,'Math.max(0,Math.round((H-192)/2))+27'); await tap(*q); await pg.wait_for_timeout(400); n1=await ev('G.notiz'); await tid('btnA'); await pg.wait_for_timeout(350); n2=await ev('G.notizS'); await tid('btnA'); await pg.wait_for_timeout(350); n3=await ev('G.notizS'); await tap(*q); await pg.wait_for_timeout(350); print('  Notizbuch auf',n1,'A blättert',n2,n3,'zu',await ev('G.notiz'),await ev('__game.G.mode'))
        e=await spiel(40,'Math.max(0,Math.round((H-192)/2))+10'); await tap(*e); await pg.wait_for_timeout(400); o1=await ev('!!window.EINST_OFFEN'); 
        zu=await mitte('eiZu'); r2=await mitte('eiR2'); await tap(r2[0],r2[1]); await pg.wait_for_timeout(200); tab=await ev('getComputedStyle(document.getElementById("eiZu")).display'); zu=await mitte('eiZu'); await tap(zu[0],zu[1]); await pg.wait_for_timeout(300); print('  Einstellungen auf',o1,'Reiter/Fertig sichtbar',tab,'zu',not await ev('!!window.EINST_OFFEN'),'Modus',await ev('__game.G.mode'))
        await tid('btnP'); await pg.wait_for_timeout(300); print('  II schliesst Pause:',await ev('__game.G.mode'))
        # 6 Laden
        await ev('S.p.rupees=500;S.cut=null;S.dialog=null;window.GEK=null;menuOpen("Test",()=>[{id:"a",name:"Eins",price:10},{id:"b",name:"Zwei",price:20},{id:"c",name:"Drei",price:30}],r=>{window.GEK=r.id;return "ok";})'); await pg.wait_for_timeout(300)
        n=3;h=34+n*12+24; f=await spiel(128,f'HUDH+Math.round((PH-{h})/2)+20+2*12+4'); await tap(*f); await pg.wait_for_timeout(250); s=await ev('S.menu&&S.menu.sel'); await tap(*f); await pg.wait_for_timeout(250); g1=await ev('window.GEK'); await tid('btnB'); await pg.wait_for_timeout(300); print('6 Laden: Zeile antippen wählt',s,'nochmals kauft',g1,'B schliesst',not await ev('!!S.menu'))
        # 7 Game Over
        await ev('__game.G.mode="over"'); await pg.wait_for_timeout(500); kn=await mitte('btnA'); t=await spiel(128,100); await tap(*t); await pg.wait_for_timeout(1200); print('7 Game Over: Knopf A sichtbar',kn[3],kn[4],' Tippen ->',await ev('__game.G.mode'))
        # 8 Ende
        await ev('S.cut=null;S.fade=null;S.dialog=null;__game.G.mode="end";G.ngpAsk=0'); await pg.wait_for_timeout(500); ka=await mitte('btnA'); kb=await mitte('btnB'); t=await spiel(128,100)
        await tap(*t); await pg.wait_for_timeout(300); e1=await ev('[__game.G.mode,G.ngpAsk]'); await tid('btnA'); await pg.wait_for_timeout(300); e2=await ev('[__game.G.mode,G.ngpAsk]'); await tid('btnB'); await pg.wait_for_timeout(400); print('8 Ende: Knöpfe A/B',ka[3:],kb[3:],' Tippen aufs Bild ->',e1,' Knopf A ->',e2,' Knopf B ->',await ev('__game.G.mode'))
        print(errs); await b.close()
asyncio.run(main())
