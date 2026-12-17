const fs=require('fs'),cp=require('child_process'),crypto=require('crypto'),assert=require('assert');
const root='/private/tmp/tauceti-duality-induction-20261216',path='TauCetiRoadmap/TensorMoritaAndCentres';
const before=fs.readFileSync('/private/tmp/tensor-morita-before-bimodule-examples-20261217.md','utf8'),now=fs.readFileSync(root+'/'+path+'/README.md','utf8');
const ids=s=>[...s.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);
const old=ids(before),all=ids(now);assert.equal(all.length,old.length+5);assert.equal(new Set(all).size,all.length);
for(const id of old){assert(all.includes(id));const re=new RegExp('^### '+id.replace('.','\\.')+' [\\s\\S]*?(?=^### |^## |$(?![\\s\\S]))','m');assert.equal(now.match(re)[0],before.match(re)[0],'original numbered statement '+id);}
const lean=fs.readFileSync(root+'/'+path+'/Suggested.lean');assert(lean.equals(cp.execFileSync('git',['show','HEAD:'+path+'/Suggested.lean'],{cwd:root})), 'original Lean unchanged');
const sourcePath='/private/tmp/mathlib-rigid-basic-comparison-20261217.lean',rigid=fs.readFileSync(sourcePath,'utf8');
assert(rigid.includes('[exact : ExactPairing leftDual Y]'));assert(rigid.includes('[exact : ExactPairing X rightDual]'));
assert(rigid.includes('evaluation\' : Y ⊗ X ⟶ 𝟙_ C'));assert(rigid.includes('coevaluation\' : 𝟙_ C ⟶ X ⊗ Y'));
for(const n of ['leftDualTensorIso','rightDualTensorIso'])assert(rigid.includes('def '+n));
const supplierPath='TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md',supplier=cp.execFileSync('git',['show','79fab785571c6c9bddc0faee3daf6d0d0ace4b53:'+supplierPath],{cwd:'/private/tmp/tauceti-egno-roadmaps-20261215',encoding:'utf8'});
for(const id of ['0.2','0.4','0.6','1.1'])assert(supplier.includes('### '+id+' '));
const perms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)if(new Set([a,b,c]).size===3)perms.push([a,b,c]);
const mul=(a,b)=>a.map((_,i)=>a[b[i]]),key=a=>a.join(''),eq=(a,b)=>key(a)===key(b),inv=a=>a.map((_,i)=>a.indexOf(i)),e=[0,1,2];
const act=(x,y,z)=>mul(mul(x,z),y),opp=(d,c,m)=>mul(mul(inv(c),m),inv(d));
let regular=0,dual=0,wrongRegular=0,wrongDual=0,mixed=0;
for(const x of perms)for(const xp of perms)for(const y of perms)for(const yp of perms)for(const z of perms){
 const successive=act(x,y,act(xp,yp,z));assert(eq(successive,act(mul(x,xp),mul(yp,y),z)));regular++;
 if(!eq(successive,act(mul(x,xp),mul(y,yp),z)))wrongRegular++;
 const successiveDual=opp(x,y,opp(xp,yp,z));assert(eq(successiveDual,opp(mul(x,xp),mul(yp,y),z)));dual++;
 if(!eq(successiveDual,opp(mul(xp,x),mul(y,yp),z)))wrongDual++;
}
for(const d of perms)for(const c of perms)for(const m of perms){assert(eq(mul(mul(inv(c),m),inv(d)),mul(inv(c),mul(m,inv(d)))));mixed++;}
for(const z of perms){assert(eq(act(e,e,z),z));assert(eq(opp(e,e,z),z));}assert(wrongRegular>0&&wrongDual>0);
const objects=[null];for(let i=0;i<3;i++)for(let j=0;j<3;j++)objects.push([i,j]);
const mm=(a,b)=>a&&b&&a[1]===b[0]?[a[0],b[1]]:null,me=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let matrixAssoc=0,blockUnits=0,wrongUnits=0;
for(const a of objects)for(const b of objects)for(const c of objects){assert(me(mm(mm(a,b),c),mm(a,mm(b,c))));matrixAssoc++;}
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const m=[i,j];assert(me(mm([i,i],m),m));assert(me(mm(m,[j,j]),m));blockUnits+=2;
 for(let k=0;k<3;k++)if(k!==i){assert.equal(mm([k,k],m),null);wrongUnits++;}
 for(let k=0;k<3;k++)if(k!==j){assert.equal(mm(m,[k,k]),null);wrongUnits++;}
}
const report={newSections:['4.1','4.2','4.3','4.4','4.5'],preservedOldSections:old,leanChanges:0,proofsAdded:0,
 internalEdges:[['4.1','0.3'],['4.3','4.1'],['4.4','0.3'],['4.5','2.2'],['4.5','4.4']],cycles:0,
 supplierSections:{FiniteTensorAndExactModuleCategories:['0.2','0.4','0.6','1.1']},
 unmergedSupplier:{pr:6418,head:'79fab785571c6c9bddc0faee3daf6d0d0ace4b53',section:'FiniteTensorAndExactModuleCategories 0.6',mainPresent:false,ciFinding:'one unresolved section at current main; no local missing heading or cycle'},
 nativeRigid:{path:'Mathlib/CategoryTheory/Monoidal/Rigid/Basic.lean',revision:'9a422c5b432b4aff2bbb4f8c6a3dd49f0c778e52',sha256:crypto.createHash('sha256').update(rigid).digest('hex'),postfixSourceDual:'Mathlib leftDual; evaluation X⊗dual→1',prefixSourceDual:'Mathlib rightDual; evaluation dual⊗X→1'},
 controls:{group:'S3',regularAssociativity:regular,oppositeAssociativity:dual,mixedSquares:mixed,wrongSecondOrder:wrongRegular,wrongDualOrder:wrongDual,matrixUnitAssociativity:matrixAssoc,blockUnitComparisons:blockUnits,wrongDiagonalUnit:wrongUnits},
 source:{nodes:['7.4.2','7.4.4','7.4.5'],dualConvention:'7.1.5',printedPages:[132,136],status:'historical ledger summaries/locators; not newly reread primary book'},
 limits:['Finite label controls do not prove Deligne extension, dual naturality or geometric/abelian coherence','Opposite arrows and tensor reversal are kept separate','No new admitted proof or local Lean/Lake/Python']};
fs.writeFileSync('/private/tmp/bimodule-examples-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
