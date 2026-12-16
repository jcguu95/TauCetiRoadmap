# EGNO chapter 4: source review

[Back to the matrix](EGNO_TAUCETI_MATRIX.md). 15 existing section groups; 120 ledger nodes. Order, titles and printed pages are inherited from the book ledger. Links below are citation/roadmap evidence, **not checked statement equivalence or proof coverage**.

<a id="section-4-1"></a>

## 4.1 Tensor and multitensor categories

Targets: [FiniteTensorAndExactModuleCategories@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L88); [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174).

Tensor/multitensor assumptions and diagonal unit blocks.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.1.1 | definition | Multitensor, tensor, multifusion, and fusion categories | 65 | Section topic/native foundation only |
| 4.1.2 | example | Examples of tensor categories | 65 | Section topic/native foundation only |
| 4.1.3 | example | Bimodules over a finite-dimensional semisimple algebra | 65 | Section topic/native foundation only |

<a id="section-4-2"></a>

## 4.2 EXACTNESS OF THE TENSOR PRODUCT

Targets: [FiniteTensorAndExactModuleCategories@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L88); [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102); [DistinguishedObjectsAndQuasiHopfIntegrals@0.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/DistinguishedObjectsAndQuasiHopfIntegrals/README.md#L18).

Tensor exactness, rigid module models and projective multiplicities.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.2.1 | proposition | Let C be a multitensor category. Then the bifunctor ⊗ : C × C → C is exact in both factors (i.e., biexact). | 66 | [FiniteTensorAndExactModuleCategories@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L88) |
| 4.2.2 | remark | The proof of Proposition 4.2.1 shows that the biadditivity of the functor ⊗ holds automatically in any rigid monoidal abelian category. | 66 | Section topic/native foundation only |
| 4.2.3 | definition | A multiring category over k is a locally finite k-linear abelian monoidal category C with bilinear and biexact tensor product. | 66 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102) |
| 4.2.4 | example | The category Vec_G of finite-dimensional vector spaces graded by a monoid G is a ring category, with tensor product given by formula (2.17). | 66 | Section topic/native foundation only |
| 4.2.5 | definition | Let C, D be multiring categories over k, and let F : C → D be an exact and faithful k-linear functor. | 66 | Section topic/native foundation only |
| 4.2.6 | remark | The requirement that a (quasi)tensor functor be exact and faithful is imposed only inside this book; in other sources, this term may be used in more general settings, when these conditions do not necessarily hold. | 66 | Section topic/native foundation only |
| 4.2.7 | example | The functors of Examples 2.5.1, 2.5.2, and Section 2.6 (for the categories Vec_G^ω) are tensor functors. | 66 | Section topic/native foundation only |
| 4.2.8 | proposition | For any pair of morphisms f₁, f₂ in a multiring category C one has Im(f₁ ⊗ f₂) = Im(f₁) ⊗ Im(f₂). | 67 | Section topic/native foundation only |
| 4.2.9 | proposition | If C is a multiring category with left duals, then the left dualization functor is exact. The same applies to right duals. | 67 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102) |
| 4.2.10 | proposition | A ﬁnite ring category C with left duals is a tensor category (i.e., it also has right duals). | 67 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102) |
| 4.2.11 | lemma | Let L ∈ Oᵢ(C). Then L* is simple and there exists L′ ∈ Oᵢ(C) such that L ≃ (L′)*. | 68 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102) |
| 4.2.12 | proposition | Let P be a projective object in a multiring category C. If X ∈ C has a left dual, then the object P ⊗ X is projective. Similarly, if X ∈ C has a right dual, then the object X ⊗ P is projective. | 68 | [FiniteTensorAndExactModuleCategories@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L88) |
| 4.2.13 | corollary | If C is a multiring category with left duals (e.g., a multitensor category), then 𝟙 ∈ C is a projective object if and only if C is semisimple. | 68 | [DistinguishedObjectsAndQuasiHopfIntegrals@0.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/DistinguishedObjectsAndQuasiHopfIntegrals/README.md#L18) |
| 4.2.14 | remark | Corollary 4.2.13 can be regarded as a categorical analog of Maschke's theorem for group algebras saying that for a finite group G the category Rep(G) of finite dimensional representations of G over k is semisimple if and only if \|G\| ≠ 0 in k. | 68 | Section topic/native foundation only |

<a id="section-4-3"></a>

## 4.3 Semisimplicity of the unit object

Targets: [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174).

Semisimplicity of the unit and its diagonal multitensor blocks.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.3.1 | theorem | Semisimplicity of End_C(𝟙) | 69 | [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174) |
| 4.3.2 | corollary | Multiplicity-free indecomposable decomposition of 𝟙 | 69 | Section topic/native foundation only |
| 4.3.3 | exercise | Orthogonality, idempotence, and duals of the 𝟙_i | 69 | Section topic/native foundation only |
| 4.3.4 | remark | Let C be a multiring category and let C_ij := 𝟙_i ⊗ C ⊗ 𝟙_j. | 69 | Section topic/native foundation only |
| 4.3.5 | definition | The subcategories C_ij will be called the component subcategories of C. | 69 | Section topic/native foundation only |
| 4.3.6 | exercise | Prove the statements of Remark 4.3.4. | 69 | Section topic/native foundation only |
| 4.3.7 | remark | A multitensor category as a 2-category | 69 | Section topic/native foundation only |
| 4.3.8 | theorem | Simplicity and semisimplicity of the unit object | 69 | [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174) |
| 4.3.9 | corollary | Evaluation is mono and coevaluation is epi | 70 | Section topic/native foundation only |
| 4.3.10 | remark | Exact monoidal functors out of a left-rigid ring category are faithful | 70 | Section topic/native foundation only |
| 4.3.11 | exercise | Nonvanishing, length, simplicity, and invertibility | 70 | Section topic/native foundation only |
| 4.3.12 | example | A ring category with nonsemisimple unit | 70 | Section topic/native foundation only |

<a id="section-4-4"></a>

## 4.4 Absence of self-extensions of the unit object

Targets: [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174).

No self-extension of a simple diagonal unit; retain category hypotheses.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.4.1 | theorem | Let C be a finite ring category over k with simple object 1. Then Ext¹(1, 1) = 0. | 70 | [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174) |
| 4.4.2 | corollary | If a ﬁnite ring category C over a ﬁeld of characteristic zero has a unique simple object 1, then C is equivalent to the category Vec. | 71 | Section topic/native foundation only |
| 4.4.3 | remark | The conclusion of Corollary 4.4.2 does not hold when the ground ﬁeld has a positive characteristic. | 71 | Section topic/native foundation only |

<a id="section-4-5"></a>

## 4.5 Grothendieck ring and Frobenius-Perron dimension

Targets: [FiniteTensorAndExactModuleCategories@0.5](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L139); [BasedRingsAndFusionGradings@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BasedRingsAndFusionGradings/README.md#L28).

Nonsemisimple ordinary Grothendieck rings are not based rings by default.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.5.1 | lemma | Associativity of the multiplication on Gr(C) | 72 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102) |
| 4.5.2 | definition | The Grothendieck ring of C | 72 | Section-level citation; no individual block match |
| 4.5.3 | remark | Fusion rules do not determine the tensor category | 72 | Section-level citation; no individual block match |
| 4.5.4 | proposition | Gr(C) is a transitive unital ℤ₊-ring | 72 | [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102); [BasedRingsAndFusionGradings@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BasedRingsAndFusionGradings/README.md#L28) |
| 4.5.5 | example | Frobenius-Perron dimension in Rep(G) | 72 | Section-level citation; no individual block match |
| 4.5.6 | remark | A quasi-tensor functor induces a Grothendieck-ring homomorphism | 72 | Section-level citation; no individual block match |
| 4.5.7 | proposition | Quasi-tensor functors preserve Frobenius-Perron dimension | 73 | Section-level citation; no individual block match |
| 4.5.8 | remark | Failure with infinitely many simple classes | 73 | Section-level citation; no individual block match |
| 4.5.9 | exercise | Invertibility and Frobenius-Perron dimension one | 73 | Section-level citation; no individual block match |

<a id="section-4-6"></a>

## 4.6 Deligne’s tensor product of tensor categories

Targets: [FiniteTensorAndExactModuleCategories@0.4](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L118); [PivotalSpherical@6.4](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PivotalSpherical/README.md#L238).

Abelian/tensor products and global-dimension comparisons.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.6.1 | proposition | Deligne tensor products preserve multiring, ring, multitensor, and tensor categories | 73 | [FiniteTensorAndExactModuleCategories@0.4](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L118) |
| 4.6.2 | corollary | Deligne tensor products preserve (multi)tensor and (multi)fusion categories | 73 | [FiniteTensorAndExactModuleCategories@0.4](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L118) |

<a id="section-4-7"></a>

## 4.7 QUANTUM TRACES, PIVOTAL AND SPHERICAL CATEGORIES

Targets: [PivotalSpherical@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PivotalSpherical/README.md#L104); [PivotalSpherical@6.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PivotalSpherical/README.md#L206); [PivotalSpherical@6.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PivotalSpherical/README.md#L216); [QuasiHopfAlgebrasAndTwists@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/QuasiHopfAlgebrasAndTwists/README.md#L102).

Quantum traces, pivotal/spherical structures and squared norms use different hypotheses.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.7.1 | definition | Left and right categorical (quantum) traces | 73 | [PresentationsOfMonoidalCategories@6.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PresentationsOfMonoidalCategories/README.md#L561) |
| 4.7.2 | remark | Quantum traces are endomorphisms of the unit object | 74 | Section-level citation; no individual block match |
| 4.7.3 | proposition | Usual linear-algebra formulas for quantum traces | 74 | Section-level citation; no individual block match |
| 4.7.4 | exercise | Prove Proposition 4.7.3 | 74 | Section-level citation; no individual block match |
| 4.7.5 | proposition | Quantum trace is additive on exact sequences | 74 | Section-level citation; no individual block match |
| 4.7.6 | exercise | Prove Proposition 4.7.5. | 74 | Section-level citation; no individual block match |
| 4.7.7 | definition | Pivotal structure | 74 | Section-level citation; no individual block match |
| 4.7.8 | definition | Pivotal category | 74 | Section-level citation; no individual block match |
| 4.7.9 | exercise | Pivotal structure on duals | 74 | Section-level citation; no individual block match |
| 4.7.10 | example | Canonical pivotal structures on Vec, Vec_G, and Rep(G) | 74 | Section-level citation; no individual block match |
| 4.7.11 | definition | Pivotal dimension | 74 | Section-level citation; no individual block match |
| 4.7.12 | proposition | Pivotal dimension is a Grothendieck-ring character | 74 | Section-level citation; no individual block match |
| 4.7.13 | corollary | Pivotal dimensions are algebraic integers | 75 | Section-level citation; no individual block match |
| 4.7.14 | definition | Spherical structures and spherical categories | 75 | Section-level citation; no individual block match |
| 4.7.15 | theorem | Left and right traces in a spherical category | 75 | Section-level citation; no individual block match |
| 4.7.16 | exercise | Pivotal and spherical structures as torsors | 75 | Section-level citation; no individual block match |

<a id="section-4-8"></a>

## 4.8 Semisimple multitensor categories

Targets: [FiniteTensorAndExactModuleCategories@0.6](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L174); [PresentationsOfMonoidalCategories@5.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PresentationsOfMonoidalCategories/README.md#L530).

Semisimple multitensor blocks and skeletal construction.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.8.1 | proposition | Left and right duals coincide | 76 | Section topic/native foundation only |
| 4.8.2 | remark | Failure without semisimplicity | 76 | Section topic/native foundation only |
| 4.8.3 | question | Pivotal and spherical structures | 76 | Question/conjecture context |
| 4.8.4 | proposition | Nonvanishing of left and right traces | 76 | Section topic/native foundation only |
| 4.8.5 | remark | Counterexamples without semisimplicity | 76 | Section topic/native foundation only |

<a id="section-4-9"></a>

## 4.9 Grothendieck rings of semisimple tensor categories

Targets: [BasedRingsAndFusionGradings@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BasedRingsAndFusionGradings/README.md#L28); [FiniteTensorAndExactModuleCategories@0.5](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FiniteTensorAndExactModuleCategories/README.md#L139).

Semisimple trace law is separated from the finite nonsemisimple case.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.9.1 | proposition | Grothendieck rings in semisimple cases | 76 | Section topic/native foundation only |
| 4.9.2 | remark | Failure for non-semisimple tensor categories | 77 | [BasedRingsAndFusionGradings@0.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BasedRingsAndFusionGradings/README.md#L28) |
| 4.9.3 | example | The Clebsch–Gordan rule for Rep(sl₂(ℂ)) | 77 | Section topic/native foundation only |
| 4.9.4 | example | Classical 6j-symbols for Rep(sl₂(ℂ)) | 77 | Section topic/native foundation only |
| 4.9.5 | exercise | The Elliott–Biedenharn relation | 78 | Section topic/native foundation only |
| 4.9.6 | exercise | Quantum Racah coefficients | 78 | Section topic/native foundation only |

<a id="section-4-10"></a>

## 4.10 Categorification of based rings

Targets: [PresentationsOfMonoidalCategories@2.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PresentationsOfMonoidalCategories/README.md#L347); [PresentationsOfMonoidalCategories@3.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/PresentationsOfMonoidalCategories/README.md#L398); [FusionArithmeticAndLifting@2.5](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FusionArithmeticAndLifting/README.md#L102).

Categorifications and finite construction/classification bounds.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.10.1 | definition | Categorification of a based ring | 78 | Section-level citation; no individual block match |
| 4.10.2 | remark | A narrow use of “categorification” | 78 | Section-level citation; no individual block match |
| 4.10.3 | proposition | Categorifications of a group ring | 78 | Section-level citation; no individual block match |
| 4.10.4 | remark | Tensor-equivalence classes of Vec_G^ω | 78 | Section-level citation; no individual block match |
| 4.10.5 | example | Tambara-Yamagami fusion rings | 79 | Section-level citation; no individual block match |
| 4.10.6 | example | Verlinde rings for 𝔰𝔩₂ | 79 | Section-level citation; no individual block match |
| 4.10.7 | exercise | Frobenius-Perron dimensions in the Verlinde ring | 79 | [FusionArithmeticAndLifting@2.5](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FusionArithmeticAndLifting/README.md#L102) |
| 4.10.8 | remark | Why a based ring has no canonical categorification | 79 | Section-level citation; no individual block match |

<a id="section-4-11"></a>

## 4.11 Tensor subcategories

Targets: [NonsymmetricTannakaReconstruction@6.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/NonsymmetricTannakaReconstruction/README.md#L1083); [BraidedFusionAndModularData@0.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BraidedFusionAndModularData/README.md#L44).

Full tensor subcategories versus braided centralizer infrastructure.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.11.1 | definition | (Multi)tensor subcategory | 80 | Section topic/native foundation only |
| 4.11.2 | exercise | Tensor subcategories of Vec_G^ω and Rep(G) | 80 | Section topic/native foundation only |
| 4.11.3 | lemma | Let C be a fusion category. | 80 | Section topic/native foundation only |
| 4.11.4 | corollary | Tensor closure forces rigidity | 80 | Section topic/native foundation only |

<a id="section-4-12"></a>

## 4.12 Chevalley property of tensor categories

Targets: [CoalgebraFiltrationsAndChevalley@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L69); [CoalgebraFiltrationsAndChevalley@2.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L79); [CoalgebraFiltrationsAndChevalley@2.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L89).

Radical, Loewy and group/Lie Chevalley comparisons.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.12.1 | theorem | Chevalley | 81 | [CoalgebraFiltrationsAndChevalley@2.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L89) |
| 4.12.2 | lemma | If V is a completely reducible representation of G, then G is reductive. | 81 | Section-level citation; no individual block match |
| 4.12.3 | definition | A tensor category C is said to have the Chevalley property if the category C0 of semisimple objects of C is a tensor subcategory. | 81 | [CoalgebraFiltrationsAndChevalley@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L69) |
| 4.12.4 | proposition | A tensor category in which every simple object is invertible has the Chevalley property. | 81 | [CoalgebraFiltrationsAndChevalley@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L69) |
| 4.12.5 | remark | Pointed tensor categories | 81 | Section-level citation; no individual block match |
| 4.12.6 | proposition | Loewy length of a tensor product | 81 | [CoalgebraFiltrationsAndChevalley@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L69) |
| 4.12.7 | remark | Converse to Proposition 4.12.6 | 82 | [CoalgebraFiltrationsAndChevalley@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L69) |
| 4.12.8 | exercise | The Chevalley property of Repₖ(G) in characteristic p | 82 | [CoalgebraFiltrationsAndChevalley@2.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/CoalgebraFiltrationsAndChevalley/README.md#L79) |

<a id="section-4-13"></a>

## 4.13 Groupoids

Targets: [NonsymmetricTannakaReconstruction@1.0](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/NonsymmetricTannakaReconstruction/README.md#L320); [NonsymmetricTannakaReconstruction@2.0](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/NonsymmetricTannakaReconstruction/README.md#L480); [TannakianCategories@2.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TannakianCategories/README.md#L298).

Groupoid reconstruction and representations, not every groupoid example.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.13.1 | exercise | Decomposition of C(𝒢) by isomorphism classes | 83 | Section topic/native foundation only |
| 4.13.2 | remark | Local finiteness is not superfluous | 83 | Section topic/native foundation only |
| 4.13.3 | exercise | Invertible objects and the finite-length hypothesis | 83 | Section topic/native foundation only |

<a id="section-4-14"></a>

## 4.14 THE ADJOINT SUBCATEGORY AND UNIVERSAL GRADING

Targets: [BasedRingsAndFusionGradings@3.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/BasedRingsAndFusionGradings/README.md#L90); [FusionArithmeticAndLifting@0.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/949015efb101af795939a0b6cbe348ce7cc44df5/TauCetiRoadmap/FusionArithmeticAndLifting/README.md#L18).

Existing coherent categorical gradings are preserved in the ring comparison.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.14.1 | definition | Serre subcategories and group gradings | 83 | Section-level citation; no individual block match |
| 4.14.2 | definition | The universal grading group | 84 | Section-level citation; no individual block match |
| 4.14.3 | proposition | Characters of the universal grading group | 84 | Section-level citation; no individual block match |
| 4.14.4 | remark | Faithfulness of the universal grading | 84 | Section-level citation; no individual block match |
| 4.14.5 | definition | The adjoint subcategory | 84 | Section-level citation; no individual block match |
| 4.14.6 | example | Adjoint subcategories of representation categories | 84 | Section-level citation; no individual block match |
| 4.14.7 | proposition | Serre tensor subcategories and subgroups of U_C | 84 | Section-level citation; no individual block match |
| 4.14.8 | corollary | Faithful gradings and Serre tensor subcategories | 85 | Section-level citation; no individual block match |
| 4.14.9 | remark | A commutative Grothendieck ring makes U_C abelian | 85 | Section-level citation; no individual block match |
| 4.14.10 | definition | The commutator of a tensor Serre subcategory | 85 | Section-level citation; no individual block match |
| 4.14.11 | remark | The Grothendieck ring of the commutator | 85 | Section-level citation; no individual block match |
| 4.14.12 | definition | The upper central series | 85 | Section-level citation; no individual block match |
| 4.14.13 | example | The classical upper central series of a group | 85 | Section-level citation; no individual block match |
| 4.14.14 | definition | Nilpotent tensor categories | 85 | Section-level citation; no individual block match |
| 4.14.15 | remark | Nilpotence and the Grothendieck ring | 85 | Section-level citation; no individual block match |
| 4.14.16 | remark | Nilpotence by successive faithful gradings | 86 | Section-level citation; no individual block match |
| 4.14.17 | remark | Nilpotence of representation categories | 86 | Section-level citation; no individual block match |
| 4.14.18 | exercise | Serre tensor subcategories and surjective tensor functors | 86 | Section-level citation; no individual block match |

<a id="section-4-15"></a>

## 4.15 Equivariantization of tensor categories

Targets: [TensorGroupActionsAndEquivariantization@1.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L183); [TensorGroupActionsAndEquivariantization@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L334); [TensorGroupActionsAndEquivariantization@1.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L351).

Tensor equivariantization, simples and the crossed-product Morita comparison.

| Number / ledger ID | Kind | Title | Printed page | Literal reference evidence |
| --- | --- | --- | ---: | --- |
| 4.15.1 | definition | Group actions and equivariantization | 86 | [TensorGroupActionsAndEquivariantization@0.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L65); [TensorGroupActionsAndEquivariantization@1.1](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L183) |
| 4.15.2 | example | The trivial action on Vec | 86 | Section-level citation; no individual block match |
| 4.15.3 | exercise | Equivariantization for a normal subgroup | 86 | [TensorGroupActionsAndEquivariantization@1.1b](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L276) |
| 4.15.4 | example | Conjugation on G-graded vector spaces | 86 | Section-level citation; no individual block match |
| 4.15.5 | definition | The crossed product category | 86 | [TensorGroupActionsAndEquivariantization@1.3](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L351) |
| 4.15.6 | example | The trivial action on Vec | 87 | Section-level citation; no individual block match |
| 4.15.7 | remark | Duality with the crossed product | 87 | Section-level citation; no individual block match |
| 4.15.8 | remark | Simple objects in an equivariantization | 87 | [TensorGroupActionsAndEquivariantization@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L334) |
| 4.15.9 | proposition | Frobenius-Perron dimension in an equivariantization | 87 | [TensorGroupActionsAndEquivariantization@1.2](https://github.com/TauCetiProject/TauCetiRoadmap/blob/f1961a49f2cd5f2a9138203564a3ae48158b8fd4/TauCetiRoadmap/TensorGroupActionsAndEquivariantization/README.md#L334) |

Contribution author: Jin-Cheng Guu, jcguu95@gmail.com; aided by Muse Spark and Codex.
