# Arithmetic character-sheaf comparison: source and contribution queue

Goal: contribute the tensor-category applications and arithmetic interfaces
missing from the existing geometric unipotent character-sheaf charter, while
keeping the full EGNO tensor-category roadmap goal active.

## Published result

[PR #6792](https://github.com/TauCetiProject/TauCetiRoadmap/pull/6792), head
9c01d3b76a049491d3581c679c1fd35e8501a34e, adds
UnipotentCharacterSheavesOverFiniteFields §§0.1–4.3 (18 sections),
CharacterTheory §§3.9–3.10 and 4.7, and EtaleDualityAndPerverseSheaves
§§5.11–5.12. Intention #6791 is claimed until 2027-01-15T20:50Z.
The unmerged geometric supplier remains #6721; the Needs paragraphs name it
with the explicit TauCetiRoadmap prefix. No independent reviewer approval
or theorem proof is implied by publication.

## Primary source

Mitya Boyarchenko, arXiv:1006.2476v3, 30 August 2011, original TeX.
SHA-256: d190fde2a95fd944bef68a525f57560cc62075118483c1382ac67737f244bf3a.
The source endpoint returned a single gzipped TeX file, not a tar archive.
No PDF or image was read. Source-label locators are preserved in the charter.

Read directly: t:main-connected; t:main-easy; d:standard-inner-product;
d:inertia-groupoid; d:L-packets-characters; t:main (a)–(e);
d:pure-inner-form-group; d:transport-equivariant-complexes;
p:induction-sheaves-functions; p:equivariant-sheaves-point;
l:perverse-weil; l:equivariant-perverse-weil;
ss:proof-t:main-a; p:implies-main-b; p:hom-1-to-min-idemp;
l:dual-complex-conjugate and its proof; ss:proof-orthonormality;
p:heis and its construction overview; l:bound-on-exponent;
p:homog; ss:proof-t:main-d; ss:example-for-main-theorem;
ss:proof-rems:t:main-c; p:drinfeld-representations; p:drinfeld-2 and
the normalized irreducible Hermitian lattice proof.

The ordinary theorem counter was inspected from original TeX but the charter
uses exact labels rather than relying on a reconstructed rendered number.
The intention draft's initially guessed numbers were removed before publication.
Fujiwara's original presentation of Gabber compatibility is not independently
read; the exact formulation reproduced in Boyarchenko is the declared source.

## Source controls incorporated

1. Keep all torsor classes, not just G₀(𝔽_q) or abstract inner-form groups.
   A constant C_p has p torsor classes with isomorphic rational groups.
2. Groupoid mass is inverse automorphism order. Ordinary group characters
   use normalized Hermitian mass; weight-zero character-sheaf functions
   use q^dim G times that mass.
3. Weil structures do not automatically give continuous étale descent;
   geometric derived Hom differs from arithmetic derived Hom.
4. Idempotent descent preserves the arrow and a finite-cover cocycle.
   The inner-form admissible-pair argument uses the nonzero identity-stalk
   trace and its one-dimensional geometric Hom, not a presumed rational orbit.
5. The p^(2r) bound belongs to normalized character-sheaf traces; the
   homogeneous-space p-group extension has the sharper p^r bound.
6. The same arithmetic lift satisfies bounds over all finite extensions.
   Frobenius powers and shift signs are retained, including in scalar twists.
7. Ordinary central primitive projectors use inverse-variable conventions;
   prove the native adapter instead of silently relabeling the packet.
8. General localized Hermitian lattices need not have finite isometry groups.
   The source proves scalar-root-of-unity automorphisms only for its
   normalized irreducible models; the supplier now states those conditions.
9. Arithmetic pure perverse objects may retain Jordan blocks. The
   dual-trace proof passes through composition series by trace additivity,
   without claiming arithmetic semisimplicity.
10. The change of basis is packetwise and has row-phase ambiguity; there
    is no canonical equality with an individual ordinary character.

## Follow-through queue

1. Address maintainer/reviewer requests on every already-published PR first.
2. Inspect #6792's exact-head sections/validate results and fix substantive
   source, supplier or dependency findings in a batch. Record unmerged #6721
   references separately from actual cycles and missing same-PR suppliers.
3. Record the exact build result without treating elaboration of three
   admitted normalization signatures as proof of the arithmetic comparison.
4. When #6721 merges, rebase and rerun the dependency check without removing
   its geometric supplier edges. Handle shared CharacterTheory and
   EtaleDualityAndPerverseSheaves additions against the then-current main.
5. Source-review Gabber's original compatibility formulation when an
   accessible original text is available; preserve current evidence limits.
6. Continue the full remaining tensor-category scopes in the matrix,
   particularly general modular-functor/anomaly interfaces, stability and
   universality, and source-backed questions and conjectures. This arithmetic
   publication does not close those scopes or mark G14 as proved.

Prepared by Jin-Cheng Guu, jcguu95@gmail.com, aided by Muse Spark and Codex.
