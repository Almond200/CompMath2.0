// CHROME=/usr/bin/chromium COMPMATH_URL=http://localhost:8765 node tools/check-list-sidebar.cjs
// A list page keeps its sidebar ("On this list" and, when Page tools is on, its page tools) whatever
// Study sidebars says: that setting hides a space's section navigation, not a page's own contents.
// Study sidebars hid list sidebars from 2026-11-28 until 2026-12-12 because nothing checked this.
// PART=addresses runs only the next part, in a few seconds.
// Also checks the group editor's own address (#/list/<id>/edit; owner, 2026-12-23): Back, Forward,
// reload, Save, Escape and leaving for another page.
// Also checks the letter row of Special:AllCards, titled All cards (plain letters); the old
// address #/special/allpages still opens it.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.COMPMATH_URL||'http://localhost:8765';
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});try{
if(process.env.PART!=='addresses')for(const theme of ['light','dark'])for(const width of [1280,375]){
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
{
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
 const hash=()=>page.evaluate(()=>location.hash),stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('mq-lists')).items);
 const at=async(h,sel)=>{await page.waitForFunction(x=>location.hash===x,h);await page.locator(sel).first().waitFor();};
 await page.goto(base+'/#/learn');await page.waitForTimeout(500);
 await page.evaluate(()=>localStorage.setItem('mq-lists',JSON.stringify({items:[{id:'starred',builtin:true,name:'Starred',ids:[]},{id:'edit-check',name:'Edit check',ids:['permutations-combinations','casework-method','recursive-counting'],
  customSections:[{title:'One',note:'',ids:['casework-method']},{title:'',note:'',ids:[]}]}]})));
 await page.reload();await page.locator('#content h1, #content h2').first().waitFor();
 const L='#/list/edit-check',E=L+'/edit';
 await page.goto(base+'/'+L);await page.locator('[data-group-edit]').first().click();await at(E,'.ge');
 assert.match(await page.title(),/^Edit Edit check/,'the editor has a title of its own');
 // Save steps back to the list, which keeps one place in the history, and tidies the empty section.
 const len=await page.evaluate(()=>history.length);
 await page.locator('.ge-done').click();await at(L,'.list-section');assert.equal(await page.locator('.ge').count(),0,'Save closes the editor');
 assert.equal(await page.evaluate(()=>history.length),len,'Save adds nothing to the history');
 assert.equal((await stored()).find(l=>l.id==='edit-check').customSections.length,1,'closing drops the empty section');
 await page.goForward();await at(E,'.ge');await page.goBack();await at(L,'.list-section');assert.equal(await page.locator('.ge').count(),0,'Back closes the editor');
 // A reload stays in the editor; Escape then puts the list in its place.
 await page.goForward();await at(E,'.ge');await page.reload();await at(E,'.ge');
 await page.keyboard.press('Escape');await at(L,'.list-section');assert.equal(await page.locator('.ge').count(),0,'Escape closes the editor after a reload');
 // From the editor to another page and back: the editor again, and its changes are kept.
 await page.locator('[data-group-edit]').first().click();await at(E,'.ge');await page.locator('.ge-side [data-ge-act="new"]').click();await page.keyboard.type('Two');await page.keyboard.press('Enter');
 await page.locator('.ge-back-row a[href="#/learn/lists"]').click();await at('#/learn/lists','#pr-study');
 await page.goBack();await at(E,'.ge');assert((await stored()).find(l=>l.id==='edit-check').customSections.some(s=>s.title==='Two'),'a named section is kept');
 await page.locator('.ge-back-row [data-ge-act="done"]').click();await at(L,'.list-section');
 // Parts of Learn and Practice with an address of their own open at that part, also after a reload.
 for(const [h,id] of [['#/learn/lists','pr-study'],['#/lists','pr-study'],['#/practice/mock','pr-mock'],['#/practice/contests','pr-contests']]){
  await page.goto('about:blank');await page.goto(base+'/'+h);await page.locator('#'+id).waitFor();await page.waitForTimeout(1200);
  const place=await page.locator('#'+id).evaluate(el=>({top:el.getBoundingClientRect().top,end:innerHeight+scrollY>=document.documentElement.scrollHeight-2}));
  assert(place.top>=0&&(place.top<300||place.end)&&place.top<800,`${h} opens at its part: ${JSON.stringify(place)}`);
 }
 // Adding to a list by search: a click on a row of the search before adds nothing, and the next one adds what it shows, once.
 await page.goto(base+'/#/list/starred');await page.locator('.list-add-input').fill('angle bisector theorem');
 const before=await page.locator('.list-add-row').first().getAttribute('data-list-add-id');
 const added=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('mq-lists')||'{"items":[]}').items.find(l=>l.id==='starred')?.ids||[]);
 const had=await added();
 await page.evaluate(()=>{const input=document.querySelector('.list-add-input');input.value='quadratic formula';input.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('.list-add-row').click();});
 assert.deepEqual(await added(),had,'the card of the search before is not added');
 const row=page.locator('.list-add-row').first(),wanted=await row.getAttribute('data-list-add-id');assert.notEqual(wanted,before);
 await row.click();const now=await added();assert.equal(now.length,had.length+1);assert(now.includes(wanted));
 assert.equal(await page.locator('.list-add-input').inputValue(),'quadratic formula');
 // A built-in list has no editor: its address opens the list.
 await page.goto(base+'/#/list/route-amc-geometry/edit');await at('#/list/route-amc-geometry','.list-section');assert.equal(await page.locator('.ge').count(),0);
 assert.deepEqual(errors,[]);await page.close();
}
console.log('the group editor address, list sidebars, the textbook chapter rail, adding to a list by search and the All cards letter row (Special:AllCards): passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
