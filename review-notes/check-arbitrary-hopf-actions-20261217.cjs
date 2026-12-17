const fs=require('fs'),crypto=require('crypto');
const base='/private/tmp/tauceti-egno-roadmaps-20261215/TauCetiRoadmap/TensorGroupActionsAndEquivariantization';
const root=process.argv[2]||'/private/tmp/tauceti-arbitrary-hopf-actions-20261217/TauCetiRoadmap/TensorGroupActionsAndEquivariantization';
const old=fs.readFileSync(base+'/README.md','utf8'),now=fs.readFileSync(root+'/README.md','utf8'),lean=fs.readFileSync(root+'/Suggested.lean','utf8');
const assert=(b,m)=>{if(!b)throw Error(m);};
const ids=s=>[...s.matchAll(/^### (\d+\.\d+[a-z]?) /gm)].map(x=>x[1]);
assert(JSON.stringify(ids(old))===JSON.stringify(ids(now)),'all old section identities preserved');
assert(now.includes('For finite G and finite-dimensional H'),'dimension hypotheses');
assert(now.includes('left antipode product m(S⊗id)Δ is\n`φ_(g^-1)(S_H(h_1)h_2)#e`'),'left antipode orientation');
assert(now.includes('right product m(id⊗S)Δ is\n`h_1 S_H(h_2)#e`'),'right antipode orientation');
assert(fs.readFileSync('/private/tmp/smith-current-20261217.md','utf8').includes('For a discrete group Γ'),'general discrete supplier');
assert((lean.match(/^theorem /gm)||[]).length===3,'three meaningful native goals');
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b];}return a;};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zero=q(0),one=q(1);
const pow2=m=>m>=0?q(2n**BigInt(m)):q(1,2n**BigInt(-m));
const matMul=(a,b)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>add(mul(a[i][0],b[0][j]),mul(a[i][1],b[1][j]))));
const same=(a,b,msg)=>assert(a.every((r,i)=>r.every((v,j)=>eq(v,b[i][j]))),msg);
const rho=m=>[[pow2(m),zero],[zero,one]],N=[[zero,one],[zero,zero]];
const pi=(a,b)=>[[a,b],[zero,a]];
let covariance=0,products=0,antipodes=0;
for(let m=-2;m<=2;m++) {
 same(matMul(rho(m),N),matMul(pi(zero,pow2(m)),rho(m)),'correct covariance');covariance++;
 if(m!==0)assert(!eq(matMul(rho(m),N)[0][1],matMul(pi(zero,pow2(-m)),rho(m))[0][1]),'inverse covariance counterexample');
 for(let l=-2;l<=2;l++) {
  same(matMul(rho(m),rho(l)),rho(m+l),'group action law');
  for(const h of [[1,0],[0,1],[2,3]])for(const a of [[1,0],[0,1],[-1,2]]) {
   const [h0,h1]=h.map(x=>q(x)),[a0,a1]=a.map(x=>q(x));
   const actual=matMul(matMul(pi(h0,h1),rho(m)),matMul(pi(a0,a1),rho(l)));
   const expected=matMul(pi(mul(h0,a0),add(mul(h0,mul(pow2(m),a1)),mul(h1,a0))),rho(m+l));
   same(actual,expected,'pure smash multiplication');products++;
  }
 }
}
// C2 acts on C3 by inversion. In the group algebra every basis element
// is grouplike, so both antipode tests reduce to these exact group words.
const mod=(a,n)=>(a%n+n)%n;
const product=([a,g],[b,l])=>[mod(a+(g?-b:b),3),mod(g+l,2)];
const S=([a,g])=>[mod(g?a:-a,3),g];
for(let a=0;a<3;a++)for(let g=0;g<2;g++) {
 assert(JSON.stringify(product(S([a,g]),[a,g]))==='[0,0]','left antipode');
 assert(JSON.stringify(product([a,g],S([a,g])))==='[0,0]','right antipode');antipodes+=2;
}
const report={preservedSectionIds:ids(now),newSectionIds:0,addedDirectSupplier:'SheafTheoreticSmithTheory 7.3',
 nativeDefinitions:2,admittedTheorems:3,exactControls:{field:'Q',group:'Z',module:'Q², polynomial x acts by N',covarianceCases:covariance,pureProductCases:products,antipodeGroupWords:antipodes,inverseCovarianceCounterexamples:4},
 sources:{EGNO:'5.5.10 locator and unrestricted-group summary from retained ledger; not newly reread primary book',main:'65685a00fc5107bc6ae496493620b968af23d6b8',smith:'7.3 general discrete equivariant objects',mathlib:'Representation and AlgHom, pinned API'},
 limits:['No local Lean or proofs','Finite exact controls do not prove arbitrary-group tensor equivalence','No finite-category result for arbitrary G']};
fs.writeFileSync('/private/tmp/arbitrary-hopf-actions-audit-20261217.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
