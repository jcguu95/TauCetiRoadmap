# Topological computation: source and construction queue

The full tensor-category contribution goal remains active. Published #6729 supplies finite lattice anyons and #6798 supplies perturbative spectral stability; neither establishes universal computation.

## Read original source

Freedman–Larsen–Wang, arXiv:quant-ph/0001108v2, original 02-01-00.tex (single gzip source), SHA-256 c62352d63b0b69050f1d38cce9b5ed7c30655281e375ce29b08a6e87b708f949. Introductory encoding, Section 2 and the Section 4 joint-density argument were read in original TeX. No PDF or image was viewed.

## Continuous task queue

1. Audit the CS5 fusion-label convention and the Jones/Hecke adapter; the six-strand sectors have dimensions 5 and 8, not 5 and 9.
2. Specify simultaneous sectorwise compilation from the joint closure containing SU(5)×SU(8). Separate density is insufficient without the Goursat transfer.
3. Construct the actual three-puncture qubit encoding with its fusion environment. Do not identify the entire modular-functor state space with k qubits.
4. State approximate block operations and allowed sectorwise phases; track leakage, lost qubits and changes to the fusion ancilla instead of asserting an exact fixed-code embedding.
5. Audit the two-eigenvalue proof and compact-group suppliers. The source Claim 5 passes to sixth powers: the resulting ratio is q, whereas the original ratio is -q or its inverse; make this convention explicit.
6. Read original compiler evidence before choosing a word-length bound. The 2000 paper gives its own polynomial approximation statement; no optimal Solovay–Kitaev exponent is assumed.
7. Read Aharonov–Ben-Or quant-ph/9906129, especially the Chapter 8 hypothesis actually used by FLW, before claiming a fault-tolerance threshold. Density alone does not supply a noise theorem.
8. Survey existing native Hilbert, POVM, quantum-operation, circuit and error-correction APIs and open roadmap ownership, then provide missing generic suppliers in the same PR.
9. Specify state preparation, charge measurement, reset and gate-channel error as distinct contracts.
10. Retain BQP simulation and the rare-erasure/model assumptions with their genuine suppliers; do not silently substitute generic braid density for the physical computation theorem.
11. Check all direct headings and the new dependency graph before publication, then let upstream CI verify admitted signatures.
12. Continue the other remaining G09/G15–G17 scopes after this charter; this queue does not exhaust EGNO.

## Current limits

The original compact Lie classification reference and fault-tolerance proof have not yet been independently audited. The source Section 4 lists Lie candidates and an actual two-eigenvalue multiplicity exclusion; those are proof-construction targets, not automatic consequences of dimension. This queue is source preparation, not a theorem proof or published charter.

## Published follow-up

[PR #6810](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6810), head d1860fdf, publishes sixteen CS5 sections, fourteen generic circuit/compiler/threshold sections and two compact Lie suppliers. The [receipt](topological-computation-publication-20261216.json) records four source hashes, 143 audited edges, 32 source labels and the explicit F17 polynomial code. The original queue above is historical source preparation; this full charter is its published follow-up. No proof completion or expert approval is claimed.

The threshold-formula observation is not a confirmed source error: a conservative sufficient constant need not equal the boundary root. The true commutator-sign correction, local-noise/environment distinction and unproved finite-precision bit analysis are retained explicitly. The full tensor-category contribution goal remains active beyond this physical computation scope.
