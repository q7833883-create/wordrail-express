import ts from 'typescript';import fs from 'node:fs';
const u=(s)=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const c=f=>ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const w=u(c(new URL('../src/words.ts',import.meta.url)));
const load=f=>import(u(c(f).replace("'./cet-selection.ts'",JSON.stringify(new URL('../src/cet-selection.ts',import.meta.url).href)).replace(/'\.\/words(?:\.ts)?'/,JSON.stringify(w))));
const here=new URL('../src/study.ts',import.meta.url), now=await load(here);
const baseline=process.argv[2]?await load(process.argv[2]):null;
for(const [version,s] of [...(baseline?[['1.3',baseline]]:[]),['1.4',now]]){
 const r=s.random(20261208);let hits=0,total=0,sample=[];
 for(const level of ['4','6']) for(const x of s.bank(level)){
  if(x.question&&!x.generated)continue;
  for(let i=0;i<5;i++){
   const options=s.pickDistractors(x,level,r);total++;
   for(const v of options)if(x.otherGlosses?.some(m=>now.semanticClash(m,v))){
    hits++;if(sample.length<8)sample.push([x.word,x.meaning,v]);
   }
  }
 }
 console.log(JSON.stringify({version,checked:total,overlap:hits,sample}));if(version==='1.4'&&hits)process.exitCode=1;
}
