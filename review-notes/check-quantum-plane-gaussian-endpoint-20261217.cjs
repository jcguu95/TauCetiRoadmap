const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const shift=(a,k)=>Array(k).fill(0).concat(a);
const G=Array.from({length:7},()=>[]);G[0][0]=[1];
for(let n=0;n<6;n++){G[n+1][0]=[1];for(let j=0;j<=n+1;j++)G[n+1][j+1]=add(G[n][j]||[0],shift(G[n][j+1]||[0],j+1));}
const modPhi3=a=>{const r=a.slice();while(r.length>2){const k=r.length-1,c=r[k];r[k-1]-=c;r[k-2]-=c;r.pop();}return r;};
const checks=[{n:3,j:0,expected:[1,0]},{n:4,j:1,expected:[1,0]},{n:5,j:2,expected:[1,0]},{n:6,j:3,expected:[2,0]}];
for(const x of checks){x.polynomial=G[x.n][x.j];x.remainder=modPhi3(x.polynomial);while(x.remainder.length<2)x.remainder.push(0);x.pass=x.expected.every((a,i)=>a===x.remainder[i]);}
console.log(JSON.stringify({source:'0906.0239v3, eq: gm equality',coefficientRing:'Z[Q]',modulus:'Q^2+Q+1',checks,
 correction:'Use 0<=k<r, not k<=r, in G(r+k,k)(q)=1. The PBW cocycle proof needs only k<r.',
 limit:'Four exact polynomial controls at r=3; not proof of the general root specialization or the cocycle theorem.'},null,2));
if(checks.some(x=>!x.pass))process.exitCode=1;
