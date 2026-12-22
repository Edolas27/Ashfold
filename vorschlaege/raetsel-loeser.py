import asyncio,json
from collections import deque
from playwright.async_api import async_playwright
JS=r'''(()=>{newGame();__game.G.mode="play";S.cut=null;S.dialog=null;S.flags.schal=1;const out={};for(const k of Object.keys(DUN)){const [cx,cy]=k.split(",").map(Number);if(cx>=70)continue;const d=DUN[k];if(!d.rows.some(r=>r.indexOf("o")>=0))continue;S.area="dun";S.cx=cx;S.cy=cy;loadScreen();S.cut=null;S.dialog=null;const t=S.map.t;out[k]={rows:t.map(r=>r.join("")),fest:t.map(r=>r.map(c=>SOLID.has(c)?1:0).join("")),ents:S.ents.filter(e=>e.friendly).map(e=>[Math.round(e.x/16),Math.round(e.y/16)])};}return JSON.stringify(out)})()'''
def loese(rows,fest):
    Hh,Ww=12,16; plat=frozenset((x,y) for y in range(Hh) for x in range(Ww) if rows[y][x]=='u'); bl=frozenset((x,y) for y in range(Hh) for x in range(Ww) if rows[y][x]=='o'); fix0=frozenset((x,y) for y in range(Hh) for x in range(Ww) if rows[y][x]=='G')
    def frei(x,y,bl,gz): 
        if not(0<=x<Ww and 0<=y<Hh): return False
        if (x,y) in bl or (x,y) in gz: return False
        c=rows[y][x]
        if c in 'ou': return True
        return fest[y][x]=='0'
    def gebiet(s,bl,gz):
        seen={s}; q=[s]
        while q:
            x,y=q.pop()
            for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                n=(x+dx,y+dy)
                if n not in seen and frei(n[0],n[1],bl,gz): seen.add(n); q.append(n)
        return seen
    eing=[(x,y) for y in range(Hh) for x in range(Ww) if (x in(0,Ww-1) or y in(0,Hh-1)) and frei(x,y,bl,fix0)]
    eing+= [(x,y) for y in range(Hh) for x in range(Ww) if rows[y][x]=='e']
    res={}
    for s in eing:
        g0=gebiet(s,bl,fix0); key=min(g0)
        if key in res: continue
        import heapq,itertools
        cnt=itertools.count()
        def hh(b,gz):
            rest=plat-gz
            return sum(min(abs(x-px)+abs(y-py) for (x,y) in b) for (px,py) in rest) if rest and b else (0 if not rest else 999)
        start=(bl,frozenset(),key); Q=[(hh(bl,frozenset()),next(cnt),start,0)]; seen={start}; best=None; tot=0; ziele=set()
        while Q and tot<60000 and best is None:
            _,_,(b,gz,pk),dist=heapq.heappop(Q); tot+=1
            rest=plat-gz
            if not rest and best is None: best=dist
            if not rest: ziele.add((b,gz,pk)); continue
            g=gebiet(pk,b,gz|fix0)
            for (bx,by) in b:
                for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                    if (bx-dx,by-dy) not in g: continue
                    nx,ny=bx+dx,by+dy
                    if not(0<nx<15 and 0<ny<11): continue
                    if (nx,ny) in b or (nx,ny) in gz or (nx,ny) in fix0: continue
                    c=rows[ny][nx]
                    zielp=(nx,ny) in rest
                    if not(zielp or c=='_' or (c in 'o' ) or ((nx,ny) in plat and False)): continue
                    if c=='u' and not zielp: continue
                    nb=set(b); nb.discard((bx,by)); ngz=gz
                    if zielp: ngz=gz|{(nx,ny)}
                    else: nb.add((nx,ny))
                    nb=frozenset(nb); ng=gebiet((bx,by),nb,ngz|fix0); st=(nb,ngz,min(ng))
                    if st not in seen: seen.add(st); heapq.heappush(Q,(hh(nb,ngz)*3+dist+1,next(cnt),st,dist+1))
        # Sackgassen: Zustände, von denen kein Ziel mehr erreichbar ist, grob über Anteil
        res[key]=(best,len(seen),tot>=60000,len(g0))
    return res,len(plat),len(bl)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1600,'height':900})
        await pg.goto('file:///home/claude/ashfold/index.html'); await pg.wait_for_timeout(3000)
        R=json.loads(await pg.evaluate(JS)); await b.close()
    for k,v in R.items():
        res,np,nb=loese(v['rows'],v['fest'])
        print(k,'Platten',np,'Steine',nb); print('\n'.join('   '+r for r in v['rows']))
        for key,(best,n,cut,gr) in res.items(): print('   Eingang',key,'Gebiet',gr,'->', ('lösbar in %d Schüben'%best) if best is not None else 'NICHT LÖSBAR','| Zustände',n,'(abgebrochen)' if cut else '')
asyncio.run(main())
