# Finite-group lattice anyon source preparation

This prepares a new contribution toward EGNO §8.27.13. It is not a published
roadmap, a formalization or a general theorem about physical phases.

## Primary sources actually read

- [Kitaev, *Fault-tolerant quantum computation by anyons*,
  quant-ph/9707021v1](https://arxiv.org/html/quant-ph/9707021v1): §§1, 4,
  5.1–5.2 and 6–7, plus the end of §5.4. These passages give the finite-group
  Hilbert space, local/projector Hamiltonian, flat-connection ground states,
  double coordinates, ribbon recursion, excitation spaces and braiding.
- [Kitaev, *Anyons in an exactly solved model and beyond*,
  cond-mat/0506438v3](https://arxiv.org/html/cond-mat/0506438v3): Appendix E's
  introduction and opening of E.1. The author explicitly distinguishes the
  physical assumptions about excitations from the finite algebraic axioms.
  No complete many-body phase classification follows from that discussion.

Only HTML/MathML/TeX text was read; no PDF or image was rendered. Source
hashes and exact finite controls are in
[kitaev-source-controls-20261216.json](kitaev-source-controls-20261216.json).

## Candidate build, with explicit new work

1. **Oriented finite lattice and Hilbert carrier.** Construct finite connected
   oriented cellulations of closed oriented surfaces, their incidence and
   based boundary words, configuration Hilbert space ℓ²(G^E), local matrix
   inclusions and unitary edge reversal z↦z⁻¹. Source (9) uses incoming-edge
   left multiplication and outgoing-edge right inverse multiplication.
   Counterclockwise face words use inverse labels when the face is on the
   left of the edge. Prove the based holonomy transforms by conjugation and
   prove all orientation/basepoint comparison maps.
2. **Commuting projector Hamiltonian.** Build A_g(v), B_h(v,p),
   A(v)=|G|⁻¹Σ_g A_g(v), B(p)=B_1(v,p) and
   H=Σ_v(1−A(v))+Σ_p(1−B(p)). Prove adjoints, idempotence, pairwise
   commutation, positivity, nonzero zero-energy space and integer spectrum;
   every nonzero energy is at least 1. Do not use the toric-code ±1 Hamiltonian
   normalization, whose energy scale differs.
3. **Ground states and topology.** Construct normalized orbit-sum bases on
   flat edge configurations modulo vertex gauge transformations. Prove their
   equivalence to Hom(π₁Σ,G)/G, not to the unquotiented Hom set, and invariance
   under cellulation changes. Derive the finite orbit-count dimension and
   compare with the double-category surface formula. Build the fundamental
   group presentation/cellulation bridge here; citing surfaces alone is not
   that bridge. For C₂ identify the actual Hamiltonian/projector and code
   with the existing CSS/stabilizer interfaces, and prove the 4^genus dimension
   and square-torus distance under nondegenerate lattice-size hypotheses.
4. **Site double and charge coordinates.** Identify B_h A_g with the native
   finite double supplied by HopfBraidingAndDoubles. Prove multiplication,
   adjoints, counit, simple labels (C,χ), dimension |C|dim χ and independence
   of centralizer representatives. Keep the finite C*-algebra local-state
   action distinct from the topological-state action. The source's abstract
   double API is a supplier; the lattice representation/comparison is new.
5. **Typed ribbon operators.** Define incidence triangles and admissible
   ribbons with separated endpoint sites. Short vertex triangles have
   F^(h,g)=δ_(g,1)L^h; short face triangles have F^(h,g)=T^(g⁻¹).
   For disjoint consecutive pieces use the actual recursion
   F^(h,g)(t₁t₂)=Σ_k F^(h,k)(t₁)F^(k⁻¹hk,k⁻¹g)(t₂).
   Prove associativity of decomposition, adjoints, product/coproduct laws,
   commutation away from endpoints and isotopy invariance on the appropriate
   excitation subspace. Empty or one-type ribbons do not automatically have
   |G|² independent operators; source faithfulness must retain its geometry.
6. **Excitation, fusion and braid comparison.** Construct the constrained
   separated-site spaces and ribbon-tree basis, their local commutant,
   simple-charge decomposition and protected factors
   Hom_D(1,U₁⊗⋯⊗U_n). Construct actual unitary comparison maps, not just equal
   dimensions. Prove tensor fusion from the coproduct and counterclockwise
   braid transport from the source R-matrix. On magnetic labels the operator
   is (a,b)↦(aba⁻¹,a). Reconcile this with the native centre convention before
   identifying categorical braid actions; the existing double roadmap records
   an R-matrix reversal, so names alone cannot determine the sign.

## Source corrections and controls

In §5.1 choose q_v with q_v u q_v⁻¹=v and put w=gvg⁻¹. The induced
centralizer element is f=q_w⁻¹gq_v: fuf⁻¹=u. The displayed continuation
after (23) instead prints q_v q_w⁻¹g. The finite S₃ control gives an instance
where that printed word does not centralize u; all 18 corrected instances do.
The same paragraph calls S₃ a group of order 3; its order is 6. Its double
simple dimensions 1,1,2,2,2,2,3,3 have squared sum 36.

Formula (3)'s flatness condition must remain explicit when extracting a
standalone normalized basis statement from its surrounding prose. On a
2×2 C₂ torus there are 32 flat configurations, four gauge orbits of size 8,
and eight flat terms with prescribed zero loop holonomies. Including all
64 configurations with those holonomies gives norm squared 8 instead of 1.

S₃ has 18 flat torus tuples and eight simultaneous-conjugation orbits;
genus two has 486 tuples and 116 orbits. The latter agrees with
36Σ_d dim(d)⁻². The Hurwitz braid map satisfies the Yang–Baxter relation in
all 216 S₃ triples and preserves ordered product. These are finite sanity
checks, not proofs of the general ground-state or ribbon comparisons.

## Ownership and remaining source work

At main 1d377aae, QuantumErrorCorrection §§1.1–1.2, 3.1 and 4.1–4.2 owns
Pauli/stabilizer/CSS theory and explicitly excludes topological codes.
QuantumFoundations §6.1 supplies Hilbert tensor/partial-trace comparisons;
HopfBraidingAndDoubles §§3.1–3.2 owns the finite double/centre dictionary.
GeometricTopology §§1.7/1.7.1 supplies surface models, not the new finite
cellulation/gauge/ribbon API. These actual headings were inspected.

A search for open Tau Ceti roadmap PRs containing “Kitaev” returned no
matches. The Mathlib “toric” search returned broad algebraic matches, not a
verified exhaustive survey; the lattice-code and group-algebra interface
survey still needs exact code/Zulip evidence. Finish the §5.3–5.4 endpoint
algebra and locality hypotheses, pin the native R-matrix adapter and check
current open roadmaps before claiming this preparation is a complete charter.

No universal-computation, thermal-stability or perturbative phase theorem is
specified from the announcement in §7. A rigorously sourced theorem with its
operations and hypotheses would be a distinct contribution.

Prepared by Jin-Cheng Guu, jcguu95@gmail.com; aided by Muse Spark and Codex.
