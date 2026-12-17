# Reduced Yetter–Drinfeld doubles: qualified next contribution

The goal remains active. Build a complete finite reduced-Yetter–Drinfeld Hopf quotient library and the H(omega,n) prime ribbon family. Keep K(alpha,n) outside that charter until its actual Nichols parameters and presentation are repaired.

## Sources and ownership

Read Zhou 2403.02643v2 original TeX: reduced-data definitions, Theorem 2.5, all H/K presentations and Section 4 quotient/ribbon/prime passages. Read Andruskiewitsch–Radford–Schneider 1001.3977v1 original TeX: reduced-data definition, normalized linking relations, skew pairing, cocycle product, quotient and triangular decomposition (labels DefreducedYD-datum, Unondegenerate, reducedlinking, form1, tausigma, Eq2CocyleMult, form, decomposition, iota). Its auxiliary pairing group is a free abelian Lambda, not automatically the full character group. We construct the finite-character specialization and its perfect-pairing comparison explicitly. No generic semisimplicity or generic complete-reducibility theorem from that paper is claimed here.

Existing #6822 owns diagonal Nichols/PBW and paired calculus. Unmerged #6418 owns coradicals, Taft–Wilson and first-layer injectivity. #6845 owns generic central Hopf quotients and ribbon roots. Reuse them; do not copy supplier files or claim a full independent proof audit.

## Corrections required before specifying applications

1. In Zhou's equation (2.7) the negative generator transforms to chi_i(g)^(-1) w_i, not v_i. Its coproduct is f_i tensor w_i + w_i tensor 1. Use the original reduced-data definition and the primary ADH relations.
2. The finite double quotient comparison needs an actual group homomorphism Gamma-hat to Gamma, chi_i to f_i, and an injective graph subgroup. When the chi_i generate Gamma-hat, the reduced identities prove well-definedness: any character relation implies an f relation because the chi_j separate Gamma. Do not infer this from a family of characters alone. For Gamma=C6, chi(g)=a primitive cube root, f=g, the paired generator in the double has cube g^3; the claimed source map kills a nontrivial original grouplike. This detects failure of the unqualified original inclusion.
3. All skew primitives form vector subspaces; they are not a set consisting only of individual generators. Compute the complete first layer through the actual triangular decomposition and coradical-graded comparison. In a Hopf ideal use Taft–Wilson and finite-group conjugation eigenspace projections to isolate a generator. Require distinct signed characters when using the scalar-isolation version.
4. The quotient theorem concerns nonzero proper Hopf ideals. The identity quotient is always present and cannot be omitted. State the correspondence with group quotients only after a proper quotient kills all root generators.
5. Factorizability does not itself produce ribbon units. Prove the grouplikes and their centre on the actual quotient, solve for a pivot on all positive and negative generators, then use the square-root/ribbon theorem.

## H(omega,n): exact finite controls

Put N=2n, n at least 2 and gcd(n,21)=1, Q=[[-3,1],[2,-3]], and z=7^(-1) modulo N. The reduced degrees are f1=g1^(5z)g2^(-3z) and f2=g1^(3z)g2^(8z). The character matrix determinant is 7, the symmetric matrix determinant is 27 and det(I+F)=27/7 modulo N. Therefore the characters separate Gamma, the central-pair form is nonsingular and the f_i g_i generate Gamma. The four signed characters are distinct. The two positive simple root self-braidings have order N and q_ii squared is not one. The connected A2 Nichols algebra has three roots of height N; the full reduced algebra has dimension N^8. Tiny controls at n=2,4,5,8,10 are arithmetic checks, not proofs of PBW, ribbon or primeness.

## K(alpha,n): excluded until repaired

With the literal matrix [[-2,1],[1,n]] over Z/(3n), the determinant is -2n-1. For odd n congruent to 1 modulo 3, the character map has a nontrivial three-element kernel: at n=1 its kernel is {(0,0),(1,2),(2,1)}. Thus the all-odd-n character-generation assertion used by the source fails. Moreover q11*q12*q21=1, so ad_c(v1)^2(v2)=0; the source names that expression as its fourth nonzero PBW generator. Its written a/b truncations and bounds also disagree. Recompute the complete reflected root system and exact Nichols presentation instead of repairing only the dimension or imposing an unproved parameter restriction. No full K family, all small-quantum-group non-equivalence or LW comparison is claimed by this next charter.

AI assistance: aided by Muse Spark and Codex.
