const fs=require('fs'),crypto=require('crypto');
const root=process.argv[2]||'/private/tmp/tauceti-triangular-hopf-classification-20261217';
const readme=fs.readFileSync(root+'/TauCetiRoadmap/TriangularHopfClassification/README.md','utf8');
const lean=fs.readFileSync(root+'/TauCetiRoadmap/TriangularHopfClassification/Suggested.lean','utf8');
const assert=(b,m)=>{if(!b)throw Error(m);};
const blocks=[...readme.matchAll(/^### (\d+\.\d+) (.+)\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)];
assert(blocks.length===19,'nineteen targets');
const ids=new Set(blocks.map(b=>b[1])),edges=[];
const suppliers={HopfologicalAlgebra:'/private/tmp/hopfological-current-20261217.md',
HopfBraidingAndDoubles:'/private/tmp/hopf-braiding-current-20261217.md',
QuasiHopfAlgebrasAndTwists:'/private/tmp/quasi-hopf-current-20261217.md',
InductionRestriction:'/private/tmp/induction-restriction-current-20261217.md',
TannakianCategories:'/private/tmp/tannakian-categories-current-20261217.md',
CoalgebraFiltrationsAndChevalley:'/private/tmp/coalgebra-chevalley-6418-20261217.md',
FiniteTensorAndExactModuleCategories:'/private/tmp/finite-tensor-main-20261217.md'};
function expand(s){const out=[];for(const m of s.matchAll(/(\d+)\.(\d+)(?:–(?:(\d+)\.)?(\d+))?/g)){
assert(!m[3]||m[3]===m[1],'same layer');for(let i=+m[2];i<=+(m[4]||m[2]);i++)out.push(m[1]+'.'+i);}return out;}
for(const b of blocks){const m=b[3].match(/\*Needs:\* ([\s\S]*?)(?=\n\n|$)/);assert(m,'Needs '+b[1]);
for(const part of m[1].split(';')){const supplier=Object.keys(suppliers).find(x=>part.includes(x));
 if(supplier){const s=fs.readFileSync(suppliers[supplier],'utf8');for(const id of expand(part))assert(s.includes('### '+id+' '),supplier+' '+id);}
 else if(!part.includes('Mathlib'))for(const id of expand(part)){assert(ids.has(id),'missing '+id);edges.push([b[1],id]);}
}}
const active=new Set(),done=new Set();function visit(id){assert(!active.has(id),'cycle '+id);if(done.has(id))return;active.add(id);edges.filter(e=>e[0]===id).forEach(e=>visit(e[1]));active.delete(id);done.add(id);}ids.forEach(visit);
const sourceGroups=[['triangular-chevalley-0008232',['kostantf','cores0','1a','cores',"cores'",'st','chev','main','1','6']],
['triangular-classification-0101049',['ept','main1','p1','p2','p4','p5','p6']],
['finite-triangular-classification-0202258',['c2','c3','main2','main3','main4','main6','main7']]];
const sourceHashes=[];for(const [name,labels]of sourceGroups){const b=fs.readFileSync('/private/tmp/'+name+'-original-20261217.tex');
for(const label of labels)assert(new RegExp('\\\\label\\s*\\{'+label+'\\}').test(b.toString()),'source label '+label);
sourceHashes.push({name,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')});}
assert((lean.match(/^theorem /gm)||[]).length===4,'four admitted native goals');
assert(lean.includes('nilpotentExp (k := k)'),'scalar field retained explicitly');

// Exact rank-0/1/2 super exterior controls in F_101, not all-field proofs.
const p=101,mod=a=>(a%p+p)%p,inv=a=>{for(let i=1;i<p;i++)if(mod(a*i)===1)return i;throw Error('inverse');};
const bits=a=>{let n=0;for(;a;a>>=1)n+=a&1;return n;};let m;
const key=xs=>xs.join(',');const elem=terms=>{const out=new Map();for(const [xs,v]of terms){const k=key(xs);out.set(k,mod((out.get(k)||0)+v));}return new Map([...out].filter(x=>x[1]));};
const one=r=>elem([[Array(r).fill(0),1]]);
const add=(...as)=>elem(as.flatMap(a=>[...a].map(([k,v])=>[k.split(',').map(Number),v])));
const scale=(a,s)=>elem([...a].map(([k,v])=>[k.split(',').map(Number),v*s]));
const extMul=(a,b)=>{if(a&b)return null;let s=0;for(let i=0;i<m;i++)if(a&(1<<i))for(let j=0;j<i;j++)if(b&(1<<j))s++;return[a|b,s];};
const mul=(a,b)=>{const terms=[];for(const [ka,va]of a)for(const [kb,vb]of b){const aa=ka.split(',').map(Number),bb=kb.split(',').map(Number),out=[];let sign=0,v=va*vb;
for(let i=0;i<aa.length;i++){const r=extMul(aa[i],bb[i]);if(!r){v=0;break;}out.push(r[0]);sign+=r[1];for(let j=0;j<i;j++)sign+=bits(aa[i])*bits(bb[j]);}
if(v)terms.push([out,sign%2?-v:v]);}return elem(terms);};
const same=(a,b,msg)=>assert(JSON.stringify([...a].sort())===JSON.stringify([...b].sort()),msg);
const exp=(N,b)=>{let out=new Map(),power=one([...b.keys()][0]?.split(',').length||2),fact=1;for(let i=0;i<N;i++){if(i)fact=mod(fact*i);out=add(out,scale(power,inv(fact)));power=mul(power,b);}return out;};
const sflip=a=>elem([...a].map(([k,v])=>{const xs=k.split(',').map(Number);return[[xs[1],xs[0]],bits(xs[0])*bits(xs[1])%2?-v:v];}));
const leg=(a,i,j)=>elem([...a].map(([k,v])=>{const z=[0,0,0],x=k.split(',').map(Number);z[i]=x[0];z[j]=x[1];return[z,v];}));
const delta=a=>{let out=one(2);for(let i=0;i<m;i++)if(a&(1<<i))out=mul(out,elem([[[1<<i,0],1],[[0,1<<i],1]]));return out;};
const deltaFirst=a=>elem([...a].flatMap(([k,v])=>{const [x,y]=k.split(',').map(Number);return[...delta(x)].map(([dk,w])=>[[...dk.split(',').map(Number),y],v*w]);}));
const deltaSecond=a=>elem([...a].flatMap(([k,v])=>{const [x,y]=k.split(',').map(Number);return[...delta(y)].map(([dk,w])=>[[x,...dk.split(',').map(Number)],v*w]);}));
function rank(rows){const a=rows.map(r=>r.map(mod));let row=0;for(let c=0;c<a[0].length&&row<a.length;c++){const i=a.findIndex((r,i)=>i>=row&&r[c]!==0);if(i<0)continue;[a[row],a[i]]=[a[i],a[row]];const u=inv(a[row][c]);a[row]=a[row].map(x=>mod(x*u));for(let j=0;j<a.length;j++)if(j!==row){const t=a[j][c];a[j]=a[j].map((x,k)=>mod(x-t*a[row][k]));}row++;}return row;}
const controls=[];
for(m=0;m<=2;m++){
const matrices=m===0?[[]]:m===1?[[[0]],[[3]]]:[[[1,2],[2,3]],[[1,1],[1,1]],[[0,0],[0,0]]];
for(const A of matrices){const B=elem(A.flatMap((r,i)=>r.map((a,j)=>[[1<<i,1<<j],a]))),N=m+1,J=exp(N,scale(B,inv(2))),R=exp(N,B);
same(sflip(B),scale(B,-1),'symmetric tensor is super antisymmetric');
same(mul(sflip(exp(N,scale(B,-inv(2)))),J),R,'R = J21 inverse J');
same(mul(J,exp(N,scale(B,-inv(2)))),one(2),'finite exponential inverse');
same(mul(deltaFirst(J),leg(J,0,1)),mul(deltaSecond(J),leg(J,1,2)),'super Hopf twist identity');
const size=1<<m,rows=Array.from({length:size},(_,i)=>Array.from({length:size},(_,j)=>R.get(i+','+j)||0));
const bRank=m?rank(A):0;assert(rank(rows)===(1<<bRank),'minimal R pairing support');
controls.push({oddRank:m,symmetricMatrix:A,contractionRank:bRank,rPairingRank:rank(rows),passed:['super flip','inverse','twist identity','R formula','support']});
}}
// Native nilpotent-exp multiplication on two commuting square-zero elements.
// Both b and c are odd in this super algebra, so use even commuting
// square-zero elements in separate exterior pairs instead.
m=4;const e=elem([[[3,0],1]]),f=elem([[[12,0],1]]);
same(mul(exp(2,e),exp(2,f)),exp(4,add(e,f)),'commuting nilpotent exponential addition');
same(mul(exp(2,e),exp(2,scale(e,-1))),one(2),'nilpotent exponential negation');
const mm=(a,b)=>a.map((r,i)=>r.map((_,j)=>mod(a[i][0]*b[0][j]+a[i][1]*b[1][j]))),I=[[1,0],[0,1]],X=[[0,1],[1,0]],Z=[[1,0],[0,100]];
const rho=([a,b])=>mm(a?X:I,b?Z:I),sigma=([a,b],[c,d])=>b*c%2?100:1;
const group=[[0,0],[1,0],[0,1],[1,1]],gp=(a,b)=>a.map((x,i)=>(x+b[i])%2);let projectiveProducts=0,cocycles=0;
for(const a of group)for(const b of group){assert(JSON.stringify(mm(rho(a),rho(b)))===JSON.stringify(rho(gp(a,b)).map(r=>r.map(v=>mod(v*sigma(a,b))))),'projective Pauli law');projectiveProducts++;
for(const c of group){assert(mod(sigma(a,b)*sigma(gp(a,b),c))===mod(sigma(b,c)*sigma(a,gp(b,c))),'factor set cocycle');cocycles++;}}
assert(rank(group.map(g=>rho(g).flat()))===4,'twisted algebra spans M2');
const h=inv(2);assert(rank([[h,h],[h,mod(-h)]])===2,'parity R has rank two');
const mod3=a=>(a%3+3)%3;
assert(mod3(1+(-1)*(-1))===2&&mod3(-1)!==mod3(1),'parity boundary in F3');
const report={targets:19,internalEdges:edges.length,cycles:0,suppliersVerified:Object.keys(suppliers),
declaredUnmergedSupplier:{pr:6418,head:'a6dcfe1546798104a14daad09874aaea3e35cc9b',owner:'CoalgebraFiltrationsAndChevalley',sections:['0.2','1.2','2.1']},
sourceLabelsVerified:24,sourceHashes,nativeDefinitions:(lean.match(/^(?:noncomputable )?(?:def|structure) /gm)||[]).length,admittedTheorems:4,
exactControls:{field:'F_101',superExterior:controls,nilpotentAddition:true,nilpotentNegation:true,projectiveProducts,cocycles,pauliSpanRank:4,parityRRank:2,existingParityModelDimension:4,
sourceBoundary:{field:'F3',category:'sVec',globalDimension:2,oddSelfBraiding:-1,ordinarySelfBraiding:1}},
limits:['No local Lean or completed proofs','Finite-field controls do not prove all-rank characteristic-zero classification','Positive-characteristic ordinary symmetric Rep(G) claim not copied','Hopf isomorphism classification is distinct from unmarked tensor-category equivalence']};
fs.writeFileSync('/private/tmp/triangular-hopf-classification-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
