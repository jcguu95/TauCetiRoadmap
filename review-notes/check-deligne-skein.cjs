const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),cp=require('node:child_process');
const root=process.argv[2],sourceRoot=process.argv[3];assert(root&&sourceRoot);
const base='b987d2344e85fca1b5f226cd8c2f3bd4281b8d02';
const folder='TauCetiRoadmap/DeligneSkeinRecognitionAndDeformations';
const text=fs.readFileSync(path.join(root,folder,'README.md'),'utf8');
const lean=fs.readFileSync(path.join(root,folder,'Suggested.lean'),'utf8');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
assert(text.indexOf('**Summary.**')<text.indexOf('\n## '));
assert.equal(fs.readFileSync(path.join(root,folder,'metadata.toml'),'utf8'),'topic = "math.QA"\n');
assert(!/\b:\s*Prop\b|\baxiom\b/.test(lean));
assert.equal((lean.match(/^theorem /gm)||[]).length,4);
const sections=[...text.matchAll(/^### (\d+\.\d+) (.+)$/gm)].map(m=>({id:m[1],title:m[2],offset:m.index}));
assert.deepEqual(sections.map(s=>s.id),['0.1','0.2','0.3','1.1','1.2','2.1','2.2','2.3','3.1','3.2','4.1','4.2']);
const bodies={};sections.forEach((s,i)=>bodies[s.id]=text.slice(s.offset,i+1<sections.length?sections[i+1].offset:text.indexOf('\n## Scope and ownership')));
const supplierPins={SpidersAndWebs:base,TemperleyLieb:base,DeligneInterpolationCategories:'30018ba5cdc56415590f4f8aa4c865e1a3851d5b'};
const suppliers=Object.fromEntries(Object.entries(supplierPins).map(([name,head])=>{
 const p='TauCetiRoadmap/'+name+'/README.md';assert(!p.includes('FiniteComoduleLinearDual'));
 const body=cp.execFileSync('git',['show',head+':'+p],{cwd:root,encoding:'utf8',maxBuffer:3e6});
 return [name,{head,path:p,sha256:digest(body),body}];
}));
const graph={},external=[];
for(const s of sections){
 const needs=bodies[s.id].match(/\*Needs:\* ([\s\S]*?)(?:\n\s*\n|$)/);assert(needs,s.id);
 graph[s.id]=[];
 for(const chunk of needs[1].replace(/\n/g,' ').split(';')){
  const supplier=Object.keys(suppliers).find(name=>chunk.includes(name));
  if(!supplier&&/\bMathlib\b|\bTau Ceti\b/.test(chunk))continue;
  const references=[...chunk.matchAll(/(\d+\.\d+)(?:–(\d+\.\d+))?/g)];
  for(const ref of references){
   let ids=[ref[1]];
   if(ref[2]){
    const a=ref[1].split('.').map(Number),b=ref[2].split('.').map(Number);assert.equal(a[0],b[0]);
    ids=Array.from({length:b[1]-a[1]+1},(_,i)=>a[0]+'.'+(a[1]+i));
   }
   for(const id of ids){
    if(supplier){
     const heading=suppliers[supplier].body.split('\n').find(l=>l.startsWith('### '+id+' '));assert(heading,supplier+':'+id);
     external.push({consumer:s.id,supplier,id,head:suppliers[supplier].head,heading,on_base:supplier!=='DeligneInterpolationCategories'});
    }else{assert(bodies[id],id);graph[s.id].push(id);}
   }
  }
 }
}
const visiting=new Set(),done=new Set();function visit(id){assert(!visiting.has(id),'cycle '+id);if(done.has(id))return;visiting.add(id);graph[id].forEach(visit);visiting.delete(id);done.add(id);}
sections.forEach(s=>visit(s.id));
assert(graph['0.3'].includes('0.1'));
const matrix=[[0,1,-1,0],[1,0,1,0],[0,0,1,0],[0,0,0,1]];
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0)));
const eye=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Number(i===j)));
assert.deepEqual(mul(matrix,matrix),eye);
const minus=eye.map((row,i)=>row.map((v,j)=>(v-matrix[i][j])/2));
assert.deepEqual(mul(minus,minus),minus);
const negativeTrace=minus.reduce((s,row,i)=>s+row[i],0);assert.equal(negativeTrace,1);
const positiveTrace=4-negativeTrace;assert.equal(positiveTrace,3);
const v=[1,-1,0,0];assert.deepEqual(matrix.map(row=>row.reduce((s,a,i)=>s+a*v[i],0)),v.map(a=>a===0?0:-a));
const P=[[0.5,-0.5],[-0.5,0.5]];assert.deepEqual(mul(P,P),P);
const projectedUnit=P.map(row=>row[0]+row[1]);assert.deepEqual(projectedUnit,[0,0]);
assert.notEqual(2,projectedUnit.reduce((a,b)=>a+b,0));
function partitions(n){let all=[[]];for(let k=0;k<n;k++){const next=[];for(const p of all){for(let i=0;i<p.length;i++)next.push(p.map((b,j)=>j===i?[...b,k]:[...b]));next.push([...p.map(b=>[...b]),[k]]);}all=next;}return all;}
const counts=Array.from({length:7},(_,n)=>partitions(n).filter(p=>p.every(b=>b.length>1)).length);assert.deepEqual(counts,[1,0,1,1,4,11,41]);
const nativeFiles=['mathlib-linear-basic-9a422c5b.lean','mathlib-monoidal-category-9a422c5b.lean','tauceti-pivotal-basic-f98bd9c3.lean'].map(file=>{
 const data=fs.readFileSync(path.join(sourceRoot,file));return {file,sha256:digest(data),bytes:data.length};
});
assert(fs.readFileSync(path.join(sourceRoot,nativeFiles[0].file),'utf8').includes('class Linear'));
assert(fs.readFileSync(path.join(sourceRoot,nativeFiles[2].file),'utf8').includes('class PivotalCategory'));
const result={recorded_utc:new Date().toISOString(),roadmap:'DeligneSkeinRecognitionAndDeformations',base,
 source:{arxiv:'2609.19329v1',access:'Original TeX text, bibliography and drawing macros read; no PDF/images',locators:['def:rescaling','lem:rescaling','lem:projectiveNakayama','lem:bigoncheck','prop:StVersions','lem:reducedpartitionbasis','thm:StMain','cor:StMain']},
 sections:sections.map(({id,title})=>({id,title})),local_dependencies:graph,local_acyclic:true,
 suppliers:Object.fromEntries(Object.entries(suppliers).map(([name,{body,...s}])=>[name,s])),external_references:external,
 unresolved_on_base:external.filter(s=>!s.on_base),native_sources:nativeFiles,
 prototype:{admitted_theorems:4,imports:['Mathlib.CategoryTheory.Monoidal.Category','Mathlib.CategoryTheory.Linear.Basic'],lean_run:false},
 controls:{rotation:{matrix,involutive:true,negative_projector:minus,negative_trace:negativeTrace,wrong_positive_trace:positiveTrace,negative_basis:v},projection:{P,idempotent:true,projected_unit:projectedUnit,boundary_restriction_composite:2,composite_restrictions:0},singleton_free_counts:counts,normalization:{y1:'-1+3h',minus_inverse:'1+3h',missing_sign_reduction:-1}},
 files:{README:digest(text),Suggested:digest(lean)},
 limits:'Static references and finite rational controls do not prove recognition, confluence, deformation, Lean elaboration, source theorem truth or EGNO node equivalence.',
 disclosure:'aided by Muse Spark and Codex'};
fs.writeFileSync(path.join(sourceRoot,'deligne-skein-source-check-20261216.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({sections:sections.length,local_acyclic:true,external_references:external.length,unresolved_on_base:result.unresolved_on_base.length,controls:'pass',admitted_theorems:4}));
