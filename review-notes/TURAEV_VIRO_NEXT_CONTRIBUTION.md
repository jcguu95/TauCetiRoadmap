# Turaev–Viro source preparation

This is source preparation for a distinct state-sum roadmap, not an upstream proposal or an implementation.

Read: Turaev–Virelizier, https://arxiv.org/html/1006.3501v5, §§6.1–6.3, 7.1–7.4, 8.1, 9.1–9.5, 10.1–10.3 and 11.1–11.2. Text and MathML alternatives were read; no diagrams were viewed. Local moves whose complete definition depends on a figure still require an explicit textual/combinatorial specification.

## Mathematical obligations

- Skeletons must be realized oriented stratified polyhedra inside actual manifolds, with complementary open balls; incidence tables alone are insufficient.
- The state sum weights region colors by pivotal dimension to the Euler characteristic and normalizes by Dim(C) to minus the number of complementary balls. Construct vertex tensors, edge contractions and orientation comparisons.
- Theorem 6.1 compares with triangulation state sums. Lemma 7.1 supplies connectivity by primary moves, separately from algebraic invariance. Negative powers require nonzero simple dimensions.
- Theorem 9.1 supplies relative boundary graph tensors. Lemma 9.2 proves the gluing sum over intermediate boundary colors.
- Section 9.4 constructs cylinder projectors on finite direct sums of boundary-color spaces. State spaces are their images; only on these images are cylinders identities. Inter-skeleton cylinder maps must restrict to coherent isomorphisms.
- Section 9.5 gives the sphere state space k. Theorem 6.1 gives TV(S³)=Dim(C)⁻¹ and TV(S¹×S²)=1, matching the weight-zero τ of the center rather than S³-normalized WRT.
- Theorems 11.1–11.2 compare TV with RT of Z(C) and their TQFTs. The proof uses Lemma 11.3 on surface-state-space dimensions; a closed-invariant target must not hide this missing prerequisite.

## Supplier and search limits

DiagrammaticCoherence owns diagram evaluation; PivotalSpherical owns dual bases, spherical structures and fusion centers; GeometricTopology owns finite realization, PL/smooth comparison, collars and gluing. The state-sum roadmap should own skeletons, relative move completeness, contractions, projectors and the state-sum TQFT. General RT modular functors and anomaly corrections are not consequences of PR #6675 alone.

A name-only upstream tree search at 5ab20c26 and qualified PR search for Turaev Viro found no dedicated state-sum roadmap. This is not a full content or intentions audit. Before substantial publication, inspect current roadmaps, claims and open PRs, register the intended scope, and specify exact supplier sections.

Jin-Cheng Guu, jcguu95@gmail.com; aided by Muse Spark and Codex.

Published follow-up: [PR #6681](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6681) now specifies seven sections. The latest revision includes the outgoing-boundary normalization and explicit sphere projector blocks. See [current source receipt](turaev-viro-source-check-20261216.json).
