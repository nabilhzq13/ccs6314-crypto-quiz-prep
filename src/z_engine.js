/* ================= Engine: draws a stage, then plays its steps ================= */
const $=s=>document.querySelector(s),inn=$('#in'),still=matchMedia('(prefers-reduced-motion:reduce)');
const CH={1:'Introduction',2:'Mathematical background I',3:'Classical ciphers',4:'DES',5:'AES',6:'Modes of operation',7:'Mathematical background II',9:'Asymmetric-key ciphers',10:'Hash functions',11:'Message authentication codes',12:'Digital signatures',13:'Entity authentication'};
let topicNow,vals,R,k=0,map={},old=[],cur=[],tok=0,settled=true,playing=false,timer=0,speed=1,acted=false;
const plain=h=>{const d=document.createElement('div');d.innerHTML=String(h).replace(/<small>.*?<\/small>/g,'').replace(/<sup>/g,'^').replace(/<sub>/g,'').replace(/<br>/g,'\n');return d.textContent.trim()};

function base(){inn.innerHTML=R.html+'<svg id="ov" aria-hidden="true"><defs>'+['a','b'].map((x,i)=>`<marker id="m${x}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="${i?6:5}" markerHeight="${i?6:5}" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker>`).join('')+'</defs><g id="og"></g><g id="cg"></g></svg>';
  map={};old=[];cur=[];inn.querySelectorAll('[data-c]').forEach(e=>{map[e.dataset.c]=e;const s=e.closest('.bits')&&e.querySelector('small');if(s)e._s=s.outerHTML})}
function put(id,v){const e=map[id];if(!e)return;e.innerHTML=v+(e._s||'');e.classList.toggle('on',v!=='')}
function clear(){inn.querySelectorAll('.src,.new,.ans').forEach(e=>e.classList.remove('src','new','ans'));inn.querySelectorAll('.chip').forEach(e=>e.remove());cur=[];draw()}
function apply(s){for(const i in s.set||{})put(i,s.set[i]);for(const i in s.cls||{})map[i]?.classList.add(s.cls[i]);if(s.keep)old.push(...s.fly||[])}

/* arrows: start and end just outside the text, bend a little, go over the top when both cells are in one row */
function pt(id){const e=map[id],r=e.getBoundingClientRect(),o=inn.getBoundingClientRect(),n=plain(e.innerHTML).length;return{x:r.left-o.left+r.width/2,y:r.top-o.top+r.height/2,hw:Math.min(r.width/2-1,Math.max(11,Math.min(n,14)*5+5)),hh:Math.min(r.height/2-2,12),w:r.width/2}}
function path(f){if(!map[f[0]]||!map[f[1]])return'';const a=pt(f[0]),b=pt(f[1]),dx=b.x-a.x,dy=b.y-a.y;if(Math.hypot(dx,dy)<6)return'';const r=x=>x.toFixed(1);
  if(Math.abs(dy)<8){const y=Math.min(a.y-a.hh,b.y-b.hh),h=Math.min(44,12+Math.abs(dx)*.16);return`M${r(a.x)} ${r(a.y-a.hh)}Q${r((a.x+b.x)/2)} ${r(y-h)} ${r(b.x)} ${r(b.y-b.hh-2)}`}
  if(Math.abs(dx)<10&&Math.abs(dy)>76){const s=dy>0?1:-1,x=a.x+a.hw*.75,q=a.x+a.w+8;return`M${r(x)} ${r(a.y+s*5)}Q${r(q)} ${r((a.y+b.y)/2)} ${r(b.x+b.hw*.6)} ${r(b.y-s*(b.hh-1))}`}
  const e=(p,s)=>{const m=Math.min(p.hw/(Math.abs(dx)||1e-6),p.hh/(Math.abs(dy)||1e-6),.46);return[p.x+s*dx*m,p.y+s*dy*m]},[x1,y1]=e(a,1),[x2,y2]=e(b,-1),c=.07;
  return`M${r(x1)} ${r(y1)}Q${r((x1+x2)/2-dy*c)} ${r((y1+y2)/2+dx*c)} ${r(x2)} ${r(y2)}`}
function draw(){const o=$('#og'),c=$('#cg');if(!o)return;o.innerHTML=old.map(f=>`<path class="old" d="${path(f)}" marker-end="url(#mb)"/>`).join('');c.innerHTML=cur.map(f=>`<path d="${path(f)}" marker-end="url(#ma)"/>`).join('')}

const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* one group of arrows: draw them and let the value slide along */
function flyGroup(G,t){return new Promise(done=>{const items=G.map(f=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path'),d=path(f);p.setAttribute('d',d||'M0 0');$('#cg').append(p);const L=d?p.getTotalLength():0;p.style.strokeDasharray=L;p.style.strokeDashoffset=L;let c=0;if(f[2]&&L){c=document.createElement('div');c.className='chip';c.textContent=plain(map[f[0]].innerHTML).slice(0,12);inn.append(c);c._w=c.offsetWidth/2;c._h=c.offsetHeight/2}return{p,L,c}});
  const T0=performance.now(),D=(G.some(f=>f[2])?760:420)/speed;const fr=now=>{if(t!==tok){items.forEach(i=>i.c&&i.c.remove());return done(false)}const u=Math.min(1,Math.max(0,(now-T0)/D)),z=u<.5?2*u*u:1-2*(1-u)*(1-u);
    items.forEach(({p,L,c})=>{p.style.strokeDashoffset=L*(1-z);if(c){const q=p.getPointAtLength(L*z);c.style.transform=`translate(${q.x-c._w}px,${q.y-c._h}px)`}});
    if(u<1)requestAnimationFrame(fr);else{items.forEach(({p,c})=>{p.style.strokeDasharray='none';p.setAttribute('marker-end','url(#ma)');if(c)c.remove()});done(true)}};requestAnimationFrame(fr)})}

function reveal(s){const ids=[...(s.src||[]),...(s.fly||[]).flatMap(f=>[f[0],f[1]]),...(s.ans||[]),...Object.keys(s.set||{})].filter(i=>map[i]);if(!ids.length)return;const st=$('#stage'),R_=ids.slice(0,40).map(i=>map[i].getBoundingClientRect()),S=st.getBoundingClientRect(),l=Math.min(...R_.map(r=>r.left)),r=Math.max(...R_.map(r=>r.right));
  if(l<S.left+116||r>S.right-16){const w=S.width-132,go=r-l>w?l-S.left-120:(l+r)/2-(S.left+116+w/2);st.scrollBy({left:go,behavior:still.matches?'auto':'smooth'})}
  if(!acted)return;const t=Math.min(...R_.map(r=>r.top)),b=Math.max(...R_.map(r=>r.bottom)),bh=$('#bar').offsetHeight,H=innerHeight-bh;if(b>H-14||t<14){const dy=b-t>H-60?t-30:b>H-14?Math.min(b-H+34,t-30):t-60;scrollBy({top:dy,behavior:still.matches?'auto':'smooth'})}}

async function show(n,anim){n=Math.max(0,Math.min(R.steps.length-1,n));const t=++tok;clearTimeout(timer);
  if(n===k+1&&settled)clear();else{base();for(let i=0;i<n;i++)apply(R.steps[i]);if(n>0&&old.length)draw()}
  if(n===k+1&&settled&&0);k=n;const s=R.steps[n];settled=false;ui();
  (s.src||[]).forEach(i=>map[i]?.classList.add('src'));for(const i in s.cls||{})map[i]?.classList.add(s.cls[i]);
  const F=s.fly||[],set=s.set||{},tg=new Set(F.map(f=>f[1])),mark=i=>{put(i,set[i]);if(map[i]&&set[i]!=='')map[i].classList.add('new')};
  if(anim)reveal(s);
  if(anim&&!still.matches&&F.length){if(!F.length)await wait(0);const G=[...new Set(F.map(f=>f[3]||0))].sort((a,b)=>a-b);for(const o of G){const g_=F.filter(f=>(f[3]||0)===o);if(!await flyGroup(g_,t))return;g_.forEach(f=>f[1]in set&&mark(f[1]))}for(const i in set)if(!tg.has(i))mark(i);cur=F}
  else{if(anim&&!still.matches){await wait(160/speed);if(t!==tok)return}for(const i in set)mark(i);cur=F}
  if(s.keep)old.push(...F);(s.ans||[]).forEach(i=>map[i]?.classList.add('ans'));draw();settled=true;
  if(playing){if(k>=R.steps.length-1)stop();else timer=setTimeout(()=>show(k+1,true),(750+30*plain(s.say).length)/speed)}}
function ui(){const s=R.steps[k],n=R.steps.length;$('#say').innerHTML=s.say;$('#rng').max=n-1;$('#rng').value=k;$('#cnt').textContent=`${k+1} of ${n}`;$('#prev').disabled=k===0;$('#next').disabled=k===n-1;
  let w=null;document.querySelectorAll('#work button').forEach(b=>{const i=+b.dataset.k;b.classList.remove('now');b.classList.toggle('fut',i>k);if(i===k)w=b});w?.classList.add('now');
  let p=-1;R.parts.forEach((x,i)=>{if(x.k<=k)p=i});document.querySelectorAll('#parts button').forEach((b,i)=>{if(i===p){b.setAttribute('aria-current','true');const P=$('#parts');if(b.offsetLeft<P.scrollLeft||b.offsetLeft+b.offsetWidth>P.scrollLeft+P.clientWidth)P.scrollLeft=b.offsetLeft-20}else b.removeAttribute('aria-current')});$('#play').textContent=playing?'Pause':k===n-1?'Replay':'Play'}
function stop(){playing=false;clearTimeout(timer);ui()}
function play(){playing=true;show(k>=R.steps.length-1?0:k+(settled&&k>0?1:0),true)}
const go=n=>{acted=true;playing=false;show(n,true)};

function load(v,auto){const t=topicNow;let e='';try{e=t.chk?t.chk(v):''}catch(x){e='Please check the values.'}$('#err').textContent=e;if(e)return false;vals=v;tok++;R=t.run(v);R.parts=[];R.steps.forEach((s,i)=>{if(s.part)R.parts.push({k:i,t:s.part})});playing=false;
  $('#parts').innerHTML=R.parts.length>1?R.parts.map(p=>`<button type="button" data-k="${p.k}">${p.t}</button>`).join(''):'';
  $('#work').innerHTML=R.steps.map((s,i)=>(s.part&&R.parts.length>1?`<h3>${s.part}</h3>`:'')+(s.w?`<li><button type="button" data-k="${i}">${[].concat(s.w).join('<br>')}</button></li>`:'')).join('');
  k=-2;settled=false;$('#stage').scrollLeft=0;show(0,false);if(auto&&!still.matches)timer=setTimeout(play,900);return true}
function open(id,v0,k0){const t=T.find(x=>x.id===id)||T.find(x=>x.id==='gcd');topicNow=t;
  $('#h').textContent=t.t;$('#src').textContent=t.src+'.';$('#how').innerHTML=t.how.map(x=>`<li>${x}</li>`).join('');$('#pick').value=t.id;
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+t.id){a.setAttribute('aria-current','page');const n=$('nav');if(n.offsetHeight&&(a.offsetTop<n.scrollTop||a.offsetTop>n.scrollTop+n.clientHeight-60))n.scrollTop=a.offsetTop-160}else a.removeAttribute('aria-current')});
  const G=[...new Set(t.ex.map(e=>e[0]))];$('#exs').innerHTML=G.map(x=>`<div><em>${x}</em><span>${t.ex.map((e,i)=>e[0]===x?`<button type="button" data-i="${i}">${esc(e[1])}</button>`:'').join('')}</span></div>`).join('');
  $('#f').innerHTML=t.in.map(([q,l,ty,o])=>`<label>${l}${ty==='o'?`<select id="in-${q}">${o.map(x=>`<option>${x}</option>`).join('')}</select>`:`<input id="in-${q}" type="${ty==='n'?'number':'text'}" ${ty==='n'?'step="1"':'autocomplete="off" spellcheck="false"'}>`}</label>`).join('')+'<button>Show the steps</button>';
  if(v0){fill(v0);mark(-1);load(v0,false);if(k0)show(k0,false)}else pickEx(0)}
const fill=v=>topicNow.in.forEach(([q])=>$('#in-'+q).value=v[q]),mark=i=>{document.querySelectorAll('#exs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));$('#note').textContent=i<0?'':topicNow.ex[i][3]||''};
function pickEx(i){const v={...topicNow.ex[i][2]};fill(v);mark(i);load(v,true)}

$('#list').innerHTML=Object.keys(CH).map(c=>`<h3>Chapter ${c}: ${CH[c]}</h3>${T.filter(t=>t.ch==c).map(t=>`<a href="#${t.id}">${t.t}</a>`).join('')}`).join('');
$('#pick').innerHTML=Object.keys(CH).map(c=>`<optgroup label="Chapter ${c}: ${CH[c]}">${T.filter(t=>t.ch==c).map(t=>`<option value="${t.id}">${t.t}</option>`).join('')}</optgroup>`).join('');
$('#pick').onchange=e=>location.hash=e.target.value;
$('#exs').onclick=e=>{const b=e.target.closest('button');if(b)pickEx(+b.dataset.i)};
$('#f').onsubmit=e=>{e.preventDefault();const v={};for(const[q,l,ty]of topicNow.in){const x=$('#in-'+q).value;v[q]=ty==='n'?Number(x):x;if(ty==='n'&&(x.trim()===''||!Number.isSafeInteger(v[q]))){$('#err').textContent=`${plain(l)} must be a whole number.`;return}}mark(-1);acted=true;load(v,true)};
$('#work').onclick=$('#parts').onclick=e=>{const b=e.target.closest('button');if(!b)return;go(+b.dataset.k);if(e.currentTarget.id==='work')$('#stage').scrollIntoView({block:'nearest',behavior:still.matches?'auto':'smooth'})};
$('#next').onclick=()=>go(k+1);$('#prev').onclick=()=>{acted=true;playing=false;show(k-1,false)};$('#rst').onclick=()=>{acted=true;playing=false;show(0,false)};
$('#play').onclick=()=>{acted=true;playing?stop():play()};$('#spd').onchange=e=>speed=+e.target.value;$('#rng').oninput=e=>{playing=false;show(+e.target.value,false)};
$('#hid').onchange=e=>$('#work').classList.toggle('hide',e.target.checked);
$('#copy').onclick=e=>{const b=e.target,tx=topicNow.t+'\n'+R.steps.filter(s=>s.w).map(s=>[].concat(s.w).map(plain).join('\n')).join('\n');Promise.resolve().then(()=>navigator.clipboard.writeText(tx)).then(()=>b.textContent='Copied',()=>b.textContent='Copy is blocked here').then(()=>setTimeout(()=>b.textContent='Copy',1600))};
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'){e.preventDefault();go(k+1)}else if(e.key==='ArrowLeft'){e.preventDefault();$('#prev').click()}else if(e.key===' '&&e.target===document.body){e.preventDefault();$('#play').click()}});
const fit=()=>{const c=getComputedStyle(inn);inn.style.setProperty('--sw',$('#stage').clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)+'px')};fit();
const ro=new ResizeObserver(()=>{fit();settled&&draw()});ro.observe(inn);ro.observe($('#stage'));
addEventListener('hashchange',()=>{scrollTo(0,0);open(location.hash.slice(1))});
const start=d=>{if(d&&d.id&&T.some(t=>t.id===d.id)&&(!location.hash||location.hash==='#'+d.id))open(d.id,d.v,d.k);else open(location.hash.slice(1)||'gcd');document.fonts?.ready.then(()=>settled&&draw())};
window.claude?.hot?.snapshot(()=>({id:topicNow.id,v:vals,k}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
