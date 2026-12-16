# Small-level G₂ fusion-rule controls and source corrections

Using the published short-fundamental truncation rule in MW
2510.09922v1 §1.5 and the native SL₂ even-label rule, the following
integer generator tables match entry by entry:

| k | G₂ labels | SL₂ even labels | SL₂ quantum order ℓ |
| --- | --- | --- | --- |
| −1 | 0,Λ₁,2Λ₁,Λ₂,Λ₁+Λ₂ | 0,6,4,2,8 | 11 |
| 3 | 0,Λ₁ | 0,2 | 5 |
| 6 | 0,Λ₁,2Λ₁,Λ₂ | 0,4,2,6 | 9 |

The corresponding change-of-basis determinants of 1,V,… are −1,1,−1.
Thus these powers give integral bases of the three based rings; once
the source and target rings are constructed, the generator-table match
extends to every product. This is not a categorical recognition proof.

At k=−2 the same cyclic determinant is zero. The V adjacency matrix
alone does not determine the full based ring; its A/B products require
the full quantum or Rowell product comparison. The actual ring is
recorded in G2_SMALL_LEVEL_RECONSTRUCTION_COUNTEREXAMPLE.md.

The control source is check-g2-small-level-rings.cjs. It uses only
small integer tables and determinants, with no Lean/Lake/Python.

## Parameter convention correction

MW's paragraph before Lemma 1.5 explicitly defines SO(3)₇ as a
four-object category with classical dimensions 1,3,5,7 and vanishing
dimension label 9. Its SL₂ quantum order is nine.
Rowell 0710.1621v3 §3.2 identifies the G₂ ℓ=11 ring with the
five-object even-label SL₂ category at quantum order eleven.
MW Lemma 1.5(c)'s SO(3)₁₁ phrase therefore cannot use the same
subscript convention as its SO(3)₇ paragraph. Use the explicit
even-label tables above instead of propagating this ambiguous label.

## Published text versus discarded TeX notes

The original G2Tensor.tex ends its document at line 2046. It contains
additional draft mathematical notes after that marker. Those notes
are not part of the published statements and are not source evidence
for a classification theorem. The table controls above use the actual
§1.5 short-fundamental rule, not the discarded cubic-dimension notes.

## Categorical recognition remains separate

The original Ostrik Theorem 2.1 proof prints θ+θ⁻¹=n d.
Direct expansion of (1+θd²)(1+θ⁻¹d²)=1+d² and d²=1+n d
instead gives θ+θ⁻¹=−n d. The proof's absolute-value contradiction
for n≥2 is unaffected; actual rank-two ribbon parameters need the
correct sign. In the chosen F matrix the braiding scalars are
r₁=λ²,r_X=λ with λ²+aλ+1=0 and a²+a=1. Eliminating a gives
Φ₁₀(λ)=λ⁴−λ³+λ²−λ+1=0. The twist is λ⁻², in agreement with
the corrected Gauss-sum relation.

The full G₂ reconstruction draft now has eighteen sections and keeps
generic, regular finite and all small-level cases. Its rank-two normal
form and nondegenerate-subcategory decomposition are explicit native
targets. The rank-four and rank-five SO(3) recognition still requires
the actual Tuba–Wenzl/power-presentation construction; a table or
dimension match cannot supply this theorem. Original math/0301142v3
and its appended erratum have now been read at the relevant passages.
The source classifies full O(N), not SO(3) directly. The draft constructs
the rank-three extension with Rep(C₂), its determinant and bosonic
braiding, then applies the corrected BMW/diagonal reconstruction and
restricts to the prescribed even sector. It retains the Θ⁻¹ correction
and the Θ=±1 hypothesis needed before rescaling the diagonal braiding.

Prepared aided by Muse Spark and Codex.
