const one=[1n,0n,0n,0n],z=[0n,1n,0n,0n];
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const neg=a=>a.map(x=>-x);
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const c=Array(7).fill(0n);for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[i+j]+=a[i]*b[j];for(let k=6;k>=4;k--){const t=c[k];c[k]=0n;c[k-1]+=t;c[k-2]-=t;c[k-3]+=t;c[k-4]-=t;}return c.slice(0,4);}
function pow(a,n){let out=one;for(let i=0;i<n;i++)out=mul(out,a);return out;}
function eq(a,b){return a.every((x,i)=>x===b[i]);}
const zero=[0n,0n,0n,0n],phi=add(one,sub(pow(z,2),pow(z,3)));
const dzN=mul(add(one,z),sub(one,pow(z,3))),dzD=sub(one,pow(z,4));
const dwN=mul(z,mul(add(one,pow(z,3)),add(one,pow(z,2)))),dwD=mul(sub(one,pow(z,4)),sub(one,pow(z,3)));
if(!eq(pow(z,5),neg(one)))throw Error('primitive-10 relation');
if(!eq(dzN,mul(phi,dzD)))throw Error('adjoint dimension');
if(!eq(dwN,mul(sub(one,phi),dwD)))throw Error('other dimension');
if(!eq(sub(sub(mul(phi,phi),phi),one),zero))throw Error('golden polynomial');
const gdim=add(add(one,one),add(mul(phi,phi),pow(sub(one,phi),2)));
if(!eq(gdim,[5n,0n,0n,0n]))throw Error('quantum global dimension');
const fibGdim=pow(add(one,mul(phi,phi)),2);
if(!eq(fibGdim,add([5n,0n,0n,0n],phi.map(x=>5n*x))))throw Error('Fibonacci-square dimension');
const dims=[[1,3],[2,3],[3,7],[6,6],[8,3],[9,2]];
if(dims.reduce((s,[d,n])=>s+n*d*d,0)!==648)throw Error('G25 count');
const labels=[[0,0],[1,0],[0,1],[2,0]], shifts=[[2,-1],[-1,1],[1,0],[-2,1],[1,-1],[-1,0]];
const vProducts=labels.map(([a,b])=>{const targets=shifts.map(([u,v])=>[a+u,b+v]).filter(([u,v])=>u>=0&&v>=0&&2*u+3*v<=4);if(a>0&&2*a+3*b<4)targets.push([a,b]);return targets.map(t=>labels.findIndex(x=>x[0]===t[0]&&x[1]===t[1])).sort();});
const expected=[[1],[0,1,2,3],[1,3],[1,2]];
if(JSON.stringify(vProducts)!==JSON.stringify(expected))throw Error('k=-2 fusion column');
console.log(JSON.stringify({ring:'Z[z]/(z^4-z^3+z^2-z+1)',quantum_simple_dimensions:['1','-1','1-phi','phi'],quantum_global_dimension:5,Fibonacci_square_global_dimension:'5+5phi, phi>0',k_minus_two_V_products:vProducts,G25_generic_simple_count:24,G25_dimension:648,scope:'finite exact algebra/coordinate controls, not Lean proofs of category existence or equivalence'}));

