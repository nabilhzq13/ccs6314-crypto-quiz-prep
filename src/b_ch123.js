/* ================= Chapter 1 ================= */
topic({id:'keys',ch:1,t:'Number of keys needed',src:'Tutorial 1, Q9 and Q10',
 how:['Symmetric, everyone talks to everyone: one shared key per pair, n(n − 1) ÷ 2 keys.','Symmetric through one trusted person: one key per person, n keys.','Asymmetric: each person has 1 public and 1 private key, 2n keys.'],
 in:[['n','People (n)','n']],ex:[['Tutorial 1','11 cricket players',{n:11}],['Not in slides','5 people',{n:5}]],
 chk:v=>v.n<2||v.n>16?'Use 2 to 16 people so the picture stays readable.':'',
 run({n}){
  const P=range(0,n-1).map(i=>[150+118*Math.sin(2*Math.PI*i/n),140-118*Math.cos(2*Math.PI*i/n)]);
  const svg=(m,c)=>{let l='';for(let i=0;i<=m;i++)for(let j=i+1;j<n;j++)l+=`<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}" class="${i===m&&!c?'hotl':''}"/>`;
   return`<svg viewBox="0 0 300 280" class="net">${l}${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="15" class="${i===m&&!c?'hotc':''}"/><text x="${p[0]}" y="${p[1]+5}">${i+1}</text>`).join('')}</svg>`};
  const hub=`<svg viewBox="0 0 300 280" class="net">${P.map(p=>`<line x1="150" y1="140" x2="${p[0]}" y2="${p[1]}" class="hotl"/>`).join('')}${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="15"/><text x="${p[0]}" y="${p[1]+5}">${i+1}</text>`).join('')}<circle cx="150" cy="140" r="30" class="hotc"/><text x="150" y="145">coach</text></svg>`;
  const s=[st(`Draw the ${n} people. A line between two people is one shared secret key.`,{part:'Symmetric',set:{net:svg(-1),cnt:0}})];let c=0;
  for(let i=0;i<n-1;i++){c+=n-1-i;s.push(st(`Person ${i+1} still needs a key with ${n-1-i} other ${n-1-i>1?'people':'person'}. Total so far: ${c}.`,{set:{net:svg(i),cnt:c}}))}
  const k=n*(n-1)/2;
  s.push(st('Add them up. This is the same as the formula n(n − 1) ÷ 2.',{set:{net:svg(n-2,1),f1:k},ans:['f1'],w:`${range(1,n-1).reverse().join(' + ')} = n(n − 1) ÷ 2 = ${n} × ${n-1} ÷ 2 = <b>${k} keys</b>`}));
  s.push(st('Now everybody trusts the coach. A message goes to the coach first, so each player only shares one key, with the coach.',{part:'With the coach',set:{net:hub,cnt:n,f2:n},ans:['f2'],w:`One key per player with the coach = <b>${n} keys</b>`}));
  s.push(st('Asymmetric (Q10): nobody shares a key. Each player makes one public key and one private key.',{part:'Asymmetric',set:{net:svg(-1),cnt:2*n,f3:2*n},ans:['f3'],w:`${n} public + ${n} private = 2 × ${n} = <b>${2*n} keys</b> (${n} key pairs)`}));
  s.push(st('Asymmetric through the coach: the coach also needs a key pair, because players encrypt to the coach.',{set:{f4:2*n+2},ans:['f4'],w:`(${n} players + 1 coach) × 2 = <b>${2*n+2} keys</b> (${n+1} key pairs)`}));
  return{html:row(`<div data-c="net" class="netw"></div>`,`<div class="col">${bx('cnt','Keys so far')}${bx('f1','Symmetric, everyone')}${bx('f2','Symmetric, coach')}${bx('f3','Asymmetric')}${bx('f4','Asymmetric, coach')}</div>`),steps:s,ans:`${k}|${n}|${2*n}`}}});

/* ================= Chapter 2 ================= */
topic({id:'mod',ch:2,t:'Modulo and divisibility',src:'Chapter 2, slides 6, 7 and 33 to 36. Tutorial 2, Q1',
 how:['Write a = n(q) + r, with 0 ≤ r < n.','The answer of a mod n is the remainder r.','If r is negative, trade in one round: add n to r and take 1 from q.','If r = 0 then n | a (n divides a). If not, n ∤ a.'],
 in:[['a','a','n'],['n','n','n']],
 ex:[['Lecture','27 mod 5',{a:27,n:5}],['Lecture','36 mod 12',{a:36,n:12}],['Lecture','−18 mod 14',{a:-18,n:14}],['Lecture','−7 mod 10',{a:-7,n:10},'Slide 36 starts with a = −3 and then works on −7. The working for −7 is the one shown here.'],['Tutorial 2','−78 mod 13',{a:-78,n:13}],['Tutorial 2','0 mod 13',{a:0,n:13}],['Tutorial 2','150 mod 15',{a:150,n:15}],['Tutorial 2','−66 mod 33',{a:-66,n:33}],['Tutorial 2','5 | 26 ?',{a:26,n:5}],['Tutorial 2','3 | 123 ?',{a:123,n:3}],['Tutorial 2','27 ∤ 127 ?',{a:127,n:27}],['Tutorial 2','15 ∤ 21 ?',{a:21,n:15}]],
 chk:v=>v.n<1?'n must be bigger than 0.':'',
 run({a,n}){const r=md(a,n),q=Math.floor(a/n),tq=Math.trunc(a/n),tr=a-tq*n,s=[];
  s.push(st('Write the division relation a = n(q) + r.',{set:{a:N(a),n},w:`${N(a)} mod ${n}`}));
  s.push(st(`Divide and keep the whole number: ${N(a)} ÷ ${n} = ${N(+(a/n).toFixed(2))}, so take q = ${N(tq)}.`,{src:['a','n'],set:{q:N(tq)}}));
  s.push(st(`What is left is the remainder: ${N(a)} − ${n} × ${tq<0?`(${N(tq)})`:tq} = ${N(tr)}.`,{src:['a','n','q'],fly:[['q','r',0]],set:{r:N(tr)},w:`${N(a)} = ${n}(${N(tq)}) ${tr<0?'−':'+'} ${Math.abs(tr)}`}));
  if(tr<0)s.push(st(`The remainder cannot be negative. Trade in one round: r = ${N(tr)} + ${n} = ${r}, and q goes down by 1 to ${N(q)}.`,{src:['n','r'],fly:[['n','r',0]],set:{r,q:N(q)},w:`${N(a)} = ${n}(${N(q)}) + ${r}`}));
  s.push(st(r?`So ${N(a)} mod ${n} = ${r}. The remainder is not 0, so ${n} does not divide ${N(a)}.`:`So ${N(a)} mod ${n} = 0. The remainder is 0, so ${n} divides ${N(a)}.`,{ans:['r'],set:{o:`${N(a)} mod ${n} = ${r}`,o2:r?`${n} ∤ ${N(a)}`:`${n} | ${N(a)}`},w:`<b>${N(a)} mod ${n} = ${r}</b>, so ${n} ${r?'∤':'|'} ${N(a)}`}));
  return{html:row(bx('a','a'),op('='),bx('n','n'),op('×'),bx('q','q'),op('+'),bx('r','r'))+row(bx('o','Answer','','wide'),bx('o2','Divides?','','wide')),steps:s,ans:''+r}}});

function eTable(E,cols){ /* rows for gcd / EEA tables with a last black row */
  const n=E.length,ty={q:'',r:'rem',s:'rem',t:'rem'};
  return[...range(0,n-1).map(i=>cols.map(c=>[c+'_'+i,'',ty[c]||''])),cols.map(c=>['q','r','s','t'].includes(c)?[c+'_z','','blk']:[c+'_'+n])];
}
const HD={q:'q',r1:'r<sub>1</sub>',r2:'r<sub>2</sub>',r:'r',s1:'s<sub>1</sub>',s2:'s<sub>2</sub>',s:'s',t1:'t<sub>1</sub>',t2:'t<sub>2</sub>',t:'t'};
topic({id:'gcd',ch:2,t:'GCD by the Euclidean algorithm',src:'Chapter 2, slides 13 to 24. Tutorial 2, Q2(a) and extra 1.9',
 how:['Start: r₁ ← a, r₂ ← b.','q ← r₁ ÷ r₂, whole number only.','r ← r₁ − q × r₂ (this is r₁ mod r₂).','Shift: r₁ ← r₂, then r₂ ← r.','Repeat until r₂ = 0. The gcd is the number in r₁.'],
 in:[['a','a','n'],['b','b','n']],
 ex:[['Lecture','2740, 1760',{a:2740,b:1760}],['Lecture','25, 60',{a:25,b:60}],['Lecture','161, 28',{a:161,b:28}],['Lecture','2222, 66',{a:2222,b:66}],['Lecture','77, 20',{a:77,b:20},'Slide 19 first writes 17 = 3(5) + 1. That is a slip: 17 = 3(5) + 2. The second version on the same slide is correct.'],['Lecture','77887, 123',{a:77887,b:123},'Slide 20 divides 633 (the quotient) in line 2. By the shift rule line 2 must divide 123 by 28. The answer 1 is still the same.'],['Lecture','11, 5',{a:11,b:5}],['Tutorial 2','88, 220',{a:88,b:220}],['Extra','291, 252',{a:291,b:252}],['Extra','16261, 85652',{a:16261,b:85652}],['Extra','139024789, 93278890',{a:139024789,b:93278890}],['Extra','16534528044, 8332745927',{a:16534528044,b:8332745927}]],
 chk:v=>v.a<1||v.b<1?'Use whole numbers bigger than 0.':'',
 run({a,b}){const E=euclid(a,b),n=E.length,s=[st('Start. Put a into r₁ and b into r₂.',{set:{r1_0:a,r2_0:b},w:`gcd(${a}, ${b})`})];
  E.forEach((e,i)=>{
   s.push(st(e.q?`q = r₁ ÷ r₂. ${e.r2} goes into ${e.r1} <b>${e.q}</b> time${e.q>1?'s':''}.`:`q = r₁ ÷ r₂. ${e.r2} is bigger than ${e.r1}, so it goes in <b>0</b> times.`,{src:['r1_'+i,'r2_'+i],set:{['q_'+i]:e.q}}));
   s.push(st(`r = r₁ − q × r₂ = ${e.r1} − ${e.q} × ${e.r2} = <b>${e.r}</b>`,{src:['r1_'+i,'r2_'+i,'q_'+i],fly:[['r2_'+i,'r_'+i,0]],set:{['r_'+i]:e.r,['l_'+i]:`${e.r1} = ${e.r2}(${e.q}) + ${e.r}`},w:`${e.r1} = ${e.r2}(${e.q}) + ${e.r}`}));
   s.push(st(e.r?`Shift. r₂ moves into r₁, then r moves into r₂.`:`Shift one last time. Now r₂ is 0, so we stop.`,{fly:[['r2_'+i,'r1_'+(i+1),1,0],['r_'+i,'r2_'+(i+1),1,1]],keep:1,set:{['r1_'+(i+1)]:e.r2,['r2_'+(i+1)]:e.r}}));
  });
  const G=E[n-1].r2;
  s.push(st(`r₂ = 0, so the gcd is the number left in r₁.${G===1?' The gcd is 1, so the two numbers are coprime.':''}`,{ans:['r1_'+n],w:`<b>gcd(${a}, ${b}) = ${G}</b>${G===1?', coprime':''}`}));
  return{html:row(tb(['q','r1','r2','r'].map(c=>HD[c]),eTable(E,['q','r1','r2','r']),'big'),g('The same steps as lines: r₁ = r₂(q) + r',tb(null,E.map((_,i)=>[['l_'+i,'','eq']]),'eqs'))),steps:s,ans:''+G}}});

function eeaSteps(a,b){const E=euclid(a,b),n=E.length;let s1=1,s2=0,t1=0,t2=1;
  const s=[st(`Start. r₁ = ${a}, r₂ = ${b}. Always start with s₁ = 1, s₂ = 0 and t₁ = 0, t₂ = 1.`,{set:{r1_0:a,r2_0:b,s1_0:1,s2_0:0,t1_0:0,t2_0:1},w:`${a} · s + ${b} · t = gcd(${a}, ${b})`})];
  E.forEach((e,i)=>{const S=s1-e.q*s2,Tt=t1-e.q*t2,j=i+1,p=x=>x<0?`(${N(x)})`:x;
   s.push(st(`q = r₁ ÷ r₂ = ${e.r1} ÷ ${e.r2} = <b>${e.q}</b> (whole number only).`,{src:['r1_'+i,'r2_'+i],set:{['q_'+i]:e.q}}));
   s.push(st(`r = r₁ − q × r₂ = ${e.r1} − ${e.q} × ${e.r2} = <b>${e.r}</b>`,{src:['q_'+i,'r1_'+i,'r2_'+i],fly:[['r2_'+i,'r_'+i,0]],set:{['r_'+i]:e.r},w:`r = ${e.r1} − ${e.q} × ${e.r2} = ${e.r}`}));
   s.push(st(`Same q, now for s. s = s₁ − q × s₂ = ${N(s1)} − ${e.q} × ${p(s2)} = <b>${N(S)}</b>`,{src:['q_'+i,'s1_'+i,'s2_'+i],fly:[['s2_'+i,'s_'+i,0]],set:{['s_'+i]:N(S)},w:`s = ${N(s1)} − ${e.q} × ${p(s2)} = ${N(S)}`}));
   s.push(st(`Same q again, for t. t = t₁ − q × t₂ = ${N(t1)} − ${e.q} × ${p(t2)} = <b>${N(Tt)}</b>`,{src:['q_'+i,'t1_'+i,'t2_'+i],fly:[['t2_'+i,'t_'+i,0]],set:{['t_'+i]:N(Tt)},w:`t = ${N(t1)} − ${e.q} × ${p(t2)} = ${N(Tt)}`}));
   s.push(st(`Shift all three pairs. The right one moves left (r₂ → r₁, s₂ → s₁, t₂ → t₁), then the new value moves in (r → r₂, s → s₂, t → t₂).`,{keep:1,
     fly:[['r2_'+i,'r1_'+j,1,0],['r_'+i,'r2_'+j,1,1],['s2_'+i,'s1_'+j,1,2],['s_'+i,'s2_'+j,1,3],['t2_'+i,'t1_'+j,1,4],['t_'+i,'t2_'+j,1,5]],
     set:{['r1_'+j]:e.r2,['r2_'+j]:e.r,['s1_'+j]:N(s2),['s2_'+j]:N(S),['t1_'+j]:N(t2),['t2_'+j]:N(Tt)}}));
   [s1,s2,t1,t2]=[s2,S,t2,Tt];});
  return{E,n,s,G:E[n-1].r2,S:s1,T:t1,html:tb(Object.values(HD),eTable(E,Object.keys(HD)),'big eea')}}
topic({id:'eea',ch:2,t:'Extended Euclidean algorithm',src:'Chapter 2, slides 25 to 31. Tutorial 2, Q2(b)',
 how:['Start: r₁ ← a, r₂ ← b, s₁ ← 1, s₂ ← 0, t₁ ← 0, t₂ ← 1.','q ← r₁ ÷ r₂.','r ← r₁ − q × r₂, s ← s₁ − q × s₂, t ← t₁ − q × t₂. The same q is used three times.','Shift all three pairs, like in the gcd table.','When r₂ = 0: gcd = r₁, s = s₁, t = t₁.'],
 in:[['a','a','n'],['b','b','n']],ex:[['Lecture','161, 28',{a:161,b:28}],['Lecture','97, 25',{a:97,b:25}],['Tutorial 2','4, 7',{a:4,b:7}],['Not in slides','2740, 1760',{a:2740,b:1760}]],
 chk:v=>v.a<1||v.b<1?'Use whole numbers bigger than 0.':'',
 run({a,b}){const X=eeaSteps(a,b),n=X.n;
  X.s.push(st('r₂ = 0, stop. Read the answers from the left cell of each pair in the last row.',{ans:['r1_'+n,'s1_'+n,'t1_'+n],w:`gcd = ${X.G}, s = ${N(X.S)}, t = ${N(X.T)}`}));
  X.s.push(st('Always check by putting s and t back.',{ans:['r1_'+n,'s1_'+n,'t1_'+n],w:`<b>${a}(${N(X.S)}) + ${b}(${N(X.T)}) = ${N(a*X.S)} ${b*X.T<0?'−':'+'} ${Math.abs(b*X.T)} = ${X.G}</b>`}));
  return{html:X.html,steps:X.s,ans:`${X.G},${X.S},${X.T}`}}});

const INVX=[['Lecture','25 in Z₉₇',{a:25,n:97},'Slides 50 and 52 write 22 = 7(3) + 1 and 7 = 1(7) + 0. By the shift rule it is 22 = 3(7) + 1 and 3 = 1(3) + 0. The final answer 66 is the same.'],['Lecture','13 in Z₂₃',{a:13,n:23}],['Lecture','7 in Z₉₇',{a:7,n:97}],['Lecture','9 in Z₂₆',{a:9,n:26}],['Lecture','7 in Z₂₆',{a:7,n:26}],['Tutorial 2','61 in Z₉₀',{a:61,n:90}],['Tutorial 2','132 in Z₁₈₀',{a:132,n:180}],['Extra','11 mod 47',{a:11,n:47}],['Extra','345 mod 587',{a:345,n:587}],['Extra','78467 mod 104801',{a:78467,n:104801}]];
topic({id:'inverse',ch:2,t:'Multiplicative inverse, table method',src:'Chapter 2, slides 47 to 55. Tutorial 2, Q4 and extra 1.32',
 how:['Use the EEA table with r₁ = n (the modulus) and r₂ = a.','If the gcd is not 1, the inverse does not exist.','If the gcd is 1, the t value is the inverse of a.','If t is negative, add n.','Proof: a × a⁻¹ mod n must be 1.'],
 in:[['a','a','n'],['n','n (mod)','n']],ex:INVX,chk:v=>v.a<1||v.n<2||v.a>=v.n?'Use 0 < a < n.':'',
 run({a,n}){const X=eeaSteps(n,a),m=X.n,t=X.T,r=md(t,n);X.s[0].w=`Find the inverse of ${a} in Z<sub>${n}</sub>`;X.s[0].say=`Start. For an inverse, the modulus goes first: r₁ = ${n}, r₂ = ${a}. Then s₁ = 1, s₂ = 0, t₁ = 0, t₂ = 1.`;
  if(X.G!==1){X.s.push(st(`The gcd is ${X.G}, not 1. So ${a} has no multiplicative inverse in Z${n}.`,{ans:['r1_'+m],w:`<b>gcd(${n}, ${a}) = ${X.G} ≠ 1, so the inverse does not exist</b>`}))}
  else{X.s.push(st('The gcd is 1, so the inverse exists.',{ans:['r1_'+m],w:`gcd(${n}, ${a}) = 1`}));
   X.s.push(st(t<0?`Read t. It is negative, so add the modulus: ${N(t)} + ${n} = ${r}.`:`Read t. It is already positive, so t is the inverse.`,{ans:['r1_'+m,'t1_'+m],set:{o:r},w:t<0?`${sup(a,'−1')} ≡ ${N(t)} ≡ ${N(t)} + ${n} = <b>${r}</b> (mod ${n})`:`${sup(a,'−1')} ≡ <b>${r}</b> (mod ${n})`}));
   X.s.push(st('Proof: multiply them and the result must be 1.',{ans:['t1_'+m,'o'],w:`${a} × ${r} mod ${n} = ${a*r} mod ${n} = 1`}))}
  return{html:X.html+row(bx('o',`Inverse of ${a}`,X.G===1?'':'none','wide')),steps:X.s,ans:X.G===1?''+r:'none'}}});
topic({id:'backsub',ch:2,t:'Multiplicative inverse, reverse substitution',src:'Chapter 2, slides 51, 52 and 67. Chapter 3, slide 22. Chapter 9, slide 26',
 how:['Do the normal gcd lines and number them (i), (ii), (iii).','Turn each line around so the remainder is alone.','Start from the line with remainder 1 and go back up.','Replace the smaller number each time, using the line above it.','Stop when you have 1 = n(…) + a(…). The number beside a is the inverse.'],
 in:[['a','a','n'],['n','n (mod)','n']],ex:[...INVX,['Lecture','37 in Z₉₀₀',{a:37,n:900}]],chk:v=>v.a<1||v.n<2||v.a>=v.n?'Use 0 < a < n.':'',
 run({a,n}){const B=backsub(a,n),s=[st(`We want ${a}x + ${n}y = 1. Then x is the inverse of ${a}.`,{w:`${a}x + ${n}y = 1`,part:'gcd lines'})];
  B.fw.forEach((f,i)=>s.push(st(i?`Shift: ${B.fw[i-1].eq.split('=')[1].trim().split('(')[0]} moves to the left side, then divide again.`:`First line: divide ${n} by ${a}.`,{set:{['e'+i]:f.eq,['g'+i]:f.tag},w:`${f.eq} &nbsp; ${f.tag}`})));
  if(B.g!==1)s.push(st('The last non-zero remainder is not 1, so there is no inverse.',{set:{o:'none'},ans:['o'],w:`<b>gcd = ${B.g} ≠ 1, no inverse</b>`}));
  else{s.push(st('Turn each line around, so the remainder stands alone on the left.',{fly:B.fw.map((f,i)=>f.re?['e'+i,'h'+i,0]:0).filter(Boolean),set:Object.fromEntries(B.fw.map((f,i)=>['h'+i,f.re]).filter(x=>x[1])),part:'Go back up'}));
   B.bk.forEach((b,i)=>s.push(st(`${b.why?b.why[0].toUpperCase()+b.why.slice(1):'Done'}.`,{src:b.from>=0?['h'+b.from]:i?['b'+(i-1)]:[],fly:b.from>=0?[['h'+b.from,'b'+i,0]]:[],set:{['b'+i]:b.t},w:b.t})));
   s.push(st(B.y<0?`Compare with ${a}x + ${n}y = 1. The number beside ${a} is ${N(B.y)}. It is negative, so add ${n}.`:`Compare with ${a}x + ${n}y = 1. The number beside ${a} is the inverse.`,{src:['b'+(B.bk.length-1)],set:{o:B.inv},ans:['o'],w:B.y<0?`${sup(a,'−1')} ≡ ${N(B.y)} ≡ ${N(B.y)} + ${n} = <b>${B.inv}</b> (mod ${n})`:`${sup(a,'−1')} ≡ <b>${B.inv}</b> (mod ${n})`}));
   s.push(st('Proof.',{ans:['o'],w:`${a} × ${B.inv} = ${a*B.inv}, and ${a*B.inv} mod ${n} = 1`}))}
  return{html:row(g('gcd lines',tb(null,B.fw.map((_,i)=>[['g'+i,'','tag'],['e'+i,'','eq']]),'eqs')),g('Turned around',tb(null,B.fw.map((_,i)=>[['h'+i,'','eq']]),'eqs')))+(B.bk.length?g('Going back up',tb(null,B.bk.map((_,i)=>[['b'+i,'','eq']]),'eqs')):'')+row(bx('o',`Inverse of ${a}`,'','wide')),steps:s,ans:B.inv===null?'none':''+B.inv}}});

const val=x=>/^[A-Za-z]$/.test(x.trim())?num(x.trim()):/^[−-]?\d+$/.test(x.trim())?+x.trim().replace('−','-'):NaN;
topic({id:'modarith',ch:2,t:'Modular arithmetic, reduce first',src:'Chapter 2, slides 40 to 42. Tutorial 2, Q3 and Q5',
 how:['(a + b) mod n = ((a mod n) + (b mod n)) mod n. The same works for − and ×.','Reduce each number first so the numbers stay small.','Do the operation, then reduce once more.','For letters, use A = 0, B = 1, …, Z = 25 and n = 26.'],
 in:[['a','a','t'],['o','Operation','o',['+','−','×']],['b','b','t'],['n','n (mod)','n']],
 ex:[['Lecture','(35 + 74) mod 12',{a:'35',o:'+',b:'74',n:12}],['Lecture','(24 − 33) mod 8',{a:'24',o:'−',b:'33',n:8}],['Lecture','(13 × 71) mod 23',{a:'13',o:'×',b:'71',n:23}],['Tutorial 2','(4223 + 17323) mod 10',{a:'4223',o:'+',b:'17323',n:10}],['Tutorial 2','(2468 − 43) mod 15',{a:'2468',o:'−',b:'43',n:15}],['Tutorial 2','(144 × 34) mod 12',{a:'144',o:'×',b:'34',n:12}],['Tutorial 2','(221 × 23) mod 22',{a:'221',o:'×',b:'23',n:22}],['Tutorial 2','(A + N) mod 26',{a:'A',o:'+',b:'N',n:26}],['Tutorial 2','(A + 6) mod 26',{a:'A',o:'+',b:'6',n:26}],['Tutorial 2','(Y − 5) mod 26',{a:'Y',o:'−',b:'5',n:26}],['Tutorial 2','(C − 10) mod 26',{a:'C',o:'−',b:'10',n:26}]],
 chk:v=>isNaN(val(v.a))||isNaN(val(v.b))||v.n<1?'a and b must be a number or one letter, and n bigger than 0.':'',
 run(v){const a=val(v.a),b=val(v.b),n=v.n,o=v.o,f=(x,y)=>o==='+'?x+y:o==='−'?x-y:x*y,L=/[A-Za-z]/.test(v.a+v.b),A=md(a,n),B=md(b,n),R=f(A,B),z=md(R,n),s=[st(`Write the question.${L?' Letters become numbers: A = 0 up to Z = 25.':''}`,{set:{a:N(a),b:N(b)},w:`(${esc(v.a)} ${o} ${esc(v.b)}) mod ${n}${L?` = (${a} ${o} ${b}) mod ${n}`:''}`})];
  s.push(st(`Reduce the first number: ${N(a)} mod ${n} = ${A}.`,{fly:[['a','A',1]],set:{A}}));
  s.push(st(`Reduce the second number: ${N(b)} mod ${n} = ${B}.`,{fly:[['b','B',1]],set:{B},w:`≡ (${A} ${o} ${B}) mod ${n}`}));
  s.push(st(`Now the numbers are small: ${A} ${o} ${B} = ${N(R)}.`,{src:['A','B'],fly:[['A','R',0],['B','R',0]],set:{R:N(R)},w:`≡ ${N(R)} mod ${n}`}));
  s.push(st(R<0?`${N(R)} is negative, so trade in: ${N(R)} + ${n} = ${z}.`:R>=n?`Reduce once more: ${R} mod ${n} = ${z}.`:`${R} is already smaller than ${n}, so it is the answer.`,{fly:[['R','z',1]],set:{z:L?`${z} (${let_(z)})`:z},ans:['z'],w:`= <b>${z}</b>${L?` = letter <b>${let_(z)}</b>`:''}`}));
  s.push(st('Check without reducing first. The answer must be the same.',{ans:['z'],w:`Check: ${N(a)} ${o} ${N(b)} = ${N(f(a,b))}, and ${N(f(a,b))} mod ${n} = ${z}`}));
  return{html:row(bx('a','a'),op(o),bx('b','b'))+row(bx('A',`a mod ${n}`),op(o),bx('B',`b mod ${n}`),op('='),bx('R','result'),op('→'),bx('z',`mod ${n}`)),steps:s,ans:''+z}}});

/* ================= Chapter 3 ================= */
const MODE=['m','Do','o',['Encrypt','Decrypt']], grp=(s,n=5)=>chunk(s,n).join(' ');
/* one column of a letter table at a time. rows = list of [key, label, class]; col(i) = list of [key, value, formula] */
function colSteps(n,rows,chain,sayCol){const s=[];
  for(let i=0;i<n;i++){const c=chain(i);
    if(i===0)c.forEach(([k,v,say,from],j)=>s.push(st(say,{fly:(from||[]).map(f=>[f+i,k+i,1]),set:{[k+i]:v}})));
    else s.push(st(sayCol(i),{fly:c.flatMap(([k,v,say,from],j)=>(from||[]).map(f=>[f+i,k+i,1,j])),set:Object.fromEntries(c.map(([k,v])=>[k+i,v]))}))}
  return s}
topic({id:'shift',ch:3,t:'Shift (additive) cipher',src:'Chapter 3, slides 9 to 13. Tutorial 3, Q4(a)',
 how:['Change letters to numbers: a = 0, …, z = 25.','Encrypt: C ≡ P + k (mod 26).','Decrypt: P ≡ C − k (mod 26).','Change the numbers back to letters. k = 3 is the Caesar cipher.'],
 in:[['x','Text','t'],['k','Key k','n'],MODE],ex:[['Lecture','this is dr tea, k = 9',{x:'this is dr tea',k:9,m:'Encrypt'}],['Lecture','decrypt it back',{x:'CQRBRBMACNJ',k:9,m:'Decrypt'}],['Tutorial 3','exe, k = 20',{x:'exe',k:20,m:'Encrypt'}],['Tutorial 3','YRY, decrypt',{x:'YRY',k:20,m:'Decrypt'}]],
 chk:v=>!only(v.x)?'Type some letters.':only(v.x).length>40?'Keep it to 40 letters.':'',
 run({x,k,m}){const t=only(x),n=t.length,E=m==='Encrypt',o=[],[I,O]=E?['P','C']:['C','P'],sg=E?'+':'−';
  const R=[['a',sub(I,'i')],['p','number'],['k','k'],['u',`${sg} k`],['v','mod 26'],['c',sub(O,'i'),'out']];
  const f=i=>{const p=num(t[i]),u=E?p+k:p-k,v=md(u,26);return{p,u,v}};
  const s=[st(`Write the letters, and the key ${k} under every letter.`,{set:Object.fromEntries([...t].flatMap((c,i)=>[['a'+i,E?c.toLowerCase():c],['k'+i,k]])),w:E?`C ≡ P + ${k} (mod 26)`:`P ≡ C − ${k} (mod 26)`})];
  s.push(...colSteps(n,R,i=>{const q=f(i);return[['p',d2(q.p),`${t[i]} is number ${q.p}.`,['a']],['u',N(q.u),`${E?'Add':'Subtract'} the key: ${q.p} ${sg} ${k} = ${N(q.u)}.`,['p','k']],['v',d2(q.v),q.u<0?`Negative, so add 26: ${N(q.u)} + 26 = ${q.v}.`:`${q.u} mod 26 = ${q.v}.`,['u']],['c',E?let_(q.v):let_(q.v).toLowerCase(),`Number ${q.v} is ${let_(q.v)}.`,['v']]]},i=>{const q=f(i);return`${t[i]} = ${q.p}. ${q.p} ${sg} ${k} = ${N(q.u)}${q.u!==q.v?`, mod 26 = ${q.v}`:''}, which is <b>${let_(q.v)}</b>.`}));
  let j=1;[...t].forEach((c,i)=>{const q=f(i),w=`${c}: ${q.p} ${sg} ${k} = ${N(q.u)}${q.u!==q.v?` ≡ ${q.v}`:''} → ${let_(q.v)}`;j=i===0?4:4+i;s[j].w=w;o.push(let_(q.v))});
  const z=o.join('');s.push(st(`Read the last row.`,{ans:o.map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:lt(R,n),steps:s,ans:z}}});
topic({id:'brute',ch:3,t:'Brute force on the shift cipher',src:'Chapter 3, slides 14 to 17',
 how:['There are only 25 useful keys, so try them all.','For each k, take k away from every letter.','Stop at the line you can read.'],
 in:[['x','Ciphertext','t']],ex:[['Lecture','GCUAVQDTGCM',{x:'GCUAVQDTGCM'}],['Lecture','NCJAEZRCLASJTDPLDJ',{x:'NCJAEZRCLASJTDPLDJ'}]],
 chk:v=>only(v.x).length<4?'Type at least 4 letters.':only(v.x).length>40?'Keep it to 40 letters.':'',
 run({x}){const t=only(x),F=[8.2,1.5,2.8,4.3,12.7,2.2,2,6.1,7,.15,.77,4,2.4,6.7,7.5,1.9,.1,6,6.3,9.1,2.8,1,2.4,.15,2,.07],dec=k=>[...t].map(c=>let_(num(c)-k)).join('');
  const sc=range(1,25).map(k=>[k,[...dec(k)].reduce((s,c)=>s+Math.log(F[num(c)]),0)]).sort((a,b)=>b[1]-a[1])[0][0],K=Math.min(25,Math.max(5,sc+2)),s=[st('Write the ciphertext on top. One row for each key we try.',{set:Object.fromEntries([...t].map((c,i)=>['t'+i,c])),w:'P ≡ C − k (mod 26), for k = 1, 2, 3, …'})];
  for(let k=1;k<=sc;k++)s.push(st(k===sc?`k = ${k}. This line can be read, so we found the key.`:`k = ${k}. Move every letter back by ${k}. No meaning, try the next key.`,{fly:k<3||k===sc?[...t].map((_,i)=>[(k===1?'t':`r${k-1}_`)+i,`r${k}_${i}`,0]):[],set:Object.fromEntries([...dec(k)].map((c,i)=>[`r${k}_${i}`,c.toLowerCase()])),ans:k===sc?[...t].map((_,i)=>`r${k}_${i}`):[],w:`k = ${k}: ${k===sc?`<b>${dec(k).toLowerCase()}</b>`:dec(k).toLowerCase()}`}));
  return{html:`<table class="lt"><tbody><tr><th>k</th>${[...t].map((_,i)=>el('t'+i)).join('')}</tr>${range(1,Math.min(K,sc+1)).map(k=>`<tr><th>${k}</th>${[...t].map((_,i)=>el(`r${k}_${i}`)).join('')}</tr>`).join('')}</tbody></table>`,steps:s,ans:`${sc}:${dec(sc)}`}}});
const COP=[1,3,5,7,9,11,15,17,19,21,23,25];
topic({id:'mult',ch:3,t:'Multiplicative cipher',src:'Chapter 3, slides 18 to 23. Tutorial 3, Q4(b)',
 how:['Encrypt: C ≡ P × k (mod 26).','Decrypt: P ≡ C × k⁻¹ (mod 26). Find k⁻¹ with the EEA.','k must be coprime with 26: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25.'],
 in:[['x','Text','t'],['k','Key k','n'],MODE],ex:[['Lecture','wednesday, k = 7',{x:'wednesday',k:7,m:'Encrypt'}],['Lecture','UAEGEAXP, k = 9',{x:'UAEGEAXP',k:9,m:'Decrypt'}],['Tutorial 3','exe, k = 15',{x:'exe',k:15,m:'Encrypt'}],['Tutorial 3','IHI, decrypt',{x:'IHI',k:15,m:'Decrypt'}]],
 chk:v=>!only(v.x)?'Type some letters.':only(v.x).length>40?'Keep it to 40 letters.':!COP.includes(md(v.k,26))?'gcd(k, 26) must be 1. Use one of 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25.':'',
 run({x,k,m}){const t=only(x),n=t.length,E=m==='Encrypt',K=E?k:inv(k,26),[I,O]=E?['P','C']:['C','P'],kl=E?'k':'k<sup>−1</sup>';
  const R=[['a',sub(I,'i')],['p','number'],['k',kl],['u',`× ${kl}`],['v','mod 26'],['c',sub(O,'i'),'out']],s=[];
  if(!E)s.push(st(`To decrypt we need the inverse of ${k} in Z26. Use the Extended Euclidean algorithm. It gives ${K}.`,{w:invLines(k,26)}));
  s.push(st(`Write the letters, and ${E?'the key':'the inverse key'} ${K} under every letter.`,{set:Object.fromEntries([...t].flatMap((c,i)=>[['a'+i,E?c.toLowerCase():c],['k'+i,K]])),w:E?`C ≡ P × ${k} (mod 26)`:`P ≡ C × ${sup(k,'−1')} ≡ C × ${K} (mod 26)`}));
  const b=s.length,f=i=>{const p=num(t[i]);return{p,u:p*K,v:md(p*K,26)}};
  s.push(...colSteps(n,R,i=>{const q=f(i);return[['p',d2(q.p),`${t[i]} is number ${q.p}.`,['a']],['u',q.u,`${q.p} × ${K} = ${q.u}.`,['p','k']],['v',d2(q.v),`${q.u} mod 26 = ${q.v}.`,['u']],['c',E?let_(q.v):let_(q.v).toLowerCase(),`Number ${q.v} is ${let_(q.v)}.`,['v']]]},i=>{const q=f(i);return`${t[i]} = ${q.p}. ${q.p} × ${K} = ${q.u}, mod 26 = ${q.v}, which is <b>${let_(q.v)}</b>.`}));
  const z=[...t].map((c,i)=>let_(f(i).v)).join('');[...t].forEach((c,i)=>{const q=f(i);s[b+3+i].w=`${c}: ${q.p} × ${K} = ${q.u} ≡ ${q.v} → ${let_(q.v)}`});
  s.push(st('Read the last row.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:lt(R,n),steps:s,ans:z}}});
topic({id:'affine',ch:3,t:'Affine cipher',src:'Chapter 3, slides 24 to 28. Tutorial 3, Q4(c)',
 how:['Encrypt: C ≡ (P × k₁) + k₂ (mod 26). Multiply first, then add.','Decrypt: P ≡ (C − k₂) × k₁⁻¹ (mod 26). Minus k₂ first, then multiply.','k₁ must be coprime with 26.'],
 in:[['x','Text','t'],['k1','k₁','n'],['k2','k₂','n'],MODE],ex:[['Lecture','security, (11, 16)',{x:'security',k1:11,k2:16,m:'Encrypt'}],['Lecture','GOJCBITONB, (7, 25)',{x:'GOJCBITONB',k1:7,k2:25,m:'Decrypt'}],['Tutorial 3','exe, (15, 20)',{x:'exe',k1:15,k2:20,m:'Encrypt'}],['Tutorial 3','CBC, decrypt',{x:'CBC',k1:15,k2:20,m:'Decrypt'}]],
 chk:v=>!only(v.x)?'Type some letters.':only(v.x).length>40?'Keep it to 40 letters.':!COP.includes(md(v.k1,26))?'gcd(k₁, 26) must be 1. Use one of 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25.':'',
 run({x,k1,k2,m}){const t=only(x),n=t.length,E=m==='Encrypt',K=E?k1:inv(k1,26),[I,O]=E?['P','C']:['C','P'],s=[];
  const R=E?[['a','P<sub>i</sub>'],['p','number'],['y',`× ${k1}`],['u',`+ ${k2}`],['v','mod 26'],['c','C<sub>i</sub>','out']]:[['a','C<sub>i</sub>'],['p','number'],['y',`− ${k2}`],['u',`× ${K}`],['v','mod 26'],['c','P<sub>i</sub>','out']];
  if(!E)s.push(st(`First find the inverse of k₁ = ${k1} in Z26. It is ${K}.`,{w:invLines(k1,26)}));
  s.push(st('Write the letters on top.',{set:Object.fromEntries([...t].map((c,i)=>['a'+i,E?c.toLowerCase():c])),w:E?`C ≡ (P × ${k1}) + ${k2} (mod 26)`:`P ≡ (C − ${k2}) × ${K} (mod 26)`}));
  const b=s.length,f=i=>{const p=num(t[i]),y=E?p*k1:p-k2,u=E?y+k2:y*K;return{p,y,u,v:md(u,26)}};
  s.push(...colSteps(n,R,i=>{const q=f(i);return[['p',d2(q.p),`${t[i]} is number ${q.p}.`,['a']],['y',N(q.y),E?`Multiply by k₁: ${q.p} × ${k1} = ${q.y}.`:`Take away k₂ first: ${q.p} − ${k2} = ${N(q.y)}.`,['p']],['u',N(q.u),E?`Add k₂: ${q.y} + ${k2} = ${q.u}.`:`Now multiply by the inverse: ${N(q.y)} × ${K} = ${N(q.u)}.`,['y']],['v',d2(q.v),`${N(q.u)} mod 26 = ${q.v}.${q.u<0?` (${N(q.u)} = 26 × ${N(Math.floor(q.u/26))} + ${q.v})`:''}`,['u']],['c',E?let_(q.v):let_(q.v).toLowerCase(),`Number ${q.v} is ${let_(q.v)}.`,['v']]]},i=>{const q=f(i);return E?`${t[i]} = ${q.p}. ${q.p} × ${k1} + ${k2} = ${q.u}, mod 26 = ${q.v}, which is <b>${let_(q.v)}</b>.`:`${t[i]} = ${q.p}. (${q.p} − ${k2}) × ${K} = ${N(q.u)}, mod 26 = ${q.v}, which is <b>${let_(q.v)}</b>.`}));
  const z=[...t].map((c,i)=>let_(f(i).v)).join('');[...t].forEach((c,i)=>{const q=f(i);s[b+4+i].w=E?`${c}: ${q.p} × ${k1} + ${k2} = ${q.u} ≡ ${q.v} → ${let_(q.v)}`:`${c}: (${q.p} − ${k2}) × ${K} = ${N(q.u)} ≡ ${q.v} → ${let_(q.v)}`});
  s.push(st('Read the last row.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:lt(R,n),steps:s,ans:z}}});
topic({id:'autokey',ch:3,t:'Autokey cipher',src:'Chapter 3, slides 40 to 42. Tutorial 3, Q7(b)',
 how:['The first subkey k₁ is the secret number.','Every next subkey is the plaintext letter just before it: k₂ = P₁, k₃ = P₂, and so on.','Encrypt: C ≡ P + k (mod 26). Decrypt: P ≡ C − k (mod 26).','When you decrypt, each letter you recover becomes the next key.'],
 in:[['x','Text','t'],['k','First key k₁','n'],MODE],ex:[['Lecture','good morning, k₁ = 13',{x:'good morning',k:13,m:'Encrypt'}],['Tutorial 3','the house is being sold tonight, k₁ = 7',{x:'the house is being sold tonight',k:7,m:'Encrypt'}],['Tutorial 3','decrypt it back',{x:'AALLVIMWMATFMVTYGZOWHBVONA',k:7,m:'Decrypt'}]],
 chk:v=>!only(v.x)?'Type some letters.':only(v.x).length>40?'Keep it to 40 letters.':v.k<0||v.k>25?'Use a key from 0 to 25.':'',
 run({x,k,m}){const t=only(x),n=t.length,E=m==='Encrypt',s=[],P=[],C=[],K=[];let kk=k;for(const c of t){K.push(kk);if(E){P.push(num(c));C.push(md(num(c)+kk,26))}else{C.push(num(c));P.push(md(num(c)-kk,26))}kk=P[P.length-1]}
  const R=E?[['a','P<sub>i</sub>'],['p','number'],['k','k<sub>i</sub>'],['u','P + k'],['v','mod 26'],['c','C<sub>i</sub>','out']]:[['a','C<sub>i</sub>'],['p','number'],['k','k<sub>i</sub>'],['u','C − k'],['v','mod 26'],['c','P<sub>i</sub>','out']];
  s.push(st(`Write the letters and their numbers. The first subkey is ${k}.`,{set:{...Object.fromEntries([...t].flatMap((c,i)=>[['a'+i,E?c.toLowerCase():c],['p'+i,d2(num(c))]])),k0:d2(k)},w:E?`C ≡ P + k (mod 26), k₁ = ${k}`:`P ≡ C − k (mod 26), k₁ = ${k}`}));
  for(let i=0;i<n;i++){const u=E?P[i]+K[i]:C[i]-K[i],v=E?C[i]:P[i],pv=E?'p':'v';
   if(i)s.push(st(E?`The next subkey is the plaintext number just before it: ${P[i-1]} slides into the key row.`:`The plaintext we just found (${P[i-1]}) becomes the next subkey.`,{keep:1,fly:[[pv+(i-1),'k'+i,1]],set:{['k'+i]:d2(K[i])}}));
   s.push(st(`${d2(E?P[i]:C[i])} ${E?'+':'−'} ${K[i]} = ${N(u)}${u!==v?`, mod 26 = ${v}`:''}, which is <b>${let_(v)}</b>.`,{src:['p'+i,'k'+i],fly:[['p'+i,'u'+i,1,0],['k'+i,'u'+i,1,0],['u'+i,'v'+i,1,1],['v'+i,'c'+i,0,2]],set:{['u'+i]:N(u),['v'+i]:d2(v),['c'+i]:E?let_(v):let_(v).toLowerCase()},w:`${t[i]}: ${E?P[i]:C[i]} ${E?'+':'−'} ${K[i]} = ${N(u)}${u!==v?` ≡ ${v}`:''} → ${let_(v)}`}))}
  const z=(E?C:P).map(let_).join('');s.push(st('Read the last row.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:lt(R,n),steps:s,ans:z}}});
topic({id:'vigenere',ch:3,t:'Vigenère cipher',src:'Chapter 3, slides 55 to 62. Tutorial 3, Q7(a)',
 how:['Write the keyword again and again under the message.','Change both to numbers.','Encrypt: C ≡ P + k (mod 26). Decrypt: P ≡ C − k (mod 26).'],
 in:[['x','Text','t'],['k','Keyword','t'],MODE],ex:[['Lecture','it is raining now, cloud',{x:'it is raining now',k:'cloud',m:'Encrypt'}],['Lecture','we are here to sleep, deceptive',{x:'we are here to sleep',k:'deceptive',m:'Encrypt'}],['Lecture','the class is cancelled today, cryptography',{x:'the class is cancelled today',k:'cryptography',m:'Encrypt'}],['Tutorial 3','the house is being sold tonight, dollars',{x:'the house is being sold tonight',k:'dollars',m:'Encrypt'}],['Tutorial 3','decrypt it back',{x:'WVPSOLKHWDMEZFJGZWDKGQWRST',k:'dollars',m:'Decrypt'}]],
 chk:v=>!only(v.x)||!only(v.k)?'Type letters for the text and the keyword.':only(v.x).length>40?'Keep it to 40 letters.':'',
 run({x,k,m}){const t=only(x),K=only(k),n=t.length,E=m==='Encrypt',s=[],sg=E?'+':'−';
  const R=[['a',E?'P<sub>i</sub>':'C<sub>i</sub>'],['p','number'],['w','Keyword'],['k','k<sub>i</sub>'],['u',E?'P + k':'C − k'],['v','mod 26'],['c',E?'C<sub>i</sub>':'P<sub>i</sub>','out']];
  s.push(st('Write the letters and their numbers.',{set:Object.fromEntries([...t].flatMap((c,i)=>[['a'+i,E?c.toLowerCase():c],['p'+i,d2(num(c))]])),w:E?'C ≡ P + k (mod 26)':'P ≡ C − k (mod 26)'}));
  chunk(range(0,n-1),K.length).forEach((q,j)=>s.push(st(j?`Start the keyword again from ${K[0]}.`:`Write the keyword ${K.toLowerCase()} under the letters, with its numbers.`,{fly:j?q.map(i=>['w'+(i-K.length),'w'+i,1]):[],set:Object.fromEntries(q.flatMap(i=>[['w'+i,K[i%K.length].toLowerCase()],['k'+i,d2(num(K[i%K.length]))]]))})));
  let z='';for(let i=0;i<n;i++){const p=num(t[i]),kk=num(K[i%K.length]),u=E?p+kk:p-kk,v=md(u,26);z+=let_(v);
   s.push(st(`${p} ${sg} ${kk} = ${N(u)}${u!==v?`, mod 26 = ${v}`:''}, which is <b>${let_(v)}</b>.`,{src:['p'+i,'k'+i],fly:[['p'+i,'u'+i,1,0],['k'+i,'u'+i,1,0],['u'+i,'v'+i,1,1],['v'+i,'c'+i,0,2]],set:{['u'+i]:N(u),['v'+i]:d2(v),['c'+i]:E?let_(v):let_(v).toLowerCase()},w:`${t[i]} ${sg} ${K[i%K.length]}: ${p} ${sg} ${kk} = ${N(u)}${u!==v?` ≡ ${v}`:''} → ${let_(v)}`}))}
  s.push(st('Read the last row.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:lt(R,n),steps:s,ans:z}}});
topic({id:'playfair',ch:3,t:'Playfair cipher',src:'Chapter 3, slides 44 to 53. Tutorial 3, Q5',
 how:['Fill the 5 × 5 matrix: keyword first (no repeats), then the other letters. I and J share one box.','Split the message into pairs. If a pair has the same letter twice, put x between. If one letter is left, add x.','Same row: each letter moves right (decrypt: left).','Same column: each letter moves down (decrypt: up).','Not the same row or column: stay in your own row, take the other letter’s column.'],
 in:[['x','Text','t'],['k','Keyword','t'],MODE],ex:[['Lecture','parallel, monday',{x:'parallel',k:'monday',m:'Encrypt'}],['Lecture','balloon, monarchy',{x:'balloon',k:'monarchy',m:'Encrypt'}],['Lecture','the class is cancelled today, cryptography',{x:'the class is cancelled today',k:'cryptography',m:'Encrypt'}],['Tutorial 3','the key is hidden under the door pad, guidance',{x:'the key is hidden under the door pad',k:'guidance',m:'Encrypt'}],['Tutorial 3','decrypt it back',{x:'PO CL BX DR LG IY IB CG BG LX PO BI LZ LT TG IY',k:'guidance',m:'Decrypt'}]],
 chk:v=>!only(v.x)||!only(v.k)?'Type letters for the text and the keyword.':only(v.x).length>40?'Keep it to 40 letters.':v.m==='Decrypt'&&only(v.x).length%2?'A Playfair ciphertext has an even number of letters.':'',
 run({x,k,m}){const E=m==='Encrypt',J=s=>only(s).replace(/J/g,'I'),t=J(x),key=[...new Set(J(k))],rest=[...AZ].filter(c=>c!=='J'&&!key.includes(c)),M=[...key,...rest],pos=c=>[Math.floor(M.indexOf(c)/5),M.indexOf(c)%5],nm=c=>c==='I'?'I/J':c;
  const B=[];if(E)for(let i=0;i<t.length;){const a=t[i],b=t[i+1];if(b===undefined){B.push(a+(a==='X'?'Z':'X'));i++}else if(a===b){B.push(a+(a==='X'?'Z':'X'));i++}else{B.push(a+b);i+=2}}else B.push(...chunk(t,2));
  const id=(r,c)=>`m${r}_${c}`,s=[st(`Write the keyword ${k.toLowerCase()} into the matrix, row by row. Skip letters that already appeared.`,{part:'Matrix',set:Object.fromEntries(key.map(c=>[id(...pos(c)),nm(c)]))})];
  s.push(st('Fill the empty boxes with the remaining letters in alphabetical order. I and J share a box.',{set:Object.fromEntries(rest.map(c=>[id(...pos(c)),nm(c)]))}));
  s.push(st(E?'Split the message into pairs. Same letter twice in a pair: separate with x. One letter left at the end: add x.':'Split the ciphertext into pairs.',{part:'Pairs',set:Object.fromEntries(B.map((b,i)=>['b'+i,E?b.toLowerCase():b])),w:B.map(b=>E?b.toLowerCase():b).join(' ')}));
  const out=[];B.forEach((b,i)=>{const[r1,c1]=pos(b[0]),[r2,c2]=pos(b[1]),d=E?1:-1;let p,q,why;
   if(r1===r2){p=[r1,md(c1+d,5)];q=[r2,md(c2+d,5)];why=`Same row, so each letter moves ${E?'right':'left'}.`}else if(c1===c2){p=[md(r1+d,5),c1];q=[md(r2+d,5),c2];why=`Same column, so each letter moves ${E?'down':'up'}.`}else{p=[r1,c2];q=[r2,c1];why='Different row and column. Stay in your own row and take the other letter’s column.'}
   const X=M[p[0]*5+p[1]],Y=M[q[0]*5+q[1]];out.push(X+Y);
   s.push(st(`<b>${b}</b>: ${why} ${nm(b[0])} → ${nm(X)}, ${nm(b[1])} → ${nm(Y)}.`,{src:[id(r1,c1),id(r2,c2),'b'+i],fly:[[id(r1,c1),id(...p),1,0],[id(r2,c2),id(...q),1,1]],set:{['c'+i]:E?X+Y:(X+Y).toLowerCase()},w:`${E?b.toLowerCase():b} → ${E?X+Y:(X+Y).toLowerCase()} &nbsp; <small>${r1===r2?'same row':c1===c2?'same column':'swap columns'}</small>`}))});
  s.push(st(E?'Put the pairs together.':'Put the pairs together, then take out the extra x.',{ans:B.map((_,i)=>'c'+i),w:`<b>${E?'Ciphertext: '+out.join(' '):'Plaintext: '+out.join(' ').toLowerCase()}</b>`}));
  return{html:row(g('Matrix',grid('m',5,5,'pf')),g(E?'Plaintext → ciphertext':'Ciphertext → plaintext',tb(['Pair','Result'],B.map((_,i)=>[['b'+i],['c'+i,'','out']]),'pairs'))),steps:s,ans:out.join('')}}});
topic({id:'rotor',ch:3,t:'Rotor cipher',src:'Chapter 3, slides 65 and 66',
 how:['Follow the wire from the plaintext letter to the ciphertext letter.','After each letter the rotor turns one position, so all the wires move.','That is why the same letter can give a different output next time.'],
 in:[['x','Text (a to f)','t']],ex:[['Lecture','deaf',{x:'deaf'}],['Not in slides','fade',{x:'fade'}]],chk:v=>!/^[A-Fa-f]{1,10}$/.test(v.x.trim())?'This small rotor only has the letters a to f. Use up to 10 letters.':'',
 run({x}){const t=x.trim().toUpperCase(),P0=[2,1,5,4,0,3],map=(r,i)=>md(P0[md(i+r,6)]-r,6),s=[],y=i=>24+i*34;
  const svg=(r,h)=>`<svg viewBox="0 0 230 220" class="rot"><rect x="34" y="4" width="162" height="208" rx="4"/>${range(0,5).map(i=>`<line x1="48" y1="${y(map(r,i))}" x2="182" y2="${y(i)}" class="${h===i?'hotl':''}"/><circle cx="182" cy="${y(i)}" r="4"/><circle cx="48" cy="${y(i)}" r="4"/><text x="16" y="${y(i)+6}" class="${h>=0&&map(r,h)===i?'hott':''}">${AZ[i]}</text><text x="213" y="${y(i)+6}" class="${h===i?'hott':''}">${AZ[i].toLowerCase()}</text>`).join('')}</svg>`;
  s.push(st('Initial position. Small letters on the right are plaintext. Capital letters on the left are ciphertext.',{set:{rot:svg(0,-1),pn:'Initial position',...Object.fromEntries([...t].map((c,i)=>['a'+i,c.toLowerCase()]))}}));let z='';
  [...t].forEach((c,i)=>{const p=num(c),o=AZ[map(i,p)];z+=o;s.push(st(`Follow the wire from ${c.toLowerCase()}. It ends at <b>${o}</b>.`,{src:['a'+i],fly:[['a'+i,'c'+i,0]],set:{rot:svg(i,p),['c'+i]:o},w:`${c.toLowerCase()} → ${o} &nbsp; <small>${i?`after ${i} rotation${i>1?'s':''}`:'initial position'}</small>`}));
   if(i<t.length-1)s.push(st('The rotor turns one position. Every wire moves up by one place.',{set:{rot:svg(i+1,-1),pn:`After rotation ${i+1}`}}))});
  s.push(st(t==='DEAF'?'This also answers the question on the slide: f gives C because the rotor has already turned three times.':'Read the output.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>Ciphertext: ${z}</b>`}));
  return{html:row(g('<span data-c="pn"></span>','<div data-c="rot" class="rotw"></div>'),g('Message',lt([['a','Plain'],['c','Cipher','out']],t.length))),steps:s,ans:z}}});
topic({id:'vernam',ch:3,t:'Vernam cipher and one-time pad (XOR)',src:'Chapter 3, slides 70 to 72. The slide gives only the rule, so the bits here are made up for this page',
 how:['P ⊕ K = C and C ⊕ K = P.','XOR: same bits give 0, different bits give 1.','For a one-time pad, K is random, as long as P, and used once only.'],
 in:[['p','Plaintext bits','t'],['k','Key bits','t']],ex:[['Not in slides','10110010 ⊕ 01101100',{p:'10110010',k:'01101100'}]],chk:v=>!/^[01]{1,24}$/.test(v.p)||v.p.length!==v.k.length||!/^[01]+$/.test(v.k)?'Use the same number of 0s and 1s for both, up to 24 bits.':'',
 run({p,k}){const n=p.length,x=(a,b)=>a===b?'0':'1',c=[...p].map((b,i)=>x(b,k[i])).join(''),s=[st('Write the plaintext bits and the key bits. They have the same length.',{part:'Encrypt',set:Object.fromEntries([...p].flatMap((b,i)=>[['p'+i,b],['k'+i,k[i]]])),w:'P ⊕ K = C'})];
  [...p].forEach((b,i)=>s.push(st(`${b} ⊕ ${k[i]} = <b>${c[i]}</b>. ${b===k[i]?'Same bits, so 0.':'Different bits, so 1.'}`,{fly:[['p'+i,'c'+i,1],['k'+i,'c'+i,1]],set:{['c'+i]:c[i]}})));
  s[s.length-1].w=`${p} ⊕ ${k} = <b>${c}</b>`;s.push(st('Decrypt with the same key. The XOR cancels and the plaintext comes back.',{part:'Decrypt',fly:[...p].flatMap((_,i)=>[['c'+i,'q'+i,0]]),set:Object.fromEntries([...p].map((b,i)=>['q'+i,b])),ans:[...p].map((_,i)=>'q'+i),w:`${c} ⊕ ${k} = <b>${p}</b>`}));
  return{html:lt([['p','P'],['k','K'],['c','C = P ⊕ K','out'],['q','C ⊕ K']],n),steps:s,ans:c}}});
topic({id:'hill',ch:3,t:'Hill cipher',src:'Chapter 3, slides 73 to 77. Tutorial 3, Q6',
 how:['Cut the message into blocks the same size as the key matrix. Each block is a column.','Encrypt: C = K P (mod 26). Row × column, then add.','Decrypt: P = K⁻¹ C (mod 26).','For 2 × 2: K⁻¹ = det⁻¹ × [d −b; −c a] (mod 26). det must have an inverse mod 26.'],
 in:[['x','Text','t'],['k','Key rows (use ; )','t'],MODE],ex:[['Lecture','pay, 3 × 3 key',{x:'pay',k:'17 17 5; 21 18 21; 2 2 19',m:'Encrypt'}],['Lecture','LNS, decrypt',{x:'LNS',k:'17 17 5; 21 18 21; 2 2 19',m:'Decrypt'}],['Tutorial 3','meet me',{x:'meet me',k:'9 4; 5 7',m:'Encrypt'}],['Tutorial 3','UKIXUK, decrypt',{x:'UKIXUK',k:'9 4; 5 7',m:'Decrypt'}]],
 pk:k=>k.split(';').map(r=>r.trim().split(/[\s,]+/).map(Number)),
 chk(v){const K=this.pk(v.k),m=K.length;if(m<2||m>3||K.some(r=>r.length!==m||r.some(x=>!Number.isInteger(x))))return'Type a 2 × 2 or 3 × 3 key, like 9 4; 5 7';if(!only(v.x)||only(v.x).length>12)return'Use 1 to 12 letters.';const d=det(K);return gcd(md(d,26)||26,26)!==1?`det = ${N(d)} ≡ ${md(d,26)} (mod 26). It has no inverse, so this key cannot be used.`:''},
 run(v){const K=this.pk(v.k),m=K.length,E=v.m==='Encrypt';let t=only(v.x);while(t.length%m)t+='X';const s=[],B=chunk([...t].map(num),m);let M=K,H='';
  const mat=(k,A)=>grid(k,m,m,'br',(i,j)=>A?A[i][j]:'');
  if(!E){const d=det(K),D=md(d,26),di=inv(D,26),adj=adjg(K),Ki=adj.map(r=>r.map(x=>md(x*di,26)));M=Ki;
   H=row(g('K',mat('k',K)),op('→'),g('adj(K)',mat('j')),op('→'),g('K<sup>−1</sup> mod 26',mat('i')))+row(bx('d','det K'),bx('D','mod 26'),bx('di','det<sup>−1</sup>'));
   s.push(st('To decrypt we need the inverse matrix. Start with the determinant.',{part:'Inverse key',src:range(0,m-1).flatMap(i=>range(0,m-1).map(j=>`k${i}_${j}`)),set:{d:N(d),D},w:m===2?`det K = (${K[0][0]} × ${K[1][1]}) − (${K[0][1]} × ${K[1][0]}) = ${N(d)} ≡ ${D} (mod 26)`:`det K = ${range(0,2).map(j=>{const a=(j+1)%3,b=(j+2)%3;return`${K[0][j]}(${K[1][a]}·${K[2][b]} − ${K[1][b]}·${K[2][a]})`}).join(' + ')} = ${N(d)} ≡ ${D} (mod 26)`}));
   s.push(st(`Find the inverse of ${D} in Z26 with the EEA.`,{src:['D'],fly:[['D','di',0]],set:{di},w:invLines(D,26)}));
   s.push(st(m===2?'Swap the main diagonal, and change the sign of the other two.':'Find the adjugate: the nine cofactors, turned over (transposed).',{fly:m===2?[['k0_0','j1_1',1],['k1_1','j0_0',1],['k0_1','j0_1',1],['k1_0','j1_0',1]]:[],set:Object.fromEntries(adj.flatMap((r,i)=>r.map((x,j)=>[`j${i}_${j}`,N(x)]))),w:`adj(K) = [${adj.map(r=>r.map(N).join(' ')).join('; ')}]`}));
   s.push(st(`Multiply every number by ${di} and take mod 26.`,{fly:adj.flatMap((r,i)=>r.map((_,j)=>[`j${i}_${j}`,`i${i}_${j}`,0])),set:Object.fromEntries(Ki.flatMap((r,i)=>r.map((x,j)=>[`i${i}_${j}`,x]))),w:`K<sup>−1</sup> = ${di} × adj(K) mod 26 = [${Ki.map(r=>r.join(' ')).join('; ')}]`}))}
  const nm=E?'P':'C',om=E?'C':'P';H+=B.map((b,q)=>row(g(E?'K':'K<sup>−1</sup>',mat(`K${q}x`,M)),op('×'),g(nm,grid(`p${q}x`,m,1,'br')),op('='),g('sum',grid(`u${q}x`,m,1,'br')),op('≡'),g('mod 26',grid(`v${q}x`,m,1,'br')),op('='),g(om,grid(`c${q}x`,m,1,'br out')))).join('');
  let z='';B.forEach((b,q)=>{s.push(st(`Block ${q+1}: ${b.map(x=>`${let_(x)} = ${x}`).join(', ')}. Write it as a column.`,{part:`Block ${q+1}`,set:Object.fromEntries(b.map((x,i)=>[`p${q}x${i}_0`,x]))}));
   M.forEach((r,i)=>{const u=r.reduce((a,x,j)=>a+x*b[j],0),w=md(u,26);z+=let_(w);s.push(st(`Row ${i+1} × column: ${r.map((x,j)=>`${x} × ${b[j]}`).join(' + ')} = ${u}. ${u} mod 26 = ${w} = <b>${let_(w)}</b>.`,{src:[...r.map((_,j)=>`K${q}x${i}_${j}`),...b.map((_,j)=>`p${q}x${j}_0`)],fly:[[`p${q}x${i}_0`,`u${q}x${i}_0`,0,0],[`u${q}x${i}_0`,`v${q}x${i}_0`,0,1],[`v${q}x${i}_0`,`c${q}x${i}_0`,0,2]],set:{[`u${q}x${i}_0`]:u,[`v${q}x${i}_0`]:w,[`c${q}x${i}_0`]:let_(w)},w:`${r.map((x,j)=>`${x}·${b[j]}`).join(' + ')} = ${u} ≡ ${w} → ${let_(w)}`}))})});
  s.push(st('Join the blocks.',{ans:B.flatMap((_,q)=>range(0,m-1).map(i=>`c${q}x${i}_0`)),w:`<b>${E?'Ciphertext: '+z:'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:H,steps:s,ans:z}}});
const minor=(K,i,j)=>K.filter((_,a)=>a!==i).map(r=>r.filter((_,b)=>b!==j)),det=K=>K.length===1?K[0][0]:K[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(minor(K,0,j)),0),adjg=K=>K.map((_,i)=>K.map((_,j)=>((i+j)%2?-1:1)*det(minor(K,j,i))));
const zig=(n,d)=>{const o=[];let r=0,s=1;for(let i=0;i<n;i++){o.push(r);if(d>1){if(r===0)s=1;else if(r===d-1)s=-1;r+=s}}return o};
topic({id:'railfence',ch:3,t:'Rail fence cipher',src:'Chapter 3, slides 83 to 86. Tutorial 3, Q8',
 how:['Encrypt: write the message in a zigzag over the rows, then read row by row.','Decrypt: mark the zigzag first, fill the rows one by one with the ciphertext, then read along the zigzag.','Depth is the number of rows.'],
 in:[['x','Text','t'],['d','Depth','n'],MODE],ex:[['Lecture','meet you tonight, depth 2',{x:'meet you tonight',d:2,m:'Encrypt'}],['Lecture','the weather today…, depth 2',{x:'the weather today is so hot and dry',d:2,m:'Encrypt'}],['Lecture','depth 3',{x:'the weather today is so hot and dry',d:3,m:'Encrypt'}],['Lecture','depth 4',{x:'the weather today is so hot and dry',d:4,m:'Encrypt'}],['Tutorial 3','decrypt, depth 2',{x:'FLYILDODENTPLULFLEPTOSOSIL',d:2,m:'Decrypt'}],['Tutorial 3','decrypt, depth 3',{x:'FLYILDODENTPLULFLEPTOSOSIL',d:3,m:'Decrypt'},'Depth 3 gives no readable message, so depth 3 is not the key.'],['Tutorial 3','decrypt, depth 4',{x:'FLYILDODENTPLULFLEPTOSOSIL',d:4,m:'Decrypt'},'Depth 4 gives no readable message, so depth 4 is not the key. The answer is depth 2.']],
 chk:v=>!only(v.x)||only(v.x).length>40?'Use 1 to 40 letters.':v.d<2||v.d>8?'Use a depth from 2 to 8.':'',
 run({x,d,m}){const t=only(x),n=t.length,E=m==='Encrypt',Z=zig(n,d),R=range(0,d-1).map(r=>range(0,n-1).filter(i=>Z[i]===r)),ord=R.flat(),id=i=>`z${Z[i]}_${i}`,s=[];
  const H=g(E?'Plaintext':'Ciphertext',strip('a',n))+g('Zigzag',grid('z',d,n,'rail'))+g(E?'Ciphertext':'Plaintext',strip('c',n,'out'));let z='';
  s.push(st(`Write the ${E?'message':'ciphertext'} without spaces. It has ${n} letters.`,{set:Object.fromEntries([...t].map((c,i)=>['a'+i,E?c.toLowerCase():c])),w:`Depth = ${d}, length = ${n}`}));
  if(E){chunk(range(0,n-1),4).forEach((q,j)=>s.push(st(j?'Keep going along the zigzag.':`Go down, and at row ${d} turn back up.`,{part:j?0:'Write the zigzag',fly:q.map((i,o)=>['a'+i,id(i),1,o]),set:Object.fromEntries(q.map(i=>[id(i),t[i].toLowerCase()]))})));let o=0;
   R.forEach((q,r)=>{const b=o;o+=q.length;const T_=q.map(i=>t[i]).join('');z+=T_;s.push(st(`Read row ${r+1} from left to right.`,{part:r?0:'Read the rows',src:q.map(id),fly:q.map((i,j)=>[id(i),'c'+(b+j),1]),set:Object.fromEntries(q.map((i,j)=>['c'+(b+j),t[i]])),w:`Row ${r+1}: ${T_}`}))});
   s.push(st('That is the ciphertext.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>Ciphertext: ${grp(z)}</b>`}))}
  else{s.push(st(`Mark the zigzag for ${n} letters. Count the marks: ${R.map((q,r)=>`row ${r+1} has ${q.length}`).join(', ')}.`,{part:'Mark the zigzag',set:Object.fromEntries(range(0,n-1).map(i=>[id(i),'•'])),w:`Letters per row: ${R.map(q=>q.length).join(' + ')} = ${n}`}));let o=0;const P=Array(n);
   R.forEach((q,r)=>{const b=o;o+=q.length;q.forEach((i,j)=>P[i]=t[b+j]);s.push(st(`Take the next ${q.length} letters and fill row ${r+1}.`,{part:r?0:'Fill the rows',fly:q.map((i,j)=>['a'+(b+j),id(i),1]),set:Object.fromEntries(q.map((i,j)=>[id(i),t[b+j]])),w:`Row ${r+1}: ${t.slice(b,b+q.length)}`}))});
   chunk(range(0,n-1),4).forEach((q,j)=>s.push(st(j?'Keep reading along the zigzag.':'Now read along the zigzag, down and up.',{part:j?0:'Read the zigzag',fly:q.map((i,o)=>[id(i),'c'+i,1,o]),set:Object.fromEntries(q.map(i=>['c'+i,P[i].toLowerCase()]))})));z=P.join('');
   s.push(st('Look at the result. Is it a real sentence?',{ans:[...z].map((_,i)=>'c'+i),w:`<b>Plaintext: ${z.toLowerCase()}</b>`}))}
  return{html:H,steps:s,ans:z}}});
const padTo=(t,n,p)=>{let i=0;if(p)while(t.length%n)t+='XZ'[i++%2];return t};
topic({id:'keyless',ch:3,t:'Keyless transposition (rows in, columns out)',src:'Chapter 3, slides 87 to 90',
 how:['Choose the number of columns.','Write the message row by row.','Read it column by column.','The lecture pads the empty boxes with x, z.'],
 in:[['x','Text','t'],['c','Columns','n'],['p','Pad empty boxes','o',['Yes','No']]],ex:[['Lecture','meet you tonight, 4 columns',{x:'meet you tonight',c:4,p:'No'}],['Lecture','the weather today…, 5 columns',{x:'the weather today is so hot and dry',c:5,p:'Yes'}],['Lecture','6 columns',{x:'the weather today is so hot and dry',c:6,p:'Yes'}],['Lecture','7 columns',{x:'the weather today is so hot and dry',c:7,p:'Yes'},'Slide 90 types the fifth group as WOOD. Column 5 of its own table is e, o, o, d, so it is EOOD.']],
 chk:v=>!only(v.x)||only(v.x).length>60?'Use 1 to 60 letters.':v.c<2||v.c>12?'Use 2 to 12 columns.':'',
 run({x,c,p}){const t=padTo(only(x),c,p==='Yes'),n=t.length,r=Math.ceil(n/c),id=i=>`m${Math.floor(i/c)}_${i%c}`,s=[st(`Write the message without spaces.${n>only(x).length?' Extra x and z are added so the last row is full.':''}`,{set:Object.fromEntries([...t].map((k,i)=>['a'+i,k.toLowerCase()]))})];
  chunk(range(0,n-1),c).forEach((q,j)=>s.push(st(`Fill row ${j+1}.`,{part:j?0:'Write rows',fly:q.map((i,o)=>['a'+i,id(i),1,0]),set:Object.fromEntries(q.map(i=>[id(i),t[i].toLowerCase()])),w:`Row ${j+1}: ${q.map(i=>t[i].toLowerCase()).join(' ')}`})));let z='';const G=[];
  for(let j=0;j<c;j++){const q=range(0,r-1).map(i=>i*c+j).filter(i=>i<n),b=z.length,w=q.map(i=>t[i]).join('');z+=w;G.push(w);s.push(st(`Read column ${j+1} from top to bottom.`,{part:j?0:'Read columns',src:q.map(id),fly:q.map((i,o)=>[id(i),'c'+(b+o),1]),set:Object.fromEntries(q.map((i,o)=>['c'+(b+o),t[i]])),w:`Column ${j+1}: ${w}`}))}
  s.push(st('Join the columns.',{ans:[...z].map((_,i)=>'c'+i),w:`<b>Ciphertext: ${G.join(' ')}</b>`}));
  return{html:g('Plaintext',strip('a',n,'wrap'))+g('Table',grid('m',r,c))+g('Ciphertext',strip('c',n,'out wrap')),steps:s,ans:z}}});
const pkey=k=>{const a=/[\s,]/.test(k.trim())?k.trim().split(/[\s,]+/).map(Number):[...k.trim()].map(Number);return a},okKey=k=>{const a=pkey(k),n=a.length;return n>1&&n<13&&[...a].sort((x,y)=>x-y).every((x,i)=>x===i+1)},ikey=K=>{const D=[];K.forEach((j,i)=>D[j-1]=i+1);return D};
topic({id:'inversekey',ch:3,t:'Inverse permutation key',src:'Chapter 3, slides 95 to 97. Tutorial 3, Q9(a)',
 how:['Write the positions 1, 2, 3, … and the key under them.','If E[i] = j, then D[j] = i.','So swap the two rows, then sort by j. That is the decryption key.'],
 in:[['k','Encryption key','t']],ex:[['Lecture','5 1 2 4 3',{k:'5 1 2 4 3'}],['Lecture','6 2 5 1 3 4',{k:'6 2 5 1 3 4'}],['Lecture','1 3 9 2 4 7 8 5 6',{k:'1 3 9 2 4 7 8 5 6'}],['Tutorial 3','5 1 6 2 4 3 7',{k:'5 1 6 2 4 3 7'}]],chk:v=>okKey(v.k)?'':'The key must use every number from 1 to n once, like 5 1 2 4 3.',
 run({k}){const K=pkey(k),n=K.length,D=ikey(K),s=[st('Write the positions on top and the key below.',{set:Object.fromEntries(K.flatMap((j,i)=>[['p'+i,i+1],['e'+i,j],['q'+i,i+1]])),w:`E = (${K.join(', ')})`})];
  K.forEach((j,i)=>s.push(st(`Position ${i+1} has key ${j}. So E[${i+1}] = ${j}, and D[${j}] = ${i+1}. Write <b>${i+1}</b> under position ${j}.`,{keep:1,src:['e'+i,'q'+(j-1)],fly:[['p'+i,'d'+(j-1),1]],set:{['d'+(j-1)]:i+1},w:`E[${i+1}] = ${j} → D[${j}] = ${i+1}`})));
  s.push(st(D.join()===K.join()?'Here the inverse key is the same as the key.':'Read the bottom row. This is the decryption key.',{ans:D.map((_,i)=>'d'+i),w:`<b>D = (${D.join(', ')})</b>`}));
  return{html:g('Encryption key',lt([['p','Position i'],['e','E[i] = j']],n))+g('Decryption key',lt([['q','Position j'],['d','D[j] = i','out']],n)),steps:s,ans:D.join(' ')}}});
topic({id:'keyed',ch:3,t:'Keyed transposition (block)',src:'Chapter 3, slides 92 to 102',
 how:['Cut the message into blocks as long as the key.','Position i of the output takes the letter at position key[i].','To decrypt, do exactly the same with the inverse key.'],
 in:[['x','Text','t'],['k','Key','t'],MODE],ex:[['Lecture','abcde, 5 1 2 4 3',{x:'abcde',k:'5 1 2 4 3',m:'Encrypt'}],['Lecture','meetyo, 6 2 5 1 3 4',{x:'meetyo',k:'6 2 5 1 3 4',m:'Encrypt'}],['Lecture','meet you tonight at your house, 5 1 2 4 3',{x:'meet you tonight at your house',k:'5 1 2 4 3',m:'Encrypt'},'Slide 99 types the fourth block as ATMUO. From the table on slide 98 it is RTYUO.'],['Lecture','same message, 6 2 5 1 3 4',{x:'meet you tonight at your house',k:'6 2 5 1 3 4',m:'Encrypt'}],['Lecture','decrypt it back',{x:'YMETENOUOTAIGTHRTYUOEHOSU',k:'5 1 2 4 3',m:'Decrypt'}]],
 chk:v=>!only(v.x)||only(v.x).length>60?'Use 1 to 60 letters.':okKey(v.k)?'':'The key must use every number from 1 to n once, like 5 1 2 4 3.',
 run({x,k,m}){const E=m==='Encrypt',K0=pkey(k),K=E?K0:ikey(K0),n=K.length,t=padTo(only(x),n,1),B=chunk(t,n),s=[];
  if(!E)s.push(st('To decrypt, first turn the key around: if E[i] = j then D[j] = i.',{w:`E = (${K0.join(', ')}) → D = (${K.join(', ')})`}));
  s.push(st(`The key has ${n} numbers, so cut the text into blocks of ${n}.${t.length>only(x).length?' The last block is filled with x, z.':''}`,{set:Object.fromEntries(B.flatMap((b,r)=>[...b].map((c,i)=>[`a${r}_${i}`,E?c.toLowerCase():c]))),w:`${E?'Key':'Inverse key'} = (${K.join(', ')})`}));let z='';
  B.forEach((b,r)=>{const o=K.map(j=>b[j-1]).join('');z+=o;s.push(st(r?`Block ${r+1}, the same way.`:`The key says ${K.join(', ')}. So box 1 takes letter ${K[0]}, box 2 takes letter ${K[1]}, and so on.`,{part:r?0:'Permute',fly:K.map((j,i)=>[`a${r}_${j-1}`,`c${r}_${i}`,1,r?0:i]),set:Object.fromEntries([...o].map((c,i)=>[`c${r}_${i}`,E?c:c.toLowerCase()])),w:`${E?b.toLowerCase():b} → ${E?o:o.toLowerCase()}`}))});
  s.push(st('Join the blocks.',{ans:B.flatMap((b,r)=>K.map((_,i)=>`c${r}_${i}`)),w:`<b>${E?'Ciphertext: '+grp(z,n):'Plaintext: '+z.toLowerCase()}</b>`}));
  return{html:row(...B.map((_,r)=>g('Block '+(r+1),`<div class="blk2">${`<table class="mx"><thead><tr>${K.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody><tr>${K.map((_,i)=>el(`a${r}_${i}`)).join('')}</tr></tbody></table>`}${`<table class="mx out"><tbody><tr>${K.map((_,i)=>el(`c${r}_${i}`)).join('')}</tr><tr>${K.map(j=>`<th>${j}</th>`).join('')}</tr></tbody></table>`}</div>`)))+`<p class="tnote">Top: positions 1 to ${n}. Bottom: the ${E?'key':'inverse key'}.</p>`,steps:s,ans:z}}});
topic({id:'columnar',ch:3,t:'Columnar transposition, one or two stages',src:'Chapter 3, slides 103 to 110. Tutorial 3, Q9(b)',
 how:['Encrypt: write row by row, reorder the columns with the key, read column by column.','Decrypt: write column by column, put the columns back in order, read row by row.','Two stages: do the whole thing twice with the same key.'],
 in:[['x','Text','t'],['k','Key','t'],['n','Stages','o',['1','2']],MODE],ex:[['Lecture','meet you tonight at your house, 1 stage',{x:'meet you tonight at your house',k:'5 1 2 4 3',n:'1',m:'Encrypt'}],['Lecture','2 stages',{x:'meet you tonight at your house',k:'5 1 2 4 3',n:'2',m:'Encrypt'}],['Tutorial 3','decrypt the quotation, 2 stages',{x:'WUEA IXBA PYRS NHSR PSTS BHRT OAFL STTB AIUS OUHA FHIZ EIOI ITHT ARNZ',k:'5 1 6 2 4 3 7',n:'2',m:'Decrypt'}],['Tutorial 3','encrypt it again',{x:'a ship in harbour is safe but that is not what ships are built for xyzz',k:'5 1 6 2 4 3 7',n:'2',m:'Encrypt'}]],
 chk:v=>!only(v.x)||only(v.x).length>72?'Use 1 to 72 letters.':okKey(v.k)?'':'The key must use every number from 1 to n once, like 5 1 2 4 3.',
 run({x,k,n:S,m}){const E=m==='Encrypt',K=pkey(k),n=K.length;let t=padTo(only(x),n,1);const L=t.length,r=L/n,s=[],H=[];
  const hd=(h,b,c='')=>`<table class="mx ${c}"><thead><tr>${h.map(j=>`<th>${j}</th>`).join('')}</tr></thead>${b.replace(/<\/?table[^>]*>/g,'')}</table>`,lo=c=>E?c.toLowerCase():c;
  s.push(st(E?`Write the message without spaces.${L>only(x).length?' Empty boxes get x, z.':''}`:`The ciphertext has ${L} letters and the key has ${n} numbers, so each column has ${L} ÷ ${n} = ${r} letters.`,{set:Object.fromEntries([...t].map((c,i)=>['a0_'+i,c])),w:`Key = (${K.join(', ')})${E?'':`, columns of ${r}`}`}));
  for(let q=0;q<+S;q++){const A=(i,j)=>`A${q}x${i}_${j}`,B=(i,j)=>`B${q}x${i}_${j}`,I=i=>`a${q}_${i}`,O=i=>`a${q+1}_${i}`,tg=+S>1?`Stage ${q+1}: `:'';
   const TA=g('Columns in normal order',hd(range(1,n),grid(`A${q}x`,r,n))),TB=g('Columns in key order',hd(K,grid(`B${q}x`,r,n)));H.push(row(E?TA:TB,op('→'),E?TB:TA)+g(q===+S-1?(E?'Ciphertext':'Plaintext'):'After stage 1',strip(`a${q+1}_`,L,'wrap'+(q===+S-1?' out':''))));
   if(E){for(let i=0;i<r;i++)s.push(st(`${tg}write row ${i+1}.`.replace(/^./,c=>c.toUpperCase()),{part:i?0:tg+'write rows',fly:range(0,n-1).map(j=>[I(i*n+j),A(i,j),1]),set:Object.fromEntries(range(0,n-1).map(j=>[A(i,j),t[i*n+j]]))}));
    K.forEach((c,j)=>s.push(st(`The key says ${c}, so column ${c} moves to place ${j+1}.`,{part:j?0:tg+'reorder columns',fly:range(0,r-1).map(i=>[A(i,c-1),B(i,j),1]),set:Object.fromEntries(range(0,r-1).map(i=>[B(i,j),t[i*n+c-1]]))})));
    let z='';K.forEach((c,j)=>{const b=j*r,w=range(0,r-1).map(i=>t[i*n+c-1]).join('');z+=w;s.push(st(`Read down column ${c}.`,{part:j?0:tg+'read columns',src:range(0,r-1).map(i=>B(i,j)),fly:range(0,r-1).map(i=>[B(i,j),O(b+i),1]),set:Object.fromEntries([...w].map((ch,i)=>[O(b+i),ch])),w:`Column ${c}: ${w}`}))});t=z}
   else{K.forEach((c,j)=>s.push(st(`Write the next ${r} letters down the column with key ${c}.`,{part:j?0:tg+'write columns',fly:range(0,r-1).map(i=>[I(j*r+i),B(i,j),1]),set:Object.fromEntries(range(0,r-1).map(i=>[B(i,j),t[j*r+i]])),w:`Column ${c}: ${t.slice(j*r,j*r+r)}`})));
    K.forEach((c,j)=>s.push(st(`This column has key ${c}, so it goes back to place ${c}.`,{part:j?0:tg+'put columns back',fly:range(0,r-1).map(i=>[B(i,j),A(i,c-1),1]),set:Object.fromEntries(range(0,r-1).map(i=>[A(i,c-1),t[j*r+i]]))})));
    const P=Array(L);K.forEach((c,j)=>range(0,r-1).forEach(i=>P[i*n+c-1]=t[j*r+i]));const z=P.join('');for(let i=0;i<r;i++)s.push(st(`Read row ${i+1}.`,{part:i?0:tg+'read rows',src:range(0,n-1).map(j=>A(i,j)),fly:range(0,n-1).map(j=>[A(i,j),O(i*n+j),1]),set:Object.fromEntries(range(0,n-1).map(j=>[O(i*n+j),z[i*n+j]])),w:`Row ${i+1}: ${z.slice(i*n,i*n+n)}`}));t=z}}
  s.push(st(E?'That is the ciphertext.':'Now it can be read.',{ans:range(0,L-1).map(i=>`a${S}_${i}`),w:`<b>${E?'Ciphertext: '+grp(t,r):'Plaintext: '+t.toLowerCase()}</b>`}));
  return{html:g(E?'Plaintext':'Ciphertext',strip('a0_',L,'wrap'))+H.join(''),steps:s,ans:t}}});
topic({id:'polybius',ch:3,t:'Polybius cipher',src:'Tutorial 3, Q10',
 how:['Find the letter in the 5 × 5 matrix.','Write the row number, then the column number.','Decrypt: use the two numbers to find the letter.'],
 in:[['x','Text','t']],ex:[['Tutorial 3','multimedia',{x:'multimedia'}]],chk:v=>!only(v.x)||only(v.x).length>24?'Use 1 to 24 letters.':'',
 run({x}){const M='ZQPFEYROGDXSNHCWTMIBVULKA',t=only(x).replace(/J/g,'I'),n=t.length,s=[st('Write the message. The matrix is the key.',{set:Object.fromEntries([...t].map((c,i)=>['a'+i,c.toLowerCase()]))})],o=[];
  [...t].forEach((c,i)=>{const p=M.indexOf(c),r=Math.floor(p/5),k=p%5;o.push(`${r+1}${k+1}`);s.push(st(`${c.toLowerCase()} is in row ${r+1}, column ${k+1}. Write <b>${r+1}${k+1}</b>.`,{src:[`m${r}_${k}`,'a'+i],fly:[['rh'+r,'c'+i,1,0],['ch'+k,'c'+i,1,1]],set:{['c'+i]:`${r+1}${k+1}`},w:`${c.toLowerCase()} → row ${r+1}, column ${k+1} → ${r+1}${k+1}`}))});
  s.push(st('Write the numbers in order.',{ans:o.map((_,i)=>'c'+i),w:`<b>Ciphertext: ${o.join(' ')}</b>`}));
  return{html:row(g('Key matrix',`<table class="mx pf"><thead><tr><th></th>${range(0,4).map(j=>`<th data-c="ch${j}">${j+1}</th>`).join('')}</tr></thead><tbody>${range(0,4).map(i=>`<tr><th data-c="rh${i}">${i+1}</th>${range(0,4).map(j=>el(`m${i}_${j}`,M[i*5+j]==='I'?'i/j':M[i*5+j].toLowerCase())).join('')}</tr>`).join('')}</tbody></table>`),g('Message',lt([['a','Letter'],['c','Row, column','out']],n))),steps:s,ans:o.join(' ')}}});
