// Runs every example and checks that each step only uses boxes that exist on the page
const fs=require('fs');const path=require('path'),SRC=path.join(__dirname,'..','src');const files=['a_core.js','b_ch123.js','c_ch456.js','d_ch7.js','e_ch913.js'].map(f=>path.join(SRC,f));eval(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+';globalThis.T=T');
let bad=0;for(const t of T)for(const e of t.ex){let r,c=t.chk?t.chk(e[2]):'';if(c){bad++;console.log('CHK',t.id,e[1],c);continue}try{r=t.run(e[2])}catch(x){bad++;console.log('ERR',t.id,e[1],x.message,x.stack.split('\n')[1]);continue}
const L=[...r.html.matchAll(/data-c="([^"]+)"/g)].map(m=>m[1]),ids=new Set(L),b=new Set();if(ids.size!==L.length){bad++;console.log('DUP',t.id,e[1],L.filter((x,i)=>L.indexOf(x)!==i).slice(0,5))}
r.steps.forEach((s,i)=>{[...(s.src||[]),...(s.ans||[]),...Object.keys(s.set||{}),...(s.fly||[]).flatMap(f=>[f[0],f[1]])].forEach(q=>ids.has(String(q))||b.add(q));if(/undefined|NaN|\[object/.test(JSON.stringify(s)))b.add('UNDEF@'+i+JSON.stringify(s).slice(0,200))});
if(b.size)bad++;console.log([t.id,e[1],r.steps.length,r.ans,b.size?'BAD '+[...b].slice(0,6):''].join(' | '))}
console.log('problems:',bad);process.exitCode=bad?1:0;
