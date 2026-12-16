// Small static/source controls only. Never invokes Lean, Lake or Python.
const fs = require('fs');
const source = fs.readFileSync(process.argv[2], 'utf8');
const sections = [...source.matchAll(/^### (\d+\.\d+) /gm)].map(m => m[1]);
const graph = {
  '0.1': [], '0.2': [], '1.1': [], '1.2': ['1.1'],
  '2.1': ['1.1','1.2'], '2.2': ['2.1'],
  '3.1': ['0.1','1.2','2.1','2.2'], '3.2': ['0.2','1.2'],
  '4.1': [], '4.2': ['0.1','0.2','4.1','5.1'],
  '5.1': ['4.1'], '5.2': ['0.1','1.1','3.1','5.1'], '6.1': [],
  '6.2': ['0.1','1.2','3.1','3.2','4.1','4.2','5.2','6.1'],
  '6.3': ['1.2','6.2']
};
function assert(p, why) { if (!p) throw Error(why); }
assert(sections.length === 15 && new Set(sections).size === 15, 'section ids');
assert(sections.every(id => Object.hasOwn(graph,id)), 'graph keys');
const blocks = source.split(/^### /m).slice(1);
assert(blocks.every(b => (b.match(/^\*Needs:\*/gm)||[]).length === 1), 'one Needs per section');
const done=new Set(), active=new Set();
function visit(id) {
  assert(!active.has(id), 'local cycle '+id); if(done.has(id)) return;
  active.add(id); for(const dep of graph[id]) { assert(graph[dep], 'missing '+dep); visit(dep); }
  active.delete(id); done.add(id);
}
sections.forEach(visit);
const mod=(x,p)=>((x%p)+p)%p;
const controls=[];
for(const [N,u,p] of [[2,5,17],[3,7,19],[4,9,29]]) {
  const t=Array.from({length:p-1},(_,i)=>i+1).find(t=>mod(t*u+N,p)===0);
  assert(t<=p-2, 't bound');
  const ranks=Array.from({length:t+1},(_,i)=>mod((-1)**(t+i+2)*(i+1)*u,p));
  assert(ranks.every(n=>n>0&&n<p), 'positive ranks');
  assert(ranks[t-1]===N && ranks[t]===u-N, 'endpoint ranks');
  assert(ranks[t-1]+ranks[t]===u, 'exact numerator');
  assert(mod(2*ranks[0]+ranks[1],p)===0, 'base congruence');
  for(let i=0;i<t;i++) {
    assert(mod(ranks[i]+ranks[i+1],p)===mod((-1)**(t+i+1)*u,p), 'pair sum');
    if(i+2<ranks.length) assert(mod(ranks[i]+2*ranks[i+1]+ranks[i+2],p)===0,'adjacent sum');
  }
  controls.push({N,u,p,t,endpoint:[ranks[t-1],ranks[t]],numerator:u});
}
assert(source.includes('v≥1') && source.includes('gcd(v,uN)=1'), 'headline hypotheses');
assert(source.includes('(λ,ν)=(λ′,ν′)'), 'pair-labelled Hom');
assert(source.includes('with ribbon equivalences on the indicated'), 'cancellation twists');
console.log(JSON.stringify({sections:sections.length,needs:blocks.length,
  manually_audited_local_edges:Object.values(graph).reduce((n,a)=>n+a.length,0),
  local_cycles:0,arithmetic_controls:controls,
  scope:'Static local graph and exact finite arithmetic only; not external dependency validation or Lean/VOA proofs.'},null,2));
