const fs = require('fs');
const cp = require('child_process');
const root = process.argv[2];
const file = 'TauCetiRoadmap/BasedRingsAndFusionGradings/README.md';
const text = fs.readFileSync(root + '/' + file, 'utf8');
const blocks = [...text.matchAll(/^### (\d+\.\d+) [\s\S]*?(?=^### |^## |$(?![\s\S]))/gm)];
const ids = blocks.map(m => m[1]);
const edges = [];
for (const block of blocks) {
  const needs = block[0].match(/\*Needs:\*([^;]*)(?:;|\n\n)/);
  if (!needs) throw Error('Missing Needs ' + block[1]);
  for (const ref of needs[1].matchAll(/\b(\d+)\.(\d+)(?:[–−-](?:(\d+)\.)?(\d+))?/g)) {
    const first = Number(ref[2]), last = ref[4] ? Number(ref[4]) : first;
    if (ref[3] && ref[3] !== ref[1]) throw Error('Cross-layer range');
    for (let n = first; n <= last; n++) {
      const target = ref[1] + '.' + n;
      if (!ids.includes(target)) throw Error('Missing target ' + target);
      edges.push([block[1], target]);
    }
  }
}
function visit(id, stack = []) {
  if (stack.includes(id)) throw Error('Cycle ' + [...stack, id]);
  for (const [a, b] of edges) if (a === id) visit(b, [...stack, id]);
}
ids.forEach(id => visit(id));
if (!ids.includes('0.3') || !ids.includes('2.3')) throw Error('Missing extension');
const native = fs.readFileSync(root + '/TauCetiRoadmap/BasedRingsAndFusionGradings/Suggested.lean', 'utf8');
const expected = ['PositiveRingData', 'DualPositiveRingData', 'dualPositive_right_transitive',
  'dualPositive_left_transitive', 'dualPositive_character_dual', 'PositiveRingModule',
  'PositiveRingModule.IsIrreducible', 'PositiveRingData.moduleBound',
  'positive_ring_module_explicit_bound'];
for (const name of expected) if (!native.includes(name)) throw Error('Missing signature ' + name);
const qadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const qmul = (a, b) => [a[0]*b[0] + 2*a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
const r = [[1,0], [0,1]];
const xr = [qmul([2,0],r[1]), r[0]];
const chiTimesR = r.map(a => qmul([0,1], a));
if (JSON.stringify(xr) === JSON.stringify(chiTimesR)) throw Error('Counterexample vanished');
const otherCharacter = qadd(r[0], qmul([0,-1],r[1]));
if (JSON.stringify(otherCharacter) !== '[-1,0]') throw Error('Codegree control');
const M = [[0,2],[1,0]], P = [[1,2],[1,1]];
const mul = (a,b) => a.map(row => b[0].map((_,j) => row.reduce((s,v,k)=>s+v*b[k][j],0)));
const M2 = mul(M,M), P2 = mul(P,P);
if (JSON.stringify(M2) !== '[[2,0],[0,2]]') throw Error('Action relation');
if (!P2.every((row,i)=>row.every((v,j)=>v<=3*P[i][j]))) throw Error('Matrix inequality');
const quadratic = fs.readFileSync(root + '/TauCetiRoadmap/FiniteQuadraticModuleWittTheory/Suggested.lean','utf8');
const quadraticNames = ['WittEquivalent', 'maximal_isotropic_quotients_isometric',
  'wittEquivalent_trans', 'wittEquivalent_iff_isMetabolic'];
for (const name of quadraticNames) if (!quadratic.includes(name)) throw Error('Missing review repair ' + name);
const suppliers = cp.execFileSync('git', ['show','HEAD:TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md'], {cwd:root,encoding:'utf8'});
for (const id of ['0.1','0.2','0.5']) if (!suppliers.includes('### '+id+' ')) throw Error('Missing finite supplier '+id);
console.log(JSON.stringify({roadmap:'BasedRingsAndFusionGradings', targets:ids.length,
  newTargets:['0.3','2.3'], directInternalEdges:edges.length, edges,
  missingTargets:[], cycles:[], newDeclarations:expected,
  counterexample:{ring:'Z[x]/(x^2-2)',xr,chiTimesR,zPlusUnderOtherCharacter:otherCharacter},
  matrixControl:{M,M2,P,P2,N:3,rank:2,entryBound:9},
  reviewRepair:{pr:6418,folder:'FiniteQuadraticModuleWittTheory',declarations:quadraticNames},
  scope:'Static dependency/interface and exact finite algebra checks; no Lean elaboration or theorem proofs.'},null,2));
