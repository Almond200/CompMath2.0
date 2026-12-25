// Flashcards and Quiz, the two study pages in lab/: a whole session of each, what it saves, and what the
// next visit does with it. In Chrome's engine and Safari's.
//   COMPMATH_URL=http://localhost:8765 node tools/check-study-pages.cjs
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const stored = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), key);

async function flashcards(page) {
  await page.goto(base + '/lab/flashcards.html');
  await page.locator('#go').waitFor();
  const counts = () => page.locator('#counts b').allInnerTexts();
  await page.fill('#fresh', '3'); await page.locator('#deck').focus();
  assert.equal((await counts())[0], '0', 'a new reader has nothing due');
  await page.click('#go');

  // Three new cards, answered from the keyboard; the first is sent back once and returns in this session.
  const left = async () => parseInt(await page.locator('.meta span').last().innerText(), 10);
  assert.equal(await left(), 3, 'the session holds the number of new cards chosen');
  assert.equal(await page.locator('#back').isVisible(), false, 'the back of the card starts hidden');
  assert.ok((await page.locator('.front').innerText()).trim(), 'the front names the card');
  await page.keyboard.press('3');
  assert.equal(await left(), 3, 'a card cannot be rated before it is flipped');
  await page.keyboard.press('Space');
  await page.locator('.rate').waitFor();
  assert.equal(await page.locator('#back .katex').first().isVisible(), true, 'the back shows the formula');
  assert.deepEqual(await page.locator('.rate button').evaluateAll(bs => bs.map(b => b.firstChild.textContent)), ['Again', 'Hard', 'Good', 'Easy']);
  await page.keyboard.press('1');
  assert.equal(await left(), 3, 'Again keeps the card in the session');
  for (const key of ['3', '4', '2']) { await page.keyboard.press('Space'); await page.locator('.rate').waitFor(); await page.keyboard.press(key); }
  await page.locator('.done .big').waitFor();
  assert.match(await page.locator('.done').innerText(), /3 cards reviewed, 1 sent back/);

  // Saved: three schedules, all due later, so the next visit has nothing to review.
  const saved = Object.values(await stored(page, 'mq-flashcards')), today = await page.evaluate(() => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5));
  assert.equal(saved.length, 3);
  assert.ok(saved.every(s => s.due > today && s.ivl >= 1), 'every card rated Hard or better is due on a later day');
  assert.deepEqual(saved.map(s => s.ivl).sort(), [1, 1, 4], 'Good and Hard come back tomorrow, Easy in four days');
  await page.reload(); await page.locator('#go').waitFor();
  assert.equal(await page.inputValue('#fresh'), '3', 'the choices are kept');
  assert.equal((await counts())[2], '3', 'three cards are being learned');
  await page.fill('#fresh', '0'); await page.locator('#deck').focus(); await page.click('#go');
  assert.match(await page.locator('.done').innerText(), /Nothing due[\s\S]*set to 0/);

  // A day passes: the cards are due, and the deck can be forgotten.
  await page.evaluate(t => { const s = JSON.parse(localStorage.getItem('mq-flashcards')); for (const k in s) s[k].due = t; localStorage.setItem('mq-flashcards', JSON.stringify(s)); }, today);
  await page.reload(); await page.locator('#go').waitFor();
  assert.equal((await counts())[0], '3', 'three cards are due');
  await page.click('#go'); assert.equal(await left(), 3);
  await page.reload(); await page.locator('#go').waitFor();
  page.once('dialog', d => d.accept());
  await page.click('#reset');
  assert.deepEqual(await stored(page, 'mq-flashcards'), {}, 'Forget this deck clears its schedules');
  // Formula to name: the front is a formula.
  await page.selectOption('#dir', 'fx'); await page.fill('#fresh', '1'); await page.locator('#deck').focus(); await page.click('#go');
  assert.equal(await page.locator('.front .katex').first().isVisible(), true, 'the other direction shows the formula first');
}

async function quiz(page) {
  await page.goto(base + '/lab/quiz.html');
  await page.locator('#go').waitFor();
  // The number key of the right or of a wrong choice for the question on screen.
  const pick = (i, right) => page.evaluate(([i, right]) => {
    const id = window.__lastDraw[i], span = document.createElement('span');
    for (const s of window.MATH_SECTIONS) for (const sub of s.subsections || []) for (const f of sub.formulas || []) if (f.id === id && !span.textContent) span.textContent = f.name;
    renderMathInElement(span, { delimiters: [{ left: '$', right: '$', display: false }], throwOnError: false });
    const names = [...document.querySelectorAll('.opt .nm')].map(e => e.textContent), at = names.indexOf(span.textContent);
    return at < 0 ? 0 : (right ? at : (at + 1) % names.length) + 1;
  }, [i, right]);
  const answer = async (i, right) => {
    await page.locator('.meta b').first().filter({ hasText: String(i + 1) }).waitFor();
    assert.equal(await page.locator('.opt').count(), 4, 'four choices');
    assert.equal(new Set(await page.locator('.opt .nm').allInnerTexts()).size, 4, 'four different choices');
    const key = await pick(i, right); assert.ok(key, 'the right answer is among the choices');
    await page.keyboard.press(String(key)); await page.locator('#next').waitFor();
    assert.equal(await page.locator('.opt.right').count(), 1); assert.equal(await page.locator('.opt.wrong').count(), right ? 0 : 1);
    assert.equal(await page.locator('.opt:not([disabled])').count(), 0, 'an answered question takes no second answer');
    await page.keyboard.press('Enter');
  };

  await page.fill('#n', '4'); await page.click('#go');
  assert.equal(await page.locator('#fx .katex').first().isVisible(), true, 'the question shows a formula');
  const missed = await page.evaluate(() => window.__lastDraw[0]);
  for (let i = 0; i < 4; i++) await answer(i, i > 0);
  assert.equal((await page.locator('.score').innerText()).trim(), '3 / 4');
  assert.equal(await page.locator('.missed a').count(), 1);
  assert.match(await page.locator('.missed a').getAttribute('href'), new RegExp('#/f/' + missed + '$'), 'the missed card is listed with its link');
  assert.deepEqual(await stored(page, 'mq-quiz-misses'), { [missed]: 1 }, 'the miss is remembered');

  // Four misses make a list of their own, and right answers empty it.
  await page.click('#back');
  const ids = await page.evaluate(() => { const ids = window.__draw(null, 4); localStorage.setItem('mq-quiz-misses', JSON.stringify(Object.fromEntries(ids.map(id => [id, 1])))); return ids; });
  await page.reload(); await page.locator('#go').waitFor();
  assert.match(await page.locator('#src option').first().innerText(), /^Your misses \(4 cards\)$/);
  await page.fill('#n', '4'); await page.click('#go');
  assert.deepEqual((await page.evaluate(() => window.__lastDraw)).slice().sort(), ids.slice().sort(), 'the misses are what is asked');
  for (let i = 0; i < 4; i++) await answer(i, true);
  assert.equal((await page.locator('.score').innerText()).trim(), '4 / 4');
  assert.deepEqual(await stored(page, 'mq-quiz-misses'), {}, 'a right answer takes a card off the list');

  // Name to formula: the choices are formulas, and there is no figure to give the answer away.
  await page.click('#back'); await page.selectOption('#dir', 'formula'); await page.click('#go');
  await page.locator('.stem-name').waitFor();
  assert.equal(await page.locator('.opts-fx .opt .katex-html').count() >= 4, true, 'the choices are formulas');
  assert.equal(await page.locator('.stem .fig').count(), 0);
}

(async () => {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch({ executablePath: engine === chromium && process.env.CHROME || undefined });
    try {
      for (const [name, run] of [['Flashcards', flashcards], ['Quiz', quiz]]) {
        const page = await (await browser.newContext({ viewport: { width: 900, height: 900 } })).newPage(), errors = [];
        page.setDefaultTimeout(20000); page.on('pageerror', e => errors.push(e.message));
        await run(page);
        assert.deepEqual(errors, [], name + ' runs without an error');
        console.log(engine.name(), name, 'passed'); await page.context().close();
      }
    } finally { await browser.close(); }
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
