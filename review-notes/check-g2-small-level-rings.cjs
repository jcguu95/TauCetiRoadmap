const assert=require('assert');
const steps=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]];
function weights(k){const out=[];for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)if(k%3===0?3*(a+2*b)<=k:2*a+3*b<=k+6)out.push([a,b]);return out;}
function adjacency(k,labels){return labels.map(([a,b])=>{const u=a+b,v=b,out=Array(labels.length).fill(0);for(const [r,s]of steps){const x=u+r,y=v+s;if(x<y||y<0)continue;const j=labels.findIndex(([aa,bb])=>aa===x-y&&bb===y);if(j>=0)out[j]++;}const level=2*u+v;if(a>0&&(k%3===0||level<k+6))out[labels.findIndex(([aa,bb])=>aa===a&&bb===b)]++;return out;});}
function sl2Even(ell,j,labels){return labels.map(i=>labels.map(c=>Number(c>=Math.abs(i-j)&&c<=Math.min(i+j,2*ell-4-i-j)&&(c-i-j)%2===0)));}
const controls=[
{k:-1,labels:[[0,0],[1,0],[2,0],[0,1],[1,1]],ell:11,V:6,sl2:[0,6,4,2,8]},
{k:3,labels:[[0,0],[1,0]],ell:5,V:2,sl2:[0,2]},
{k:6,labels:[[0,0],[1,0],[2,0],[0,1]],ell:9,V:4,sl2:[0,4,2,6]}];
for(const c of controls){assert.deepEqual(new Set(weights(c.k).map(JSON.stringify)),new Set(c.labels.map(JSON.stringify)));c.matrix=adjacency(c.k,c.labels);assert.deepEqual(c.matrix,sl2Even(c.ell,c.V,c.sl2));}
const labels=[[0,0],[1,0],[0,1],[2,0]];
const m=adjacency(-2,labels);
assert.deepEqual(m,[[0,1,0,0],[1,1,1,1],[0,1,0,1],[0,1,1,0]]);
function det(a){const n=a.length;let total=0;function go(p,left){if(!left.length){let inversions=0,prod=1;for(let i=0;i<n;i++){prod*=a[i][p[i]];for(let j=i+1;j<n;j++)inversions+=Number(p[i]>p[j]);}total+=(inversions%2?-1:1)*prod;return;}for(let i=0;i<left.length;i++)go([...p,left[i]],left.filter((_,j)=>i!==j));}go([],Array.from({length:n},(_,i)=>i));return total;}
function cyclicDet(matrix){const n=matrix.length,rows=[];let v=Array(n).fill(0);v[0]=1;for(let i=0;i<n;i++){rows.push(v);v=Array.from({length:n},(_,j)=>v.reduce((s,x,r)=>s+x*matrix[r][j],0));}return det(rows);}
for(const c of controls){c.cyclicBasisDeterminant=cyclicDet(c.matrix);assert.notEqual(c.cyclicBasisDeterminant,0);}
const fourObjectCyclicDet=cyclicDet(m);assert.equal(fourObjectCyclicDet,0);
console.log(JSON.stringify({controls,fourObjectVMatrix:m,fourObjectCyclicDet,
scope:'finite integer comparison of the published short-fundamental truncation rules; not proof of full fusion-ring or category equivalence'}));
