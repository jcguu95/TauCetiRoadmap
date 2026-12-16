# Universal abelian tensor factorization supplier

Build the free abelian/Serre-factorization machinery needed by the full
braid-localization necessity theorem. This plan now has the nine-section
charter [PR #6766](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6766)
at head 55c9e68c7c6d166a6248311a09abf85b2a6fcd3b. The
[publication receipt](abelian-factorization-publication-20261216.json)
records static and queued CI evidence. It is not an implementation claim.

## Native pin and existing scope

Mathlib pin 9a422c5b432b4aff2bbb4f8c6a3dd49f0c778e52 already has
`CategoryTheory.Preadditive.RightFreyd`, its quotient from `Arrow V`,
the fully faithful additive `RightFreyd.functor`, and cokernels when V
has binary biproducts. The original module documentation and declarations
were read at that pin. This is not a claim that a general RightFreyd
category is abelian or is Freyd's free abelian hull.

At the same pin, `CategoryTheory.Abelian.SerreClass.Localization`
supplies left/right fractions, an abelian localization and fully faithful
whiskering on exact functors. Reuse its actual object-property/localization
API rather than constructing a competing quotient category.

MotivesAndAlgebraicCycles §5.2 specifies a universal diagram category
with an exact faithful finite-dimensional vector-space functor, through
finite-coalgebra models. It does not supply the general factorization
of an additive functor into an arbitrary abelian category. In GRR the
target is a fusion category without a given ordinary vector-space fiber
functor. Supplying such a fiber would change the problem, as the Ising
case illustrates. Do not add that hypothesis to reuse the Nori theorem.

## Primary construction

Terenzi 2401.13583 defines R(D) by finitely presented additive presheaves,
L(D)=R(Dᵒᵖ)ᵒᵖ, and Ab(D)=L(R(D)). Its Freyd theorem gives the
free abelian extension, including natural transformations. Definition
1.8 and the following universal property construct
A(F)=Ab(D)/ker(F⁰) for an additive F:D→C with C abelian.
Sections 2–4 lift compatible functors, transformations, multilinear
exact structures and coherence constraints.

GRR 2611.27972v2, Section 5, applies this to the additive Karoubi category
of stabilized rectangular morphisms. It lifts the braided tensor structure
and finite-support ℤ grading. The resulting D is generally infinite,
and rigidity is a separate result, not automatic from its faithful exact
realization into a rigid category.

## Proposed section queue

1. Compare native RightFreyd with finitely presented additive presheaves,
   including the additive Yoneda embedding and maps represented by
   commutative squares modulo right homotopy. Construct the left version
   by opposites with explicit comparison functors.
2. Construct Ab(D)=L(R(D)), prove abelianness and the universal exact
   extension of additive D→C. State uniqueness on functors and natural
   transformations, with units/counits and coherence. Build the required
   finite-presentation/weak-kernel arguments; cokernels alone do not
   make a category abelian.
3. Prove ker(F⁰) is a Serre class. Use native Serre localization to obtain
   A(F), its faithful exact realization, and the universal property among
   faithful exact factorizations. Give zero-object reflection, kernel and
   cokernel comparison. Do not claim the realization is full.
4. Lift compatible pairs of additive/exact functors and their natural
   transformations. Prove identity, composition, adjunction and equivalence
   transport with the actual comparison isomorphisms.
5. Lift biexact and multilinear functors by the free abelian universal
   property in each variable. Verify Serre-kernel compatibility in every
   variable and obtain the descended exact functors and transformations.
6. Lift monoidal products, associators and unitors. For a braided input,
   lift both braiding and its inverse and prove the hexagons by faithful
   realization. Do not replace braided categories with symmetric ones
   merely because the source calls its general constraint commutativity.
7. For a direct sum of additive degree categories with finite object
   support and zero cross-degree Hom, prove that Ab and the Serre
   factorization preserve that direct sum. Lift degree addition of the
   tensor product. This is not a finite grading assumption.
8. Lift compatible natural idempotents of the input and realization;
   prove naturality, splitting, tensor restrictions and transformation
   compatibility. Construct the lifted transparent-summand projector
   required by the localization consumer.
9. Prove generation under finite sums, kernels and cokernels from the
   input image, and the simple-unit criterion when the faithful exact
   realization sends the unit to a simple object. A proof of rigidity
   needs actual lifted evaluation/coevaluation maps and belongs to the
   consumer when they are not already input data.

This supplier must remain independent of braid-localization necessity
and compact reconstruction. The consumer constructs its stabilized
rectangular category first, uses the supplier to abelianize it, and
then proves rigidity, finite-core generation and numerical trace
comparison. The dependency direction cannot be reversed.

## Remaining source and API checks

The initial open Mathlib searches for Freyd, free abelian and universal
abelian developments did not identify a free-abelian-hull PR. They
returned unrelated to_additive, FreeAbelianGroup and sheaf PRs. This is
a search snapshot, not proof that no overlapping work exists.

Terenzi's universal property supplies a negative control: Ab(C) need
not be C even when C is abelian. Their canonical embedding is an
equivalence precisely when every additive functor out of C into an
abelian category is exact. Testing Hom(C₀,−) excludes nonsplit abelian
categories. Do not identify the free hull with its original category
or with a particular Serre factorization.

Implement the specified native RightFreyd comparison and Serre
factorization against the checked supplier interfaces. The initial
open Mathlib PR search is recorded above; keep checking new upstream
API developments when implementing.
Check the relevant Terenzi multilinear and constraint proofs rather than
infer them from the existence of Ab(D). Read the geometric-functor and
functorial semisimplification suppliers needed by Godfard separately;
they are not supplied by this algebraic plan.

Prepared aided by Muse Spark and Codex.
