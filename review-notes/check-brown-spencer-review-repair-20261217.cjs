const fs=require('fs'),cp=require('child_process');
const root=process.argv[2],prefix=root+'/TauCetiRoadmap/';
const text=fs.readFileSync(prefix+'GrCategoriesAndCrossedModules/README.md','utf8');
const lean=fs.readFileSync(prefix+'GrCategoriesAndCrossedModules/Suggested.lean','utf8');
const blocks=[...text.matchAll(/^### (\d+\.\d+) [\s\S]*?(?=^### |^## |$(?![\s\S]))/gm)];
const ids=blocks.map(b=>b[1]),edges=[];
for(const block of blocks){
 const needs=block[0].match(/\*Needs:\*([^;]*)(?:;|\n\n)/);
 if(!needs)throw Error('Missing Needs '+block[1]);
 for(const ref of needs[1].matchAll(/\b(\d+)\.(\d+)(?:[–-](?:(\d+)\.)?(\d+))?/g)){
  const first=Number(ref[2]),last=ref[4]?Number(ref[4]):first;
  if(ref[3]&&ref[3]!==ref[1])throw Error('Cross-layer range');
  for(let n=first;n<=last;n++){
   const target=ref[1]+'.'+n;if(!ids.includes(target))throw Error('Missing target '+target);
   edges.push([block[1],target]);
  }
 }
}
const visit=(id,stack=[])=>{if(stack.includes(id))throw Error('Cycle '+[...stack,id]);
 for(const[a,b]of edges)if(a===id)visit(b,[...stack,id]);};ids.forEach(id=>visit(id));
const names=['IsGrCategory','isEquivalence_of_bijective','exists_monoidal','groupObject_isGroupoid','brownSpencer'];
for(const name of names)if(!lean.includes(name)||!text.includes('`'+name+'`'))throw Error('Unmatched name '+name);
for(const formula of ['label (α_ X Y Z).hom = 1','label (λ_ X).hom = 1','label (ρ_ X).hom = 1',
 'Nonempty (TauCeti.CrossedModuleCat.{u} ≌ Grp Cat.{u, u})'])
 if(!lean.includes(formula))throw Error('Missing exact signature condition '+formula);
if(lean.includes('letI := m')||lean.includes('Prepared aided'))throw Error('Unrepaired format');
const alpha=(g,h,k)=>g*h*k%2,mod=x=>(x%2+2)%2;
let tuples=0;for(let g=0;g<2;g++)for(let h=0;h<2;h++)for(let k=0;k<2;k++)for(let l=0;l<2;l++){
 if(mod(alpha(h,k,l)-alpha((g+h)%2,k,l)+alpha(g,(h+k)%2,l)-alpha(g,h,(k+l)%2)+alpha(g,h,k)))
  throw Error('Cocycle equation');tuples++;
}
const coboundaries=[];for(let value=0;value<2;value++){
 const b=(g,h)=>g===1&&h===1?value:0;
 const at111=mod(b(1,1)-b(0,1)+b(1,0)-b(1,1));
 if(at111!==0)throw Error('Normalized obstruction');coboundaries.push(at111);
}
if(alpha(1,1,1)!==1)throw Error('Wrong associator witness');
const diagram=fs.readFileSync(prefix+'DiagrammaticCoherence/README.md','utf8');
const d04=diagram.match(/^### 0\.4 [\s\S]*?(?=^### )/m)[0];
if(!/\*Needs:\*[\s\S]*StableHomotopyKTheory §4\.23/.test(d04))throw Error('Missing symmetric supplier');
const stable=cp.execFileSync('git',['show','HEAD:TauCetiRoadmap/StableHomotopyKTheory/README.md'],{cwd:root,encoding:'utf8'});
const coh=cp.execFileSync('git',['show','HEAD:TauCetiRoadmap/CohomologyOfGroups/README.md'],{cwd:root,encoding:'utf8'});
if(!stable.includes('### 4.23 ')||!coh.includes('### 6.1 '))throw Error('Missing supplier heading');
console.log(JSON.stringify({pr:6630,targets:ids.length,directInternalEdges:edges.length,edges,
 missingTargets:[],cycles:[],declarations:names,
 controls:{cocycleTuples:tuples,normalizedCoboundariesAt111:coboundaries,nontrivialAssociatorAt111:alpha(1,1,1),
  interpretation:'Object/arrow tensors alone accept this nonzero H3 class; label-one associator conditions exclude it.'},
 suppliers:['DiagrammaticCoherence 0.4','StableHomotopyKTheory 4.23 (symmetric comparison only)','CohomologyOfGroups 6.1'],
 sourceBoundary:'Brown–Spencer original 1976 paper not independently read; native APIs and explicit construction targets checked.',
 leanScope:'No local Lean/Lake/Python; static signatures and exact finite controls, not elaboration or proofs.'},null,2));
