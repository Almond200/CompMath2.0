// Loads every chapter and its figures for the scripts beside it.
const fs=require("fs"),path=require("path");process.chdir(path.join(__dirname,"../../../.."));global.window=global;
const L=f=>(0,eval)(fs.readFileSync(f,"utf8"));L("js/data/curriculum/shelf.js");
const S=MATH_CURRICULUM_SHELF;for(const b of S.books){const d="js/data/curriculum/"+b.id;for(const f of fs.readdirSync(d))L(d+"/"+f)}
const ord={};let n=0;for(const b of S.books)b.chapters.forEach((c,i)=>{ord[c.id]=[+b.prefix[1],i+1,0]});
module.exports={S,C:(b,c)=>MATH_CURRICULUM[b.id+"/"+c.id],F:(b,c)=>(global.MATH_CURRICULUM_FIGURES||{})[b.id+"/"+c.id]||{}};
