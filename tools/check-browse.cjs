// CHROME=/usr/bin/chromium COMPMATH_URL=http://localhost:8765 node tools/check-browse.cjs
// Problem-page Topic/Difficulty sections, the Contests buttons, Problems by topic and Problems by difficulty.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.COMPMATH_URL||'http://localhost:8765',path=require('node:path');
global.window={};require(path.join(__dirname,'../js/data/problems/difficulty-ratings.js'));
// The charts' scale grows past 3800 to fit the hardest problem (owner, 2026-11-12).
const LO=Math.min(200,...Object.values(window.MATH_PROBLEM_RATINGS.ratings).map(r=>Math.floor(r.elo/200)*200));
const NB=(Math.max(3800,...Object.values(window.MATH_PROBLEM_RATINGS.ratings).map(r=>(Math.floor(r.elo/200)+1)*200))-LO)/200;
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});try{
for(const theme of ['light','dark'])for(const width of [1280,375]){
 const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
 await page.addInitScript(t=>{localStorage.setItem('theme',t);localStorage.setItem('mq-strategy','shown');},theme);
 const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow at '+page.url());
 const go=async h=>{await page.evaluate(h=>{location.hash=h},h);await page.waitForTimeout(250);};
 // Problem page sections appear in order, with no chips under the heading.
 await page.goto(base+'/#/problem/2026-aime-i-9');await page.locator('.prob-chain').waitFor();
 const t=page.locator('.prob-chain .chain-toggle');if(await t.getAttribute('aria-expanded')==='false')await t.click();
 assert.equal(await page.locator('.detail > .ptype-row').count(),0);
 assert.deepEqual(await page.locator('.prob-chain .chain-study-h').allInnerTexts(),['Topic','Difficulty','Brief solution(s)','Study a concept more']);
 assert.equal(await page.locator('.ptree-node.is-filed').count(),2);assert.equal(await page.locator('.ptree-group').count(),1,'shared beginning drawn once');
 // Each elbow's arrow tip is level with the middle of its box's first line (the box's padding
 // is a pixel heavier on top, so the middle is taken across both paddings). The stem is an SVG
 // stroke from the same left edge and of the same width as the elbow, starts at the row's top
 // and runs into the elbow (last row) or past the row's foot (the rows before it).
 const lis=await page.locator('.ptree-list li').all();
 for(const li of lis){const a=await li.locator(':scope > .ptree-elbow').boundingBox(),n=await li.locator(':scope > .ptree-node').boundingBox(),st=await li.locator(':scope > .ptree-stem').boundingBox(),row=await li.boundingBox();
  const line=await li.locator(':scope > .ptree-node').evaluate(el=>{const cs=getComputedStyle(el);return parseFloat(cs.borderTopWidth)+(parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom))/2+parseFloat(cs.lineHeight)/2;});
  assert(Math.abs((a.y+a.height/2)-(n.y+line))<0.75,'arrow level with its box');assert(a.x+a.width<=n.x+0.5,'arrow ends before its box');
  assert(Math.abs(st.x-a.x)<0.01&&Math.abs(st.y-row.y)<0.01,'stem starts at the row top, on the elbow\'s edge');
  const last=await li.evaluate(el=>!el.nextElementSibling);
  if(last)assert(st.y+st.height>a.y&&st.y+st.height<=a.y+2.01,'last stem ends inside the elbow');else assert(st.y+st.height>=row.y+row.height,'stem runs through to the next row');
  assert.deepEqual(await li.evaluate(el=>['.ptree-stem','.ptree-elbow'].map(q=>{const cs=getComputedStyle(el.querySelector(':scope > '+q));return cs.strokeWidth+' '+cs.stroke;})).then(x=>x[0]===x[1]),true,'one stroke for stem and elbow');
  assert.equal(await li.evaluate(el=>getComputedStyle(el,'::before').content),'none','no CSS-drawn stem');}
 assert(lis.length>=3);
 assert.equal(await page.locator('.elo-box .elo-num').innerText(),String(window.MATH_PROBLEM_RATINGS.ratings['2026-aime-i-9'].elo));assert.match(await page.locator('.elo-note').innerText(),/of AIME problems/);assert.doesNotMatch(await page.locator('.prob-chain').innerText(),/LIVE/);
 assert.equal(await page.locator('.elo-box .elo-bar.is-cur').count(),1);
 await page.locator('[data-elo-fam="all"]').click();assert.match(await page.locator('.elo-note').innerText(),/of the problems in this app$/);assert.equal(await page.locator('[data-elo-fam][aria-pressed="true"]').count(),1);
 // A column answers the pointer over its whole height: hovering above a short bar tints the
 // column and shows its range and count at once.
 if(width===1280){
  const col=page.locator('.elo-box a.elo-bar').first(),box=await col.boundingBox();await col.scrollIntoViewIfNeeded();const b2=await col.boundingBox();
  await page.mouse.move(b2.x+b2.width/2,b2.y+3);
  const tip=await col.evaluate(el=>[getComputedStyle(el,'::before').content,getComputedStyle(el).backgroundColor,el.getAttribute('data-tip'),el.hasAttribute('title')]);
  assert.match(tip[0],/^"\d+–\d+: \d+ problems?"$/);assert.notEqual(tip[1],'rgba(0, 0, 0, 0)','the hovered column is tinted');assert.equal(tip[0],JSON.stringify(tip[2]));assert.equal(tip[3],false,'no late browser tooltip');
  await page.mouse.move(2,2);
 }
 // The AMC and AIME chips show first (owner, 2026-11-14); Show more contests adds every other
 // rated contest, HMMT February included, and choosing one redraws the chart.
 assert.deepEqual(await page.locator('.elo-box [data-elo-fam]:visible').allInnerTexts(),['AMC 8','AMC 10','AMC 12','AIME','All contests']);
 await page.locator('.elo-box .fam-more-btn').click();await page.locator('.elo-box [data-elo-fam="hmmt-february"]').waitFor();
 assert.deepEqual(await page.locator('.elo-box [data-elo-fam]:visible').allInnerTexts(),['AMC 8','AMC 10','AMC 12','AIME','HMMT February','HMMT November','PUMaC Division A','PUMaC Division B','CMIMC','SMT','BMT','BmMT','ARML','ARML Local','Math Prize for Girls','CHMMC','CMM','Duke Math Meet','MATHCOUNTS Chapter','MATHCOUNTS State','MATHCOUNTS National','UKMT JMC','UKMT IMC','UKMT SMC','Pascal Contest','Cayley Contest','Fermat Contest','MMATHS','Girls in Math at Yale','UMD HSMC','Lehigh','MBMT Lower','MBMT Upper','Columbus State Tournament','Utah State Math Contest','Calgary Junior Math Contest','All contests']);
 await page.locator('[data-elo-fam="hmmt-february"]').click();assert.match(await page.locator('.elo-note').innerText(),/of HMMT February problems/);assert.equal(await page.locator('[data-elo-fam][aria-pressed="true"]').innerText(),'HMMT February');
 await page.locator('.elo-box .fam-more-btn').click();await page.locator('.elo-box [data-elo-fam="hmmt-february"]').waitFor({state:'hidden'});
 // A column with no problems answers the pointer like any other and opens its range.
 assert.equal(await page.locator('.elo-box .elo-bar').evaluateAll((xs,nb)=>xs.length===nb&&xs.every(x=>x.tagName==='A'&&x.dataset.tip),NB),true);
 const empty=page.locator('.elo-box a.elo-bar.is-empty').first();assert.match(await empty.getAttribute('data-tip'),new RegExp(`^${LO}–${LO+199}: 0 problems$`));
 if(width===1280){await empty.scrollIntoViewIfNeeded();const eb=await empty.boundingBox();await page.mouse.move(eb.x+eb.width/2,eb.y+eb.height/2);
  assert.deepEqual(await empty.evaluate(el=>[getComputedStyle(el,'::before').content,getComputedStyle(el).backgroundColor!=='rgba(0, 0, 0, 0)',getComputedStyle(el).cursor]),[JSON.stringify(`${LO}–${LO+199}: 0 problems`),true,'pointer']);await page.mouse.move(2,2);}
 await empty.click();await page.locator('.br-band-h').waitFor();assert.match(await page.locator('.br-band-h').innerText(),new RegExp(`^Rated ${LO} to ${LO+199}$`));
 await page.goBack();await page.locator('.prob-chain').waitFor();const t2=page.locator('.prob-chain .chain-toggle');if(await t2.getAttribute('aria-expanded')==='false')await t2.click();
 await fits();
 // A problem's topic box opens that topic.
 await page.locator('.ptree-node.is-filed').first().click();await page.locator('.browse-topics').waitFor();
 assert.match(page.url(),/#\/browse\/topics\/cp\./);assert.equal(await page.locator('.tt-row.is-cur').count(),1);assert.equal(await page.locator('.tt').isVisible(),width!==375,'the rail folds away on a phone');
 // Contests: two buttons, no icons, above the first contest row.
 await go('#/practice');const btns=page.locator('#pr-contests .ct-browse-btn');assert.deepEqual(await btns.allInnerTexts(),['Browse by topic','Browse by difficulty']);
 assert.equal(await btns.locator('svg').count(),0);assert((await btns.first().boundingBox()).height<=32);
 assert((await btns.first().boundingBox()).y<(await page.locator('#pr-contests .ct-row').first().boundingBox()).y);
 // Problems by topic: its own page, the tree rail, groups by contest.
 await btns.first().click();await page.locator('.browse-topics').waitFor();assert.equal(await page.locator('h1').innerText(),'Problems by topic');
 assert.equal(await page.locator('.br-switch').count(),0,'no toggle between the two pages');
 // The rail scrolls with the app's own scrollbar, not the browser's (no scrollbar-width override).
 assert.equal(await page.locator('.tt').evaluate(el=>getComputedStyle(el).scrollbarWidth),'auto');
 const rows=page.locator('.tt-row');assert.equal(await page.locator('.tt-list > li > .tt-row [aria-expanded="true"]').count(),4,'subjects open to their areas');
 const before=await rows.count();assert(before>=4+28);await page.locator('[data-tt="geo.tri"]').click();assert.equal(await page.locator('[data-tt="geo.tri"]').getAttribute('aria-expanded'),'true');assert(await rows.count()>before);
 assert.match(page.url(),/#\/browse\/topics$/,'opening a branch does not leave the page');
 await page.locator('.tt-name[href="#/browse/topics/geo.tri.special"]').click();await page.locator('.br-group').first().waitFor();
 assert.equal(await page.locator('h1').innerText(),'Special triangles');
 if(width!==375){
  const saved = await page.evaluate(() => {const root=document.documentElement, previous=root.dataset.studySidebars;root.dataset.studySidebars='hide';return previous;});
  assert(await page.locator('.tt').isVisible(),'the desktop topic sidebar remains visible with study sidebars hidden');
  assert.equal(await page.locator('.browse-topics').evaluate(el=>getComputedStyle(el).display),'grid');
  await page.evaluate(value => {if(value===undefined)delete document.documentElement.dataset.studySidebars;else document.documentElement.dataset.studySidebars=value;},saved);
 }
 // Folding filter buttons changes only their visibility, not the selected contests or results.
 const foldedHeads=await page.locator('.br-group-h').evaluateAll(hs=>hs.map(h=>h.childNodes[1].textContent));
 assert(foldedHeads.length>4);assert.deepEqual(foldedHeads.slice(0,4),['AMC 8','AMC 10','AMC 12','AIME']);
 await page.locator('.fam-chips .fam-more-btn').click();await page.locator('.fam-chips .fam-more-btn[aria-expanded="true"]').waitFor();
 const heads=await page.locator('.br-group-h').evaluateAll(hs=>hs.map(h=>h.childNodes[1].textContent));assert.deepEqual(heads,foldedHeads,'opening filter chips keeps all selected results');assert.deepEqual(heads.slice(0,4),['AMC 8','AMC 10','AMC 12','AIME']);assert(heads.slice(4).every(h=>/^(MATHCOUNTS (Chapter|State|National)|MBMT (Lower|Upper)|Calgary Junior Math Contest|Columbus State Tournament|Fermat Contest|Cayley Contest|Pascal Contest|UKMT SMC|UKMT IMC|UKMT JMC|HMMT (February|November)|ARML|ARML Local|SMT|Duke Math Meet|CHMMC|CMM|UMD HSMC|CMIMC|Math Prize for Girls|MMATHS|Girls in Math at Yale|Lehigh|Utah State Math Contest|BMT|BmMT|PUMaC Division [AB])$/.test(h)),'HMMT and ARML, when the topic has some, come after the AIME');assert.deepEqual(heads.slice(4),[...heads.slice(4)].sort((a,b)=>['HMMT February','HMMT November','PUMaC Division A','PUMaC Division B','CMIMC','SMT','BMT','BmMT','ARML','ARML Local','Math Prize for Girls','CHMMC','CMM','Duke Math Meet','MATHCOUNTS Chapter','MATHCOUNTS State','MATHCOUNTS National','UKMT JMC','UKMT IMC','UKMT SMC','Pascal Contest','Cayley Contest','Fermat Contest','MMATHS','Girls in Math at Yale','UMD HSMC','Lehigh','MBMT Lower','MBMT Upper','Columbus State Tournament','Utah State Math Contest','Calgary Junior Math Contest'].indexOf(a)-['HMMT February','HMMT November','PUMaC Division A','PUMaC Division B','CMIMC','SMT','BMT','BmMT','ARML','ARML Local','Math Prize for Girls','CHMMC','CMM','Duke Math Meet','MATHCOUNTS Chapter','MATHCOUNTS State','MATHCOUNTS National','UKMT JMC','UKMT IMC','UKMT SMC','Pascal Contest','Cayley Contest','Fermat Contest','MMATHS','Girls in Math at Yale','UMD HSMC','Lehigh','MBMT Lower','MBMT Upper','Columbus State Tournament','Utah State Math Contest','Calgary Junior Math Contest'].indexOf(b)),'in the families order');
 const total=(await page.locator('.br-group-h .br-count').allInnerTexts()).reduce((n,s)=>n+parseInt(s.replace(',','')),0);assert.match(await page.locator('.practice-panel-intro').innerText(),new RegExp('^'+total.toLocaleString('en-US')+' problems'));
 await page.locator('.fam-chips .fam-more-btn').click();await page.locator('.fam-chips .fam-more-btn[aria-expanded="false"]').waitFor();
 const elos=(await page.locator('.br-group').first().locator('.br-elo').allInnerTexts()).map(Number);assert.deepEqual(elos,[...elos].sort((a,b)=>a-b),'easiest first within a contest');
 await page.locator('[data-br-fam="AMC 8"]').click();assert.equal(await page.locator('[data-br-fam="AMC 8"]').getAttribute('aria-pressed'),'false');assert.equal(await page.locator('.br-group').count(),heads.length-1);
 if(width===375){assert.equal(await page.locator('.tt').isVisible(),false);await page.locator('.tt-mobile-btn').click();assert.equal(await page.locator('.tt').isVisible(),true);}
 await fits();
 // Problems by difficulty: the contest switched off stays off, one stacked chart, groups by contest.
 await go('#/browse/difficulty');await page.locator('.elo-panel').waitFor();assert.equal(await page.locator('h1').innerText(),'Problems by difficulty');assert.doesNotMatch(await page.locator('.browse-page').innerText(),/LIVE/,'the ratings carry no source name');
 assert.equal(await page.locator('[data-br-fam="AMC 8"]').getAttribute('aria-pressed'),'false');await page.locator('[data-br-fam="AMC 8"]').click();
 const bins=await page.locator('.elo-panel .elo-bar').evaluateAll(xs=>xs.map(x=>{const m=x.dataset.tip.match(/^(\d+)–(\d+): (\d+)/);return m.slice(1).map(Number);}));
 const allRatings=Object.values(window.MATH_PROBLEM_RATINGS.ratings).map(r=>r.elo);
 for(const [lo,hi,count] of bins)assert.equal(count,allRatings.filter(e=>e>=lo&&e<=hi).length,'each bar counts its actual rating interval');
 assert.equal(bins.reduce((n,b)=>n+b[2],0),allRatings.length,'every rated problem is represented exactly once, including ratings below200');

 assert.equal(await page.locator('.elo-panel .elo-bar').count(),NB);assert.equal(await page.locator('.elo-bar[aria-current]').count(),1);
 await page.locator('.elo-bar[href$="/2600"]').click();await page.waitForFunction(()=>/2600/.test(document.querySelector('.br-band-h')?.textContent));assert.match(await page.locator('.br-band-h').innerText(),/^Rated 2600 to 2799$/);
 if(await page.locator('.fam-chips .fam-more-btn[aria-expanded="false"]').count()){await page.locator('.fam-chips .fam-more-btn').click();await page.locator('.fam-chips .fam-more-btn[aria-expanded="true"]').waitFor();}
 const shown=parseInt((await page.locator('.br-band .br-count').innerText()).replace(',',''));
 const expected=allRatings.filter(elo=>elo>=2600&&elo<2800).length;assert.equal(shown,expected);
 const years=(await page.locator('.br-group').last().locator('.br-ref').allInnerTexts()).map(s=>+s.slice(0,4));assert.deepEqual(years,[...years].sort((a,b)=>b-a),'newest first within a contest');
 for(const f of ['AMC 8','AMC 10','AMC 12','HMMT February','HMMT November','PUMaC Division A','PUMaC Division B','CMIMC','SMT','BMT','BmMT','ARML','ARML Local','Math Prize for Girls','CHMMC','CMM','Duke Math Meet','MATHCOUNTS Chapter','MATHCOUNTS State','MATHCOUNTS National','UKMT JMC','UKMT IMC','UKMT SMC','Pascal Contest','Cayley Contest','Fermat Contest','MMATHS','Girls in Math at Yale','UMD HSMC','Lehigh','MBMT Lower','MBMT Upper','Columbus State Tournament','Utah State Math Contest','Calgary Junior Math Contest'])if(await page.locator(`[data-br-fam="${f}"]`).count())await page.locator(`[data-br-fam="${f}"]`).click();
 assert.deepEqual(await page.locator('.br-group-h').evaluateAll(hs=>hs.map(h=>h.childNodes[1].textContent)),['AIME']);
 await page.locator('[data-br-fam="AIME"]').click();assert.equal(await page.locator('[data-br-fam][aria-pressed="true"]').count(),0,'switching the last contest off leaves none');assert.match(await page.locator('.chain-empty').innerText(),/No contest is chosen/);
 await page.locator('[data-br-all="on"]').click();
 // Select all and Deselect all (owner, 2026-11-14): deselect everything, then choose one contest.
 assert(await page.locator('[data-br-all="on"]').isDisabled());await page.locator('[data-br-all="off"]').click();
 assert.equal(await page.locator('[data-br-fam][aria-pressed="true"]').count(),0);assert.match(await page.locator('.chain-empty').innerText(),/No contest is chosen/);
 await page.locator('[data-br-fam="AIME"]').click();assert.deepEqual(await page.locator('.br-group-h').evaluateAll(hs=>hs.map(h=>h.childNodes[1].textContent)),['AIME']);
 await page.locator('[data-br-all="on"]').click();assert.equal(await page.locator('[data-br-fam][aria-pressed="false"]').count(),0);
 const more=page.locator('[data-br-more]').first();if(await more.count()){const g=more.locator('xpath=..');const n=parseInt((await g.locator('.br-count').innerText()).replace(',',''));await more.click();const grp=page.locator('.br-group').filter({has:page.locator('.br-count',{hasText:new RegExp('^'+n+' ')})}).first();assert.equal(await grp.locator('.br-row').count(),n);
  // A list opened in full offers Show fewer, which folds it back and keeps its heading on screen.
  const less=grp.locator('[data-br-less]');assert.equal(await less.innerText(),'Show fewer');assert.equal(await grp.locator('[data-br-more]').count(),0);await less.scrollIntoViewIfNeeded();await less.click();
  assert.equal(await grp.locator('.br-row').count(),30);assert.equal(await grp.locator('[data-br-more]').innerText(),'Show '+(n-30)+' more problem'+(n-30===1?'':'s'));assert.equal(await grp.locator('[data-br-less]').count(),0);
  assert.equal(await grp.locator('.br-group-h').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}),true,'the group heading is in view after folding');}
 await page.locator('.br-step').first().click();await page.waitForFunction(()=>/2400/.test(document.querySelector('.br-band-h')?.textContent));assert.match(await page.locator('.br-band-h').innerText(),/^Rated 2400 to 2599$/);
 await page.locator('.br-row').first().click();await page.locator('.prob-chain').waitFor();await page.goBack();await page.locator('.br-band-h').waitFor();
 assert.match(await page.locator('.back-link').first().innerText(),/Contests/);
 await go('#/problem/2021-fall-amc-10a-17');
 await page.locator('.prob-chain .chain-toggle').waitFor();
 const solutionToggle=page.locator('.prob-chain .chain-toggle');
 if(await solutionToggle.getAttribute('aria-expanded')==='false')await solutionToggle.click();
 assert.equal(await page.getByRole('heading',{name:'Brief solution(s)',exact:true}).count(),1);
 const routes=page.locator('.prob-chain .chain-solution');
 assert.equal(await routes.count(),2);
 assert.match(await routes.nth(1).locator('.chain-strategy').innerText(),/^Alternatively/);
 for(const [i,id] of ['parallel-lines-height-change','parallelogram-vertices'].entries()){
  const route=routes.nth(i), card=route.locator(`.chain-grid a[href="#/f/${id}"]`);
  assert.deepEqual(await route.locator(':scope > *').evaluateAll(nodes=>nodes.map(el=>el.className)),['chain-strategy','chain-grid']);
  assert.equal(await route.locator('.chain-grid a').count(),1);
  assert.equal(await card.evaluate(el=>getComputedStyle(el).borderTopStyle),'solid');
 }
 assert.equal(await page.locator('.prob-chain').getByText('Grading note.',{exact:true}).count(),0,'no note on an ordinary problem');
 // A corrected key's note and a voided problem's ruling stand in the solution box of the problem's own page.
 for(const [slug,text] of [['2016-cmimc-number-theory-6',/^Grading note\. .*833.*831/s],['2012-utah-state-math-contest-senior-4',/^Grading note\. Organizer ruling\./],['2025-amc-12a-25',/^Grading note\. Organizer ruling\./]]){
  await go('#/problem/'+slug);await page.waitForFunction(s=>location.hash.endsWith(s)&&document.querySelector('.prob-chain .chain-toggle')?.dataset.solutionKey==='problem-'+s,slug);
  const open=page.locator('.prob-chain .chain-toggle');if(await open.getAttribute('aria-expanded')==='false')await open.click();
  assert.match(await page.locator('.prob-chain .chain-official-note,.prob-chain .prob-note').first().innerText(),text);await fits();
 }
 await fits();assert.equal(await page.locator('.katex-error').count(),0);assert.deepEqual(errors,[]);
 console.log(theme,width,'problem sections, grading notes, arrow alignment, Contests buttons, topic rail and contest groups, difficulty chart and ranges: passed');await page.close();
}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
