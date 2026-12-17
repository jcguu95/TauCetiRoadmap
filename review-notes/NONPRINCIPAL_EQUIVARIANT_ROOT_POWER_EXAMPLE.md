# A concrete nonprincipal equivariant root-power example

This is the mathematical check behind CoalgebraProjectionCocycleDeformations
§4.3 in [PR #6854](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6854).
It is a derived worked specialization, not a theorem copied from
Ardizzoni–Beattie–Menini and not a Lean proof. It does not resolve the
general ambient-group lifting bridge.

## The actual group and YD module

Let k have characteristic zero and contain a primitive fifth root ζ.
Let N=(C25)³ with generators g₁,g₂,g₃. Let t of order three rotate them,
and set G=N⋊⟨t⟩. On V=kx₁⊕kx₂⊕kx₃ set
g_j⋅x_i=ζ^(δ_ij)x_i and t⋅x_i=x_(i+1), indices cyclic.
Give x_i coaction g_i⊗x_i.

The diagonal operators have order dividing five, hence satisfy g_j²⁵=1.
Conjugating the jth diagonal operator by the cyclic permutation gives
the (j+1)st operator. This checks the semidirect-product relations.
The group-form YD identity is δ(h⋅x_i)=h g_i h⁻¹⊗h⋅x_i:
it holds for g_j because N is abelian, and for t because t g_i t⁻¹=g_(i+1).
Thus it holds for the actual G action, not merely for its restriction to N.

The braiding is c(x_i⊗x_j)=ζ^(δ_ij)x_j⊗x_i. Consequently the Nichols
algebra is the braided tensor product of three rank-one Nichols algebras,
R=k[x₁,x₂,x₃]/(x₁⁵,x₂⁵,x₃⁵), with dimension 125. The PBW theorem is a
construction target, not inferred just from writing this presentation.

The realization over G is nonprincipal. Each degree g_i is noncentral,
since conjugation by t moves it. Moreover the N-character χ_i has
χ_i(g_i)=ζ but χ_i(g_(i+1))=1, whereas a character of G is invariant
under conjugation. No character of G can restrict to χ_i. Choosing a
different basis cannot make the noncentral coaction degrees central.

## A scalar cocycle that survives the ambient action

Choose a∈k. For 0≤u_i,w_i<5, define v(x^u,x^w)=0 unless every
u_i+w_i is 0 or 5. Otherwise define it as a^s, where s counts the
coordinates whose sum is 5. Extend k-bilinearly. For example:

| Inputs | Value |
| --- | --- |
| 1,1 | 1 |
| x₁²,x₁³ | a |
| x₁²x₂,x₁³x₂⁴ | a² |
| x₁,x₂ | 0 |

This is the convolution product of the three rank-one root-power
cochains. Cross-coordinate braidings are the flip, so the tensor-factor
cocycle computations separate. The rank-one calculation is the
root-power part of ABM's `pr: gamma(ai)`, using the corrected strict
Gaussian-binomial range recorded in the polynomial receipt. This step
requires that cocycle calculation; symmetry alone would not establish it.
The inverse is the product of the inverse rank-one cochains, hence uses
−a in place of a.

Every nonzero table entry has total weight ζ^(u_j+w_j)=1 for each g_j,
which proves N-linearity into the trivial module. The formula is symmetric
under cyclic coordinate permutation, which proves C₃-linearity. Thus v
is k[G]-linear. A separate fixed-coordinate cochain is not: t carries
the pair (x_i²,x_i³) with value a to a pair in the next coordinate with
value zero when a≠0. Averaging cochains is not used.

Use the generalized cocycle correspondence with H=k[G] and ξ=u_Hε
to extend v by
γ(r#h,s#h′)=v(r,h⋅s)ε_H(h′).
This constructs a cocycle on the actual ambient-group bosonization
A=R#k[G]. It does not extend each χ_i to a character of G.

## An independent Hopf presentation check

For each coordinate, the algebra with g_i²⁵=1,
g_i x_i=ζ x_i g_i and x_i⁵=a(1−g_i⁵) has the monic PBW basis
g_i^j x_i^m, 0≤j<25 and 0≤m<5. The compatibility needed to construct
the algebra is χ_i⁵=1, so the root-power right side commutes with x_i.
The coproduct Δx_i=x_i⊗1+g_i⊗x_i respects the root-power relation:
the vanishing intermediate q-binomial coefficients give
Δ(x_i⁵)=x_i⁵⊗1+g_i⁵⊗x_i⁵=a(1⊗1−g_i⁵⊗g_i⁵).

Take the tensor product of these three Hopf algebras and its smash product
by the cyclic factor-permuting C₃ action. Equal root parameters are
essential for that action to preserve the relations. This gives precisely
the presentation required for A^γ, with commuting different x_i and the
unchanged group action and coproduct. It checks the consistency of the
target without claiming an exhaustive lifting classification.

The group order is 3·25³=46,875. The Hopf algebra dimension is
3·(25·5)³=5,859,375, an odd number. If a≠0, the root-power right side
is nonzero because g_i⁵ has order five and distinct group basis elements
are independent.

Finally, in the deformed splitting datum,
ξ_v(x_i^m,x_i^(5−m))=a(1−g_i⁵). These values act trivially on R,
because each g_i⁵ acts by ζ⁵=1 on every generator. The projection τ
kills (1−g_i⁵) times a PBW monomial, so the coinvariant product is still
the associative truncated-polynomial product. The cocycle is nonzero
when a≠0; its values need not be central in k[G]. This is a concrete
check of the distinction between action-triviality and ξ being trivial.

Author: Jin-Cheng Guu <jcguu95@gmail.com>; aided by Muse Spark and Codex.
