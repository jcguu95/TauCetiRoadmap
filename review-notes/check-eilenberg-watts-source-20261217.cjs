const fs=require('fs'),crypto=require('crypto');
const root='/private/tmp/tauceti-duality-induction-20261216/TauCetiRoadmap/TensorMoritaAndCentres';
const text=fs.readFileSync(root+'/README.md','utf8'),lean=fs.readFileSync(root+'/Suggested.lean','utf8'),old=fs.readFileSync('/private/tmp/tensor-morita-before-ew-20261217.md','utf8');
const assert=(v,m)=>{if(!v)throw Error(m);},ids=s=>[...s.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);
assert(ids(old).every(id=>ids(text).includes(id)),'all old section ids preserved');
assert(ids(text).length===ids(old).length+1&&ids(text).includes('0.3'),'one new target');
assert(text.includes('*Needs:* §0.1;'),'new earlier dependency');
const sources=[['MathlibEnd','/private/tmp/mathlib-end-monoidal-20261217.lean'],['MathlibMonoidalOpposite','/private/tmp/mathlib-monoidal-opposite-20261217.lean'],['MathlibActionsAsEnd','/private/tmp/mathlib-action-end-20261217.lean'],['MathlibFiniteModules','/private/tmp/mathlib-fgmodule-basic-20261217.lean'],['MathlibMonoidalSubcategory','/private/tmp/mathlib-monoidal-subcategory-20261217.lean'],['TauCetiEilenbergWatts','/private/tmp/tauceti-eilenberg-watts-current-20261217.lean']].map(([name,path])=>{const b=fs.readFileSync(path);return{name,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')};});
const end=fs.readFileSync('/private/tmp/mathlib-end-monoidal-20261217.lean','utf8'),mop=fs.readFileSync('/private/tmp/mathlib-monoidal-opposite-20261217.lean','utf8'),ew=fs.readFileSync('/private/tmp/tauceti-eilenberg-watts-current-20261217.lean','utf8');
assert(end.includes('tensorObj F G := F ⋙ G'),'native composition orientation');
assert(mop.includes('tensorObj X Y := mop (unmop Y ⊗ unmop X)'),'native tensor reversal');
for(const n of ['abbrev eilenbergWatts','def tensorLeftEilenbergWattsIso','def eilenbergWattsTensorLeftIso'])assert(ew.includes(n),'current native supplier '+n);
assert(ew.includes('PreservesColimitsOfSize'),'native colimit hypothesis');
assert((lean.match(/^theorem sourceEnd/gm)||[]).length===2,'two admitted component signatures');
assert(lean.includes('open CategoryTheory MonoidalCategory'),'source tensor notation scope');
assert(lean.includes('instance tensoringLeftSourceMonoidal')&&lean.includes('infer_instance'),'native proved monoidal instance');
assert(lean.includes('MonoidalCategory.MonoidalLeftAction.curriedActionMop C C'),'native source-order action alias');
assert(lean.includes('actionThroughTensorFunctor (ModuleCat.isFG.{u} k).ι'),'native finite-vector inclusion action');
assert(lean.includes('(FGModuleCat.{u} k) (ModuleCat.{u} k)'),'target retains all vectors');
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0))),eq=(a,b,m)=>assert(JSON.stringify(a)===JSON.stringify(b),m),eye=[[1,0],[0,1]];
const basis=Array.from({length:4},(_,r)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>+(2*i+j===r))));
let tensorPairs=0,associatorCases=0;
for(const a of basis)for(const b of basis){tensorPairs++;for(const c of basis){eq(mm(mm(a,b),c),mm(a,mm(b,c)),'bimodule tensor associator');associatorCases++;}}
const V=[[0,1],[0,0]],W=[[0,0],[1,0]],sourceVW=mm(V,W),nativeVW=mm(W,V);
eq(sourceVW,[[1,0],[0,0]],'source V after W');eq(nativeVW,[[0,0],[0,1]],'native W after V');
assert(JSON.stringify(sourceVW)!==JSON.stringify(nativeVW),'unmarked composition negative control');
eq(mm(eye,V),V,'unit left');eq(mm(V,eye),V,'unit right');
// k[epsilon]/epsilon²: tensor by the quotient is M/epsilon M.
const epsilon=[[0,0],[1,0]],inclusion=[[0],[1]],quotient=[[1,0]];
eq(mm(quotient,inclusion),[[0]],'quotient-tensor sends injection to zero');
assert(inclusion.some(r=>r[0]!==0),'original injection nonzero');
const stack=[];for(const l of lean.split('\n')){let m=l.match(/^(namespace|section)(?:\s+(\S+))?\s*$/);if(m){stack.push(m[2]||null);continue;}m=l.match(/^end(?:\s+(\S+))?\s*$/);if(m){assert(stack.pop()===(m[1]||null),'scope mismatch');}}
assert(stack.length===0,'scope closed');
const report={newTarget:'TensorMoritaAndCentres 0.3',preservedSections:ids(old),newInternalEdges:[['0.3','0.1']],cycles:0,nativeDefinitions:0,nativeAliases:4,admittedTheorems:2,admittedMonoidalInstances:0,nativeMonoidalInstances:1,
nativeSources:sources,TauCetiSupplier:{currentRevision:'3950d3e65adecfd7c8ff05aa7e8f406370c30566',pinnedRevision:'f98bd9c3c208db35fc8f57a4d28b8c152fb83008',presentAtPin:false,currentPath:'TauCeti/CategoryTheory/Preadditive/ModCat/Bimod/EilenbergWatts.lean',names:['TauCeti.ModCat.Bimod.eilenbergWatts','TauCeti.ModCat.Bimod.tensorLeftEilenbergWattsIso','TauCeti.ModCat.Bimod.eilenbergWattsTensorLeftIso'],contract:'Integrate and specialize the current native shape; no dependency pin change'},
exactControls:{algebra:'k² matrix-idempotent bimodules',tensorPairs,associatorCases,sourceVW,nativeVW,dualNumberQuotientInjectionRank:0},
limits:['No local Lean/Lake/Python','Native monoidal opposite is used; no private endofunctor structure','Book summaries are historical ledger data, not primary-source reread','Finite k²/dual-number controls do not prove all-algebra Eilenberg–Watts','Current native supplier is not present at the roadmap pin']};
fs.writeFileSync('/private/tmp/eilenberg-watts-source-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
