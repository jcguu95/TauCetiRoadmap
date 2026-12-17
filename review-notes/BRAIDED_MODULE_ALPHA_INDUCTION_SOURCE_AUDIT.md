# Braided module actions: original-source and ownership audit

## Verified source

Alexei Davydov and Dmitri Nikshych, *The Picard crossed module of a braided
tensor category*, arXiv:1202.0061v1, submitted 1 February 2012. The original
gzip contains `braided-picard10.tex`, 102393 bytes after decompression;
SHA-256 `175929b906a12bbc687cd1cf8dbc832dc29d73c95370b3cea144baf9f80f3049`.
Only original TeX and bibliographic HTML were read, without PDF or images.

The general conventions assume an algebraically closed characteristic-zero
field. Tensor categories are finite rigid categories with simple unit;
they need not be semisimple. All module categories in the paper are exact.
Indecomposability is retained when its dual is asserted to be a finite
tensor category. These assumptions must accompany the extracted targets.

Read the conventions, the module/bimodule definitions and sections labelled
`modules over braided` and `alpha`, including `right associativity`,
`middle associativity`, `2functor B`, `dXM`, `coh1`, `coh2`,
`def alpha ind`, `def partial M` and `def partial`. The beginning of the
centre comparison (`Here Phi is defined`) was also read. The full later
finite centre/Picard and kernel/cokernel proofs, as well as the Azumaya
tensor-product and Peiffer arguments, have now been read from the original
TeX. The pointed computation and the original external [OZ] proof were not
independently audited in this continuation.

## Concrete formulas and distinctions

Let a_X,Y,m:X⋅(Y⋅m)→(X⊗Y)⋅m be the source's module associator.
Any left C-module becomes one-sided as a bimodule by m⋅X=X⋅m. Its right
associator is

Y⋅(X⋅m) → (Y⊗X)⋅m → (X⊗Y)⋅m,

using a_Y,X,m and c_Y,X. Its middle associator is

X⋅(Y⋅m) → (X⊗Y)⋅m → (Y⊗X)⋅m → Y⋅(X⋅m),

using a_X,Y,m, c_X,Y and a_Y,X,m⁻¹. The source specifies a coherent
2-functor from left modules to bimodules, not merely equality of underlying
actions. Its two one-sided-characterization diagrams remain obligations.
No braiding on M itself and no commutative algebra realization is assumed.

Both α⁺_M(X) and α⁻_M(X) have underlying endofunctor m↦X⋅m. Their module
constraints X⋅(Y⋅m)→Y⋅(X⋅m) are the three-step composites

a_X,Y,m; c_X,Y⋅id_m; a_Y,X,m⁻¹,

and

a_X,Y,m; c_Y,X⁻¹⋅id_m; a_Y,X,m⁻¹,

respectively. Thus the underlying endofunctor does not determine which
induction functor is meant. The minus formula displays m⊗Y in one input;
it must be read through the one-sided right action m⋅Y=Y⋅m, rather than
introducing an unexplained tensor operation on M. This observation is not
claimed as a source error.

The source dual Fun_C(M,M) uses ordinary functor composition as tensor.
This matches TensorMoritaAndCentres: the regular dual is C^rev and a Morita
witness for C,D identifies D^rev with C*_M. Preserve these opposite-tensor
adapters. Only for invertible M does the source assert that both α functors
are equivalences and define ∂_M=(α⁻_M)⁻¹∘α⁺_M.

## Existing owner and remaining contribution

At pinned roadmap main `bca30b5814e445faca481ba1ea8d5469f2996242`,
FusionExtensionsAndBrauerPicard §0.3 already owns the braided-fusion
one-sided/Picard and α-induction scope. TensorMoritaAndCentres owns the
general finite dual and balanced-product conventions. These findings
supersede the earlier suggestion that α-induction was simply absent.

The candidate addition is the explicit general finite, nonsemisimple
comparison: the two induction constraints and unit/tensor comparisons,
the coherent one-sided 2-functor, and the actual finite Picard boundary
with its action/Peiffer and centre comparisons. Keep the existing fusion
specialization under its owner; do not create a competing Picard group.
Current main 0d4dfa08a retains the fusion-only owner. The original open
PR #6631 at 2727390f3 specifies TensorMoritaAndCentres §1.3's general
α-induction formulas; this section is not on main. The published finite
addition consumes that real supplier directly. Attribution was verified
by checking all recorded original PR heads and #6631's live head/text;
the intermediate assignment to #6418 was incorrect and has been fixed.
Finite factorizability is an actual target of BraidedFusionAndModularData
§5.4 in PR #6845 at 6603bb812, with §§5.1/5.5 supplying finite
subcategories and centralizers. The new six-section existing-owner
addition is PR #6860, latest head b6fbffa8; it does not duplicate #6817's fusion
higher-homotopy/extension scope. Open Mathlib Picard and alpha-induction
searches produced no matching tensor-category development, rather than
proof of exhaustive absence.
The source cites a fusion nondegeneracy result while discussing finite
categories; the finite comparison must use its actual theorem, not inherit
that citation as an unverified extension. The literal EGNO §8.7 comparison
remains distinct from this verified source construction.

## Proof and statement boundaries retained in the new contribution

The centre inverse must retain the specified braided autoequivalence,
not merely produce some Morita witness with equal centres. The source's
restriction-of-exact-action shortcut is replaced by the actual exact
simple-quotient construction already specified in TensorMoritaAndCentres
§3.3, followed by a target proving the prescribed centre comparison and
the one-sided structure descend to that model. This is a proof obligation,
not a completed proof or a claim that the source theorem is false.

Tensor-trivializable means existence of a monoidal natural isomorphism
i⋙F≅i. A group element carries no chosen trivialization. Its inverse uses
Mathlib Equivalence.IsMonoidal to retain coherent unit/counit data.
Separate trivializations on C₊ and C₋ are not automatically glued on their
join; the published kernel target stops at the separate characterization.
Transparent induction, triviality of the boundary on C', and the cokernel
restriction map are specified, with no unsupported exact sequence or
surjectivity claim. The factorizable isomorphism uses the finite supplier,
not its fusion-only cited nondegeneracy theorem.

The static audit checks six new sections, nine internal edges, 27 TeX
labels and one real definition/four admitted basic API signatures. It
does not prove theorems, compile Lean or validate the complete upstream
supplier graph; those states are recorded separately in the publication
receipt.

Jin-Cheng Guu <jcguu95@gmail.com>; aided by Muse Spark and Codex.
