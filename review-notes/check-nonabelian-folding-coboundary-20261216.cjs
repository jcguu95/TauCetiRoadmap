const fs=require('fs'),crypto=require('crypto');
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const mul=(p,q)=>q.map(i=>p[i]);const inv=p=>[0,1,2].map(i=>p.indexOf(i));const eq=(p,q)=>p.every((x,i)=>x===q[i]);const conj=(g,h)=>mul(mul(g,h),inv(g));
const e=perms[0],g=[1,0,2],h=[0,2,1],a=p=>eq(p,g)?2:1;
const sigma=(x,y)=>a(x)*a(y)/a(mul(x,y));
let triples=0;for(const x of perms)for(const y of perms)for(const z of perms){if(sigma(x,y)*sigma(mul(x,y),z)!==sigma(y,z)*sigma(x,mul(y,z)))throw Error('cocycle violation');triples++;}
for(const x of perms)if(sigma(e,x)!==1||sigma(x,e)!==1)throw Error('normalization');
const printed=(x,y)=>sigma(conj(y,x),y)/sigma(y,x);
const compatible=(x,y)=>sigma(x,y)/sigma(conj(x,y),x);
const hp=conj(g,h), bad=printed(g,h)*printed(g,hp),good=compatible(g,h)*compatible(g,hp);
if(bad!==0.25||good!==1||!eq(conj(g,hp),h))throw Error('boundary check failed');
const receipt={source:'Angiono–Lentner–Sanmarco arXiv:2206.10726v1 original TeX, categorical-action subsection',sourceSHA256:crypto.createHash('sha256').update(fs.readFileSync('/private/tmp/nonabelian-standard-braiding-original.tex')).digest('hex'),sourceLines:'736–758',group:'S3',g:'(12)',h:'(23)',a:'a((12))=2, a(other elements)=1',sigma:'sigma(x,y)=a(x)a(y)/a(xy), normalized coboundary',cocycleTriplesChecked:triples,printedFactor:'b_sigma(g,h)=sigma(hgh^-1,h)/sigma(h,g)',printedTwistedAction:'g acts on x_h by b_sigma(g,h) x_(ghg^-1)',firstFactor:printed(g,h),secondFactor:printed(g,hp),gSquaredCoefficient:bad,requiredCoefficient:1,tensorator:'J_sigma(x_g tensor x_h)=sigma(g,h)(x_g tensor x_h)',compatibleBraidedFactor:'sigma(g,h)/sigma(ghg^-1,g)',compatibleGSquaredCoefficient:good,conclusion:'Literal printed action fails g^2=1 on the conjugation YD module. Recheck against published version/native Doi cocycle conventions before using this formula. This is not a claim that all folding/classification conclusions are false.',compute:'Tiny local JavaScript finite group check; no Lean/Lake/Python',assistance:'aided by Muse Spark and Codex'};
console.log(JSON.stringify(receipt,null,2));
