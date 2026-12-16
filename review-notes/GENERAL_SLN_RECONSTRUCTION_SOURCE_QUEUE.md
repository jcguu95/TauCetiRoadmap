# General nonunitary SL_N reconstruction: source and construction queue

Keep the full tensor-category contribution goal active. The finite Verlinde
charter #6695, unitary infinite SU(d) charter #6723 and finite VOA charter
#6778 are published distinct scopes. None is the general semisimple complex
SL_N fusion-semiring categorification theorem. The accessible/compact
reconstruction charter #6785 now has a complete published follow-up; it does
not remove the general SL_N gap either.

## New original-source evidence

Neshveyev–Yamashita, arXiv:1305.6949v2, original `tqa.tex`, SHA-256
f225c12e4e4af094cc93f4c30991f1785984ec36feeeb9e8faccc3115b4e8d13,
was downloaded as a small gzip-compressed TeX source, not a PDF or archive
of figures. Read its introduction, §4.2's cyclic cocycle and realization
parameter, Remark 4.4's braiding obstruction, and the KW bibliographic entry.

The introduction restates the general complex classification with parameters
(κ,δ), modulo simultaneous inversion, satisfying
κ^(N(N−1)/2)=δ^N and with κ not a nontrivial root of unity. It presents
the model Rep(SL_q(N))^ζ with κ=q² and δ=ζ⁻¹q^(N−1), ζ^N=1.
This is an independently read original NY passage restating KW, not an
independent check of the original KW theorem/proof. NY warns about a
normalization mistake in KW Proposition 5.1 and refers to another source;
Jordans separately flags Proposition 5.2. Do not collapse these reports into
one verified erratum or identify their twist invariants without comparison.

For q>0, NY constructs compact models using a tuple
(τ₁,…,τ_(N−1)) in μ_N^(N−1), with
Θ(τ)=∏_(i=1)^(N−1) τ_i^(−i). Its actual cochain calculation has the
inverse sign. This compact-model statement is not a construction for every
arbitrary complex q. A fiber functor and a braiding are different data.

Remark 4.4 proves that the twisted compact representation category has a
braiding exactly when ζ²=1: ζ=1, or ζ=−1 with N even. The proof compares
an assumed quasi-R matrix to the ordinary R matrix, constructs the invariant
cochain F, identifies its coboundary with Φ₃₂₁Φ, and uses the KW classification
to exclude a nontrivial squared cyclic class. Thus it has a reconstruction
prerequisite; it is not a free scalar hexagon calculation. At ζ≠±1 the
compact realization still exists and generally is not braided. Ordinary
FRT reconstruction cannot be used to construct these unbraided models.

The original KW source is identified as *I. M. Gelfand Seminar*, Advances
in Soviet Mathematics 16, Part 2 (1993), 111–136. Public searches in this
continuation found bibliographic records and later references but no
independently readable original TeX. Do not claim that it was read or that
its absence is proved. Do not view a PDF to bypass the user's constraint.

## Full ordered construction queue

1. Define the actual SL_N based semiring using dominant weights, finite
   supports and tensor multiplicities. Separate the marked fundamental
   object, its dual/diagram automorphism and the N=2 boundary. Build the
   classical q=1 representation carrier independently of generic q.
2. Survey main and open PRs for all generic highest-weight, Schur–Weyl,
   determinant and complex Hecke trace suppliers. Main
   GenericQuantumGroupTensorCategories §§0.1–0.2 supplies generic module
   carriers and labels, not arbitrary fusion-semiring categorification.
   TypeAHeckeAlgebras §§1.1–1.3 and 2.1–2.2 supplies native algebras,
   blocks and trace radicals; positive-only trace targets do not supply
   nonunitary categorical trace comparisons.
3. Obtain an independently readable primary general reconstruction proof
   or a sufficiently explicit restatement with all hypotheses and maps.
   Keep NY/Jordans restatements attributed until this is complete.
4. Extract the two-channel endomorphism/idempotent and actual Hecke
   generators from the category's fusion semiring. Prove the braid and
   quadratic relations and all nonzero scalar denominators; do not assume
   an input braiding on the category being reconstructed.
5. Compare the three parameter conventions: native T, g=qT, κ and the
   determinant transport δ. Track source inversions and diagram reversal.
   Derive κ^(N(N−1)/2)=δ^N on actual determinant morphisms. Do not use
   a unitary norm or identify this δ with Jordans's twist by name.
6. Prove the complete complex Hecke kernel and tensor-power commutant
   comparison. Construct the actual split simple blocks and multiplicity
   spaces, not only numerical dimensions or a positive Markov trace.
7. Construct determinant insertion/removal morphisms and mixed-degree
   Hom spaces, including degree congruence modulo N. Prove reduction,
   all relations and choice-independent bases. An End(X^n) comparison
   by itself is not a tensor-category equivalence.
8. Build the generated additive/Karoubi category and its full faithful
   tensor functor to the concrete q model. Prove essential surjectivity,
   dual comparisons and every associativity/unit diagram. Retain all
   complex parameters, not only q>0 or finite truncated rules.
9. Construct every cyclic associator twist and its gauge maps. Identify
   changes of marking and parameter inversion through explicit tensor
   equivalences; prove the converse parameter distinction theorem.
10. Transport and classify braidings on the reconstructed categories,
    including the squared-class obstruction and the actual quasi-R
    hexagons. Record exactly which conclusions require the general
    classification and which hold in the compact q>0 specialization.
11. Connect the q>0 models to NY's central extension/cochain construction
    and compact Hopf-star realization with its actual fiber functor.
    Preserve Θ's inverse sign, classical q=1 and unbraided twists.
12. Publish the general charter only with precise same-PR missing
    suppliers, native prototypes and source/parameter controls. Keep
    finite VOA reconstruction and unitary recognition owned by their
    existing charters rather than duplicate or substitute them.

This is source-backed construction work, not a new theorem proof or
published general reconstruction charter. No local Lean/Lake/Python,
heavy computation or PDF/image inspection was used.
Prepared aided by Muse Spark and Codex.

## Original correction source and published follow-up

Pinzari–Roberts arXiv:1007.4480v2, `Braiding_final.tex`, SHA-256
b8ed68250d6c0ff9fad2069dc25fc4b0460fcf15e8de994d4c09c33645d819ef,
was read at §3 and the final characterization section. The explicit
§3 generator satisfies h²=(1−κ)h+κ, not the native g²=(κ−1)g+κ.
In the compared ordered-basis model h=qT⁻¹ while g=qT. The final
section's introductory generator expression must therefore be compared
against the explicit relation/operator rather than copied by name.
The general vector-space/dual-basis computation gives the preferred
h-block scalar q^{N(N−1)} and the untwisted contraction q^(N−1).
The subsequent star-category relations have separate hypotheses.

This source correction was applied to the existing unitary charter
#6723 in commit 0fb6812d: the all-twist scalar shortcut is replaced
by the actual inverse-generator, word-order and cyclic-phase adapter.
Exact-head validate and sections passed; build remains in progress.

The full queue now has the sixteen-section published follow-up
[SLTypeTensorReconstruction #6789](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6789),
with the complex model supplier GenericQuantumGroupTensorCategories
0.3 in the same PR. Its two native algebraic signatures remain admitted
and uncompiled. Static checks found sixty internal edges, no cycle and
no missing checked supplier sections. The full original KW proof was
not independently inspected; reconstruction is a target, not a completed
formalization or proof-verification claim. The preparation history above
is retained, and other tensor-category scopes remain part of the active goal.

The first sections check passed but an audit of the checker source found
that unknown names beginning with acronyms can be unread: the ordinary
unknown-name regex requires an initial capital followed by lowercase.
Commit 04c6b6f8 qualifies both unitary-supplier Needs paragraphs with
TauCetiRoadmap.SUTypeUnitaryReconstruction. The independent static
reader also now handles that prefix. Green CI does not establish
dependency completeness when the relevant references were never read.
The corrected exact-head sections check now reports precisely the six
unmerged #6723 references, with no cycle or other format finding. This
matches the independent source-reference audit and verifies the correction.
