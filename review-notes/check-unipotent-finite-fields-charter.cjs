const fs = require('fs');
const cp = require('child_process');
const root = process.argv[2];
const name = 'UnipotentCharacterSheavesOverFiniteFields';
const readme = fs.readFileSync(`${root}/TauCetiRoadmap/${name}/README.md`, 'utf8');
const sections = [...readme.matchAll(/^### (\d+\.\d+) .*\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)];
if (sections.length !== 18) throw Error(`Expected 18 main sections, found ${sections.length}`);
const missing = [], edges = new Map(), cache = new Map();
const ids = new Set(sections.map(s => s[1]));
const suppliers = {
 'RepresentationTheory.CharacterTheory': ['HEAD', 'TauCetiRoadmap/RepresentationTheory/CharacterTheory/README.md'],
 'RepresentationTheory.InductionRestriction': ['HEAD', 'TauCetiRoadmap/RepresentationTheory/InductionRestriction/README.md'],
 'UnipotentCharacterSheavesAndModularPackets': ['jcguu95/unipotent-character-sheaves-roadmap-20261216', 'TauCetiRoadmap/UnipotentCharacterSheavesAndModularPackets/README.md']
};
const ownSuppliers = new Set(['EtaleDualityAndPerverseSheaves','RepresentationTheory.CharacterTheory']);
const idPattern = '[A-Za-z0-9]+(?:\\.[A-Za-z0-9]+)+';
function expand(s) {
 const out=[];
 const re=new RegExp(`(${idPattern})(?:[–-](${idPattern}))?`,'g');
 for(const m of s.matchAll(re)) {
  if(!m[2]) {out.push(m[1]);continue;}
  const a=m[1].split('.'),b=m[2].split('.');
  const x=Number(a.pop()),y=Number(b.pop());
  if(a.join('.')!==b.join('.')||!Number.isInteger(x)||!Number.isInteger(y)||y<x)throw Error(`Unsupported range ${m[0]}`);
  for(let n=x;n<=y;n++)out.push([...a,n].join('.'));
 }
 return out;
}
function supplier(name) {
 if(cache.has(name))return cache.get(name);
 const [rev,path]=suppliers[name]||['HEAD',`TauCetiRoadmap/${name}/README.md`];
 const txt=ownSuppliers.has(name) ? fs.readFileSync(`${root}/${path}`,'utf8') : cp.execFileSync('git',['show',`${rev}:${path}`],{cwd:root,encoding:'utf8',maxBuffer:2000000});
 const headings=new Set([...txt.matchAll(new RegExp(`^#{2,6}\\s+(${idPattern})(?=[. )\\s])`,'gm'))].map(m=>m[1]));
 cache.set(name,{headings,txt});return cache.get(name);
}
for(const s of sections) {
 const needs=[...s[2].matchAll(/\*Needs:\*([^]*?)(?:\n\n|$)/g)];
 if(needs.length!==1)throw Error(`${s[1]} has ${needs.length} Needs paragraphs`);
 const own=[];
 for(const part of needs[0][1].split(';')) {
  const t=part.trim();
  if(t.startsWith('§')) {for(const id of expand(t)){if(!ids.has(id))missing.push(`${s[1]} -> ${id}`);own.push(id);}}
  else {
   const m=t.match(/^(?:TauCetiRoadmap\.)?([A-Za-z][A-Za-z0-9.]*)\s+(§[^]*)/);
   if(m)for(const id of expand(m[2]))if(!supplier(m[1]).headings.has(id))missing.push(`${s[1]} -> ${m[1]} ${id}`);
   else if(!m&&!/^(Mathlib|Tau Ceti)\b/.test(t))missing.push(`Unparsed Needs ${s[1]}: ${t}`);
  }
 }
 edges.set(s[1],own);
}
const active=new Set(),done=new Set();
function visit(id){if(active.has(id))throw Error(`Cycle at ${id}`);if(done.has(id))return;active.add(id);for(const d of edges.get(id)||[])visit(d);active.delete(id);done.add(id);}
for(const id of ids)visit(id);
const source=fs.readFileSync('/private/tmp/tauceti-egno-survey-20261215/boyarchenko-finite-fields-original.tex','utf8');
const texts=[readme,...['EtaleDualityAndPerverseSheaves','RepresentationTheory.CharacterTheory'].map(n=>supplier(n).txt)];
const labels=new Set(texts.flatMap(t=>[...t.matchAll(/`((?:[a-z]+:)[a-zA-Z0-9:.-]+)`/g)].map(m=>m[1])).filter(l=>/^(?:d|r|p|l|c|t|ss|ex):/.test(l)));
for(const label of labels)if(!source.includes(`\\label{${label}}`))missing.push(`Missing original source label ${label}`);
console.log(JSON.stringify({sections:sections.length,internalEdges:[...edges.values()].reduce((a,x)=>a+x.length,0),internalCycles:0,supplierRoadmaps:cache.size,sourceLabels:labels.size,missingReferences:missing,leanCompilation:'not run',scope:'Targeted main-charter section and source-label audit; not the upstream global dependency parser or proof verification'},null,2));
if(missing.length)process.exitCode=1;
