const fs=require('fs'),cp=require('child_process'),crypto=require('crypto');
const root=process.argv[2],source=process.argv[3];
const path='TauCetiRoadmap/CoalgebraProjectionCocycleDeformations/';
const text=fs.readFileSync(root+'/'+path+'README.md','utf8');
const tex=fs.readFileSync(source,'utf8');
const ids=[...text.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);
const edges=[]; const absent=[];
for(const m of text.matchAll(/^### (\d+\.\d+) [\s\S]*?(?=^### |^## |$(?![\s\S]))/gm)){
 const needs=m[0].match(/\*Needs:\*([\s\S]*?)(?=\n\n)/);
 if(!needs){absent.push(m[1]);continue;}
 // Internal references are the opening list. Named supplier references are checked below.
 const local=needs[1].split(';')[0];
 for(const ref of local.matchAll(/\b(\d+\.\d+)\b/g)){
  if(!ids.includes(ref[1]))throw Error('Unknown internal target '+ref[1]);
  edges.push([m[1],ref[1]]);
 }
}
const visit=(id,stack=[])=>{if(stack.includes(id))throw Error('cycle '+[...stack,id]);
 for(const [a,b]of edges)if(a===id)visit(b,[...stack,id]);}; ids.forEach(x=>visit(x));
const labels=['def: Psi','lem: Psi','lem: Phi','re: Phi','rem: v e v^-1 lin',
'sec: pre-bialg','eq: Sweedler 1-cocycle',"eq:YD6'","eq:YD7'","eq:YD8'","eq:YD10'",'pro: inverse xi',
'sec: splittingdatum','sec: A co H','sec: correspondence','eq: DeltaA','eq: BmultPhi','te: Rassoc',
'lem: balanced','form: cocycle1','form: cocycle2','te:main1','re: splitting','teo: smash gamma','sec: qlps',
'pr: gamma(ai)','co: gammai cocycle','co: building cocycles','gamma a','pr: cocycle','de: qls','pr: lift',
'ex: qlp','ndifferentfromm','eq: kassel','eq: qminus1','eq: gm equality'];
const available=new Set([...tex.matchAll(/\\label\s*\{([^}]+)\}/g)].map(m=>m[1].replace(/\s+/g,' ').trim()));
const missing=labels.filter(x=>!available.has(x));
const supplier=cp.execFileSync('git',['show','HEAD:TauCetiRoadmap/NonsymmetricTannakaReconstruction/README.md'],{cwd:root,encoding:'utf8'});
const supplierIds=['0.1','4.2','5.4'];
const missingSuppliers=supplierIds.filter(id=>!supplier.includes('### '+id+' '));
const result={targets:ids.length,targetIds:ids,directInternalEdges:edges.length,edges,
 missingNeeds:absent,sourceLabels:labels.length,missingSourceLabels:missing,
 suppliers:[{roadmap:'NonsymmetricTannakaReconstruction',sections:supplierIds,missing:missingSuppliers}],
 source:{arxiv:'0906.0239v3',sha256:crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex')},
 sourceScope:'Original TeX definitions and full main bijection and twist-comparison proofs read; quantum-plane cocycle calculations and presentation checked; cited earlier PBW/classification proofs not independently reread.',
 leanScope:'Three native definitions; no local Lean or Lake execution; pending CI, not theorem proofs.',
 unresolvedGeneralBridge:'No claim that every odd-order ambient-group lifting admits the required scalar cocycle or principal realization.'};
console.log(JSON.stringify(result,null,2));
if(absent.length||missing.length||missingSuppliers.length||ids.length!==11)process.exitCode=1;
