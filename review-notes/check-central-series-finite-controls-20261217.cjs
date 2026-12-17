const rows=[];
for(const [name,m,reflection] of [['trivial',1,false],['C3',3,false],['S3',3,true],['D8',4,true]]){
const size=m*(reflection?2:1),G=Array.from({length:size},(_,i)=>i),pair=i=>[i%m,Math.floor(i/m)],mod=x=>(x%m+m)%m;
const mul=(x,y)=>{const[a,b]=pair(x),[c,d]=pair(y);return mod(a+(b?-c:c))+m*((b+d)%(reflection?2:1));};
const inv=x=>G.find(y=>mul(x,y)===0&&mul(y,x)===0),comm=(x,y)=>mul(mul(mul(x,y),inv(x)),inv(y));
const closure=xs=>{const s=new Set([0,...xs]);let old;do{old=s.size;for(const a of [...s]){s.add(inv(a));for(const b of [...s])s.add(mul(a,b));}}while(old!==s.size);return [...s].sort((a,b)=>a-b);};
const eq=(a,b)=>JSON.stringify([...a].sort((x,y)=>x-y))===JSON.stringify([...b].sort((x,y)=>x-y));
const centralizer=K=>G.filter(x=>K.every(y=>mul(x,y)===mul(y,x))),preCentre=H=>G.filter(x=>G.every(y=>H.includes(comm(x,y)))),lower=K=>closure(G.flatMap(x=>K.map(y=>comm(x,y))));
let K=G,H=[0],Z=[0];const steps=[{n:0,K:K.length,H:H.length,categoryDimension:size*size}];
for(let n=1;n<=3;n++){const oldK=K,oldH=H;K=lower(K);Z=preCentre(Z);H=centralizer(oldK).filter(x=>Z.includes(x));const recurrence=centralizer(oldK).filter(x=>preCentre(oldH).includes(x));if(!eq(H,recurrence))throw Error(name+' quotient-centre recurrence '+n);steps.push({n,K:K.length,H:H.length,categoryDimension:K.length*size/H.length,pointedDimension:n===1?H.length*size/K.length:undefined});}
const expected={trivial:0,C3:1,S3:null,D8:2}[name],actual=steps.find(s=>s.categoryDimension===1)?.n??null;if(actual!==expected)throw Error(name+' class');rows.push({group:name,order:size,classThroughThree:actual,steps});
}
console.log(JSON.stringify({controls:rows,limits:'Four groups of at most eight elements; exact subgroup-series and quotient-centre recurrence controls, not general categorical proofs'},null,2));
