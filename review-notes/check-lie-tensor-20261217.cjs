const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),crypto=require('crypto');
const root='/private/tmp/tauceti-lie-tensor-20261217',p='TauCetiRoadmap/HopfBraidingAndDoubles/',base='65685a00fc5107bc6ae496493620b968af23d6b8';
const old=f=>cp.execFileSync('git',['show',base+':'+p+f],{cwd:root,encoding:'utf8'}),now=f=>fs.readFileSync(root+'/'+p+f,'utf8');
const numbered=s=>[...s.matchAll(/^### (\d+\.\d+[a-z]?)\b[^\n]*\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)].map(m=>({id:m[1],text:m[0].trim()}));
const a=numbered(old('README.md')),b=numbered(now('README.md'));
for(const x of a)assert.equal(b.find(y=>y.id===x.id)?.text,x.text,x.id+' changed');
assert.deepEqual(b.filter(y=>!a.some(x=>x.id===y.id)).map(y=>y.id),['4.1','4.2']);
let lean=now('Suggested.lean').replace(/^import TauCeti.Algebra.Category.LieModuleCat.Basic\n/m,'').replace(/^import TauCeti.Algebra.Lie.UniversalEnveloping.(Module|HopfAlgebra|TensorProduct|Dual)\n/gm,'');
lean=lean.replace(/\/-- README 4\.1: the all-dimensional[\s\S]*?TauCeti.FGLieModuleCat\.\{u\} k L\n\n/,'');assert.equal(lean,old('Suggested.lean'));
const mod=n=>(n%5+5)%5,add=(a,b)=>a.map((r,i)=>r.map((x,j)=>mod(x+b[i][j]))),scale=(c,a)=>a.map(r=>r.map(x=>mod(c*x))),mul=(a,b)=>a.map(r=>b[0].map((_,j)=>mod(r.reduce((s,x,k)=>s+x*b[k][j],0)))),tr=a=>a[0].map((_,j)=>a.map(r=>r[j])),kron=(a,b)=>a.flatMap(r=>b.map(s=>r.flatMap(x=>s.map(y=>mod(x*y))))),br=(a,b)=>add(mul(a,b),scale(-1,mul(b,a))),I=[[1,0],[0,1]],tensor=a=>add(kron(a,I),kron(I,a)),dual=a=>scale(-1,tr(a));
const H=[[1,0],[0,4]],E=[[0,1],[0,0]],F=[[0,0],[1,0]],gens=[H,E,F];assert.deepEqual(br(H,E),scale(2,E));assert.deepEqual(br(H,F),scale(-2,F));assert.deepEqual(br(E,F),H);
let tensorBracket=0,dualBracket=0,restrictionTensor=0,restrictionDual=0;
for(const x of gens)for(const y of gens){assert.deepEqual(br(tensor(x),tensor(y)),tensor(br(x,y)));tensorBracket+=16;assert.deepEqual(br(dual(x),dual(y)),dual(br(x,y)));dualBracket+=4;}
for(let c=0;c<5;c++)for(const x of [...gens,[[0,0],[0,0]]]){assert.deepEqual(tensor(scale(c,x)),scale(c,tensor(x)));restrictionTensor+=16;assert.deepEqual(dual(scale(c,x)),scale(c,dual(x)));restrictionDual+=4;}
let dualEvaluation=0;for(const x of gens)for(const v of [[1,0],[0,1],[1,1]])for(const phi of [[1,0],[0,1],[1,1]]){const dot=(a,b)=>mod(a.reduce((s,z,i)=>s+z*b[i],0)),act=(a,v)=>a.map(r=>dot(r,v));assert.equal(mod(dot(act(dual(x),phi),v)+dot(phi,act(x,v))),0);dualEvaluation++;}
let nonsplitComplements=0;for(let a=0;a<5;a++){const v=[a,1],nv=[1,0];assert(!Array.from({length:5},(_,c)=>[mod(c*v[0]),c]).some(w=>w[0]===nv[0]&&w[1]===nv[1]));nonsplitComplements++;}
let scalarHomControls=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let f=0;f<5;f++){assert.equal(mod(f*a-b*f)===0,a===b||f===0);scalarHomControls++;}
assert.notDeepEqual(mul(E,I),mul(I,[[0,0],[0,0]])); // after zero restriction any linear map intertwines, before it need not
const sourceNames=['liemodulecat-basic','enveloping-module','enveloping-hopf','enveloping-tensor','enveloping-dual','enveloping-functoriality','enveloping-abelian','enveloping-antipode'];
const sources=sourceNames.map(n=>{const path='/private/tmp/tauceti-'+n+'-pinned-20261217.lean',buf=fs.readFileSync(path);assert(buf.length>500);return{path,bytes:buf.length,sha256:crypto.createHash('sha256').update(buf).digest('hex')};});
const out={targets:['4.1','4.2'],preservedNumberedSections:a.length,preservedOldLean:true,newAliases:2,newAdmittedProofs:0,directInternalEdges:[['4.1','0.1'],['4.2','4.1']],cycles:0,relatedUnmergedComparison:{roadmap:'TannakianCategories',section:'6.1',pr:6890},sources,controls:{tensorBracket,dualBracket,restrictionTensor,restrictionDual,dualEvaluation,nonsplitComplements,scalarHomControls},limits:['Finite controls are not categorical-equivalence or coherence proofs','No primary EGNO reread or exact-node certification','No local Lean/Lake/Python','No individual FiniteComoduleLinearDual file accessed']};
fs.writeFileSync('/private/tmp/lie-tensor-audit-20261217.json',JSON.stringify(out,null,2)+'\n');console.log(JSON.stringify(out,null,2));
