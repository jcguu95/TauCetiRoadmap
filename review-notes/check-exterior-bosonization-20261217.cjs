const fs = require('fs');
const crypto = require('crypto');
const root = process.argv[2] || '/private/tmp/tauceti-exterior-bosonization-20261217';
const readme = fs.readFileSync(root + '/TauCetiRoadmap/ExteriorBosonizationTensorCategories/README.md', 'utf8');
const lean = fs.readFileSync(root + '/TauCetiRoadmap/ExteriorBosonizationTensorCategories/Suggested.lean', 'utf8');
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const blocks = [...readme.matchAll(/^### (\d+\.\d+) (.+)\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)];
assert(blocks.length === 16, '16 numbered targets');
const ids = new Set(blocks.map(b => b[1])), edges = [];
const suppliers = ['HopfologicalAlgebra', 'HopfBraidingAndDoubles'];
function expand(s) {
  const result = [];
  for (const m of s.matchAll(/(\d+)\.(\d+)(?:–(?:(\d+)\.)?(\d+))?/g)) {
    const last = m[4] ? +m[4] : +m[2];
    assert(!m[3] || m[3] === m[1], 'within-layer range');
    for (let j = +m[2]; j <= last; j++) result.push(m[1] + '.' + j);
  }
  return result;
}
for (const b of blocks) {
  const need = b[3].match(/\*Needs:\* ([\s\S]*?)(?=\n\n|$)/);
  assert(need, 'Needs for ' + b[1]);
  for (const part of need[1].split(';')) {
    const supplier = suppliers.find(x => part.includes(x));
    if (supplier) {
      const path = supplier === suppliers[0] ? '/private/tmp/hopfological-current-20261217.md' : '/private/tmp/hopf-braiding-current-20261217.md';
      const s = fs.readFileSync(path, 'utf8');
      for (const id of expand(part)) assert(s.includes('### ' + id + ' '), supplier + ' ' + id);
    } else if (!part.includes('Mathlib')) {
      for (const id of expand(part)) { assert(ids.has(id), 'missing ' + id); edges.push([b[1], id]); }
    }
  }
}
const visiting = new Set(), done = new Set();
function visit(id) {
  assert(!visiting.has(id), 'cycle at ' + id);
  if (done.has(id)) return;
  visiting.add(id); edges.filter(e => e[0] === id).forEach(e => visit(e[1]));
  visiting.delete(id); done.add(id);
}
ids.forEach(visit);
const psv = fs.readFileSync('/private/tmp/pseudosymmetric-0801.2055-original-20261217.tex', 'utf8');
for (const label of ['EN','Tija','TAprod','TA','RARTA','invRA','modifgen'])
  assert(new RegExp('\\\\label\\s*\\{'+label+'\\}').test(psv), 'source label '+label);
assert(!/def\s+\S+[^\n]*:\s*Prop\s*:=\s*sorry/.test(lean), 'no empty predicate');
assert((lean.match(/^theorem /gm) || []).length === 4, 'four meaningful admitted goals');

// Small exact tests in F_101, ranks 0/1/2 only. This checks formulas, not
// their all-field proofs or Lean elaboration.
const p = 101, mod = a => (a % p + p) % p;
const bits = x => { let r=0; for(;x;x>>=1)r+=x&1; return r; };
let n, d;
const mulB = (a,b) => {
  const ar=Math.floor(a/(1<<n)), ap=a%(1<<n), br=Math.floor(b/(1<<n)), bp=b%(1<<n);
  if(ap&bp)return null;
  let inv=bits(ap)*br;
  for(let i=0;i<n;i++)if(ap&(1<<i))for(let j=0;j<i;j++)if(bp&(1<<j))inv++;
  return [(ar^br)*(1<<n)+(ap|bp), inv%2 ? -1:1];
};
const key = xs => xs.join(',');
const element = terms => { const a=new Map(); for(const [xs,v] of terms){const k=key(xs);a.set(k,mod((a.get(k)||0)+v));} return new Map([...a].filter(x=>x[1])); };
const add = (...as) => element(as.flatMap(a=>[...a].map(([k,v])=>[k.split(',').map(Number),v])));
const scale = (a,s) => element([...a].map(([k,v])=>[k.split(',').map(Number),v*s]));
const multiply = (a,b) => {
  const terms=[];
  for(const [ka,va] of a)for(const [kb,vb] of b){
    const aa=ka.split(',').map(Number),bb=kb.split(',').map(Number),out=[];let v=va*vb;
    for(let i=0;i<aa.length;i++){const r=mulB(aa[i],bb[i]);if(!r){v=0;break;}out.push(r[0]);v*=r[1];}
    if(v)terms.push([out,v]);
  }
  return element(terms);
};
const one = r => element([[Array(r).fill(0),1]]);
const equal = (a,b,msg) => assert(JSON.stringify([...a].sort())===JSON.stringify([...b].sort()),msg);
const flip = a => element([...a].map(([k,v])=>[k.split(',').map(Number).reverse(),v]));
const transpose = A => A.map((_,i)=>A.map(r=>r[i]));
const plus = (A,B,s=1) => A.map((r,i)=>r.map((a,j)=>mod(a+s*B[i][j])));
function twist(A) {
  let r=one(2);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)
    r=multiply(r,add(one(2),element([[[1<<i,(1<<n)+(1<<j)],A[i][j]]])));
  return r;
}
const signR = () => scale(element([[[0,0],1],[[1<<n,0],1],[[0,1<<n],1],[[1<<n,1<<n],-1]]),51);
const R = A => multiply(signR(),twist(A));
const leg = (a,i,j) => element([...a].map(([k,v])=>{const xy=k.split(',').map(Number),z=[0,0,0];z[i]=xy[0];z[j]=xy[1];return[z,v];}));
const controls=[];
for(n=0;n<=2;n++) {
  d=1<<(n+1);
  const dc=element([[[1<<n,1<<n],1]]);
  const dx=Array.from({length:n},(_,i)=>element([[[0,1<<i],1],[[1<<i,1<<n],1]]));
  equal(multiply(dc,dc),one(2),'coproduct involution rank '+n);
  for(let i=0;i<n;i++) {
    equal(multiply(dx[i],dx[i]),new Map(),'coproduct nilpotence');
    equal(add(multiply(dc,dx[i]),multiply(dx[i],dc)),new Map(),'coproduct parity sign');
    for(let j=0;j<n;j++)equal(add(multiply(dx[i],dx[j]),multiply(dx[j],dx[i])),new Map(),'coproduct odd sign');
    // D = X P converts the book coproduct to the usual super differential.
    equal(multiply(dx[i],dc),
      scale(element([[[(1<<n)+(1<<i),0],1],[[1<<n,(1<<n)+(1<<i)],1]]),-1),
      'super differential conversion');
  }
  const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>1+2*i+3*j));
  const B=A.map((r,i)=>r.map((_,j)=>4-i+2*j));
  const C=A.map((r,i)=>r.map((_,j)=>2+3*i-j));
  const Z=A.map(r=>r.map(()=>0));
  equal(twist(Z),one(2),'T0');
  equal(multiply(twist(A),twist(B)),twist(plus(A,B)),'additive twists rank '+n);
  equal(multiply(flip(R(A)),R(B)),twist(plus(B,transpose(A),-1)),'transpose product rank '+n);
  equal(multiply(multiply(leg(R(A),0,1),leg(R(B),0,2)),leg(R(C),1,2)),
    multiply(multiply(leg(R(C),1,2),leg(R(B),0,2)),leg(R(A),0,1)), 'mixed identity rank '+n);
  const RAinv=flip(R(transpose(A)));
  equal(multiply(R(A),RAinv),one(2),'inverse rank '+n);
  const L=B;
  equal(multiply(multiply(flip(twist(L)),R(A)),twist(L.map(r=>r.map(x=>mod(-x))))),
    R(plus(plus(A,L,-1),transpose(L),-1)), 'twist transport rank '+n);
  if(n===2) {
    assert((twist(A).get('3,3')||0)===mod(-(A[0][0]*A[1][1]-A[0][1]*A[1][0])), 'negative determinant');
    const U=[[0,1],[0,0]],F=twist(plus(U,transpose(U),-1));
    const oc=element([[[0,1<<n],1]]);
    assert(JSON.stringify([...multiply(F,oc)].sort())!==JSON.stringify([...multiply(oc,F)].sort()),'noncentral monodromy witness');
  }
  controls.push({rank:n,dimension:d,passed:['coproduct relations','super differential conversion','zero','additive twists','transpose product','mixed R identity','inverse','twist transport',...(n===2?['negative determinant','noncentral witness']:[])]});
}
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const report={targets:ids.size,internalEdges:edges.length,cycles:0,suppliersVerified:suppliers,sourceLabelsVerified:7,
  nativeDefinitions:(lean.match(/^(?:noncomputable )?(?:abbrev|def|structure) /gm)||[]).length,
  admittedTheorems:4,exactControls:{field:'F_101',ranks:controls},
  sourceHashes:{PSV:hash('/private/tmp/pseudosymmetric-0801.2055-original-20261217.tex'),CC:hash('/private/tmp/carnovale-cuadra-0403444-original-20261217.tex')},
  limits:['No Lean elaboration or proofs performed locally','Finite-field controls do not prove all-rank/all-field theorems','1999 original classification and EGNO primary example not reread','Zulip live search requires authentication; no absence claim']};
fs.writeFileSync('/private/tmp/exterior-bosonization-audit-20261217.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
