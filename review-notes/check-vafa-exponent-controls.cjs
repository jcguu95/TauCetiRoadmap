// Finite exact-integer controls for the specified Vafa equations.
// These do not prove categorical determinants or the general full-rank theorem.
const assert = require('node:assert/strict');
function rank(rows) {
  const a = rows.map(r => [...r]); let k = 0;
  for (let j = 0; j < (a[0]?.length ?? 0); j++) {
    const p = a.findIndex((r, i) => i >= k && r[j] !== 0);
    if (p < 0) continue;
    [a[k], a[p]] = [a[p], a[k]];
    for (let i = k + 1; i < a.length; i++) {
      const b = a[i][j], c = a[k][j];
      a[i] = a[i].map((x, t) => c * x - b * a[k][t]);
      assert(a[i].every(Number.isSafeInteger));
    }
    k++;
  }
  return k;
}
function det(a) {
  if (a.length === 0) return 1;
  return a[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x *
    det(a.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
}
function check(name, N, dual, phase, order) {
  const n = N.length, rows = [], unit = Array(n).fill(0); unit[0] = 1;
  rows.push(unit);
  for (let i = 0; i < n; i++) {
    const v = Array(n).fill(0); v[i]++; v[dual[i]]--; rows.push(v);
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
    for (let k = 0; k < n; k++) for (let l = 0; l < n; l++) {
      const m = N[i][j].reduce((s, x, r) => s + x * N[r][k][l], 0);
      const v = Array(n).fill(0);
      for (const t of [i, j, k, l]) v[t] += m;
      for (let r = 0; r < n; r++) v[r] -= N[i][j][r] * N[r][k][l] +
        N[i][k][r] * N[r][j][l] + N[j][k][r] * N[r][i][l];
      rows.push(v);
    }
  for (const v of rows) assert.equal(((v.reduce((s, x, i) => s + x * phase[i], 0)
    % order) + order) % order, 0, name + ': twist phase violates a relation');
  const basis = [];
  for (const v of rows) if (rank([...basis, v]) > basis.length) basis.push(v);
  assert.equal(basis.length, n); const d = Math.abs(det(basis));
  assert(d > 0); for (const p of phase) assert.equal((d * p) % order, 0);
  return {name, labels: n, equations: rows.length, rank: basis.length, chosen_minor_abs_det: d};
}
const results = [
  check('Fibonacci', [[[1,0],[0,1]],[[0,1],[1,1]]], [0,1], [0,2], 5),
  check('Semion', [[[1,0],[0,1]],[[0,1],[1,0]]], [0,1], [0,1], 4),
  check('Ising', [[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[1,0,1],[0,1,0]],
    [[0,0,1],[0,1,0],[1,0,0]]], [0,1,2], [0,1,8], 16)
];
console.log(JSON.stringify({scope:'Finite exact-integer controls, not Lean proofs',results}, null, 2));
