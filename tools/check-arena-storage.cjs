// Run against a served checkout with COMPMATH_URL and optionally CHROME.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const base = (process.env.COMPMATH_URL || 'http://localhost:8765').replace(/\/$/, '');

async function check(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const oldProblem = '2018-amc-10a-1', nextProblem = '2018-amc-10a-2';
  const attempt = {session:'placement', slug:oldProblem, identity:oldProblem, subjects:['alg'],
    outcome:'correct', answer:'A', elo:1200, at:1000};
  const session = {id:'placement', updated:1500, focus:'mixed', pace:'matched', length:6,
    placement:true, closed:false, last:null, slot:{slug:nextProblem, identity:nextProblem, draft:'B'}};
  const oldArena = {version:1, events:[attempt], session};
  const lesson = {id:'lesson-open', source:'learn', type:'exposure', kind:'lesson', item:'G1.1.5', outcome:'opened', at:2000};
  const previouslyOpened = {id:'archive-open', source:'archive', type:'exposure', kind:'problem',
    item:'2026-amc-12b-19', outcome:'opened', at:3000};
  const oldActivity = {version:1, events:[lesson,previouslyOpened]};
  await page.goto(base + '/#/settings');
  await page.waitForSelector('.progress-export');
  await page.evaluate(([arena, activity]) => {
    localStorage.setItem('mq-arena', JSON.stringify(arena));
    localStorage.setItem('mq-learning-activity', JSON.stringify(activity));
  }, [oldArena, oldActivity]);

  // A student's old records are there before the app opens, and the app reads them as it starts.
  await page.reload();
  await page.goto(base + '/#/arena/session');
  await page.locator('.arena-st .prob-statement:not(:empty)').waitFor();
  assert.equal(await page.locator('.arena-st').getAttribute('data-slug'), nextProblem);
  assert.equal(await page.locator('[data-practice-answer][aria-checked="true"]').innerText(), 'B');
  const migrated = await page.evaluate(() => StudyStorage.snapshot());
  assert.deepEqual(migrated.arena.events, oldArena.events);
  assert.deepEqual(migrated.activity.events.sort((a,b) => a.at-b.at), oldActivity.events);
  const canonical = await page.evaluate(slug => Arena.canonical(slug),previouslyOpened.item);
  assert(!migrated.arena.session.round.items.some(item => item.identity === canonical));
  assert(!migrated.arena.session.round.items.some(item => item.identity === attempt.identity));
  assert.equal(migrated.arena.session.round.items.length,1);
  assert.equal(await page.locator('.arena-set-nav .cn-nums a').count(),0);
  assert.equal(await page.getByRole('timer').count(),0);
  assert.equal(migrated.arena.session.round.deadline,null);
  assert.equal(migrated.arena.session.round.items[0].slug,nextProblem);
  assert.deepEqual(await page.evaluate(() => [localStorage.getItem('mq-arena'), localStorage.getItem('mq-learning-activity')]), [null,null]);

  await page.getByRole('button', {name:'Clear answer'}).click();
  await page.waitForFunction(async () => (await Arena.read()).session.round.items[0].draft === '');
  await page.locator('[data-practice-answer="C"]').click();
  await page.waitForFunction(async () => (await Arena.read()).session.round.items[0].draft === 'C');
  await page.reload();
  await page.locator('[data-practice-answer="C"][aria-checked="true"]').waitFor();
  assert.deepEqual(await page.evaluate(async () => (await Arena.read()).events), [attempt]);

  const lab = await context.newPage();
  await lab.goto(base + '/#/settings'); await lab.waitForFunction(() => window.LearningActivity);
  await lab.evaluate(() => LearningActivity.record('quiz','attempt','vietas-quadratic','correct','card'));
  const snap = await page.evaluate(() => StudyStorage.snapshot());
  assert.equal(snap.activity.events.length, 3);
  assert(snap.activity.events.some(e => e.id === lesson.id));
  assert(snap.activity.events.some(e => e.source === 'quiz'));
  // An invalid activity import must also roll back the Arena writes in the same transaction.
  await assert.rejects(page.evaluate(arena => StudyStorage.restore(arena, {version:99,events:[]}),
    {version:1, events:[{...attempt, slug:'imported', identity:'imported'}], session:null}));
  assert.deepEqual(await page.evaluate(() => StudyStorage.snapshot()), snap);
  await page.evaluate(async snapshot => {
    await StudyStorage.restore(snapshot.arena, snapshot.activity);
    await StudyStorage.restore(snapshot.arena, snapshot.activity);
  }, snap);
  assert.deepEqual(await page.evaluate(() => StudyStorage.snapshot()), snap);
  const correct = await page.evaluate(slug => PracticeSessions.officialKey(slug),nextProblem);
  const incorrect = correct === 'A' ? 'B' : 'A';
  await page.locator(`[data-practice-answer="${incorrect}"]`).click();
  await page.getByRole('button',{name:'Submit answer',exact:true}).click();
  await page.getByText('First try was incorrect. You have one try left.').waitFor();
  assert.equal(await page.locator('[aria-current="step"]').getAttribute('data-result'),'Incorrect');
  assert.equal(await page.locator('[data-practice-answer][aria-checked="true"]').innerText(),incorrect);
  assert(await page.getByRole('button',{name:'Next problem'}).isDisabled());
  await page.reload();
  await page.getByText('First try was incorrect. You have one try left.').waitFor();
  await page.locator(`[data-practice-answer="${correct}"]`).click();
  await page.getByRole('button',{name:'Submit answer',exact:true}).click();
  await page.locator('.arena-result-status[data-result="correct"]').waitFor();
  assert.equal(await page.getByText('I’ve seen this problem',{exact:true}).count(),0);
  assert.equal(await page.locator('.practice-question').getByText(/^Problem 1 of|Elo$/).count(),0);
  assert.equal(await page.locator('[aria-current="step"]').getAttribute('data-result'),'Correct');
  assert(await page.locator('.arena-response .practice-answer').isVisible());
  assert.equal(await page.locator('.arena-response [aria-checked="true"]').innerText(),correct);
  assert.match(await page.locator('[data-placement-elo]').innerText(), /^Current estimated Elo: .*→/);
  assert.equal(await page.locator('.arena-st .statement-credit').count(),0);
  assert.equal(await page.getByRole('button',{name:'Previous',exact:true}).count(),0);
  for (let index=1; index<14; index++) {
    await page.getByRole('button',{name:'Next problem'}).click();
    await page.locator(`[data-problem-index="${index}"][aria-current="step"]`).waitFor();
    await page.getByRole('button',{name:'Give up',exact:true}).click();
    await page.getByRole('dialog').getByRole('button',{name:'Give up',exact:true}).click();
    await page.getByText('Incorrect',{exact:true}).waitFor();
  }
  const delivered = await page.evaluate(() => Arena.read());
  const identities = delivered.session.round.items.map(item => item.identity);
  assert.equal(new Set(identities).size,14);
  assert(!identities.includes(attempt.identity) && !identities.includes(canonical));
  assert(new Set(delivered.session.round.items.map(item => item.elo)).size >= 4);
  await page.getByRole('heading',{name:'Placement complete'}).waitFor();
  assert.equal(await page.locator('.practice-result-row').count(),15,'original result plus the remaining placement problems');
  assert.equal(await page.locator('.insight-cell').count(),15);
  assert(await page.locator('[data-study-result]').count() <= 3);
  assert.equal(await page.getByRole('combobox',{name:'Recommendation type'}).count(),0);
  const highest = page.locator('.insight-notes p').filter({hasText:'Highest-rated solve'}).getByRole('link');
  const highestHref = await highest.getAttribute('href');
  const highestSlug = await highest.getAttribute('data-problem-preview');
  assert.match(highestHref,/^#\/arena\/review\/placement\/\d+$/);
  await highest.click();
  await page.waitForURL(url => url.hash === highestHref);
  assert.equal(await page.locator('.arena-st').getAttribute('data-slug'),highestSlug);
  const resultsButton = page.getByRole('link',{name:'Back to Results overview', exact:true});
  await resultsButton.click();
  await page.waitForURL(url => url.hash === '#/arena/review/placement');
  assert.match(await page.locator('.practice-results-meta').innerText(),/Textbooks to start with: Algebra (I+), Geometry \1, Number Theory \1, and Combinatorics & Probability \1\./);
  await page.locator('.practice-result-row').nth(1).click();
  await page.locator('.practice-explanation').waitFor();
  await page.locator('.arena-st .statement-credit').waitFor();
  assert(await page.getByRole('navigation',{name:'Review problems'}).isVisible());
  const marker = page.locator('.review-mistake');
  assert.equal(await marker.getAttribute('open'),null);
  await marker.locator('summary').click();
  assert(await marker.getByText(/Think about what went wrong on your first try/).isVisible());
  assert.equal(await marker.locator('[data-mistake-reason="timing"]').count(),0);
  const concept = marker.locator('[data-mistake-reason="concept"]');
  const starting = marker.locator('[data-mistake-reason="starting"]');
  const nextSteps = page.locator('.review-next');
  // A problem with a follow-up adds advice for the chosen labels in a block of its own; the rest of Next steps stays.
  const fixedSteps = () => nextSteps.evaluate(el => [...el.querySelectorAll('*')]
    .filter(node => !node.children.length && !node.closest('[data-review-guidance]')).map(node => node.textContent).join('\n'));
  const resources = await fixedSteps();
  await concept.click();
  await starting.click();
  await marker.locator('summary').filter({hasText:'2 selected'}).waitFor();
  assert.equal(await fixedSteps(),resources,'labels only affect study evidence');
  const oldMark = await page.evaluate(async () => (await StudyStorage.readActivity('mistake'))[0]);
  await page.reload();
  await marker.locator('summary').filter({hasText:'2 selected'}).click();
  assert.equal(await concept.getAttribute('aria-pressed'),'true');
  assert.equal(await starting.getAttribute('aria-pressed'),'true');
  await concept.click();
  await marker.locator('summary').filter({hasText:'1 selected'}).waitFor();
  assert.equal(await starting.getAttribute('aria-pressed'),'true');
  await marker.getByRole('button',{name:'Deselect all',exact:true}).click();
  await marker.locator('summary').filter({hasText:'Optional'}).waitFor();
  await page.evaluate(async mark => {
    await StudyStorage.restore(null, {version:1, events:[{...mark, at:mark.at - 1}]});
  },oldMark);
  assert.equal(await page.evaluate(async slug => (await LearningActivity.mistakesFor('arena','placement')).get(slug),nextProblem),undefined);
  await page.getByText('Arena overview',{exact:true}).click();
  const recommendations = page.locator('#arena-study');
  await recommendations.locator('.arena-study-row').first().waitFor();
  // Placement decides the first suggestion, and the problems it drew differ from run to run.
  const suggested = await page.evaluate(async () => Arena.suggestedSubject(Arena.ratings((await Arena.read()).events)));
  const suggestedLabel = {alg:'Algebra',cp:'Counting & Probability',geo:'Geometry',nt:'Number Theory'}[suggested];
  await page.locator('#arena-session').getByText('Suggested subject: ' + suggestedLabel, {exact:true}).waitFor();
  assert.equal(await page.locator('#arena-start [name="focus"]:checked').inputValue(),suggested,'the first rated set starts at the suggestion');
  const openStudy = recommendations.getByRole('button',{name:'See all',exact:true});
  const previewList = recommendations.locator('.arena-study-row h4');
  const previewRows = await previewList.allInnerTexts();
  const dialog = page.getByRole('dialog',{name:'Study recommendations'});
  const filter = dialog.getByRole('combobox',{name:'Study recommendation subject'});
  const type = dialog.getByRole('combobox',{name:'Recommendation type'});
  const visibleRows = dialog.locator('.arena-study-row h4');
  assert.equal(previewRows.length,3);
  assert.equal(await recommendations.locator('select').count(),0);
  assert.equal(await dialog.count(),0);
  const period = page.getByRole('combobox',{name:'Overall rating trend period'});
  await period.selectOption('3');
  assert.equal(await period.evaluate(select => getComputedStyle(select).backgroundImage),'none');
  await openStudy.scrollIntoViewIfNeeded();
  const dashboardTitle = page.locator('.space-home-head h1');
  const dashboardTitleBox = await dashboardTitle.boundingBox();
  await openStudy.click();
  await dialog.waitFor();
  assert.deepEqual(await dashboardTitle.boundingBox(),dashboardTitleBox);
  const title = dialog.getByRole('heading',{name:'Study recommendations'});
  const dialogTitleBox = await title.boundingBox();
  assert(await visibleRows.count() > 3);
  assert.deepEqual((await visibleRows.allInnerTexts()).slice(0,3),previewRows);
  assert.deepEqual(await previewList.allInnerTexts(),previewRows);
  assert(await filter.isVisible());
  assert(await type.isVisible());
  assert.equal(await filter.evaluate(select => getComputedStyle(select).backgroundImage),'none');
  await filter.selectOption('alg');
  await filter.selectOption('all');
  await type.selectOption('card');
  const cardRows = await visibleRows.allInnerTexts();
  assert(cardRows.length && cardRows.every(text => /^(Formula|Method|Pattern) to revisit/.test(text)));
  await type.selectOption('topic');
  const topicRows = await visibleRows.allInnerTexts();
  assert(topicRows.length && topicRows.every(text => /^Topic to revisit/.test(text)));
  await dialog.locator('.arena-study-dialog-body').evaluate(el => el.scrollTop = el.scrollHeight);
  assert.deepEqual(await title.boundingBox(),dialogTitleBox);
  await dialog.getByRole('button',{name:'Close',exact:true}).click();
  await dialog.waitFor({state:'hidden'});
  assert.deepEqual(await previewList.allInnerTexts(),previewRows);
  assert(await openStudy.evaluate(el => el === document.activeElement));
  await openStudy.click();
  assert.equal(await type.inputValue(),'all');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  const reasons = recommendations.locator('.arena-study-row p a');
  assert.match(await reasons.first().getAttribute('href'),/^#\/arena\/review\/placement\/\d+$/);
  await page.mouse.move(0,0);
  assert.equal(await reasons.first().evaluate(link => getComputedStyle(link).textDecorationLine),'none');
  await reasons.first().hover();
  assert.equal(await reasons.first().evaluate(link => getComputedStyle(link).textDecorationLine),'underline');
  await page.mouse.move(0,0);
  assert.equal(await recommendations.getByRole('button',{name:/refresh/i}).count(),0);
  assert.equal(await recommendations.getByText('Recommendations updated',{exact:true}).count(),0);
  assert(await recommendations.getByText('Based on the Arena problems you’ve worked on recently.').isVisible());
  const historyLink = page.locator('.arena-history-row a').first();
  await page.mouse.move(0,0);
  assert.equal(await historyLink.evaluate(link => getComputedStyle(link).textDecorationLine),'none');
  await historyLink.hover();
  assert.equal(await historyLink.evaluate(link => getComputedStyle(link).textDecorationLine),'underline');
  await page.mouse.move(0,0);
  const arenaSuggestions = await recommendations.locator('.arena-study-row').allInnerTexts();
  await page.evaluate(async ([slug, answer]) => {
    const set = PracticeSessions.create('Practice isolation', 'Any', [slug, '2026-amc-12b-19']);
    PracticeSessions.answer(set, slug, answer);
    const other = set.slugs[1];
    PracticeSessions.answer(set, other, PracticeSessions.officialKey(other) === 'A' ? 'B' : 'A');
    PracticeSessions.finish(set);
    PracticeSessions.save(localStorage, set);
    await LearningActivity.saveMistakes('practice',set.id,other,['concept']);
  },[nextProblem,correct]);
  await page.reload();
  await recommendations.locator('.arena-study-row').first().waitFor();
  assert.deepEqual(await recommendations.locator('.arena-study-row').allInnerTexts(),arenaSuggestions,
    'Arena guidance is the same after Practice attempts and mistake reasons');
  await page.evaluate(() => {
    const history = LearningActivity.history;
    window.recommendationReads = 0;
    LearningActivity.history = (...args) => {
      window.recommendationReads++;
      return history(...args);
    };
  });
  await lab.evaluate(slug => LearningActivity.saveMistakes('arena','placement',slug,['concept']),nextProblem);
  await page.waitForFunction(() => window.recommendationReads > 0);
  assert.equal(await recommendations.locator('select').count(),0);
  assert.equal(await page.locator('#arena-start [name="focus"][value="mixed"]').count(),0);
  const subject = page.getByRole('button',{name:'Algebra',exact:true});
  // The fold-out arrow is drawn with two borders, not a character.
  assert.notEqual(await subject.evaluate(el => getComputedStyle(el,'::before').borderRightWidth), '0px');
  await subject.click();
  assert.equal(await subject.getAttribute('aria-expanded'),'true');
  assert(await page.locator('#arena-subject-alg').isVisible());
  assert.equal(await page.locator('#arena-subject-alg a[href^="#/practice"]').count(),0);
  await page.locator('label').filter({has:page.locator('[name="focus"][value="cp"]')}).click();
  assert.match(await page.locator('[data-arena-target]').innerText(), /^\d+ problems around -?[\d,]+ Elo, about \d+ minutes\. The clock starts right away/);
  await page.locator('label').filter({has:page.locator('[name="length"][value="2"]')}).click();
  await page.getByRole('button',{name:'Start rated set'}).click();
  await page.locator('.arena-st .prob-statement:not(:empty)').waitFor();
  const next = await page.evaluate(() => Arena.read());
  assert.equal(next.session.round.items.length,2);
  assert.match(await page.locator('.arena-set-nav h1').innerText(), /^Counting & Probability -?\d+$/);
  assert.equal(await page.locator('.arena-set-nav .cn-nums a').count(),2);
  await page.getByText('Arena overview',{exact:true}).click();
  await page.getByRole('link',{name:'Resume set'}).waitFor();
  const dashboardClock = page.locator('.arena-resume [role="timer"]');
  const left = await dashboardClock.innerText();
  await page.waitForFunction(before=>document.querySelector('.arena-resume [role="timer"]')?.textContent !== before,left);
  await page.getByRole('link',{name:'Resume set'}).click();
  await page.getByRole('timer').waitFor();
  assert.equal(await page.evaluate(async () => (await Arena.read()).session.round.deadline),next.session.round.deadline);
  const time = await page.getByRole('timer').innerText();
  const [min,sec] = time.split(':').map(Number);
  assert(min*60 + sec < next.session.round.limitMs / 1000);
  await page.locator('.arena-set-nav .cn-nums a').last().click();
  await page.locator(`.arena-st[data-slug="${next.session.round.items[1].slug}"] .prob-statement:not(:empty)`).waitFor();
  const ratedSlug = next.session.round.items[1].slug;
  const answers = await page.evaluate(slug => {
    const grade = PracticeSessions;
    const key = grade.exactKey(slug);
    const correct = String(key?.answers[0] ?? grade.officialKey(slug));
    const wrong = ['0','1','A','B','C','D','E'].find(candidate => {
      const test = {answers:{},status:'active'};
      return grade.answer(test,slug,candidate,!key && /^\d+$/.test(correct)) && grade.result(test,slug) === 'Incorrect' &&
        (document.getElementById('practice-answer') || Array.from(document.querySelectorAll('[data-practice-answer]')).some(b => b.dataset.practiceAnswer === candidate));
    });
    return {correct,wrong};
  },ratedSlug);
  const input = page.locator('#practice-answer');
  const enterRated = async value => {
    if (await input.count()) await input.fill(value);
    else {
      for (const letter of value) {
        const choice = page.locator(`[data-practice-answer="${letter}"]`);
        if (await choice.getAttribute('aria-checked') !== 'true') await choice.click();
      }
    }
    await page.getByRole('button',{name:'Submit answer',exact:true}).click();
  };
  assert(answers.wrong);
  await enterRated(answers.wrong);
  await page.getByText('First try was incorrect. You have one try left.').waitFor();
  assert.equal(await page.locator('[aria-current="step"]').getAttribute('data-result'),'Incorrect');
  await page.getByRole('link',{name:/^Problem 1,/}).click();
  // Wait for the set to re-render on problem 1, so the tile measured below is the new one.
  await page.waitForFunction(() => document.querySelector('.arena-set-nav [aria-current="step"]')?.dataset.problemIndex === '0');
  const retryTile = page.getByRole('link',{name:/^Problem 2, Incorrect/});
  await retryTile.waitFor();
  // A problem with a try left keeps its number in the area's color, and hovering never changes
  // the number's color (owner, 2026-12-13).
  const unhovered = await retryTile.evaluate(el => getComputedStyle(el).color);
  await retryTile.hover();
  const hovered = await retryTile.evaluate(el => getComputedStyle(el).color);
  assert.ok(unhovered); assert.equal(unhovered,hovered);
  await retryTile.click();
  await page.getByText('First try was incorrect. You have one try left.').waitFor();
  await page.locator('[data-clear]').click();
  await enterRated(answers.correct);
  await page.locator('.arena-status[data-result="correct"]').waitFor();
  assert.equal(await page.locator('[aria-current="step"]').getAttribute('data-result'),'Correct');
  if (await input.count()) {
    assert(await input.isVisible());
    assert.equal(await input.inputValue(),answers.correct);
    assert.equal(await input.getAttribute('readonly'),'');
  } else assert(await page.locator('[aria-label="Submitted answer"] [aria-checked="true"]').isVisible());

  const completed = new Set(next.events.map(event => event.identity));
  assert(!next.session.round.items.some(item => completed.has(item.identity) || item.identity === canonical));
  await context.close();

  const credits = await browser.newPage();
  await credits.goto(base + '/#/problem/2010-amc-8-13');
  await credits.locator('.statement-credit').waitFor();
  assert.equal(await credits.getByText('© Mathematical Association of America',{exact:true}).filter({visible:true}).count(),1);
  await credits.close();

  const fallback = await browser.newContext();
  await fallback.addInitScript(() => Object.defineProperty(window, 'indexedDB', {value:undefined}));
  const noDb = await fallback.newPage();
  await noDb.goto(base + '/#/arena');
  await noDb.click('#arena-start button');
  await noDb.locator('.arena-st .prob-statement:not(:empty)').waitFor();
  assert(await noDb.evaluate(() => !!JSON.parse(localStorage.getItem('mq-arena')).session.round.items[0].slug));
  await fallback.close();
}

async function checkPoolAndSubmission(browser) {
  const page = await browser.newPage();
  const open = async hash => { await page.goto(base + '/' + hash); };
  await open('#/arena');
  await page.locator('#arena-start').waitFor();
  await page.evaluate(() => {
    const original = ArenaView.render;
    ArenaView.render = (context,route) => {
      window.savedArenaContext = context;
      return original(context,route);
    };
    location.hash = '#/settings';
  });
  const setting = page.getByRole('radiogroup',{name:'Arena problems'});
  await setting.waitFor();
  assert.equal(await setting.getByRole('radio',{name:'Only shown in the app'}).getAttribute('aria-checked'),'true');
  await page.evaluate(() => { location.hash = '#/arena'; });
  await page.waitForFunction(() => window.savedArenaContext);
  const strict = await page.evaluate(() => savedArenaContext.pool.map(p=>p.slug));
  await page.evaluate(() => { location.hash = '#/settings'; });
  await setting.getByRole('radio',{name:'Also on other sites'}).click();
  await page.evaluate(() => { location.hash = '#/arena'; });
  await page.waitForFunction(() => savedArenaContext.allowExternal);
  const external = await page.evaluate(async original => {
    const strictSlugs = new Set(original);
    const entire = savedArenaContext.pool;
    if (entire.some(p => PracticeSessions.needsSelfCheck({},p.slug) ||
      !(PracticeSessions.officialKey(p.slug) || PracticeSessions.exactKey(p.slug)))) return null;
    const candidates = entire.filter(p => !strictSlugs.has(p.slug));
    for (const p of candidates) {
      if (await savedArenaContext.loadPrompt(p,true) === 'external')
        return {slug:p.slug, identity:p.identity, elo:p.elo, subjects:savedArenaContext.subjectsOf(p), external:true};
    }
    return null;
  },strict);
  assert(external,'The extended pool has auto-gradable problems with external statements.');
  const prepare = async (names, duration) => page.evaluate(async ({names,duration,external}) => {
    return Arena.change(state => {
      if (!state.events.length) state.events = Array.from({length:12}, (_,i) => ({session:'baseline', slug:'baseline-'+i,
        identity:'baseline-'+i, at:100+i, elo:1000, subjects:['geo'], outcome:i%2?'incorrect':'correct',answer:'A'}));
      Arena.start(state,'geo','matched',2);
      const items = names.map(slug => slug === external.slug ? external :
        {slug,identity:slug,elo:1000,subjects:['geo']});
      Arena.openRound(state,state.session.id,items);
      state.session.round.deadline = Date.now() + duration;
    });
  },{names,duration,external});
  const expired = await prepare([external.slug,'2018-amc-10a-1'],8000);
  await open('#/arena/session');
  await page.locator('.arena-play .practice-paper a').waitFor();
  await page.getByRole('link',{name:/^Problem 2,/}).click();
  await page.locator('[data-practice-answer="A"]').click();
  await page.getByText('Arena overview',{exact:true}).click();
  await page.evaluate(() => { location.hash = '#/settings'; });
  assert(await page.evaluate(async () => {
    const until = Date.now()+10000;
    while (Date.now() < until) {
      if ((await Arena.read()).session.closed) return true;
      await new Promise(resolve => setTimeout(resolve,100));
    }
    return false;
  }));
  await page.locator('#mq-toast.show',{hasText:'Time is up. Your rated set has been graded.'}).waitFor();
  await open('#/arena/review/' + expired.session.id);
  await page.getByText('Submitted when time ran out.',{exact:false}).waitFor();
  await page.locator('.practice-result-row').first().click();
  await page.locator('.practice-question .practice-paper a').waitFor();

  async function answerPage(slug) {
    await page.locator(`.arena-st[data-slug="${slug}"] .prob-statement:not(:empty)`).waitFor();
    const key = await page.evaluate(slug=>PracticeSessions.officialKey(slug),slug);
    await page.locator(`[data-practice-answer="${key}"]`).click();
    await page.getByRole('button',{name:'Submit answer'}).click();
  }
  for (const [slugs,manual] of [[['2018-amc-10a-3','2018-amc-10a-4'],false],[['2018-amc-10a-5','2018-amc-10a-6'],true]]) {
    const set = await prepare(slugs,120000);
    await open('#/arena/session');
    await answerPage(slugs[0]);
    await page.locator('.arena-status[data-result="correct"]').waitFor();
    await page.getByRole('link',{name:/^Problem 2,/}).click();
    await answerPage(slugs[1]);
    await page.getByText('Set complete. Submitting in three seconds…').waitFor();
    if (manual) await page.getByRole('button',{name:'Submit set'}).click();
    await page.waitForURL(url => url.hash === '#/arena/review/' + set.session.id);
    assert.equal(await page.getByRole('dialog').count(),0);
    await page.locator('.arena-rating-change').waitFor();
    assert.match(await page.locator('.practice-results-subtitle').innerText(),/^Geometry 1000 · 2 problems/);
    assert.match(await page.locator('.arena-rating-change').innerText(),/Geometry.*→.*Elo/);
    assert.equal(await page.locator('.practice-result-badge small').count(),0);
    await page.getByText('Arena overview',{exact:true}).click();
    await page.getByRole('heading',{name:'Set history',exact:true}).waitFor();
    await page.locator('.arena-history-row a').first().waitFor();
    assert.match(await page.locator('.arena-history-row a').first().innerText(),/^Geometry 1000 /);
  }
  const retrySlug = '2018-amc-10a-7';
  const partial = await prepare([retrySlug,'2018-amc-10a-8'],120000);
  await open('#/arena/session');
  const key = await page.evaluate(slug => PracticeSessions.officialKey(slug),retrySlug);
  await page.locator('[data-practice-answer="' + (key === 'A' ? 'B' : 'A') + '"]').click();
  await page.getByRole('button',{name:'Submit answer'}).click();
  await page.getByText('First try was incorrect. You have one try left.').waitFor();
  await page.getByRole('button',{name:'Clear answer'}).click();
  await page.getByRole('button',{name:'Submit set'}).click();
  await page.getByRole('dialog').getByRole('button',{name:'Submit set'}).click();
  await page.waitForURL(url => url.hash === '#/arena/review/' + partial.session.id);
  assert.match(await page.locator('.answer-breakdown-stats').innerText(), /0%\s+Solved within two tries/);
  assert.match(await page.locator('.practice-result-row').first().innerText(), /No second answer submitted/);
  await page.close();
}

async function checkReviewGradingNote(browser) {
  const page = await browser.newPage();
  await page.goto(base + '/#/arena');
  await page.locator('#arena-start').waitFor();
  await page.evaluate(async () => {
    const slug = '2016-bmt-analysis-9';
    await Arena.change(state => {
      state.events.push({session:'bmt-review', slug, identity:slug, at:Date.now(), elo:3030,
        subjects:['alg'], outcome:'incorrect', answer:'-2'});
    });
    location.hash = '#/arena/review/bmt-review/1';
  });
  const answerKey = page.getByRole('link',{name:'Open the official answer key',exact:true});
  assert.equal(await answerKey.getAttribute('href'),'https://berkeley.mt/archives/bmt-2016/AnaS2016A.pdf');
  const gradingNote = page.locator('#' + await answerKey.getAttribute('aria-describedby'));
  assert.match(await gradingNote.innerText(),/^Grading note\..*77\/2/);
  assert.equal(await gradingNote.evaluate(el => el.previousElementSibling.tagName),'A');
  await page.close();
}

async function checkAnchorReview(browser) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const slug = '2018-amc-10b-17';
  await page.goto(base + '/#/arena');
  await page.locator('#arena-start').waitFor();
  await page.evaluate(async slug => {
    await Arena.change(state => state.events.push({session:'anchor-review', slug, identity:slug,
      at:Date.now(), elo:2000, subjects:['geo'], outcome:'incorrect', answer:'A'}));
    location.hash = '#/arena/review/anchor-review/1';
  }, slug);
  const panel = page.locator('.review-mistake');
  await panel.locator('summary').click();
  await panel.locator('[data-mistake-reason="starting"]').click();
  const next = page.locator('.review-next');
  const guidance = next.locator('[data-review-guidance]');
  const keyIdea = next.getByRole('heading', {name:'Key idea', exact:true});
  assert.equal(await keyIdea.count(), 1, 'the key idea shows');
  await panel.locator('[data-mistake-reason="concept"]').click();
  const skill = panel.locator('[data-diagnosis="concept"]');
  await skill.click();
  await guidance.locator('a[href="#/f/triangle-congruence"]').waitFor();
  assert.equal(await keyIdea.count(), 1, 'the key idea stays, once, after the follow-up is answered');
  await page.goto(base + '/#/arena');
  await page.locator('#arena-study .arena-study-row h4 a[href="#/f/triangle-congruence"]').waitFor();
  await page.goto(base + '/#/arena/review/anchor-review/1');
  await panel.locator('summary').click();
  assert(await skill.isChecked());
  await panel.locator('[data-diagnosis="different"]').click();
  await guidance.getByText(/Reconstruct your diagram/).waitFor();
  assert.equal(await guidance.locator('a[data-card]').count(),0);
  await page.goto(base + '/#/arena');
  await page.locator('#arena-study').getByText(/Reconstruct your diagram/).waitFor();
  assert.equal(await page.locator('#arena-study a[href="#/f/triangle-congruence"]').count(),0);
  await page.goto(base + '/#/arena/review/anchor-review/1');
  await panel.locator('summary').click();
  await panel.locator('[data-mistake-reason="timing"]').click();
  await panel.locator('[data-diagnosis="timing"]').click();
  const retry = guidance.getByRole('link',{name:/Retry untimed/});
  assert.equal(await retry.getAttribute('href'), '#/practice/retry/' + slug);
  await retry.click();
  await page.locator('#finish-practice').waitFor();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('mq-practice-sets'))[0].slugs), [slug]);
  assert.deepEqual(errors, [], 'opening an untimed retry should redirect without errors');
  await page.close();
}

async function checkPlacementResume(browser) {
  const page = await browser.newPage();
  await page.goto(base + '/#/arena');
  await page.locator('#arena-start').waitFor();
  const initial = await page.evaluate(() => Arena.change(state => {
    Arena.start(state,'geo','matched',5);
    Arena.openRound(state,state.session.id,[{slug:'2018-amc-10a-1',identity:'2018-amc-10a-1',elo:950,subjects:['geo']}]);
    state.session.length = 12; // Restore a placement already open under the previous rules.
  }));
  await page.goto(base + '/#/arena/session');
  await page.getByText('Current estimated Elo: ?', {exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Submit set',exact:true}).count(),0);
  await page.locator('[data-practice-answer="B"]').click();
  await page.getByRole('button',{name:'Save and exit'}).click();
  await page.getByRole('link',{name:'Resume placement'}).click();
  await page.locator('[data-practice-answer="B"][aria-checked="true"]').waitFor();
  await page.getByRole('button',{name:'Submit answer'}).click();
  await page.locator('.arena-status[data-result="correct"]').waitFor();
  assert.match(await page.locator('[data-placement-elo]').innerText(), /^Current estimated Elo: [\d,]+$/);
  await page.getByRole('button',{name:'Save and exit'}).click();
  await page.getByText('1 of 15 placement problems done').waitFor();
  const saved = await page.evaluate(() => Arena.read());
  assert.equal(saved.session.id,initial.session.id);
  assert.equal(saved.session.closed,false);
  assert.deepEqual(saved.events,[]);
  await page.reload();
  await page.getByRole('link',{name:'Resume placement'}).click();
  await page.locator('.arena-status[data-result="correct"]').waitFor();
  assert.equal(await page.locator('.arena-set-nav .cn-num').count(),15);
  await page.getByRole('button',{name:'Next problem'}).click();
  await page.getByRole('heading',{name:'Problem 2',exact:true}).waitFor();
  await page.close();
}

// A rated set open in two tabs: each shows the draft that will be graded, and typing in one is never undone by the other.
// A `deaf` tab misses the notice of a change, as a tab asleep in the background can, and catches up when it is shown
// again or when Submit set is pressed.
async function checkDraftInTwoTabs(browser) {
  const [typed, lettered] = ['2019-lehigh-math-contest-7','2018-amc-10a-2'];
  for (const deaf of [false,true]) {
    const context = await browser.newContext(), errors = [];
    const open = async (index, isDeaf) => {
      const page = await context.newPage();
      page.on('pageerror',e => errors.push(e.message));
      if (isDeaf) await page.addInitScript(() => {
        const listen = BroadcastChannel.prototype.addEventListener;
        BroadcastChannel.prototype.addEventListener = function (type, ...rest) { if (type !== 'message') listen.call(this,type,...rest); };
      });
      await page.goto(base + '/#/arena' + index);
      return page;
    };
    const a = await open('',deaf);
    await a.locator('#arena-start').waitFor();
    await a.evaluate(slugs => Arena.change(state => {
      for (let i = 0; i < 15; i++) state.events.push({session:'placed', slug:'2018-amc-12a-' + (i+1), identity:'placed-' + i, elo:1200,
        subjects:['alg'], outcome:i % 2 ? 'correct' : 'incorrect', answer:'A', at:1000+i, placement:true, placementSize:15});
      Arena.start(state,'alg','matched',2);
      Arena.openRound(state,state.session.id,slugs.map(slug => ({slug, identity:Arena.canonical(slug), elo:900, subjects:['alg']})));
    }),[typed,lettered]);
    await a.goto(base + '/#/arena/session');
    const box = page => page.locator('#practice-answer');
    const label = (page, i) => page.locator(`.arena-set-nav [data-problem-index="${i}"]`).getAttribute('aria-label');
    const shows = (page, value) => page.waitForFunction(v => document.querySelector('#practice-answer')?.value === v,value);
    const labeled = (page, text) => page.getByRole('link',{name:text,exact:true}).waitFor();
    const stored = (page, i, value) => page.waitForFunction(async ([i,v]) => (await Arena.read()).session.round.items[i].draft === v,[i,value]);
    const wake = page => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await box(a).fill('8');
    await labeled(a,'Problem 1, Draft saved');
    await box(a).fill('');
    await labeled(a,'Problem 1, Unanswered');
    await box(a).fill('8');
    await stored(a,0,'8');
    const b = await open('/session',false);
    await shows(b,'8');
    await box(b).fill('');
    await box(b).pressSequentially('1234567');
    await stored(b,0,'1234567');
    assert.equal(await box(b).inputValue(),'1234567','the other tab never writes over what is being typed');
    if (deaf) { assert.equal(await box(a).inputValue(),'8'); await wake(a); }
    await shows(a,'1234567');
    assert.equal(await a.locator('.practice-answer-preview .katex-html').innerText(),'1234567');
    // Lettered answers, and the number of a problem that isn't open.
    await b.getByRole('link',{name:/^Problem 2,/}).click();
    await b.locator('[data-practice-answer="C"]').click();
    await stored(b,1,'C');
    if (deaf) await wake(a);
    await labeled(a,'Problem 2, Draft saved');
    await a.getByRole('link',{name:/^Problem 2,/}).click();
    await a.locator('[data-practice-answer="C"][aria-checked="true"]').waitFor();
    await b.locator('[data-practice-answer="D"]').click();
    await stored(b,1,'D');
    if (deaf) await wake(a);
    await a.locator('[data-practice-answer="D"][aria-checked="true"]').waitFor();
    assert.equal(await a.locator('.arena-response [aria-checked="true"]').count(),1);
    // An answer that could not be saved stays on the screen, with the message about it.
    await a.getByRole('link',{name:/^Problem 1,/}).click();
    await shows(a,'1234567');
    await a.evaluate(() => { window.keepSave = StudyStorage.editArenaSession; StudyStorage.editArenaSession = () => Promise.reject(Error('full')); });
    await box(a).fill('55');
    await a.waitForTimeout(100);
    await wake(a);
    await a.waitForTimeout(100);
    assert.equal(await box(a).inputValue(),'55','an unsaved answer is not replaced by the older saved one');
    await a.evaluate(() => { StudyStorage.editArenaSession = window.keepSave; });
    await box(a).fill('8');
    await stored(a,0,'8');
    // Submit set shows the newest draft before it asks, and that one is graded, once.
    await b.getByRole('link',{name:/^Problem 1,/}).click();
    await shows(b,'8');
    await box(b).fill('7');
    await stored(b,0,'7');
    if (deaf) assert.equal(await box(a).inputValue(),'8');
    await a.getByRole('button',{name:'Submit set'}).click();
    await a.getByRole('dialog').getByRole('button',{name:'Submit set'}).waitFor();
    assert.equal(await box(a).inputValue(),'7');
    assert.equal(await label(a,1),'Problem 2, Draft saved');
    await a.getByRole('dialog').getByRole('button',{name:'Submit set'}).click();
    await a.locator('.practice-result-row').first().waitFor();
    const graded = (await a.evaluate(() => Arena.read())).events.slice(15);
    assert.deepEqual(graded.map(e => [e.slug,e.answer]),[[typed,'7'],[lettered,'D']]);
    assert.deepEqual(errors,[]);
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({...(process.env.CHROME ? {executablePath:process.env.CHROME} : {})});
  try { await checkAnchorReview(browser); await checkReviewGradingNote(browser); await check(browser); await checkPoolAndSubmission(browser); await checkPlacementResume(browser); await checkDraftInTwoTabs(browser); }
  finally { await browser.close(); }
  console.log('Arena storage, retries, subject filters, review links, external statements, automatic submission and drafts in two tabs passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
