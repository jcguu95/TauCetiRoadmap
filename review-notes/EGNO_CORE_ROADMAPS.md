# Supplementary EGNO core roadmap targets

Four follow-ups from the original matrix now have concrete proposed specifications in two open PRs, comprising eleven new numbered sections. These are roadmap targets, not formalized theorems or proof counts.

| Follow-up | EGNO | Proposed sections | Original scope and added construction |
| --- | --- | --- | --- |
| G02 | §2.8 | [PR #6630](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6630), DiagrammaticCoherence §§0.4 | General list-model strictification with full Hom spaces, equality-transport structural maps and strong monoidal inverse comparisons. |
| G03 | §2.11 | [PR #6630](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6630), GrCategoriesAndCrossedModules §§0.1, 0.2, 1.1, 1.2, 1.3, 2.1, 2.2 | Intrinsic invariants and their action, normalized cocycle models, functor/equivalence classification and monoidal crossed-module comparisons. |
| G06 | §7.17 | [PR #6631](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6631), TensorMoritaAndCentres §§2.3, 3.4 | Dual tensor functor on faithful modules exact for both actions; dominance/full-faithfulness exchange; categorical Lagrange after the existing Morita dimension comparison. |
| G07 | §8.7 | [PR #6631](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6631), TensorMoritaAndCentres §§1.3 | General braided-action induction with both comparison maps and tensor/unit constraints; tensor-reversal bridge to book notation; invertibility criterion retained by FusionExtensionsAndBrauerPicard 0.3. |

The [JSON receipt](core-gap-roadmaps-20261216.json) records exact heads, source hashes, heading lines, prior scope and source-check limits. The [static receipt](core-gap-draft-validation-20261216.json) checks the focused dependency graph and the ℤ/2 cocycle example. The original matrix’s 137/1230/280 counts refer to its earlier pinned pass; they were not recomputed from these new specifications.

Primary-source and human mathematical review remains distinct from a roadmap citation. No EGNO proof was begun in this round.

Jin-Cheng Guu, jcguu95@gmail.com; aided by Muse Spark and Codex.

The crossed-module supplier is implemented, not a future gap: §2.1 reuses TauCeti.CrossedModule and its QuotientCategory at the existing library pin, including the kernel/cokernel comparisons and induced functors. New targets add tensor and connect the intrinsic invariant action/classification. See the [native supplier receipt](native-crossed-module-suppliers-20261216.json).

Current-head [CI receipt](core-current-pr-ci-20261216.json): #6631 passes its build and section/dependency checks; #6630 passes section/dependency checks with its build still running. None of these results certifies book statement equivalence or proof completion.
