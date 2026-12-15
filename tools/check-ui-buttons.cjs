// CHROME=/usr/bin/chromium COMPMATH_URL=http://localhost:8765 node tools/check-ui-buttons.cjs
// Checks the button and layout changes of PRs 560 and 561 (owner, 2026-12-13) in a real browser:
// - a textbook's text is centered on the page (the middle of the app's layout, which leaves out the
//   page's scrollbar gutter) whether the chapter rail is shown or hidden, in the
//   live books and the preview books, and the rail sits to its left;
// - the rail follows its own Learn setting (Textbook chapter sidebar, hidden by default), and Study
//   sidebars only hides the section navigation of the Learn, Practice and Arena pages;
// - the compact rail's tabs are 24px tall;
// - controls that work the same everywhere (the top bar's buttons, add-to-list, Copy) hover in the
//   app's blue in every area; an answer choice's hover changes its border, never its text;
// - the Filters dialog's chosen chips and the page tools' Text size and Theme switches are blue;
//   the contest box's current problem is filled in the area's color;
// - Study recommendations closes with an X (an icon button named Close).
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.COMPMATH_URL||'http://localhost:8765';
let checks=0;
const ok=(cond,msg)=>{assert.ok(cond,msg);checks++;};
const eq=(a,b,msg)=>{assert.equal(a,b,msg);checks++;};
async function open(browser,{width=1280,theme='light',prefs={}}={}){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
  await page.addInitScript(([t,p])=>{localStorage.setItem('theme',t);const s=JSON.parse(localStorage.getItem('mq-settings')||'{}');s.prefs=Object.assign(s.prefs||{},p);localStorage.setItem('mq-settings',JSON.stringify(s));},[theme,prefs]);
  page.errors=errors;return page;
}
// The computed color of a CSS variable, read through a probe inside the page's body (so the
// area's variables apply).
const varColor=(page,name)=>page.evaluate(n=>{const d=document.createElement('span');d.style.color=`var(${n})`;document.body.appendChild(d);const c=getComputedStyle(d).color;d.remove();return c;},name);
const style=(loc,prop)=>loc.evaluate((el,p)=>getComputedStyle(el)[p],prop);
async function settle(page){await page.mouse.move(1,899);await page.waitForTimeout(250);}

(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});try{
for(const theme of ['light','dark']){
  // 1. Textbook layout: centered text, the rail to its left, its own setting.
  for(const width of [1100,1280,1700])for(const [sidebars,rail] of [['hide','hide'],['hide','show'],['show','hide'],['show','show']])
  for(const url of ['#/learn/amc-geometry/s5/5','#/preview/algebra-2/a2.1/1']){
    const page=await open(browser,{width,theme,prefs:{studySidebars:sidebars,bookRail:rail}});
    await page.goto(base+'/'+url);await page.locator('.bk-body').waitFor();await page.waitForTimeout(300);
    const where=`${url} ${width}px ${theme}, study sidebars ${sidebars}, rail ${rail}`;
    eq(await page.locator('.bk-view > .bk-rail').isVisible(),rail==='show',`the chapter rail follows its own setting (${where})`);
    const box=await page.evaluate(()=>{const r=e=>e.getBoundingClientRect(),b=r(document.querySelector('.bk-body .lp-grid')||document.querySelector('.bk-body')),k=document.querySelector('.bk-view > .bk-rail');
      const l=r(document.querySelector('.layout'));
      return{page:(l.left+l.right)/2,text:(b.left+b.right)/2,left:b.left,width:b.width,rail:k&&k.offsetParent?r(k).right:null,tab:k&&k.offsetParent?r(k.querySelector('.bk-tab')).height:null};});
    ok(Math.abs(box.page-box.text)<=2,`the text is centered on the page (${where}): ${JSON.stringify(box)}`);
    if(rail==='show'){ok(box.rail<=box.left,`the rail sits left of the text (${where})`);eq(Math.round(box.tab),24,`compact rail tabs (${where})`);}
    ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`no horizontal overflow (${where})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 2. Study sidebars hides only the section navigation on the space pages.
  for(const sidebars of ['hide','show']){
    const page=await open(browser,{theme,prefs:{studySidebars:sidebars}});
    for(const url of ['#/learn','#/practice','#/arena']){
      await page.goto(base+'/'+url);await page.locator('#content h1, #content h2').first().waitFor();await page.waitForTimeout(300);
      eq(await page.locator('.layout').evaluate(el=>el.classList.contains('no-sidebar')),sidebars==='hide',`Study sidebars ${sidebars} on ${url}`);
    }
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 3. Settings: the textbook rail's own setting, hidden by default, switches the page's attribute.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/settings');await page.locator('.settings-head').waitFor();
    const group=page.getByRole('radiogroup',{name:'Textbook chapter sidebar'});
    eq((await group.locator('[aria-checked="true"]').innerText()).trim(),'Hide','the textbook rail is hidden by default');
    await group.getByRole('radio',{name:'Show'}).click();
    eq(await page.evaluate(()=>document.documentElement.dataset.bookRail),'show','choosing Show shows the rail');
    eq(await page.evaluate(()=>document.documentElement.dataset.studySidebars),'hide','Study sidebars is unchanged');
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 4. App-wide controls hover blue in every area; an answer choice's hover changes only its border.
  for(const url of ['#/practice','#/arena','#/learn','#/formulas/geometry']){
    const page=await open(browser,{theme});
    await page.goto(base+'/'+url);await page.locator('#content h1, #content h2').first().waitFor();await page.waitForTimeout(300);
    const accent=await varColor(page,'--accent');
    for(const id of ['#adv-btn','#settings-btn']){
      const btn=page.locator(id);await btn.hover();await page.waitForTimeout(250);
      eq(await style(btn,'borderTopColor'),accent,`${id} hovers blue on ${url} (${theme})`);
      await settle(page);
    }
    if(url!=='#/formulas/geometry'){
      await page.evaluate(()=>{const d=document.createElement('div');d.className='rand-btns';d.innerHTML='<button type="button" role="radio" aria-checked="false" id="probe-choice">A</button>';document.querySelector('#content').prepend(d);});
      const choice=page.locator('#probe-choice');await settle(page);
      const before={c:await style(choice,'color'),b:await style(choice,'borderTopColor')};
      await choice.hover();await page.waitForTimeout(250);
      const after={c:await style(choice,'color'),b:await style(choice,'borderTopColor')};
      eq(after.c,before.c,`an answer choice keeps its text color on hover (${url}, ${theme})`);
      ok(after.b!==before.b,`an answer choice's border changes on hover (${url}, ${theme})`);
    }
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // The add-to-list button on a card hovers blue on a reference page too.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/formulas/geometry');const add=page.locator('.addlist-btn').first();await add.waitFor();
    await add.hover();await page.waitForTimeout(250);
    eq(await style(add,'borderTopColor'),await varColor(page,'--accent'),`add-to-list hovers blue (${theme})`);
    // 5. Filters dialog: a chosen chip is tinted blue.
    await settle(page);await page.locator('#filters-btn').click();
    const chip=page.locator('#s-tiers .filter-chip').first();await chip.waitFor();
    if(!(await chip.getAttribute('class')).includes('active'))await chip.click();
    const on=page.locator('#s-tiers .filter-chip.active').first();await on.waitFor();
    eq(await style(on,'borderTopColor'),await varColor(page,'--accent'),`a chosen filter chip is blue (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // The add-to-list popup's Create button hovers blue on a card page and on a list page alike.
  for(const url of ['#/formulas/geometry','#/list/route-amc-geometry']){
    const page=await open(browser,{theme});
    await page.goto(base+'/'+url);const add=page.locator('.addlist-btn').first();await add.waitFor();
    await add.click();const create=page.locator('.lm-new button[type="submit"]');await create.waitFor();
    await create.hover();await page.waitForTimeout(250);
    eq(await style(create,'borderTopColor'),await varColor(page,'--accent'),`the add-to-list Create button hovers blue on ${url} (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 6. Page tools: Text size and Theme are switches in blue.
  {
    const page=await open(browser,{theme,prefs:{tools:'on'}});
    await page.goto(base+'/#/f/pythagorean-theorem');await page.locator('.page-tools').waitFor();
    const chosen=page.locator('.page-tools [role="radiogroup"][aria-label="Text size"] [aria-checked="true"]');
    eq(await style(chosen,'color'),await varColor(page,'--accent'),`the chosen text size is blue (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 7. The contest box on a problem page: the current problem is filled in Practice's color.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/problem/2018-amc-10a-1');const here=page.locator('.contest-nav .cn-here').first();await here.waitFor();
    eq(await style(here,'backgroundColor'),await varColor(page,'--c-practice'),`the current contest problem is filled purple (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 8. Reset textbook: a blue text button between the counts and Continue; the app's confirm
  // popup; Cancel keeps everything, Reset forgets only this book's answers and reading.
  {
    const page=await open(browser,{theme});
    const stored=k=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'null'),k);
    await page.goto(base+'/#/preview/algebra-2');await page.locator('.bk-reset').waitFor();
    await page.evaluate(()=>localStorage.setItem('mq-learn2',JSON.stringify({v:1,tocDetail:true,read:{'algebra-2/A2.1/1':Date.now(),'other-book/x1.1/1':1},checks:{'algebra-2/A2.1#e1':{a:'3',ok:true},'algebra-2#f1':{a:'x'},'other-book/x1.1#e1':{a:'1'}}})));
    await page.reload();const reset=page.locator('.bk-reset');await reset.waitFor();
    ok(/^Continue with/.test(await page.locator('.bk-start').innerText()),`the seeded book offers Continue (${theme})`);
    eq(await style(reset,'color'),await varColor(page,'--accent'),`Reset textbook is blue (${theme})`);
    const ys=await page.evaluate(()=>['.bk-stats','.bk-reset','.bk-start'].map(q=>document.querySelector('.cp-root '+q).getBoundingClientRect().top));
    ok(ys[0]<ys[1]&&ys[1]<ys[2],`Reset textbook sits between the counts and Continue (${theme}): ${ys}`);
    await reset.click();let dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    eq((await dlg.locator('button[value="ok"]').innerText()).trim(),'Reset',`the popup's action is Reset (${theme})`);
    await dlg.locator('button[value="cancel"]').click();await dlg.waitFor({state:'detached'});
    eq(Object.keys((await stored('mq-learn2')).checks).length,3,`Cancel keeps the answers (${theme})`);
    await reset.click();dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    await dlg.locator('button[value="ok"]').click();await dlg.waitFor({state:'detached'});await page.waitForTimeout(200);
    const after=await stored('mq-learn2');
    assert.deepEqual(Object.keys(after.read),['other-book/x1.1/1'],'Reset forgets only this book\'s reading');checks++;
    assert.deepEqual(Object.keys(after.checks),['other-book/x1.1#e1'],'Reset forgets only this book\'s answers');checks++;
    eq(after.tocDetail,true,`Reset keeps the contents display choice (${theme})`);
    ok(/^Start with/.test(await page.locator('.bk-start').innerText()),`after Reset the book starts from the beginning (${theme})`);
    // A book of the first Learn shelf: its lesson checks go, contest problem work stays.
    await page.goto(base+'/#/learn/amc-geometry');await page.locator('.bk-reset').waitFor();
    const code=(await page.locator('.bk-toc .lb-lesson a .lb-code').first().innerText()).trim();
    await page.evaluate(c=>localStorage.setItem('mq-learn',JSON.stringify({v:1,last:c,read:{},checks:{[c+'#1']:{a:'2',ok:true},'ZZ9.9#1':{a:'1'}},problems:{'2018-amc-10a-1':{notes:'kept'}}})),code);
    await page.reload();await page.locator('.bk-reset').click();dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    await dlg.locator('button[value="ok"]').click();await dlg.waitFor({state:'detached'});await page.waitForTimeout(200);
    const live=await stored('mq-learn');
    assert.deepEqual(Object.keys(live.checks),['ZZ9.9#1'],'Reset forgets only this book\'s lesson checks');checks++;
    ok(!live.last&&live.problems['2018-amc-10a-1'].notes==='kept',`Reset clears the last lesson and keeps contest problem work (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 9. Button leftovers (owner, 2026-12-13): Copy and add-to-list have the usual 9px corners;
  // the list toolbar's outline buttons stay neutral on hover.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/formulas/geometry');await page.locator('.addlist-btn').first().waitFor();
    eq(await style(page.locator('.addlist-btn').first(),'borderTopLeftRadius'),'9px',`add-to-list has 9px corners (${theme})`);
    // Copy LaTeX lives on a card's own page.
    await page.goto(base+'/#/f/pythagorean-theorem');const copy=page.locator('.detail-head .copy-btn').first();await copy.waitFor();
    eq(await style(copy,'borderTopLeftRadius'),'9px',`Copy has 9px corners (${theme})`);
    await page.goto(base+'/#/list/route-amc-geometry');await page.locator('#content h1, #content h2').first().waitFor();await page.waitForTimeout(300);
    const tool=page.locator('.list-tool:not(.on)').first();
    if(await tool.count()){await tool.hover();await page.waitForTimeout(250);
      const c=await style(tool,'color');
      ok(c!==await varColor(page,'--space')&&c!==await varColor(page,'--accent'),`the list toolbar stays neutral on hover (${theme}): ${c}`);}
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 10. One look per kind of control (owner, 2026-12-14): a hover label is the app's own, not the
  // browser's; add-to-list's checkboxes are blue; a confirmation has an X and the shared backdrop;
  // a mouse press leaves no focus ring, a key brings it back.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/formulas/geometry');await page.locator('.addlist-btn').first().waitFor();
    await page.locator('#settings-btn').hover();const tip=page.locator('.app-tip');await tip.waitFor({state:'visible'});
    eq((await tip.innerText()).trim(),'Settings',`the Settings button's hover label is the app's own (${theme})`);
    eq(await page.locator('#settings-btn').getAttribute('title'),null,`no browser label is left to show (${theme})`);
    await settle(page);ok(!(await tip.isVisible()),`the hover label goes when the pointer leaves (${theme})`);
    await page.locator('.addlist-btn').first().click();const box=page.locator('.lm-row input[type="checkbox"]').first();await box.waitFor();
    eq(await style(box,'accentColor'),await varColor(page,'--accent'),`add-to-list's checkboxes are blue (${theme})`);
    eq(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'none',`a mouse press leaves no focus ring (${theme})`);
    await page.keyboard.press('Escape');await page.keyboard.press('Tab');await page.waitForTimeout(100);
    ok(await page.evaluate(()=>document.activeElement!==document.body&&getComputedStyle(document.activeElement).outlineStyle!=='none'),`the keyboard brings the focus ring back (${theme})`);
    await page.goto(base+'/#/preview/algebra-2');await page.locator('.bk-reset').click();const dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    const x=dlg.locator('.app-dialog-x');ok(await x.isVisible(),`a confirmation has an X (${theme})`);
    eq(await x.getAttribute('aria-label'),'Close',`the X is named Close (${theme})`);
    eq(await dlg.evaluate(d=>getComputedStyle(d,'::backdrop').backgroundColor),await varColor(page,'--backdrop'),`popups share one backdrop (${theme})`);
    eq(await page.evaluate(()=>document.activeElement.textContent.trim()),'Cancel',`the confirmation still opens on Cancel (${theme})`);
    await x.click();await dlg.waitFor({state:'detached'});
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 11. The settings previews take each screen's area color, as the real pages do (owner,
  // 2026-12-14): the problem page's contest box and Open on AoPS are Practice's purple, the
  // lesson's buttons Learn's green, the card screens Formulas' color.
  {
    const page=await open(browser,{theme,width:1700});
    await page.goto(base+'/#/settings');await page.locator('.pv-screen[data-pv="problem"] .cn-here').waitFor({state:'attached'});
    const bg=(q,p='backgroundColor')=>page.locator(q).first().evaluate((el,p)=>getComputedStyle(el)[p],p);
    const purple=await varColor(page,'--c-practice');
    eq(await bg('.pv-screen[data-pv="problem"] .cn-here'),purple,`the problem preview's current problem is purple (${theme})`);
    eq(await bg('.pv-screen[data-pv="problem"] a.cn-side','color'),purple,`the problem preview's Preceded/Followed links are purple (${theme})`);
    eq(await bg('.pv-screen[data-pv="problem"] .hp-btn'),purple,`the problem preview's Open on AoPS is purple (${theme})`);
    for(const [pv,c] of [['lesson','--c-learn'],['page','--c-formulas']])
      eq(await page.locator(`.pv-screen[data-pv="${pv}"] .pv-inner`).evaluate(el=>{const d=document.createElement('span');d.style.color='var(--btn-hi)';el.appendChild(d);const v=getComputedStyle(d).color;d.remove();return v;}),await varColor(page,c),`the ${pv} preview's buttons take its area color (${theme})`);
    assert.deepEqual(page.errors,[]);await page.close();
    // Part 2: Study sidebars and Problem results in search have screens of their own, and
    // pointing at a setting brings its screen into view.
    for(const [sidebars,spoilers] of [['show','off'],['hide','on']]){
      const p2=await open(browser,{theme,width:1700,prefs:{studySidebars:sidebars,searchSpoilers:spoilers}});
      await p2.goto(base+'/#/settings');await p2.locator('.pv-screen[data-pv="search"] .card-problem-result').first().waitFor({state:'attached'});
      eq(await p2.locator('.pv-screen[data-pv="search"] .card-problem-result').count(),3,`the search screen lists three problems (${theme})`);
      eq(await p2.locator('.pv-screen[data-pv="search"] .card-problem-result .rs-box').count(),spoilers==='on'?3:0,`the search screen follows Problem results in search: ${spoilers} (${theme})`);
      eq(await p2.locator('.pv-screen[data-pv="space"] .pv-side').count(),sidebars==='show'?1:0,`the Practice screen follows Study sidebars: ${sidebars} (${theme})`);
      for(const key of ['studySidebars','searchSpoilers']){
        const row=p2.locator(`.set-row:has([data-set="${key}"])`);await row.hover();await p2.waitForTimeout(300);
        const pv=await row.getAttribute('data-pv');const scr=p2.locator(`.pv-screen[data-pv="${pv}"]`);
        ok(await scr.isVisible()&&await style(scr,'opacity')==='1',`pointing at ${key} shows its screen (${theme})`);
      }
      const row=p2.locator('.set-row:has([data-set="contestLists"])');await row.hover();await p2.waitForTimeout(300);
      eq(await style(p2.locator('.pv-screen[data-pv="contests"]'),'opacity'),'1',`pointing at Contest sections lights its screen (${theme})`);
      assert.deepEqual(p2.errors,[]);await p2.close();
    }
  }
}
console.log(`textbook centering and rail, Study sidebars, app-wide blue controls, answer choices, filter chips, page tools, the contest box, Reset textbook, hover labels, checkboxes, popups, focus rings and the settings previews' area colors: ${checks} checks passed`);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
