# Weak based rings: source boundary and projective comparison

The historical G04 item is not resolved by the nonsemisimple categorical
comparison alone. EGNO §3.8's ledger contains Exercise 3.8.1, not a
numbered definition of a weak based ring. No literal 2015 definition
comparison was made in this continuation.

Two original TeX sources were inspected:

- Calaque–Etingof, *Lectures on tensor categories*, arXiv:math/0401246v4,
  `calaqueetingofEMS.tex`, SHA-256
  `85c661bcbf05c6b6b54e0a0e01c2c67604f5961c19cabab8e3ec85bf88dcbabb`.
  The Fusion rings / Realizability section defines the fusion/based ring
  with a simple unit and exact dual unit-coefficient law. It does not
  supply the needed weak-based-ring definition.
- Etingof–Ostrik, *Finite tensor categories*, arXiv:math/0301027,
  raw source `nonss3.tex`, SHA-256
  `02db3aa5fc7a3e96cfb3e669f7118734b0e75a35938803743a1781202965e3d7`.
  The downloaded source dates to March 2003; it is not claimed to be the
  later journal revision. Its §2 separates simple classes, projective
  covers and left/right duals. Labels `tensprod` and `tensprod1`, including
  their proofs, were read. It does not explicitly define a weak based ring.

The source does justify the additional projective-action specification
in FiniteTensorAndExactModuleCategories §0.5, original PR #6418:

Let N_ij^l=[S_i⊗S_j:S_l]. Fix d(j) by coevaluation
𝟙→S_j⊗S_d(j) and evaluation S_d(j)⊗S_j→𝟙; fix e(j) by
coevaluation 𝟙→S_e(j)⊗S_j and evaluation S_j⊗S_e(j)→𝟙. Then

P_i⊗S_j≅⊕_l N_(l,d(j))^i P_l,
S_j⊗P_i≅⊕_l N_(e(j),l)^i P_l.

Projectivity follows from the rigid adjunction and exact tensoring.
Multiplicity is dim Hom(P_i⊗S_j,S_l), computed by moving S_j to its
specified dual and using dim Hom(P_i,S_m)=δ_im. This fixes both
matrix orientations without assuming a pivotal structure or confusing
the two dual conventions. The Cartan comparison [P_i]↦Σ_l[P_i:S_l][S_l]
intertwines both ordinary Grothendieck-ring actions by tensor exactness.

These are added construction targets, not completed Lean proofs.
The general weak-based-ring axioms and the exact list of §3.8 extensions
remain a source-review task. They must not be supplied by guessing an
involution or imposing the fusion trace law on an arbitrary finite
tensor-category Grothendieck ring.

No PDFs/images or local Lean/Lake/Python were used. Author: Jin-Cheng Guu
<jcguu95@gmail.com>; aided by Muse Spark and Codex.
