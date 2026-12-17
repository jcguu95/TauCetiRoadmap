// Static/source audit and tiny exact controls. No Lean, floating-point sine or classification search.
const fs = require('fs'), cp = require('child_process'), crypto = require('crypto');
const root = process.argv[2] || '/private/tmp/tauceti-su2-ciz-20261217';
const original = process.argv[3] || '/private/tmp/ciz-original-20261217.tex';
const dir = root + '/TauCetiRoadmap/SU2ModularInvariantClassification/';
const source = fs.readFileSync(original, 'utf8'), readme = fs.readFileSync(dir+'README.md','utf8');
for (const label of ['2.1','2.2','2.3','2.4','2.5','2.6','3.1','3.2','3.3','3.4'])
  if (!source.includes('\\eqno('+label+')')) throw Error('Missing source equation '+label);
for (const text of ['J^aa','M_{11}=1','n=12','n=18','n=30'])
  if (!source.includes(text)) throw Error('Missing source anchor '+text);
const sections = [...readme.matchAll(/^### (\d+\.\d+) (.*)$/gm)].map(m=>({id:m[1],title:m[2]}));
const expected = ['0.1','0.2','0.3','1.1','1.2','1.3','1.4','2.1','2.2','2.3','3.1','3.2','3.3','3.4','4.1'];
if (JSON.stringify(sections.map(s=>s.id)) !== JSON.stringify(expected)) throw Error('Wrong section set');
const edges = {'0.1':[],'0.2':['0.1'],'0.3':['0.1','0.2'],
  '1.1':['0.1','0.2'],'1.2':['0.1','0.2','1.1'],'1.3':['0.1','0.2','1.1'],
  '1.4':['0.3','1.1','1.2','1.3'],'2.1':['0.2','1.1','1.2'],
  '2.2':['1.1','1.2'],'2.3':['1.2','1.3'],
  '3.1':['1.2','1.3','1.4','2.1','2.2','2.3'],
  '3.2':['1.1','1.2','1.3','1.4','2.3'],'3.3':['1.1','1.2','1.3','1.4','2.3'],
  '3.4':['0.3','1.4','3.1','3.2','3.3'],'4.1':['0.2','1.1','3.4']};
const done=new Set(),active=new Set();
function visit(k){if(active.has(k))throw Error('Cycle '+k);if(done.has(k))return;active.add(k);edges[k].forEach(visit);active.delete(k);done.add(k);}
expected.forEach(visit);
for (const {id} of sections) {
  const start=readme.indexOf('### '+id+' '), next=readme.indexOf('\n##',start+4);
  const body=readme.slice(start,next===-1?undefined:next);
  if (!body.includes('*Needs:*')) throw Error('Missing Needs '+id);
}
const base='e3eb9d9fdbb28ab657283d6e71a685a2db4fb4d1';
const suppliers={QuantumGroupsAtRootsOfUnity:['2.2','2.3','9.1','9.2','10.1'],
  BraidedFusionAndModularData:['1.1','1.2','2.1','3.1','3.2']};
for(const [name,ids]of Object.entries(suppliers)){
  const text=cp.execFileSync('git',['show',base+':TauCetiRoadmap/'+name+'/README.md'],{cwd:root,encoding:'utf8'});
  for(const id of ids)if(!text.includes('### '+id+' '))throw Error('Unresolved main supplier '+name+id);
}
const fullCentreHead='35749890cbbe387c7fe7467b470917b491bda5f5';
const fullCentre=cp.execFileSync('git',['show',fullCentreHead+':TauCetiRoadmap/FullCentresAndModularInvariants/README.md'],{cwd:root,encoding:'utf8'});
if(!fullCentre.includes('### 2.2 '))throw Error('Missing proposed full-centre supplier');
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const mod=(a,m)=>(a%m+m)%m;
const matrix=(n,f)=>Array.from({length:n-1},(_,a)=>Array.from({length:n-1},(_,b)=>f(a+1,b+1)));
const block=(bs,a,b)=>bs.filter(B=>B.includes(a)&&B.includes(b)).length;
const A=n=>matrix(n,(a,b)=>+(a===b));
const D=n=>matrix(n,(a,b)=>n%4===0?+(b===(a%2?a:n-a)):a%2?+(b===a)+ +(b===n-a):0);
const E6=()=>matrix(12,(a,b)=>block([[1,7],[4,8],[5,11]],a,b));
const E7=()=>matrix(18,(a,b)=>block([[1,17],[5,13],[7,11],[9]],a,b)+ +((a===9&&[3,15].includes(b))||(b===9&&[3,15].includes(a))));
const E8=()=>matrix(30,(a,b)=>block([[1,11,19,29],[7,13,17,23]],a,b));
// Exact monic polynomial division constructs Phi_m from x^m-1.
const phis=new Map();
function trim(p){while(p.length>1&&p.at(-1)===0)p.pop();return p;}
function divide(p,q){p=p.slice();const out=Array(Math.max(1,p.length-q.length+1)).fill(0);while(p.length>=q.length&&p.some(x=>x!==0)){const d=p.length-q.length,c=p.at(-1)/q.at(-1);if(!Number.isInteger(c))throw Error('Nonintegral polynomial quotient');out[d]=c;for(let j=0;j<q.length;j++)p[d+j]-=c*q[j];trim(p);}if(p.some(x=>x!==0))throw Error('Nonzero polynomial remainder');return trim(out);}
function phi(m){if(phis.has(m))return phis.get(m);let p=Array(m+1).fill(0);p[0]=-1;p[m]=1;for(let d=1;d<m;d++)if(m%d===0)p=divide(p,phi(d));phis.set(m,p);return p;}
function reducedPowers(m){const p=phi(m),deg=p.length-1,ps=[Array(deg).fill(0)];ps[0][0]=1;for(let k=1;k<m;k++){let v=[0,...ps[k-1]],top=v[deg];for(let j=0;j<deg;j++)v[j]-=top*p[j];v.pop();ps.push(v);}return ps;}
function verify(n,name,M){
  if(M[0][0]!==1)throw Error(name+' vacuum');
  let support=0,total=0;
  const ps=reducedPowers(2*n),deg=ps[0].length;
  for(let a=1;a<n;a++)for(let b=1;b<n;b++){
    const t=M[a-1][b-1];total+=t;if(t){support++;if(mod(a*a-b*b,4*n)!==0)throw Error(name+' T support');}
    const v=Array(deg).fill(0);
    for(let c=1;c<n;c++)for(let j=0;j<deg;j++)v[j]+=M[a-1][c-1]*(ps[mod(c*b,2*n)][j]-ps[mod(-c*b,2*n)][j])-M[c-1][b-1]*(ps[mod(a*c,2*n)][j]-ps[mod(-a*c,2*n)][j]);
    if(v.some(x=>x!==0))throw Error(name+' S commutator '+a+','+b);
  }
  return{name,support,total,diagonal:M.flatMap((r,i)=>Array(r[i]).fill(i+1)),vacuum:1,TSupport:true,sineCommutator:'zero modulo Phi_'+(2*n)};
}
const heights=[3,4,6,8,12,18,30], controls=[];
for(const n of heights){const cs=[['A',A(n)]];if(n%2===0)cs.push(['D',D(n)]);if(n===12)cs.push(['E6',E6()]);if(n===18)cs.push(['E7',E7()]);if(n===30)cs.push(['E8',E8()]);
  const admissible=[];for(let a=1;a<n;a++)if(mod(a*a-1,4*n)===0&&Array.from({length:2*n},(_,l)=>l).filter(l=>gcd(l,2*n)===1).every(l=>(mod(l*a,2*n)<n)===(l<n)))admissible.push(a);
  const predicted=Array.from({length:n-1},(_,i)=>i+1).filter(a=>a===1||(n%4===2&&a===n-1)||(n===12&&a===7)||(n===30&&[11,19].includes(a)));
  if(JSON.stringify(admissible)!==JSON.stringify(predicted))throw Error('Vacuum admissibility '+n);
  controls.push({n,candidates:cs.map(([name,M])=>verify(n,name,M)),distinctMatrices:new Set(cs.map(([_,M])=>JSON.stringify(M))).size,admissible});
}
if(JSON.stringify(A(4))!==JSON.stringify(D(4)))throw Error('D3/A3 coincidence');
const badD=matrix(8,(a,b)=>+(b===(a%2?8-a:a)));
if(badD[0][0]!==0||D(8)[0][0]!==1||D(8)[1][5]!==1||D(8)[5][1]!==1)throw Error('Vacuum permutation control');
const e7=E7(),x=Array(17).fill(0);x[2]=1;x[8]=-1;
const quadratic=x.reduce((sum,v,a)=>sum+v*e7[a].reduce((s,t,b)=>s+t*x[b],0),0);
if(quadratic!==-1)throw Error('E7 quadratic control');
const lean=fs.readFileSync(dir+'Suggested.lean','utf8'),defs=[...lean.matchAll(/^(?:noncomputable )?def (\S+)/gm)].map(m=>m[1]),theorems=[...lean.matchAll(/^theorem (\S+)/gm)].map(m=>m[1]);
if(theorems.length!==4||(lean.match(/\bsorry\b/g)||[]).length!==4)throw Error('Wrong admitted-goal count');
if(fs.existsSync(root+'/.lake'))throw Error('Unexpected local .lake');
const report={base,sections,internalEdges:Object.values(edges).reduce((n,a)=>n+a.length,0),newInternalCycles:0,
  suppliers,declaredUnmergedSupplier:{pr:6689,head:fullCentreHead,target:'FullCentresAndModularInvariants 2.2'},
  source:{arxiv:'math/9902064v2',bytes:Buffer.byteLength(source),sha256:crypto.createHash('sha256').update(source).digest('hex'),equationsChecked:10},
  controls,sourceCorrection:{printedPermutationDVacuum:0,correctedPermutationDVacuum:1},e7QuadraticControl:quadratic,
  definitions:defs,admittedTheorems:theorems,completedProofs:0,leanCompiled:false,
  scope:'Static source/section/new-DAG/supplier checks and tiny exact coefficient, cyclotomic-commutator and residue controls; not a proof of the uniform classification, full upstream DAG or Lean elaboration.'};
fs.writeFileSync('/private/tmp/su2-ciz-audit-20261217.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({sections:sections.length,internalEdges:report.internalEdges,cycles:0,heights,matricesChecked:controls.reduce((s,c)=>s+c.candidates.length,0),sourceSha256:report.source.sha256,definitions:defs.length,admittedTheorems:4,e7QuadraticControl:quadratic,leanCompiled:false},null,2));
