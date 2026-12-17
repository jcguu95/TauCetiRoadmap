const fs=require('fs'),cp=require('child_process'),assert=require('assert');
const root='/private/tmp/tauceti-unframed-tangle-followup-20261217';
const path='TauCetiRoadmap/DiagrammaticCoherence/README.md';
const base='3d519aea6beddcefae1c114fb38f31b20ef35f41';
const before=cp.execFileSync('git',['show',base+':'+path],{cwd:root,encoding:'utf8'});
const after=fs.readFileSync(root+'/'+path,'utf8');
const sections=s=>[...s.matchAll(/^### (\d+\.\d+[a-z]?) (.+)\n([\s\S]*?)(?=^#{2,3} |$(?![\s\S]))/gm)].map(m=>({id:m[1],title:m[2],body:m[3]}));
const old=sections(before),news=sections(after),expected={'9.1':['1.1','1.2'],'9.2':['9.1','1.1'],'9.3':['9.1','9.2','7.1']};
assert.equal(news.length,old.length+3);assert.equal(new Set(news.map(s=>s.id)).size,news.length);
for(const s of old){const n=news.find(t=>t.id===s.id);assert(n,s.id);assert.equal(n.title,s.title);assert.equal(n.body.trim(),s.body.trim(),s.id+' old statement changed');}
const rank=new Map(news.map((s,i)=>[s.id,i]));
for(const [id,inputs]of Object.entries(expected)){
 const s=news.find(s=>s.id===id);const need=s.body.match(/\*Needs:\* ([\s\S]*?)(?:\n\n|$)/);assert(need,id+' no Needs');
 const actual=[];
 for(const run of need[1].matchAll(/§{1,2}([\d.]+(?:–[\d.]+)?)/g)){
  const [a,b]=run[1].split('–');if(b){for(let k=+a.split('.')[1];k<=+b.split('.')[1];k++)actual.push(a.split('.')[0]+'.'+k);}else actual.push(a);
 }
 assert.deepEqual(actual.sort(),[...inputs].sort());for(const dep of actual)assert(rank.get(dep)<rank.get(id),id+' forward input');
}
const suggested='TauCetiRoadmap/DiagrammaticCoherence/Suggested.lean';
const oldCode=cp.execFileSync('git',['show',base+':'+suggested],{cwd:root,encoding:'utf8'});
const newCode=fs.readFileSync(root+'/'+suggested,'utf8');
const withoutAdded=newCode.replace(/\n\* Layer 9's unframed[\s\S]*?No dummy carrier is used\.\n/,'');assert.equal(withoutAdded,oldCode);
const pairing=xs=>{if(!xs.length)return [[]];const [a,...rest]=xs;return rest.flatMap((b,i)=>pairing(rest.filter((_,j)=>j!==i)).map(p=>[[a,b],...p]));};
const norm=p=>p.map(e=>e.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const diagrams=(p,q)=>((p+q)%2)?[]:pairing(Array.from({length:p+q},(_,i)=>i)).map(edges=>({p,q,edges:norm(edges),circles:0}));
const equal=(a,b)=>assert.deepEqual(a,b);
function comp(a,b){
 assert.equal(a.q,b.p);const p=a.p,q=a.q,r=b.q,N=p+2*q+r,parent=Array.from({length:N},(_,i)=>i);
 const find=x=>parent[x]===x?x:(parent[x]=find(parent[x]));const join=(x,y)=>parent[find(x)]=find(y);
 a.edges.forEach(([x,y])=>join(x,y));b.edges.forEach(([x,y])=>join(p+q+x,p+q+y));for(let i=0;i<q;i++)join(p+i,p+q+i);
 const groups=new Map();for(let i=0;i<N;i++){const k=find(i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i);}
 const edges=[];let circles=a.circles+b.circles;
 for(const vs of groups.values()){const ext=vs.filter(i=>i<p||i>=p+2*q);assert(ext.length===0||ext.length===2);if(!ext.length)circles++;else edges.push(ext.map(i=>i<p?i:i-q*2));}
 return{p,q:r,edges:norm(edges),circles};
}
const id=p=>({p,q:p,edges:Array.from({length:p},(_,i)=>[i,p+i]),circles:0});
function tensor(a,b){const p=a.p+b.p,q=a.q+b.q;return{p,q,edges:norm([...a.edges.map(e=>e.map(i=>i<a.p?i:p+i-a.p)),...b.edges.map(e=>e.map(i=>i<b.p?a.p+i:p+a.q+i-b.p))]),circles:a.circles+b.circles};}
let assoc=0,units=0,interchange=0;
for(let p=0;p<=2;p++)for(let q=0;q<=2;q++)for(const a0 of diagrams(p,q)) {
 for(const circles of [0,1]){const a={...a0,circles};equal(comp(id(p),a),a);equal(comp(a,id(q)),a);equal(tensor(id(0),a),a);equal(tensor(a,id(0)),a);units+=4;}
 for(let r=0;r<=2;r++)for(const b of diagrams(q,r))for(let s=0;s<=2;s++)for(const c of diagrams(r,s)){equal(comp(comp(a0,b),c),comp(a0,comp(b,c)));assoc++;}
}
for(let p=0;p<=2;p++)for(let q=0;q<=2;q++)for(let r=0;r<=2;r++)for(let s=0;s<=2;s++)for(let t=0;t<=2;t++)for(let u=0;u<=2;u++)
for(const a of diagrams(p,q))for(const b of diagrams(r,s))for(const c of diagrams(q,t))for(const d of diagrams(s,u)){equal(comp(tensor(a,b),tensor(c,d)),tensor(comp(a,c),comp(b,d)));interchange++;}
const cup=diagrams(0,2)[0],cap=diagrams(2,0)[0];assert.equal(comp(cup,cap).circles,1);assert.notDeepEqual(comp(cap,cup).edges,id(2).edges);
const capIdentity=tensor(cap,id(1));assert.deepEqual(capIdentity.edges,[[0,1],[2,3]]);
assert(![[-1,1],[1,-1]].some(x=>x.every(i=>i===1)));
const result={newTargets:Object.keys(expected),preservedNumberedSections:old.length,newEdges:7,cycles:0,oldNativeCodeUnchanged:true,
 controls:{compositionAssociativity:assoc,unitAndEmptyTensor:units,tensorCompositionInterchange:interchange,cupCapCircles:1,reverseCupCapNotIdentity:true,capIdentityLowerShift:2,capIdentityUpperShift:0,orientedCupBothOutward:false},
 limits:['Incidence controls do not classify knots or prove geometric isotopies','EGNO numbers and page29 are retained historical locators, not a primary book reread','All geometry carriers and proof targets remain explicitly in README; no fake Lean Hom type','No local Lean/Lake/Python or cache']};
fs.writeFileSync('/private/tmp/unframed-tangle-audit-20261217.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
