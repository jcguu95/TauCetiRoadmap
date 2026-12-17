const fs = require('fs'), assert = require('assert'), crypto = require('crypto');
const base = '/private/tmp/tauceti-monoid-graded-20261217/TauCetiRoadmap/MonoidGradedMonoidalCategories/';
const readme = fs.readFileSync(base+'README.md','utf8');
const code = fs.readFileSync(base+'Suggested.lean','utf8');
const ids = [...readme.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);
assert.equal(ids.length,9); assert.equal(new Set(ids).size,9);
const expected = {'0.1':[],'0.2':['0.1'],'1.1':[], '1.2':['0.1','1.1'],
 '2.1':['0.1','0.2'],'2.2':['0.1','0.2'],'2.3':['0.1','0.2','2.2'],
 '3.1':['0.1','0.2'],'3.2':['0.2','3.1']};
const parts=readme.split(/^### /m).slice(1,10);
for(const part of parts){
 const id=part.match(/^(\d+\.\d+)/)[1];
 const needs=part.match(/\*Needs:\* ([\s\S]*?)(?:\n\n|$)/);assert(needs,id+' missing Needs');
 const local=needs[1].replace(/(?:CohomologyOfGroups|PivotalSpherical) §\d+\.\d+/g,'');
 const actual=[];
 for(const run of local.matchAll(/§{1,2}([\d.]+(?:–[\d.]+)?(?:, [\d.]+)*)/g)) {
  for(const item of run[1].split(', ')) {
   if(item.includes('–')){const [a,b]=item.split('–'); const layer=a.split('.')[0];assert.equal(layer,b.split('.')[0]);for(let n=+a.split('.')[1];n<=+b.split('.')[1];n++)actual.push(layer+'.'+n);}
   else actual.push(item);
  }
 }
 assert.deepEqual(actual.sort(),[...expected[id]].sort(),id+' direct needs mismatch');
}
for(const [id,needs] of Object.entries(expected))for(const n of needs){assert(ids.includes(n));assert(ids.indexOf(n)<ids.indexOf(id));}
const mod=x=>((x%101)+101)%101;
const mul=(...xs)=>xs.reduce((a,b)=>mod(a*b),1);
const inv=x=>{for(let i=1;i<101;i++)if(mul(x,i)===1)return i;throw Error('nonunit');};
const div=(x,y)=>mul(x,inv(y));
let pentagons=0,triangles=0,gaugeCases=0,wrongGauge=0,wrongUnit=0,normalSlots=0,generalUnitCases=0;
const examples=[];
for(const n of [2,3]) {
 const times=(x,y)=>(x+y)%n;
 const table=n===2?[[2,3],[5,7]]:[[2,3,5],[7,11,13],[17,19,23]];
 const c=(g,h)=>table[g][h];
 const diff=(b,g,h,l)=>div(mul(b(h,l),b(g,times(h,l))),mul(b(times(g,h),l),b(g,h)));
 const w=(g,h,l)=>diff(c,g,h,l);
 const b=(g,h)=>g===0?inv(w(0,0,h)):h===0?w(g,0,0):1;
 const wp=(g,h,l)=>mul(w(g,h,l),diff(b,g,h,l));
 const left=g=>inv(w(0,0,g)), right=g=>w(g,0,0);
 const w2=(g,h,l)=>mul(w(g,h,l),diff(c,g,h,l));
 for(let g=0;g<n;g++){
  assert.equal(mul(left(g),inv(c(0,g)),c(0,0)),inv(w2(0,0,g)));
  assert.equal(mul(right(g),inv(c(g,0)),c(0,0)),w2(g,0,0));generalUnitCases+=2;
 }
 const mup=(g,h)=>inv(b(g,h));
 assert.equal(w(0,0,0),1); assert.equal(b(0,0),1);
 for(let g=0;g<n;g++)for(let h=0;h<n;h++) {
  assert.equal(w(g,0,h),mul(right(g),inv(left(h)))); triangles++;
  assert.equal(mul(left(g),mup(0,g)),inv(wp(0,0,g)));
  assert.equal(mul(right(g),mup(g,0)),wp(g,0,0));
  if(w(g,0,h)!==1)wrongUnit++;
  for(let l=0;l<n;l++) {
   for(const t of [[0,h,l],[g,0,l],[g,h,0]]){assert.equal(wp(...t),1);normalSlots++;}
   const lhs=mul(mup(g,h),mup(times(g,h),l),w(g,h,l));
   const rhs=mul(wp(g,h,l),mup(h,l),mup(g,times(h,l)));
   assert.equal(lhs,rhs);gaugeCases++;
   if(mul(b(g,h),b(times(g,h),l),w(g,h,l))!==mul(wp(g,h,l),b(h,l),b(g,times(h,l))))wrongGauge++;
   for(let m=0;m<n;m++) {
    assert.equal(mul(w(h,l,m),w(g,times(h,l),m),w(g,h,l)),mul(w(times(g,h),l,m),w(g,h,times(l,m))));
    assert.equal(mul(wp(h,l,m),wp(g,times(h,l),m),wp(g,h,l)),mul(wp(times(g,h),l,m),wp(g,h,times(l,m))));pentagons+=2;
   }
  }
 }
 examples.push({group:'C'+n,leftUnitor:left(1),rightUnitor:right(1),triangle:w(1,0,1)});
}
assert(wrongGauge>0);assert(wrongUnit>0);
assert.equal(examples[0].leftUnitor,div(2,3));assert.equal(examples[0].rightUnitor,div(2,5));assert.equal(examples[0].triangle,div(3,5));
let phasePairs=0;const phase=n=>n===0?1:0;
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){assert.equal(phase(a+b),phase(a)*phase(b));phasePairs++;}
assert.equal(phase(0),1);assert.equal(phase(1),0);
const support=[[-3,2],[-1,1],[0,3],[1,4],[2,1]];
const push=new Map();for(const [s,d]of support){const t=((s%2)+2)%2;push.set(t,(push.get(t)||0)+d);}
assert.equal([...push.values()].reduce((a,b)=>a+b),11);
assert.equal(push.get(1),7);assert.equal(push.get(0),4);
const permute=(p,q)=>q.map(x=>p[x]);
const s=[1,0,2],t=[0,2,1];assert.notDeepEqual(permute(s,t),permute(t,s));
let scalarInterchange=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++) {
 assert.equal(((a+b)+(c+d))%3,((a+c)+(b+d))%3);scalarInterchange++;
}
const count=re=>[...code.matchAll(re)].length;
const sources=['graded-object','graded-single','graded-monoidal','module-basic','module-monoidal'];
const report={targets:ids,internalEdges:Object.values(expected).reduce((a,b)=>a+b.length,0),cycles:0,
 supplierSections:[['CohomologyOfGroups','6.1'],['PivotalSpherical','8.1']],
 nativePrototype:{structures:count(/^structure /gm),definitions:count(/^(?:noncomputable )?def /gm),aliases:count(/^abbrev /gm),categoryInstances:count(/^instance /gm),admittedTheorems:count(/^theorem /gm)},
 controls:{pentagons,triangles,gaugeCases,generalUnitCases,scalarInterchange,noncommutativeObjectWitness:true,normalizedSlots:normalSlots,wrongTensoratorWitnesses:wrongGauge,wrongUnitWitnesses:wrongUnit,phasePairs,pushforwardTotal:11,pushforwardComponents:Object.fromEntries(push),examples},
 sourceFiles:sources.map(n=>{const p='/private/tmp/mathlib-'+n+'-20261217.lean';const b=fs.readFileSync(p);assert(!b.toString().includes('"message":"Not Found"'));return{path:p,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')};}),
 limitations:['No local Lean/Lake/Python','Tiny exact controls are not proofs','EGNO numbers are retained historical ledger locators; no primary book reread','No global nodewise coverage or semantic certification claimed']};
fs.writeFileSync('/private/tmp/monoid-graded-audit-20261217.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
