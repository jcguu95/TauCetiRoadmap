import Mathlib.GroupTheory.Index
import TauCeti.RepresentationTheory.Induction.Clifford.Basic

/-!
These are suggested interface forms, not an exhaustive checklist.
The paired roadmap drafts remain the specification. The first two examples
reuse existing native theorems; the admitted target is finite-index ascent.
They do not formalize harmonic metrics or prove braid semisimplicity.

The referenced Tau Ceti source was inspected at
f98bd9c3c208db35fc8f57a4d28b8c152fb83008, and Mathlib at
9a422c5b432b4aff2bbb4f8c6a3dd49f0c778e52.
No Lean elaboration has been run for this draft.

Prepared aided by Muse Spark and Codex.
-/

namespace TauCeti.GeometricBraidDraft

variable {k G V : Type*} [Field k] [Group G]
  [AddCommGroup V] [Module k V]

example (H : Subgroup G) [H.FiniteIndex] :
    H.normalCore.FiniteIndex := inferInstance

example (ρ : Representation k G V) (N : Subgroup G) [N.Normal]
    [ρ.IsIrreducible] [FiniteDimensional k V] :
    Representation.IsSemisimpleRepresentation (ρ.comp N.subtype) :=
  Representation.isSemisimpleRepresentation_comp_subtype_of_isIrreducible ρ

/-- Average an H-equivariant retraction over G/H. Neither G nor V
is required to be finite. The group index must be invertible in k.
This target belongs in the generic induction/restriction supplier. -/
theorem semisimple_of_finite_index_restriction
    (ρ : Representation k G V) (H : Subgroup G) [H.FiniteIndex]
    (hindex : IsUnit (H.index : k))
    (hres : Representation.IsSemisimpleRepresentation (ρ.comp H.subtype)) :
    Representation.IsSemisimpleRepresentation ρ := by
  sorry

end TauCeti.GeometricBraidDraft
