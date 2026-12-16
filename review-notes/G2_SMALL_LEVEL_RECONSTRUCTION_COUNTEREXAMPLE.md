# G₂ small-level reconstruction: a counterexample that the roadmap must retain

## Mathematical witness

Let Fib be the positive-dimension Fibonacci ribbon fusion category, with
simple objects 1,X, X⊗X≅1⊕X and dim(X)=φ=(1+√5)/2.
Take C=Fib⊠Fib and V=X⊠X. Its four simple objects can be marked
1, V, A=X⊠1 and B=1⊠X. The complete based ring is

- A²=1+A, B²=1+B and AB=V;
- VA=V+B, VB=V+A;
- V²=1+V+A+B.

The category is non-symmetric, semisimple, rigid and ribbon. Mark
Λ₁ by V, Λ₂ by A and 2Λ₁ by B (interchanging A,B is harmless).
These are precisely the G₂,k=−2 fusion rules. Rowell 0710.1621v3,
§3.2, proves the corresponding Grothendieck equivalence with the
product of two even-label SL₂ level-3 categories. His symbol Z there
means the even-label subcategory, not a Drinfeld centre.

## Failure of all-n braid surjectivity already at n=2

Write r₁,r_X for the braiding scalars of X⊗X in Fib on its two
simple channels. On V⊗V the four scalars are
r₁², r_X², r₁r_X, r_Xr₁. The latter two coincide.
The two mixed summands A,B are distinct simple objects.

The native B₂ is infinite cyclic. Every element of its group-algebra
image is a linear combination of powers of c_(V,V), so acts by the
same scalar on A and B. The projection onto A, which acts by 1
on A and 0 on B, is absent. Thus ℂ[B₂]→End_C(V²) is not surjective,
although End_C(V²)≅ℂ⁴. No explicit choice of r₁,r_X is required.

This contradicts the all-n assertion of Martirosyan–Wenzl
2510.09922v1 Theorem 5.10 under that version's Definition 1.4 at k=−2.
The definition only fixes the fusion rules. The source's eight-dimensional
B₄ module does not exist at this level: Λ₁+Λ₂ is outside the alcove.
A non-symmetric ribbon structure alone does not repair this missing case.

## Independent ordinary-tensor-equivalence obstruction

Global dimension here means the sum of simple squared norms,
independent of a pivotal structure. For C it is (1+φ²)²=5+5φ>5.

For the native quantum G₂ semisimple quotient with q²=z a primitive
tenth root, the four simple quantum dimensions are
1, −1, 1−p, p, with p=z+z⁻¹ and p²−p−1=0.
Their squared sum is 5, for every primitive tenth root.
Consequently C is not even ordinarily tensor equivalent to one of these
quantum quotients. The mixed Fib⊠Yang–Lee product has global dimension 5;
the two equal-factor products have different global dimensions.
Changing pivotal structure does not remove the obstruction.

Exact coefficient controls use ℤ[z]/(z⁴−z³+z²−z+1).
Since z⁵=−1, the seven-dimensional circle reduces to −1.
The two other dimensions from MW Eq. (1.7) reduce to p and 1−p:
p=(1+z)(1−z³)/(1−z⁴) and
1−p=z(1+z³)(1+z²)/((1−z⁴)(1−z³)).
The denominators are nonzero at primitive tenth roots.
Cross-multiplication identities and squared sums were checked exactly;
these controls are not Lean proofs of category existence.

## Source and native construction evidence

- MW 2510.09922v1 original G2Tensor.tex: Definition 1.4, Lemma 1.5,
  Theorems 5.10 and 6.4, Eq. (1.7). The broad finite reconstruction
  assertion does not list k=−2 among its exceptions.
- Rowell 0710.1621v3 original GrUnit2.tex, §3.2: the ℓ=10 fusion
  rules are those of two positive Fibonacci even-label factors.
- Ostrik math/0203255 original two.tex, §2.5:
  both rank-two categories exist, with simple dimensions φ and 1−φ;
  the positive one is the even-label SL₂ level-3 category.
- Tau Ceti f98bd9c3 Braid/Basic.lean:
  BraidGroup 2, sigma, exponentSum_bijective_two and presentation lift.
- PivotalSpherical §§6.1–6.4 at roadmap main 8cfa2e6e:
  pivotal-independent squared norms, global dimension and Deligne products.
- QuantumGroupsAtRootsOfUnity §§2.3, 9.2–9.5, 10.1–10.2:
  native ribbon quantum quotients, rank-one construction and fusion rules.

No local Lean/Lake/Python, no PDF/image viewing and no claim of a
completed formal counterexample. This is a source-backed mathematical
witness and a specification for its native construction.

## Effect on the full contribution goal

Keep the full G₂/G₂,k scope. Build the small-level products and their
braid representations as actual examples and classify their factors.
Do not replace this by a generic-only theorem or silently assume
all-n braid surjectivity. The regular-level reconstruction must verify
its actual path/eigenvalue hypotheses; small-level classification
must include every fusion-rule realization rather than only the
mixed quantum example.

The polynomial recognition/deformation theorem in #6755 does not use
these finite reconstruction assertions. Its generic normalization
comparison remains a separate construction target. Revise the scope
wording that describes MW as a blanket classification supplier.

Prepared aided by Muse Spark and Codex.
