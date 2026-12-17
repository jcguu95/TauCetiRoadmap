const fs=require('fs');
const root='/private/tmp/tauceti-finite-witt-followup-20261216/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley';
const text=fs.readFileSync(root+'/README.md','utf8'),lean=fs.readFileSync(root+'/Suggested.lean','utf8');
const assert=(v,m)=>{if(!v)throw Error(m);};
assert(text.includes('### 1.0 Native skew-primitive calculus'),'new target');
assert(text.includes('*Needs:* §§0.1–0.2, 1.0;'),'decomposition dependency');
assert(!text.includes('`TauCeti.UniversalEnvelopingAlgebra.isPrimitiveElem_iff_mem_range_ι`'),'all supplier prefixes corrected');
assert((lean.match(/^theorem skewPrimitive_/gm)||[]).length===3,'three native admitted signatures');
const source=fs.readFileSync('/private/tmp/mathlib-coalgebra-primitive-20261217.lean','utf8');
assert(source.includes('lemma isSkewPrimitiveElem_iff_comul_eq_tmul_add_tmul'),'native equivalence');
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],id=0;
const mul=(a,b)=>ps.findIndex(z=>z.every((v,i)=>v===ps[a][ps[b][i]]));
const inv=a=>ps.findIndex((_,b)=>mul(a,b)===id&&mul(b,a)===id);
const p=13,mod=a=>(a%p+p)%p;
const elem=terms=>{const out=new Map();for(const [g,c]of terms)out.set(String(g),mod((out.get(String(g))||0)+c));return new Map([...out].filter(t=>t[1]));};
const algMul=(a,b)=>elem([...a].flatMap(([g,c])=>[...b].map(([h,d])=>[mul(+g,+h),c*d])));
const pure=g=>elem([[g,1]]),scale=(a,s)=>elem([...a].map(([g,c])=>[g,c*s]));
const delta=a=>elem([...a].map(([g,c])=>[g+','+g,c]));
const tensor=(a,b)=>elem([...a].flatMap(([g,c])=>[...b].map(([h,d])=>[g+','+h,c*d])));
const add=(a,b)=>elem([...a,...b]);
const same=(a,b,m)=>assert(JSON.stringify([...a].sort())===JSON.stringify([...b].sort()),m);
let antipodeCases=0,translationCases=0,noncommutingWitnesses=0;
for(let g=0;g<6;g++)for(let h=0;h<6;h++){
 const x=elem([[g,1],[h,-1]]);
 same(delta(x),add(tensor(pure(g),x),tensor(x,pure(h))),'difference skew equation');
 const sx=elem([...x].map(([t,c])=>[inv(+t),c]));
 same(sx,scale(algMul(algMul(pure(inv(g)),x),pure(inv(h))),-1),'antipode formula');antipodeCases++;
 for(let a=0;a<6;a++)for(let b=0;b<6;b++){
  const y=algMul(algMul(pure(a),x),pure(b)),gg=mul(mul(a,g),b),hh=mul(mul(a,h),b);
  same(delta(y),add(tensor(pure(gg),y),tensor(y,pure(hh))),'translation indices');translationCases++;
  const wrongg=mul(mul(b,g),a),wrongh=mul(mul(b,h),a);
  const wrong=add(tensor(pure(wrongg),y),tensor(y,pure(wrongh)));
  if(JSON.stringify([...delta(y)].sort())!==JSON.stringify([...wrong].sort()))noncommutingWitnesses++;
 }
}
assert(noncommutingWitnesses>0,'noncommuting negative controls');
// A Taft-module image at Q=3 in F13 distinguishes the antipode order.
const Q=3,D=[[0,0],[1,0]],P=[[1,0],[0,Q]],mm=(a,b)=>a.map((r,i)=>r.map((_,j)=>mod(r.reduce((s,v,l)=>s+v*b[l][j],0))));
assert(JSON.stringify(mm(D,P))!==JSON.stringify(mm(P,D)),'nontrivial skew antipode orientation');
const scopeFiles=[
 '/private/tmp/tauceti-exterior-bosonization-20261217/TauCetiRoadmap/ExteriorBosonizationTensorCategories/Suggested.lean',
 '/private/tmp/tauceti-arbitrary-hopf-actions-20261217/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/Suggested.lean',
 '/private/tmp/tauceti-triangular-hopf-classification-20261217/TauCetiRoadmap/TriangularHopfClassification/Suggested.lean',
 '/private/tmp/tauceti-taft-convention-20261217/TauCetiRoadmap/HopfologicalAlgebra/Suggested.lean',
 root+'/Suggested.lean'];
for(const file of scopeFiles){const stack=[];for(const line of fs.readFileSync(file,'utf8').split('\n')){
let m=line.match(/^(?:noncomputable )?(namespace|section)(?:\s+(\S+))?\s*$/);if(m){stack.push(m[2]||null);continue;}
m=line.match(/^end(?:\s+(\S+))?\s*$/);if(m){assert(stack.length,'scope underflow '+file);assert(stack.pop()===(m[1]||null),'scope name mismatch '+file);}}
assert(stack.length===0,'unclosed scopes '+file);}
const report={newTarget:'CoalgebraFiltrationsAndChevalley 1.0',newEdges:[['1.0','0.2'],['1.1','1.0']],nativeDefinitions:0,admittedTheorems:3,
nativeSupplier:'Mathlib Coalgebra.IsSkewPrimitiveElem, skewPrimitive and its comultiplication-only equivalence',namespaceRepair:'UniversalEnvelopingAlgebra.isPrimitiveElem_iff_mem_range_ι in both README locations',
exactControls:{field:'F13',group:'S3',antipodeCases,translationCases,wrongTranslationWitnesses:noncommutingWitnesses,taftNontrivialAntipodeOrderWitness:true},
scopeClosuresChecked:scopeFiles.length,limits:['No local Lean/Lake/Python','Group-algebra controls are trivial skew primitives; the separate Taft witness is nontrivial','Book locators use the retained ledger, not primary-book reread','Three signatures and quotient comparisons remain proof targets']};
fs.writeFileSync('/private/tmp/skew-primitive-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
