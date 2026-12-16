# Tensor-category roadmap contribution goal

Specify the tensor-category mathematics from EGNO and its references that Tau Ceti does not yet cover, using existing native APIs and exact supplier sections, and publish reviewable roadmap contributions. Keep the EGNO ledger as source evidence; it is not a statement of completed formalization.

## Current concrete outputs

- BraidImageFiniteness, PR #6687: six sections on actual braid images, finite monomial bounds, twisted doubles, braided group-theoretical categories and pure p-group images.
- FullCentresAndModularInvariants, PR #6689: six sections on universal central maps, existence, module Morita transport, the doubled model, the Kong–Runkel criterion and categorical coefficient matrices.
- FiniteGroupCentralAlgebras, PR #6691: six sections on untwisted finite-group central algebra classification, local modules and characters, with source-coordinate controls. Publication evidence is recorded separately.
- TypeAFusionReconstruction, PR #6695: seven sections on finite Verlinde-rule reconstruction, cyclic twists, braidings, ribbon recognition, Galois/marking relations and the coprime pointed factor. The infinite SU(N) representation-ring case and VOA reconstruction remain separate gaps.
- WeaklyGroupTheoreticalBraidImages, PR #6700: six sections on integral determinant gauges, crossed fibre products, paired-image transfer and weakly group-theoretical property F. Its nineteen unresolved current-main references belong to proposed suppliers #6418/#6687; the exact supplier-head heading check passed, but current-main CI has not passed.
- Existing PR #6418: independent BraidedFusionWittAndCores §4.3 now specifies the pointed-or-Ising core classification and the pointed-core centre presentation. The current head is ce8b216e. The general centre is not claimed integral; Z(Ising) is the negative control.
- Existing PR #6630 and #6631: the earlier seven review points and a further sixteen findings/corrections/notes have revisions and point-by-point replies. Current heads are 2b5b6de5 and 2727390f; #6631 has successful current-head build/validate/sections checks, while re-review remains pending. #6630 also removes stray reference text and has successful current-head build/validate/sections checks. The Gr-category prototype has two explicit theorem signatures. General multitensor exchange remains a separate extension target, not a claim about EGNO's proved hypotheses.

- CrossedModuleHomotopyStateSums, PR #6715: eight sections toward G09, from Hom/object gradings and classifying-space comparison through labeled state sums and the cylinder-image HQFT. The G-fusion specialization is included; surgery and graded-centre comparisons are not. Its proposed suppliers are #6630/#6681.
- Build repairs: #6681 now states cylinder idempotence directly, and #6695 uses the pinned parity import. Both observed errors have fixes pushed; at the latest exact-head observation both new heads 708c8cc4 and 4e362052 have successful validate/sections checks and in-progress builds.

- TuraevViroCentreComparison, PR #6718: seven sections toward G11, with actual graph bordisms, the centre coend, weighted genus-projector intertwining, torus filling coefficients and a natural monoidal TQFT isomorphism. General modular anomaly theory and punctured surfaces remain outside this centre-specific scope.

- UnipotentCharacterSheavesAndModularPackets, PR #6721: seven sections toward G14, including corrected morphism/packet-shift conventions, Heisenberg and general shifted packets, geometric induction and the duality/Gauss-sum theorem. Finite-field character classification and general modular realizability are outside the scope.

- SUTypeUnitaryReconstruction, PR #6723: nine sections toward the infinite SU(d) C*-specialization of G10, including native parameter/letter reversal, standard Markov traces, determinant phase, full Hom reconstruction, ordinary braiding existence, morphism-generated recognition and compact realizations. Source norm/phase and projection-proof corrections have finite controls. Two admitted native Hecke signatures are not completed proofs. General nonunitary infinite reconstruction and VOA comparisons remain separate scope.

## Work order

GradedCentresAndHQFTComparison, [PR #6725](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6725), now supplies eleven proposed sections toward G09/G11: arbitrary-G graded carriers, relative centres, explicit pivotal crossing composites, graded Hopf-monad/coends, nonzero-D modularity, graph surgery/state-sum HQFTs, handle coends, weighted torus vectors and their natural monoidal comparison. Source corrections and finite contraction/orbit controls are recorded separately. General anomaly-enriched modular functors remain a separate scope. The earlier source-preparation receipt is historical; this published charter is its follow-up.

1. Address new maintainer/reviewer feedback on published contributions before opening another mathematical scope. Verify the reviewed commit against the current head and answer each surviving point.
2. Track the published weakly group-theoretical property-F theorem against its explicit supplier PRs. Keep the determinant-gauge D^4 correction and scalar-kernel transfer explicit. Address review or genuine dependency cycles without obscuring unmerged prerequisites. The general weak-integral conjecture and the newer necessary-condition results remain separate scopes.
3. Continue the general nonunitary infinite SL_n representation-ring categorification question without substituting the SU(d) C*-specialization now specified in PR #6723. The finite Verlinde part is PR #6695; each awaits its own review and build. Find an independently readable primary reconstruction source before claiming the full general theorem.
4. Continue G09/G11/G14–G17 beyond the published scopes: general anomaly-enriched modular functors, the remaining character-sheaf/physical application statements and Deligne primary-source comparison. The graded-centre/HQFT preparation has its eleven-section follow-up #6725, and finite-group lattice anyons has its ten-section follow-up #6729. General surgery retains its projective anomaly; the centre comparison is anomaly-free. Reconstruct graphical composites algebraically and retain the actual physical/conjectural hypotheses. Do not infer general numerical realizability or physical-phase classification from nearby definitions.

## Completion evidence for each contribution

FiniteGroupLatticeAnyons, [PR #6729](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6729), now specifies ten sections toward the finite-model part of G15. It adopts native QuantumSpin inclusions, constructs the topology/locality/ribbon bridges and protected-sector isometries, and fixes the positive native centre convention with explicit R_K and magnetic exchange. Initial exact-head sections passed; validate/build remain in progress. The historical preparation is followed by this charter, not overwritten. General physical classification, stability/thresholds and universality remain separate scopes.

The [finite-group lattice anyon preparation](FINITE_GROUP_ANYON_SOURCE_PREPARATION.md) toward G15 is historical source evidence for #6729. Its endpoint/locality and native R-matrix targets are now specified, and existing QuantumSpin/CSS APIs are adopted. General physical-phase and computational-universality claims are not inferred from Kitaev's introductory announcements; extending to them requires an independently readable theorem with explicit operations and hypotheses.

Record source versions or read snapshots, mathematical hypotheses and conventions, actual supplier headings, scope boundaries, scoped Git checks, publication head and current-head CI/review observations. A roadmap merge is not a Lean proof or node-equivalence result. No local Lean/Lake/Python and no PDF/image rendering.

Prepared aided by Muse Spark and Codex.
