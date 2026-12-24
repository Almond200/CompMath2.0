// nofig.cjs CH  : items with no figure anywhere, with the problem text and our solution
const {S,C,F}=require("./load.cjs");const fs=require("fs");const ST={};
global.MATH_STATEMENTS={};
const dirs=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+"/"+e.name;if(e.isDirectory())w(p);else if(p.endsWith(".js"))dirs.push(p)}})("js/data/problems/statements");
for(const f of dirs){try{(0,eval)(fs.readFileSync(f,"utf8"))}catch(e){}}
module.exports={dirs};
const P=global.MATH_STATEMENTS;
const cut=(s,n)=>{s=String(s||"").replace(/\s+/g," ").replace(/ \(A\) .*\(E\).*$|\(a\) .*\(e\).*$/,"").replace(/^\{"s":"/,"");return s.length>n?s.slice(0,n)+"…":s};
let tot=0,fl=0;const short=process.argv.includes("-s");
for(const id of process.argv.slice(2).filter(x=>x[0]!="-"))for(const b of S.books)for(const c of b.chapters)if(c.id===id||b.prefix===id){const d=C(b,c);
 const txt=JSON.stringify([d.sections,d.review,d.challenge]);
 for(const [k,it] of Object.entries(d.items)){tot++;const st=it.slug?JSON.stringify(P[it.slug]||""):"";const all=JSON.stringify(it)+st;
  if(/\{\{fig:|@@fig|<svg|\[\[fig|\{\{ref:fig|\.svg|\.png/.test(all))continue;fl++;
  if(!short)console.log(`\n[${k}] ${c.id} ${it.kind[0]} ${it.slug||""} = ${cut(it.answer,40)}\nP: ${cut(it.problem||it.q||(P[it.slug]&&(P[it.slug].s||P[it.slug].statement||JSON.stringify(P[it.slug]))),430)}\nS: ${cut(it.solution,330)}`)}
 if(short)console.log(c.id,"items",Object.keys(d.items).length,"no figure",fl,"figs",Object.keys(F(b,c)).length),fl=0}
