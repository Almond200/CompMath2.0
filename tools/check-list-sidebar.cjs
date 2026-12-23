// CHROME=/usr/bin/chromium COMPMATH_URL=http://localhost:8765 node tools/check-list-sidebar.cjs
// A list page keeps its sidebar ("On this list" and, when Page tools is on, its page tools) whatever
// Study sidebars says: that setting hides a space's section navigation, not a page's own contents.
// Study sidebars hid list sidebars from 2026-11-28 until 2026-12-12 because nothing checked this.
// Also checks the letter row of Special:AllCards, titled All cards (plain letters); the old
// address #/special/allpages still opens it.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.COMPMATH_URL||'http://localhost:8765';
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});try{
for(const theme of ['light','dark'])for(const width of [1280,375]){
 for(const [sidebars,tools] of [['hide','off'],['hide','on'],['show','off'],['show','on']]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
  await page.addInitScript(([t,sb,tl])=>{localStorage.setItem('theme',t);const s=JSON.parse(localStorage.getItem('mq-settings')||'{}');s.prefs=Object.assign(s.prefs||{},{studySidebars:sb,tools:tl});localStorage.setItem('mq-settings',JSON.stringify(s));},[theme,sidebars,tools]);
  await page.goto(base+'/#/list/route-amc-geometry');await page.locator('#content .list-section[id]').first().waitFor();
  const sections=await page.locator('#content .list-section[id]').count();
  assert.equal(await page.locator('.layout').evaluate(el=>el.classList.contains('no-sidebar')),false,`list keeps its sidebar (${sidebars}, ${width}px)`);
  assert.equal(await page.locator('#page-toc .toc-link').count(),sections,'one sidebar link per list section');
  assert.equal(await page.locator('#page-toc [data-list-tool]').count(),tools==='on'?4:0,'page tools follow the Page tools setting');
  if(width>=1000)assert(await page.locator('#page-toc').isVisible(),'the list sidebar is visible on a wide screen');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
  // The Learn page itself still follows Study sidebars.
  await page.evaluate(()=>{location.hash='#/learn';});await page.waitForTimeout(400);
  if(sidebars==='hide')assert.equal(await page.locator('.layout').evaluate(el=>el.classList.contains('no-sidebar')),true,'Learn follows Study sidebars');
  assert.deepEqual(errors,[]);await page.close();
 }
 // A textbook's chapter rail follows its own Learn setting, not Study sidebars, and the page's text
 // is centered on its own with the rail to its left (owner, 2026-12-13).
 if(width===1280)for(const [sidebars,rail] of [['hide','hide'],['hide','show'],['show','hide'],['show','show']]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
  await page.addInitScript(([t,sb,br])=>{localStorage.setItem('theme',t);const s=JSON.parse(localStorage.getItem('mq-settings')||'{}');s.prefs=Object.assign(s.prefs||{},{studySidebars:sb,bookRail:br});localStorage.setItem('mq-settings',JSON.stringify(s));},[theme,sidebars,rail]);
  await page.goto(base+'/#/learn/geometry-1/g1.5/5');await page.locator('.bk-body').waitFor();
  assert.equal(await page.locator('.bk-rail').isVisible(),rail==='show',`the chapter rail follows its own setting (${rail}, study sidebars ${sidebars})`);
  const box=await page.evaluate(()=>{const r=e=>e.getBoundingClientRect(),v=r(document.querySelector('.bk-view')),b=r(document.querySelector('.bk-body')),k=document.querySelector('.bk-rail');return{view:(l=>(l.left+l.right)/2)(document.querySelector('.layout').getBoundingClientRect()),body:(b.left+b.right)/2,left:b.left,rail:k&&k.offsetParent?r(k).right:null};});
  assert(Math.abs(box.view-box.body)<=2,`the text is centered on the page: ${JSON.stringify(box)}`);
  if(rail==='show')assert(box.rail<=box.left,'the rail sits to the left of the text');
  assert.deepEqual(errors,[]);await page.close();
 }
 const page=await browser.newPage({viewport:{width,height:900}});
 await page.addInitScript(t=>localStorage.setItem('theme',t),theme);
 // The old address still opens the page; typing the command in search goes to its new address.
 await page.goto(base+'/#/special/allpages');await page.locator('.letter-jump button').first().waitFor();
 assert.equal((await page.locator('.special-page h1, #content h1').first().innerText()).trim(),'All cards');
 await page.goto(base+'/#/learn');await page.locator('#search-input').fill('Special:AllCards');await page.locator('#search-input').press('Enter');
 await page.waitForFunction(()=>location.hash==='#/special/allcards');await page.locator('.letter-jump button').first().waitFor();
 assert.equal((await page.locator('.special-page h1, #content h1').first().innerText()).trim(),'All cards');
 const look=await page.locator('.letter-jump button').first().evaluate(el=>{const s=getComputedStyle(el);return{border:s.borderTopWidth,bg:s.backgroundColor};});
 assert.equal(look.border,'0px','letters are plain, with no box');assert.equal(look.bg,'rgba(0, 0, 0, 0)','letters have no fill');
 await page.locator('.letter-jump button',{hasText:/^C$/}).click();await page.waitForTimeout(1500);
 const top=await page.locator('#special-C').evaluate(el=>el.getBoundingClientRect().top);assert(top>=0&&top<200,'a letter jumps to its heading: '+top);
 await page.close();
}
console.log('list sidebars, the textbook chapter rail and the All cards letter row (Special:AllCards): passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
