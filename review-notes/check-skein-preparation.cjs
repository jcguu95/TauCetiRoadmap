// Small source/coordinate controls only. No Lean, Python, confluence or proof check.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const sourceDir = process.argv[2];
assert(sourceDir, 'Pass the directory containing the original TeX text files.');
const main = '1d377aae8fb285661f6d6d6e51c14f77ce437937';
const deligne = '30018ba5cdc56415590f4f8aa4c865e1a3851d5b';
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const textFiles = ['Deformation_main.tex','deformations.bib','drawings.tex','macros.tex','packages.tex'];
const sourcePins = textFiles.map(file => {
  const data = fs.readFileSync(path.join(sourceDir,file));
  return {file,sha256:sha(data),bytes:data.length};
});
const source = fs.readFileSync(path.join(sourceDir,'Deformation_main.tex'),'utf8');
const labels = ['lem:projectiveNakayama','def:rescaling','lem:rescaling','thm:G2recognition',
  'lem:bigoncheck','prop:StVersions','lem:reducedpartitionbasis','thm:StMain',
  'eq:IequalsH','eq:crossing','cor:StMain'];
const sourceLocators = labels.map(label => {
  const line = source.split('\n').findIndex(s => s.includes('\\label{'+label+'}'))+1;
  assert(line>0,label); return {label,line};
});
const suppliers = [
  {head:main,path:'TauCetiRoadmap/SpidersAndWebs/README.md',ids:['0.1','0.2','0.3','7.1','7.2','7.3'],merged_at_pin:true},
  {head:deligne,path:'TauCetiRoadmap/DeligneInterpolationCategories/README.md',ids:['0.1','1.1','2.1'],merged_at_pin:false}
].map(s => {
  assert(!s.path.includes('FiniteComoduleLinearDual'));
  const content=cp.execFileSync('git',['show',s.head+':'+s.path],{encoding:'utf8',maxBuffer:2e6});
  const headings=s.ids.map(id=>{
    const heading=content.split('\n').find(l=>l.startsWith('### '+id+' '));
    assert(heading,id); return {id,heading};
  });
  return {...s,sha256:sha(content),headings};
});
// Laurent-polynomial identity, using integer coefficients rather than sampled q values.
const mul=(a,b)=>{
  const c={}; for(const [i,x] of Object.entries(a))for(const [j,y] of Object.entries(b)){
    const k=Number(i)+Number(j);c[k]=(c[k]||0)+x*y;
  }return Object.fromEntries(Object.entries(c).filter(([,v])=>v));
};
const x={1:1,'-1':1}; let power={0:1}; const polynomial={};
const coefficients=[3,6,-4,-5,1,1];
for(let n=0;n<coefficients.length;n++){
  for(const [i,a] of Object.entries(power))polynomial[i]=(polynomial[i]||0)+coefficients[n]*a;
  power=mul(power,x);
}
const actual=Object.fromEntries(Object.entries(polynomial).filter(([,v])=>v));
const expected={'-5':1,'-4':1,'-1':1,0:1,1:1,4:1,5:1};
assert.deepEqual(actual,expected);
// Scalar controls of parity/additivity; these are not existence checks for diagrams.
const exponent=(m,n,v)=>{assert((m-n-v)%2===0);return (m-n-v)/2;};
const samples=[];
for(let m=0;m<=6;m++)for(let n=0;n<=6;n++)for(let v=0;v<=6;v++)
  if((m+n+v)%2===0)samples.push({m,n,v});
let vertical=0,horizontal=0;
for(const a of samples)for(const b of samples){
  assert(exponent(a.m+b.m,a.n+b.n,a.v+b.v)===exponent(a.m,a.n,a.v)+exponent(b.m,b.n,b.v));horizontal++;
  if(a.n===b.m){
    assert(exponent(a.m,b.n,a.v+b.v)===exponent(a.m,a.n,a.v)+exponent(b.m,b.n,b.v));vertical++;
  }
}
assert.equal(exponent(2,0,0),1);assert.equal(exponent(0,2,0),-1);
assert.equal(exponent(2,1,1),0);assert.equal(exponent(1,2,1),-1);
assert.equal(exponent(1,1,2),-1);
// Singleton-free partition enumeration, n <= 6 (203 total partitions at n=6).
function partitions(n){
  let list=[[]];for(let i=0;i<n;i++){
    const next=[];for(const p of list){
      for(let j=0;j<p.length;j++)next.push(p.map((b,k)=>k===j?[...b,i]:[...b]));
      next.push([...p.map(b=>[...b]),[i]]);
    }list=next;
  }return list;
}
const counts=Array.from({length:7},(_,n)=>{
  const all=partitions(n);return {n,all:all.length,no_singletons:all.filter(p=>p.every(b=>b.length>1)).length};
});
assert.deepEqual(counts.map(c=>c.no_singletons),[1,0,1,1,4,11,41]);
assert.deepEqual(counts.map(c=>c.all),[1,1,2,5,15,52,203]);
// Boundary restriction counterexample: eta=(1,1), epsilon=(1,1), a=2.
const P=[[0.5,-0.5],[-0.5,0.5]];
const projectedEta=P.map(r=>r[0]+r[1]);
const restrictedComposite=2, compositeRestrictions=projectedEta[0]+projectedEta[1];
assert.equal(compositeRestrictions,0);assert.notEqual(restrictedComposite,compositeRestrictions);
// Dual-number first-order normalized coefficient. Represent a+b*h by [a,b].
const inv=([a,b])=>{assert.notEqual(a,0);return [1/a,-b/(a*a)];};
const normalization=inv([-1,3]).map(v=>-v);
assert.deepEqual(normalization,[1,3]);
assert.equal(inv([-1,3])[0],-1); // Omitting the minus sign breaks the reduction marking.
const result={
  recorded_utc:new Date().toISOString(),kind:'source_preparation_and_finite_controls',
  source:{title:'Skein theory and deformations',authors:['Noah Snyder','Benjamin Spencer'],
    arxiv:'2609.19329v1',access:'original TeX source archive; text files only',files:sourcePins,locators:sourceLocators},
  suppliers,
  targets:Array.from({length:12},(_,i)=>'T'+String(i+1).padStart(2,'0')),
  controls:{g2_circle_laurent_identity:{pass:true,coefficients:actual},
    trivalent_rescaling:{pass:true,scalar_samples:samples.length,vertical,horizontal},
    singleton_free_partition_counts:{pass:true,counts},
    boundary_restriction_not_functor:{pass:true,restricted_composite:restrictedComposite,composite_restrictions:compositeRestrictions},
    marked_deligne_normalization:{pass:true,y1:[-1,3],minus_inverse:normalization,missing_sign_reduction:-1},
    quantum_parameter_tangent:{q_plus_one_derivative:0,q_minus_one_derivative:0},
    localized_supplier_obstruction:{ring:'Z',q:1,x:2,first_denominator:1,second_denominator:3,second_is_unit:false}},
  unresolved:['original single-colour G2 confluence and polynomial basis bridge',
    'direct original Kuperberg recognition equations','quantum parameter and braiding adapter',
    'available root-of-unity tilting comparison proof','coherent formal inverse-limit construction',
    'direct Deligne 2007 source access','new 2610.00566v1 original not read'],
  publication:{new_charter:false,new_pr:false,network_refresh:'Automatic approval review timed out before execution, including one retry; no live review/CI claim.'},
  limits:'Finite controls and source locators do not prove recognition, confluence, deformation, Lean elaboration, or EGNO node equivalence. No PDF/images, Lean/Lake/Python or heavy compute.',
  disclosure:'aided by Muse Spark and Codex'
};
fs.writeFileSync(path.join(__dirname,'skein-recognition-deformation-preparation-20261216.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({suppliers:suppliers.length,source_labels:sourceLocators.length,targets:12,controls:'pass',unresolved:result.unresolved.length}));
