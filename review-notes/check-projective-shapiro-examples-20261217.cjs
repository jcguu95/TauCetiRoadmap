const fs=require('fs'),cp=require('child_process'),assert=require('assert'),crypto=require('crypto');
const root='/private/tmp/tauceti-duality-induction-20261216',p='TauCetiRoadmap/TensorMoritaAndCentres',text=fs.readFileSync(root+'/'+p+'/README.md','utf8'),before=fs.readFileSync('/private/tmp/tensor-morita-before-projective-shapiro-20261217.md','utf8');
const ids=s=>[...s.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);const old=ids(before),now=ids(text);assert.equal(now.length,old.length+2);for(const id of old){const re=new RegExp('^### '+id.replace('.','\\.')+' [\\s\\S]*?(?=^### |^## |$(?![\\s\\S]))','m');assert.equal(before.match(re)[0],text.match(re)[0],id);}
assert(fs.readFileSync(root+'/'+p+'/Suggested.lean').equals(cp.execFileSync('git',['show','HEAD:'+p+'/Suggested.lean'],{cwd:root})), 'Lean unchanged');
const supplierRoot='/private/tmp/tauceti-egno-roadmaps-20261215',suppliers=[['TauCetiRoadmap/RepresentationTheory/InductionRestriction/README.md',['7.2','7.3']],['TauCetiRoadmap/CohomologyOfGroups/README.md',['1.4','6.1']],['TauCetiRoadmap/ConcreteFusionCategories/README.md',['1.1','1.2']],['TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md',['1.1','2.1']]];
for(const [path,sections]of suppliers){const s=cp.execFileSync('git',['show','65685a00fc5107bc6ae496493620b968af23d6b8:'+path],{cwd:supplierRoot,encoding:'utf8'});for(const id of sections)assert(s.includes('### '+id+' '),path+' '+id);}
const native=fs.readFileSync('/private/tmp/mathlib-shapiro-bimodule-comparison-20261217.lean','utf8');assert(native.includes('noncomputable def coindIso'));
const group=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)if(new Set([a,b,c]).size===3)group.push([a,b,c]);const key=g=>g.join(''),eq=(g,h)=>key(g)===key(h),mul=(g,h)=>g.map((_,i)=>g[h[i]]),inv=g=>g.map((_,i)=>g.indexOf(i)),e=[0,1,2],s=[1,0,2],L=[e,s];
const cosets=[];for(const g of group)if(!cosets.some(x=>x.some(h=>eq(g,h))))cosets.push(L.map(l=>mul(g,l)));const representatives=cosets.map(x=>x[0]);const act=(g,b)=>cosets.findIndex(x=>x.some(h=>eq(mul(g,representatives[b]),h)));
const a=(g,b)=>{let h=mul(mul(inv(representatives[act(g,b)]),g),representatives[b]);assert(L.some(l=>eq(l,h)));return h;};const psi=(g,h)=>eq(g,s)&&eq(h,s)?2:1,mod=x=>(x%5+5)%5;
const Psi=(g,h,b)=>psi(a(g,act(inv(g),b)),a(h,act(inv(mul(g,h)),b)));
let cocycles=0,wrongShift=0,shapiro=0;
for(const g of group)for(const h of group)for(const t of group)for(let b=0;b<cosets.length;b++){
 const lhs=mod(Psi(mul(g,h),t,b)*Psi(g,h,b)),rhs=mod(Psi(g,mul(h,t),b)*Psi(h,t,act(inv(g),b)));assert.equal(lhs,rhs);cocycles++;
 const wrong=(g,h,b)=>psi(a(g,b),a(h,b));if(mod(wrong(mul(g,h),t,b)*wrong(g,h,b))!==mod(wrong(g,mul(h,t),b)*wrong(h,t,act(inv(g),b))))wrongShift++;
}
for(const g of L)for(const h of L){assert.equal(Psi(g,h,0),psi(g,h));shapiro++;}assert(wrongShift>0);
// C2xC2 Pauli projective operators over F5; ordinary regular representation tensors with them.
const V4=Array.from({length:4},(_,i)=>[i>>1,i&1]),sum=(g,h)=>[g[0]^h[0],g[1]^h[1]],index=g=>2*g[0]+g[1];
const matrixMul=(A,B)=>A.map(r=>B[0].map((_,j)=>mod(r.reduce((n,v,i)=>n+v*B[i][j],0)))),I=[[1,0],[0,1]],X=[[0,1],[1,0]],Z=[[1,0],[0,4]],rho=g=>matrixMul(g[0]?X:I,g[1]?Z:I),factor=(g,h)=>g[1]&&h[0]?4:1;
const kron=(A,B)=>A.flatMap(r=>B.map(q=>r.flatMap(v=>q.map(w=>mod(v*w))))),regular=g=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===index(sum(g,V4[j])))));
let projectiveTensor=0,wrongSquared=0,twistedFree=0;
const operators=V4.map(g=>kron(regular(g),rho(g)));
for(const g of V4)for(const h of V4){const actual=matrixMul(operators[index(g)],operators[index(h)]),base=operators[index(sum(g,h))],f=factor(g,h),expected=base.map(r=>r.map(v=>mod(f*v)));assert.deepEqual(actual,expected);projectiveTensor++;if(JSON.stringify(actual)!==JSON.stringify(base.map(r=>r.map(v=>mod(f*f*v)))))wrongSquared++;}
// Block diagonal inverse rho(l), matching e_l⊗v -> twisted e_l⊗rho(l)^-1 v.
const rhoInv=g=>matrixMul(g[1]?Z:I,g[0]?X:I),T=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>Math.floor(i/2)===Math.floor(j/2)?rhoInv(V4[Math.floor(i/2)])[i%2][j%2]:0));
for(const g of V4){const twistedRegular=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===index(sum(g,V4[j]))?factor(g,V4[j]):0));assert.deepEqual(matrixMul(T,operators[index(g)]),matrixMul(kron(twistedRegular,I),T));twistedFree++;}
assert(wrongSquared>0);
const report={newSections:['4.4','4.5'],preservedSections:old,leanChanges:0,proofsAdded:0,internalEdges:[['4.4','0.3'],['4.5','2.2'],['4.5','4.4']],cycles:0,mainSuppliers:suppliers,
 nativeShapiro:{module:'Mathlib.RepresentationTheory.Homological.GroupCohomology.Shapiro',revision:'9a422c5b432b4aff2bbb4f8c6a3dd49f0c778e52',sha256:crypto.createHash('sha256').update(native).digest('hex'),coefficient:'Z-module Additive(k units)'},
 controls:{shapiroGroup:'S3',subgroup:'C2',cosets:cosets.length,field:'F5',reconstructedCocycleEquations:cocycles,restrictedPairs:shapiro,wrongUnshiftedFailures:wrongShift,projectiveGroup:'C2xC2',tensorFactorPairs:projectiveTensor,wrongSquaredFactor:wrongSquared,twistedFreeIntertwining:twistedFree},
 source:'Historical 7.4.9–7.4.12 and 7.12.20 summaries/locators; not newly reread primary book',limits:['Finite controls do not prove general projectivity, Shapiro reconstruction or Morita classification','Exact module category does not imply semisimple category','No local Lean/Lake/Python or new admitted proofs']};
const projective=fs.readFileSync('/private/tmp/tauceti-projective-basic-bimodule-20261217-api.lean','utf8');for(const n of ['theorem tensorProduct','theorem comp','isProjectiveRepEquivAlgHom','twistedMonoidAlgebra'])assert(projective.includes(n));report.nativeProjective={module:'TauCeti.RepresentationTheory.ProjectiveRepresentation.Basic',revision:'f98bd9c3c208db35fc8f57a4d28b8c152fb83008',sha256:crypto.createHash('sha256').update(projective).digest('hex'),reusedTheorems:['IsProjectiveRep.tensorProduct','IsProjectiveRep.comp','isProjectiveRepEquivAlgHom']};
fs.writeFileSync('/private/tmp/projective-shapiro-examples-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
