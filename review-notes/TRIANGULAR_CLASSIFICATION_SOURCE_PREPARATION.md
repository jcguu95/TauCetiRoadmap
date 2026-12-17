# Concrete triangular Hopf classification: source preparation

The candidate is now published as [PR #6876](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6876).
Its [publication receipt](triangular-hopf-classification-publication-20261217.json)
records the completed source/section checks, exact controls and current
head; the preparation history below does not supersede that receipt.

The active tensor-category contribution goal continues beyond the E(n) and
arbitrary-group comparison publications. The next candidate is the concrete
classification of finite-dimensional triangular Hopf algebras and finite
symmetric tensor categories in characteristic zero. Do not start by assuming
the old Chevalley conjecture remains open: the later primary source resolves it.

## Original TeX read

- Andruskiewitsch–Etingof–Gelaki, arXiv:math/0008232v2,
  *Triangular Hopf Algebras With The Chevalley Property*: introduction,
  §§2–5, parity/twist correspondences, Theorem `main`, consequences
  and the historical Question `q1`.
  The theorem is conditional on the Chevalley property, over ℂ.
- Etingof–Gelaki, arXiv:math/0101049v1,
  *Classification of Finite-Dimensional Triangular Hopf Algebras With
  The Chevalley Property*: complete §2, Definition `ept`, Theorem
  `main1`, Propositions `p1`, `p2`, `p4`, `p5`; §3, Proposition `p6`
  and its minimal-pointed parameter comparison.
- Etingof–Gelaki, arXiv:math/0202258v3,
  *The classification of finite-dimensional triangular Hopf algebras
  over an algebraically closed field of characteristic 0*: Deligne
  complete mathematical body through the finite symmetric-category
  `main6`/`main7` proofs and the positive-characteristic boundary.
  The ordinary symmetric Rep(G) claim in that boundary loses parity;
  the published roadmap excludes it and retains the F₃ sVec counterexample.

The original sources are small TeX files under /private/tmp, not PDF/images.
Record SHA-256 and actual author/title/version before publication.

## Candidate theorem scope and missing constructions

Specify all finite-dimensional triangular Hopf algebras over an algebraically
closed characteristic-zero field, with native Hopf/representation APIs:

1. Actual supergroup algebra k[G⋉W], parity modification by central
   u of order dividing two, and ordinary/super Hopf comparison. The group
   algebra/exterior crossed product is real; compare E(n) but do not duplicate
   its separate all-parameter braided family.
2. Actual triangular septuples (G,W,A,Y,B,V,u): A subgroup of finite G,
   Y an A-stable subspace of W, B an invariant nondegenerate **symmetric
   tensor in S²Y**, not a bilinear form on Y without a dual conversion;
   V an irreducible projective A-representation with (dim V)² = |A|;
   u central with u² = 1 and action −id on W. Define septuple isomorphisms
   explicitly rather than copying the source's “obvious” phrase.
3. Minimal group-algebra twists from projective V and their gauge equivalence,
   tensor support/minimal triangular part, finite nilpotent exponential
   J_B = exp(B/2), and composite J_B J_V. Ordinary/super twist conventions
   must be pinned: the source uses R^J = J_21⁻¹ R J.
4. Reconstruction and inverse septuple extraction, proof of injectivity on
   isomorphism classes, semisimple quadruples, minimal and minimal-pointed
   cases. Prove the support/minimal-part statements rather than naming them
   as unexplained inputs.
5. Consume TannakianCategories §4.4 Deligne, but construct the finite
   supergroup/ordinary Hopf and fiber-functor comparisons here. Prove all
   finite triangular Hopf algebras have the Chevalley property before
   removing it from the older classification theorem. Construct finite
   symmetric-category examples and rank-at-most-two Hopf realizations.
6. Compute u² = 1, S⁴ = id, and odd-dimensional semisimplicity, preserving
   characteristic-zero and algebraically closed hypotheses. Do not conflate
   pointed with basic, or u² = 1 with S² = id.

## Ownership and checks still needed

Reviewed main: TannakianCategories §4.4 owns the abstract Deligne theorem;
NonsymmetricTannakaReconstruction owns generic reconstruction and explicitly
excludes Deligne's existence theorems; QuasiHopfAlgebrasAndTwists owns generic
twisting, not the septuple classification; HopfBraidingAndDoubles owns the
generic R/Drinfeld dictionary. Public roadmap PR searches for “triangular
Hopf” returned no separate classification owner. This is a focused survey,
not proof of global absence. Check claims, archived owners and exact sections
again before registering an intention.

Needed exact controls: exterior odd rank one/two tensor signs in exp(B/2),
modified parity R of rank two, the trivial septuple, W=0 semisimple case,
minimal support test Y=W and G=⟨A,u⟩, and a nondegenerate projective
C₂×C₂ example of dimension two. Native prototypes should use actual tensor
elements, finite matrices and projective-representation equations with
meaningful admitted signatures; no empty Prop fields or fake Hopf carrier.

The infinite-dimensional cotriangular statement `main5` has a different
Morita/dimension issue explicitly discussed by the source. It is outside
this finite classification candidate and must not be silently upgraded to
a coalgebra isomorphism or a general twist equivalence.

No local Lean/Lake/Python, no cache; no proofs or full source equivalences
claimed by this preparation note.
