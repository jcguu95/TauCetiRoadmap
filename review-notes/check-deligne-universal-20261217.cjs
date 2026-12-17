const fs=require('fs'),cp=require('child_process'),crypto=require('crypto');
const root=process.argv[2]||'/private/tmp/tauceti-deligne-universal-native-20261217';
const base='30018ba5cdc56415590f4f8aa4c865e1a3851d5b',p='TauCetiRoadmap/DeligneInterpolationCategories/';
const now=fs.readFileSync(root+'/'+p+'README.md','utf8'),old=cp.execFileSync('git',['show',base+':'+p+'README.md'],{cwd:root,encoding:'utf8'});
const ids=s=>[...s.matchAll(/^### (\d+\.\d+) /gm)].map(m=>m[1]);
if(JSON.stringify(ids(now))!==JSON.stringify(ids(old)))throw Error('Changed section ids');
const source=fs.readFileSync('/private/tmp/comes-ostrik-blocks-20261217.tex','utf8'),bib=fs.readFileSync('/private/tmp/comes-ostrik-blocks-20261217.bbl','utf8');
const live=source.replace(/(?<!\\)%.*$/gm,'');
if(!live.includes('Next, we use the universal property')||!live.includes('\\cite[8.3]{Del07}')||!live.includes('\\begin{definition} Let $\\uRes'))throw Error('Missing live universal-property locator');
if(!source.includes('%\\noindent{\\bf Universal property')||live.includes('Informally speaking, this means the morphism'))throw Error('Commented draft not separated');
if(!bib.includes('Algebraic groups and homogeneous spaces')||!bib.includes('pages 209--273')||!bib.includes('2007'))throw Error('Bibliographic mismatch');
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const kron=(A,B)=>A.flatMap(r=>B.map(s=>r.flatMap(x=>s.map(y=>x*y))));
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B),I=[[1,0],[0,1]];
function audit(name,mu,delta,eta,epsilon,special){
  const b=mul(epsilon,mu),c=mul(delta,eta);
  const left=mul(kron(I,b),kron(c,I)),right=mul(kron(b,I),kron(I,c));
  const f1=mul(kron(I,mu),kron(delta,I)),f2=mul(kron(mu,I),kron(I,delta));
  const handle=mul(mu,delta),trace=I[0].map((_,a)=>mu.reduce((s,r,i)=>s+r[2*a+i],0));
  if(!eq(f1,mul(delta,mu))||!eq(f2,mul(delta,mu))||!eq(left,I)||!eq(right,I))throw Error(name+' Frobenius/triangles');
  if(eq(handle,I)!==special)throw Error(name+' special flag');
  const canonical=mul([trace],mu),det=canonical[0][0]*canonical[0][3]-canonical[0][1]*canonical[0][2];
  return{name,Frobenius:true,triangles:true,special,handle,chosenCounit:epsilon[0],canonicalTrace:trace,canonicalPairingDeterminant:det,loop:mul(b,c)[0][0]};
}
const split=audit('split k×k',[[1,0,0,0],[0,0,0,1]],[[1,0],[0,0],[0,0],[0,1]],[[1],[1]],[[1,1]],true);
const dual=audit('dual numbers',[[1,0,0,0],[0,1,1,0]],[[0,0],[1,0],[1,0],[0,1]],[[1],[0]],[[0,1]],false);
if(split.loop!==2||dual.canonicalPairingDeterminant!==0||!eq(dual.handle,[[0,0],[2,0]]))throw Error('Wrong controls');
const lean=fs.readFileSync(root+'/'+p+'Suggested.lean','utf8');
if(!lean.includes('include sf')||!lean.includes('[sf : SpecialFrobeniusObj A]'))throw Error('Dropped section-variable hypotheses');
const classes=[...lean.matchAll(/^class (\S+)/gm)].map(m=>m[1]),defs=[...lean.matchAll(/^def (\S+)/gm)].map(m=>m[1]),theorems=[...lean.matchAll(/^theorem (\S+)/gm)].map(m=>m[1]);
if(classes.length!==1||defs.length!==2||theorems.length!==5||(lean.match(/^\s+sorry$/gm)||[]).length!==5)throw Error('Prototype counts');
if(fs.existsSync(root+'/.lake'))throw Error('Unexpected local cache');
const report={base,sectionIdsPreserved:ids(now),newNumberedSections:0,
  source:{arxiv:'0910.5695v2',sha256:crypto.createHash('sha256').update(source).digest('hex'),originalTexBytes:Buffer.byteLength(source),liveLocator:'Deligne 8.3 immediately before Definition 6.7',commentedDraftExcluded:true,bibliography:'Deligne 2007, Algebraic groups and homogeneous spaces, pp.209–273',delignePrimaryTexRead:false},
  nativeApi:{Mathlib:'9a422c5b432b4aff2bbb4f8c6a3dd49f0c778e52',types:['MonObj','ComonObj','IsCommMonObj','IsMonHom','IsComonHom'],explicitSectionHypothesis:'include sf'},
  classes,definitions:defs,admittedTheorems:theorems,completedProofs:0,controls:{split,dualNumbers:dual},leanCompiled:false,
  scope:'Static heading/source/native-form audit and tiny exact linear maps, not full universal-property proof, primary-source verification or Lean elaboration.'};
fs.writeFileSync('/private/tmp/deligne-universal-native-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({sectionIdsPreserved:ids(now).length,classes,definitions:defs,admittedTheorems:theorems,split,dualNumbers:dual,primaryTexRead:false,leanCompiled:false},null,2));
