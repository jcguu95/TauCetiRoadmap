# Skein recognition and deformation: contribution preparation

This preparation identifies new tensor-category targets beyond the interpolation categories in PR #6419 and the rank-two spider presentations on pinned main. It is not a published charter, a proof, a completed EGNO node match, or a claim that the underlying source is peer reviewed.

## Sources actually read

Snyder–Spencer, *Skein theory and deformations*, arXiv [2609.19329v1](https://arxiv.org/abs/2609.19329v1), was read in its original TeX source archive. The main text, bibliography and graphical macro definitions were read; no PDF or image was opened. Precise locators below use section numbers and original TeX labels, avoiding guessed theorem numbering. The companion JSON pins the text hashes and source lines.

Comes–Ostrik, *On blocks of Deligne's category Rep(S_t)*, [0910.5695v2](https://arxiv.org/abs/0910.5695v2), Definition 6.7 invokes Deligne (2007) §8.3 for restriction. This is an actual secondary use, not a direct read of Deligne §8.3. Deligne's 2007 paper appears in *Algebraic groups and homogeneous spaces*, TIFR Studies in Mathematics, pp. 209–273; it is distinct from *Catégories tensorielles* (2002).

The original Kuperberg *The quantum G₂ link invariant* (math/9201302) and Sikora–Westbury *Confluence theory for graphs* (math/0609832) were identified, but their originals were not read in this preparation. The Snyder–Spencer bibliography lists the root-of-unity tilting comparison of Ostrik–Snyder and a deformation project of Etingof–Snowden as work in progress. Those citations supply no available proof here. The newly identified arXiv 2610.00566v1 was not read and supplies no claim in this preparation.

## Existing owners and exact contracts

Main is pinned to `1d377aae8fb285661f6d6d6e51c14f77ce437937`.

- `SpidersAndWebs` §§0.1–0.3 own linearization, generated tensor ideals and pivotal presentations. §7.1 owns the two-colour G₂ spider; §7.2 owns localized confluence; §7.3 owns generic quantum comparison. These do not supply the new one-colour polynomial basis theorem or trivalent recognition.
- `DeligneInterpolationCategories`, proposed supplier PR [#6419](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6419), head `30018ba5cdc56415590f4f8aa4c865e1a3851d5b`, §§0.1, 1.1 and 2.1 own partition presentation, completion and the special commutative Frobenius universal property. This proposal is not on pinned main. The new reduced-generator presentation and deformation classification need additional targets.
- Use native `CategoryTheory.Mat_` and `CategoryTheory.Idempotents.Karoubi` for envelopes, native monoidal/ribbon/pivotal and linear structures for the ambient categories, and ordinary module maps for finite-projective lifting. No new bare proposition may stand in for any of these structures.

## Proposed target list

The labels below are preparation identifiers, not upstream section IDs. They give an acyclic ownership plan: common foundations, the Deligne branch, the G₂ branch, then parameter comparisons. Every target must eventually specify actual objects, maps, equations and supplier IDs.

### T01 Marked trivalent carriers and diagram evaluation

Construct finite-free R-linear pivotal categories with an object X, a symmetric self-duality s : X → X*, and a rotationally invariant τ : X ⊗ X → X. Every object is isomorphic to a tensor power of X. Finite-free means each Hom is finitely generated free, not that the category has finitely many objects. The first box spaces Hom(Xⁿ, 𝟙) have the specified diagram bases of ranks 1, 0, 1, 1. Generation is fullness of actual diagram evaluation; the ribbon version also permits braidings. Include associators, unitors and the pivotal isomorphism in the self-duality and rotation equations.

A marked functor includes an isomorphism F(X) ≅ X′ and compatibility with s and τ. A marked equivalence is stronger than an ordinary monoidal equivalence. Source: §2.1, the definitions preceding `def:rescaling`.

### T02 Integral rescaling and marked equivalence

For units u,v and a diagram D : m → n with V trivalent vertices, the coefficient is u^((m−n−V)/2)v^V. Prove parity, gluing additivity, horizontal additivity and inverse compatibility. Caps scale by u, cups by u⁻¹, τ by v and its rotation by u⁻¹v; a bigon scales by u⁻¹v². This gives ordinary equivalence after replacing (s,τ) by (us,vτ), not an unqualified marked equivalence. Source: §2.1 `def:rescaling`, `lem:rescaling`. Needs T01.

### T03 Nilpotent base change and deformation carriers

Define base change on actual Hom modules and monoidal operations. Over A=R[h]/(h²), a deformation retains a specified marked equivalence modulo h. Its equivalence relation permits rescaling by units u,v congruent to 1 modulo h. Prove nilpotent lifting for maps of **finite projective** modules; finite generation alone does not justify the source's isomorphism argument. Give the comparison to unmarked pivotal/ribbon deformations with **6 invertible**, and additive/idempotent completion with actual lifted idempotents. Source: §2.1 `lem:projectiveNakayama`, §2.2, EGNO Proposition 9.1.1 as cited there. Needs T01–T02.

### T04 Two-parameter Frobenius cobordism model

Construct Cob(R,a,b) with its specified commutative Frobenius structure, sphere εη=a, handle μΔ=b·id, and circle ab. It is symmetric, with trivial twist. Give the partition-tree basis B_π, including a deterministic left-association and crossing convention. For a unit z, Cob(R,a,b) ≃ Cob(R,za,z⁻¹b), with coefficient z^((n−m+T−P)/2); prove parity. Cob(R,t,1) is the raw special Frobenius presentation of Deligne's category; complete using the existing supplier. Source: §4, definitions and rescaling lemma. Needs T01–T02 and the partition supplier.

### T05 Reduced generator and the actual comparison functor

For a invertible, P=id−a⁻¹ηε is an idempotent, giving X in Karoubi and the decomposition strand ≅ 𝟙 ⊕ X. Construct the full category on Xⁿ. The operation D ↦ P_out D P_in is a linear boundary restriction, **not a functor**: composite restrictions insert an internal P absent from the restriction of the composite. The genuine functor from the trivalent presentation evaluates each generating edge with P, including internal edges. Its relations include circle ab−1, bigon (ab−2)/a, lollipop 0, trivial twist, symmetric crossing and H−I+a⁻¹(A−B)=0. Source: §4 `lem:bigoncheck`, `prop:StVersions`. Needs T04.

Boundary labels 0,1,2,3 are counterclockwise starting at the upper-right corner. A is the pairing {0,3}|{1,2}, B is {0,1}|{2,3}; I is the two-vertex tree with cherries {0,1} and {2,3}, H its 90° rotation. This reconstructs `twostrandid`, `cupcap`, `drawI` and `drawH` directly from their TeX coordinates, without viewing the diagrams. The crossing connects {0,2} and {1,3}, with the strand {1,3} over {0,2}.

### T06 Singleton-free basis and the t=0 distinction

Prove that singleton-free partitions index the reduced box basis. Distinguish boundary-only restrictions of B_π from the genuine images D′_π: expanding internal projections gives a unitriangular strict-refinement transformation. Construct both transformations, not just equality of dimensions. Set Sₜ=S(R,1,t). Its raw finite-free presentation exists at every t. The comparison to completed Deligne Rep(Sₜ) uses the unit t to transport Cob(1,t) to Cob(t,1); over ℂ it requires t≠0. Cob(1,0), Cob(0,1), Cob(0,0) are three distinct source models, and only Cob(0,1) is Deligne's raw S₀ model. Source: §4 `lem:reducedpartitionbasis`, `prop:StVersions` and the origin-tripling remark. Needs T05.

### T07 Sₜ recognition with marked basis data

Over a commutative ring with 2 invertible, specify box bases of ranks 1,0,1,1,4, the last basis ordered (A,B,I,crossing). Require the −1 rotation eigenspace to be free of rank one. Define t by circle=t−1 and coefficients H=y₁A+y₂B+y₃I+y₄crossing. If y₁ is a unit, construct the ribbon functor Sₜ(R) → (C,X,−y₁⁻¹s,−y₁⁻¹τ). Retain the sign and explicit marking. Prove twist/vertex coefficients become 1 and crossing equals inverse crossing from the given basis, not from ranks alone. Source: §5 `thm:StMain`, `eq:IequalsH`, `eq:crossing`. Needs T01–T02,T06.

### T08 Sₜ infinitesimal classification

Lift the specified basis and coefficients over ℂ[h]/(h²). Set t′=1+circle. Prove y₁′≡−1, hence −(y₁′)⁻¹≡1. Establish rotation²=id on the **given four-box basis** before using e₋=(id−rotation)/2; a general planar rotation has order four, so involutivity must not be inserted as an ambient axiom. Lift its image as a rank-one finite-projective summand. Apply T07 and nilpotent lifting on every Hom to get marked ribbon equivalence. The source corollary is for raw Sₜ at every t; transporting it to completed Deligne categories uses T06's separate condition. Source: §5 `cor:StMain`. Needs T03,T07. Coherent higher-order and formal inverse-limit comparisons are further actual construction targets, not automatic consequences of individual first-order equivalences.

### T09 One-colour polynomial G₂ presentation and basis bridge

Construct G₂(R,x) with circle d(x)=x⁵+x⁴−5x³−4x²+6x+3, bigon −(x+1)(x²−2), triangle x²−1, square −x(I+H)+(x+1)(A+B), and pentagon equal to the sum of five planar trivalent trees minus five planar tree/cap forests. Encode the five-term orbits by cyclic boundary labels. Define non-elliptic diagrams by no internal faces of size at most five. Source: §3 definition and following basis proposition.

The source asserts the basis theorem over **all commutative R and x**. Pinned SpidersAndWebs §7.2 instead has a two-colour presentation requiring q²−1+q⁻² and q+1+q⁻¹ invertible. A proof needs the original one-colour critical-pair reduction, or a valid integral comparison/descent theorem that preserves its full coefficient ring. Merely substituting x=q+q⁻¹ into that localized supplier is insufficient. This basis bridge is an unresolved prerequisite of the full polynomial model, not an already-covered theorem. Needs T01 and the graph/presentation suppliers.

### T10 G₂ recognition and first-order pivotal classification

Retain the named non-elliptic bases through five boxes (ranks 1,0,1,1,4,10), square coefficients a,b and pentagon coefficients e₁,e₂. If e₁ is a unit, construct the functor G₂(R,e₁⁻¹a) → (C,X,e₁⁻¹s,e₁⁻¹τ). Do not divide by a bigon coefficient: the source replaces that step with bc=2e₁b+2e₂+ae₂+e₁c after solving e₂=−1. In a first-order deformation, e₁′≡1 and x′=(e₁′)⁻¹a′ give a marking-preserving equivalence by the actual all-Hom basis/lifting theorem. Source: §3 `thm:G2recognition` and following deformation corollary. Needs T02–T03,T09, with the original polynomial-equation check still requiring direct Kuperberg evidence.

### T11 Quantum comparison with explicit parameter and root scope

For x=q+q⁻¹, d(x)=q⁵+q⁴+q+1+q⁻¹+q⁻⁴+q⁻⁵. This agrees with the pinned spider's circle, but **does not alone identify braidings or quantum parameters**. SpidersAndWebs §7.3 compares its variable q to the native quantum parameter √q. Construct the full generator/duality/pivotal normalization bridge before choosing an adapter to native quantum representations.

The source gives generic completion comparison and cites a work-in-progress tilting comparison excluding root orders {3,4,6,8,16,24}; it explicitly says the seven-dimensional representation is not tilting at q=±i. The full intended roadmap must build the tilting comparison with an available proof or an explicit new proof target. It cannot use the unpublished citation as a supplier, silently restrict the scope to generic q, or remove the exclusions. Needs T09–T10 and exact quantum/spider suppliers.

### T12 Ribbon parameter and coherent higher-order comparison

Keep x-deformation of pivotal structures separate from q-deformation of compatible ribbon structures. The source invokes Morrison–Peters–Snyder §8 for the q/q⁻¹ braidings. At q=±1, dx/dq=1−q⁻²=0; an infinitesimal q change can be invisible to x and remain visible to the braiding. Formal classification needs compatible markings/rescalings over all truncations and an actual inverse-limit category/functor construction. Source: §3 final remarks and §5 final remark. These are new targets; neither the scalar identity nor the first-order theorem supplies the coherent construction. Needs T03,T08,T10–T11 and a direct read of the braiding source.

## Readiness and next actions

T01–T08 have concrete source statements and proof outlines in the text actually read. The proposed Deligne supplier remains unmerged. T09–T12 have precise mathematical scope but unresolved original confluence, recognition-equation, quantum-normalization and tilting-source bridges. Preparation does not certify their proofs or source claims.

Before publication: check new reviewer feedback and open PRs; obtain direct original Kuperberg/Sikora–Westbury/braiding passages; resolve the polynomial basis and quantum parameter bridges; inspect the newer Deligne deformation source; assign exact upstream section IDs; then register an intention and publish a charter with native prototypes. Keep the full scope explicit while implementing the foundation and branches in dependency order.

The accompanying lightweight receipt checks the actual supplier headings, source labels, polynomial identity, rescaling parity/additivity, singleton-free basis counts, and elementary negative controls. It does not run Lean or verify recognition, diagram confluence, or deformation proofs.

Prepared aided by Muse Spark and Codex.

## Original-source follow-up

The [exact-snapshot receipt](skein-original-source-followup-20261216.json) supersedes the earlier original-access gaps: Kuperberg g2.tex and Sikora–Westbury confluence.tex were obtained and their recognition/normalization and G₂ confluence passages read directly. Only those text files were extracted. These are source-endpoint snapshots, not independently checked final journal editions.

Kuperberg uses A(circle), B(bigon), C(triangle), D₁,D₂(square), E₁,E₂(pentagon). Keep these distinct from the recognition theorem’s a,b(square). His equation B·C=2E₁B+2E₂+A·E₂+E₁C gives A=2B−2+C−B·C after E₁=1,E₂=−1 (g2.tex lines 393–404).

The adjacent-pentagon equality printed at g2.tex line 415 is E₂=E₁², contradicting E₁=1,E₂=−1 in the coefficient table and line 432. Resolve this against a final source/erratum or derive the explicit boundary-graph overlap. This is an inconsistency in this TeX snapshot, not an independently verified correction. Do not silently repair or formalize it.

Sikora–Westbury confluence.tex lines 1620–1628 define the two-colour carrier; lines 1662–1673 give localized rule S₈ and corrected pentagon signs; lines 1676–1684 require orientability and both units. This confirms T09’s supplier limit, not an all-ring one-colour basis theorem.

The new 2610.00566v1 HTML returned 404; its source endpoint returned a PDF, which was not opened. No theorem from it is claimed. The integral basis bridge, braiding/native parameter bridge, unpublished tilting comparison and coherent formal limits remain unresolved.

## Universal-coefficient construction follow-up

The [G₂ basis route](G2_UNIVERSAL_COEFFICIENT_BASIS_ROUTE.md) supplies a precise way to prove the full arbitrary-ring basis statement from universal spanning and generic independence. It uses ℤ[x], an injective generic coefficient map and actual presentation base change, without assuming the desired Hom module flat in advance. The graph/relation and irreducible-subfamily comparisons still need construction; no full confluence proof is claimed. Deligne T01–T08 have their twelve-section charter in [PR #6738](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6738); its completion supplier #6419 remains unmerged.
