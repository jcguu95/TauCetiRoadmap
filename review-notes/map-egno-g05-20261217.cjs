const fs=require('fs'),assert=require('assert');
const root='/private/tmp/tauceti-egno-roadmaps-20261215',notes=root+'/review-notes';
const nodes=fs.readFileSync('/private/tmp/egno-g05-34-summaries-20261217.jsonl','utf8').trim().split('\n').map(JSON.parse);
const native=(scope,module,checked=false)=>({scope,provider:'Mathlib',module,stage:checked?'native_source_checked':'native_candidate',proofStatus:'not_counted_here'});
const owner=(scope,name,sections,pr=null)=>({scope,provider:'TauCetiRoadmap',roadmap:name,sections,stage:pr?'open_pr_specification':'main_roadmap_specification',pr,url:pr?'https://github.com/TauCetiProject/TauCetiRoadmap/pull/'+pr:null,proofStatus:'not_counted_here'});
const mono=(scope,sections)=>owner(scope,'MonoidGradedMonoidalCategories',sections,6884);
const morita=(scope,sections)=>owner(scope,'TensorMoritaAndCentres',sections,6631);
const finite=(scope,sections)=>owner(scope,'FiniteTensorAndExactModuleCategories',sections);
const gr=(scope,sections)=>owner(scope,'GrCategoriesAndCrossedModules',sections,6630);
const concrete=(scope,sections)=>owner(scope,'ConcreteFusionCategories',sections);
const rows={};
const put=(n,p,r=[])=>rows[n]={providers:p,remainingSourceQuestions:r};
put('2.3.1',[native('Cartesian product in sets and structured-set categories','Mathlib.CategoryTheory.Monoidal.OfHasFiniteProducts')],['Match finite sets, groups and topological spaces separately; a generic finite-product construction is not a wordwise book comparison.']);
put('2.3.2',[native('Finite biproduct/direct-sum tensor via product comparison','Mathlib.CategoryTheory.Monoidal.OfHasFiniteProducts')],['Make the biproduct tensor, zero unit and associator component comparison explicit under the additive hypothesis.']);
put('2.3.3',[native('All k-vector spaces and R-modules, ordinary tensor','Mathlib.Algebra.Category.ModuleCat.Monoidal.Basic',true),native('Finite-type modules over every commutative ring, finite-dimensional vectors over fields','Mathlib.Algebra.Category.FGModuleCat.Basic',true),mono('Finite-total k-vector spaces at the trivial monoid',['0.2'])],['FGModuleCat tensor requires only a commutative ring, not noetherianness; source first-presentation fidelity remains unassessed.']);
put('2.3.4',[native('All and finite-dimensional discrete group representations with diagonal action','Mathlib.Algebra.Category.Rep.Monoidal')],['Check actual current all/fd Rep signatures and the distinction between these two categories.']);
put('2.3.5',[native('Lie algebra representation via universal enveloping modules','Mathlib.Algebra.Lie.UniversalEnveloping',true),owner('Native all/finite Lie-category tensor equivalences and restriction','HopfBraidingAndDoubles',['4.1','4.2'],6892),owner('All/finite rational actions, inverse affine groups and finite-stage jet representations','TannakianCategories',['1.1','2.1','6.1','6.2'],6890)],['Rational/algebraic representations of affine/proalgebraic groups are not ordinary abstract-group representations. The rational/proalgebraic branches now have explicit targets, not completed proofs. The Lie branch now has explicit category targets backed by native action/Hom/tensor/dual theorems. The primary book statement remains unchecked.']);
put('2.3.6',[mono('Scalar skeleton, all/fd monoid grading and non-full scalar inclusion',['0.1','0.2','1.1','1.2'])]);
put('2.3.7',[gr('Nontrivial group action on the scalar endomorphism group',['0.2','1.1'])],['Preserve tensor scalar a·g(b), not the trivial-action scalar skeleton of #6884.']);
put('2.3.8',[mono('All/fd unnormalized group-cocycle graded models',['3.1']),owner('Normalized rigid finite-projective group model','PivotalSpherical',['8.1'])]);
put('2.3.9',[mono('Actual nonidentity unitors for unnormalized cocycles',['3.1'])]);
put('2.3.10',[mono('Explicit normalization/gauge transports',['3.1','3.2']),owner('Normalized group-cohomology equivalence','PivotalSpherical',['8.1'])]);
put('2.3.11',[gr('General categorical groups and their cocycle models',['0.1','0.2','1.1','1.3'])]);
put('2.3.12',[morita('Source-ordered all endofunctors and additive/exact restrictions',['0.3']),native('Native reversed-composition endofunctor tensor','Mathlib.CategoryTheory.Monoidal.End',true)]);
put('2.3.13',[morita('Associative algebra bimodules and tensor/endofunctor comparison',['0.1','0.3']),native('Native scheme-module and QCoh symmetric tensor categories','TauCeti.AlgebraicGeometry.Modules.Tensor.Product',true),native('Native affine QCoh equivalence and strong monoidal tilde','TauCeti.AlgebraicGeometry.Modules.Tilde.Monoidal',true),native('Finite-presentation tensor and locally-Noetherian kernel closure','TauCeti.AlgebraicGeometry.Modules.FinitePresentation.Abelian',true),native('Finite-locally-free monoidal property and QCoh dualizable criterion','TauCeti.AlgebraicGeometry.VectorBundle.Dual.Dualizable',true),native('Finite locally constant sheaf tensor/kernel/cokernel closure, with site hypotheses','TauCeti.CategoryTheory.Sites.LocallyConstant.Tensor',true)],['Five geometric cases have verified native suppliers; this is not a source-shaped whole-example certification. Site hypotheses and full-subcategory/affine tensor comparisons remain explicit review items. See geometric-tensor-native-supplier-survey-20261217.json.']);
put('2.3.14',[owner('Actual unframed/unoriented interval-circle embedding quotient and stacking','DiagrammaticCoherence',['9.1','9.2','9.3'],6630)],['Historical book locator only; the new geometric construction and collar-straightening proofs remain roadmap targets, not completed Lean geometry.']);
put('2.3.15',[owner('Side-by-side tensor bifunctor, associator and empty unit on the geometric quotient','DiagrammaticCoherence',['9.2'],6630)],['Finite incidence interchange controls do not prove geometric isotopies or knot classification.']);
put('2.5.1',[native('Forgetful, subgroup restriction and group-homomorphism pullback of representations','Mathlib.Algebra.Category.Rep.Monoidal')],['Read and match the current strong monoidal functor signatures; ordinary underlying restriction is insufficient.']);
put('2.5.2',[mono('Pushforward along arbitrary monoid maps, including trivial target',['2.1'])]);
put('2.5.3',[morita('Bimodule V tensoring on left A-modules into source End',['0.3'])]);
put('2.5.4',[morita('Finite-dimensional k-linear right-exact Eilenberg–Watts',['0.3'])],['Explicit k-linearity is essential; right-exact is not exact. Current TauCeti Eilenberg–Watts exists but is absent at the roadmap pin.']);
put('2.5.5',[morita('All modules with inductive-limit/colimit preservation',['0.3'])],['Do not conclude the unrestricted theorem from right exactness alone.']);
put('2.5.6',[mono('All monoidal identity endomorphisms S →* k, including zeros',['2.2','2.3'])]);
put('7.4.1',[native('Regular action with actual tensor objects/maps, associator and unit','Mathlib.CategoryTheory.Monoidal.Action.Basic',true),morita('Native source-ordered restriction of the regular action along tensor functors',['0.3']),finite('Linear module-functor theory',['1.1'])],['Canonical native unit data use the equivalent packaged action convention; this is not a claim of wordwise identity with the first book definition.']);
put('7.4.2',[finite('Finite Deligne product carrier',['0.4']),morita('Bimodule/category-action tensor product and source tensor reversal',['2.1'])],['Make the left-right regular action (X,Y,Z) ↦ X⊗Z⊗Y and extension from decomposables explicit. Tensor reversal must not reverse arrows.']);
put('7.4.3',[morita('Bimodule categories as actions of C⊠D^rev',['2.1']),finite('Deligne product and linear module functors',['0.4','1.1'])]);
put('7.4.4',[morita('Opposite/dual bimodule and action reversal in the Morita interface',['2.1','2.2'])],['Audit M∨ and the two transported actions; arrow opposite and reversed tensor are different operations.']);
put('7.4.5',[morita('Multitensor component exchange',['2.4']),finite('Projectivity and components',['2.1'])],['The regular off-diagonal block actions need their own explicit component formulas; general exchange alone is not a source-shaped example.']);
put('7.4.6',[morita('Source End and finite k-linear Eilenberg–Watts at A=k',['0.3']),finite('Module actions and functor transport',['1.1'])],['The historical summary writes an ambiguous End_C(M). Verify the actual book notation and action↔fibre-functor bijection; do not certify that subscript from the retained summary.']);
put('7.4.7',[native('Native inverse action construction from source-ordered endofunctor functors','Mathlib.CategoryTheory.Monoidal.Action.End',true),morita('Explicit native actionThroughTensorFunctor alias, with F(X)⊗Y and inverse tensorator/unit formulas',['0.3']),finite('Linear module-functor theory',['1.1'])]);
put('7.4.8',[native('Native associator and unit of the tensor-functor restriction action','Mathlib.CategoryTheory.Monoidal.Action.End',true),morita('Displayed inverse-tensorator associator and inverse-unit constraint',['0.3'])],['The new alias is pending exact-head CI; no new proof is counted for reusing existing native coherence.']);
put('7.4.9',[owner('Native projective multiplier and twisted group algebra','InductionRestriction',['7.2','7.3']),concrete('Finite pointed-module/Morita comparison context',['1.1','1.2']),morita('Morita transport between Rep(G) and Vec_G',['2.2'])],['The explicit Rep(G)-action on projective Repψ(L) and exhaustion must preserve the source field/semisimplicity assumptions and multiplier convention.']);
put('7.4.10',[owner('Weak discrete actions and equivariant objects','TensorGroupActionsAndEquivariantization',['0.1','1.1']),concrete('Stabilizer/cocycle reconstruction of pointed module categories',['1.1','1.2'])],['The direct coinduced cocycle/Shapiro presentation should be matched separately; an alternative algebra-object proof is not literally the same presentation.']);
put('7.4.11',[concrete('Corrected subgroup-conjugacy and cohomology criterion',['1.2'])],['For L′=gLg⁻¹ the cocycle on L′ is ψ(g⁻¹xg,g⁻¹yg). The retained summary has ambiguous domains; do not copy its expression as a checked book quote.']);
put('7.4.12',[morita('Morita explanation of the two parametrizations',['2.2']),concrete('Pointed subgroup/cocycle parametrization',['1.2'])]);
put('7.4.13',[native('Finite-dimensional-vector monoidal inclusion into all vectors','Mathlib.Algebra.Category.FGModuleCat.Basic',true),native('Native inverse action construction and canonical module tensor','Mathlib.CategoryTheory.Monoidal.Action.End',true),morita('Actual finiteVectorAction alias with the all-dimensional target',['0.3'])],['Exact-head CI for the new alias remains pending; do not infer that all-dimensional ModuleCat k is a finite category.']);
assert.equal(nodes.length,34);assert.equal(Object.keys(rows).length,34);
for(const n of nodes){assert(rows[n.number],n.number);}
const records=nodes.map(n=>({...n,...rows[n.number],sourceStatus:'historical_summary_and_locator; primary_book_not_reread',semanticCertification:'not_claimed',translationRelation:'provider_scope_mapping_only',proofCompletion:'not_assessed'}));
const cp=require('child_process'), supplierContracts=[];
const seen=new Set();
for(const n of records)for(const p of n.providers.filter(p=>p.provider==='TauCetiRoadmap')) {
 const key=p.roadmap;if(seen.has(key))continue;seen.add(key);
 const file=key==='InductionRestriction'?'TauCetiRoadmap/RepresentationTheory/InductionRestriction/README.md':'TauCetiRoadmap/'+key+'/README.md';
 const revision=key==='DiagrammaticCoherence'?'69c54303f1f8c4221121370c97740f1c0ff3cf70':key==='TannakianCategories'?'07456f374859c9dc0359196387331feb4fe18286':key==='HopfBraidingAndDoubles'?'d1fb8d15fb3bef6016f25ff19cf58cd39cc95851':'HEAD';
 const content=cp.execFileSync('git',['show',revision+':'+file],{cwd:root,encoding:'utf8'});
 const ids=new Set([...content.matchAll(/^### (\d+\.\d+[a-z]?)\b/gm)].map(m=>m[1]));
 const required=[...new Set(records.flatMap(r=>r.providers.filter(q=>q.roadmap===key).flatMap(q=>q.sections)))];
 for(const id of required)assert(ids.has(id),key+' missing '+id);
 supplierContracts.push({roadmap:key,path:file,sections:required,source:revision==='HEAD'?'aggregate HEAD original/main scopes':revision,missing:0});
}
const counts={};for(const n of records){const s=n.number.split('.').slice(0,2).join('.');counts[s]=(counts[s]||0)+1;}
const now=new Date().toISOString();const result={schemaVersion:1,goalStatus:'active',observedAtUtc:now,observedAtUtcMinus6:new Date(Date.parse(now)-6*3600e3).toISOString().replace('T',' ').slice(0,19)+' UTC−6',sourceId:'EGNO-AMS-2015-PRINT',sourceScope:'Retained historical chapter ledgers; current supplier scopes checked where cited',counts,supplierContracts,records,
 summary:{total:34,withMappedProvider:records.filter(r=>r.providers.length).length,withoutMappedProvider:records.filter(r=>!r.providers.length).map(r=>r.number),primaryStatementsCertified:0,proofsCounted:0},
 caveat:'Provider presence means a native candidate or roadmap specification, not exact EGNO equality, full-case coverage, elaboration or a proof. Remaining questions may be comparison details rather than absent general mathematics.'};
fs.writeFileSync(notes+'/egno-g05-item-mapping-20261217.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({counts,summary:result.summary}));
