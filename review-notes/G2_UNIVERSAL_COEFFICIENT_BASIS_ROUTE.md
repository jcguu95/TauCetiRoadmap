# G₂ universal-coefficient basis route

This is a construction/proof plan for the full arbitrary-ring one-colour
basis theorem, not a generic-only replacement, a completed Lean proof or
a certified identification of graphical relations.

## Reusable descent lemma

Let A → K be an injective ring homomorphism into a field, H an A-module,
and (d_i) an A-spanning family. Suppose an A-linear map H → M into a
K-vector space sends (d_i) to a K-linearly independent family.
Then (d_i) is an A-basis: a finite relation Σ a_i d_i=0 maps to a K-linear
relation, so all images of a_i vanish; injectivity forces a_i=0.
This does not assume that H is torsion-free or flat beforehand.

For a diagram presentation over A with fixed graph generators and A-linear
relations, prove the actual presentation comparison
R⊗_A H_A(m,n) ≅ H_R(m,n) for every A-algebra R.
Tensor products are right exact: the image of the scalar-extended relation
module is exactly the R-span of the specialized generating relations and
their diagram contexts. Prove this equality, including tensor-ideal
contexts, rather than presuming a flat base change.
An A-basis then gives an R-basis for arbitrary R, including nonflat R.
Finite-freeness additionally requires a finite indexing family.

## Application to the polynomial G₂ model

Take A=ℤ[x]. Define the one-colour presentation universally, with the
circle, bigon, triangle, square and pentagon coefficients in the source
preparation. Prove that its monic local reductions span by irreducible
graphs, using a decreasing vertex/edge complexity and the precise
embedded-face conditions. Prove that the irreducibles are exactly the
stated non-elliptic boundary graphs; this identification is a target.

Construct the graph functor to the existing localized two-colour spider
over K=ℚ(q), x↦q+q⁻¹, colouring every edge by the first fundamental colour.
Verify the actual S₁/S₃/S₄/S₅/S₆/S₇ graph relations, cyclic boundary flags,
duality and signs; verify which extra rules cannot apply to these graphs.
Establish that each non-elliptic one-colour graph maps to a distinct
irreducible basis graph of the supplied spider. Its confluence theorem
over K is applicable because both localized coefficients are nonzero.
The polynomial map ℤ[x]→ℚ(q) is injective: a nonzero polynomial of degree
n has a nonzero top Laurent coefficient at qⁿ after substitution.

The reusable lemma then proves universal A-linear independence.
The presentation comparison, at x equal to any chosen element of any
commutative R, proves the full R-basis theorem without inverting a
coefficient in R. For finiteness use the generic fundamental-representation
comparison over ℂ(t), q=t⁶, of SpidersAndWebs §7.3: the independent graph
family lies in a finite-dimensional Hom space. Construct the coefficient
extension and the resulting finite indexing set explicitly.

Suppliers: SpidersAndWebs §§0.1–0.3, 7.1–7.3 at
b987d2344e85fca1b5f226cd8c2f3bd4281b8d02; native module bases, free modules,
tensor products and quotient modules. The scalar-extension/descent lemma
belongs with the presentation foundations; the one-colour comparison
belongs with the rank-two spider, not as an unstated demand on a supplier.

## What this resolves and what remains

It supplies the missing logical passage from generic independence to
arbitrary-ring freeness, provided the spanning and graph/subbasis
comparisons are constructed. It does not use the inconsistent adjacent-
pentagon equality printed in the fetched Kuperberg TeX; the corrected
localized spider supplies the generic independent family.
It does not independently correct that original equality or prove all
its critical pairs.

The still-required work is the precise embedded-graph reduction API,
all selected relation comparisons and the irreducible/subbasis identification.
G₂ recognition uses the named small-box bases and its separate
division-free coefficient argument. Quantum braiding normalization,
root-of-unity tilting comparison and coherent deformation limits remain
their own targets. An unpublished tilting citation is not a supplier.

**Negative control.** Generic dimension alone is insufficient:
H=A·f⊕(A/(x))·g has generic dimension one over ℚ(x), but at x=0 over ℚ
has dimension two. The family {f} is generically a basis and is not
A-spanning. Both hypotheses of the descent lemma matter.

Prepared aided by Muse Spark and Codex.
