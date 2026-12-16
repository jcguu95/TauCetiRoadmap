# Geometric fusion functors and braid semisimplicity

Build the missing semisimplicity supplier for the full braid-localization
necessity theorem, while retaining arbitrary complex braided fusion
categories and arbitrary colors. This preparation specifies two independent
foundation/consumer charters. It is not a published roadmap or a proof.

## Primary text and versions

- Godfard, *Semisimplicity of conformal blocks*, arXiv:2507.06318v2,
  original `notes.tex`: Sections 2–5, especially the geometric braided
  functor definition, `fullfaithfulnesses`, `deformationtosemisimplification`,
  `semisimplificationstacks`, and `mainresult`.
- Godfard, *Hodge structures on conformal blocks*, arXiv:2406.07459v2,
  updated 2025-07-10T15:06:00Z, original `notes.tex`: Sections 2 and 5
  provide the independent functor/category construction, levels and
  full-faithfulness. Section 3's semisimplicity theorem is not an input
  to the semisimplicity proof.
- Simpson, *Local systems on proper algebraic V-manifolds*, arXiv:1010.3363v1,
  updated 2010-10-16T15:42:19Z, original `locsys.tex`, published in 2011:
  independently read the projective hypercover and bundle/connection
  descent statements and proofs in §5, `finiteindex`/`fiex` and
  `unibranch` in §8, and the harmonic-operator descent in §9. The arXiv
  source is not claimed byte-identical to the published journal version.
- Simpson, *Higgs bundles and local systems*, IHÉS 75 (1992), §§1–3,
  remains a primary dependency cited in the read Godfard text. Its full
  harmonic-metric existence and analytic proofs have not independently
  been read here. The stack-source checks do not discharge this limit.
- Wu–Zhang, *Harmonic metrics and semi-simpleness*, arXiv:2304.10800v1,
  original `HarmonicSemisimpleness.tex`, §2.1–2.3: independently read
  metric decomposition, the continuity path, openness, C¹ estimates,
  the spectral-projection contradiction and harmonicity/semisimplicity
  converse. The [existence route](HARMONIC_METRIC_CONTINUITY_SOURCE_CHECK.md)
  supplies explicit analytic targets and source corrections. This
  second source does not imply Simpson 1992 or Corlette 1988 was read.

All inspection used TeX; no PDF/image rendering or local Lean was used.

## Proof architecture without a circular Hodge input

```mermaid
flowchart TD
  K[Semisimple harmonic metrics and DD′ lemma] --> E[Canonical extension and polynomial tensor deformation]
  S[Projective hypercover and flat-bundle descent] --> E
  M[Twisted curve stacks and braid fundamental groups] --> F[Geometric braided functors and fusion categories]
  V[Finite sphericalization and Vafa monodromy orders] --> F
  E --> H[Apply deformation to geometric functors]
  F --> H
  O[Ocneanu rigidity of associator families] --> C[Constant braided equivalence class]
  H --> C
  C --> B[Colored pure braid representations are semisimple]
  F --> B
  B --> A[Full braid and image-algebra semisimplicity]
```

The Hodge-structure existence theorem for fusion functors is a downstream
application; using it to obtain braid semisimplicity would be circular.
The analytic theory starts with semisimple flat bundles, then builds
extensions and deforms arbitrary flat bundles to their semisimplifications.

## Foundation charter: local systems and tensor deformations

### 0.1 Flat bundles, local systems and semisimplicity

Use native smooth bundles, connections, differential forms, linear maps
and flatness. Reuse SmoothBundlesConnections B5.2's flat-frame,
fundamental-groupoid and monodromy dictionary and ComplexKahlerGeometry
§4.4's componentwise finite-rank assembly. Prove the remaining tensor,
dual and extension adapters against those equivalences. Semisimplicity
means semisimplicity of the finite-dimensional
monodromy module, not vanishing curvature or unitarity. Supply finite
extension filtrations and nilpotent block connection matrices.

Source: Godfard 2507.06318v2, Section 3; ComplexKahlerGeometry §4.3
and SmoothBundlesConnections B3/B4 provide the native bundle base.

### 0.2 Harmonic metrics and the canonical two operators

For a semisimple complex local system on a compact Kähler manifold,
construct a harmonic metric and the canonical D=D′+D″. State the
semisimple/reductive hypothesis and prove the metric existence theorem
with its analytic estimates, then independence of the operators from
metric choices. Establish flatness and compatibility with maps, tensor
products, duals and holomorphic pullbacks. The unitary case specializes
to the ordinary type decomposition; the general case is not reduced to it.

Source: Simpson 1992 §§1–2 as used in Godfard Section 3.1.
ComplexKahlerGeometry §§5.7,5.10,6.3 provide elliptic/Hodge foundations;
the bundle-valued harmonic and heat-flow estimates remain explicit
construction targets of this foundation.

### 1.1 The DD′ lemma and dg-category formality

Prove that a form killed by D and D′ and in the image of either is
DD′-exact. Pin odd-degree anti-commutation and forms outside their degree
range. Build the dg-category whose Hom complexes are forms in Hom(E,F)
for semisimple flat bundles, the D′-closed subcategory, and the cohomology
dg-category. Construct both quasi-equivalences with composition and tensor
compatibility; formality of a single scalar de Rham algebra is insufficient.

Source: Godfard `ddp` and the zigzag in Section 3.1; Simpson §3.

### 1.2 Nilpotent Maurer–Cartan extensions

Construct the dg-category of semisimple bundles with strictly upper
triangular extension forms η satisfying Dη+η∧η=0. Give the full
twisted differential on Hom and the degree-zero morphism equations.
Prove the extension-completion equivalence for the formality zigzag,
retaining filtrations, length, tensor products and duals.

Source: Godfard Section 3.2. A linear rescaling of η is not generally flat.

### 2.1 Canonical normalized representatives

For every flat connection ∇ construct its decomposition D+η with D
semisimple and D′η=0, using the extension equivalence. Prove uniqueness
in the precise underlying smooth-bundle/normalization convention, and
functoriality on flat morphisms. Give the relationship to cohomology
extension classes and the nilpotent filtration. Retain the actual gauge
comparisons when changing presentations.

Source: Godfard Section 3.3, `semisimplification`.

### 2.2 Polynomial, tensor-compatible deformation

Construct η_h from h[η] using the normalized representative, with
∇₁=∇ and ∇₀=D, flatness for every h∈ℂ, and polynomial degree bounded
by the extension length. Prove functoriality, sums, tensor products,
duals and pullback compatibility for the resulting functors. Do not
replace η_h by hη or independently choose decompositions in each degree.

Source: Godfard `deformationtosemisimplification`.

### 3.1 Smooth proper stack descent

Construct the projective simplicial hypercover used for a smooth proper
algebraic DM stack, its étale-surjective open locus and descent of smooth
bundles, connections, forms and natural maps. Specify refinements and
comparison with arbitrary algebraic maps from smooth projective varieties.
Use resolution of the relevant projective fiber products, not a claim
that the stack has a finite étale projective cover.

Source: Godfard Section 3.4 and Simpson §5, `fullresolution`,
`vbdescent1`, `vbdescent2`, and the following connection lemma.
ResolutionOfSingularitiesCharacteristicZero §5.5 supplies resolution
preserving the entire regular locus, but does not itself construct the
projective stack hypercover. The latter and the differential-geometric
descent are explicit targets here; SchemeAndStackFoundations §2.16's
cohomological descent for abelian sheaves is not their replacement.

### 3.2 Descended semisimplification and all parameters

Descend the canonical D+η and every η_h, prove semisimplicity descends
under the specified hypercover, uniqueness and compatibility with tensor,
dual and algebraic pullback. Prove polynomiality on the étale open locus
and its global descent. Do not assert every smooth proper DM stack is
Kähler or apply the DD′ lemma to it without the stated argument.

Source: Godfard `semisimplificationstacks`; Simpson 2011 Lemma 8.2
and the pullback comparison of §9.7.

### 4.1 Continuous monodromy families

Prove continuity of parallel transport on a fixed loop for polynomial
families of flat connections, reusing SmoothBundlesConnections B5.0's
compact-interval evolution and smooth parameter theorem. Clarify its
family-of-connections specialization there in the same PR, with
basepoint/flat-frame comparisons. Construct the corresponding continuous
matrix families for gluing, permutations and the associators extracted
from a geometric fusion functor. Connection coefficients being polynomial
does not mean the holonomy matrix is polynomial.

Source: Godfard proof of `mainresult`; the quantitative ODE/transport
lemmas are foundation targets, not a substitute for the tensor theorem.

## Consumer charter: geometric fusion functors and braid semisimplicity

### 0.1 Semisimple representation and image-algebra transfer

Reuse normal-subgroup restriction of finite-dimensional semisimple
representations from RepresentationTheory/InductionRestriction §5.2,
including native `TauCeti.Representation.isSemisimpleRepresentation_comp_subtype`.
Construct finite-index ascent with invertible index by averaging an
H-equivariant retraction over G/H; in characteristic zero the scalar is
automatically invertible. Neither G nor H has to be finite. For restriction
along a finite-index subgroup that is not normal in characteristic zero,
pass through its finite-index normal core K. In a general field, also
require [H:K] invertible for the ascent from K to H; [G:H] being
invertible alone is insufficient, as GL₂(𝔽₂) restricted to a unipotent
order-two subgroup shows. This extra ascent/core contract is not stated
in the inspected supplier's §5.2 or §5.3; add it there in the same PR.

Transfer semisimplicity to the faithfully acting finite-dimensional
image algebra by proving its Jacobson radical kills every simple
constituent, hence its faithful module, hence is zero. Consume
RepresentationTheory/SemisimpleAlgebras §0.1 and §2.1 for the radical
criterion and split matrix-block presentation. Do not assume a
subalgebra of End(Xⁿ) is semisimple. Reuse native Bₙ/PBₙ and its index n!.

### 0.2 Finite levels without a pivotal hypothesis

Construct the finite sphericalization of a braided fusion category and
its faithful braided realization, then apply Vafa to obtain a common
root order for monodromies of simple pairs. Descend these identities
faithfully. For unequal X,Y the operator is c_{Y,X}c_{X,Y}; writing
c_{X,Y}² without a structural identification is ill-typed. Do not assume
a pivotal structure on the original category.

Source: Godfard 2406.07459v2 Section 2.3; PivotalSpherical §6.8 and
BraidedFusionAndModularData §4.1 are the proposed suppliers to verify.

### 1.1 Twisted stable curves and tangent gerbes

Construct the proper smooth root stacks along boundary divisors of
the stable pointed-curve moduli, stacky markings and tangent-root gerbes.
Construct gluing, forgetting and permutation maps and all pullback
comparisons. Include the unstable point/Bμ_r conventions explicitly.
Use SchemeAndStackFoundations §§1.19,1.21,4.15 and StableReduction
§§3.3,3.6–3.10, after verifying the actual supplier statements.

### 1.2 Fundamental groupoids and level relations

Identify the relevant punctured/boundary mapping-class and colored braid
groupoids with the orbifold fundamental groupoids, then prove the root
stacks impose the r-th powers of the specified Dehn twists. Distinguish
punctures, boundary components, tangent sections and the output boundary.
Supply the van Kampen and gluing-path comparisons, not just an unbased
group isomorphism. Increasing the level has explicit pullback transport.

### 1.3 Flat-bundle realization on the stacks

Construct flat bundles from the finite-level monodromy representations
and their analytic/differentiable stack realization. Prove the functorial
pullback, tensor, dual and local finite-group comparisons needed for
gluing. The extension is controlled by boundary monodromy orders; this
does not assert finite image for the entire braid group.

### 2.1 Geometric braided functor data and coherence

For a finite simple-label set, specify each flat bundle N(μ;λ₁,…,λₙ),
the direct-sum gluing isomorphisms, unit/forgetful maps, dual-label
condition and permutation maps. Expand their repeated-gluing,
forgetting/permutation and unit coherence. Use actual bundle maps and
specified inverses. A sentence saying they are compatible is not the API.

### 2.2 Fusion-category extraction and full-faithfulness

Construct geometric functors from braided fusion categories through
colored tensor-power multiplicity spaces and construct the converse by
binary bundles and parallel transport between decompositions. Prove the
pentagon and hexagons, and full-faithfulness on equivalences and their
coherence through the decomposition complex. This is the independent
part of Godfard 2406.07459v2 Section 5, not its Hodge existence theorem.

### 3.1 Deformation of the full geometric functor

Apply the foundation's tensor/pullback-compatible deformation to every
bundle and structural isomorphism simultaneously. Prove the resulting
N_h satisfies all axioms and has the same binary fusion data and braiding;
give the low-arity/finite-level argument. Prove that the extracted
associators vary continuously and that no other structure is silently
changed in the family used by rigidity.

### 3.2 Rigidity of the associator family

Use the actual associator parameter scheme and gauge orbits from
OcneanuRigidity §§7.3,8.1,8.3 and characteristic-zero Layer 9 to prove
local constancy and constancy along ℂ. Section 7.3 identifies each orbit
with an irreducible component; finite, disjoint closed components then
give open-and-closed orbits on the complex point locus. Formal
rigidity or a finite list of equivalence classes alone does not prove
continuity of the family into a discrete quotient. Construct the
equivalences with the unit, braid and generator markings required by
the full-faithfulness theorem.

### 3.3 Colored pure-braid semisimplicity

Use full-faithfulness to identify N₁ with N₀ as geometric functors.
Hence every colored pure-braid multiplicity representation is isomorphic
to its semisimplification. Include all finite tuples of simple colors,
and only then pass to arbitrary colors by direct sums. The proof does
not use unitarity or a chosen pivotal structure.

### 4.1 Full braid and accessible-tower suppliers

Use finite-index ascent for PBₙ⊂Bₙ and the normal-subgroup theorem to
obtain the exact semisimplicity statements used by GRR. Construct matrix
blocks, central idempotents and invariant projectors in Aₙ. State the
kernel/representation compatibility needed by meridian contractions and
the maximal-simple-block growth proof. This supplies accessible towers;
it does not assume their growth theorem or localization necessity.

## Source controls required before publication

- Read the geometric functor extraction/fullness proofs in full and check
  the actual braid/stack conventions, including low arities.
- Independently inspect the Simpson harmonic and hypercover inputs, and
  specify their missing native analytic/descent library rather than
  calling the whole proof an application of Hodge theory.
- Verify exact supplier headings and all cross-dependency directions.
  The foundation is independent of fusion braid semisimplicity, and the
  consumer is independent of accessible towers and localization necessity.
- Check nilpotent curvature explicitly: for η=dx E₁₂+dy E₂₃−xdy E₁₃,
  the family hη has curvature (h²−h)dx∧dy E₁₃, whereas scaling the
  last term by h² gives a flat family. This local model tests flatness;
  it is not claimed to be the canonical compact-Kähler construction.

## Independently checked source contracts

### Stack descent is an explicit three-level construction

Simpson `vbdescent1` reduces a simplicial bundle descent datum to a
bundle E on Z₀, an invertible comparison on Z₁, and its cocycle on Z₂.
The degeneracy identity follows from the cocycle and invertibility.
The inverse construction identifies vertex pullbacks along edge paths;
two-dimensional simplices make that comparison independent of the path.
These maps, and morphisms commuting with them, are implementation targets.

The constructed hypercover has a dense étale-surjective open Z′⊂Z₀.
`vbdescent2` first descends E over Z′, then extends the comparison over
all Z₀ using Z′×ₓZ₀ and the cocycle; full faithfulness descends maps over
Z′. The next lemma descends a λ-connection by uniqueness on that dense
open. The source explicitly leaves analogous smooth-bundle, metric and
differential-operator statements to the reader: they need full targets
here, rather than being labeled already proved by that lemma.

`fiex` uses the finite-index condition, and `unibranch` establishes that
condition for the constructed hypercover of a connected geometrically
unibranched proper DM stack. Smooth stacks meet the local unibranched
hypothesis. Do not generalize the equivalence to every simplicial
projective object: the source gives an example where semisimplicity
of the total local system does not mean semisimplicity at level zero.
The finite-index part suffices for the (a)↔(b) semisimplicity comparison;
the polarizability equivalences also use the additional metric condition.

### Fullness reconstructs actual natural bundle maps

Godfard 2406.07459v2 §5, `subsectionbraidedribbon`, obtains maps on
standard disks from the multiplicity identifications
N(Dⁿ,μ;λ₁,…,λₙ)≅Hom(μ,λ₁⊗⋯⊗λₙ). A braided equivalence acts on these
Hom spaces and preserves the standard gluing maps and braid actions.
For an arbitrary labeled disk configuration choose an isomorphism to
a standard disk, conjugate the standard comparison, and prove that
two choices differ by a braid. Equivariance makes the conjugated map
independent of the choice. Every gluing is isomorphic to a standard
gluing, giving the required compatibility. This is not merely an
isomorphism of dimensions or a collection of unrelated vector maps.

For the ribbon case replace braids by framed braids. For the general
modular-functor extension, `subsectionlego` uses Z/B/F/S decomposition
moves and cites Bakalov–Kirillov §5.2.9 for connectedness. That larger
surface theorem is outside the braided-only consumer and remains a
separate source target toward the general modular-functor scope.

### Polynomiality has a concrete interpolation proof

In Godfard `equationeta`, the off-diagonal block η₀,d,h satisfies
Dη₀,d,h=−Σᵢη₀,i,hηᵢ,d,h, D′η₀,d,h=0, and
[η₀,d,h]=h[η₀,d,1]. Inductively the right side has degree at most d.
Interpolate at d+1 distinct complex values and use uniqueness of the
affine system to recover its coefficients. This proves degree ≤d;
it neither scales all blocks linearly nor claims polynomial holonomy.
The normalized-category description also says that every degree-zero
morphism is already flat for the semisimple D and intertwines η, which
is the explicit functoriality needed for structural bundle maps.

## Publication work remaining

1. Finish the local-system Kähler/DD′ source comparison and exact
   operators over native bundle APIs. The independently read Wu–Zhang
   continuity proof now supplies an existence route with eight explicit
   analytic targets; it does not supply Simpson's metric-independent
   D′/D″ identities. Preserve the primary-source limits on Simpson
   1992 and Corlette 1988 while finishing those comparisons.
2. Refine the paired nine-section
   [foundation draft](LOCAL_SYSTEM_TENSOR_DEFORMATIONS_CHARTER_DRAFT.md)
   and eleven-section
   [consumer draft](GEOMETRIC_BRAID_SEMISIMPLICITY_CHARTER_DRAFT.md)
   into definitive roadmaps, pinning every lowest-rung supplier and
   expanding the remaining analytic existence and stack realization inputs.
3. Add the missing finite-index ascent/core subsection to the existing
   induction/restriction roadmap in that same PR; reuse its native
   normal restriction and the existing radical/Wedderburn suppliers.
4. Verify every `Needs` edge against the chosen supplier head, including
   all unmerged suppliers, and prototype genuine native interfaces.
5. Publish the independent semisimplicity supplier before the full GRR
   necessity/compactness consumer. Its target scope remains arbitrary
   complex braided fusion categories; no unitary or pivotal hypothesis
   is introduced to shorten the proof.

Prepared aided by Muse Spark and Codex.
