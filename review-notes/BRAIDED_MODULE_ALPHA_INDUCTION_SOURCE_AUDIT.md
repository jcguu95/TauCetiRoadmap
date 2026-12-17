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
centre/Picard proof and pointed computation were not independently audited
in this continuation.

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
Before publishing, inspect all current upstream/open-PR targets and read
the remaining original proofs and the finite factorizability supplier.
The source cites a fusion nondegeneracy result while discussing finite
categories; the finite comparison must use its actual theorem, not inherit
that citation as an unverified extension. The literal EGNO §8.7 comparison
remains distinct from this verified source construction.

Jin-Cheng Guu <jcguu95@gmail.com>; aided by Muse Spark and Codex.
