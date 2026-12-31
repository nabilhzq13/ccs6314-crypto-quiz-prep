/* ---------- maths helpers ---------- */
const md=(a,n)=>((a%n)+n)%n, N=x=>x<0?'−'+(-x):''+x, d2=x=>String(x).padStart(2,'0');
const mm=(a,b,n)=>Number(BigInt(a)*BigInt(b)%BigInt(n));
const pow=(a,x,n)=>{let y=1n,b=BigInt(md(a,n)),m=BigInt(n);x=BigInt(x);while(x>0n){if(x&1n)y=y*b%m;b=b*b%m;x>>=1n}return Number(y%m)};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const euclid=(a,b)=>{const R=[];let r1=a,r2=b;while(r2>0){const q=Math.floor(r1/r2),r=r1-q*r2;R.push({q,r1,r2,r});r1=r2;r2=r}return R};
const inv=(a,n)=>{let r1=n,r2=md(a,n),t1=0,t2=1;while(r2){const q=Math.floor(r1/r2);[r1,r2]=[r2,r1-q*r2];[t1,t2]=[t2,t1-q*t2]}return r1===1?md(t1,n):null};
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const primesTo=m=>{const o=[];for(let i=2;i<=m;i++)if(isP(i))o.push(i);return o};
const factor=n=>{const o=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)o.push([p,e])}if(n>1)o.push([n,1]);return o};
const phi=n=>n===1?1:factor(n).reduce((s,[p,e])=>s*(p**e-p**(e-1)),1);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sup=(b,e)=>`${b}<sup>${e}</sup>`, sub=(b,i)=>`${b}<sub>${i}</sub>`;
const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ', num=c=>AZ.indexOf(c.toUpperCase()), let_=n=>AZ[md(n,26)], only=s=>s.toUpperCase().replace(/[^A-Z]/g,'');
const chunk=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o};
const hx=b=>b.toString(16).toUpperCase().padStart(2,'0'), bin=(x,n)=>x.toString(2).padStart(n,'0');
const range=(a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(i);return o};

/* Back substitution written the way the lecture writes it (Ch 2 slide 52 and 67) */
function backsub(a,n){
  const R=euclid(n,a),g=gcd(a,n),roman=['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv'];
  const fw=R.map((e,i)=>({eq:`${e.r1} = ${e.r2}(${e.q}) + ${e.r}`,re:e.r?`${e.r} = ${e.r1} − ${e.r2}(${e.q})`:'',tag:'('+(roman[i]||i+1)+')'}));
  const bk=[];if(g!==1)return{fw,bk,g,inv:null};
  const L=R.filter(e=>e.r>0);
  if(!L.length)return{fw,bk:[{t:'1 = 1(1)'}],g,inv:1};
  let k=L.length-1,x=1,y=-L[k].q,A=L[k].r1,B=L[k].r2;
  const show=(x,A,y,B)=>`1 = ${N(x)}(${A}) ${y<0?'−':'+'} ${Math.abs(y)}(${B})`;
  bk.push({t:`1 = ${A} − ${B}(${L[k].q})`,from:k,why:`start from equation ${fw[k].tag}`});
  for(k--;k>=0;k--){const e=L[k];
    bk.push({t:`1 = ${N(x)}(${A}) ${y<0?'−':'+'} ${Math.abs(y)}[${e.r1} − ${e.r2}(${e.q})]`,from:k,why:`replace ${B} using equation ${fw[k].tag}`});
    [x,A,y,B]=[y,e.r1,x-y*e.q,e.r2];bk.push({t:show(x,A,y,B),why:'open the bracket and collect terms'});}
  return{fw,bk,g,x,y,inv:md(y,n)};
}
/* EEA lines for "find the inverse" inside other topics */
function invLines(a,n){const s=backsub(a,n);return[...s.fw.map(f=>f.eq+(f.re?` → ${f.re}`:'')),...s.bk.map(b=>b.t),s.y<0?`inverse = ${N(s.y)} + ${n} = <b>${s.inv}</b>`:`inverse = <b>${s.inv}</b>`,`Proof: ${a} × ${s.inv} mod ${n} = ${a*s.inv} mod ${n} = 1`]}
/* a^x mod n, written like Ch 7 slide 85 */
function powLines(a,x,n){
  const b=x.toString(2),bits=[...b].reverse(),sq=[];let v=md(a,n);bits.forEach((_,i)=>{sq.push(v);v=mm(v,v,n)});
  const use=bits.map((c,i)=>c==='1'?i:-1).filter(i=>i>=0).reverse(),y=pow(a,x,n);
  if(x<4&&a**x<1e7)return[`${sup(a,x)} = ${a**x} ≡ ${y} (mod ${n})`];
  return[`${x} = (${b})<sub>2</sub> = ${use.map(i=>2**i).join(' + ')}`,
    sq.map((s,i)=>`${sup(a,2**i)} ≡ ${s}`).join(', ')+` (mod ${n})`,
    `${sup(a,x)} ≡ ${use.map(i=>sup(a,2**i)).join(' · ')} ≡ ${use.map(i=>sq[i]).join(' · ')} ≡ <b>${y}</b> (mod ${n})`];
}

/* ---------- stage builders ---------- */
const el=(id,t='',c='')=>`<td data-c="${id}" class="${c}">${t}</td>`;
const cel=x=>Array.isArray(x)?el(...x):x;
const tb=(head,rows,c='')=>`<table class="${c}">${head?`<thead><tr>${head.map(h=>Array.isArray(h)?`<th data-c="${h[0]}">${h[1]}</th>`:`<th>${h}</th>`).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr>${r.map(cel).join('')}</tr>`).join('')}</tbody></table>`;
/* rows of letters: [key,label,class] and n columns, cells are key+i */
const lt=(rows,n,c='')=>`<table class="lt ${c}"><tbody>${rows.map(([k,l,cc])=>`<tr><th>${l}</th>${range(0,n-1).map(i=>el(k+i,'',cc||'')).join('')}</tr>`).join('')}</tbody></table>`;
const strip=(k,n,c='',val=()=>'')=>`<table class="strip ${c}"><tbody><tr>${range(0,n-1).map(i=>el(k+i,val(i))).join('')}</tr></tbody></table>`;
const grid=(k,r,c,cl='',val=()=>'')=>`<table class="mx ${cl}"><tbody>${range(0,r-1).map(i=>`<tr>${range(0,c-1).map(j=>el(`${k}${i}_${j}`,val(i,j))).join('')}</tr>`).join('')}</tbody></table>`;
const bx=(id,l,v='',c='')=>`<div class="bx ${c}"><span>${l}</span><b data-c="${id}">${v}</b></div>`;
const g=(t,...h)=>`<figure><figcaption>${t}</figcaption>${h.join('')}</figure>`;
const row=(...h)=>`<div class="row">${h.join('')}</div>`, op=s=>`<i class="op">${s}</i>`;
const st=(say,o={})=>({say,...o});
const T=[],topic=o=>T.push(o);

/* ---------- tables from the slides ---------- */
const PC1=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4];
const PC2=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32];
const IP=[58,50,42,34,26,18,10,2,60,52,44,36,28,20,12,4,62,54,46,38,30,22,14,6,64,56,48,40,32,24,16,8,57,49,41,33,25,17,9,1,59,51,43,35,27,19,11,3,61,53,45,37,29,21,13,5,63,55,47,39,31,23,15,7];
const EX=[32,1,2,3,4,5,4,5,6,7,8,9,8,9,10,11,12,13,12,13,14,15,16,17,16,17,18,19,20,21,20,21,22,23,24,25,24,25,26,27,28,29,28,29,30,31,32,1];
const PP=[16,7,20,21,29,12,28,17,1,15,23,26,5,18,31,10,2,8,24,14,32,27,3,9,19,13,30,6,22,11,4,25];
const SB=[`14 4 13 1 2 15 11 8 3 10 6 12 5 9 0 7 0 15 7 4 14 2 13 1 10 6 12 11 9 5 3 8 4 1 14 8 13 6 2 11 15 12 9 7 3 10 5 0 15 12 8 2 4 9 1 7 5 11 3 14 10 0 6 13`,
`15 1 8 14 6 11 3 4 9 7 2 13 12 0 5 10 3 13 4 7 15 2 8 14 12 0 1 10 6 9 11 5 0 14 7 11 10 4 13 1 5 8 12 6 9 3 2 15 13 8 10 1 3 15 4 2 11 6 7 12 0 5 14 9`,
`10 0 9 14 6 3 15 5 1 13 12 7 11 4 2 8 13 7 0 9 3 4 6 10 2 8 5 14 12 11 15 1 13 6 4 9 8 15 3 0 11 1 2 12 5 10 14 7 1 10 13 0 6 9 8 7 4 15 14 3 11 5 2 12`,
`7 13 14 3 0 6 9 10 1 2 8 5 11 12 4 15 13 8 11 5 6 15 0 3 4 7 2 12 1 10 14 9 10 6 9 0 12 11 7 13 15 1 3 14 5 2 8 4 3 15 0 6 10 1 13 8 9 4 5 11 12 7 2 14`,
`2 12 4 1 7 10 11 6 8 5 3 15 13 0 14 9 14 11 2 12 4 7 13 1 5 0 15 10 3 9 8 6 4 2 1 11 10 13 7 8 15 9 12 5 6 3 0 14 11 8 12 7 1 14 2 13 6 15 0 9 10 4 5 3`,
`12 1 10 15 9 2 6 8 0 13 3 4 14 7 5 11 10 15 4 2 7 12 9 5 6 1 13 14 0 11 3 8 9 14 15 5 2 8 12 3 7 0 4 10 1 13 11 6 4 3 2 12 9 5 15 10 11 14 1 7 6 0 8 13`,
`4 11 2 14 15 0 8 13 3 12 9 7 5 10 6 1 13 0 11 7 4 9 1 10 14 3 5 12 2 15 8 6 1 4 11 13 12 3 7 14 10 15 6 8 0 5 9 2 6 11 13 8 1 4 10 7 9 5 0 15 14 2 3 12`,
`13 2 8 4 6 15 11 1 10 9 3 14 5 0 12 7 1 15 13 8 10 3 7 4 12 5 6 11 0 14 9 2 7 11 4 1 9 12 14 2 0 6 10 13 15 3 5 8 2 1 14 7 4 10 8 13 15 12 9 0 3 5 6 11`].map(s=>chunk(s.split(' ').map(Number),16));
/* AES S-box, built from its definition so no typing slips */
const SX=(()=>{const s=Array(256);let p=1,q=1;const r=(x,n)=>((x<<n)|(x>>(8-n)))&255;do{p=(p^(p<<1)^(p&128?0x1B:0))&255;q^=q<<1;q^=q<<2;q^=q<<4;q&=255;if(q&128)q^=9;s[p]=q^r(q,1)^r(q,2)^r(q,3)^r(q,4)^0x63}while(p!==1);s[0]=0x63;return s})();
const IX=(()=>{const o=Array(256);SX.forEach((v,i)=>o[v]=i);return o})();
const gm=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a=(a<<1)^(a&128?0x11B:0);b>>=1}return r};
const MIX=[[2,3,1,1],[1,2,3,1],[1,1,2,3],[3,1,1,2]], IMIX=[[14,11,13,9],[9,14,11,13],[13,9,14,11],[11,13,9,14]];
const poly=x=>{const o=[];for(let i=31;i>=0;i--)if((x>>>i)&1)o.push(i===0?'1':i===1?'x':sup('x',i));return o.join(' + ')||'0'};
/* SHA-256 for the HMAC topic */
const sha256=bytes=>{const K=[],H=[];let c=0;for(let n=2;c<64;n++)if(isP(n)){const f=e=>{const v=n**e;return Math.floor((v-Math.floor(v))*2**32)>>>0};if(c<8)H.push(f(1/2));K.push(f(1/3));c++}
  const m=[...bytes,128];while(m.length%64!==56)m.push(0);const L=bytes.length*8;for(let i=7;i>=0;i--)m.push(Math.floor(L/2**(8*i))&255);
  const R=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<m.length;o+=64){const w=[];for(let i=0;i<16;i++)w[i]=(m[o+4*i]<<24|m[o+4*i+1]<<16|m[o+4*i+2]<<8|m[o+4*i+3])>>>0;
    for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(R(a,7)^R(a,18)^a>>>3)+w[i-7]+(R(b,17)^R(b,19)^b>>>10))>>>0}
    let[a,b,cc,d,e,f,gg,h]=H;for(let i=0;i<64;i++){const t1=(h+(R(e,6)^R(e,11)^R(e,25))+((e&f)^(~e&gg))+K[i]+w[i])>>>0,t2=((R(a,2)^R(a,13)^R(a,22))+((a&b)^(a&cc)^(b&cc)))>>>0;h=gg;gg=f;f=e;e=(d+t1)>>>0;d=cc;cc=b;b=a;a=(t1+t2)>>>0}
    [a,b,cc,d,e,f,gg,h].forEach((v,i)=>H[i]=(H[i]+v)>>>0)}
  return H.flatMap(v=>[v>>>24,v>>>16&255,v>>>8&255,v&255])};
