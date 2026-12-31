// Independent check: evaluates the displayed maths text numerically and compares.
const fs=require('fs'),h=fs.readFileSync(__dirname+'/ganitha-gama.html','utf8');
const core=h.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {build,gen,check,GAPS,SKILLS,TEST}=new Function(core+';return{build,gen,check,GAPS,SKILLS,TEST}')();
const ev=(s,x)=>{let e=s.replace(/−/g,'-').replace(/×/g,'*').replace(/²/g,'**2').replace(/(\d|\))\s*(?=x|\()/g,'$1*').replace(/x(?=\()/g,'x*').replace(/x/g,'(X)').replace(/-\s*\(X\)\*\*/g,'-1*(X)**');
 return new Function('X','return '+e)(x)};
const fill=(t,v)=>t.replace(/`/g,'').replace(/\{(\+?)(\d)\}/g,(_,p,i)=>p?(v[i]<0?'− ':'+ ')+Math.abs(v[i]):String(v[i]).replace('-','−'));
let N=0,bad=[];const A=(c,m)=>{N++;if(!c)bad.push(m)};
const pts=[-3.5,-1,.7,2,11];
function T(p){const q=build(p),id=JSON.stringify(p);A(!/undefined|NaN/.test(JSON.stringify(q)),'undef '+id);A(check(q,q.ans).every(Boolean),'self '+id);
 if(q.un)A(check(q,[...q.ans].map((a,i)=>{const g=q.un.find(g=>g.includes(i));return g?q.ans[g[0]+g[1]-i]:a})).every(Boolean),'swap '+id);
 for(let k=0;k<q.ans.length;k++){const w=[...q.ans];w[k]+=1;A(!check(q,w).every(Boolean),'accepts wrong '+id);A(!/undefined|NaN/.test(q.why(w)),'why '+id)}
 const L=p.s;
 if([0,1,3].includes(L)){for(const t of q.tpl)if(/^`=/.test(t))for(const x of pts)A(Math.abs(ev(q.show,x)-ev(fill(t,q.ans).slice(1),x))<1e-6,'expr '+id+t);
  const last=q.steps.at(-1)[0];for(const x of pts)A(Math.abs(ev(q.show,x)-ev(last,x))<1e-6,'last '+id)}
 const sol=L===2?[q.ans.at(-1)]:L===4?q.ans.slice(-2):L===5?[q.ans.at(-1)]:null;
 if(q.show.includes('='))for(const x of sol){const[a,b]=q.show.split('=');A(Math.abs(ev(a,x)-ev(b,x))<1e-6,'root '+id)}
 const lines=[...q.steps.map(s=>s[0]),...q.tpl.map(t=>fill(t,q.ans)),...q.steps.flatMap(s=>[...s[1].matchAll(/`([^`]*=[^`]*)`/g)].map(m=>m[1])),...q.hints.flatMap(s=>[...s.matchAll(/`([^`]*=[^`]*)`/g)].map(m=>m[1]))];
 for(const l of lines){if(!l.includes('=')||/[\u0D80-\u0DFF]/.test(l)||l.trim()[0]==='=')continue;const[a,b]=l.split('=');
  if(!sol||!l.includes('x')){for(const x of pts)A(Math.abs(ev(a,x)-ev(b,x))<1e-6,'id '+l+id)}
  else {const ident=pts.every(x=>Math.abs(ev(a,x)-ev(b,x))<1e-6);const rejected=L===5&&/^x = −/.test(l)||L===4&&/^x [+−] \d+$/.test(a.trim())||L===4&&/^\s*x\s*$/.test(a);if(!rejected)for(const x of sol)A(ident||Math.abs(ev(a,x)-ev(b,x))<1e-6,'step '+l+id)}}
 if(L===5&&p.t<2)A(p.w*(p.w+p.k)===-q.ans[1]&&q.ask.includes(String(-q.ans[1])),'word '+id);
}
for(let s=0;s<6;s++){T({s,t:'gap'});T(SKILLS[s].ex);T(TEST[s]);for(let i=0;i<1500;i++)T(gen(s))}
console.log(N,'checks,',bad.length,'bad',[...new Set(bad)].slice(0,12));
for(let s=0;s<6;s++){const q=build(gen(s));console.log(q.ask.slice(0,60),'|',q.show,'|',q.ans.join())}
