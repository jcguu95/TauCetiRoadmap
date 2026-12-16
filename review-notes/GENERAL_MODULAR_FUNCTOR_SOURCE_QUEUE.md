# General modular functors: source-backed next contribution

The full tensor-category roadmap goal remains active. #6675 supplies RT surgery invariants, #6718 the anomaly-free centre comparison, and #6725 graded-centre/HQFT comparisons. Their published scope leaves general punctured-surface modular functors and anomaly corrections outside scope. This queue pursues that remaining G11 mathematics.

## New primary source

Andersen–Ueno, Modular functors are determined by their genus zero data, arXiv:math/0611087v1, 3 November 2006. Only original Genus0DSv5.tex was extracted from the archive; no figure or PDF was viewed. SHA-256: 8eec541a6b5653e2ba241d70541bee29fe85702f1fe06b7f59f1ba163a18f9db.

Read Introduction; Main and Main'; AxiomsMF; marked-surface, morphism, composition and label definitions; MF1–MF5 and separate MF-D/MF-U; basic data A/B/C, BddetZ and 12BddetZ; CurveOp, CODTp, Cinvt, Sdetbyg0, and the explicit COF TeX composite. Walker and Wall original proofs are not independently read, and the graphical proof has not yet been fully reconstructed algebraically.

## Source constraints

- The source explicitly does not identify Walker/Segal axioms with the Turaev or Bakalov–Kirillov versions. Reuse requires an actual convention-comparison theorem.
- MF1–MF5 do not assume duality or unitarity. MF-D and MF-U are separate structures; the genus-zero determination theorem needs neither.
- Marked surfaces include points, positive projective tangent rays and a componentwise integral-homology Lagrangian. Wall signature is evaluated after realification.
- Morphisms have an integer weight; composition uses the source's negative Wall correction. Forgetting weights gives projective mapping-class actions.
- Pointed and marked isotopy requirements differ: first jets versus projective tangent data. Do not silently identify these categories.
- Gluing retains ordered points, reversing gluing maps, dual labels, Lagrangian transport and all associativity/naturality diagrams.
- Genus-zero data includes groupoid actions and ordered F-move maps, not just fusion coefficients or three-point dimensions.
- The S(λ) coordinate formula contains S_{κ†,0}; it is not by itself a proof of genus-zero determination. Curve operators and Dehn twists reconstruct S first.
- Curve operators are creation–motion–annihilation composites from sewing, not categorical traces requiring an unassumed MF-D structure.
- The original COF display has index/label inconsistencies, including output basis labelled κ for an operator on a λ-labelled space. Resolve through the explicit typed composite before translating.

## Full task queue

1. Address reviewer requests on published PRs first; refresh current main and matching open PRs. Focused modular-functor searches found #6675/#6681, not a general-anomaly charter; this is not a global absence proof.
2. Check native GeometricTopology compact-surface, mapping-class and pants contracts (§§1.7, 1.7.2, 9.3), including boundary/pointed conventions.
3. Locate or add the integral intersection form, Lagrangian transport and Wall/Maslov signature cocycle with its four-term relation in the owning roadmap.
4. Construct the actual marked-surface category, disjoint union and ordered gluing; add missing generic suppliers in the same PR.
5. State MF1–MF5 nearly one-to-one; prototype meaningful native data and diagrams, with duality/unitarity separate.
6. Build genus-zero groupoid actions, preferred one-dimensional vectors and ordered F/R/B/twist maps with gauges.
7. Construct change-of-pants maps and all-genus coherence from actual surface moves; retain the full basic-data reconstruction theorem.
8. Reconstruct curve operators algebraically from the TeX composite, including creation and annihilation maps.
9. Prove the annulus matrix C invertible and derive universal Dehn-twist coefficients from genus-zero data.
10. Recover every punctured-torus S(λ) using actual extended-group lifts before deriving the indexed formula.
11. Prove full natural-equivalence uniqueness from genus-zero data, not merely equality of torus matrices; keep MF-D/MF-U absent from the hypotheses.
12. Read an original modular-category construction source; reconcile its axioms with Walker/Segal and the existing RT charters.
13. Build the general anomalous RT modular-functor/TQFT construction, punctured spaces, sewing, mapping cylinders and anomaly normalization; retain centre cancellation as a specialization.
14. Give concrete genus-zero and torus controls, including gluing order and integer-weight signs. Claim a nonoverlapping intention, publish a full reviewed charter and record exact-head CI.

This source preparation is not a completed charter, a proof or an exact EGNO-node coverage claim. Prepared by Jin-Cheng Guu, jcguu95@gmail.com, aided by Muse Spark and Codex.
