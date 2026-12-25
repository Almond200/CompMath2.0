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
await require("./check-progress.cjs")(browser,base);
for(const theme of ['light','dark']){
  // 1. Textbook layout: centered text, the rail to its left, its own setting.
  for(const width of [1100,1280,1700])for(const [sidebars,rail] of [['hide','hide'],['hide','show'],['show','hide'],['show','show']])
  for(const url of ['#/learn/geometry-1/g1.5/5','#/learn/algebra-2/a2.1/1']){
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
  // A textbook's Start button is readable on its own page, and chapter titles are not colored as links.
  {
    const page=await open(browser,{theme});
    await page.goto(base+'/#/learn/geometry-2');await page.locator('a.bk-start').waitFor();
    const ratio=await page.locator('a.bk-start').evaluate(el=>{
      const lum=c=>{const v=c.match(/[\d.]+/g).slice(0,3).map(x=>x/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2];};
      const s=getComputedStyle(el),a=lum(s.color),b=lum(s.backgroundColor);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
    ok(ratio>=4.5,`the Start button's contrast is ${ratio.toFixed(2)} (${theme})`);
    eq(await style(page.locator('.bk-toc-chh .bk-toc-t').first(),'color'),await varColor(page,'--text'),`chapter titles keep the text color (${theme})`);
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
    // The box is as wide as the one above it. A paper's 25 numbers fit one line on a laptop and wrap on a phone.
    for(const [width,oneLine] of [[1440,true],[375,false]]){
      await page.setViewportSize({width,height:900});await page.waitForTimeout(200);
      const m=await page.evaluate(()=>{const box=s=>document.querySelector(s).getBoundingClientRect(),n=[...document.querySelectorAll('.contest-nav .cn-nums > *')];
        return {nav:box('.contest-nav').width,above:box('.prob-chain').width,count:n.length,lines:new Set(n.map(e=>Math.round(e.getBoundingClientRect().top))).size,out:document.documentElement.scrollWidth-innerWidth};});
      assert(Math.abs(m.nav-m.above)<2,`the contest box is as wide as the box above it at ${width}: ${JSON.stringify(m)}`);
      assert(m.count===25&&(m.lines===1)===oneLine&&m.out<=0,`the contest numbers at ${width}: ${JSON.stringify(m)}`);
    }
    assert.deepEqual(page.errors,[]);await page.close();
  }
  // 8. Reset textbook: a blue text button between the counts and Continue; the app's confirm
  // popup; its X keeps everything, Reset forgets only this book's answers and reading.
  {
    const page=await open(browser,{theme});
    const stored=k=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'null'),k);
    await page.goto(base+'/#/learn/algebra-2');await page.locator('.bk-reset').waitFor();
    await page.evaluate(()=>localStorage.setItem('mq-learn2',JSON.stringify({v:1,tocDetail:true,read:{'algebra-2/A2.1/1':Date.now(),'other-book/x1.1/1':1},checks:{'algebra-2/A2.1#e1':{a:'3',ok:true},'algebra-2#f1':{a:'x'},'other-book/x1.1#e1':{a:'1'}}})));
    await page.reload();const reset=page.locator('.bk-reset');await reset.waitFor();
    ok(/^Continue with/.test(await page.locator('.bk-start').innerText()),`the seeded book offers Continue (${theme})`);
    eq(await style(reset,'color'),await varColor(page,'--accent'),`Reset textbook is blue (${theme})`);
    const ys=await page.evaluate(()=>['.bk-stats','.bk-reset','.bk-start'].map(q=>document.querySelector('.cp-root '+q).getBoundingClientRect().top));
    ok(ys[0]<ys[1]&&ys[1]<ys[2],`Reset textbook sits between the counts and Continue (${theme}): ${ys}`);
    await reset.click();let dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    eq((await dlg.locator('button[value="ok"]').innerText()).trim(),'Reset',`the popup's action is Reset (${theme})`);
    await dlg.locator('.app-confirm-cancel').click();await dlg.waitFor({state:'detached'});
    eq(Object.keys((await stored('mq-learn2')).checks).length,3,`Cancel keeps the answers (${theme})`);
    await reset.click();dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    await dlg.locator('.app-dialog-x').click();await dlg.waitFor({state:'detached'});
    eq(Object.keys((await stored('mq-learn2')).checks).length,3,`the X keeps the answers (${theme})`);
    await reset.click();dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    await dlg.locator('button[value="ok"]').click();await dlg.waitFor({state:'detached'});await page.waitForTimeout(200);
    const after=await stored('mq-learn2');
    assert.deepEqual(Object.keys(after.read),['other-book/x1.1/1'],'Reset forgets only this book\'s reading');checks++;
    assert.deepEqual(Object.keys(after.checks),['other-book/x1.1#e1'],'Reset forgets only this book\'s answers');checks++;
    eq(after.tocDetail,true,`Reset keeps the contents display choice (${theme})`);
    ok(/^Start with/.test(await page.locator('.bk-start').innerText()),`after Reset the book starts from the beginning (${theme})`);
    // The earlier textbooks' record is not touched, and contest problems met stay noted.
    const earlier={v:1,last:'S1.1',read:{},checks:{'S1.1#1':{a:'2',ok:true}},problems:{'2018-amc-10a-1':{notes:'kept'}}};
    await page.evaluate(e=>{localStorage.setItem('mq-learn',JSON.stringify(e));const r=JSON.parse(localStorage.getItem('mq-learn2'));r.problems={'2018-amc-10a-1':1};r.checks['algebra-2/A2.1#e1']={a:'3',ok:true};localStorage.setItem('mq-learn2',JSON.stringify(r));},earlier);
    await page.reload();await page.locator('.bk-reset').click();dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    await dlg.locator('button[value="ok"]').click();await dlg.waitFor({state:'detached'});await page.waitForTimeout(200);
    assert.deepEqual(await stored('mq-learn'),earlier,'Reset leaves the earlier record alone');checks++;
    ok((await stored('mq-learn2')).problems['2018-amc-10a-1']===1,`Reset keeps the contest problems met (${theme})`);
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
    // Hover captions are off until Settings turns them on (owner, 2026-12-23): no label shows, the
    // browser's included, and the button keeps its name for screen readers.
    {
      const off=await open(browser,{theme});await off.goto(base+'/#/settings');await off.locator('[data-set="hoverLabels"]').first().waitFor();
      eq(await off.locator('[data-set="hoverLabels"][aria-checked="true"]').innerText(),'Off',`hover captions start off (${theme})`);
      const shown=async()=>{await off.mouse.move(5,600);await off.locator('#settings-btn').hover();await off.waitForTimeout(700);return off.locator('#app-tip:visible').count();};   // by id: Settings' preview pictures one too
      eq(await shown(),0,`no caption shows by default (${theme})`);
      eq(await off.locator('#settings-btn').getAttribute('title'),null,`nor the browser's own (${theme})`);
      ok(await off.locator('#settings-btn').getAttribute('aria-label'),`the button keeps its name (${theme})`);
      await off.locator('[data-set="hoverLabels"][data-val="on"]').click();eq(await shown(),1,`turning the setting on shows them at once (${theme})`);
      await off.reload();await off.locator('[data-set="hoverLabels"]').first().waitFor();eq(await shown(),1,`and the choice is kept (${theme})`);
      assert.deepEqual(off.errors,[]);await off.close();
    }
    const page=await open(browser,{theme,prefs:{hoverLabels:'on'}});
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
    await page.goto(base+'/#/learn/algebra-2');await page.locator('.bk-reset').click();const dlg=page.locator('dialog.app-confirm');await dlg.waitFor();
    const x=dlg.locator('.app-dialog-x');ok(await x.isVisible(),`a confirmation has an X (${theme})`);
    eq(await x.getAttribute('aria-label'),'Close',`the X is named Close (${theme})`);
    eq(await dlg.evaluate(d=>getComputedStyle(d,'::backdrop').backgroundColor),await varColor(page,'--backdrop'),`popups share one backdrop (${theme})`);
    // A red confirmation keeps Cancel beside its action (owner, 2026-12-15) and opens on it.
    eq((await page.evaluate(()=>document.activeElement.textContent)).trim(),'Cancel',`a red confirmation opens on Cancel, so a stray Enter does nothing (${theme})`);
    const acts=await dlg.locator('.app-confirm-actions button').evaluateAll(b=>b.map(x=>x.textContent.trim()));
    assert.deepEqual(acts,['Cancel','Reset'],`a red confirmation has Cancel, then its action (${theme})`);checks++;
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
  // 12. The owner's UI asks of 2026-12-15.
  {
    const page=await open(browser,{theme});
    // No raw LaTeX in a textbook's links: A1.4.3's Practice this more names "Denesting $\sqrt{a \pm \sqrt{b}}$".
    const rawLinks=()=>page.evaluate(()=>[...document.querySelectorAll('#content a')].map(a=>a.textContent).filter(t=>/\$[^$]+\$/.test(t)));
    for(const url of ['#/learn/algebra-1/a1.4/3','#/learn/algebra-3/a3.5','#/learn/algebra-2/a2.1/1','#/learn/algebra-2/back/glossary']){
      await page.goto(base+'/'+url);await page.locator('#content .lp-main, #content .bk-body').first().waitFor();await page.waitForTimeout(500);
      assert.deepEqual(await rawLinks(),[],`no link on ${url} shows raw LaTeX (${theme})`);checks++;
    }
    // Special pages (the audit's items 1 to 3): a card name with math in the heading and the links.
    for(const cmd of ['whatlinkshere','problemsusing']){
      await page.goto(base+'/#/special/'+cmd+'/reciprocal-power-sums');await page.locator('.special-page').waitFor();await page.waitForTimeout(300);
      ok(await page.locator('.topic-header h1 .katex').count()===1&&!/\$/.test(await page.locator('.topic-header h1').innerText()),`Special:${cmd}'s heading typesets the card's math (${theme})`);
      assert.deepEqual(await rawLinks(),[],`no link on Special:${cmd} shows raw LaTeX (${theme})`);checks++;
    }
    await page.goto(base+'/#/learn/algebra-1/a1.4/3');await page.locator('.lesson-practice').waitFor();await page.waitForTimeout(300);
    ok(await page.locator('.lesson-practice a .katex').count()>0,`the lesson's Practice this more links typeset their math (${theme})`);
    // The button under a card's contest sections that folds the extra contests says so.
    await page.goto(base+'/#/f/dirichlet-convolution');const more=page.locator('.contest-refs .fam-more-btn');await more.waitFor();
    await more.click();eq((await more.innerText()).trim(),'Show fewer contests',`the contests' fold-up button says Show fewer contests (${theme})`);
    // A topic chip's hover label reads "Browse every card tagged".
    await page.goto(base+'/#/f/pythagorean-theorem');const chip=page.locator('.topic-chip').first();await chip.waitFor({state:'attached'});
    ok(/^Browse every card tagged /.test(await chip.evaluate(el=>el.dataset.hint||el.title||'')),`a topic chip says Browse every card tagged (${theme})`);
    // Browse by Tag is app-wide, so it is blue on Learn's green pages: the apply button, Clear,
    // the chosen chips and a chip's hover. Selected tags take at most half the space and scroll.
    await page.goto(base+'/#/learn');await page.locator('#lists-new').waitFor();
    const blue=await varColor(page,'--accent');
    ok(blue!==await varColor(page,'--space'),`Learn's area color differs from the app's blue (${theme})`);
    await page.locator('#adv-btn').click();const modal=page.locator('.adv-tagmodal');await modal.waitFor();
    const chips=modal.locator('#adv-tag-grid .adv-tag-chip');
    await chips.first().hover();await page.waitForTimeout(200);
    eq(await style(chips.first(),'color'),blue,`a tag's hover is blue (${theme})`);
    for(let i=0;i<3;i++)await chips.first().click();
    eq(await style(modal.locator('#adv-apply'),'backgroundColor'),blue,`Show N cards is blue (${theme})`);
    eq(await style(modal.locator('.adv-tag-sel').first(),'color'),blue,`the selected tags are blue (${theme})`);
    await modal.locator('#adv-reset').hover();await page.waitForTimeout(200);
    eq(await style(modal.locator('#adv-reset'),'color'),blue,`Clear's hover is blue (${theme})`);
    for(let i=0;i<70;i++)await chips.first().click();
    const h=await modal.evaluate(m=>{const r=q=>m.querySelector(q).getBoundingClientRect().height,sel=m.querySelector('#adv-tag-selected');return {all:r('.adv-lists'),sel:r('#adv-selected-wrap'),grid:r('.adv-grid-wrap'),scrolls:sel.scrollHeight>sel.clientHeight+1,last:sel.lastElementChild.getBoundingClientRect().bottom<=sel.getBoundingClientRect().bottom+1};});
    ok(h.sel<=h.all/2+1,`selected tags take at most half the space (${theme}): ${JSON.stringify(h)}`);
    ok(h.grid>=h.all/2-16,`Popular tags keeps at least half (${theme}): ${JSON.stringify(h)}`);
    ok(h.scrolls&&h.last,`the selected tags scroll, showing the newest (${theme})`);
    await page.keyboard.press('Escape');
    // New list: only the X, no Cancel; Import a list has Back, which returns to the two choices.
    await page.locator('#lists-new').click();const nl=page.locator('dialog.app-dialog');await nl.waitFor();
    eq(await nl.locator('button',{hasText:'Cancel'}).count(),0,`New list has no Cancel beside its X (${theme})`);
    ok(await nl.locator('.app-dialog-x').isVisible(),`New list has an X (${theme})`);
    ok(!(await nl.locator('[data-dlg="back"]').isVisible()),`the first step has no Back (${theme})`);
    await nl.locator('[data-dlg="import"]').click();const back=nl.locator('[data-dlg="back"]');
    ok(await back.isVisible()&&(await back.innerText()).trim()==='Back',`Import a list has Back (${theme})`);
    eq((await nl.locator('h3').innerText()).trim(),'Import a list',`the import step is titled (${theme})`);
    await back.click();
    eq((await nl.locator('h3').innerText()).trim(),'New list',`Back returns to New list (${theme})`);
    ok(await nl.locator('[data-dlg="blank"]').isVisible()&&!(await nl.locator('.nl-drop').isVisible())&&!(await back.isVisible()),`Back shows the two choices again (${theme})`);
    eq(await nl.evaluate(d=>document.getElementById(d.getAttribute('aria-labelledby'))?.textContent.trim()),'New list',`the popup is named by its heading (${theme})`);
    await nl.locator('.app-dialog-x').click();await nl.waitFor({state:'detached'});
    // The new books' search marks a glossary or index entry with the live books' fading blue band.
    for(const [q,group,sel] of [['Union and intersection','Glossary','.cp-gl-e'],['absolute value','Index','.cp-ix li']]){
      await page.goto(base+'/#/learn/algebra-2');const inp=page.locator('.cp-search input:visible').first();await inp.waitFor();
      await inp.fill(q);await page.locator('.cp-search .book-search-option:visible',{has:page.locator('.set-find-group',{hasText:new RegExp('^'+group+'$')})}).first().click();
      const found=page.locator(sel+'.bks-found');await found.waitFor();
      ok((await found.innerText()).toLowerCase().includes(q.toLowerCase()),`the ${group.toLowerCase()} result is marked (${theme})`);
      const band=await found.evaluate(el=>{const b=getComputedStyle(el,'::before');return {bg:b.backgroundColor,anim:b.animationName,top:b.top,left:b.left};});
      ok(band.anim==='bks-glow'&&/91, 140, 255/.test(band.bg),`the ${group.toLowerCase()} band is the app's blue (${theme}): ${JSON.stringify(band)}`);
      ok(band.top==='-4px'&&band.left==='-8px',`the band stays close to its entry (${theme}): ${JSON.stringify(band)}`);
      await page.waitForTimeout(1800);
      const y=await found.evaluate(el=>{const r=el.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),h:innerHeight,scroll:Math.round(scrollY)};});
      ok(y.top>80&&y.bottom<y.h,`the marked entry is in view below the header bars (${theme}): ${JSON.stringify(y)}`);
      if(theme==='light'){await page.waitForTimeout(3400);eq(await page.locator(sel+'.bks-found').count(),0,`the band fades away (${group})`);}
    }
    assert.deepEqual(page.errors,[]);await page.close();
  }
}
// 13. Contrast (audit, 2026-12-15): words on fills and tints reach 4.5:1 in both themes.
// The ratio of an element's text color to the background it sits on, with see-through
// backgrounds laid over their parents'.
const contrast=loc=>loc.evaluate(el=>{
  // Chrome reports a color-mix() as color(srgb r g b / a) with 0-1 channels.
  const rgba=c=>{const srgb=/^color\(srgb/.test(c),m=c.replace(/^color\(srgb/,'').match(/[\d.]+/g).map(Number);const v=m.length===3?[...m,1]:m;return srgb?[v[0]*255,v[1]*255,v[2]*255,v[3]]:v;};
  const over=(top,bot)=>{const a=top[3];return [0,1,2].map(i=>top[i]*a+bot[i]*(1-a)).concat(1);};
  let layers=[],n=el;while(n&&n.nodeType===1){const b=rgba(getComputedStyle(n).backgroundColor);if(b[3]>0)layers.push(b);if(b[3]===1)break;n=n.parentElement;}
  let bg=[255,255,255,1];for(const l of layers.reverse())bg=over(l,bg);
  const fg=over(rgba(getComputedStyle(el).color),bg);
  const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4;};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
  const [a,b]=[lum(fg),lum(bg)].sort((x,y)=>y-x);return Math.round((a+0.05)/(b+0.05)*100)/100;
});
for(const theme of ['light','dark']){
  const page=await open(browser,{theme});
  // Practice's Topics/Cards tabs.
  await page.goto(base+'/#/practice');const tab=page.locator('.concept-modes button[aria-selected="true"]');await tab.waitFor();
  const tc=await contrast(tab);ok(tc>=4.5,`the chosen concept tab reads at 4.5:1 (${theme}): ${tc}`);
  // Labels, badges and feedback, drawn on a card.
  await page.evaluate(()=>{const d=document.createElement('div');d.id='cx';d.className='card';d.innerHTML=
    ['amc','aime-early','aime-late','olympiad'].map(t=>`<span class="tagpill tagpill-${t}"><span class="tp-tier">${t}</span><span class="tp-imp tp-imp-lowest">LOWEST</span></span>`).join('')+
    ['MATHCOUNTS','AMC10','AMC12','AIME','Olympiad'].map(b=>`<span class="badge badge-${b}">${b}</span>`).join('')+
    '<span class="tp-imp tp-imp-lower">LOWER</span><span class="rs-verify ok">ok</span><span class="rs-verify bad">bad</span><span class="nl-error">error</span>'+
    '<p class="card-example">x</p><span class="pt-cell hl">10</span>';document.querySelector('.content').prepend(d);});
  for(const q of ['.tp-tier','.tp-imp','.badge','.rs-verify','.nl-error','.pt-cell.hl']){
    const all=page.locator('#cx '+q),n=await all.count();
    for(let i=0;i<n;i++){const c=await contrast(all.nth(i)),t=(await all.nth(i).innerText()).trim();ok(c>=4.5,`${q} "${t}" reads at 4.5:1 (${theme}): ${c}`);}
  }
  const ex=await page.locator('#cx .card-example').evaluate(el=>getComputedStyle(el,'::before').color);
  eq(ex,await varColor(page,'--gold-ink'),`the Example label uses the gold for words (${theme})`);
  eq(await style(page.locator('#cx .tp-imp-lowest').first(),'opacity'),'1',`importance labels are not faded (${theme})`);
  // Filled buttons in each area's color: white (light) or dark (dark) words.
  for(const a of ['methods','patterns','arena','practice','learn','formulas']){
    const c=await page.evaluate(a=>{const s=document.createElement('button');s.className='hp-btn';s.style.cssText=`background:var(--c-${a});color:var(--btn-on);border:0`;s.textContent='Go';document.querySelector('#cx').appendChild(s);return s.outerHTML;},a);
    const r=await contrast(page.locator('#cx button.hp-btn').last());ok(r>=4.5,`a filled ${a} button reads at 4.5:1 (${theme}): ${r}`);
  }
  // Use the subjects' palettes with the books' button selectors in both themes.
  await page.goto(base+'/#/learn/algebra-2');
  await page.locator('.bk-reset').waitFor();
  await page.evaluate(()=>{
    const sample=document.createElement('div');
    sample.id='book-colors';
    sample.innerHTML=['algebra','geometry','number-theory','combinatorics']
      .map(id=>`<div class="cp-root cp-${id}"><a class="bk-start">Start</a><button class="hp-btn cp-go">Check</button></div>`).join('');
    document.body.append(sample);
  });
  for (const btn of await page.locator('#book-colors .bk-start, #book-colors .cp-go').all()) {
    const ratio=await contrast(btn);
    ok(ratio>=4.5,`book button contrast (${theme}): ${ratio}`);
  }
  await page.locator('#book-colors').evaluate(el=>el.remove());
  // The red action of a confirmation (Reset textbook).
  await page.goto(base+'/#/learn/algebra-2');await page.locator('.bk-reset').click();
  const del=page.locator('dialog.app-confirm .app-confirm-danger');await del.waitFor();
  const dc=await contrast(del);ok(dc>=4.5,`a confirmation's red action reads at 4.5:1 (${theme}): ${dc}`);
  eq(await style(del,'backgroundColor'),await page.evaluate(()=>{const d=document.createElement('span');d.style.color='var(--danger)';document.body.appendChild(d);const c=getComputedStyle(d).color;d.remove();return c;}),`the red action uses the danger color (${theme})`);
  // A toast is a polite live region, so screen readers say it.
  await del.click();await del.waitFor({state:'detached'});   // Reset shows a toast ("… is reset")
  const toastEl=page.locator('#mq-toast');await toastEl.waitFor({state:'attached'});
  ok(await toastEl.getAttribute('role')==='status'&&await toastEl.getAttribute('aria-live')==='polite',`a toast is announced politely (${theme})`);
  assert.deepEqual(page.errors,[]);await page.close();
}
// 14. Screen readers and robustness (audit, 2026-12-15).
{
  const page=await open(browser,{prefs:{hoverLabels:'on'}});
  // The command suggestions: the search box is their combobox and follows the arrow keys.
  await page.goto(base+'/#/');const box=page.locator('#search-input');await box.fill('Special:');
  await page.locator('.cmd-suggest .cs-item').first().waitFor();
  eq(await box.getAttribute('role'),'combobox','the search box is the suggestions\' combobox');
  eq(await box.getAttribute('aria-expanded'),'true','the box says the suggestions are open');
  const active=()=>page.evaluate(()=>{const id=document.getElementById('search-input').getAttribute('aria-activedescendant'),o=id&&document.getElementById(id);return o?{id,sel:o.getAttribute('aria-selected'),on:o.classList.contains('is-active')}:null;});
  const a0=await active();ok(a0&&a0.sel==='true'&&a0.on,`the first suggestion is the active one: ${JSON.stringify(a0)}`);
  await box.press('ArrowDown');const a1=await active();
  ok(a1&&a1.id!==a0.id&&a1.sel==='true'&&a1.on,`the arrow key moves the active suggestion: ${JSON.stringify(a1)}`);
  eq(await page.locator('.cmd-suggest [aria-selected="true"]').count(),1,'one suggestion is selected');
  await box.press('Escape');await page.mouse.click(5,600);
  eq(await box.getAttribute('aria-expanded'),'false','the box says the suggestions are closed');
  // A stray % in a Special address no longer breaks the page.
  await page.goto(base+'/#/special/whatlinkshere/%');await page.waitForTimeout(800);
  ok(await page.locator('.content').count()>0,'a Special address with a stray % still opens a page');
  // Statistics: each row's label is a row heading, and each table is named by its heading.
  await page.goto(base+'/#/special/statistics');await page.locator('.special-table').first().waitFor();
  ok(await page.locator('.special-table th[scope="row"]').count()>10,'Statistics labels are row headings');
  ok(await page.locator('.special-table').first().evaluate(t=>!!document.getElementById(t.getAttribute('aria-labelledby'))),'each Statistics table is named by its heading');
  // A hover label stays while the pointer moves onto it.
  await page.locator('#settings-btn').hover();const tip=page.locator('.app-tip');await tip.waitFor({state:'visible'});
  const tb=await tip.boundingBox();await page.mouse.move(tb.x+tb.width/2,tb.y+tb.height/2,{steps:4});await page.waitForTimeout(400);
  ok(await tip.isVisible(),'the hover label can be pointed at');
  await page.keyboard.press('Escape');ok(!(await tip.isVisible()),'Escape closes the hover label');
  // A textbook check with an empty box says what to do.
  const chk=page.locator('[data-cp-check]').first();
  for(let n=1;n<=8;n++){await page.goto(base+'/#/learn/algebra-2/a2.1/'+n);await page.locator('.cp-root').first().waitFor();await page.waitForTimeout(300);if(await chk.count())break;}
  await chk.waitFor();
  const id=await chk.getAttribute('data-cp-check');await page.locator(`[data-cp-input="${id}"]`).fill('');await chk.click();
  const res=page.locator(`[data-cp-result="${id}"]`);
  ok(await res.isVisible()&&/Type an answer first/.test(await res.innerText()),'Check on an empty box asks for an answer');
  assert.deepEqual(page.errors,[]);await page.close();
}
// 15. The math tools (audit, 2026-12-15): whole numbers are read strictly, edge cases are
// explained, blank fields are not zeros, and every field has a name.
{
  const page=await open(browser);
  const tool=async(id,sel)=>{await page.goto(base+'/#/f/'+id);await page.locator(sel).first().waitFor();};
  const go=async(btn)=>{await page.locator(btn).click();await page.waitForTimeout(120);};
  await tool('multiplicative-order','.mp-a');await page.locator('.mp-a').fill('3.9');await go('.mp-go');
  ok(await page.locator('.mp-out .tool-err').isVisible(),'3.9 is not read as 3 in the powers tool');
  await tool('euclidean-algorithm','.eu-a');await page.locator('.eu-a').fill('-240');await go('.eu-go');
  ok(/gcd\(-240, 46\)/.test(await page.locator('.eu-out .tool-cap').innerText()),'Bézout keeps the sign of a negative a');
  await tool('vertex-form','.fg-f');await page.locator('.fg-f').fill('1/x');await page.locator('.fg-lo').fill('-2.03');await page.locator('.fg-hi').fill('2');await go('.fg-go');
  const dpath=await page.locator('.fg-svg .fg-curve').getAttribute('d');
  ok((dpath.match(/M/g)||[]).length>=2,'the graph of 1/x is not joined across x = 0');
  await page.locator('.fg-lo').fill('5');await go('.fg-go');
  eq(await page.locator('.fg-svg').evaluate(s=>s.childElementCount),0,'a bad x-range clears the old curve');
  await tool('chicken-mcnugget','.cm-a');await page.locator('.cm-a').fill('1');await go('.cm-go');
  ok(/no<\/b> total is impossible|no total is impossible/i.test(await page.locator('.cm-out').innerText()),'a coin of 1 makes every total reachable');
  await tool('quadratic-formula','.q-b');await page.locator('.q-b').fill('');await go('.q-go');
  ok(/Fill in a, b and c/.test(await page.locator('.q-out').innerText()),'a blank coefficient is not read as 0');
  eq(await page.locator('.q-b').getAttribute('aria-label'),'b, the coefficient of x','the quadratic tool\'s fields are named');
  await tool('geometric-series','.gs-r');await page.locator('.gs-r').fill('-0.5');await go('.gs-go');
  ok(await page.locator('.gs-svg rect[y="80"]').count()>0,'negative terms hang below the axis');
  ok(/alternate in sign/.test(await page.locator('.gs-cap').innerText()),'the caption says the terms alternate');
  await page.locator('.gs-a').fill('0');await go('.gs-go');
  ok(/every term is 0/.test(await page.locator('.gs-cap').innerText()),'a = 0 is explained');
  await tool('vietas-general','.vt-c');
  ok(/coefficients/.test(await page.locator('.vt-c').getAttribute('aria-label')||''),'a field is named by the words before it');
  assert.deepEqual(page.errors,[]);await page.close();
}
// 16. More math tools (audit, 2026-12-15): exact big numbers, honest edge cases and captions
// that show the working.
{
  const page=await open(browser);
  const tool=async(id,sel)=>{await page.goto(base+'/#/f/'+id);await page.locator(sel).first().waitFor();};
  const go=async(btn)=>{await page.locator(btn).click();await page.waitForTimeout(120);};
  const txt=async(sel)=>(await page.locator(sel).first().textContent())||'';
  await tool('clock-angle','.ck-h');await page.locator('.ck-h').fill('25');await page.locator('.ck-m').fill('0');await go('.ck-go');
  ok(await page.locator('.ck-cap .tool-err').isVisible(),'the clock refuses hour 25 instead of reading it as 1');
  await page.locator('.ck-h').fill('9');await go('.ck-go');
  ok(/360° − 270° = 90°/.test(await txt('.ck-cap')),'the clock caption shows the step to the smaller angle');
  await tool('bayes-theorem','.by-pr');await page.locator('.by-pr').fill('0');await page.locator('.by-sp').fill('100');await go('.by-go');
  ok(/undefined/.test(await txt('.by-out')),'Bayes says P(D | +) is undefined when no positive can happen');
  await tool('crt','.cr-m1');
  for(const [s,v] of [['.cr-a1','1'],['.cr-m1','999983'],['.cr-a2','2'],['.cr-m2','999979']])await page.locator(s).fill(v);
  await go('.cr-go');
  ok((await txt('.cr-out')).includes('249990750086'),'CRT is exact with moduli near a million');
  await tool('power-sums','.ps-n');await page.locator('.ps-n').fill('100000');await go('.ps-go');
  ok((await txt('.ps-out')).includes('25000500002500000000'),'the cube sum is exact for n = 100000');
  await tool('modular-inverse','.mi-a');await page.locator('.mi-a').fill('999999999999987');await page.locator('.mi-m').fill('999999999999989');await go('.mi-go');
  ok((await txt('.mi-out')).includes('499999999999987500000000000078'),'the inverse check multiplies exactly');
  await page.locator('.mi-a').fill('12586269025');await page.locator('.mi-m').fill('20365011074');await go('.mi-go');
  ok(/more steps/.test(await txt('.mi-out')),'a long Euclid chain says how many steps it leaves out');
  await tool('handshakes-diagonals','.hd-n');await page.locator('.hd-n').fill('2');await go('.hd-go');
  ok(/at least 3 vertices/.test(await txt('.hd-cap')),'two people make one handshake and no polygon');
  await tool('quadratic-formula','.q-a');
  for(const [s,v] of [['.q-a','1'],['.q-b','100000000'],['.q-c','1']])await page.locator(s).fill(v);
  await go('.q-go');
  ok(/-1e-8|−1e-8/.test(await txt('.q-out')),'the tiny root of x² + 10⁸x + 1 is not lost to rounding');
  await tool('finite-differences','.fd-s');await page.locator('.fd-s').fill('5 5 5');await go('.fd-go');
  ok(/degree-0/.test(await txt('.fd-out')),'a constant sequence is degree 0');
  await page.locator('.fd-s').fill('0.1 0.2 0.3 0.4');await go('.fd-go');
  ok(/degree-1/.test(await txt('.fd-out')),'decimal rounding does not hide a linear sequence');
  assert.deepEqual(page.errors,[]);await page.close();
}
// 17. Geometry widgets (audit, 2026-12-15): the inscribed angle on the minor arc, a handle
// dropped on the center, a collapsing triangle and a crossed polygon.
{
  const page=await open(browser);
  // Drags a widget's handle to (x, y) in the widget's own coordinates.
  // The point is mapped through the handle's own drawing, so another figure on the page can't
  // shift it, and the caption is read from the same widget.
  let widget=null;
  const dragTo=async(name,x,y)=>{
    const h=page.locator(`.geo-widget .geo-handle[data-pt="${name}"]`).first();
    await h.scrollIntoViewIfNeeded();
    widget=h.locator('xpath=ancestor::*[contains(concat(" ",normalize-space(@class)," ")," geo-widget ")][1]');
    const hb=await h.boundingBox();
    const [tx,ty]=await h.evaluate((el,[u,v])=>{const svg=el.ownerSVGElement,q=svg.createSVGPoint();q.x=u;q.y=v;const m=q.matrixTransform(svg.getScreenCTM());return [m.x,m.y];},[x,y]);
    await page.mouse.move(hb.x+hb.width/2,hb.y+hb.height/2);await page.mouse.down();
    await page.mouse.move(tx,ty,{steps:8});await page.mouse.up();
  };
  const cap=async()=>(await (widget||page.locator('.geo-widget').first()).locator('.geo-cap').first().textContent())||'';
  await page.goto(base+'/#/f/inscribed-angle-theorem');await page.locator('.geo-svg').first().waitFor();
  await dragTo('P',215,330);
  {const c=await cap();ok(/360° − /.test(c),'P on the minor arc is half the reflex central angle: '+c);}
  await dragTo('P',215,185);
  const P=page.locator('.geo-widget .geo-handle[data-pt="P"]').first();
  const dy=Math.abs(Number(await P.getAttribute('cy'))-185),dx=Math.abs(Number(await P.getAttribute('cx'))-215);
  ok(Math.hypot(dx,dy)>120,'a handle dropped on the center stays on the circle');
  await page.goto(base+'/#/f/law-of-sines');await page.locator('.geo-svg').first().waitFor();
  await dragTo('C',165,175);   // the midpoint of AB: A, B and C in a line
  ok(!/Infinity|NaN/.test(await cap()),'a flattened triangle never shows Infinity or NaN');
  const pt=async k=>{const h=page.locator(`.geo-widget .geo-handle[data-pt="${k}"]`).first();return [Number(await h.getAttribute('cx')),Number(await h.getAttribute('cy'))];};
  const [A,B,C]=[await pt('A'),await pt('B'),await pt('C')];
  ok(Math.abs((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))/Math.hypot(B[0]-A[0],B[1]-A[1])>5,'the triangle stops short of collapsing');
  await page.goto(base+'/#/f/shoelace-formula');await page.locator('.geo-svg').first().waitFor();
  await dragTo('P0',300,300);
  ok(/not a simple polygon/.test(await cap()),'a crossed polygon is not called its area');
  assert.deepEqual(page.errors,[]);await page.close();
}
console.log(`textbook centering and rail, Study sidebars, app-wide blue controls, answer choices, filter chips, page tools, the contest box, Reset textbook, hover labels, checkboxes, popups, focus rings, the settings previews' area colors, link math, Browse by Tag, New list, the textbooks' search band, text contrast, toasts, popup names, the command suggestions, Statistics, hover labels, empty answers, the math tools and their edge cases, the geometry widgets: ${checks} checks passed`);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
