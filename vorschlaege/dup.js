// Sucht Funktionen, die auf oberster Ebene mehrfach deklariert sind. In einem einzigen Skript gilt nur die letzte; die früheren sind toter Code.
const fs=require('fs'),path=require('path'),acorn=require('acorn');
const dir='/home/claude/ashfold-src/src',files=fs.readdirSync(dir).sort();
const decl={},stat={parseFail:[]};let total=0;
for(const f of files){if(!f.endsWith('.js'))continue;const src=fs.readFileSync(path.join(dir,f),'utf8');let ast;
  try{ast=acorn.parse(src,{ecmaVersion:2022,sourceType:'script',allowReturnOutsideFunction:true});}catch(e){stat.parseFail.push(f+': '+e.message);continue;}
  for(const n of ast.body)if(n.type==='FunctionDeclaration'){(decl[n.id.name]=decl[n.id.name]||[]).push({f,start:n.start,end:n.end,len:n.end-n.start});total++;}}
const dups=Object.entries(decl).filter(([k,v])=>v.length>1);let bytes=0,cnt=0;const plan={};
for(const [k,v] of dups){for(const d of v.slice(0,-1)){bytes+=d.len;cnt++;(plan[d.f]=plan[d.f]||[]).push({name:k,start:d.start,end:d.end});}}
console.log('Funktionen oben:',total,'mehrfach:',dups.length,'tote Fassungen:',cnt,'Zeichen:',bytes,'Parsefehler:',stat.parseFail);
if(process.argv[2]==='plan')fs.writeFileSync('/home/claude/acorn/plan.json',JSON.stringify(plan));
if(process.argv[2]==='liste')for(const [k,v] of dups)console.log(k,v.map(d=>d.f.slice(0,14)).join(' > '));
