const assert=require('assert');
const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const I=[1,0,0,1],X=[0,1,1,0],Z=[1,0,0,-1],els=[[0,0],[1,0],[0,1],[1,1]],basis=([a,b])=>mul(a?X:I,b?Z:I),sign=(g,h)=>g[1]*h[0]%2?-1:1;
let products=0,cocycles=0;for(const g of els)for(const h of els){const gh=[(g[0]+h[0])%2,(g[1]+h[1])%2];assert.deepEqual(mul(basis(g),basis(h)),basis(gh).map(x=>sign(g,h)*x));products++;for(const t of els){const ht=[(h[0]+t[0])%2,(h[1]+t[1])%2];assert.equal(sign(g,h)*sign(gh,t),sign(g,ht)*sign(h,t));cocycles++;}}
const noncommuting=JSON.stringify(mul(X,Z))!==JSON.stringify(mul(Z,X));assert(noncommuting);
const columns=els.map(basis),m=Array.from({length:4},(_,i)=>columns.map(c=>c[i]));let det=1;for(let i=0;i<4;i++){let j=i;while(j<4&&m[j][i]===0)j++;assert(j<4);if(j!==i){[m[i],m[j]]=[m[j],m[i]];det=-det;}const p=m[i][i];det*=p;for(let j=i+1;j<4;j++){const q=m[j][i]/p;for(let k=i;k<4;k++)m[j][k]-=q*m[i][k];}}assert.equal(Math.abs(det),4);
const cosets=[0,1,2],action=cosets.map(x=>(x+1)%3);assert.deepEqual(action,[1,2,0]);
console.log(JSON.stringify({twistedC2square:{basisProducts:products,cocycleTriples:cocycles,basisDeterminant:det,noncommutative:noncommuting,matrixSize:2,untwisted:'commutative k^4'},cosetComponentCheck:{group:'C3',subgroup:'trivial',actualComponents:3,abstractEquivalenceClassesOfNeutralComponents:1,actualGeneratorPermutation:action},limits:'Tiny exact sanity checks, not a general Lean proof'},null,2));
