// Entfernt oberste Deklarationen, deren Name sonst nirgends im Quelltext vorkommt (nur mit 'los' wird geschrieben).
const fs=require('fs'),acorn=require('acorn'),dir='/home/claude/ashfold-src/src';const W=process.argv.slice(3),los=process.argv[2]==='los';
for(const f of fs.readdirSync(dir).sort()){if(!f.endsWith('.js'))continue;let s=fs.readFileSync(dir+'/'+f,'utf8');const a=acorn.parse(s,{ecmaVersion:2022,sourceType:'script',allowReturnOutsideFunction:true});const cuts=[];
  for(const n of a.body){if(n.type==='FunctionDeclaration'&&W.includes(n.id.name))cuts.push([n.start,n.end,n.id.name,'/* aufgeräumt 22.12. abends: unbenutzte Funktion '+n.id.name+'() entfernt */']);
    if(n.type==='VariableDeclaration'){const ds=n.declarations,weg=ds.filter(d=>d.id.type==='Identifier'&&W.includes(d.id.name));if(!weg.length)continue;
      if(weg.length===ds.length){cuts.push([n.start,n.end,weg.map(d=>d.id.name).join('+'),'']);continue;}
      const bleibt=ds.filter(d=>!weg.includes(d));cuts.push([ds[0].start,ds[ds.length-1].end,weg.map(d=>d.id.name).join('+'),bleibt.map(d=>s.slice(d.start,d.end)).join(',')]);}}
  cuts.sort((x,y)=>y[0]-x[0]);for(const [st,en,nm,rep] of cuts){console.log(f,nm,JSON.stringify(s.slice(st,en).slice(0,110)));s=s.slice(0,st)+rep+s.slice(en);}
  if(los&&cuts.length)fs.writeFileSync(dir+'/'+f,s);}
