# Finite quadratic-module Witt supplier

PR #6418 adds the five-section FiniteQuadraticModuleWittTheory successor named by IntegralLattices. BraidedFusionWittAndCores §3.2 now consumes the arithmetic quotient and metric-group dictionary and owns the categorical injection and Ising computations. This is a proposed specification, not completed Lean theory.

| Section | Construction | Existing source reused |
| --- | --- | --- |
| 0.1 | Maximal isotropic and anisotropic comparison | Native orthogonal quotient; DGNO A.31 |
| 1.1 | Witt equivalence, quotient and universal property | DGNO A.31–A.35; native products/isometries |
| 1.2 | Gauss-sign descent | Native Gauss sign, metabolic vanishing and additivity |
| 2.1 | Prime-primary Witt relations | Native quadratic classification; DGNO A.7, DMNO 5.3 |
| 2.2 | Additive/metric-group dictionary | Native quadratic/polar pairing; compatible roots of unity |

The [source receipt](finite-quadratic-witt-source-check-20261216.json) records the primary HTML reads, native source hashes, focused dependency graph and explicit finite-coordinate checks for 8a=0 and 2(b−a)=0. No whole-file native source is copied into the receipt.

The proposed changes also merge already-merged PR #5627 into #6418, preserving both sets of modular-data targets and interfaces. Prior successful CI belongs to its prior head; new-head checks are recorded separately. The original 1230-node map remains a historical citation/navigation snapshot.

Jin-Cheng Guu, jcguu95@gmail.com; aided by Muse Spark and Codex.

Publication: [PR #6418](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6418) at 772865c09b829f500cc4d88a9e9ae63872e41abe. Its [current-head check receipt](finite-quadratic-witt-publication-20261216.json) records queued checks separately from prior validation.

The subsequent reviewer request is addressed at c41bff44e: the native Witt
relation now has a real definition, with three admitted signatures for the
maximal-isotropic quotient comparison, transitivity and metabolic criterion.
The metric-group convention and independent Witt quotient construction are
explicit. See the [new review receipt](positive-ring-and-quadratic-review-publication-20261217.json).
This does not complete the quotient group, its Gauss map or any theorem proof.
