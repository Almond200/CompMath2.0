// Official-source round grouping and division separation for BMT and PUMaC.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const context = {window:{}};
for (const file of ['problem-db.js','difficulty-ratings.js','contest-papers.js','contests-planned.js'])
  vm.runInNewContext(fs.readFileSync(`js/data/problems/${file}`,'utf8'),context);
const db=context.window.MATH_PROBLEM_DB, papers=context.window.MATH_CONTEST_PAPERS;
const slug=ref=>ref.replace(', Problem ',' ').toLowerCase().replaceAll(' ','-');
const families=new Map();
// Metadata checks always cover the full registry; data-only batches may scope browser years.
const browserYears=new Set((process.env.COMPMATH_FOCUS_YEARS||'').split(',').filter(Boolean));
const roundLabel=round=>round;   // the paper tabs name each round in full
const familyLabel=fam=>fam.replace(' Division ',' ');
assert(!context.window.MATH_PLANNED_CONTESTS.some(c=>/^(BMT|PUMaC)$/.test(c.name)),'live archives have no duplicate coming-soon entry');
// Match the actual shared questions, which need not occupy consecutive B slots.
for(const year of [2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2025]) for(const subject of ['Algebra','Combinatorics','Geometry','Number Theory']) {
 const bNumbers=year===2019&&subject==='Geometry'?[2,3,4,5,6,7,8]
   :year===2019&&subject==='Number Theory'?[2,3,5,7,8]
   :year===2020&&subject==='Combinatorics'?[2,3,4,5,7,8]:[3,4,5,6,7,8];
 const sparse2018={
   'Combinatorics':[[1,2],[2,3],[3,5],[4,6],[5,7],[7,8]],
   'Geometry':[[1,4],[2,5],[4,6]],
   'Number Theory':[[1,4],[2,5],[4,7],[6,8]],
   'Geometry':[[1,1],[2,3],[3,4],[4,6],[5,7],[7,8]],
   'Number Theory':[[1,2],[2,3],[3,5],[4,6],[6,7],[7,8]]
 };
 const sparse2016={
   'Algebra':[[1,2],[2,4],[3,5],[4,6],[5,7],[7,8]],
   'Combinatorics':[[1,3],[2,4],[3,5],[4,6],[5,7],[8,8]],
   'Geometry':[[1,2],[2,3],[3,4],[5,6],[6,7],[7,8]],
   'Number Theory':[[1,1],[2,3],[3,5],[4,6],[5,7],[7,8]]
 };
 const sparse2009={
   'Algebra':[[1,3],[2,4],[3,5],[4,6],[5,7],[6,8]],
   'Combinatorics':[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]],
   'Geometry':[[1,3],[2,4],[3,5],[4,6],[5,7],[6,8]],
   'Number Theory':[[1,3],[2,4],[3,5],[4,6],[5,7],[6,8]]
 };
 const sparse2008={
   'Algebra':[[1,3],[3,6],[4,7],[5,8],[8,9],[9,10]],
   'Combinatorics':[[1,2],[2,3],[3,5],[4,6],[6,8],[8,9],[9,10]],
   'Geometry':[[1,2],[2,3],[4,7],[5,8],[7,9],[10,10]],
   'Number Theory':[[1,2],[2,3],[3,4],[4,6],[6,8],[8,9],[10,10]]
 };
 const sparse2010={
   'Algebra':[[3,4],[4,6],[7,8]],
   'Combinatorics':[[1,2],[2,3],[3,4],[5,7],[7,8]],
   'Geometry':[[1,3],[2,5],[4,6],[5,7]],
   'Number Theory':[[1,3],[3,4],[5,6],[6,7]]
 };
 const sparse2011={
   'Algebra':[[1,5],[3,6],[6,7],[7,8]],
   'Combinatorics':[[1,2],[2,3],[3,5],[4,6],[6,7],[7,8]],
   'Geometry':[[1,2],[2,6],[5,7],[6,8]],
   'Number Theory':[[1,3],[2,4],[3,5],[4,6],[5,8]]
 };
 const sparse2012={
   'Algebra':[[2,4],[3,6],[4,7],[7,8]],
   'Combinatorics':[[1,2],[2,3],[3,5],[4,6],[5,7],[7,8]],
   'Geometry':[[1,4],[2,5],[4,6]],
   'Number Theory':[[1,4],[2,5],[4,7],[6,8]]
 };
 const sparse2013={
   'Algebra':[[1,1],[2,5],[4,6],[7,7]],
   'Combinatorics':[[4,8],[5,4],[6,5]],
   'Geometry':[[2,4],[4,6]],
   'Number Theory':[[1,1],[2,2],[3,5],[4,6],[5,7],[6,8]]
 };
 const sparse2014={
   'Algebra':[[1,3],[2,4],[4,6],[5,7],[6,8]],
   'Combinatorics':[[1,3],[4,5],[8,8]],
   'Geometry':[[2,1],[3,4],[4,5],[5,6],[8,8]],
   'Number Theory':[[1,1],[2,2],[4,5],[6,6],[7,8]]
 };
 const sparse2015={
   'Algebra':[[2,4],[3,5],[4,6],[6,7],[7,8]],
   'Combinatorics':[[2,4],[3,5],[4,6],[5,7]],
   'Number Theory':[[1,2],[2,3],[3,6],[4,7],[7,8]]
 };
 const shared=year===2008?sparse2008[subject]
   :year===2009&&sparse2009[subject]?sparse2009[subject]
   :year===2010&&sparse2010[subject]?sparse2010[subject]
   :year===2011&&sparse2011[subject]?sparse2011[subject]
   :year===2012&&sparse2012[subject]?sparse2012[subject]
   :year===2013&&sparse2013[subject]?sparse2013[subject]
   :year===2014&&sparse2014[subject]?sparse2014[subject]
   :year===2015&&sparse2015[subject]?sparse2015[subject]
   :year===2016&&sparse2016[subject]?sparse2016[subject]
   :year===2018&&sparse2018[subject]?sparse2018[subject]
   :bNumbers.map((b,i)=>[i+1,b]);
 for(const [aNumber,bNumber] of shared){
  const refs=[`${year} PUMaC Division A ${subject}, Problem ${aNumber}`,`${year} PUMaC Division B ${subject}, Problem ${bNumber}`];
  if(!db.some(p=>p.ref===refs[0]))continue;
  const metadata=refs.map(ref=>{
    const p=db.find(p=>p.ref===ref);assert(p,ref);
    return JSON.stringify([p.cards,p.tree,context.window.MATH_PROBLEM_RATINGS.ratings[slug(ref)].elo]);
  });
  assert.equal(metadata[0],metadata[1],refs.join(' / '));
 }
}
for(const [paper,source] of Object.entries(papers)) {
  const m=paper.match(/^(\d{4}) (BMT|BmMT|PUMaC Division [AB]) (.+)$/);assert(m,paper);
  const ps=db.filter(p=>p.ref.startsWith(paper+', Problem '));assert(ps.length,paper);
  for(const p of ps) {
    assert.equal(typeof p.strategy,'string',p.ref);if(p.offtree){assert.equal(p.offtree,'calculus',p.ref);}else assert(p.tree&&p.tree.length>=1&&p.tree.length<=3,p.ref);   // calculus rounds carry no tree filing
    assert(Number.isFinite(context.window.MATH_PROBLEM_RATINGS.ratings[slug(p.ref)].elo),p.ref);
  }
  assert.match(source.url,/^https:\/\//);if(source.solUrl)assert.match(source.solUrl,/^https:\/\//);   // some solutions are not posted (2024 PUMaC, 2026 BMT)
  assert(source.solKind===undefined||source.solKind==='answer-key',paper);
  assert(source.mirror===undefined||source.mirror===true,paper);
  const key=m[2]+'|'+m[1];if(!families.has(key))families.set(key,[]);
  families.get(key).push({paper,source,round:m[3],ps});
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
 try {
  for(const theme of ['light','dark'])for(const width of [1280,375]){
   const page=await browser.newPage({viewport:{width,height:950}}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(t=>localStorage.setItem('theme',t),theme);
   const base=process.env.COMPMATH_URL||'http://localhost:8898';
   await page.goto(base+'/#/practice');await page.locator('#pr-contests .ct-group').first().waitFor();   // the groups start closed, so their rows are there but not visible
   const more=page.locator('#pr-contests .fam-more-btn[aria-expanded="false"]');
   if(await more.count())await more.click();
   const latest=new Map();
   for(const key of families.keys()){
    const [fam,year]=key.split('|');latest.set(fam,Math.max(+year,latest.get(fam)||0));
   }
   for(const [fam,year] of latest){
    const familySlug=fam.toLowerCase().replaceAll(' ','-');
    assert.equal(await page.locator(`a.ct-name[href="#/problems/${familySlug}/${year}"]`).count(),1,fam+': own contest entry');
   }
   for(const [key,rounds] of families){
    const [fam,year]=key.split('|'),familySlug=fam.toLowerCase().replaceAll(' ','-');
    if(browserYears.size&&!browserYears.has(year))continue;
    await page.goto(`${base}/#/problems/${familySlug}/${year}`);await page.locator('.db-group.is-shown .pp-tiles').waitFor();
    assert.deepEqual(await page.locator('.ct-papers [role="tab"]').allInnerTexts(),rounds.length>1?rounds.map(x=>x.round).sort().map(roundLabel):[]);
    for(const {paper,source,round,ps} of rounds){
     const paperSlug=paper.replace(/^\d{4} /,'').toLowerCase().replaceAll(' ','-');
     await page.goto(`${base}/#/problems/${familySlug}/${year}/${paperSlug}`);
     await page.locator('.db-group.is-shown .pp-tiles').waitFor();
     assert.equal(await page.locator('.db-group.is-shown .pp-tiles .br-row').count(),ps.length);
     const years=[...families].filter(([k,rs])=>k.startsWith(fam+'|')&&rs.some(r=>r.round===round)).length;
     assert.equal(await page.locator('.db-group.is-shown .py-bar').count(),years>=3?years:0,'same-subject comparisons exclude other rounds and divisions');
     for(const p of [ps[0],ps.at(-1)]){
      await page.goto(`${base}/#/problem/${slug(p.ref)}`);
      const toggle=page.locator('.prob-chain .chain-toggle');await toggle.waitFor();
      if(await toggle.getAttribute('aria-expanded')==='false')await toggle.click();
      // The official solution is always linked; a bare answer key only without a brief solution of our own, or beside a grading note.
      const official=await page.locator('.chain-official').count()>0;
      if(!p.strategy||source.solKind!=='answer-key')assert.equal(official,!!source.solUrl,p.ref);
      assert.deepEqual(await page.locator('.aops-btn').evaluateAll(xs=>xs.map(x=>x.href)),official?[source.url,source.solUrl]:[source.url],p.ref);
      if(official&&source.solKind==='answer-key'){
       assert.match(await page.locator('.chain-official .aops-btn').innerText(),/official answer key/);
       assert.match(await page.locator('.chain-official-note').innerText(),/official answer key|^Grading note\./);
      }
      if(source.mirror)assert.match(await page.locator('.aops-btn').first().innerText(),/original paper \(mirror\)/);
      assert.equal(await page.locator('.chain-strategy:not(.chain-official, .chain-book)').count()>0,!!p.strategy,p.ref);
      if(!p.offtree)assert(await page.locator('.ptree-node.is-filed').count()>0);   // calculus rounds have no tree filing
      assert.equal(await page.locator('.katex-error').count(),0);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      assert((await page.locator('h1').innerText()).includes(familyLabel(fam)));
     }
    }
   }
   assert.deepEqual(errors,[]);await page.close();
   console.log(theme,width,'separate contest entries, subject tabs, source registry, ratings, filings and layout passed');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
