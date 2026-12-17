# Pointed Picard coordinates: source audit and exact controls

Davydov–Nikshych, *The Picard crossed module of a braided tensor category*,
arXiv:1202.0061v1. The public submission history checked on 17 December
2026 lists v1 only. Original TeX SHA-256:
`175929b906a12bbc687cd1cf8dbc832dc29d73c95370b3cea144baf9f80f3049`.
Sections 5.1–5.5 were read, including the full parameter, group-law,
crossed-module and kernel/cokernel arguments. No PDF/images were read.
The journal text and the original external Carnovale proof were not read;
the findings below concern the inspected arXiv v1 assertions.

## Retained constructions

For finite pre-metric (A,q), the module coordinates are (B,β), with
β(x,x)=q(x) and β nondegenerate for invertibility. The centre metric is
Q(a,φ)=φ(a)q(a). Writing σ̃(a)(x)=b_q(a,x), P(A,q) consists of
f:Â→A such that id−σ̃f is invertible and φ(fφ)=q(fφ).
Its law is f⋄g=f+g−fσ̃g, its centre map is
α_f(a,φ)=(a+fφ,φ−σ̃fφ), and ∂f=id−fσ̃.

For h:A→A, the action is h∘f∘h*, where h*(φ)=φ∘h. The source's
g⁻¹ on characters is a contragredient action; it must not be read as
the inverse map on A. The subgroup/bilinear and P parameterizations are
compared through β(x,fφ)=φ(x), retaining the tensor constraints.

## Cokernel counterexample to the v1 `ext` identification

Take A=Z/4 and q(a)=i^(a²). The polar form is (−1)^(ab), so
R={0,2}, q|_R=1 and A/R≃R≃Z/2. Thus Hom(A/R,R) has order two.
Identify Â with Z/4 by χ_r(a)=i^(ra), so σ̃(a)=2a and a
homomorphism f is multiplication by p∈Z/4. The diagonal condition is
p²=p modulo four. Its only solutions are p=0,1; id−σ̃f=1−2p is
invertible for both. Hence P={0,1} and ∂P={1,3}.

The two automorphisms of A, multiplication by 1 and 3, both preserve q,
so O(A,q)=∂P and coker ∂=1. Aut(R)=1 as well, so the kernel of
the canonical cokernel restriction is trivial, contradicting the claimed
Hom(A/R,R) identification in v1's final proposition. The implication
im(fσ̃)⊆R ⇒ im f⊆R used in its proof is invalid in this example:
f=id gives im(fσ̃)=R but im f=A.

The correct generally available quotient is as follows. Put G=O(A,q),
I=im ∂, and ρ:G→O(R,q|_R). Since I is normal and I≤ker ρ,
ker(G/I→O(R,q|_R))≃ker ρ/I. The exact sequence ends in im ρ;
surjectivity onto all O(R,q|_R) is not assumed. The roadmap constructs
these actual finite groups and the root-coded enumeration, without a
guessed Hom-group replacement.

## Symmetric direct-summand branches in v1

For sVec, A=Z/2 and q(a)=(−1)^a, σ̃=0. Both p=0 and p=1
satisfy χ_r(f(r))=q(f(r)), since r²=r modulo two. Thus P≃Z/2,
although q generates a direct summand of Â and H²(Â,k×)=0.

For A=Z/4 and q(a)=(−1)^a, σ̃=0 again. At χ_1, the diagonal
condition is i^p=(−1)^p, whose sole solution modulo four is p=0.
Thus P=1, although the order-two q character is not a direct summand
of Â and H²(Â,k×)=0. These two exact cases reverse the branch values
stated in v1's symmetric example. They do not by themselves prove a
replacement classification theorem for every finite group.

The roadmap instead gives a full presentation valid for every symmetric
case: b(φ,ψ)=ψ(fφ) is skew and b(φ,φ)=b(φ,q). On generators e_i,
the root-valued entries satisfy their two order constraints, b_ij b_ji=1
and b_ii=∏_j b_ij^(q_j). Skewness makes these generator diagonal
relations sufficient. For q=1 this recovers alternating bicharacters;
the non-Tannakian diagonal condition is retained in every computation.

## Validation and contribution

PR #6862 adds ConcreteFusionCategories 2.3–2.4 and
FusionExtensionsAndBrauerPicard 1.7–1.10. The static audit checks six
unique new ids, nine internal edges, 26 original labels, and the three
cyclic controls, including diamond closure and triangular composition.
Two native definitions and four admitted signatures are prototypes,
not proved categorical statements. Full upstream dependencies and Lean
elaboration are checked separately by CI.

Jin-Cheng Guu <jcguu95@gmail.com>; aided by Muse Spark and Codex.
