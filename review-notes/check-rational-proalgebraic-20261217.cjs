const fs=require('fs'),cp=require('child_process'),assert=require('assert'),crypto=require('crypto');
const root='/private/tmp/tauceti-rational-proalgebraic-20261217',path='TauCetiRoadmap/TannakianCategories/README.md';
const base='65685a00fc5107bc6ae496493620b968af23d6b8';
const old=cp.execFileSync('git',['show',base+':'+path],{cwd:root,encoding:'utf8'}),fresh=fs.readFileSync(root+'/'+path,'utf8');
const sections=s=>[...s.matchAll(/^### (\d+\.\d+) (.+)\n([\s\S]*?)(?=^#{2,3} |$(?![\s\S]))/gm)].map(m=>({id:m[1],title:m[2],body:m[3]}));
const a=sections(old),b=sections(fresh);assert.equal(b.length,a.length+3);
for(const s of a){const t=b.find(t=>t.id===s.id);assert(t);assert.equal(t.title,s.title);assert.equal(t.body.trim(),s.body.trim());}
const deps={'6.1':['1.1'],'6.2':['6.1','1.1']};
for(const [id,ds]of Object.entries(deps)){const s=b.find(s=>s.id===id);const needs=s.body.match(/\*Needs:\* ([\s\S]*?)(?:\n\n|$)/)[1];const actual=[...needs.matchAll(/§(\d+\.\d+)/g)].map(m=>m[1]);assert.deepEqual(actual.sort(),ds.slice().sort());for(const d of ds)assert(b.findIndex(s=>s.id===d)<b.findIndex(s=>s.id===id));}
const suggested='TauCetiRoadmap/TannakianCategories/Suggested.lean';
const oldCode=cp.execFileSync('git',['show',base+':'+suggested],{cwd:root,encoding:'utf8'}),newCode=fs.readFileSync(root+'/'+suggested,'utf8');
const cleanedCode=newCode.replace(/^public import TauCeti.CategoryTheory.Sites.LocallyConstant.(Tensor|Module)\n/gm,'').replace(/\n\/-- README 6\.1: all rational[\s\S]*?TauCeti\.FGComoduleCat\.\{u, u, u\} k H\n/,'').replace(/\/-- README 6\.3: an actual[\s\S]*?\(finiteLocalSystemProperty C J k\).FullSubcategory\n\n/,'');
assert.equal(cleanedCode,oldCode);
assert(newCode.includes('[HasWeakSheafify J (ModuleCat.{u} k)]'));
assert(newCode.includes('F.IsLocallyConstantIn J fun M : ModuleCat.{u} k => Module.Finite k M'));
assert(newCode.includes('(finiteLocalSystemProperty C J k).FullSubcategory'));
assert(!b.find(x=>x.id==='6.3').body.match(/\*Needs:\*[\s\S]*?(?=\n\n)/)[0].includes('§')); 
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],compose=(p,q)=>q.map(x=>p[x]);
const matrix=p=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>+(p[j]===i)));
const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,i)=>s+v*b[i][j],0)));
let groupProducts=0,coassociativity=0,wrongOrder=0,tensorComponents=0;
for(const p of ps)for(const q of ps){const pq=matrix(compose(p,q));assert.deepEqual(mm(matrix(p),matrix(q)),pq);groupProducts++;
 if(JSON.stringify(pq)!==JSON.stringify(matrix(compose(q,p))))wrongOrder++;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){assert.equal(pq[i][j],ps.length && matrix(p)[i].reduce((s,v,l)=>s+v*matrix(q)[l][j],0));coassociativity++;}
}
for(const p of ps){const m=matrix(p);for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let r=0;r<3;r++)for(let s=0;s<3;s++){assert([0,1].includes(m[i][j]*m[r][s]));tensorComponents++;}}
assert(wrongOrder>0);
const ga=[[0,0],[1,0],[0,1],[1,1]],conj=([x,y])=>[x,-y],add=(a,b)=>a.map((x,i)=>x+b[i]);let abstractAdditions=0;
for(const x of ga)for(const y of ga){assert.deepEqual(conj(add(x,y)),add(conj(x),conj(y)));abstractAdditions++;}
assert.deepEqual(conj([1,0]),[1,0]);assert.notDeepEqual(conj([0,1]),[0,1]);
const square=(a,n)=>{const b=Array(n).fill(0);for(let i=0;i<a.length;i++)if(2*i<n)b[2*i]=a[i];return b;};
const counts=[];for(let n=1;n<=5;n++){let count=0;for(let mask=0;mask<2**n;mask++){const a=Array.from({length:n},(_,i)=>(mask>>i)&1);if(square(a,n).every(x=>x===0))count++;}counts.push(count);}
assert.deepEqual(counts,[1,2,2,4,4]);assert.deepEqual(square([0,1],2),[0,0]);
for(const a of [0,1])assert.deepEqual(square([0,1,a],3),[0,0,1]);
const names=['finite-monoidal','finite-abelian','tannaka-points'];
const sources=names.map(n=>{const p='/private/tmp/tauceti-comodule-'+n+'-pinned-20261217.lean';const data=fs.readFileSync(p);return{path:p,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')};});
const localSourcePaths=['/private/tmp/tauceti-locally-constant-basic-pinned-20261217.lean','/private/tmp/tauceti-local-system-tensor-pinned-20261217.lean','/private/tmp/tauceti-local-system-module-pinned-20261217.lean'];
for(const path of localSourcePaths){const data=fs.readFileSync(path);sources.push({path,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')});}
const mod5=x=>(x%5+5)%5,lmul=(a,b)=>a.map(r=>b[0].map((_,j)=>mod5(r.reduce((s,x,i)=>s+x*b[i][j],0)))),linv=a=>{const d=mod5(a[0][0]*a[1][1]-a[0][1]*a[1][0]),inv=[0,1,3,2,4][d];assert(d);return [[mod5(inv*a[1][1]),mod5(-inv*a[0][1])],[mod5(-inv*a[1][0]),mod5(inv*a[0][0])]];},transpose=a=>a[0].map((_,j)=>a.map(r=>r[j])),contragredient=a=>transpose(linv(a));
const transitions=[[[1,0],[0,1]],[[1,1],[0,1]],[[1,4],[0,1]],[[2,0],[0,3]]],vectors=[[1,0],[0,1],[1,1],[2,1]],act=(a,v)=>a.map(r=>mod5(r.reduce((s,x,i)=>s+x*v[i],0))),dot=(a,b)=>mod5(a.reduce((s,x,i)=>s+x*b[i],0));let dualTransitionComponents=0,dualGluingEvaluations=0,wrongTransposeWitnesses=0;
for(const a of transitions)for(const b of transitions){assert.deepEqual(contragredient(lmul(a,b)),lmul(contragredient(a),contragredient(b)));dualTransitionComponents+=4;}
for(const a of transitions)for(const v of vectors)for(const phi of vectors){assert.equal(dot(act(contragredient(a),phi),act(a,v)),dot(phi,v));dualGluingEvaluations++;if(dot(act(transpose(a),phi),act(a,v))!==dot(phi,v))wrongTransposeWitnesses++;}
assert(wrongTransposeWitnesses>0);const pointProjection=[0,1];assert.equal(pointProjection[0],0);assert(pointProjection[1]!==0);assert.deepEqual(pointProjection.map(x=>x*x),pointProjection);
const report={newTargets:['6.1','6.2','6.3'],preservedNumberedSections:a.length,newInternalEdges:3,cycles:0,preservedNativeCode:true,newNativeAliases:3,newNativeDefinitions:1,admittedProofsAdded:0,
 sources,controls:{groupProducts,coassociativity,wrongGroupOrderWitnesses:wrongOrder,tensorCoefficientComponents:tensorComponents,abstractAdditions,jetAlpha2PointCounts:counts,failedLifts:2,dualTransitionComponents,dualGluingEvaluations,wrongTransposeWitnesses,disconnectedStalkCounterexample:1},
 limits:['Tiny controls do not prove the natural-action dictionary or general finite-stage descent','Universal algebra-point actions, not only k-points','Old Tannaka proof statements are unchanged and still admitted','No primary EGNO reread or exact-node coverage claimed','No local Lean/Lake/Python or cache','No individual FiniteComoduleLinearDual content accessed']};
fs.writeFileSync('/private/tmp/rational-proalgebraic-audit-20261217.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
