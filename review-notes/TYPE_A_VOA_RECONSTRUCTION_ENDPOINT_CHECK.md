# Finite type-A VOA reconstruction: source endpoint and scope checks

Continue the full tensor-category roadmap goal. This is source preparation
for the VOA realization scope not covered by TypeAFusionReconstruction #6695.
It is not the general infinite/nonunitary SL_N reconstruction theorem.

## Primary source and exact scope

Thomas Creutzig, Terry Gannon and Jinwei Yang, *Classification and VOA
reconstruction of braided fusion categories of type sl_N*, arXiv:2611.41450v2.
The arXiv API reports publication 2026-11-30 and update 2026-12-09.
The original source archive contains `Type_A_reconstruction.tex` and
`00README.json`, with no figure files. Sections 3.1 and 4.2–4.3 were
read in actual TeX, not inferred from a rendered image or secondary review.

The ordinary-module category O_(u,v)(sl_N) has level k=−N+u/v,
u≥N and gcd(u,v)=1. Source Theorem 3.1.2 identifies it with the
specified ribbon quantum category. Theorem 4.3.2 constructs a
moderately rational VOA with **braided** equivalent ordinary modules
when gcd(v,uN)=1. Moderately rational permits a lower-bounded integer
grading rather than CFT-type. The final discussion of even-N general
ribbon reconstruction is an expectation; it must not be promoted to
the proved general braided theorem. The pointed conformal-flow
construction is a separate concrete ribbon target.

## An actual endpoint mismatch in the displayed induction

In `reconsection`, the source chooses a prime p>u,N and defines

t≡u⁻¹N (mod p),  n_i≡(−1)^(t+i) i u (mod p), 1≤i≤t,
C_i=O_(n_i+n_(i+1),p)(sl_(n_i)).

It says n_t=N and C_t=O_(u,p)(sl_N). The first identity holds,
but n_(t+1) is not defined in the stated range. Extending the same
formula gives n_t+n_(t+1)≡−u, not +u. This is a problem with
the displayed construction, not a counterexample to the realization theorem.

Concrete valid input: N=2, u=5, v=7, p=17. Then p≡v (mod uN),
p>u+N and gcd(v,uN)=1. The source gives t=14, n_t=2 and the
extended n_(t+1)=10, hence C_t=O_(12,17)(sl_2). This category
has eleven simple objects, while the intended O_(5,17)(sl_2)
has four. The endpoint cannot be silently identified by a braided
equivalence. A stronger prime-size choice alone does not fix the sign.

## A repaired arithmetic target

For u>N, choose p>u+N in the same progression, and put

t≡−u⁻¹N (mod p), 1≤t≤p−2,
n_i≡(−1)^(t+i+1) i u (mod p), 1≤i≤t+1,
with representatives 1≤n_i≤p−1.

Prove the positive bounds, nonzero residues and coprimality, then

n_t=N, n_(t+1)=u−N, n_t+n_(t+1)=u,
n_i+n_(i+1)≡(−1)^(t+i)u (mod p),
(n_i+n_(i+1))+(n_(i+1)+n_(i+2))≡0 (mod p),
2n_1+n_2≡0 (mod p).

The endpoints now give exactly O_(u,p)(sl_N), and the pairwise
congruences retain the gluing/base-case conditions used by the source.
For the concrete input above the repaired t is 3 and (n_1,n_2,n_3,n_4)
is (12,10,2,3). Handle u=N separately by the unit category; intermediate
n_i=1 needs an explicit rank-one/unit-category convention and proof,
not an application of a theorem stated only for sl_N with N≥2.
These are arithmetic construction targets; the VOA gluing and
level-rank equivalences must still be built with their actual hypotheses.

## Roadmap construction queue

1. Verify the existing canonical VOA's integer/lower-bounded grading
   interface. Supply a moderately rational specialization in the same
   PR if the native category assumes CFT-type or nonnegative grading.
   Preserve all-mode identities and actual ordinary-module weight spaces.
2. Specify the admissible affine ordinary-module/quantum correspondence
   with its u,v,N parameters, labels, S/T conventions and twist maps;
   reuse quantum tilting and finite type-A reconstruction suppliers.
3. Construct principal W-algebras via the actual BRST/Drinfeld–Sokolov
   complex, their simple quotients and the coprime u,v≥N rationality
   target. This cannot be replaced by an abstract category with the
   desired fusion ring.
4. Build the left/right W-subcategory equivalences and their ribbon
   distinctions, the actual diagonal condensable algebra and local
   modules of the two-W gluing theorem. Normalize its pair-label Hom
   formula in original TeX before copying the rendered expression.
5. Build level-rank duality with its pointed metric-group factor,
   condensable algebra, reversed-braiding direction and coprimality.
6. Reuse the lattice VOA/pointed category realization and build the
   moderately rational extension/local-module theorem for the
   specific algebras, including the diagonal cancellation step.
7. Prove the repaired finite arithmetic induction and its positive
   rank/unit cases, giving the full braided VOA realization theorem.
8. Specify the pointed conformal-flow change of conformal vector and
   induced twist. Do not assert general even-N ribbon realization
   merely from the source's expectation.

The existing main VertexOperatorAlgebrasAndTensorCategories roadmap was
searched specifically for moderately rational, W-algebra, admissible and
reconstruction terms. Its foundational Zhu/intertwiner/module work is
relevant; this targeted text read is not an exhaustive absence proof for
all roadmaps or unmerged PRs. Complete that ownership survey before
publishing a new charter. No existing EGNO ledger coverage or proof
count is changed by this source-preparation note.

## Published charter and additional primary-source checks

[FiniteTypeAVOARealization #6778](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6778),
initial head 5ef84940747c53dfcfceaafe194a8dbdfba1ed2e, expands the queue into
15 sections, plus AffineLieAlgebras §§A6.5–A6.6 and canonical VOA
§§10.4–10.6 in the same PR. The existing VOA supports lower-bounded
integer grading; no carrier is rebuilt. The moderate predicate follows
module/C₂ definitions, avoiding an implicit foundation cycle.

Original TeX `gluetwowalgebra` lines 1254–1263 writes
gcd(λ,ν)=gcd(λ′,ν′) on weight labels. The charter requires canonical
pair-label equality and the induction/rotation-orbit proof. It explicitly
exchanges u,v in the right-W normalization rather than copying a formula
without checking its labels.

Read Arakawa 1211.7124v3 Main Theorem (coprime u,v≥N), CKM
1906.00119v2's HKL/finite-sum extensions, and 1705.05017v2's
extension/local-module interface in original TeX. The algebra-to-VOA
bridge requires injective unit, trivial twist and verified vertex tensor
structure. Regularity, C₂ cofiniteness, self-contragredience and exhaustive
ordinary-module comparison are separate targets. The regular extension
theorem retains nonzero categorical dimension and invariant pairing.

Diagonal cancellation has actual ribbon matching on cancelled factors;
the type-A induction must prove it before extension. Pointed conformal
flow does not grant a generic change of a nonpointed ribbon structure.
Laber–Mason, Ostrik–Sun and Arakawa–van Ekeren are cited target sources;
their complete original proofs were not independently read in this batch.

Current head bc6a4c261a3ed852a113264d1dd8bb7bcb3b36e5 adds 113
explicit canonical definition headings with a reversible statement-text
check, native lattice citations, and separates a consumer-status sentence
from Needs to remove the observed analytic cycle. The previous sections
job had 13 unmerged references, four native references and that cycle,
plus 76 existing VOA missing-Needs warnings; current CI is pending.

Laber–Mason 1308.0557v1 was subsequently read in original TeX:
the shifted Virasoro proposition and lattice regularity proof. Its
proposition uses ω_h=ω+L(−1)h and gives L_h(n)=L(n)−(n+1)h(n).
A later lattice paragraph writes a minus but continues with the same
minus h(0) weight formula; the charter follows the proposition's
consistent plus convention. Its regularity proof uses identical weak
actions and then the explicit shifted lattice weights. The charter now
requires that direct comparison, not a conformal-VOA isomorphism that
would incorrectly have to preserve the changed conformal vector.
Ostrik–Sun and Arakawa–van Ekeren remain cited sources without a full
independent original-proof read in this batch.

Static controls: 15 unique sections/Needs paragraphs, 29 manually audited
local edges, no local cycle, three exact arithmetic controls. Two native
ZMod signatures are admitted; exact-head CI was in progress at publication.
This is a specification, not a VOA proof or completed formalization.

Prepared aided by Muse Spark and Codex. No Lean/Python execution or
PDF/image inspection. The repaired arithmetic is not a completed VOA proof.
