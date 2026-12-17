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

## Derived interfaces now published, without closing the literal-source gap

Original PR #6418 at `c41bff44e` adds BasedRingsAndFusionGradings 0.3
and 2.3. The single-unit dual-positive data include a basis-permuting
anti-automorphism and positive unit coefficients in both dual products,
without involutivity or the Kronecker trace law. Associativity and
positivity imply both transitivity directions; native character uniqueness
gives dual invariance. Ordinary finite tensor categories supply these data
through their actual evaluation/coevaluation and exact duality comparisons.

The positive-module bound uses only a finite positive ring with its
unit-sum identity. For the squared basis-sum coefficient bound N, it gives
rank at most N and entries at most N². The proof plan keeps coordinate
irreducibility, nonzero rank, support paths and the positive Perron vector
explicit; it does not presume a ring trace or module transpose law.

The ring ℤ[x]/(x²−2) satisfies the weak positivity hypotheses but disproves
the fusion regular-element formula and the usual character-weighted
formal-codegree vanishing formula under these hypotheses. Its rank-two
positive action is an exact matrix control for the bound.

These are declared derived mathematical targets, not faithful quotations
of the uninspected EGNO §3.8 definition. G04 remains a partial source
comparison. New theorem signatures are admitted and pending elaboration.
[Publication receipt](positive-ring-and-quadratic-review-publication-20261217.json).

No PDFs/images or local Lean/Lake/Python were used. Author: Jin-Cheng Guu
<jcguu95@gmail.com>; aided by Muse Spark and Codex.
