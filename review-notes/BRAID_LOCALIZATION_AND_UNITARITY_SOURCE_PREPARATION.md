# Braid localization and unitarity: source and construction plan

Specify a reusable localization/accessible-tower/compact-reconstruction
library, feeding the EGNO braid-image and unitarity questions. This is
source preparation for a new charter, not a published or implemented
roadmap. Existing BraidImageFiniteness #6687 and
WeaklyGroupTheoreticalBraidImages #6700 retain their finite-image scope.

## Primary sources checked

- Galindo–Rowell–Ruan, *A proof of the localization conjecture for
  braided fusion categories*, arXiv:2611.27972v2, updated
  2026-12-15T16:19:45Z. The original `Combined_both_directions.tex`
  supplies Definitions/Sections 2–8, including general objects,
  accessible endomorphisms, relative abelian factorization, finite
  cores, compact reconstruction and property F.
- Godfard, *Semisimplicity of conformal blocks*, arXiv:2507.06318v2,
  Theorem 1.1, original `notes.tex`. The pure-braid semisimplicity
  assertion covers braided fusion categories without a ribbon or
  pivotal assumption. Its proof uses deformation of geometric braided
  functors to semisimplification, functoriality and fusion rigidity;
  this substantial supplier cannot be replaced by the claim that a
  subalgebra of a semisimple algebra is semisimple.
- Terenzi, arXiv:2401.13583, original `UnivAbCats.tex`, independently
  confirms the free abelian hull as L(R(D)), its universal exact
  extension, the Serre-kernel quotient, and the tensor/constraint lifting
  constructions. The full envelope library is now specified by the
  nine-section UniversalAbelianTensorFactorizations charter #6766;
  it is not claimed implemented.
- Li–Ruan, arXiv:2611.06505, original `main.tex`, independently confirms
  the main theorem's positive pivotal assumption on C′∩C_ad and its
  property-F-to-weak-integrality conclusion. GRR's compact
  reconstruction supplies unitarity and hence a canonical positive
  pivotal structure; the assumption is discharged, not ignored.

All source inspection used TeX. No PDF/image rendering and no local
Lean/Lake/Python were used.

## Exact headline statements

For a nonzero object X of a complex braided fusion category, localization
means a nonzero finite-dimensional W and invertible Yang–Baxter operator
R on W⊗W with equal kernels of the linear representations of ℂ[Bₙ],
for every n≥1. Equivalently, its braid-image algebras embed unitally
into End(Wⁿ), intertwining the braid operators.

For **simple** X, localization exists iff FPdim(X)²∈ℤ. If C is unitary,
the same criterion gives a unitary localization. For arbitrary nonzero
X, localization implies that ⟨X⟩ is weakly integral. The source does not
assert that weak integrality suffices for localization of every reducible
object, nor that localization is a tensor fiber functor.

If FPdim(X)=a√s, a,s positive integers and s squarefree, the sufficient
construction uses A=⟨X⊗X̄⟩ and a space of dimension a FPdim(A), with
compatible injective maps End(Xⁿ)→End(Wⁿ). The normalized local trace is
the normalized FP trace. This stronger endomorphism-tower realization
still does not supply all rectangular Hom maps of a fiber functor.

If every braid-image algebra admits a C*-structure making the braids
unitary, ⟨X⟩ is tensor equivalent to a unitary fusion category. Equivalently,
all braid images for a tensor generator are relatively compact, or all
pure-braid images on Hom(1,Xⁿ) are relatively compact.

Property F implies unitarizability and weak integrality over ℂ, without
an initial pivotal hypothesis. Weak integrality implying property F is
still open; this charter must not turn it into a theorem.

## Native interfaces and overlap

Use Mathlib Category, Linear ℂ, MonoidalCategory, BraidedCategory,
RigidCategory, Iso, Karoubi, ModuleCat, TensorProduct, LinearMap and
AlgHom; use actual braid-group/image algebras, not predicates asserting
that unnamed objects satisfy the headline theorem.

Mathlib PR #40950, *Yang-Baxter equation and braided vector spaces*,
is open at d5a9bc081af9d03c93256a937993e1224b38935a, updated
2026-07-28T17:18:42Z, less than six months before this snapshot. Adopt
its TensorProduct/YangBaxter interface after reading the declarations;
do not introduce a competing operator equation. The title-based open
TauCeti search found no braid-localization charter, but generic categorical
localization PRs are unrelated and this is not an exhaustive absence claim.

FiniteTensorAndExactModuleCategories §§0.1,0.2,0.5 supply finite linear
models, duality and FP dimensions. BasedRingsAndFusionGradings §§3.1–3.3
supply tensor-generator gradings and square-class arithmetic.
TensorGroupActionsAndEquivariantization §§1.1,2.1,2.2,3.2 supply central
de-equivariantization and reconstruction. CategoricalOperatorAlgebras
CA1a and CA2a supply native C*-categories and unitary tensor duality.
Every final reference must be checked against its actual heading.

## Construction queue

The constructive sufficient part now has a ten-section charter in
`TensorEndomorphismLocalizations`: kernel/image APIs, positive-power
trace theory, the integral regular category, M, η, coherent Φₙ,
localization/multiplicities, the regular-method minimum and unitarity.
Its separate scope requires neither Godfard braid-image semisimplicity
nor the free abelian envelope. The full necessity/compact queue below
remains active; the constructive part does not replace it.

The general abelian factorization supplier now has
[PR #6766](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6766).
Use its nine sections for the free hull, Serre realization, multilinear
lifting, braided coherence, grading and compatible natural idempotents.
The consumer still constructs the rectangular category and proves
rigidity and finite-core generation; these are not conclusions of the
supplier alone.

1. Read Mathlib #40950 and build the Yang–Baxter/braid/image/kernel API.
   Faithful-image embeddings must preserve tensor juxtaposition; group
   kernels alone are insufficient.
2. Build positive-power generation, FP trace uniqueness and the regular
   object/auxiliary-object construction. Iterate one actual isomorphism
   to obtain all degree maps; record dimensions and traces.
3. Give Godfard semisimplicity its own complete supplier route, including
   geometric braided functors, functorial semisimplification and rigidity.
   Transfer from simple colors to sums, finite-index Bₙ, and normal
   subgroup restrictions; prove matrix-block decomposition of image
   algebras rather than assuming it from End(Xⁿ).
4. Construct Eₙ={x∈End(Yⁿ) | x⊗e∈Aₙ₊ₘ for some m and nonzero
   idempotent e∈Aₘ}. Prove algebra closure, juxtaposition, cancellation
   and uniqueness of the localization extension. Its formula divides
   the partial trace by the positive integer rank of the local e.
5. Prove maximal-block growth and meridian fixed-space decay. Construct
   one nonzero central idempotent e working for every qₖ, where qₖ
   projects onto the full transparent summand: qₖ⊗e∈Aₖ₊ₘ for all k.
6. Build central de-equivariantization and preserve the braid-image
   kernels. Full endomorphism algebras need not be preserved.
7. Construct positive matrix corners, transparent denominators and
   rectangular morphisms with stabilization independence. Construct the
   free abelian/Serre factorization and lift its biexact tensor structure,
   braiding, ℤ grading, transparent idempotents and rigidity.
8. The resulting D generally has infinitely many nonzero degrees.
   Construct the central algebra A, the balanced object Z=X̄⊗_A X,
   and the finite core generated by Z. Prove its finite-group invariant
   Hom description and equivariantization embedding. Compare normalized
   ranks with FP dimensions only in this finite fusion core.
9. Complete the numerical necessity proof, with distinct simple
   constituents counted once and fermion-orbit representatives where
   appropriate. Separate the simple-object iff from general-object
   necessary conditions.
10. Extend the inverse-braid adjoint to accessible algebras and corners,
    obtain a rigid C*-tensor category, recover missing morphisms by
    crossed product and descend/return by equivariantization. Independent
    invariant forms in each degree do not already make a tensor dagger.
11. Prove pure-braid cabling and finite-index transport, compact/Haar
    averaging, the compact-image criterion and unitary-localization
    criterion. The latter can construct a new R; it does not assert
    that a prescribed R becomes unitary after changing W's inner product.
12. Derive property F's necessary conditions using the positive pivotal
    structure and the separately checked Li–Ruan theorem. Preserve the
    distinction from the unsolved weak-integral converse.

Prepared aided by Muse Spark and Codex.
