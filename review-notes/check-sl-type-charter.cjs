const fs = require('fs');
const cp = require('child_process');
const root = process.argv[2];
const readme = fs.readFileSync(`${root}/TauCetiRoadmap/SLTypeTensorReconstruction/README.md`, 'utf8');
const sections = [...readme.matchAll(/^### (\d+\.\d+) .*\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)];
if (sections.length !== 16) throw Error(`Expected 16 sections, found ${sections.length}`);
const ids = new Set(sections.map(s => s[1]));
const edges = new Map(), missing = [], cache = new Map();
function expand(s) {
 const a = [];
 for (const m of s.matchAll(/\b(\d+\.\d+|CA\d+[a-z]?)(?:[–-](\d+\.\d+|CA\d+[a-z]?))?/g)) {
  if (!m[2]) { a.push(m[1]); continue; }
  const [x,y] = m[1].split('.').map(Number), [z,w] = m[2].split('.').map(Number);
  if (x !== z || !Number.isFinite(y)) throw Error(`Unsupported range ${m[0]}`);
  for (let i=y;i<=w;i++) a.push(`${x}.${i}`);
 }
 return a;
}
const supplier = {
 GenericQuantumGroupTensorCategories: [null,"TauCetiRoadmap/GenericQuantumGroupTensorCategories/README.md"],
 SUTypeUnitaryReconstruction: ["jcguu95/su-type-unitary-reconstruction-20261216","TauCetiRoadmap/SUTypeUnitaryReconstruction/README.md"],
 BasedRingsAndFusionGradings: ['jcguu95/egno-roadmaps-20261215','TauCetiRoadmap/BasedRingsAndFusionGradings/README.md'],
 TensorEndomorphismLocalizations: ['jcguu95/tensor-endomorphism-localizations-20261216','TauCetiRoadmap/TensorEndomorphismLocalizations/README.md'],
 GeometricBraidedFunctorsAndSemisimplicity: ['jcguu95/geometric-braid-semisimplicity-20261216','TauCetiRoadmap/GeometricBraidedFunctorsAndSemisimplicity/README.md'],
 UniversalAbelianTensorFactorizations: ['jcguu95/universal-abelian-tensor-factorizations-20261216','TauCetiRoadmap/UniversalAbelianTensorFactorizations/README.md'],
 WeaklyGroupTheoreticalBraidImages: ['jcguu95/weakly-group-theoretical-braid-roadmap-20261216','TauCetiRoadmap/WeaklyGroupTheoreticalBraidImages/README.md'],
 InductionRestriction: ['jcguu95/finite-index-semisimplicity-20261216','TauCetiRoadmap/RepresentationTheory/InductionRestriction/README.md'],
 SchurWeyl: ['HEAD','TauCetiRoadmap/RepresentationTheory/SchurWeyl/README.md'],
 CategoricalOperatorAlgebras: [null,'TauCetiRoadmap/CategoricalOperatorAlgebras/README.md'],
 OcneanuRigidity: [null,'TauCetiRoadmap/OcneanuRigidity/README.md']
};
function getSupplier(name) {
 if(cache.has(name)) return cache.get(name);
 const [rev,path] = supplier[name] || ['HEAD',`TauCetiRoadmap/${name}/README.md`];
 const txt = rev ? cp.execFileSync('git',['show',`${rev}:${path}`],{cwd:root,encoding:'utf8',maxBuffer:2000000}) : fs.readFileSync(`${root}/${path}`,'utf8');
 const set = new Set([...txt.matchAll(/^(?:#{2,6}\s+|\*\*|\()(\d+\.\d+|CA\d+[a-z]?)(?:\.|\)|\s)/gm)].map(m=>m[1]));
 cache.set(name,set); return set;
}
for(const section of sections) {
 const needs = [...section[2].matchAll(/\*Needs:\*([^]*?)(?:\n\n|$)/g)];
 if(needs.length !== 1) throw Error(`${section[1]} has ${needs.length} Needs paragraphs`);
 const own = [];
 for(const piece of needs[0][1].split(';')) {
  const s = piece.trim();
  if(s.startsWith('§')) {
   for(const id of expand(s)) { if(!ids.has(id)) missing.push(`${section[1]} -> ${id}`); own.push(id); }
  } else {
   const m = s.match(/^(?:TauCetiRoadmap\.)?([A-Za-z][A-Za-z0-9]*)\s+(§[^]*|CA\d[^]*)/);
   if(m) for(const id of expand(m[2])) if(!getSupplier(m[1]).has(id)) missing.push(`${section[1]} -> ${m[1]} ${id}`);
  }
 }
 edges.set(section[1],own);
}
const done = new Set(), active = new Set();
function visit(id) { if(active.has(id)) throw Error(`Internal dependency cycle at ${id}`); if(done.has(id))return; active.add(id); for(const d of edges.get(id)||[])visit(d); active.delete(id); done.add(id); }
for(const id of ids)visit(id);
const source = fs.readFileSync('/private/tmp/tauceti-egno-survey-20261215/Combined_both_directions.tex','utf8');
const labels = [...readme.slice(readme.indexOf('## References')).matchAll(/`([^`]+)`/g)].map(m=>m[1]);
for(const label of labels) if(!source.includes(`\\label{${label}}`)) missing.push(`Missing source label ${label}`);
console.log(JSON.stringify({sections:sections.length,internalEdges:[...edges.values()].reduce((a,v)=>a+v.length,0),internalCycles:0,supplierRoadmaps:cache.size,sourceLabels:labels.length,missingReferences:missing,leanCompilation:'not run',scope:'Targeted static audit; not upstream parser or mathematical proof verification'},null,2));
if(missing.length)process.exitCode=1;
