const fs=require('fs'),crypto=require('crypto');
const root='/private/tmp/tauceti-taft-convention-20261217/TauCetiRoadmap/HopfologicalAlgebra';
const text=fs.readFileSync(root+'/README.md','utf8'),lean=fs.readFileSync(root+'/Suggested.lean','utf8');
const original=fs.readFileSync('/private/tmp/hopfological-current-20261217.md','utf8');
const assert=(v,m)=>{if(!v)throw Error(m);};
const heading=s=>[...s.matchAll(/^### (\d+\.\d+[a-z]?) /gm)].map(m=>m[1]);
const ids=heading(text),old=heading(original);
assert(old.every(id=>ids.includes(id)),'old ids preserved');
assert(ids.length===old.length+2&&ids.includes('7.3a')&&ids.includes('7.3b'),'two new ids');
const newBlocks=[...text.matchAll(/^### (7\.3[ab]) ([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)];
const edges=[];
for(const b of newBlocks){const need=b[2].match(/\*Needs:\* ([\s\S]*?)(?=\n\n)/);assert(need,'Needs');
for(const part of need[1].split(';')){
if(part.includes('Mathlib'))continue;
if(part.includes('HopfBraidingAndDoubles')){assert(fs.readFileSync('/private/tmp/hopf-braiding-current-20261217.md','utf8').includes('### 0.1 '),'supplier');continue;}
for(const m of part.matchAll(/(\d+)\.(\d+)([a-z]?)(?:–(?:(\d+)\.)?(\d+))?/g)){
const refs=m[3]?[m[1]+'.'+m[2]+m[3]]:Array.from({length:+(m[5]||m[2])-+m[2]+1},(_,i)=>m[1]+'.'+(+m[2]+i));
for(const id of refs){assert(ids.includes(id),'missing '+id);assert(ids.indexOf(id)<ids.indexOf(b[1]),'forward reference '+id);edges.push([b[1],id]);}
}}
}
assert((lean.match(/^theorem taftBook_/gm)||[]).length===4,'four native admitted goals');
assert((lean.match(/^def taftBook/gm)||[]).length===3,'three native definitions');
const source=fs.readFileSync('/private/tmp/qi-1205.1814v2-original-20261217.tex');
assert(source.toString().includes('\\label{eg-hopf-algebras}'),'original Qi label');
const controls=[];
for(const [N,Q]of [[3,3],[4,5]]){
const p=13,mod=a=>(a%p+p)%p,pow=(a,n)=>{let b=1;for(let i=0;i<n;i++)b=mod(b*a);return b;},inv=a=>pow(a,p-2),q=inv(Q);
assert(pow(Q,N)===1&&Array.from({length:N-1},(_,i)=>pow(Q,i+1)).every(a=>a!==1),'primitive root');
const key=a=>a.join(','),elem=terms=>{const out=new Map();for(const [a,c]of terms){const k=key(a);out.set(k,mod((out.get(k)||0)+c));}return new Map([...out].filter(t=>t[1]));};
const pure=(a,b,c=1)=>elem([[[modN(a),b],c]]),modN=a=>(a%N+N)%N;
const one=legs=>elem([[Array(legs*2).fill(0),1]]),add=(...as)=>elem(as.flatMap(a=>[...a].map(([k,c])=>[k.split(',').map(Number),c]))),scale=(a,c)=>elem([...a].map(([k,v])=>[k.split(',').map(Number),v*c]));
const mul=(a,b)=>elem([...a].flatMap(([ka,ca])=>[...b].map(([kb,cb])=>{
const aa=ka.split(',').map(Number),bb=kb.split(',').map(Number),z=[];let c=ca*cb;
for(let j=0;j<aa.length;j+=2){if(aa[j+1]+bb[j+1]>=N)c=0;z.push(modN(aa[j]+bb[j]),aa[j+1]+bb[j+1]);c=mod(c*pow(Q,modN(-aa[j+1]*bb[j])));}return[z,c];})));
const power=(a,n)=>{let z=one([...a.keys()][0]?.split(',').length/2||1);for(let i=0;i<n;i++)z=mul(z,a);return z;};
const same=(a,b,m)=>assert(JSON.stringify([...a].sort())===JSON.stringify([...b].sort()),m);
const tensor=(a,b)=>elem([...a].flatMap(([ka,ca])=>[...b].map(([kb,cb])=>[[...ka.split(',').map(Number),...kb.split(',').map(Number)],ca*cb])));
const K=pure(1,0),Ki=pure(-1,0),d=pure(0,1),g=Ki,x=mul(d,Ki),I=one(1);
const deltaK=tensor(K,K),deltaD=add(tensor(d,I),tensor(K,d));
const delta=a=>add(...[...a].map(([k,c])=>{const [i,j]=k.split(',').map(Number);return scale(mul(power(deltaK,i),power(deltaD,j)),c);}));
const SK=Ki,Sd=scale(mul(Ki,d),-1),S=a=>add(...[...a].map(([k,c])=>{const [i,j]=k.split(',').map(Number);return scale(mul(power(Sd,j),power(SK,i)),c);}));
same(power(g,N),I,'g order');same(power(x,N),new Map(),'x nilpotence');
same(mul(mul(g,x),K),scale(x,q),'book conjugation');
same(delta(g),tensor(g,g),'book grouplike');same(delta(x),add(tensor(x,g),tensor(I,x)),'book coproduct');
same(S(x),scale(mul(x,K),-1),'book antipode');same(S(S(x)),scale(x,q),'book antipode square');
same(mul(x,K),d,'inverse generator');
const supports=new Set();let basisCases=0;
for(let a=0;a<N;a++)for(let b=0;b<N;b++){
same(power(x,b),scale(mul(power(d,b),power(Ki,b)),pow(Q,modN(-b*(b-1)/2))),'x power coefficient');
const z=mul(power(g,a),power(x,b));assert(z.size===1,'nonzero monomial');supports.add([...z.keys()][0]);basisCases++;
}
assert(supports.size===N*N,'basis permutation');
assert(JSON.stringify([...delta(d)].sort())!==JSON.stringify([...add(tensor(d,g),tensor(I,d))].sort()),'unchanged d counterexample');
assert(JSON.stringify([...mul(mul(g,x),K)].sort())!==JSON.stringify([...scale(x,Q)].sort()),'unchanged root counterexample');
const zero=n=>Array.from({length:n},()=>Array(n).fill(0));
const ident=n=>zero(n).map((r,i)=>r.map((_,j)=>+(i===j)));
const mm=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>mod(r.reduce((s,v,l)=>s+v*b[l][j],0))));
const ma=(a,b)=>a.map((r,i)=>r.map((v,j)=>mod(v+b[i][j]))),ms=(a,c)=>a.map(r=>r.map(v=>mod(v*c)));
const eq=(a,b,m)=>assert(JSON.stringify(a)===JSON.stringify(b),m);
const kron=(a,b)=>a.flatMap(r=>b.map(s=>r.flatMap(v=>s.map(w=>mod(v*w)))));
const P=zero(N).map((r,i)=>r.map((_,j)=>i===j?pow(Q,i):0)),U=zero(N).map((r,i)=>r.map((_,j)=>i===j?pow(q,i):0)),D=zero(N).map((r,i)=>r.map((_,j)=>+(i===j+1))),X=mm(D,U);
eq(mm(U,X),ms(mm(X,U),q),'module conjugation');
const tensorD=ma(kron(D,ident(N)),kron(P,D)),tensorU=kron(U,U),tensorX=ma(kron(X,U),kron(ident(N),X));
eq(mm(tensorD,tensorU),tensorX,'tensor conversion');
assert(JSON.stringify(tensorX)!==JSON.stringify(ma(kron(X,ident(N)),kron(U,X))),'wrong tensor side counterexample');
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
eq(mm(tr(P),ms(tr(D),-1)),ms(mm(ms(tr(D),-1),tr(P)),q),'left dual action');
eq(mm(tr(P),ms(tr(D),-Q)),ms(mm(ms(tr(D),-Q),tr(P)),q),'right dual action');
controls.push({field:'F13',order:N,ownerRoot:Q,bookRoot:q,basisCases,checks:['g/x relations','coproduct','antipode','antipode square','inverse map','basis coefficient and permutation','module tensor conversion','left/right dual relation'],negativeControls:['unchanged d','unchanged root','wrong tensor side']});
}
const report={oldSections:old,newSections:['7.3a','7.3b'],newInternalEdges:edges.length,edges,cycles:0,externalSupplier:'HopfBraidingAndDoubles 0.1 (main)',nativeDefinitions:3,admittedTheorems:4,
source:{Qi:{version:'1205.1814v2',label:'eg-hopf-algebras',read:'Section 2 eg-hopf-algebras Taft part, module-algebra examples and Section 4.3 Taft computation',sha256:crypto.createHash('sha256').update(source).digest('hex'),bytes:source.length},EGNO:'5.5.6 locator and summary from historical ledger; primary book not reread'},
exactControls:controls,limits:['No local Lean/Lake/Python','Tiny finite-field controls are not all-field proofs','Actual Hopf presentation and categorical comparison are roadmap targets, not completed proofs']};
fs.writeFileSync('/private/tmp/taft-convention-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
